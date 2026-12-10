package com.leequangthang.telelanguage

import android.content.Intent
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.view.Gravity
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.util.Locale

/**
 * Tele Language v1.2 (Build 6.0.5) — Layer 2C: System Text Context Menu ("Dịch với Tele Language")
 * Handles `Intent.ACTION_PROCESS_TEXT` and `Intent.ACTION_SEND`:
 *   - Opens a translucent Material 3 Bottom Sheet directly over Chrome, Docs, PDF readers, or social apps
 *     without interrupting the webpage the user is reading.
 *   - Translates highlighted text, plays pronunciation, and saves 1-tap into the active language's SM-2 deck.
 */
class ProcessTextBottomSheetActivity : AppCompatActivity(), TextToSpeech.OnInitListener {

    private lateinit var storageRepo: TeleSharedStorageRepository
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private var tts: TextToSpeech? = null
    private var selectedText: String = ""
    private var translatedVi: String = ""

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        storageRepo = TeleSharedStorageRepository.getInstance(this)
        tts = TextToSpeech(this, this)

        selectedText = extractSelectedText(intent).trim()
        if (selectedText.isEmpty()) {
            finish()
            return
        }

        buildBottomSheetOverlay()
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            tts?.language = Locale.US
        }
    }

    private fun extractSelectedText(intent: Intent?): String {
        if (intent == null) return ""
        if (intent.action == Intent.ACTION_PROCESS_TEXT) {
            return intent.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)?.toString().orEmpty()
        }
        if (intent.action == Intent.ACTION_SEND) {
            return intent.getStringExtra(Intent.EXTRA_TEXT).orEmpty()
        }
        return ""
    }

    private fun buildBottomSheetOverlay() {
        val density = resources.displayMetrics.density
        val activeLang = storageRepo.getActiveStudyLanguage().uppercase(Locale.ROOT)

        val backdrop = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#66090D1A"))
            setOnClickListener { finish() }
        }

        val sheetBg = GradientDrawable().apply {
            cornerRadii = floatArrayOf(
                26 * density, 26 * density,
                26 * density, 26 * density,
                0f, 0f,
                0f, 0f
            )
            setColor(Color.WHITE)
        }

        val sheet = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = sheetBg
            isClickable = true
            val pad = (20 * density).toInt()
            setPadding(pad, pad, pad, pad)
            layoutParams = FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.WRAP_CONTENT,
                Gravity.BOTTOM
            )
        }

        val kicker = TextView(this).apply {
            text = "⚡ DỊCH VỚI TELE LANGUAGE • KHO SM-2 ($activeLang)"
            textSize = 12f
            setTextColor(Color.parseColor("#4B6BFB"))
        }

        val wordTitle = TextView(this).apply {
            text = selectedText
            textSize = 20f
            setTextColor(Color.parseColor("#0F172A"))
            setPadding(0, 8, 0, 6)
        }

        val meaningLabel = TextView(this).apply {
            text = "Đang dịch ngữ cảnh..."
            textSize = 16f
            setTextColor(Color.parseColor("#334155"))
            setPadding(0, 4, 0, 16)
        }

        val btnRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
        }

        val speakBtn = Button(this).apply {
            text = "🔊 Phát âm"
            setOnClickListener {
                tts?.speak(selectedText, TextToSpeech.QUEUE_FLUSH, null, "process_text_tts")
            }
        }

        val saveBtn = Button(this).apply {
            text = "+ Lưu vào SM-2 ($activeLang)"
            setOnClickListener {
                storageRepo.saveExternalSm2Card(
                    word = selectedText,
                    translation = translatedVi.ifBlank { selectedText },
                    contextSentence = selectedText,
                    deckSource = "Android Context Menu"
                )
                Toast.makeText(
                    this@ProcessTextBottomSheetActivity,
                    "✓ Đã lưu vào kho SM-2 ($activeLang)",
                    Toast.LENGTH_SHORT
                ).show()
                finish()
            }
        }

        val openStudioBtn = Button(this).apply {
            text = "Studio ↗"
            setOnClickListener {
                val deep = Intent(
                    Intent.ACTION_VIEW,
                    Uri.parse("telelanguage://lookup?text=${Uri.encode(selectedText)}")
                ).apply {
                    setPackage(packageName)
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                startActivity(deep)
                finish()
            }
        }

        btnRow.addView(speakBtn)
        btnRow.addView(saveBtn)
        btnRow.addView(openStudioBtn)

        sheet.addView(kicker)
        sheet.addView(wordTitle)
        sheet.addView(meaningLabel)
        sheet.addView(btnRow)
        backdrop.addView(sheet)
        setContentView(backdrop)

        scope.launch {
            translatedVi = withContext(Dispatchers.IO) {
                TeleNetworkProxyEngine.quickTranslateToVietnamese(selectedText)
            }
            meaningLabel.text = translatedVi
        }
    }

    override fun onDestroy() {
        tts?.shutdown()
        scope.cancel()
        super.onDestroy()
    }
}
