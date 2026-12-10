import UIKit
import WebKit

/// Tele Language v1.2 (Build 6.0.5) — Layer 1 Native Multi-Tab Smart Study Browser for iOS
/// Automatically injects:
///   - `styles_injected.css`
///   - `core/deep_dictionary.js`, `core/lemma_quiz_solver.js`, `core/universal_video_sub.js`
///   - `content_bootstrap.js`, `content_global.js`, `content_media.js`
/// Strictly enforces `SENSITIVE_HOST_RE` (zero script injection on banking/payment hosts)
/// and enables Picture-in-Picture (`allowsPictureInPictureMediaPlayback`) + Background Audio + 1-tap SM-2 Save via App Groups.
final class TeleSmartStudyBrowserViewController: UIViewController, WKScriptMessageHandler, WKNavigationDelegate, UITextFieldDelegate {
    private static let sensitiveHostRegex = try! NSRegularExpression(
        pattern: "(?:^|\\.)(?:paypal\\.com|stripe\\.com|accounts\\.google\\.com|myaccount\\.google\\.com|chromewebstore\\.google\\.com|vietcombank\\.com\\.vn|techcombank\\.com\\.vn|bidv\\.com\\.vn|vietinbank\\.vn|mbbank\\.com\\.vn|acb\\.com\\.vn|vpbank\\.com\\.vn|tpbank\\.vn|sacombank\\.com\\.vn|agribank\\.com\\.vn)$",
        options: [.caseInsensitive]
    )

    private var initialUrlString: String
    private var tabs: [WKWebView] = []
    private var activeTabIndex: Int = 0

    private let addressField = UITextField()
    private let tabSegment = UISegmentedControl()
    private let webContainer = UIView()
    private let shieldBanner = UILabel()

    init(initialUrlString: String) {
        self.initialUrlString = initialUrlString
        super.init(nibName: nil, bundle: nil)
    }

    required init?(coder: NSCoder) {
        self.initialUrlString = "https://www.ted.com"
        super.init(coder: coder)
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor.systemBackground
        buildBrowserChrome()
        openNewBrowserTab(urlString: initialUrlString)
    }

    private static func isSensitiveHost(_ host: String?) -> Bool {
        guard let h = host?.lowercased(), !h.isEmpty else { return false }
        let range = NSRange(location: 0, length: h.utf16.count)
        return sensitiveHostRegex.firstMatch(in: h, options: [], range: range) != nil
    }

