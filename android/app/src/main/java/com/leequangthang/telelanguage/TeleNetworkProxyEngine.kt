package com.leequangthang.telelanguage

import android.util.Base64
import okhttp3.Headers
import okhttp3.MediaType.Companion.toMediaTypeOrNull
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import okhttp3.Response
import okhttp3.WebSocket
import okhttp3.WebSocketListener
import okio.ByteString
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.net.URLEncoder
import java.util.UUID
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

/**
 * Tele Language v1.2 (Build 6.0.5) — Native OkHttp Network & Edge Neural TTS 24kHz WebSocket Proxy
 * Replaces Manifest V3 `declarativeNetRequest` & `offscreen` on Android WebView:
 *   - Injects Edge 143 Origin (`chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold`), User-Agent,
 *     `Sec-CH-UA`, `Cookie: muid=...`, and `Sec-MS-GEC` v2 query handshake
 *   - Provides 0-CORS HTTP proxy for dictionary, translation, and Supabase sync endpoints
 */
object TeleNetworkProxyEngine {

    private val sessionMuid: String = UUID.randomUUID().toString().replace("-", "").uppercase()

    private val client: OkHttpClient = OkHttpClient.Builder()
        .connectTimeout(15, TimeUnit.SECONDS)
        .readTimeout(25, TimeUnit.SECONDS)
        .writeTimeout(15, TimeUnit.SECONDS)
        .retryOnConnectionFailure(true)
        .build()

    /**
     * Sensitive banking, e-wallet, and payment host/package filter (`SENSITIVE_HOST_RE`).
     * Automatically disables external Tap-to-Translate on financial apps & domains.
     */
    private val SENSITIVE_HOST_REGEX = Regex(
        "(?:^|\\.)(?:paypal\\.com|stripe\\.com|accounts\\.google\\.com|myaccount\\.google\\.com|chromewebstore\\.google\\.com|vietcombank\\.com\\.vn|techcombank\\.com\\.vn|bidv\\.com\\.vn|vietinbank\\.vn|mbbank\\.com\\.vn|acb\\.com\\.vn|vpbank\\.com\\.vn|tpbank\\.vn|sacombank\\.com\\.vn|agribank\\.com\\.vn)$",
        RegexOption.IGNORE_CASE
    )

    private val SENSITIVE_ANDROID_PACKAGES = setOf(
        "com.VCB",
        "vn.com.techcombank.bb.app",
        "com.vnpay.bidv",
        "com.vietinbank.ipay",
        "com.mbmobile",
        "mobile.acb.com.vn",
        "com.vnpay.vpbankonline",
        "com.tpb.mb.gprsandroid",
        "com.sacombank.ewallet",
        "com.vnpay.Agribank3g",
        "com.mservice.momotransfer",
        "vn.zalopay.sdk",
        "com.paypal.android.p2pmobile",
        "com.google.android.apps.walletnfcrel"
    )

    fun isSensitiveHost(host: String?): Boolean {
        val clean = host?.trim()?.lowercase()?.removePrefix("www.") ?: return false
        return SENSITIVE_HOST_REGEX.containsMatchIn(clean)
    }

    fun isSensitivePackage(pkg: String?): Boolean {
        if (pkg.isNullOrBlank()) return false
        if (SENSITIVE_ANDROID_PACKAGES.contains(pkg)) return true
        val lower = pkg.lowercase()
        return lower.contains("bank") || lower.contains("wallet") || lower.contains("vnpay") || lower.contains("paypal")
    }

    fun executeHttpProxy(
        urlStr: String,
        method: String = "GET",
        headersJson: JSONObject? = null,
        bodyStr: String? = null
    ): JSONObject {
        val out = JSONObject()
        try {
            val hb = Headers.Builder()
            if (headersJson != null) {
                val keys = headersJson.keys()
                while (keys.hasNext()) {
                    val k = keys.next()
                    hb.add(k, headersJson.optString(k, ""))
                }
            }
            if (hb["User-Agent"] == null) {
                hb.add(
                    "User-Agent",
                    "Mozilla/5.0 (Linux; Android 15; Pixel 9 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36"
                )
            }

            val reqBuilder = Request.Builder()
                .url(urlStr)
                .headers(hb.build())

            val upper = method.uppercase()
            if (upper == "GET" || upper == "HEAD") {
                reqBuilder.method(upper, null)
            } else {
                val contentType = headersJson?.optString("Content-Type", "application/json; charset=utf-8")
                    ?: "application/json; charset=utf-8"
                val reqBody = (bodyStr ?: "").toRequestBody(contentType.toMediaTypeOrNull())
                reqBuilder.method(upper, reqBody)
            }

            client.newCall(reqBuilder.build()).execute().use { resp ->
                val ct = resp.header("Content-Type") ?: "application/json"
                val bytes = resp.body?.bytes() ?: ByteArray(0)
                out.put("okProxy", true)
                out.put("status", resp.code)
                out.put("contentType", ct)
                if (ct.contains("audio/") || ct.contains("octet-stream") || ct.contains("image/")) {
                    out.put("bodyBase64", Base64.encodeToString(bytes, Base64.NO_WRAP))
                } else {
                    out.put("bodyText", String(bytes, Charsets.UTF_8))
                }
            }
        } catch (e: Exception) {
            out.put("okProxy", false)
            out.put("error", e.message ?: "HTTP proxy error")
        }
        return out
    }

