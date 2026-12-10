package com.leequangthang.telelanguage

import android.Manifest
import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.PictureInPictureParams
import android.content.BroadcastReceiver
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.os.PowerManager
import android.provider.MediaStore
import android.provider.Settings
import android.util.Base64
import android.util.Rational
import android.view.HapticFeedbackConstants
import android.webkit.JavascriptInterface
import android.webkit.PermissionRequest
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream

/**
 * Tele Language v1.2 (Build 6.0.5) — Primary Android Native/Hybrid Studio Activity
 *   - Hosts 60fps/120fps Hardware-Accelerated WebView via `WebViewAssetLoader` (`https://appassets.telelanguage.local/index.html`)
 *     guaranteeing Secure Context for WebCrypto RSA-2048 (`verifyExtensionIntegrity`) and valid Origin for YouTube IFrame Embeds!
 *   - Bridges `TeleAndroidBridge` (`@JavascriptInterface`) for SQLite sync, OkHttp Edge Neural TTS 24kHz WebSocket,
 *     MediaStore MP3/JSON export, Haptics, Local Notifications, and Floating Study Bubble control.
 *   - Listens to `WindowInsetsCompat.Type.ime()` for smooth Virtual Keyboard ergonomics.
 *   - Implements Android 14/15+ Predictive Back (`OnBackPressedCallback`) closing modals sequentially before exiting.
 */
class MainActivity : AppCompatActivity() {

    companion object {
        const val CHANNEL_STUDY_ALERTS = "tele_language_study_alerts"
    }