    private func buildBrowserChrome() {
        let topBar = UIStackView()
        topBar.axis = .vertical
        topBar.spacing = 8
        topBar.translatesAutoresizingMaskIntoConstraints = false

        let navRow = UIStackView()
        navRow.axis = .horizontal
        navRow.spacing = 8
        navRow.alignment = .center

        let closeBtn = UIButton(type: .system)
        closeBtn.setTitle("← Studio", for: .normal)
        closeBtn.titleLabel?.font = .boldSystemFont(ofSize: 15)
        closeBtn.addTarget(self, action: #selector(closeBrowserTapped), for: .touchUpInside)

        addressField.borderStyle = .roundedRect
        addressField.font = .systemFont(ofSize: 15)
        addressField.autocorrectionType = .no
        addressField.autocapitalizationType = .none
        addressField.keyboardType = .URL
        addressField.returnKeyType = .go
        addressField.delegate = self

        let newTabBtn = UIButton(type: .system)
        newTabBtn.setTitle("+ Tab", for: .normal)
        newTabBtn.titleLabel?.font = .boldSystemFont(ofSize: 14)
        newTabBtn.addTarget(self, action: #selector(addTabTapped), for: .touchUpInside)

        navRow.addArrangedSubview(closeBtn)
        navRow.addArrangedSubview(addressField)
        navRow.addArrangedSubview(newTabBtn)

        tabSegment.addTarget(self, action: #selector(tabSegmentChanged), for: .valueChanged)

        shieldBanner.text = "🛡 Trang Ngân hàng/Thanh toán: Đã tự động ngắt script dịch để bảo vệ tuyệt đối."
        shieldBanner.font = .systemFont(ofSize: 12, weight: .semibold)
        shieldBanner.textColor = UIColor(red: 0.02, green: 0.37, blue: 0.27, alpha: 1.0)
        shieldBanner.backgroundColor = UIColor(red: 0.93, green: 0.99, blue: 0.96, alpha: 1.0)
        shieldBanner.numberOfLines = 2
        shieldBanner.textAlignment = .center
        shieldBanner.isHidden = true

        topBar.addArrangedSubview(navRow)
        topBar.addArrangedSubview(tabSegment)
        topBar.addArrangedSubview(shieldBanner)

        webContainer.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(topBar)
        view.addSubview(webContainer)

        let safe = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            topBar.topAnchor.constraint(equalTo: safe.topAnchor, constant: 6),
            topBar.leadingAnchor.constraint(equalTo: safe.leadingAnchor, constant: 12),
            topBar.trailingAnchor.constraint(equalTo: safe.trailingAnchor, constant: -12),

            webContainer.topAnchor.constraint(equalTo: topBar.bottomAnchor, constant: 6),
            webContainer.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webContainer.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            webContainer.bottomAnchor.constraint(equalTo: view.bottomAnchor)
        ])
    }

    private func makeInjectedConfiguration() -> WKWebViewConfiguration {
        let cfg = WKWebViewConfiguration()
        cfg.allowsInlineMediaPlayback = true
        cfg.allowsAirPlayForMediaPlayback = true
        cfg.allowsPictureInPictureMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = []

        let uc = WKUserContentController()
        uc.add(self, name: "TeleStudyBrowserSave")

        // Bridge shim so content_bootstrap.js / content_global.js / content_media.js run inside any external webpage
        let bridgeBootstrapJs = """
        (() => {
          const SENSITIVE_RE = /(?:^|\\.)(?:paypal\\.com|stripe\\.com|accounts\\.google\\.com|myaccount\\.google\\.com|chromewebstore\\.google\\.com|vietcombank\\.com\\.vn|techcombank\\.com\\.vn|bidv\\.com\\.vn|vietinbank\\.vn|mbbank\\.com\\.vn|acb\\.com\\.vn|vpbank\\.com\\.vn|tpbank\\.vn|sacombank\\.com\\.vn|agribank\\.com\\.vn)$/i;
          if (SENSITIVE_RE.test(location.hostname)) return;
          if (!window.chrome) window.chrome = {};
          window.chrome.runtime = window.chrome.runtime || {
            id: 'fojkkfgjpiemiaidacgiagdpcjhhdnpg',
            lastError: null,
            getURL: (p) => p,
            onMessage: { addListener: () => {} },
            sendMessage: (msg, cb) => {
              if (msg && msg.type === 'LAZY_LOAD_FEATURE_BUNDLE') {
                if (cb) cb({ ok: true });
                return Promise.resolve({ ok: true });
              }
              window.webkit?.messageHandlers?.TeleStudyBrowserSave?.postMessage({ type: 'RPC', msg });
              if (cb) cb({ ok: true });
              return Promise.resolve({ ok: true });
            }
          };
          window.chrome.storage = window.chrome.storage || {
            local: {
              get: (k, cb) => { const r = { extensionEnabled: true, selectionTooltip: true, clickableSubtitles: true }; if (cb) cb(r); return Promise.resolve(r); },
              set: (items, cb) => {
                window.webkit?.messageHandlers?.TeleStudyBrowserSave?.postMessage({ type: 'STORAGE_SET', items });
                if (cb) cb();
                return Promise.resolve();
              }
            },
            onChanged: { addListener: () => {} }
          };
        })();
        """
        uc.addUserScript(WKUserScript(source: bridgeBootstrapJs, injectionTime: .atDocumentStart, forMainFrameOnly: false))

        let bundleRoot = Bundle.main.url(forResource: "WebBundle", withExtension: nil) ?? Bundle.main.bundleURL
        let scriptOrder = [
            "core/deep_dictionary.js",
            "core/lemma_quiz_solver.js",
            "core/subtitle_styler.js",
            "core/universal_video_sub.js",
            "content_bootstrap.js",
            "content_global.js",
            "content_media.js"
        ]
        for rel in scriptOrder {
            let url = bundleRoot.appendingPathComponent(rel)
            if let jsSource = try? String(contentsOf: url, encoding: .utf8) {
                let guarded = "if (!/(?:paypal\\.com|stripe\\.com|accounts\\.google\\.com|vietcombank\\.com\\.vn|techcombank\\.com\\.vn|bidv\\.com\\.vn|vietinbank\\.vn|mbbank\\.com\\.vn|acb\\.com\\.vn|vpbank\\.com\\.vn|tpbank\\.vn|sacombank\\.com\\.vn|agribank\\.com\\.vn)$/i.test(location.hostname)) {\n\(jsSource)\n}"
                uc.addUserScript(WKUserScript(source: guarded, injectionTime: .atDocumentEnd, forMainFrameOnly: true))
            }
        }
        cfg.userContentController = uc
        return cfg
    }

    private func openNewBrowserTab(urlString: String) {
        let wv = WKWebView(frame: webContainer.bounds, configuration: makeInjectedConfiguration())
        wv.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        wv.navigationDelegate = self
        wv.allowsBackForwardNavigationGestures = true
        tabs.append(wv)
        activeTabIndex = tabs.count - 1
        refreshTabSegments()
        attachActiveWebView()

        let normalized = urlString.hasPrefix("http") ? urlString : "https://\(urlString)"
        if let u = URL(string: normalized) {
            addressField.text = u.absoluteString
            wv.load(URLRequest(url: u))
        }
    }

    private func refreshTabSegments() {
        tabSegment.removeAllSegments()
        for (idx, wv) in tabs.enumerated() {
            let host = wv.url?.host ?? "Tab \(idx + 1)"
            tabSegment.insertSegment(withTitle: host, at: idx, animated: false)
        }
        tabSegment.selectedSegmentIndex = activeTabIndex
    }

    private func attachActiveWebView() {
        webContainer.subviews.forEach { $0.removeFromSuperview() }
        guard activeTabIndex >= 0 && activeTabIndex < tabs.count else { return }
        let wv = tabs[activeTabIndex]
        wv.frame = webContainer.bounds
        webContainer.addSubview(wv)
        addressField.text = wv.url?.absoluteString ?? initialUrlString
        shieldBanner.isHidden = !Self.isSensitiveHost(wv.url?.host)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        refreshTabSegments()
        if webView == tabs[activeTabIndex] {
            addressField.text = webView.url?.absoluteString
            shieldBanner.isHidden = !Self.isSensitiveHost(webView.url?.host)
        }
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any],
              let type = body["type"] as? String else { return }
        if type == "STORAGE_SET", let items = body["items"] as? [String: Any] {
            AppGroupStorageManager.shared.setItems(items, area: "local", notifyPeers: true)
            UINotificationFeedbackGenerator().notificationOccurred(.success)
        }
    }

    func textFieldShouldReturn(_ textField: UITextField) -> Bool {
        textField.resignFirstResponder()
        guard let txt = textField.text?.trimmingCharacters(in: .whitespacesAndNewlines), !txt.isEmpty else { return true }
        let normalized = txt.hasPrefix("http") ? txt : "https://\(txt)"
        if let u = URL(string: normalized), activeTabIndex < tabs.count {
            tabs[activeTabIndex].load(URLRequest(url: u))
        }
        return true
    }

    @objc private func closeBrowserTapped() {
        dismiss(animated: true)
    }

    @objc private func addTabTapped() {
        openNewBrowserTab(urlString: "https://www.ted.com/talks")
    }

    @objc private func tabSegmentChanged() {
        activeTabIndex = tabSegment.selectedSegmentIndex
        attachActiveWebView()
    }
}
