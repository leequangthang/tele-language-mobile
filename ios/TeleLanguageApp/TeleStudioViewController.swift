import SwiftUI
import UIKit
import WebKit
import AVKit
import UniformTypeIdentifiers
import UserNotifications

/// Custom Scheme Handler (`teleapp://appassets.telelanguage.local/...`) serving the 53 sealed Web/Core files
/// as a Secure Context with proper MIME types so WebCrypto RSA-2048 (`crypto.subtle.verify`), Workers, and YouTube IFrame Embeds run natively without file:// or CORS restrictions.
final class TeleBundleSchemeHandler: NSObject, WKURLSchemeHandler {
    private let bundleRoot: URL

    override init() {
        if let webDir = Bundle.main.url(forResource: "WebBundle", withExtension: nil) {
            self.bundleRoot = webDir
        } else {
            self.bundleRoot = Bundle.main.bundleURL
        }
        super.init()
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url else {
            urlSchemeTask.didFailWithError(URLError(.badURL))
            return
        }
        var relPath = url.path.trimmingCharacters(in: CharacterSet(charactersIn: "/"))
        if relPath.isEmpty { relPath = "index.html" }
        let fileURL = bundleRoot.appendingPathComponent(relPath)

        guard FileManager.default.fileExists(atPath: fileURL.path),
              let data = try? Data(contentsOf: fileURL) else {
            let errResp = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: nil)!
            urlSchemeTask.didReceive(errResp)
            urlSchemeTask.didFinish()
            return
        }

        let mime = Self.mimeType(for: fileURL.pathExtension)
        let headers: [String: String] = [
            "Content-Type": mime,
            "Content-Length": "\(data.count)",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache"
        ]
        let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers)!
        urlSchemeTask.didReceive(response)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {}

    private static func mimeType(for ext: String) -> String {
        switch ext.lowercased() {
        case "html": return "text/html; charset=utf-8"
        case "js", "mjs": return "application/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "json", "webmanifest": return "application/json; charset=utf-8"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "webp": return "image/webp"
        case "ttf": return "font/ttf"
        case "otf": return "font/otf"
        case "mp3": return "audio/mpeg"
        default: return "application/octet-stream"
        }
    }
}

struct TeleStudioRootView: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> TeleStudioViewController {
        return TeleStudioViewController()
    }

    func updateUIViewController(_ uiViewController: TeleStudioViewController, context: Context) {}
}

