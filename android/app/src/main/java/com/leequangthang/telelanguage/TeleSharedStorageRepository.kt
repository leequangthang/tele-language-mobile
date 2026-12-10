package com.leequangthang.telelanguage

import android.content.Context
import android.content.Intent
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.TimeZone

/**
 * Tele Language v1.2 (Build 6.0.5) — Shared SQLite + SharedPreferences Storage Engine
 * Synchronizes `chrome.storage.local` & `chrome.storage.sync` two-way across:
 *   - MainActivity (Studio WebView)
 *   - SmartStudyBrowserActivity (In-App Multi-Tab Study Browser)
 *   - FloatingBubbleService (System-Wide Floating Mascot Bubble)
 *   - TeleTapTranslateAccessibilityService (Cross-App Tap-to-Translate)
 *   - ProcessTextBottomSheetActivity (System ACTION_PROCESS_TEXT / ACTION_SEND Menu)
 */
class TeleSharedStorageRepository private constructor(private val appContext: Context) :
    SQLiteOpenHelper(appContext, "tele_language_shared_v605.db", null, 1) {

    companion object {
        const val ACTION_STORAGE_UPDATED = "com.leequangthang.telelanguage.ACTION_STORAGE_UPDATED"
        const val PREFS_NAME = "tele_language_prefs_v605"
        const val KEY_TAP_TRANSLATE_ENABLED = "tap_to_translate_enabled"

        @Volatile
        private var instance: TeleSharedStorageRepository? = null

        fun getInstance(context: Context): TeleSharedStorageRepository {
            return instance ?: synchronized(this) {
                instance ?: TeleSharedStorageRepository(context.applicationContext).also { instance = it }
            }
        }
    }

    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL(
            """
            CREATE TABLE IF NOT EXISTS tele_kv_store (
                area TEXT NOT NULL,
                k TEXT NOT NULL,
                json_val TEXT NOT NULL,
                updated_at_ms INTEGER NOT NULL,
                PRIMARY KEY (area, k)
            );
            """.trimIndent()
        )
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {}

    fun isTapToTranslateEnabled(): Boolean {
        return appContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .getBoolean(KEY_TAP_TRANSLATE_ENABLED, false)
    }

    fun setTapToTranslateEnabled(enabled: Boolean) {
        appContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putBoolean(KEY_TAP_TRANSLATE_ENABLED, enabled)
            .apply()
    }

    @Synchronized
    fun getAllAsJsonObject(area: String = "local"): JSONObject {
        val out = JSONObject()
        val db = readableDatabase
        db.rawQuery(
            "SELECT k, json_val FROM tele_kv_store WHERE area = ?",
            arrayOf(area)
        ).use { cursor ->
            while (cursor.moveToNext()) {
                val key = cursor.getString(0)
                val raw = cursor.getString(1)
                out.put(key, parseJsonToken(raw))
            }
        }
        return out
    }

    @Synchronized
    fun setItemsFromJsonObject(items: JSONObject, area: String = "local", broadcast: Boolean = false) {
        val nowMs = System.currentTimeMillis()
        val db = writableDatabase
        db.beginTransaction()
        try {
            val stmt = db.compileStatement(
                """
                INSERT INTO tele_kv_store (area, k, json_val, updated_at_ms)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(area, k) DO UPDATE SET
                    json_val = excluded.json_val,
                    updated_at_ms = excluded.updated_at_ms;
                """.trimIndent()
            )
            val keys = items.keys()
            while (keys.hasNext()) {
                val k = keys.next()
                val v = items.opt(k)
                val serialized = serializeJsonToken(v)
                stmt.clearBindings()
                stmt.bindString(1, area)
                stmt.bindString(2, k)
                stmt.bindString(3, serialized)
                stmt.bindLong(4, nowMs)
                stmt.executeInsert()
            }
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        if (broadcast) {
            notifyPeersStorageUpdated()
        }
    }

    @Synchronized
    fun removeKeys(keys: List<String>, area: String = "local") {
        val db = writableDatabase
        db.beginTransaction()
        try {
            for (k in keys) {
                db.delete("tele_kv_store", "area = ? AND k = ?", arrayOf(area, k))
            }
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }
        notifyPeersStorageUpdated()
    }

    @Synchronized
    fun clearArea(area: String = "local") {
        writableDatabase.delete("tele_kv_store", "area = ?", arrayOf(area))
        notifyPeersStorageUpdated()
    }

    fun getActiveStudyLanguage(): String {
        val all = getAllAsJsonObject("local")
        val profile = all.optJSONObject("userLearningProfile")
        val lang = profile?.optString("studyLanguage", "en")?.trim()?.lowercase(Locale.ROOT)
        return if (lang.isNullOrEmpty()) "en" else lang
    }

    fun getDueSm2PreviewCards(limit: Int = 5): List<JSONObject> {
        val all = getAllAsJsonObject("local")
        val activeLang = getActiveStudyLanguage()
        val arr = all.optJSONArray("vocabList") ?: JSONArray()
        val out = mutableListOf<JSONObject>()
        for (i in 0 until arr.length()) {
            val item = arr.optJSONObject(i) ?: continue
            val itemLang = item.optString("lang", item.optString("studyLanguage", "en")).lowercase(Locale.ROOT)
            if (itemLang == activeLang) {
                out.add(item)
                if (out.size >= limit) break
            }
        }
        return out
    }

    @Synchronized
    fun saveExternalSm2Card(
        word: String,
        translation: String,
        contextSentence: String = "",
        explicitLang: String? = null,
        deckSource: String = "Android Floating Translator"
    ): JSONObject {
        val all = getAllAsJsonObject("local")
        val activeLang = (explicitLang ?: getActiveStudyLanguage()).lowercase(Locale.ROOT)
        val nowMs = System.currentTimeMillis()
        val isoFmt = SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.US).apply {
            timeZone = TimeZone.getTimeZone("UTC")
        }
        val cefrDefault = when (activeLang) {
            "zh" -> "HSK 3"
            "ko" -> "TOPIK 3"
            "ja" -> "JLPT N3"
            else -> "B1"
        }

        val card = JSONObject().apply {
            put("id", "and_ext_${activeLang}_$nowMs")
            put("word", word.trim())
            put("translation", translation.trim())
            put("context", contextSentence.ifBlank { word.trim() })
            put("lang", activeLang)
            put("studyLanguage", activeLang)
            put("cefrLevel", cefrDefault)
            put("deckName", deckSource)
            put("easeFactor", 2.5)
            put("interval", 0)
            put("repetitions", 0)
            put("nextReview", nowMs)
            put("createdAt", isoFmt.format(Date(nowMs)))
            put("updatedAtMs", nowMs)
        }

        val currentList = all.optJSONArray("vocabList") ?: JSONArray()
        val updatedList = JSONArray()
        var replaced = false
        for (i in 0 until currentList.length()) {
            val existing = currentList.optJSONObject(i) ?: continue
            val sameWord = existing.optString("word").equals(word.trim(), ignoreCase = true)
            val sameLang = existing.optString("lang", "en").equals(activeLang, ignoreCase = true)
            if (sameWord && sameLang && !replaced) {
                updatedList.put(card)
                replaced = true
            } else {
                updatedList.put(existing)
            }
        }
        val finalList = if (replaced) {
            updatedList
        } else {
            JSONArray().apply {
                put(card)
                for (i in 0 until updatedList.length()) put(updatedList.get(i))
            }
        }

        val pendingQueue = all.optJSONArray("__externalPendingVocabQueue") ?: JSONArray()
        pendingQueue.put(card)

        val patch = JSONObject().apply {
            put("vocabList", finalList)
            put("__externalPendingVocabQueue", pendingQueue)
            put("vocabClearedIntentionally", false)
        }
        setItemsFromJsonObject(patch, "local", broadcast = true)
        return card
    }

    private fun notifyPeersStorageUpdated() {
        val intent = Intent(ACTION_STORAGE_UPDATED).apply {
            setPackage(appContext.packageName)
        }
        appContext.sendBroadcast(intent)
    }

    private fun serializeJsonToken(value: Any?): String {
        return when (value) {
            null, JSONObject.NULL -> "null"
            is JSONObject -> value.toString()
            is JSONArray -> value.toString()
            is String -> JSONObject.quote(value)
            is Boolean, is Number -> value.toString()
            else -> JSONObject.quote(value.toString())
        }
    }

    private fun parseJsonToken(raw: String): Any {
        val trimmed = raw.trim()
        return try {
            when {
                trimmed.startsWith("{") -> JSONObject(trimmed)
                trimmed.startsWith("[") -> JSONArray(trimmed)
                trimmed == "true" -> true
                trimmed == "false" -> false
                trimmed == "null" -> JSONObject.NULL
                trimmed.startsWith("\"") -> JSONArray("[$trimmed]").getString(0)
                trimmed.contains(".") -> trimmed.toDouble()
                else -> trimmed.toLong()
            }
        } catch (_: Exception) {
            raw
        }
    }
}
