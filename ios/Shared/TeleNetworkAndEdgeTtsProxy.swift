import Foundation

/// Tele Language v1.2 (Build 6.0.5) — Native Network & Edge Neural TTS 24kHz WebSocket Proxy
/// Replaces Manifest V3 declarativeNetRequest & offscreen WebSocket headers on iOS WKWebView:
///   - Injects Edge 143 Origin, User-Agent, Sec-CH-UA, Cookie muid, and Sec-MS-GEC v2 parameters
///   - Bypasses WKWebView CORS / Origin restrictions for translate.googleapis.com, clients5.google.com,
///     api.dictionaryapi.dev, api.datamuse.com, and *.supabase.co
public final class TeleNetworkAndEdgeTtsProxy {
    public static let shared = TeleNetworkAndEdgeTtsProxy()

    private let session: URLSession
    private let sessionEdgeMuid: String

    private init() {
        let cfg = URLSessionConfiguration.ephemeral
        cfg.timeoutIntervalForRequest = 18
        cfg.timeoutIntervalForResource = 30
        self.session = URLSession(configuration: cfg)
        self.sessionEdgeMuid = UUID().uuidString.replacingOccurrences(of: "-", with: "").uppercased()
    }

    public func executeHttpProxy(
        urlStr: String,
        method: String = "GET",
        headers: [String: String] = [:],
        bodyText: String? = nil,
        completion: @escaping ([String: Any]) -> Void
    ) {
        guard let url = URL(string: urlStr) else {
            completion(["okProxy": false, "error": "Invalid URL"])
            return
        }
        var req = URLRequest(url: url)
        req.httpMethod = method
        for (k, v) in headers {
            req.setValue(v, forHTTPHeaderField: k)
        }
        if req.value(forHTTPHeaderField: "User-Agent") == nil {
            req.setValue(
                "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
                forHTTPHeaderField: "User-Agent"
            )
        }
        if let bodyText = bodyText {
            req.httpBody = bodyText.data(using: .utf8)
        }

        session.dataTask(with: req) { data, response, error in
            if let error = error {
                completion(["okProxy": false, "error": error.localizedDescription])
                return
            }
            let httpRes = response as? HTTPURLResponse
            let status = httpRes?.statusCode ?? 200
            let contentType = httpRes?.value(forHTTPHeaderField: "Content-Type") ?? "application/json"
            let rawData = data ?? Data()

            if contentType.contains("audio/") || contentType.contains("octet-stream") || contentType.contains("image/") {
                completion([
                    "okProxy": true,
                    "status": status,
                    "contentType": contentType,
                    "bodyBase64": rawData.base64EncodedString()
                ])
            } else {
                let text = String(data: rawData, encoding: .utf8) ?? ""
                completion([
                    "okProxy": true,
                    "status": status,
                    "contentType": contentType,
                    "bodyText": text
                ])
            }
        }.resume()
    }

    /// Executes a full Microsoft Edge Read-Aloud 24kHz 48kbps Mono MP3 WebSocket synthesis turn
    public func synthesizeEdgeNeuralWebSocket(
        wsUrl: String,
        configMessage: String,
        ssmlMessage: String,
        completion: @escaping ([String: Any]) -> Void
    ) {
        guard let url = URL(string: wsUrl) else {
            completion(["ok": false, "error": "Invalid Edge TTS WebSocket URL"])
            return
        }

        var req = URLRequest(url: url)
        req.timeoutInterval = 15
        req.setValue("chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold", forHTTPHeaderField: "Origin")
        req.setValue(
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0",
            forHTTPHeaderField: "User-Agent"
        )
        req.setValue("\"Microsoft Edge\";v=\"143\", \"Chromium\";v=\"143\", \"Not A(Brand\";v=\"24\"", forHTTPHeaderField: "Sec-CH-UA")
        req.setValue("\"Windows\"", forHTTPHeaderField: "Sec-CH-UA-Platform")
        req.setValue("muid=\(sessionEdgeMuid);", forHTTPHeaderField: "Cookie")
        req.setValue("no-cache", forHTTPHeaderField: "Pragma")
        req.setValue("no-cache", forHTTPHeaderField: "Cache-Control")

        let wsTask = session.webSocketTask(with: req)
        var audioBuffer = Data()
        let lock = NSLock()
        var settled = false

        func finish(_ payload: [String: Any]) {
            lock.lock()
            defer { lock.unlock() }
            guard !settled else { return }
            settled = true
            wsTask.cancel(with: .normalClosure, reason: nil)
            completion(payload)
        }

        func receiveLoop() {
            wsTask.receive { result in
                switch result {
                case .failure(let err):
                    if !audioBuffer.isEmpty {
                        finish(["ok": true, "audioBase64": audioBuffer.base64EncodedString()])
                    } else {
                        finish(["ok": false, "error": err.localizedDescription, "closeCode": 1006])
                    }
                case .success(let message):
                    switch message {
                    case .string(let txt):
                        if txt.contains("Path:turn.end") {
                            if audioBuffer.isEmpty {
                                finish(["ok": false, "error": "Empty Edge audio payload"])
                            } else {
                                finish(["ok": true, "audioBase64": audioBuffer.base64EncodedString()])
                            }
                            return
                        }
                        receiveLoop()
                    case .data(let frameData):
                        if frameData.count > 2 {
                            let headerLen = Int(frameData[0]) << 8 | Int(frameData[1])
                            if frameData.count > 2 + headerLen {
                                let headerData = frameData.subdata(in: 2..<(2 + headerLen))
                                let headerStr = String(data: headerData, encoding: .utf8) ?? ""
                                if headerStr.contains("Path:audio") {
                                    let mp3Slice = frameData.subdata(in: (2 + headerLen)..<frameData.count)
                                    lock.lock()
                                    audioBuffer.append(mp3Slice)
                                    lock.unlock()
                                }
                            }
                        }
                        receiveLoop()
                    @unknown default:
                        receiveLoop()
                    }
                }
            }
        }

        wsTask.resume()
        receiveLoop()

        wsTask.send(.string(configMessage)) { err in
            if let err = err {
                finish(["ok": false, "error": err.localizedDescription])
                return
            }
            wsTask.send(.string(ssmlMessage)) { err2 in
                if let err2 = err2 {
                    finish(["ok": false, "error": err2.localizedDescription])
                }
            }
        }

        DispatchQueue.global().asyncAfter(deadline: .now() + 20) {
            if !audioBuffer.isEmpty {
                finish(["ok": true, "audioBase64": audioBuffer.base64EncodedString()])
            } else {
                finish(["ok": false, "error": "Edge Neural TTS timeout"])
            }
        }
    }
}