/// Main iOS Studio Host ViewController:
///   - Hosts WKWebView with `TeleNativeBridge` (`WKScriptMessageHandler`)
///   - Listens to `UIKeyboardWillChangeFrame` for smooth Virtual Keyboard ergonomics
///   - Observes App Groups Darwin notifications (`group.com.leequangthang.telelanguage`) for instant Safari Extension SM-2 sync
///   - Triggers Native `UIImpactFeedbackGenerator` / `UINotificationFeedbackGenerator` Haptics
///   - Exports 24kHz TTS `.mp3` and `.json` backup via `UIActivityViewController` / Files Document Picker
///   - Launches Multi-Tab Native Smart Study Browser (`TeleSmartStudyBrowserViewController`) with PiP & Tap-to-Translate
final class TeleStudioViewController: UIViewController, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate {
    private var webView: WKWebView!
    private let selectionHaptic = UISelectionFeedbackGenerator()
    private let mediumHaptic = UIImpactFeedbackGenerator(style: .medium)
    private let notifHaptic = UINotificationFeedbackGenerator()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.05, green: 0.06, blue: 0.13, alpha: 1.0)
        setupWebView()
        registerSystemObservers()
        loadStudioEntry()
    }

    private func setupWebView() {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(TeleBundleSchemeHandler(), forURLScheme: "teleapp")
        config.allowsInlineMediaPlayback = true
        config.allowsAirPlayForMediaPlayback = true
        config.allowsPictureInPictureMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []

        let userContent = WKUserContentController()
        userContent.add(self, name: "TeleNativeBridge")
        config.userContentController = userContent

        webView = WKWebView(frame: view.bounds, configuration: config)
        webView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.bounces = false
        webView.allowsBackForwardNavigationGestures = false
        webView.isOpaque = false
        webView.backgroundColor = .clear
        if #available(iOS 16.4, *) {
            webView.isInspectable = false
        }
        view.addSubview(webView)
    }

    private func loadStudioEntry() {
        if let url = URL(string: "teleapp://appassets.telelanguage.local/index.html") {
            webView.load(URLRequest(url: url))
        }
    }

    private func registerSystemObservers() {
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(handleKeyboardFrameChange(_:)),
            name: UIResponder.keyboardWillChangeFrameNotification,
            object: nil
        )
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(handleKeyboardWillHide(_:)),
            name: UIResponder.keyboardWillHideNotification,
            object: nil
        )
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(handleAppWillEnterForeground),
            name: UIApplication.willEnterForegroundNotification,
            object: nil
        )
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(handleDeepLinkNotification(_:)),
            name: Notification.Name("TeleOpenDeepLinkNotification"),
            object: nil
        )
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(handleLowPowerNotification(_:)),
            name: Notification.Name("TeleLowPowerStateChanged"),
            object: nil
        )

        // Listen for cross-process App Group updates from Safari Web Extension or Action Extension
        let center = CFNotificationCenterGetDarwinNotifyCenter()
        let observer = UnsafeRawPointer(Unmanaged.passUnretained(self).toOpaque())
        CFNotificationCenterAddObserver(
            center,
            observer,
            { _, observerPtr, _, _, _ in
                guard let observerPtr = observerPtr else { return }
                let vc = Unmanaged<TeleStudioViewController>.fromOpaque(observerPtr).takeUnretainedValue()
                DispatchQueue.main.async {
                    vc.pushSharedAppGroupStorageToWebView()
                }
            },
            AppGroupStorageManager.darwinNotificationName as CFString,
            nil,
            .deliverImmediately
        )
    }

    @objc private func handleKeyboardFrameChange(_ note: Notification) {
        guard let endFrame = note.userInfo?[UIResponder.keyboardFrameEndUserInfoKey] as? CGRect else { return }
        let converted = view.convert(endFrame, from: nil)
        let overlap = max(0, view.bounds.height - converted.origin.y)
        webView.evaluateJavaScript("window.__teleOnNativeKeyboardInset && window.__teleOnNativeKeyboardInset(\(Int(overlap)));", completionHandler: nil)
    }

    @objc private func handleKeyboardWillHide(_ note: Notification) {
        webView.evaluateJavaScript("window.__teleOnNativeKeyboardInset && window.__teleOnNativeKeyboardInset(0);", completionHandler: nil)
    }

    @objc private func handleAppWillEnterForeground() {
        pushSharedAppGroupStorageToWebView()
    }

    @objc private func handleDeepLinkNotification(_ note: Notification) {
        guard let raw = note.userInfo?["url"] as? String else { return }
        let escaped = raw.replacingOccurrences(of: "\\", with: "\\\\").replacingOccurrences(of: "'", with: "\\'")
        webView.evaluateJavaScript("window.__teleHandleDeepLink && window.__teleHandleDeepLink('\(escaped)');", completionHandler: nil)
    }

    @objc private func handleLowPowerNotification(_ note: Notification) {
        let low = (note.userInfo?["lowPower"] as? Bool) ?? false
        webView.evaluateJavaScript("window.__teleSetNativeLowPowerMode && window.__teleSetNativeLowPowerMode(\(low ? "true" : "false"));", completionHandler: nil)
    }

    private func pushSharedAppGroupStorageToWebView() {
        let all = AppGroupStorageManager.shared.getAllItems(area: "local")
        guard !all.isEmpty,
              let data = try? JSONSerialization.data(withJSONObject: all, options: []),
              let jsonStr = String(data: data, encoding: .utf8) else { return }
        let escaped = jsonStr
            .replacingOccurrences(of: "\\", with: "\\\\")
            .replacingOccurrences(of: "'", with: "\\'")
            .replacingOccurrences(of: "\n", with: "\\n")
        webView.evaluateJavaScript("window.__teleOnNativeStoragePush && window.__teleOnNativeStoragePush('\(escaped)', 'local');", completionHandler: nil)
    }

    // MARK: - WKScriptMessageHandler (TeleNativeBridge)
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "TeleNativeBridge",
              let body = message.body as? [String: Any],
              let cbId = body["cbId"] as? String,
              let method = body["method"] as? String else { return }
        let payload = (body["payload"] as? [String: Any]) ?? [:]

        switch method {
        case "HAPTIC_FEEDBACK":
            let kind = (payload["kind"] as? String) ?? "selection"
            if kind == "success" { notifHaptic.notificationOccurred(.success) }
            else if kind == "medium" { mediumHaptic.impactOccurred() }
            else { selectionHaptic.selectionChanged() }
            replyToJs(cbId: cbId, result: ["ok": true])

        case "STORAGE_GET_ALL":
            let area = (payload["areaName"] as? String) ?? "local"
            let items = AppGroupStorageManager.shared.getAllItems(area: area)
            replyToJs(cbId: cbId, result: ["ok": true, "items": items])

        case "STORAGE_SET":
            let area = (payload["areaName"] as? String) ?? "local"
            if let items = payload["items"] as? [String: Any] {
                AppGroupStorageManager.shared.setItems(items, area: area, notifyPeers: false)
            }
            replyToJs(cbId: cbId, result: ["ok": true])

        case "STORAGE_REMOVE":
            let area = (payload["areaName"] as? String) ?? "local"
            let keys = (payload["keys"] as? [String]) ?? []
            AppGroupStorageManager.shared.removeKeys(keys, area: area)
            replyToJs(cbId: cbId, result: ["ok": true])

        case "STORAGE_CLEAR":
            let area = (payload["areaName"] as? String) ?? "local"
            AppGroupStorageManager.shared.clearArea(area)
            replyToJs(cbId: cbId, result: ["ok": true])

        case "NATIVE_HTTP_FETCH":
            let urlStr = (payload["url"] as? String) ?? ""
            let httpMethod = (payload["method"] as? String) ?? "GET"
            let headers = (payload["headers"] as? [String: String]) ?? [:]
            let reqBody = payload["body"] as? String
            TeleNetworkAndEdgeTtsProxy.shared.executeHttpProxy(
                urlStr: urlStr,
                method: httpMethod,
                headers: headers,
                bodyText: reqBody
            ) { res in
                self.replyToJs(cbId: cbId, result: res)
            }

        case "NATIVE_EDGE_TTS_WS":
            let wsUrl = (payload["wsUrl"] as? String) ?? ""
            let cfgMsg = (payload["configMessage"] as? String) ?? ""
            let ssmlMsg = (payload["ssmlMessage"] as? String) ?? ""
            TeleNetworkAndEdgeTtsProxy.shared.synthesizeEdgeNeuralWebSocket(
                wsUrl: wsUrl,
                configMessage: cfgMsg,
                ssmlMessage: ssmlMsg
            ) { res in
                self.replyToJs(cbId: cbId, result: res)
            }

        case "EXPORT_FILE":
            guard let filename = payload["filename"] as? String,
                  let b64 = payload["base64Data"] as? String,
                  let fileData = Data(base64Encoded: b64) else {
                replyToJs(cbId: cbId, error: "Invalid export file payload")
                return
            }
            let tempURL = FileManager.default.temporaryDirectory.appendingPathComponent(filename)
            try? fileData.write(to: tempURL, options: .atomic)
            let activityVC = UIActivityViewController(activityItems: [tempURL], applicationActivities: nil)
            if let pop = activityVC.popoverPresentationController {
                pop.sourceView = self.view
                pop.sourceRect = CGRect(x: self.view.bounds.midX, y: self.view.bounds.midY, width: 1, height: 1)
            }
            present(activityVC, animated: true)
            replyToJs(cbId: cbId, result: ["ok": true, "savedPath": tempURL.path])

        case "SCHEDULE_ALARM":
            let name = (payload["name"] as? String) ?? "pomodoro"
            let delayMs = Double((payload["delayMs"] as? Int) ?? 60000)
            scheduleLocalNotification(
                id: "alarm_\(name)",
                title: "Tele Language · Đồng hồ học tập",
                body: name.lowercased().contains("rest") ? "Đã hết giờ nghỉ! Quay lại phiên học tập trung nào." : "Hoàn thành hiệp Pomodoro! Hãy nghỉ mắt thư giãn vài phút.",
                afterSeconds: max(1, delayMs / 1000.0)
            )
            replyToJs(cbId: cbId, result: ["ok": true])

        case "CLEAR_ALARM":
            let name = (payload["name"] as? String) ?? "pomodoro"
            UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: ["alarm_\(name)"])
            replyToJs(cbId: cbId, result: ["ok": true])

        case "SHOW_LOCAL_NOTIFICATION":
            let id = (payload["id"] as? String) ?? UUID().uuidString
            let title = (payload["title"] as? String) ?? "Tele Language"
            let msgBody = (payload["body"] as? String) ?? ""
            scheduleLocalNotification(id: id, title: title, body: msgBody, afterSeconds: 0.5)
            replyToJs(cbId: cbId, result: ["ok": true])

        case "OPEN_SMART_STUDY_BROWSER":
            let urlStr = (payload["url"] as? String) ?? "https://www.ted.com"
            let browserVC = TeleSmartStudyBrowserViewController(initialUrlString: urlStr)
            browserVC.modalPresentationStyle = .fullScreen
            present(browserVC, animated: true)
            replyToJs(cbId: cbId, result: ["ok": true])

        default:
            replyToJs(cbId: cbId, result: ["ok": true])
        }
    }

    private func scheduleLocalNotification(id: String, title: String, body: String, afterSeconds: TimeInterval) {
        let content = UNMutableNotificationContent()
        content.title = title
        content.body = body
        content.sound = .default
        let trigger = UNTimeIntervalNotificationTrigger(timeInterval: max(0.5, afterSeconds), repeats: false)
        let req = UNNotificationRequest(identifier: id, content: content, trigger: trigger)
        UNUserNotificationCenter.current().add(req, withCompletionHandler: nil)
    }

    private func replyToJs(cbId: String, result: [String: Any]? = nil, error: String? = nil) {
        DispatchQueue.main.async {
            if let error = error {
                let errEsc = error.replacingOccurrences(of: "'", with: "\\'")
                self.webView.evaluateJavaScript("window.__teleNativeCallback('\(cbId)', '\(errEsc)', null);", completionHandler: nil)
                return
            }
            let dict = result ?? ["ok": true]
            guard let data = try? JSONSerialization.data(withJSONObject: dict, options: []),
                  let jsonStr = String(data: data, encoding: .utf8) else {
                self.webView.evaluateJavaScript("window.__teleNativeCallback('\(cbId)', null, '{\"ok\":true}');", completionHandler: nil)
                return
            }
            let escaped = jsonStr
                .replacingOccurrences(of: "\\", with: "\\\\")
                .replacingOccurrences(of: "'", with: "\\'")
                .replacingOccurrences(of: "\n", with: "\\n")
            self.webView.evaluateJavaScript("window.__teleNativeCallback('\(cbId)', null, '\(escaped)');", completionHandler: nil)
        }
    }

    // Request native Microphone permission seamlessly for Dictation & Shadowing Studio
    @available(iOS 15.0, *)
    func webView(
        _ webView: WKWebView,
        requestMediaCapturePermissionFor origin: WKSecurityOrigin,
        initiatedByFrame frame: WKFrameInfo,
        type: WKMediaCaptureType,
        decisionHandler: @escaping (WKPermissionDecision) -> Void
    ) {
        decisionHandler(.grant)
    }
}
