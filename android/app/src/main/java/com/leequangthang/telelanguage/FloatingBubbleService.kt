package com.leequangthang.telelanguage

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.pm.ServiceInfo
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.IBinder
import android.provider.Settings
import android.speech.tts.TextToSpeech
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.Switch
import android.widget.TextView
import android.widget.Toast
import androidx.core.app.NotificationCompat
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.util.Locale
import kotlin.math.abs

/**
 * Tele Language v1.2 (Build 6.0.5) — Layer 2A: Floating Mascot Study Bubble (`SYSTEM_ALERT_WINDOW` + `ForegroundService`)
 *   - Collapses neatly and snaps magnetically to screen edges while the user browses Chrome, Facebook, Reddit, or PDFs.
 *   - Tapping the mascot bubble opens the Mini Study Popup:
 *       1. 0ms Quick Lookup & Translation
 *       2. 1-Tap Clipboard Paragraph Translator
 *       3. Quick Review 5 Due SM-2 Flashcards for the active study language
 *       4. Transparent Toggle Switch for Cross-App Tap-to-Translate (`AccessibilityService`)
 */
class FloatingBubbleService : Service(), TextToSpeech.OnInitListener {

    companion object {
        const val CHANNEL_BUBBLE = "tele_floating_study_bubble"
        const val NOTIF_ID = 60501
    }

    private lateinit var windowManager: WindowManager
    private lateinit var storageRepo: TeleSharedStorageRepository
    private val serviceScope = CoroutineScope(SupervisorJob() + Dispatchers.Main)

    private var bubbleView: TextView? = null
    private var miniPopupView: LinearLayout? = null
    private var tts: TextToSpeech? = null
    private var lastTranslatedWord = ""
    private var lastTranslatedMeaning = ""