    private lateinit var webView: WebView
    private lateinit var storageRepo: TeleSharedStorageRepository
    private val ioScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private var pendingFileUploadCallback: ValueCallback<Array<Uri>>? = null

    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val cb = pendingFileUploadCallback
        pendingFileUploadCallback = null
        if (result.resultCode == RESULT_OK && result.data?.data != null) {
            cb?.onReceiveValue(arrayOf(result.data!!.data!!))
        } else {
            cb?.onReceiveValue(null)
        }
    }

    private val micPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { _ -> }

    private val storageSyncReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            pushSharedStorageToWebView()
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        storageRepo = TeleSharedStorageRepository.getInstance(this)
        ensureNotificationChannel()

        webView = WebView(this)
        setContentView(webView)

        configureWebView()
        configureImeKeyboardInsets()
        configurePredictiveBack()

        val filter = IntentFilter(TeleSharedStorageRepository.ACTION_STORAGE_UPDATED)
        ContextCompat.registerReceiver(
            this,
            storageSyncReceiver,
            filter,
            ContextCompat.RECEIVER_NOT_EXPORTED
        )

        webView.loadUrl("https://appassets.telelanguage.local/index.html")
        handleIncomingIntent(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleIncomingIntent(intent)
    }

    override fun onResume() {
        super.onResume()
        pushSharedStorageToWebView()
        syncBatterySaverMode()
    }

    override fun onDestroy() {
        try {
            unregisterReceiver(storageSyncReceiver)
        } catch (_: Exception) {}
        ioScope.cancel()
        webView.destroy()
        super.onDestroy()
    }

    private fun configureWebView() {
        val assetLoader = WebViewAssetLoader.Builder()
            .setDomain("appassets.telelanguage.local")
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .addPathHandler("/") { path ->
                val clean = path.trimStart('/').ifEmpty { "index.html" }
                try {
                    val stream = assets.open("public/$clean")
                    val mime = guessMimeType(clean)
                    WebResourceResponse(mime, "UTF-8", 200, "OK", mapOf("Access-Control-Allow-Origin" to "*"), stream)
                } catch (_: Exception) {
                    null
                }
            }
            .build()

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = true
            allowContentAccess = true
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            cacheMode = WebSettings.LOAD_DEFAULT
            setSupportZoom(false)
        }

        webView.addJavascriptInterface(TeleJsBridge(), "TeleAndroidBridge")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onPermissionRequest(request: PermissionRequest) {
                runOnUiThread {
                    if (request.resources.contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE)) {
                        if (ContextCompat.checkSelfPermission(this@MainActivity, Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                            micPermissionLauncher.launch(Manifest.permission.RECORD_AUDIO)
                        }
                    }
                    request.grant(request.resources)
                }
            }

            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                pendingFileUploadCallback?.onReceiveValue(null)
                pendingFileUploadCallback = filePathCallback
                val pickerIntent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = "*/*"
                    putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("application/json", "text/csv", "text/plain", "image/*"))
                }
                fileChooserLauncher.launch(pickerIntent)
                return true
            }
        }
    }

    private fun configureImeKeyboardInsets() {
        ViewCompat.setOnApplyWindowInsetsListener(webView) { v, insets ->
            val imeVisible = insets.isVisible(WindowInsetsCompat.Type.ime())
            val imeHeightPx = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom
            val sysBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            val density = resources.displayMetrics.density.coerceAtLeast(1f)
            val cssKeyboardPx = if (imeVisible) ((imeHeightPx - sysBars.bottom).coerceAtLeast(0) / density).toInt() else 0
            webView.evaluateJavascript(
                "window.__teleOnNativeKeyboardInset && window.__teleOnNativeKeyboardInset($cssKeyboardPx);",
                null
            )
            v.setPadding(sysBars.left, 0, sysBars.right, 0)
            insets
        }
    }

    private fun configurePredictiveBack() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript(
                    "(function(){ return Boolean(window.__teleHandlePredictiveBack && window.__teleHandlePredictiveBack(false)); })();"
                ) { res ->
                    if (res != "true") {
                        isEnabled = false
                        onBackPressedDispatcher.onBackPressed()
                        isEnabled = true
                    }
                }
            }
        })
    }

    private fun handleIncomingIntent(intent: Intent?) {
        val dataUri = intent?.data ?: return
        if (dataUri.scheme == "telelanguage") {
            val escaped = dataUri.toString().replace("\\", "\\\\").replace("'", "\\'")
            webView.postDelayed({
                webView.evaluateJavascript("window.__teleHandleDeepLink && window.__teleHandleDeepLink('$escaped');", null)
            }, 350)
        }
    }

    private fun pushSharedStorageToWebView() {
        val jsonStr = storageRepo.getAllAsJsonObject("local").toString()
        val escaped = jsonStr
            .replace("\\", "\\\\")
            .replace("'", "\\'")
            .replace("\n", "\\n")
        runOnUiThread {
            webView.evaluateJavascript(
                "window.__teleOnNativeStoragePush && window.__teleOnNativeStoragePush('$escaped', 'local');",
                null
            )
        }
    }

    private fun syncBatterySaverMode() {
        val pm = getSystemService(Context.POWER_SERVICE) as? PowerManager
        val lowPower = pm?.isPowerSaveMode == true
        webView.evaluateJavascript(
            "window.__teleSetNativeLowPowerMode && window.__teleSetNativeLowPowerMode($lowPower);",
            null
        )
    }

    private fun ensureNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_STUDY_ALERTS,
                "Tele Language · Pomodoro & Chuỗi ngày học",
                NotificationManager.IMPORTANCE_HIGH
            )
            val nm = getSystemService(NotificationManager::class.java)
            nm?.createNotificationChannel(channel)
        }
    }

    private fun saveExportedFileToDownloads(filename: String, mimeType: String, bytes: ByteArray): String {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            val values = ContentValues().apply {
                put(MediaStore.Downloads.DISPLAY_NAME, filename)
                put(MediaStore.Downloads.MIME_TYPE, mimeType)
                put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/TeleLanguage")
                put(MediaStore.Downloads.IS_PENDING, 1)
            }
            val resolver = contentResolver
            val uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                ?: throw IllegalStateException("MediaStore insert failed")
            resolver.openOutputStream(uri)?.use { it.write(bytes) }
            values.clear()
            values.put(MediaStore.Downloads.IS_PENDING, 0)
            resolver.update(uri, values, null, null)
            return uri.toString()
        } else {
            val dir = File(getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "TeleLanguage")
            dir.mkdirs()
            val outFile = File(dir, filename)
            FileOutputStream(outFile).use { it.write(bytes) }
            return outFile.absolutePath
        }
    }

    private fun guessMimeType(path: String): String {
        return when (path.substringAfterLast('.', "").lowercase()) {
            "html" -> "text/html"
            "js", "mjs" -> "application/javascript"
            "css" -> "text/css"
            "json", "webmanifest" -> "application/json"
            "svg" -> "image/svg+xml"
            "png" -> "image/png"
            "jpg", "jpeg" -> "image/jpeg"
            "webp" -> "image/webp"
            "ttf" -> "font/ttf"
            "otf" -> "font/otf"
            "mp3" -> "audio/mpeg"
            else -> "application/octet-stream"
        }
    }

    inner class TeleJsBridge {
        @JavascriptInterface
        fun postMessage(rawEnvelopeJson: String) {
            val env = try { JSONObject(rawEnvelopeJson) } catch (_: Exception) { return }
            val cbId = env.optString("cbId")
            val method = env.optString("method")
            val payload = env.optJSONObject("payload") ?: JSONObject()

            when (method) {
                "HAPTIC_FEEDBACK" -> {
                    runOnUiThread {
                        webView.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
                    }
                    replyJs(cbId, JSONObject().put("ok", true))
                }

                "STORAGE_GET_ALL" -> {
                    val area = payload.optString("areaName", "local")
                    val items = storageRepo.getAllAsJsonObject(area)
                    replyJs(cbId, JSONObject().put("ok", true).put("items", items))
                }

                "STORAGE_SET" -> {
                    val area = payload.optString("areaName", "local")
                    val items = payload.optJSONObject("items") ?: JSONObject()
                    storageRepo.setItemsFromJsonObject(items, area, broadcast = false)
                    replyJs(cbId, JSONObject().put("ok", true))
                }

                "STORAGE_REMOVE" -> {
                    val area = payload.optString("areaName", "local")
                    val arr = payload.optJSONArray("keys") ?: JSONArray()
                    val list = mutableListOf<String>()
                    for (i in 0 until arr.length()) list.add(arr.optString(i))
                    storageRepo.removeKeys(list, area)
                    replyJs(cbId, JSONObject().put("ok", true))
                }

                "STORAGE_CLEAR" -> {
                    val area = payload.optString("areaName", "local")
                    storageRepo.clearArea(area)
                    replyJs(cbId, JSONObject().put("ok", true))
                }

                "NATIVE_HTTP_FETCH" -> {
                    ioScope.launch {
                        val res = TeleNetworkProxyEngine.executeHttpProxy(
                            urlStr = payload.optString("url"),
                            method = payload.optString("method", "GET"),
                            headersJson = payload.optJSONObject("headers"),
                            bodyStr = if (payload.has("body")) payload.optString("body") else null
                        )
                        replyJs(cbId, res)
                    }
                }

                "NATIVE_EDGE_TTS_WS" -> {
                    ioScope.launch {
                        val res = TeleNetworkProxyEngine.synthesizeEdgeNeuralWebSocket(
                            wsUrl = payload.optString("wsUrl"),
                            configMessage = payload.optString("configMessage"),
                            ssmlMessage = payload.optString("ssmlMessage")
                        )
                        replyJs(cbId, res)
                    }
                }

                "EXPORT_FILE" -> {
                    ioScope.launch {
                        try {
                            val filename = payload.optString("filename", "tele-language-export.bin")
                            val mime = payload.optString("mimeType", "application/octet-stream")
                            val bytes = Base64.decode(payload.optString("base64Data", ""), Base64.DEFAULT)
                            val savedUri = saveExportedFileToDownloads(filename, mime, bytes)
                            replyJs(cbId, JSONObject().put("ok", true).put("uri", savedUri))
                        } catch (e: Exception) {
                            replyJsError(cbId, e.message ?: "Export failed")
                        }
                    }
                }

                "OPEN_SMART_STUDY_BROWSER" -> {
                    val url = payload.optString("url", "https://www.ted.com")
                    runOnUiThread {
                        val i = Intent(this@MainActivity, SmartStudyBrowserActivity::class.java).apply {
                            putExtra("initial_url", url)
                        }
                        startActivity(i)
                    }
                    replyJs(cbId, JSONObject().put("ok", true))
                }

                "SET_PIP_MODE" -> {
                    runOnUiThread {
                        if (payload.optBoolean("enabled") && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                            val params = PictureInPictureParams.Builder()
                                .setAspectRatio(Rational(16, 9))
                                .build()
                            enterPictureInPictureMode(params)
                        }
                    }
                    replyJs(cbId, JSONObject().put("ok", true))
                }

                "TOGGLE_FLOATING_BUBBLE" -> {
                    runOnUiThread {
                        if (Settings.canDrawOverlays(this@MainActivity)) {
                            val svc = Intent(this@MainActivity, FloatingBubbleService::class.java)
                            ContextCompat.startForegroundService(this@MainActivity, svc)
                            replyJs(cbId, JSONObject().put("ok", true).put("running", true))
                        } else {
                            val permIntent = Intent(
                                Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                                Uri.parse("package:$packageName")
                            )
                            startActivity(permIntent)
                            replyJs(cbId, JSONObject().put("ok", false).put("needsOverlayPermission", true))
                        }
                    }
                }

                "SCHEDULE_ALARM" -> {
                    val name = payload.optString("name", "pomodoro")
                    val scheduledTime = payload.optLong("scheduledTime", System.currentTimeMillis() + 60000L)
                    val am = getSystemService(Context.ALARM_SERVICE) as? AlarmManager
                    val pi = PendingIntent.getBroadcast(
                        this@MainActivity,
                        name.hashCode(),
                        Intent(this@MainActivity, TeleAlarmReceiver::class.java).putExtra("alarm_name", name),
                        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                    )
                    am?.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, scheduledTime, pi)
                    replyJs(cbId, JSONObject().put("ok", true))
                }

                "SHOW_LOCAL_NOTIFICATION" -> {
                    val title = payload.optString("title", "Tele Language")
                    val body = payload.optString("body", "")
                    val notif = NotificationCompat.Builder(this@MainActivity, CHANNEL_STUDY_ALERTS)
                        .setSmallIcon(android.R.drawable.ic_dialog_info)
                        .setContentTitle(title)
                        .setContentText(body)
                        .setPriority(NotificationCompat.PRIORITY_HIGH)
                        .setAutoCancel(true)
                        .build()
                    val nm = getSystemService(NotificationManager::class.java)
                    nm?.notify(System.currentTimeMillis().toInt(), notif)
                    replyJs(cbId, JSONObject().put("ok", true))
                }

                else -> replyJs(cbId, JSONObject().put("ok", true))
            }
        }

        private fun replyJs(cbId: String, resultObj: JSONObject) {
            if (cbId.isEmpty()) return
            val escaped = resultObj.toString()
                .replace("\\", "\\\\")
                .replace("'", "\\'")
                .replace("\n", "\\n")
            runOnUiThread {
                webView.evaluateJavascript("window.__teleNativeCallback('$cbId', null, '$escaped');", null)
            }
        }

        private fun replyJsError(cbId: String, errMsg: String) {
            if (cbId.isEmpty()) return
            val escaped = errMsg.replace("'", "\\'")
            runOnUiThread {
                webView.evaluateJavascript("window.__teleNativeCallback('$cbId', '$escaped', null);", null)
            }
        }
    }
}

class TeleAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        val name = intent?.getStringExtra("alarm_name") ?: "pomodoro"
        val nm = context.getSystemService(NotificationManager::class.java) ?: return
        val notif = NotificationCompat.Builder(context, MainActivity.CHANNEL_STUDY_ALERTS)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle("Tele Language · Đồng hồ học tập")
            .setContentText(
                if (name.contains("rest", ignoreCase = true))
                    "Hết giờ nghỉ giải lao! Quay lại phiên học Tele Language nhé."
                else
                    "Hoàn thành phiên Pomodoro tập trung! Nghỉ mắt thư giãn ít phút nào."
            )
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .build()
        nm.notify(name.hashCode(), notif)
    }
}
