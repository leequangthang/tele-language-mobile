package com.leequangthang.telelanguage

import android.accessibilityservice.AccessibilityService
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.provider.Settings
import android.speech.tts.TextToSpeech
import android.view.Gravity
import android.view.WindowManager
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.util.Locale

/**
 * Tele Language v1.2 (Build 6.0.5) — Layer 2B: Transparent Cross-App Tap-to-Translate (`AccessibilityService`)
 *   - Active ONLY when the user grants Accessibility permission AND turns ON the toggle switch in Floating Bubble.
 *   - Automatically suspends on:
 *       1. Password input fields (`source.isPassword == true`)
 *       2. Banking, wallet, and payment apps (`TeleNetworkProxyEngine.isSensitivePackage`)
 *       3. Sensitive banking/payment domains inside Chrome/browsers (`SENSITIVE_HOST_RE`)
 *   - Displays a floating translation card with phonetic/Vietnamese meaning, Neural/System TTS audio,
 *     and 1-tap `+ Lưu SM-2` directly into the active study language deck!
 */
class TeleTapTranslateAccessibilityService : AccessibilityService(), TextToSpeech.OnInitListener {

    companion object {
        @Volatile
        var isRunning: Boolean = false
    }

    private lateinit var storageRepo: TeleSharedStorageRepository
    private lateinit var windowManager: WindowManager
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private var floatingCard: LinearLayout? = null
    private var tts: TextToSpeech? = null

    override fun onServiceConnected() {
        super.onServiceConnected()
        isRunning = true
        storageRepo = TeleSharedStorageRepository.getInstance(this)
        windowManager = getSystemService(WINDOW_SERVICE) as WindowManager
        tts = TextToSpeech(this, this)
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            tts?.language = Locale.US
        }
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        if (event == null) return
        if (!storageRepo.isTapToTranslateEnabled()) return
        if (!Settings.canDrawOverlays(this)) return

        val pkg = event.packageName?.toString() ?: return
        if (pkg == packageName) return
        // 1. Auto-disable on banking / payment apps
        if (TeleNetworkProxyEngine.isSensitivePackage(pkg)) return

        val src = event.source ?: return
        // 2. Auto-disable on password inputs
        if (src.isPassword) return

        // 3. Check browser URL bar for sensitive banking/payment domains (SENSITIVE_HOST_RE)
        val rootNode = rootInActiveWindow
        if (rootNode != null && isBrowserShowingSensitiveDomain(rootNode)) {
            dismissFloatingCard()
            return
        }

        val rawText = extractTappedText(event, src).trim()
        if (rawText.length < 2 || rawText.length > 280) return

        showFloatingTranslationCard(rawText)
    }

    private fun isBrowserShowingSensitiveDomain(root: AccessibilityNodeInfo): Boolean {
        val urlBarIds = listOf(
            "com.android.chrome:id/url_bar",
            "org.mozilla.firefox:id/mozac_browser_toolbar_url_view",
            "com.microsoft.emmx:id/url_bar"
        )
        for (id in urlBarIds) {
            val nodes = root.findAccessibilityNodeInfosByViewId(id)
            for (n in nodes) {
                val urlTxt = n.text?.toString()?.trim().orEmpty()
                if (urlTxt.isNotEmpty()) {
                    val cleanHost = urlTxt
                        .removePrefix("https://")
                        .removePrefix("http://")
                        .substringBefore('/')
                        .substringBefore('?')
                    if (TeleNetworkProxyEngine.isSensitiveHost(cleanHost)) {
                        return true
                    }
                }
            }
        }
        return false
    }

    private fun extractTappedText(event: AccessibilityEvent, src: AccessibilityNodeInfo): String {
        if (event.eventType == AccessibilityEvent.TYPE_VIEW_TEXT_SELECTION_CHANGED) {
            val full = src.text?.toString().orEmpty()
            val s = event.fromIndex.coerceAtLeast(0)
            val e = event.toIndex.coerceAtMost(full.length)
            if (e > s) return full.substring(s, e)
        }
        val nodeTxt = src.text?.toString()?.trim().orEmpty()
        if (nodeTxt.isNotEmpty()) return nodeTxt
        return event.text.joinToString(" ").trim()
    }

    private fun showFloatingTranslationCard(text: String) {
        dismissFloatingCard()
        val density = resources.displayMetrics.density
        val layoutType = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        else
            @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE

        val params = WindowManager.LayoutParams(
            (340 * density).toInt(),
            WindowManager.LayoutParams.WRAP_CONTENT,
            layoutType,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT
        ).apply {
            gravity = Gravity.TOP or Gravity.CENTER_HORIZONTAL
            y = (72 * density).toInt()
        }

        val bg = GradientDrawable().apply {
            cornerRadius = 18 * density
            setColor(Color.parseColor("#0F172A"))
            setStroke((1.5f * density).toInt(), Color.parseColor("#6374FF"))
        }

        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = bg
            val pad = (14 * density).toInt()
            setPadding(pad, pad, pad, pad)
        }

        val activeLang = storageRepo.getActiveStudyLanguage().uppercase(Locale.ROOT)
        val wordView = TextView(this).apply {
            this.text = "⚡ $text ($activeLang)"
            textSize = 15f
            setTextColor(Color.WHITE)
        }
        val meaningView = TextView(this).apply {
            this.text = "Đang dịch..."
            textSize = 14f
            setTextColor(Color.parseColor("#FDE68A"))
            setPadding(0, 6, 0, 10)
        }

        var currentTranslation = ""
        val actions = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        val speakBtn = Button(this).apply {
            this.text = "🔊 Phát âm"
            setOnClickListener {
                tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "acc_tts")
            }
        }
        val saveBtn = Button(this).apply {
            this.text = "+ Lưu SM-2"
            setOnClickListener {
                storageRepo.saveExternalSm2Card(
                    word = text,
                    translation = currentTranslation.ifBlank { text },
                    contextSentence = text,
                    deckSource = "Android Tap-to-Translate"
                )
                Toast.makeText(
                    this@TeleTapTranslateAccessibilityService,
                    "✓ Đã lưu vào kho SM-2 ($activeLang)",
                    Toast.LENGTH_SHORT
                ).show()
                dismissFloatingCard()
            }
        }
        val closeBtn = Button(this).apply {
            this.text = "✕"
            setOnClickListener { dismissFloatingCard() }
        }
        actions.addView(speakBtn)
        actions.addView(saveBtn)
        actions.addView(closeBtn)

        card.addView(wordView)
        card.addView(meaningView)
        card.addView(actions)

        windowManager.addView(card, params)
        floatingCard = card

        scope.launch {
            val vi = withContext(Dispatchers.IO) {
                TeleNetworkProxyEngine.quickTranslateToVietnamese(text)
            }
            currentTranslation = vi
            meaningView.text = vi
        }
    }

    private fun dismissFloatingCard() {
        floatingCard?.let {
            try { windowManager.removeView(it) } catch (_: Exception) {}
        }
        floatingCard = null
    }

    override fun onInterrupt() {
        dismissFloatingCard()
    }

    override fun onDestroy() {
        isRunning = false
        dismissFloatingCard()
        tts?.shutdown()
        scope.cancel()
        super.onDestroy()
    }
}
