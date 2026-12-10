const CACHE_NAME = 'tele-language-v12-multilang-605-vocab-visuals-cdn';
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./pwa.webmanifest",
  "./pwa/chrome_pwa_bridge.js",
  "./pwa/ios_pwa.css",
  "./bg_worker.js",
  "./core/copyright_guard.js",
  "./core/error_handler.js",
  "./core/storage_schema.js",
  "./core/cloud_config.js",
  "./core/account_sync.js",
  "./core/voice_studio.js",
  "./core/tts_multilang_studio.js",
  "./core/grammar_exam_bank.js",
  "./core/grammar_exam_runner.js",
  "./core/grammar_hub.js",
  "./core/theme_worlds.js",
  "./core/desk_customizer.js",
  "./core/deep_dictionary.js",
  "./core/lemma_quiz_solver.js",
  "./core/learning_tracks.js",
  "./core/vocab_visuals.js",
  "./core/vocab_packs.js",
  "./core/bilingual_reader.js",
  "./core/mascot_engine.js",
  "./core/subtitle_styler.js",
  "./core/scenic_engine.js",
  "./core/video_recommender.js",
  "./core/active_recall.js",
  "./core/typing_game.js",
  "./core/world_atlas.js",
  "./core/dictation_studio.js",
  "./core/vocab_mastery_studio.js",
  "./core/courses_hub.js",
  "./core/writing_translator.js",
  "./core/ipa_chart_studio.js",
  "./core/vocab_loop_studio.js",
  "./core/daily_quotes.js",
  "./core/studio_motion.js",
  "./flashcards.js",
  "./flashcards.css",
  "./studio_motion.css",
  "./fonts/studio-fonts.css",
  "./vendor/leaflet/leaflet.css",
  "./vendor/leaflet/leaflet.js",
  "./icons/icon48.png",
  "./icons/icon128.png",
  "./icons/icon.svg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;

  if (
    req.url.endsWith('COPYRIGHT_SEAL.json') ||
    req.url.endsWith('manifest.json') ||
    req.url.endsWith('cloud_config.js')
  ) {
    event.respondWith(fetch(req).catch(() => caches.match(req)));
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const netFetch = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || netFetch;
    })
  );
});
