import Foundation
import SQLite3

/// Tele Language v1.2 (Build 6.0.5) — Shared App Group Storage Engine (SQLite + UserDefaults + Darwin IPC)
/// Shared across:
///   1. TeleLanguageApp (Main Studio WKWebView & In-App Smart Study Browser)
///   2. TeleLanguageSafariExtension (Safari Tap-to-Translate & Bilingual Subtitles)
///   3. TeleLanguageActionExtension (System Share Sheet / Action Extension "Tra từ Tele Language")
public final class AppGroupStorageManager {
    public static let shared = AppGroupStorageManager()
    public static let appGroupId = "group.com.leequangthang.telelanguage"
    public static let darwinNotificationName = "com.leequangthang.telelanguage.storageChanged"

    private let queue = DispatchQueue(label: "com.leequangthang.telelanguage.appgroup.sqlite", qos: .userInitiated)
    private var db: OpaquePointer?
    private let defaults: UserDefaults?

    private init() {
        self.defaults = UserDefaults(suiteName: Self.appGroupId)
        openDatabaseIfNeeded()
    }

    private func containerDatabaseURL() -> URL {
        if let groupURL = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: Self.appGroupId) {
            return groupURL.appendingPathComponent("tele_language_shared_v605.sqlite3")
        }
        let docURL = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first!
        return docURL.appendingPathComponent("tele_language_shared_v605.sqlite3")
    }

    private func openDatabaseIfNeeded() {
        queue.sync {
            guard db == nil else { return }
            let url = containerDatabaseURL()
            if sqlite3_open_v2(url.path, &db, SQLITE_OPEN_CREATE | SQLITE_OPEN_READWRITE | SQLITE_OPEN_FULLMUTEX, nil) == SQLITE_OK {
                let createSQL = """
                PRAGMA journal_mode=WAL;
                CREATE TABLE IF NOT EXISTS tele_kv_store (
                    area TEXT NOT NULL,
                    key TEXT NOT NULL,
                    json_value TEXT NOT NULL,
                    updated_at_ms INTEGER NOT NULL,
                    PRIMARY KEY (area, key)
                );
                """
                sqlite3_exec(db, createSQL, nil, nil, nil)
            }
        }
    }

    public func getAllItems(area: String = "local") -> [String: Any] {
        var result: [String: Any] = [:]
        queue.sync {
            guard let db = db else { return }
            let sql = "SELECT key, json_value FROM tele_kv_store WHERE area = ?;"
            var stmt: OpaquePointer?
            if sqlite3_prepare_v2(db, sql, -1, &stmt, nil) == SQLITE_OK {
                sqlite3_bind_text(stmt, 1, (area as NSString).utf8String, -1, nil)
                while sqlite3_step(stmt) == SQLITE_ROW {
                    if let kPtr = sqlite3_column_text(stmt, 0),
                       let vPtr = sqlite3_column_text(stmt, 1) {
                        let key = String(cString: kPtr)
                        let jsonStr = String(cString: vPtr)
                        if let data = jsonStr.data(using: .utf8),
                           let parsed = try? JSONSerialization.jsonObject(with: data, options: [.fragmentsAllowed]) {
                            result[key] = parsed
                        }
                    }
                }
            }
            sqlite3_finalize(stmt)
        }
        return result
    }

    public func setItems(_ items: [String: Any], area: String = "local", notifyPeers: Bool = true) {
        let nowMs = Int64(Date().timeIntervalSince1970 * 1000)
        queue.sync {
            guard let db = db else { return }
            sqlite3_exec(db, "BEGIN TRANSACTION;", nil, nil, nil)
            let sql = """
            INSERT INTO tele_kv_store (area, key, json_value, updated_at_ms)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(area, key) DO UPDATE SET
                json_value = excluded.json_value,
                updated_at_ms = excluded.updated_at_ms;
            """
            var stmt: OpaquePointer?
            if sqlite3_prepare_v2(db, sql, -1, &stmt, nil) == SQLITE_OK {
                for (key, value) in items {
                    guard let jsonData = try? JSONSerialization.data(withJSONObject: value, options: [.fragmentsAllowed]),
                          let jsonStr = String(data: jsonData, encoding: .utf8) else { continue }
                    sqlite3_reset(stmt)
                    sqlite3_bind_text(stmt, 1, (area as NSString).utf8String, -1, nil)
                    sqlite3_bind_text(stmt, 2, (key as NSString).utf8String, -1, nil)
                    sqlite3_bind_text(stmt, 3, (jsonStr as NSString).utf8String, -1, nil)
                    sqlite3_bind_int64(stmt, 4, nowMs)
                    sqlite3_step(stmt)
                }
            }
            sqlite3_finalize(stmt)
            sqlite3_exec(db, "COMMIT;", nil, nil, nil)
        }
        defaults?.set(nowMs, forKey: "lastUpdatedAtMs_\(area)")
        if notifyPeers {
            postDarwinStorageChanged()
        }
    }

    public func removeKeys(_ keys: [String], area: String = "local") {
        queue.sync {
            guard let db = db else { return }
            let sql = "DELETE FROM tele_kv_store WHERE area = ? AND key = ?;"
            var stmt: OpaquePointer?
            if sqlite3_prepare_v2(db, sql, -1, &stmt, nil) == SQLITE_OK {
                for key in keys {
                    sqlite3_reset(stmt)
                    sqlite3_bind_text(stmt, 1, (area as NSString).utf8String, -1, nil)
                    sqlite3_bind_text(stmt, 2, (key as NSString).utf8String, -1, nil)
                    sqlite3_step(stmt)
                }
            }
            sqlite3_finalize(stmt)
        }
        postDarwinStorageChanged()
    }

    public func clearArea(_ area: String = "local") {
        queue.sync {
            guard let db = db else { return }
            let sql = "DELETE FROM tele_kv_store WHERE area = ?;"
            var stmt: OpaquePointer?
            if sqlite3_prepare_v2(db, sql, -1, &stmt, nil) == SQLITE_OK {
                sqlite3_bind_text(stmt, 1, (area as NSString).utf8String, -1, nil)
                sqlite3_step(stmt)
            }
            sqlite3_finalize(stmt)
        }
        postDarwinStorageChanged()
    }

    /// Appends or updates a quick-saved SM-2 vocabulary card from Safari Web Extension or iOS Action Extension
    public func enqueueExternalSm2Word(word: String, translation: String, context: String, explicitLang: String? = nil) -> [String: Any] {
        let all = getAllItems(area: "local")
        var activeLang = explicitLang ?? "en"
        if explicitLang == nil,
           let profile = all["userLearningProfile"] as? [String: Any],
           let studyLang = profile["studyLanguage"] as? String, !studyLang.isEmpty {
            activeLang = studyLang
        }

        let nowMs = Int64(Date().timeIntervalSince1970 * 1000)
        let iso = ISO8601DateFormatter().string(from: Date())
        let cefrDefault: String = {
            switch activeLang {
            case "zh": return "HSK 3"
            case "ko": return "TOPIK 3"
            case "ja": return "JLPT N3"
            default: return "B1"
            }
        }()

        let card: [String: Any] = [
            "id": "ios_ext_\(activeLang)_\(nowMs)",
            "word": word,
            "translation": translation,
            "context": context.isEmpty ? word : context,
            "lang": activeLang,
            "studyLanguage": activeLang,
            "cefrLevel": cefrDefault,
            "deckName": "iOS Safari · Tap-to-Translate",
            "easeFactor": 2.5,
            "interval": 0,
            "repetitions": 0,
            "nextReview": nowMs,
            "createdAt": iso,
            "updatedAtMs": nowMs
        ]

        var vocabList = (all["vocabList"] as? [[String: Any]]) ?? []
        if let idx = vocabList.firstIndex(where: {
            (($0["word"] as? String)?.lowercased() == word.lowercased()) &&
            ((($0["lang"] as? String) ?? "en").lowercased() == activeLang.lowercased())
        }) {
            vocabList[idx] = card
        } else {
            vocabList.insert(card, at: 0)
        }

        var pending = (all["__externalPendingVocabQueue"] as? [[String: Any]]) ?? []
        pending.append(card)
        setItems([
            "vocabList": vocabList,
            "__externalPendingVocabQueue": pending,
            "vocabClearedIntentionally": false
        ], area: "local", notifyPeers: true)

        return card
    }

    private func postDarwinStorageChanged() {
        let center = CFNotificationCenterGetDarwinNotifyCenter()
        CFNotificationCenterPostNotification(
            center,
            CFNotificationName(Self.darwinNotificationName as CFString),
            nil,
            nil,
            true
        )
    }
}
