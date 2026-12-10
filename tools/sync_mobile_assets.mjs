#!/usr/bin/env node
/**
 * Tele Language v1.2 (Build 6.0.5) — Mobile Web/Core Asset Synchronizer
 * Synchronizes the 53 RSA-2048 sealed core files & assets into:
 *   1. android/app/src/main/assets/public/
 *   2. ios/TeleLanguageApp/WebBundle/
 *   3. ios/TeleLanguageSafariExtension/Resources/
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const WEB_ITEMS = [
  'index.html',
  'flashcards.html',
  'flashcards.js',
  'flashcards.css',
  'studio_motion.css',
  'sidepanel.html',
  'sidepanel.js',
  'sidepanel.css',
  'popup.html',
  'popup.js',
  'popup.css',
  'offscreen_tts.html',
  'offscreen_tts.js',
  'background.js',
  'bg_worker.js',
  'content_bootstrap.js',
  'content_global.js',
  'content_media.js',
  'styles_injected.css',
  'manifest.json',
  'COPYRIGHT_SEAL.json',
  'pwa.webmanifest',
  'sw.js',
  'core',
  'pwa',
  'fonts',
  'icons',
  'vendor',
  'assets'
];

const SAFARI_EXT_ITEMS = [
  'manifest.json',
  'COPYRIGHT_SEAL.json',
  'background.js',
  'content_bootstrap.js',
  'content_global.js',
  'content_media.js',
  'styles_injected.css',
  'popup.html',
  'popup.js',
  'popup.css',
  'icons',
  'fonts/studio-fonts.css',
  'core/copyright_guard.js',
  'core/error_handler.js',
  'core/storage_schema.js',
  'core/cloud_config.js',
  'core/account_sync.js',
  'core/deep_dictionary.js',
  'core/lemma_quiz_solver.js',
  'core/learning_tracks.js',
  'core/vocab_visuals.js',
  'core/mascot_engine.js',
  'core/subtitle_styler.js',
  'core/universal_video_sub.js',
  'core/voice_studio.js'
];

function copyRecursive(src, dest) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function syncBundle(targetDir, itemList) {
  fs.mkdirSync(targetDir, { recursive: true });
  for (const rel of itemList) {
    const src = path.join(ROOT, rel);
    if (!fs.existsSync(src)) continue;
    copyRecursive(src, path.join(targetDir, rel));
  }
}

const androidAssets = path.join(ROOT, 'android', 'app', 'src', 'main', 'assets', 'public');
const iosWebBundle = path.join(ROOT, 'ios', 'TeleLanguageApp', 'WebBundle');
const iosSafariRes = path.join(ROOT, 'ios', 'TeleLanguageSafariExtension', 'Resources');

syncBundle(androidAssets, WEB_ITEMS);
syncBundle(iosWebBundle, WEB_ITEMS);
syncBundle(iosSafariRes, SAFARI_EXT_ITEMS);

// Patch Safari Web Extension manifest.json for iOS Safari MV3 compatibility (background non-persistent script + <all_urls> Tap-to-Translate)
const safariManifestPath = path.join(iosSafariRes, 'manifest.json');
if (fs.existsSync(safariManifestPath)) {
  const man = JSON.parse(fs.readFileSync(safariManifestPath, 'utf8'));
  delete man.offscreen;
  delete man.side_panel;
  man.permissions = (man.permissions || []).filter(
    (p) => !['offscreen', 'tabCapture', 'sidePanel', 'declarativeNetRequest', 'declarativeNetRequestWithHostAccess'].includes(p)
  );
  if (!man.permissions.includes('nativeMessaging')) {
    man.permissions.push('nativeMessaging');
  }
  man.background = {
    service_worker: 'safari_bg_entry.js',
    type: 'classic'
  };
  man.content_scripts = [
    {
      matches: ['https://*/*', 'http://*/*'],
      js: [
        'core/copyright_guard.js',
        'core/error_handler.js',
        'core/storage_schema.js',
        'core/learning_tracks.js',
        'core/deep_dictionary.js',
        'core/lemma_quiz_solver.js',
        'core/subtitle_styler.js',
        'core/universal_video_sub.js',
        'content_bootstrap.js',
        'content_global.js',
        'content_media.js',
        'safari_appgroup_sync.js'
      ],
      css: ['styles_injected.css'],
      run_at: 'document_idle'
    }
  ];
  fs.writeFileSync(safariManifestPath, JSON.stringify(man, null, 2) + '\n', 'utf8');
}


const androidLauncherIcon = path.join(ROOT, 'android', 'app', 'src', 'main', 'res', 'drawable-nodpi', 'ic_tele_launcher.png');
const srcIcon128 = path.join(ROOT, 'icons', 'icon128.png');
if (fs.existsSync(srcIcon128)) {
  fs.mkdirSync(path.dirname(androidLauncherIcon), { recursive: true });
  fs.copyFileSync(srcIcon128, androidLauncherIcon);
}

console.log('[Tele Mobile Sync] Synchronized Web/Core bundle to Android assets, iOS WebBundle, and iOS Safari Web Extension.');
