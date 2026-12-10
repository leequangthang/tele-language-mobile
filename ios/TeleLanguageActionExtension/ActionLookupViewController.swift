import UIKit
import UniformTypeIdentifiers
import AVFoundation

/// Tele Language v1.2 (Build 6.0.5) — iOS Action Extension / Share Sheet ("Tra từ Tele Language")
final class ActionLookupViewController: UIViewController {
    private let wordLabel = UILabel()
    private let meaningLabel = UILabel()
    private let saveBtn = UIButton(type: .system)
    private let openBrowserBtn = UIButton(type: .system)
    private let speechSynthesizer = AVSpeechSynthesizer()
    private var extractedText: String = ""
    private var extractedUrl: URL? = nil
    private var translatedMeaning: String = ""

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor.black.withAlphaComponent(0.45)
        buildFloatingSheetUI()
        extractSharedInput()
    }

    private func buildFloatingSheetUI() {
        let card = UIView()
        card.backgroundColor = UIColor.secondarySystemBackground
        card.layer.cornerRadius = 22
        card.translatesAutoresizingMaskIntoConstraints = false

        let header = UILabel()
        header.text = "⚡ Tra từ Tele Language"
        header.font = .systemFont(ofSize: 13, weight: .heavy)
        header.textColor = UIColor(red: 0.29, green: 0.42, blue: 0.98, alpha: 1.0)

        wordLabel.font = .boldSystemFont(ofSize: 20)
        wordLabel.numberOfLines = 2
        wordLabel.text = "Đang đọc nội dung..."

        meaningLabel.font = .systemFont(ofSize: 16, weight: .medium)
        meaningLabel.numberOfLines = 6
        meaningLabel.textColor = .secondaryLabel
        meaningLabel.text = "Đang dịch ngữ cảnh..."

        let speakBtn = UIButton(type: .system)
        speakBtn.setTitle("🔊 Nghe Neural TTS", for: .normal)
        speakBtn.titleLabel?.font = .boldSystemFont(ofSize: 14)
        speakBtn.addTarget(self, action: #selector(speakTapped), for: .touchUpInside)

        saveBtn.setTitle("+ Lưu vào kho SM-2", for: .normal)
        saveBtn.titleLabel?.font = .boldSystemFont(ofSize: 14)
        saveBtn.backgroundColor = UIColor(red: 0.29, green: 0.42, blue: 0.98, alpha: 1.0)
        saveBtn.setTitleColor(.white, for: .normal)
        saveBtn.layer.cornerRadius = 11
        saveBtn.heightAnchor.constraint(greaterThanOrEqualToConstant: 44).isActive = true
        saveBtn.addTarget(self, action: #selector(saveSm2Tapped), for: .touchUpInside)

        openBrowserBtn.setTitle("🌐 Mở trong Smart Study Browser", for: .normal)
        openBrowserBtn.titleLabel?.font = .boldSystemFont(ofSize: 14)
        openBrowserBtn.isHidden = true
        openBrowserBtn.addTarget(self, action: #selector(openInSmartBrowserTapped), for: .touchUpInside)

        let closeBtn = UIButton(type: .system)
        closeBtn.setTitle("Đóng", for: .normal)
        closeBtn.addTarget(self, action: #selector(closeExtension), for: .touchUpInside)

        let actionsRow = UIStackView(arrangedSubviews: [speakBtn, saveBtn])
        actionsRow.axis = .horizontal
        actionsRow.spacing = 12
        actionsRow.distribution = .fillEqually

        let stack = UIStackView(arrangedSubviews: [header, wordLabel, meaningLabel, actionsRow, openBrowserBtn, closeBtn])
        stack.axis = .vertical
        stack.spacing = 14
        stack.translatesAutoresizingMaskIntoConstraints = false

        card.addSubview(stack)
        view.addSubview(card)

        NSLayoutConstraint.activate([
            card.leadingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.leadingAnchor, constant: 14),
            card.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor, constant: -14),
            card.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -14),

            stack.topAnchor.constraint(equalTo: card.topAnchor, constant: 18),
            stack.leadingAnchor.constraint(equalTo: card.leadingAnchor, constant: 18),
            stack.trailingAnchor.constraint(equalTo: card.trailingAnchor, constant: -18),
            stack.bottomAnchor.constraint(equalTo: card.bottomAnchor, constant: -18)
        ])
    }

    private func extractSharedInput() {
        guard let items = extensionContext?.inputItems as? [NSExtensionItem] else { return }
        for item in items {
            guard let attachments = item.attachments else { continue }
            for provider in attachments {
                if provider.hasItemConformingToTypeIdentifier(UTType.url.identifier) {
                    provider.loadItem(forTypeIdentifier: UTType.url.identifier, options: nil) { [weak self] data, _ in
                        if let url = data as? URL {
                            DispatchQueue.main.async {
                                self?.extractedUrl = url
                                self?.extractedText = url.host ?? url.absoluteString
                                self?.wordLabel.text = url.host ?? "Trang web ngoại ngữ"
                                self?.meaningLabel.text = url.absoluteString
                                self?.openBrowserBtn.isHidden = false
                            }
                        }
                    }
                    return
                }
                if provider.hasItemConformingToTypeIdentifier(UTType.plainText.identifier) {
                    provider.loadItem(forTypeIdentifier: UTType.plainText.identifier, options: nil) { [weak self] data, _ in
                        if let txt = data as? String {
                            DispatchQueue.main.async {
                                self?.handleExtractedText(txt)
                            }
                        }
                    }
                    return
                }
            }
        }
    }

    private func handleExtractedText(_ raw: String) {
        let trimmed = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        extractedText = trimmed
        wordLabel.text = trimmed
        if let u = URL(string: trimmed), u.scheme?.hasPrefix("http") == true {
            extractedUrl = u
            openBrowserBtn.isHidden = false
        }

        let q = trimmed.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) ?? ""
        let apiUrl = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=vi&dt=t&q=\(q)"
        TeleNetworkAndEdgeTtsProxy.shared.executeHttpProxy(urlStr: apiUrl) { [weak self] res in
            DispatchQueue.main.async {
                guard let bodyText = res["bodyText"] as? String,
                      let data = bodyText.data(using: .utf8),
                      let arr = try? JSONSerialization.jsonObject(with: data) as? [Any],
                      let sentences = arr.first as? [[Any]] else {
                    self?.translatedMeaning = trimmed
                    self?.meaningLabel.text = "Chạm + Lưu SM-2 để đưa vào sổ từ Tele Language."
                    return
                }
                let joined = sentences.compactMap { $0.first as? String }.joined()
                self?.translatedMeaning = joined
                self?.meaningLabel.text = joined
            }
        }
    }

    @objc private func speakTapped() {
        guard !extractedText.isEmpty else { return }
        let utterance = AVSpeechUtterance(string: extractedText)
        utterance.rate = 0.48
        speechSynthesizer.speak(utterance)
    }

    @objc private func saveSm2Tapped() {
        guard !extractedText.isEmpty else { return }
        _ = AppGroupStorageManager.shared.enqueueExternalSm2Word(
            word: extractedText,
            translation: translatedMeaning.isEmpty ? extractedText : translatedMeaning,
            context: extractedText
        )
        UINotificationFeedbackGenerator().notificationOccurred(.success)
        saveBtn.setTitle("✓ Đã đồng bộ về kho SM-2", for: .normal)
        saveBtn.isEnabled = false
    }

    @objc private func openInSmartBrowserTapped() {
        guard let target = extractedUrl?.absoluteString.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed),
              let deepUrl = URL(string: "telelanguage://browser?url=\(target)") else { return }
        extensionContext?.open(deepUrl) { [weak self] _ in
            self?.closeExtension()
        }
    }

    @objc private func closeExtension() {
        extensionContext?.completeRequest(returningItems: nil, completionHandler: nil)
    }
}