    /**
     * Connects to `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1`
     * with full Edge 143 headers and returns raw 24kHz 48kbps Mono MP3 Base64.
     */
    fun synthesizeEdgeNeuralWebSocket(
        wsUrl: String,
        configMessage: String,
        ssmlMessage: String
    ): JSONObject {
        val result = JSONObject()
        val audioStream = ByteArrayOutputStream()
        val latch = CountDownLatch(1)
        var wsError: String? = null

        val req = Request.Builder()
            .url(wsUrl)
            .header("Origin", "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold")
            .header(
                "User-Agent",
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0"
            )
            .header("Sec-CH-UA", "\"Microsoft Edge\";v=\"143\", \"Chromium\";v=\"143\", \"Not A(Brand\";v=\"24\"")
            .header("Sec-CH-UA-Platform", "\"Windows\"")
            .header("Cookie", "muid=$sessionMuid;")
            .header("Pragma", "no-cache")
            .header("Cache-Control", "no-cache")
            .build()

        val ws = client.newWebSocket(req, object : WebSocketListener() {
            override fun onOpen(webSocket: WebSocket, response: Response) {
                webSocket.send(configMessage)
                webSocket.send(ssmlMessage)
            }

            override fun onMessage(webSocket: WebSocket, text: String) {
                if (text.contains("Path:turn.end")) {
                    webSocket.close(1000, "Turn complete")
                    latch.countDown()
                }
            }

            override fun onMessage(webSocket: WebSocket, bytes: ByteString) {
                val arr = bytes.toByteArray()
                if (arr.size > 2) {
                    val headerLen = ((arr[0].toInt() and 0xFF) shl 8) or (arr[1].toInt() and 0xFF)
                    if (arr.size > 2 + headerLen) {
                        val headerTxt = String(arr, 2, headerLen, Charsets.UTF_8)
                        if (headerTxt.contains("Path:audio")) {
                            synchronized(audioStream) {
                                audioStream.write(arr, 2 + headerLen, arr.size - (2 + headerLen))
                            }
                        }
                    }
                }
            }

            override fun onFailure(webSocket: WebSocket, t: Throwable, response: Response?) {
                wsError = t.message ?: "Edge WebSocket failure"
                latch.countDown()
            }

            override fun onClosed(webSocket: WebSocket, code: Int, reason: String) {
                latch.countDown()
            }
        })

        latch.await(20, TimeUnit.SECONDS)
        ws.cancel()

        val mp3Bytes = synchronized(audioStream) { audioStream.toByteArray() }
        if (mp3Bytes.isNotEmpty()) {
            result.put("ok", true)
            result.put("audioBase64", Base64.encodeToString(mp3Bytes, Base64.NO_WRAP))
        } else {
            result.put("ok", false)
            result.put("error", wsError ?: "Empty Edge Neural TTS audio stream")
            result.put("closeCode", 1006)
        }
        return result
    }

    /**
     * Quick translation lookup used by Android Floating Bubble, Accessibility Tap-to-Translate, and ACTION_PROCESS_TEXT Bottom Sheet
     */
    fun quickTranslateToVietnamese(text: String): String {
        val clean = text.trim()
        if (clean.isEmpty()) return ""
        val offlineFast = mapOf(
            "however" to "tuy nhiên, dẫu vậy",
            "therefore" to "do đó, vì vậy",
            "moreover" to "hơn thế nữa, ngoài ra",
            "sustainable" to "bền vững, lâu dài",
            "architecture" to "kiến trúc",
            "sovereignty" to "chủ quyền quốc gia"
        )
        offlineFast[clean.lowercase()]?.let { return it }

        return try {
            val q = URLEncoder.encode(clean, "UTF-8")
            val url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=vi&dt=t&q=$q"
            val res = executeHttpProxy(url)
            if (res.optBoolean("okProxy")) {
                val arr = JSONArray(res.optString("bodyText", "[]"))
                val lines = arr.optJSONArray(0) ?: return clean
                val sb = StringBuilder()
                for (i in 0 until lines.length()) {
                    sb.append(lines.optJSONArray(i)?.optString(0, "") ?: "")
                }
                sb.toString().ifBlank { clean }
            } else {
                clean
            }
        } catch (_: Exception) {
            clean
        }
    }
}
