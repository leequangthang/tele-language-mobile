/*! Tele Language v1.2 (Build 6.0.5) — Safari Web Extension Background Host & App Group Bridge */
(() => {
  const NATIVE_APP_ID = 'com.leequangthang.telelanguage';

  function sendToIosAppGroup(payload) {
    try {
      if (typeof browser !== 'undefined' && browser.runtime?.sendNativeMessage) {
        return browser.runtime.sendNativeMessage(NATIVE_APP_ID, payload);
      }
      if (typeof chrome !== 'undefined' && chrome.runtime?.sendNativeMessage) {
        return new Promise((resolve) => {
          chrome.runtime.sendNativeMessage(NATIVE_APP_ID, payload, (res) => resolve(res || { ok: false }));
        });
      }
    } catch {}
    return Promise.resolve({ ok: false });
  }

  // Hydrate chrome.storage.local from iOS App Group SQLite when Safari Web Extension wakes up
  async function syncSafariStorageFromAppGroup() {
    const res = await sendToIosAppGroup({ action: 'APPGROUP_GET_ALL', areaName: 'local' });
    if (res?.ok && res.items && typeof res.items === 'object') {
      await chrome.storage.local.set(res.items);
    }
  }

  syncSafariStorageFromAppGroup();

  // Mirror every storage write (such as new SM-2 vocab cards saved on Safari tabs) straight back to App Group SQLite
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local') return;
    const patch = {};
    for (const [k, diff] of Object.entries(changes || {})) {
      if (diff && 'newValue' in diff && diff.newValue !== undefined) {
        patch[k] = diff.newValue;
      }
    }
    if (Object.keys(patch).length > 0) {
      sendToIosAppGroup({ action: 'APPGROUP_SET_PATCH', areaName: 'local', items: patch }).catch(() => {});
    }
  });

  // Load core background.js handlers
  importScripts('background.js');
})();
