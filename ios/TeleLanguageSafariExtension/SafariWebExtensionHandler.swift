import SafariServices
import Foundation

/// Tele Language v1.2 (Build 6.0.5) — Native iOS Safari Web Extension Handler
/// Bridges `browser.runtime.sendNativeMessage("application.id", ...)` from Safari tabs
/// directly into `AppGroupStorageManager` (`group.com.leequangthang.telelanguage`) and `TeleNetworkAndEdgeTtsProxy`
/// so Tap-to-Translate, Bilingual Video Subtitles, Neural TTS 24kHz, and SM-2 card saves sync instantaneously with the main iOS app!
final class SafariWebExtensionHandler: NSObject, NSExtensionRequestHandling {
    func beginRequest(with context: NSExtensionContext) {
        guard let item = context.inputItems.first as? NSExtensionItem,
              let message = item.userInfo?[SFExtensionMessageKey] as? [String: Any] else {
            complete(context: context, response: ["ok": false, "error": "Invalid Safari Extension message"])
            return
        }

        let action = (message["action"] as? String) ?? ""

        switch action {
        case "APPGROUP_GET_ALL":
            let area = (message["areaName"] as? String) ?? "local"
            let items = AppGroupStorageManager.shared.getAllItems(area: area)
            complete(context: context, response: ["ok": true, "items": items])

        case "APPGROUP_SET_PATCH":
            let area = (message["areaName"] as? String) ?? "local"
            if let patch = message["items"] as? [String: Any] {
                AppGroupStorageManager.shared.setItems(patch, area: area, notifyPeers: true)
            }
            complete(context: context, response: ["ok": true])

        case "APPGROUP_SAVE_SM2_WORD":
            let word = (message["word"] as? String) ?? ""
            let translation = (message["translation"] as? String) ?? ""
            let ctxSentence = (message["context"] as? String) ?? ""
            let lang = message["lang"] as? String
            let savedCard = AppGroupStorageManager.shared.enqueueExternalSm2Word(
                word: word,
                translation: translation,
                context: ctxSentence,
                explicitLang: lang
            )
            complete(context: context, response: ["ok": true, "card": savedCard])

        case "SAFARI_EDGE_TTS_SYNTHESIZE":
            let wsUrl = (message["wsUrl"] as? String) ?? ""
            let cfgMsg = (message["configMessage"] as? String) ?? ""
            let ssmlMsg = (message["ssmlMessage"] as? String) ?? ""
            TeleNetworkAndEdgeTtsProxy.shared.synthesizeEdgeNeuralWebSocket(
                wsUrl: wsUrl,
                configMessage: cfgMsg,
                ssmlMessage: ssmlMsg
            ) { res in
                self.complete(context: context, response: res)
            }

        default:
            complete(context: context, response: ["ok": true])
        }
    }

    private func complete(context: NSExtensionContext, response: [String: Any]) {
        let item = NSExtensionItem()
        item.userInfo = [SFExtensionMessageKey: response]
        context.completeRequest(returningItems: [item], completionHandler: nil)
    }
}