    override fun onCreate() {
        super.onCreate()
        storageRepo = TeleSharedStorageRepository.getInstance(this)
        windowManager = getSystemService(WINDOW_SERVICE) as WindowManager
        tts = TextToSpeech(this, this)
        startBubbleForegroundNotification()
        if (Settings.canDrawOverlays(this)) {
            attachFloatingMascotBubble()
        }
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            tts?.language = Locale.US
        }
    }

    override fun onBind(intent: Intent?): IBinder? = null

    private fun startBubbleForegroundNotification() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val ch = NotificationChannel(
                CHANNEL_BUBBLE,
                "Tele Language · Bong bóng học tập nổi",
                NotificationManager.IMPORTANCE_LOW
            )
            getSystemService(NotificationManager::class.java)?.createNotificationChannel(ch)
        }
        val openAppPi = PendingIntent.getActivity(
            this,
            0,
            Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val notif = NotificationCompat.Builder(this, CHANNEL_BUBBLE)
            .setSmallIcon(android.R.drawable.ic_menu_search)
            .setContentTitle("Tele Language đang trực nền")
            .setContentText("Chạm vào bong bóng linh thú để tra từ 0ms, dịch Clipboard & ôn 5 thẻ SM-2.")
            .setContentIntent(openAppPi)
            .setOngoing(true)
            .build()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            startForeground(NOTIF_ID, notif, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE)
        } else {
            startForeground(NOTIF_ID, notif)
        }
    }

    private fun attachFloatingMascotBubble() {
        val density = resources.displayMetrics.density
        val sizePx = (56 * density).toInt()

        val layoutType = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        else
            @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE

        val params = WindowManager.LayoutParams(
            sizePx,
            sizePx,
            layoutType,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT
        ).apply {
            gravity = Gravity.TOP or Gravity.START
            x = resources.displayMetrics.widthPixels - sizePx - (12 * density).toInt()
            y = (220 * density).toInt()
        }

        val bubbleBg = GradientDrawable().apply {
            shape = GradientDrawable.OVAL
            setColor(Color.parseColor("#4B6BFB"))
            setStroke((2 * density).toInt(), Color.WHITE)
        }

        val bubble = TextView(this).apply {
            text = "☁"
            textSize = 22f
            setTextColor(Color.WHITE)
            gravity = Gravity.CENTER
            background = bubbleBg
            elevation = 14f
        }

        var startX = 0
        var startY = 0
        var touchX = 0f
        var touchY = 0f

        bubble.setOnTouchListener { _, ev ->
            when (ev.action) {
                MotionEvent.ACTION_DOWN -> {
                    startX = params.x
                    startY = params.y
                    touchX = ev.rawX
                    touchY = ev.rawY
                    true
                }
                MotionEvent.ACTION_MOVE -> {
                    params.x = startX + (ev.rawX - touchX).toInt()
                    params.y = startY + (ev.rawY - touchY).toInt()
                    windowManager.updateViewLayout(bubble, params)
                    true
                }
                MotionEvent.ACTION_UP -> {
                    val moved = abs(ev.rawX - touchX) > 14 || abs(ev.rawY - touchY) > 14
                    // Magnetic edge snap so bubble stays tucked neatly on screen border
                    val screenW = resources.displayMetrics.widthPixels
                    params.x = if (params.x + sizePx / 2 < screenW / 2) 12 else (screenW - sizePx - 12)
                    windowManager.updateViewLayout(bubble, params)
                    if (!moved) {
                        toggleMiniStudyPopup()
                    }
                    true
                }
                else -> false
            }
        }

        windowManager.addView(bubble, params)
        bubbleView = bubble
    }

    private fun toggleMiniStudyPopup() {
        if (miniPopupView != null) {
            removeMiniPopup()
            return
        }
        val density = resources.displayMetrics.density
        val layoutType = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        else
            @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE

        val popupParams = WindowManager.LayoutParams(
            (336 * density).toInt(),
            WindowManager.LayoutParams.WRAP_CONTENT,
            layoutType,
            WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL,
            PixelFormat.TRANSLUCENT
        ).apply {
            gravity = Gravity.CENTER
        }

        val cardBg = GradientDrawable().apply {
            cornerRadius = 22 * density
            setColor(Color.parseColor("#FFFFFF"))
            setStroke((1.5f * density).toInt(), Color.parseColor("#4B6BFB"))
        }

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = cardBg
            val pad = (16 * density).toInt()
            setPadding(pad, pad, pad, pad)
        }

        val activeLang = storageRepo.getActiveStudyLanguage().uppercase(Locale.ROOT)
        val title = TextView(this).apply {
            text = "⚡ Tele Language Mini ($activeLang)"
            textSize = 15f
            setTextColor(Color.parseColor("#1E293B"))
        }

        val input = EditText(this).apply {
            hint = "Nhập từ hoặc câu cần tra 0ms..."
            textSize = 15f
        }

        val resultLabel = TextView(this).apply {
            text = "Chạm 'Tra nhanh' hoặc 'Dịch Clipboard'."
            textSize = 14f
            setTextColor(Color.parseColor("#334155"))
            setPadding(0, 10, 0, 10)
        }

        val row1 = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        val lookupBtn = Button(this).apply {
            text = "🔍 Tra nhanh"
            setOnClickListener {
                val q = input.text.toString().trim()
                if (q.isNotEmpty()) translateInPopup(q, resultLabel)
            }
        }
        val clipBtn = Button(this).apply {
            text = "📋 Clipboard"
            setOnClickListener {
                val cm = getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
                val clipTxt = cm?.primaryClip?.getItemAt(0)?.coerceToText(this@FloatingBubbleService)?.toString()?.trim().orEmpty()
                if (clipTxt.isNotEmpty()) {
                    input.setText(clipTxt)
                    translateInPopup(clipTxt, resultLabel)
                }
            }
        }
        val saveBtn = Button(this).apply {
            text = "+ SM-2"
            setOnClickListener {
                if (lastTranslatedWord.isNotEmpty()) {
                    storageRepo.saveExternalSm2Card(lastTranslatedWord, lastTranslatedMeaning)
                    Toast.makeText(this@FloatingBubbleService, "✓ Đã lưu vào kho SM-2 ($activeLang)", Toast.LENGTH_SHORT).show()
                }
            }
        }
        row1.addView(lookupBtn)
        row1.addView(clipBtn)
        row1.addView(saveBtn)

        // Quick 5 SM-2 Cards Review Strip
        val sm2Btn = Button(this).apply {
            text = "🗂 Ôn nhanh 5 thẻ SM-2 ($activeLang)"
            setOnClickListener {
                val cards = storageRepo.getDueSm2PreviewCards(5)
                if (cards.isEmpty()) {
                    resultLabel.text = "🎉 Chưa có thẻ SM-2 nào cần ôn trong ngôn ngữ $activeLang!"
                } else {
                    val summary = cards.joinToString("\n") { c ->
                        "• ${c.optString("word")} → ${c.optString("translation")}"
                    }
                    resultLabel.text = "5 thẻ SM-2 gần nhất ($activeLang):\n$summary"
                }
            }
        }

        // Transparent Accessibility Tap-to-Translate Toggle
        val tapSwitch = Switch(this).apply {
            text = "Chạm để dịch ngoài màn hình"
            isChecked = storageRepo.isTapToTranslateEnabled()
            setOnCheckedChangeListener { _, checked ->
                storageRepo.setTapToTranslateEnabled(checked)
                if (checked && !TeleTapTranslateAccessibilityService.isRunning) {
                    val accIntent = Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS).apply {
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                    startActivity(accIntent)
                    Toast.makeText(
                        this@FloatingBubbleService,
                        "Hãy bật 'Tele Language · Chạm để dịch' trong Cài đặt Trợ năng để tra từ ngoài ứng dụng.",
                        Toast.LENGTH_LONG
                    ).show()
                }
            }
        }

        val footerRow = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        val closePopupBtn = Button(this).apply {
            text = "Thu gọn"
            setOnClickListener { removeMiniPopup() }
        }
        val stopBubbleBtn = Button(this).apply {
            text = "Tắt nút nổi"
            setOnClickListener {
                removeMiniPopup()
                stopSelf()
            }
        }
        footerRow.addView(closePopupBtn)
        footerRow.addView(stopBubbleBtn)

        root.addView(title)
        root.addView(input)
        root.addView(row1)
        root.addView(resultLabel)
        root.addView(sm2Btn)
        root.addView(tapSwitch)
        root.addView(footerRow)

        windowManager.addView(root, popupParams)
        miniPopupView = root
    }

    private fun translateInPopup(query: String, targetView: TextView) {
        targetView.text = "⚡ Đang dịch..."
        serviceScope.launch {
            val vi = withContext(Dispatchers.IO) {
                TeleNetworkProxyEngine.quickTranslateToVietnamese(query)
            }
            lastTranslatedWord = query
            lastTranslatedMeaning = vi
            targetView.text = "«$query»\n→ $vi"
            tts?.speak(query, TextToSpeech.QUEUE_FLUSH, null, "bubble_tts")
        }
    }

    private fun removeMiniPopup() {
        miniPopupView?.let {
            try { windowManager.removeView(it) } catch (_: Exception) {}
        }
        miniPopupView = null
    }

    override fun onDestroy() {
        removeMiniPopup()
        bubbleView?.let {
            try { windowManager.removeView(it) } catch (_: Exception) {}
        }
        bubbleView = null
        tts?.shutdown()
        serviceScope.cancel()
        super.onDestroy()
    }
}
