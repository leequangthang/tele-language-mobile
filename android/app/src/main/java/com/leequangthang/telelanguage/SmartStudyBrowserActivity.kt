package com.leequangthang.telelanguage

import android.app.PictureInPictureParams
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.util.Rational
import android.view.Gravity
import android.view.inputmethod.EditorInfo
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity

/**
 * Tele Language v1.2 (Build 6.0.5) — Layer 1: Android Multi-Tab In-App Smart Study Browser
 *   - Automatically injects `styles_injected.css`, `core/deep_dictionary.js`, `core/lemma_quiz_solver.js`,
 *     `core/universal_video_sub.js`, `content_bootstrap.js`, `content_global.js`, and `content_media.js`
 *     into every non-sensitive webpage (YouTube, TED, Coursera, foreign news, articles).
 *   - Enforces `SENSITIVE_HOST_RE` (zero script injection on banking/payment sites).
 *   - Supports Picture-in-Picture (`enterPictureInPictureMode`) & Background Audio playback.
 */
class SmartStudyBrowserActivity : AppCompatActivity() {

    private val browserTabs = mutableListOf<WebView>()
    private var activeTabIdx = 0

    private lateinit var tabStripLayout: LinearLayout
    private lateinit var urlInput: EditText
    private lateinit var shieldNotice: TextView
    private lateinit var webContainer: FrameLayout
    private lateinit var storageRepo: TeleSharedStorageRepository

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        storageRepo = TeleSharedStorageRepository.getInstance(this)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.parseColor("#F6F3EB"))
        }

        val tabScroll = HorizontalScrollView(this).apply {
            isHorizontalScrollBarEnabled = false
            setPadding(16, 16, 16, 8)
        }
        tabStripLayout = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
        }
        tabScroll.addView(tabStripLayout)

        val toolbar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(16, 8, 16, 12)
        }

        val backBtn = Button(this).apply {
            text = "← Studio"
            setOnClickListener { finish() }
        }

        urlInput = EditText(this).apply {
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
            hint = "Nhập trang web ngoại ngữ / YouTube..."
            setSingleLine(true)
            imeOptions = EditorInfo.IME_ACTION_GO
            setOnEditorActionListener { _, actionId, _ ->
                if (actionId == EditorInfo.IME_ACTION_GO) {
                    loadUrlInActiveTab(text.toString())
                    true
                } else false
            }
        }

        val addTabBtn = Button(this).apply {
            text = "+ Tab"
            setOnClickListener { createAndSwitchTab("https://www.ted.com/talks") }
        }

        val pipBtn = Button(this).apply {
            text = "PiP"
            setOnClickListener {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    enterPictureInPictureMode(
                        PictureInPictureParams.Builder().setAspectRatio(Rational(16, 9)).build()
                    )
                }
            }
        }

        toolbar.addView(backBtn)
        toolbar.addView(urlInput)
        toolbar.addView(addTabBtn)
        toolbar.addView(pipBtn)

        shieldNotice = TextView(this).apply {
            text = "🛡 Chế độ Bảo mật Ngân hàng/Thanh toán: Đã tự động ngắt hoàn toàn script dịch."
            setBackgroundColor(Color.parseColor("#ECFDF5"))
            setTextColor(Color.parseColor("#065F46"))
            setPadding(24, 14, 24, 14)
            visibility = android.view.View.GONE
        }

        webContainer = FrameLayout(this).apply {
            layoutParams = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                0,
                1f
            )
        }

        root.addView(tabScroll)
        root.addView(toolbar)
        root.addView(shieldNotice)
        root.addView(webContainer)
        setContentView(root)

        val startUrl = intent?.getStringExtra("initial_url") ?: "https://www.ted.com/talks"
        createAndSwitchTab(startUrl)
    }

    private fun createAndSwitchTab(initialUrl: String) {
        val wv = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.mediaPlaybackRequiresUserGesture = false
            settings.mixedContentMode = WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE
            webChromeClient = WebChromeClient()
            addJavascriptInterface(StudyBrowserJsBridge(), "TeleStudyBrowserBridge")
            webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView, url: String?) {
                    super.onPageFinished(view, url)
                    val host = try { android.net.Uri.parse(url).host } catch (_: Exception) { null }
                    val isSensitive = TeleNetworkProxyEngine.isSensitiveHost(host)
                    if (view == browserTabs.getOrNull(activeTabIdx)) {
                        urlInput.setText(url ?: "")
                        shieldNotice.visibility = if (isSensitive) android.view.View.VISIBLE else android.view.View.GONE
                    }
                    refreshTabPills()
                    if (!isSensitive) {
                        injectTeleContentScripts(view)
                    }
                }
            }
        }
        browserTabs.add(wv)
        activeTabIdx = browserTabs.lastIndex
        attachActiveTab()
        loadUrlInActiveTab(initialUrl)
    }

    private fun loadUrlInActiveTab(raw: String) {
        val trimmed = raw.trim()
        if (trimmed.isEmpty()) return
        val finalUrl = if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) trimmed else "https://$trimmed"
        browserTabs.getOrNull(activeTabIdx)?.loadUrl(finalUrl)
    }

    private fun attachActiveTab() {
        webContainer.removeAllViews()
        val wv = browserTabs.getOrNull(activeTabIdx) ?: return
        webContainer.addView(wv)
        urlInput.setText(wv.url ?: "")
        refreshTabPills()
    }

    private fun refreshTabPills() {
        tabStripLayout.removeAllViews()
        browserTabs.forEachIndexed { idx, wv ->
            val host = try { android.net.Uri.parse(wv.url).host ?: "Tab ${idx + 1}" } catch (_: Exception) { "Tab ${idx + 1}" }
            val btn = Button(this).apply {
                text = host
                alpha = if (idx == activeTabIdx) 1.0f else 0.65f
                setOnClickListener {
                    activeTabIdx = idx
                    attachActiveTab()
                }
            }
            tabStripLayout.addView(btn)
        }
    }

    private fun injectTeleContentScripts(view: WebView) {
        val shim = """
        (function(){
          if (window.__TELE_ANDROID_STUDY_BROWSER_SHIM__) return;
          window.__TELE_ANDROID_STUDY_BROWSER_SHIM__ = true;
          window.chrome = window.chrome || {};
          window.chrome.runtime = window.chrome.runtime || {
            id: 'fojkkfgjpiemiaidacgiagdpcjhhdnpg',
            lastError: null,
            getURL: function(p){ return p; },
            onMessage: { addListener: function(){} },
            sendMessage: function(msg, cb){
              if (cb) cb({ ok: true });
              return Promise.resolve({ ok: true });
            }
          };
          window.chrome.storage = window.chrome.storage || {
            local: {
              get: function(k, cb){ var r = { extensionEnabled: true, selectionTooltip: true, clickableSubtitles: true }; if (cb) cb(r); return Promise.resolve(r); },
              set: function(items, cb){
                if (window.TeleStudyBrowserBridge) window.TeleStudyBrowserBridge.onStoragePatch(JSON.stringify(items));
                if (cb) cb();
                return Promise.resolve();
              }
            },
            onChanged: { addListener: function(){} }
          };
        })();
        """.trimIndent()
        view.evaluateJavascript(shim, null)

        val scripts = listOf(
            "public/core/deep_dictionary.js",
            "public/core/lemma_quiz_solver.js",
            "public/core/subtitle_styler.js",
            "public/core/universal_video_sub.js",
            "public/content_bootstrap.js",
            "public/content_global.js",
            "public/content_media.js"
        )
        for (assetPath in scripts) {
            try {
                val src = assets.open(assetPath).bufferedReader(Charsets.UTF_8).use { it.readText() }
                view.evaluateJavascript(src, null)
            } catch (_: Exception) {}
        }
    }

    inner class StudyBrowserJsBridge {
        @JavascriptInterface
        fun onStoragePatch(jsonPatch: String) {
            try {
                val obj = org.json.JSONObject(jsonPatch)
                storageRepo.setItemsFromJsonObject(obj, "local", broadcast = true)
                runOnUiThread {
                    Toast.makeText(this@SmartStudyBrowserActivity, "✓ Đã đồng bộ từ vựng về kho SM-2", Toast.LENGTH_SHORT).show()
                }
            } catch (_: Exception) {}
        }
    }

    override fun onDestroy() {
        browserTabs.forEach { it.destroy() }
        browserTabs.clear()
        super.onDestroy()
    }
}
