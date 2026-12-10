/*! Tele Language v1.2 (Build 6.0.5) — Native Mobile & Hybrid Shell Bridge (iOS WKWebView + App Groups, Android Kotlin + Room/SQLite, Capacitor 6+) */
(() => {
  if (typeof window === 'undefined') return;
  if (window.chrome && window.chrome.runtime && window.location.protocol === 'chrome-extension:') return;
  window.__TELE_PWA_BRIDGE_ACTIVE__ = true;

  const ROOT_URL = new URL('./', window.location.href).href;
  const DB_NAME = 'tele_pwa_chrome_storage_v1';
  const STORE_NAME = 'kv';
  const SENSITIVE_HOST_RE = /(?:^|\.)(?:paypal\.com|stripe\.com|accounts\.google\.com|myaccount\.google\.com|chromewebstore\.google\.com|vietcombank\.com\.vn|techcombank\.com\.vn|bidv\.com\.vn|vietinbank\.vn|mbbank\.com\.vn|acb\.com\.vn|vpbank\.com\.vn|tpbank\.vn|sacombank\.com\.vn|agribank\.com\.vn)$/i;

  // =========================================================================
  // 1. NATIVE HOST DETECTION & BIDIRECTIONAL RPC TRANSPORT (iOS & Android)
  // =========================================================================
  const pendingNativeCallbacks = new Map();
  let nativeSeq = 1;

  function hasIosNativeBridge() {
    return Boolean(window.webkit?.messageHandlers?.TeleNativeBridge?.postMessage);
  }

  function hasAndroidNativeBridge() {
    return Boolean(window.TeleAndroidBridge && typeof window.TeleAndroidBridge.postMessage === 'function');
  }

  function hasCapacitorNativeBridge() {
    return Boolean(window.Capacitor?.Plugins?.TeleNativePlugin);
  }

  function isNativeContainerActive() {
    return hasIosNativeBridge() || hasAndroidNativeBridge() || hasCapacitorNativeBridge();
  }

  window.__teleNativeCallback = function(cbId, errStr, resultJson) {
    const entry = pendingNativeCallbacks.get(cbId);
    if (!entry) return;
    pendingNativeCallbacks.delete(cbId);
    if (errStr) {
      entry.reject(new Error(String(errStr)));
      return;
    }
    try {
      const parsed = typeof resultJson === 'string' ? JSON.parse(resultJson) : resultJson;
      entry.resolve(parsed);
    } catch {
      entry.resolve(resultJson);
    }
  };

  function callNativeBridge(method, payload = {}, timeoutMs = 20000) {
    if (!isNativeContainerActive()) {
      return Promise.resolve(null);
    }
    if (hasCapacitorNativeBridge() && typeof window.Capacitor.Plugins.TeleNativePlugin[method] === 'function') {
      return window.Capacitor.Plugins.TeleNativePlugin[method](payload);
    }
    return new Promise((resolve, reject) => {
      const cbId = `nb_${nativeSeq++}_${Date.now()}`;
      const timer = setTimeout(() => {
        if (pendingNativeCallbacks.has(cbId)) {
          pendingNativeCallbacks.delete(cbId);
          reject(new Error(`Native bridge timeout: ${method}`));
        }
      }, timeoutMs);

      pendingNativeCallbacks.set(cbId, {
        resolve: (v) => { clearTimeout(timer); resolve(v); },
        reject: (e) => { clearTimeout(timer); reject(e); }
      });

      const envelope = { cbId, method, payload };
      try {
        if (hasIosNativeBridge()) {
          window.webkit.messageHandlers.TeleNativeBridge.postMessage(envelope);
        } else if (hasAndroidNativeBridge()) {
          window.TeleAndroidBridge.postMessage(JSON.stringify(envelope));
        }
      } catch (err) {
        clearTimeout(timer);
        pendingNativeCallbacks.delete(cbId);
        reject(err);
      }
    });
  }

  function triggerHaptic(kind = 'selection') {
    try {
      if (isNativeContainerActive()) {
        callNativeBridge('HAPTIC_FEEDBACK', { kind }, 1200).catch(() => {});
        return;
      }
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        const ms = kind === 'success' ? [12, 24, 16] : kind === 'medium' ? 16 : 8;
        navigator.vibrate(ms);
      }
    } catch {}
  }

  window.TeleMobileHaptics = { trigger: triggerHaptic };

  // =========================================================================
  // 2. INDEXEDDB + NATIVE STORAGE (iOS App Groups / Android Room SQLite) SYNC
  // =========================================================================
  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGetAllMap(ns) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(ns);
      req.onsuccess = () => resolve(req.result && typeof req.result === 'object' ? req.result : {});
      req.onerror = () => reject(req.error);
    });
  }

  async function idbSetPatch(ns, patch) {
    const cur = await idbGetAllMap(ns);
    const changes = {};
    for (const [k, v] of Object.entries(patch || {})) {
      changes[k] = { oldValue: cur[k], newValue: v };
      cur[k] = v;
    }
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(cur, ns);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return changes;
  }

  async function idbRemoveKeys(ns, keys) {
    const cur = await idbGetAllMap(ns);
    const list = Array.isArray(keys) ? keys : [keys];
    const changes = {};
    for (const k of list) {
      if (Object.prototype.hasOwnProperty.call(cur, k)) {
        changes[k] = { oldValue: cur[k] };
        delete cur[k];
      }
    }
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(cur, ns);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return changes;
  }

  async function idbClearNamespace(ns) {
    const cur = await idbGetAllMap(ns);
    const changes = {};
    for (const [k, oldVal] of Object.entries(cur)) {
      changes[k] = { oldValue: oldVal };
    }
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put({}, ns);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return changes;
  }

  // Push local/sync updates to Native App Groups (group.com.leequangthang.telelanguage) or Android Shared SQLite
  function mirrorPatchToNativeStorage(ns, patch, removedKeys = null, cleared = false) {
    if (!isNativeContainerActive()) return;
    if (cleared) {
      callNativeBridge('STORAGE_CLEAR', { areaName: ns }, 5000).catch(() => {});
      return;
    }
    if (Array.isArray(removedKeys) && removedKeys.length) {
      callNativeBridge('STORAGE_REMOVE', { areaName: ns, keys: removedKeys }, 5000).catch(() => {});
      return;
    }
    if (patch && typeof patch === 'object' && Object.keys(patch).length) {
      callNativeBridge('STORAGE_SET', { areaName: ns, items: patch }, 8000).catch(() => {});
    }
  }

  // Merge vocabList arrays without losing cards saved externally from Safari Web Extension or Android Floating Bubble / Accessibility
  function mergeExternalVocabLists(localArr, nativeArr) {
    const map = new Map();
    const putItem = (item) => {
      if (!item || typeof item !== 'object' || !item.word) return;
      const lang = String(item.lang || item.studyLanguage || 'en').toLowerCase();
      const key = item.id || `${lang}::${String(item.word).trim().toLowerCase()}`;
      const prev = map.get(key);
      if (!prev) {
        map.set(key, item);
      } else {
        const prevTs = Number(prev.updatedAtMs || Date.parse(prev.createdAt || '') || 0);
        const nextTs = Number(item.updatedAtMs || Date.parse(item.createdAt || '') || 0);
        map.set(key, nextTs >= prevTs ? { ...prev, ...item } : { ...item, ...prev });
      }
    };
    (Array.isArray(localArr) ? localArr : []).forEach(putItem);
    (Array.isArray(nativeArr) ? nativeArr : []).forEach(putItem);
    return Array.from(map.values());
  }

  const storageListeners = new Set();
  const uiMessageListeners = new Set();
  const pendingRpc = new Map();
  let rpcSeq = 1;

  // Inline Worker fallback if browser restricts file:// Worker construction
  let bgWorker = null;
  try {
    bgWorker = new Worker(new URL('bg_worker.js', ROOT_URL).href);
  } catch {
    bgWorker = {
      postMessage: () => {},
      addEventListener: () => {}
    };
  }

  // BroadcastChannel to sync live between main Studio and embedded Adaptive Side Panel iframe!
  const crossFrameBus = typeof BroadcastChannel === 'function'
    ? new BroadcastChannel('tele_language_mobile_sync_v1')
    : null;

  if (crossFrameBus) {
    crossFrameBus.addEventListener('message', (ev) => {
      const d = ev.data;
      if (!d || d.senderOriginId === window.__teleFrameInstanceId) return;
      if (d.type === 'CROSS_FRAME_STORAGE_PATCH' && d.changes) {
        for (const fn of storageListeners) {
          try { fn(d.changes, d.areaName || 'local'); } catch {}
        }
        bgWorker.postMessage({
          __teleBridge: 'STORAGE_CHANGED_FROM_UI',
          changes: d.changes,
          areaName: d.areaName || 'local'
        });
      }
    });
  }
  window.__teleFrameInstanceId = `frame_${Math.random().toString(36).slice(2, 10)}`;

  function notifyHostCapabilitiesToWorker() {
    bgWorker.postMessage({
      __teleBridge: 'HOST_CAPABILITIES',
      nativeNetworkProxy: isNativeContainerActive()
    });
  }
  notifyHostCapabilitiesToWorker();

  bgWorker.addEventListener('message', (ev) => {
    const data = ev.data;
    if (!data || typeof data !== 'object') return;
    if (data.__teleBridge === 'BG_MSG_REPLY') {
      const resolver = pendingRpc.get(data.reqId);
      if (resolver) {
        pendingRpc.delete(data.reqId);
        resolver(data.reply);
      }
    } else if (data.__teleBridge === 'WORKER_HOST_RPC') {
      callNativeBridge(data.method, data.payload || {}, 22000)
        .then((result) => {
          bgWorker.postMessage({
            __teleBridge: 'WORKER_HOST_RPC_REPLY',
            rpcId: data.rpcId,
            result
          });
        })
        .catch((err) => {
          bgWorker.postMessage({
            __teleBridge: 'WORKER_HOST_RPC_REPLY',
            rpcId: data.rpcId,
            error: err?.message || 'Native RPC error'
          });
        });
    } else if (data.__teleBridge === 'STORAGE_CHANGED') {
      for (const fn of storageListeners) {
        try { fn(data.changes, data.areaName); } catch {}
      }
      if (data.syncNative) {
        mirrorPatchToNativeStorage(data.areaName, data.rawPatch, data.removedKeys, data.cleared);
      }
      crossFrameBus?.postMessage({
        type: 'CROSS_FRAME_STORAGE_PATCH',
        senderOriginId: window.__teleFrameInstanceId,
        changes: data.changes,
        areaName: data.areaName
      });
    } else if (data.__teleBridge === 'BG_TO_UI_MSG') {
      for (const fn of uiMessageListeners) {
        try { fn(data.msg, {}, () => {}); } catch {}
      }
    } else if (data.__teleBridge === 'TOGGLE_ADAPTIVE_SIDEPANEL') {
      window.TeleAdaptiveSplitPane?.toggle?.();
    } else if (data.__teleBridge === 'OPEN_URL' && data.url) {
      openUrlInSmartStudyBrowser(data.url);
    } else if (data.__teleBridge === 'NATIVE_ALARM_SCHEDULE') {
      if (isNativeContainerActive()) {
        callNativeBridge('SCHEDULE_ALARM', {
          name: data.name,
          scheduledTime: data.scheduledTime,
          delayMs: data.delayMs,
          periodInMinutes: data.periodInMinutes
        }, 4000).catch(() => {});
      }
    } else if (data.__teleBridge === 'NATIVE_ALARM_CLEAR') {
      if (isNativeContainerActive()) {
        callNativeBridge('CLEAR_ALARM', { name: data.name }, 3000).catch(() => {});
      }
    } else if (data.__teleBridge === 'SHOW_NOTIFICATION' && data.options) {
      if (isNativeContainerActive()) {
        callNativeBridge('SHOW_LOCAL_NOTIFICATION', {
          id: data.id || `n_${Date.now()}`,
          title: data.options.title || 'Tele Language',
          body: data.options.message || ''
        }, 4000).catch(() => {});
      } else {
        try {
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(data.options.title || 'Tele Language', {
              body: data.options.message || '',
              icon: data.options.iconUrl || 'icons/icon128.png'
            });
          }
        } catch {}
      }
    }
  });

  // Hydrate & reconcile storage from Native App Groups / Android Room SQLite on boot & foreground resume
  async function syncFromNativeSharedStorage() {
    if (!isNativeContainerActive()) return { synced: false };
    try {
      const res = await callNativeBridge('STORAGE_GET_ALL', { areaName: 'local' }, 8000);
      const nativeMap = res?.items && typeof res.items === 'object' ? res.items : null;
      if (!nativeMap || !Object.keys(nativeMap).length) {
        // Seed native storage with current WebView IndexedDB snapshot
        const localAll = await idbGetAllMap('local');
        if (Object.keys(localAll).length) {
          mirrorPatchToNativeStorage('local', localAll);
        }
        return { synced: true, direction: 'web_to_native' };
      }

      const curLocal = await idbGetAllMap('local');
      const patchToApply = {};
      for (const [k, nv] of Object.entries(nativeMap)) {
        if (k === 'vocabList' && Array.isArray(nv)) {
          const merged = mergeExternalVocabLists(curLocal.vocabList, nv);
          if (JSON.stringify(merged) !== JSON.stringify(curLocal.vocabList || [])) {
            patchToApply.vocabList = merged;
          }
        } else if (!(k in curLocal) || JSON.stringify(curLocal[k]) !== JSON.stringify(nv)) {
          patchToApply[k] = nv;
        }
      }

      // Also handle pending quick-saved words queued by Safari Web Extension / Android Bubble & Accessibility
      if (Array.isArray(nativeMap.__externalPendingVocabQueue) && nativeMap.__externalPendingVocabQueue.length > 0) {
        const baseList = patchToApply.vocabList || curLocal.vocabList || [];
        patchToApply.vocabList = mergeExternalVocabLists(baseList, nativeMap.__externalPendingVocabQueue);
        patchToApply.__externalPendingVocabQueue = [];
        mirrorPatchToNativeStorage('local', {
          vocabList: patchToApply.vocabList,
          __externalPendingVocabQueue: []
        });
      }

      if (Object.keys(patchToApply).length > 0) {
        const changes = await idbSetPatch('local', patchToApply);
        for (const fn of storageListeners) {
          try { fn(changes, 'local'); } catch {}
        }
        bgWorker.postMessage({
          __teleBridge: 'NATIVE_STORAGE_HYDRATE',
          areaName: 'local',
          patch: patchToApply
        });
      }
      return { synced: true, updatedKeys: Object.keys(patchToApply) };
    } catch {
      return { synced: false };
    }
  }

  // Expose hook so Native Swift/Kotlin can push live updates immediately when app returns to foreground or receives App Group Darwin Notification / Android Broadcast
  window.__teleOnNativeStoragePush = async function(rawPatchJson, areaName = 'local') {
    try {
      const incoming = typeof rawPatchJson === 'string' ? JSON.parse(rawPatchJson) : rawPatchJson;
      if (!incoming || typeof incoming !== 'object') return false;
      const curLocal = await idbGetAllMap(areaName);
      const patch = { ...incoming };
      if (Array.isArray(incoming.vocabList)) {
        patch.vocabList = mergeExternalVocabLists(curLocal.vocabList, incoming.vocabList);
      }
      if (Array.isArray(incoming.__externalPendingVocabQueue) && incoming.__externalPendingVocabQueue.length > 0) {
        patch.vocabList = mergeExternalVocabLists(patch.vocabList || curLocal.vocabList, incoming.__externalPendingVocabQueue);
        patch.__externalPendingVocabQueue = [];
      }
      const changes = await idbSetPatch(areaName, patch);
      if (Object.keys(changes).length) {
        for (const fn of storageListeners) { try { fn(changes, areaName); } catch {} }
        bgWorker.postMessage({ __teleBridge: 'NATIVE_STORAGE_HYDRATE', areaName, patch });
        crossFrameBus?.postMessage({
          type: 'CROSS_FRAME_STORAGE_PATCH',
          senderOriginId: window.__teleFrameInstanceId,
          changes,
          areaName
        });
      }
      return true;
    } catch {
      return false;
    }
  };

  window.__teleOnNativeAlarmFired = function(alarmName) {
    if (!alarmName) return;
    bgWorker.postMessage({ __teleBridge: 'NATIVE_ALARM_FIRED', name: String(alarmName) });
  };

  function makeArea(ns) {
    return {
      get(keys, cb) {
        const p = idbGetAllMap(ns).then((all) => {
          if (keys === null || keys === undefined) return { ...all };
          if (typeof keys === 'string') return keys in all ? { [keys]: all[keys] } : {};
          if (Array.isArray(keys)) {
            const out = {};
            for (const k of keys) if (k in all) out[k] = all[k];
            return out;
          }
          if (typeof keys === 'object') {
            const out = { ...keys };
            for (const k of Object.keys(keys)) if (k in all) out[k] = all[k];
            return out;
          }
          return {};
        });
        if (typeof cb === 'function') { p.then(cb); return; }
        return p;
      },
      set(items, cb) {
        const p = idbSetPatch(ns, items).then((changes) => {
          if (Object.keys(changes).length) {
            for (const fn of storageListeners) { try { fn(changes, ns); } catch {} }
            bgWorker.postMessage({ __teleBridge: 'STORAGE_CHANGED_FROM_UI', changes, areaName: ns });
            mirrorPatchToNativeStorage(ns, items);
            crossFrameBus?.postMessage({
              type: 'CROSS_FRAME_STORAGE_PATCH',
              senderOriginId: window.__teleFrameInstanceId,
              changes,
              areaName: ns
            });
          }
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      remove(keys, cb) {
        const p = idbRemoveKeys(ns, keys).then((changes) => {
          if (Object.keys(changes).length) {
            for (const fn of storageListeners) { try { fn(changes, ns); } catch {} }
            bgWorker.postMessage({ __teleBridge: 'STORAGE_CHANGED_FROM_UI', changes, areaName: ns });
            mirrorPatchToNativeStorage(ns, null, Array.isArray(keys) ? keys : [keys]);
            crossFrameBus?.postMessage({
              type: 'CROSS_FRAME_STORAGE_PATCH',
              senderOriginId: window.__teleFrameInstanceId,
              changes,
              areaName: ns
            });
          }
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      clear(cb) {
        const p = idbClearNamespace(ns).then((changes) => {
          if (Object.keys(changes).length) {
            for (const fn of storageListeners) { try { fn(changes, ns); } catch {} }
            bgWorker.postMessage({ __teleBridge: 'STORAGE_CHANGED_FROM_UI', changes, areaName: ns });
            mirrorPatchToNativeStorage(ns, null, null, true);
            crossFrameBus?.postMessage({
              type: 'CROSS_FRAME_STORAGE_PATCH',
              senderOriginId: window.__teleFrameInstanceId,
              changes,
              areaName: ns
            });
          }
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      getBytesInUse(keys, cb) {
        const p = this.get(keys).then((obj) => new Blob([JSON.stringify(obj)]).size);
        if (typeof cb === 'function') { p.then(cb); return; }
        return p;
      }
    };
  }

  // =========================================================================
  // 3. CHROME EXTENSION API EMULATION FOR HYBRID MOBILE
  // =========================================================================
  window.chrome = {
    runtime: {
      id: 'fojkkfgjpiemiaidacgiagdpcjhhdnpg',
      lastError: null,
      getURL: (rel = '') => new URL(String(rel).replace(/^\/+/, ''), ROOT_URL).href,
      onMessage: { addListener: (fn) => uiMessageListeners.add(fn) },
      sendMessage(msg, cb) {
        if (msg && msg.type === 'OPEN_SIDE_PANEL') {
          window.TeleAdaptiveSplitPane?.toggle?.();
          const r = { ok: true };
          if (typeof cb === 'function') { cb(r); return; }
          return Promise.resolve(r);
        }
        const reqId = rpcSeq++;
        const p = new Promise((resolve) => {
          const timer = setTimeout(() => {
            if (pendingRpc.has(reqId)) {
              pendingRpc.delete(reqId);
              resolve({ ok: false, error: 'Quá thời gian phản hồi tác vụ nền.' });
            }
          }, 25000);
          pendingRpc.set(reqId, (reply) => {
            clearTimeout(timer);
            resolve(reply);
          });
          bgWorker.postMessage({ __teleBridge: 'UI_TO_BG_MSG', reqId, msg });
        });
        if (typeof cb === 'function') {
          p.then((res) => cb(res));
          return;
        }
        return p;
      }
    },
    storage: {
      local: makeArea('local'),
      sync: makeArea('sync'),
      session: makeArea('session'),
      onChanged: { addListener: (fn) => storageListeners.add(fn) }
    },
    notifications: {
      create(idOrOpts, maybeOpts, maybeCb) {
        const opts = typeof idOrOpts === 'object' ? idOrOpts : (maybeOpts || {});
        const cb = typeof idOrOpts === 'object' ? maybeOpts : maybeCb;
        const notifId = typeof idOrOpts === 'string' && idOrOpts ? idOrOpts : `n_${Date.now()}`;
        if (isNativeContainerActive()) {
          callNativeBridge('SHOW_LOCAL_NOTIFICATION', {
            id: notifId,
            title: opts.title || 'Tele Language',
            body: opts.message || ''
          }, 4000).catch(() => {});
        } else {
          try {
            if ('Notification' in window) {
              if (Notification.permission === 'granted') {
                new Notification(opts.title || 'Tele Language', {
                  body: opts.message || '',
                  icon: opts.iconUrl || 'icons/icon128.png'
                });
              } else if (Notification.permission === 'default') {
                Notification.requestPermission().catch(() => {});
              }
            }
          } catch {}
        }
        if (typeof cb === 'function') cb(notifId);
        return Promise.resolve(notifId);
      },
      clear(id, cb) {
        if (typeof cb === 'function') cb(true);
        return Promise.resolve(true);
      }
    },
    permissions: {
      contains: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); },
      request: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); }
    },
    sidePanel: {
      open: () => {
        window.TeleAdaptiveSplitPane?.toggle?.();
        return Promise.resolve();
      }
    },
    declarativeNetRequest: {
      updateDynamicRules: () => Promise.resolve(),
      getDynamicRules: () => Promise.resolve([])
    },
    windows: {
      getCurrent: (cb) => { if (cb) cb({ id: 1 }); return Promise.resolve({ id: 1 }); },
      getLastFocused: () => Promise.resolve({ id: 1 })
    },
    tabs: {
      create: (opts) => {
        if (opts?.url) openUrlInSmartStudyBrowser(opts.url);
        return Promise.resolve({ id: 2 });
      },
      query: (_, cb) => {
        const activeTabUrl = window.TeleSmartBrowser?.getActiveUrl?.() || window.location.href;
        const t = [{ id: 1, url: activeTabUrl, active: true }];
        if (cb) cb(t);
        return Promise.resolve(t);
      },
      sendMessage: (_, msg, cb) => {
        if (msg?.type === 'GET_ACTIVE_SELECTION_AND_URL' && window.TeleSmartBrowser?.getActiveSelection) {
          const selInfo = window.TeleSmartBrowser.getActiveSelection();
          if (cb) cb(selInfo);
          return Promise.resolve(selInfo);
        }
        if (cb) cb({ ok: false });
        return Promise.resolve({ ok: false });
      }
    }
  };

  // Native Window WebSocket Proxy for main-thread Edge Neural TTS 24kHz calls
  const MainNativeWS = window.WebSocket;
  if (typeof MainNativeWS === 'function') {
    class TeleMainEdgeProxyWS {
      constructor(url, protocols) {
        const urlStr = String(url || '');
        if (isNativeContainerActive() && /speech\.platform\.bing\.com|api\.msedgeservices\.com/i.test(urlStr)) {
          this._isProxied = true;
          this.url = urlStr;
          this.binaryType = 'arraybuffer';
          this.readyState = 0;
          this.onopen = null;
          this.onmessage = null;
          this.onerror = null;
          this.onclose = null;
          this._configMsg = '';
          this._ssmlMsg = '';
          this._dispatched = false;
          queueMicrotask(() => {
            if (this.readyState !== 0) return;
            this.readyState = 1;
            if (typeof this.onopen === 'function') {
              try { this.onopen({ type: 'open' }); } catch {}
            }
          });
          return;
        }
        return protocols !== undefined ? new MainNativeWS(url, protocols) : new MainNativeWS(url);
      }
      send(data) {
        if (!this._isProxied || this.readyState !== 1) return;
        const txt = String(data || '');
        if (txt.includes('Path:speech.config')) this._configMsg = txt;
        else if (txt.includes('Path:ssml') && !this._dispatched) {
          this._dispatched = true;
          this._ssmlMsg = txt;
          callNativeBridge('NATIVE_EDGE_TTS_WS', {
            wsUrl: this.url,
            configMessage: this._configMsg,
            ssmlMessage: this._ssmlMsg
          }, 22000).then((res) => {
            if (this.readyState > 1) return;
            if (!res?.ok || !res.audioBase64) {
              this.readyState = 3;
              if (typeof this.onerror === 'function') this.onerror(new Error(res?.error || 'Native Edge WS failed'));
              if (typeof this.onclose === 'function') this.onclose({ code: 1006 });
              return;
            }
            const bin = atob(res.audioBase64);
            const audioBytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) audioBytes[i] = bin.charCodeAt(i);
            const hdrBytes = new TextEncoder().encode('Content-Type:audio/mpeg\r\nPath:audio\r\n');
            const frame = new Uint8Array(2 + hdrBytes.byteLength + audioBytes.byteLength);
            new DataView(frame.buffer).setUint16(0, hdrBytes.byteLength, false);
            frame.set(hdrBytes, 2);
            frame.set(audioBytes, 2 + hdrBytes.byteLength);
            if (typeof this.onmessage === 'function') {
              this.onmessage({ data: frame.buffer });
              this.onmessage({ data: 'Path:turn.end\r\n\r\n' });
            }
            this.readyState = 3;
            if (typeof this.onclose === 'function') this.onclose({ code: 1000 });
          }).catch((err) => {
            this.readyState = 3;
            if (typeof this.onerror === 'function') this.onerror(err);
            if (typeof this.onclose === 'function') this.onclose({ code: 1006 });
          });
        }
      }
      close() {
        if (this._isProxied) this.readyState = 3;
      }
    }
    TeleMainEdgeProxyWS.CONNECTING = 0;
    TeleMainEdgeProxyWS.OPEN = 1;
    TeleMainEdgeProxyWS.CLOSING = 2;
    TeleMainEdgeProxyWS.CLOSED = 3;
    window.WebSocket = TeleMainEdgeProxyWS;
  }

  // =========================================================================
  // 4. NATIVE FILE EXPORT (MP3 TO FILES / MEDIASTORE & JSON BACKUP SHARE SHEET)
  // =========================================================================
  const blobRegistry = new Map();
  const origCreateObjectURL = URL.createObjectURL.bind(URL);
  const origRevokeObjectURL = URL.revokeObjectURL.bind(URL);

  URL.createObjectURL = function(obj) {
    const u = origCreateObjectURL(obj);
    if (obj instanceof Blob) {
      blobRegistry.set(u, obj);
      setTimeout(() => blobRegistry.delete(u), 120000);
    }
    return u;
  };
  URL.revokeObjectURL = function(u) {
    setTimeout(() => blobRegistry.delete(u), 4000);
    return origRevokeObjectURL(u);
  };

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = String(reader.result || '');
        const idx = res.indexOf(',');
        resolve(idx >= 0 ? res.slice(idx + 1) : res);
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  const origAnchorClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function(...args) {
    const dlName = this.getAttribute('download') || this.download;
    const href = String(this.href || '');
    if (dlName && href.startsWith('blob:') && blobRegistry.has(href)) {
      const blob = blobRegistry.get(href);
      triggerHaptic('success');
      if (isNativeContainerActive()) {
        blobToBase64(blob).then((base64Data) => {
          callNativeBridge('EXPORT_FILE', {
            filename: dlName,
            mimeType: blob.type || 'application/octet-stream',
            base64Data
          }, 30000).catch(() => {});
        });
        return;
      }
      // Mobile Safari / Web Share API Level 2 fallback for .mp3 / .json files
      const isIosWeb = /iphone|ipad|ipod/i.test(navigator.userAgent);
      if (isIosWeb && navigator.canShare && typeof File === 'function') {
        try {
          const fileObj = new File([blob], dlName, { type: blob.type || 'application/octet-stream' });
          if (navigator.canShare({ files: [fileObj] })) {
            navigator.share({ files: [fileObj], title: dlName }).catch(() => {});
            return;
          }
        } catch {}
      }
    }
    return origAnchorClick.apply(this, args);
  };

  // =========================================================================
  // 5. YOUTUBE IFRAME MOBILE ORIGIN/REFERRER GUARD (PREVENTS ERROR 150 / 153)
  // =========================================================================
  function normalizeYoutubeEmbedUrl(rawSrc) {
    if (!rawSrc || !/youtube(?:-nocookie)?\.com\/embed\//i.test(rawSrc)) return rawSrc;
    try {
      const u = new URL(rawSrc);
      u.searchParams.set('playsinline', '1');
      u.searchParams.set('enablejsapi', '1');
      u.searchParams.set('rel', '0');
      const validOrigin = /^https?:\/\//i.test(window.location.origin) && !window.location.origin.includes('null')
        ? window.location.origin
        : 'https://www.youtube-nocookie.com';
      if (!u.searchParams.has('origin')) {
        u.searchParams.set('origin', validOrigin);
      }
      if (!u.searchParams.has('widget_referrer')) {
        u.searchParams.set('widget_referrer', validOrigin);
      }
      return u.toString();
    } catch {
      return rawSrc;
    }
  }

  function patchYoutubeIframeElement(iframe) {
    if (!iframe || iframe.tagName !== 'IFRAME') return;
    const raw = iframe.getAttribute('src') || '';
    if (!/youtube(?:-nocookie)?\.com\/embed\//i.test(raw)) return;
    if (!iframe.getAttribute('referrerpolicy')) {
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    }
    const fixed = normalizeYoutubeEmbedUrl(raw);
    if (fixed !== raw) {
      iframe.setAttribute('src', fixed);
    }
  }

  // =========================================================================
  // 6. DEEP LINK & CUSTOM URL SCHEME HANDLER (telelanguage://...)
  // =========================================================================
  async function handleTeleDeepLink(rawUrl) {
    const urlStr = String(rawUrl || '').trim();
    if (!urlStr) return false;
    try {
      const normalized = urlStr.replace(/^telelanguage:\/\//i, 'https://telelanguage.app/');
      const u = new URL(normalized);
      const action = u.pathname.replace(/^\/+/, '').toLowerCase() || u.hostname.toLowerCase();

      // 1) telelanguage://auth-callback#access_token=...&refresh_token=...
      if (action.includes('auth-callback')) {
        const hashParams = new URLSearchParams(u.hash.replace(/^#/, ''));
        const accessToken = hashParams.get('access_token') || u.searchParams.get('access_token') || '';
        const refreshToken = hashParams.get('refresh_token') || u.searchParams.get('refresh_token') || '';
        const expiresIn = Number(hashParams.get('expires_in') || u.searchParams.get('expires_in') || 3600);
        const email = hashParams.get('email') || u.searchParams.get('email') || 'learner@telelang.app';
        const userId = hashParams.get('user_id') || u.searchParams.get('user_id') || `uid_${Date.now()}`;
        if (accessToken) {
          const nowMs = Date.now();
          const sessionObj = {
            userId,
            email,
            username: email.split('@')[0],
            displayUsername: email.split('@')[0],
            isVirtualEmail: false,
            accessToken,
            refreshToken,
            expiresAtMs: nowMs + expiresIn * 1000,
            needsReauth: false,
            loggedInAtMs: nowMs,
            lastActiveAtMs: nowMs,
            lastSyncAtMs: 0
          };
          await window.chrome.storage.local.set({
            teleCloudAuthV1: sessionObj,
            teleExplicitLogoutV1: false
          });
          document.body.classList.remove('tele-auth-locked');
          document.getElementById('teleHardAuthGateOverlay')?.classList.add('hidden');
          triggerHaptic('success');
          return true;
        }
      }

      // 2) telelanguage://lookup?text=...&lang=...
      if (action.includes('lookup') || action.includes('translate')) {
        const text = (u.searchParams.get('text') || u.searchParams.get('q') || '').trim();
        if (text) {
          const drawer = document.getElementById('cornerLookupDrawer');
          const inp = document.getElementById('cornerLookupInput');
          const btn = document.getElementById('cornerLookupBtn');
          if (drawer && inp && btn) {
            drawer.classList.remove('hidden');
            inp.value = text;
            btn.click();
            triggerHaptic('medium');
            return true;
          }
        }
      }

      // 3) telelanguage://browser?url=...
      if (action.includes('browser') || action.includes('open')) {
        const targetUrl = (u.searchParams.get('url') || '').trim();
        if (targetUrl) {
          openUrlInSmartStudyBrowser(targetUrl);
          return true;
        }
      }
    } catch {}
    return false;
  }

  window.__teleHandleDeepLink = handleTeleDeepLink;

  // =========================================================================
  // 7. LAYER 1: IN-APP SMART STUDY BROWSER (Multi-Tab, Tap-to-Translate 0ms, Bilingual Subtitles, +Save SM-2, PiP & Background Audio)
  // =========================================================================
  const SMART_BROWSER_SAMPLES = [
    {
      id: 'ted_polyglot',
      host: 'ted.com',
      url: 'https://www.ted.com/talks/the_secrets_of_learning_a_new_language',
      lang: 'en',
      title: 'TED Talk: The Secrets of Learning a New Language',
      subtitles: [
        { t: '00:12', src: 'Polyglots share one fundamental secret: find enjoyable methods every single day.', vi: 'Những người giỏi nhiều thứ tiếng có chung một bí quyết cốt lõi: tìm phương pháp thú vị mỗi ngày.' },
        { t: '00:26', src: 'However, passive memorization rarely builds sustainable fluency without active recall.', vi: 'Tuy nhiên, việc học vẹt thụ động hiếm khi tạo ra sự trôi chảy bền vững nếu thiếu truy xuất chủ động.' }
      ],
      paragraphs: [
        'Learning a foreign language transforms how you perceive culture, technology, and global architecture. Instead of fearing mistakes, successful learners embrace curiosity and consistent daily immersion.',
        'Moreover, spaced repetition systems like SM-2 optimize memory retention right before you forget essential vocabulary.'
      ],
      quiz: {
        stem: 'If I ______ more free time this semester, I would master both German and Japanese.',
        options: ['A. have', 'B. had', 'C. will have', 'D. am having'],
        answer: 'B. had',
        explain: 'Câu điều kiện loại 2 (Conditional Type 2) diễn tả giả định trái ngược hiện tại: If + S + V2/ed (had), S + would + V.'
      }
    },
    {
      id: 'nhk_easy_ja',
      host: 'www3.nhk.or.jp',
      url: 'https://www3.nhk.or.jp/news/easy/',
      lang: 'ja',
      title: 'NHK News Web Easy: 毎日の言葉と文化 (Nhật ngữ thực tế)',
      subtitles: [
        { t: '00:08', src: '新しい言葉を学ぶと、世界がもっと広くなります。', vi: 'Khi học một ngôn ngữ mới, thế giới của bạn sẽ rộng mở hơn rất nhiều.' }
      ],
      paragraphs: [
        'ベトナムのホアンサ諸島とチュオンサ諸島は美しい海と豊かな歴史を持っています。毎日少しずつ練習することが大切です。'
      ]
    },
    {
      id: 'dw_deutsch',
      host: 'learngerman.dw.com',
      url: 'https://learngerman.dw.com/de/nachrichten',
      lang: 'de',
      title: 'DW Deutsch Lernen: Wissenschaft & Alltag in Europa',
      subtitles: [
        { t: '00:15', src: 'Sprachen verbinden Menschen über Grenzen und Kulturen hinweg.', vi: 'Ngôn ngữ kết nối con người vượt qua mọi biên giới và nền văn hóa.' }
      ],
      paragraphs: [
        'Wer jeden Tag fünfzehn Minuten konzentriert liest und hört, macht bereits nach wenigen Wochen deutliche Fortschritte im Wortschatz.'
      ]
    },
    {
      id: 'chinese_hsk',
      host: 'duchinese.net',
      url: 'https://www.duchinese.net/lessons',
      lang: 'zh',
      title: 'HSK Reading: 坚持每天学习语言的力量',
      subtitles: [
        { t: '00:10', src: '每天坚持练习听力与阅读，你的口语会越来越自然。', vi: 'Mỗi ngày kiên trì luyện nghe và đọc, khẩu ngữ của bạn sẽ ngày càng tự nhiên.' }
      ],
      paragraphs: [
        '学习新词汇最好的方法是在真实的句子和视频字幕中点击查词，并立即加入间隔重复卡片。'
      ]
    },
    {
      id: 'korean_topik',
      host: 'talktomeinkorean.com',
      url: 'https://talktomeinkorean.com/curriculum',
      lang: 'ko',
      title: 'TOPIK Studio: 일상 대화와 자연스러운 한국어 표현',
      subtitles: [
        { t: '00:09', src: '꾸준히 연습하면 한국어 듣기와 말하기 실력이 빠르게 향상됩니다.', vi: 'Nếu luyện tập đều đặn, kỹ năng nghe và nói tiếng Hàn sẽ tiến bộ nhanh chóng.' }
      ],
      paragraphs: [
        '모르는 단어를 바로 터치해서 발음을 듣고 나만의 단어장에 저장해 보세요.'
      ]
    }
  ];

  function isSensitiveBankingUrl(rawUrl) {
    try {
      const u = new URL(String(rawUrl || ''));
      const h = u.hostname.toLowerCase().replace(/^www\./, '');
      return SENSITIVE_HOST_RE.test(h);
    } catch {
      return false;
    }
  }

  function tokenizeInteractiveText(text, langHint = 'en') {
    const str = String(text || '');
    if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(str)) {
      if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        const seg = new Intl.Segmenter(langHint === 'ja' ? 'ja' : 'zh', { granularity: 'word' });
        return Array.from(seg.segment(str)).map((s) => ({ text: s.segment, isWord: Boolean(s.isWordLike) }));
      }
      return Array.from(str).map((ch) => ({ text: ch, isWord: /[\u3040-\u30ff\u4e00-\u9fff]/.test(ch) }));
    }
    const parts = str.split(/(\s+|[.,!?;:"'()—–-]+)/);
    return parts.filter(Boolean).map((p) => ({
      text: p,
      isWord: /[\p{L}\p{N}]/u.test(p)
    }));
  }

  async function saveWordQuickToSm2(word, translation, contextSentence = '', explicitLang = '') {
    const cleanWord = String(word || '').trim();
    if (!cleanWord) return { ok: false };
    const stored = await window.chrome.storage.local.get(['vocabList', 'userLearningProfile']);
    const profile = stored?.userLearningProfile || {};
    const activeLang = explicitLang || profile?.studyLanguage || 'en';
    const list = Array.isArray(stored?.vocabList) ? [...stored.vocabList] : [];
    const existsIdx = list.findIndex(
      (item) =>
        String(item.word || '').trim().toLowerCase() === cleanWord.toLowerCase() &&
        String(item.lang || item.studyLanguage || 'en').toLowerCase() === activeLang.toLowerCase()
    );
    const nowIso = new Date().toISOString();
    const nowMs = Date.now();
    const cardPayload = {
      id: existsIdx >= 0 ? list[existsIdx].id : `mob_${activeLang}_${nowMs}_${Math.random().toString(36).slice(2, 7)}`,
      word: cleanWord,
      translation: String(translation || cleanWord).trim(),
      context: String(contextSentence || cleanWord).trim(),
      lang: activeLang,
      studyLanguage: activeLang,
      cefrLevel: activeLang === 'zh' ? 'HSK 3' : activeLang === 'ko' ? 'TOPIK 3' : activeLang === 'ja' ? 'JLPT N3' : 'B1',
      deckName: 'Smart Browser · Tap-to-Translate',
      easeFactor: 2.5,
      interval: 0,
      repetitions: 0,
      nextReview: nowMs,
      createdAt: existsIdx >= 0 ? (list[existsIdx].createdAt || nowIso) : nowIso,
      updatedAtMs: nowMs
    };
    if (existsIdx >= 0) list[existsIdx] = { ...list[existsIdx], ...cardPayload };
    else list.unshift(cardPayload);
    await window.chrome.storage.local.set({ vocabList: list, vocabClearedIntentionally: false });
    triggerHaptic('success');
    return { ok: true, card: cardPayload, total: list.length, lang: activeLang };
  }

  async function instantLookupWord(word, contextSentence = '', langHint = '') {
    const clean = String(word || '').trim();
    if (!clean) return { word: '', meaning: '', phonetic: '', lang: 'en' };

    // 1. 0ms Local Lexicon via TeleCore.DeepDict if loaded
    const DD = window.TeleCore?.DeepDict || window.TeleCore?.DeepDictionary;
    if (DD?.lookupLocalInstantLexicon) {
      const hit = DD.lookupLocalInstantLexicon(clean);
      if (hit && (hit.meaningVi || hit.vi || hit.translation)) {
        return {
          word: clean,
          meaning: hit.meaningVi || hit.vi || hit.translation,
          phonetic: hit.ipa || hit.phonetic || '',
          pos: hit.posVi || hit.pos || '',
          lang: langHint || 'en',
          latencyMs: 0
        };
      }
    }

    // 2. Background DEEP_WORD_LOOKUP / TRANSLATE_TEXT RPC
    try {
      const res = await window.chrome.runtime.sendMessage({
        type: 'DEEP_WORD_LOOKUP',
        word: clean,
        context: contextSentence,
        sourceLang: langHint || 'auto',
        targetLang: 'vi'
      });
      if (res?.ok && res.data) {
        return {
          word: clean,
          meaning: res.data.translation || res.data.primaryMeaning || res.data.meaningVi || clean,
          phonetic: res.data.phonetic || res.data.ipa || '',
          pos: res.data.pos || '',
          lang: langHint || res.data.detectedLang || 'en'
        };
      }
    } catch {}

    // 3. Offline built-in fallback dictionary for core vocabulary
    const offlineMini = {
      however: { m: 'tuy nhiên, dẫu vậy', p: '/haʊˈev.ər/' },
      moreover: { m: 'hơn thế nữa, ngoài ra', p: '/mɔːrˈoʊ.vər/' },
      polyglots: { m: 'những người thông thạo nhiều ngôn ngữ', p: '/ˈpɒl.i.ɡlɒts/' },
      fundamental: { m: 'cốt lõi, nền tảng', p: '/ˌfʌn.dəˈmen.təl/' },
      sustainable: { m: 'bền vững, lâu dài', p: '/səˈsteɪ.nə.bəl/' },
      fluency: { m: 'sự trôi chảy, lưu loát', p: '/ˈfluː.ən.si/' },
      curiosity: { m: 'sự tò mò, ham học hỏi', p: '/ˌkjʊə.riˈɒs.ə.ti/' },
      retention: { m: 'khả năng ghi nhớ, lưu giữ', p: '/rɪˈten.ʃən/' },
      sprachen: { m: 'các ngôn ngữ (tiếng Đức)', p: '/ˈʃpʁaːxn̩/' },
      꾸준히: { m: 'đều đặn, kiên trì (tiếng Hàn)', p: 'kkujunhi' },
      坚持: { m: 'kiên trì, bền bỉ (tiếng Trung)', p: 'jiān chí' },
      世界: { m: 'thế giới', p: 'せかい / shì jiè' }
    };
    const fb = offlineMini[clean.toLowerCase()];
    return {
      word: clean,
      meaning: fb?.m || `Nghĩa ngữ cảnh của «${clean}»`,
      phonetic: fb?.p || '',
      lang: langHint || 'en'
    };
  }

  function openUrlInSmartStudyBrowser(rawUrl) {
    const urlStr = String(rawUrl || '').trim();
    if (!urlStr) return;
    if (isNativeContainerActive()) {
      callNativeBridge('OPEN_SMART_STUDY_BROWSER', { url: urlStr }, 5000).catch(() => {});
    }
    window.TeleSmartBrowser?.open(urlStr);
  }

  // Build In-App Smart Study Browser Overlay (Multi-tab + Tap-to-Translate + Bilingual Subtitles + Sensitive Domain Shield + PiP/Background Audio)
  function initInAppSmartStudyBrowser() {
    if (document.getElementById('teleSmartBrowserModal') || document.querySelector('.sp-shell')) return;

    const modal = document.createElement('div');
    modal.id = 'teleSmartBrowserModal';
    modal.className = 'tele-smart-browser-modal hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Trình duyệt Học tập Thông minh Tele Language');

    let tabs = [
      { id: 'tab_1', sampleId: 'ted_polyglot', url: SMART_BROWSER_SAMPLES[0].url, title: 'TED · Polyglots' },
      { id: 'tab_2', sampleId: 'nhk_easy_ja', url: SMART_BROWSER_SAMPLES[1].url, title: 'NHK Easy · 日本語' }
    ];
    let activeTabId = 'tab_1';
    let bgAudioEnabled = false;
    let pipActive = false;
    let bilingualSubEnabled = true;

    modal.innerHTML = `
      <div class="tsb-shell">
        <header class="tsb-header">
          <div class="tsb-tabs-strip" id="tsbTabsStrip" role="tablist"></div>
          <div class="tsb-url-row">
            <button type="button" id="tsbCloseBtn" class="tsb-icon-btn" aria-label="Đóng trình duyệt">← Studio</button>
            <form id="tsbAddressForm" class="tsb-address-form">
              <span class="tsb-lock-ico" id="tsbShieldBadge" title="Bảo vệ quyền riêng tư">🔒</span>
              <input type="url" id="tsbUrlInput" class="tsb-url-input" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="Nhập địa chỉ trang web ngoại ngữ hoặc YouTube/TED..." />
              <button type="submit" class="tsb-go-btn">Mở</button>
            </form>
            <button type="button" id="tsbPipBtn" class="tsb-icon-btn" title="Chế độ Hình-trong-Hình (PiP)">⧉ PiP</button>
            <button type="button" id="tsbBgAudioBtn" class="tsb-icon-btn" title="Phát âm thanh nền khi tắt màn hình">🎧 Nền</button>
          </div>
          <div class="tsb-preset-bar" id="tsbPresetBar"></div>
        </header>
        <div id="tsbSensitiveNotice" class="tsb-sensitive-banner hidden" role="status">
          🛡 <strong>Chế độ Bảo mật Ngân hàng &amp; Thanh toán:</strong> Tele Language đã tự động tắt toàn bộ script Chạm-để-dịch trên tên miền nhạy cảm này (<code>SENSITIVE_HOST_RE</code>).
        </div>
        <div class="tsb-viewport" id="tsbViewport"></div>
        <div id="tsbTapLookupCard" class="tsb-tap-card hidden" role="region" aria-live="polite"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const tabsStrip = modal.querySelector('#tsbTabsStrip');
    const urlInput = modal.querySelector('#tsbUrlInput');
    const addrForm = modal.querySelector('#tsbAddressForm');
    const viewport = modal.querySelector('#tsbViewport');
    const tapCard = modal.querySelector('#tsbTapLookupCard');
    const sensitiveBanner = modal.querySelector('#tsbSensitiveNotice');
    const presetBar = modal.querySelector('#tsbPresetBar');
    const pipBtn = modal.querySelector('#tsbPipBtn');
    const bgAudioBtn = modal.querySelector('#tsbBgAudioBtn');

    SMART_BROWSER_SAMPLES.forEach((smp) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'tsb-preset-chip';
      chip.textContent = `[${smp.lang.toUpperCase()}] ${smp.host}`;
      chip.addEventListener('click', () => navigateActiveTab(smp.url, smp.id));
      presetBar.appendChild(chip);
    });
    // Also add sensitive domain test button for transparent user verification
    const bankChip = document.createElement('button');
    bankChip.type = 'button';
    bankChip.className = 'tsb-preset-chip shield';
    bankChip.textContent = '🛡 Kiểm tra trang Ngân hàng (vietcombank.com.vn)';
    bankChip.addEventListener('click', () => navigateActiveTab('https://vietcombank.com.vn/ebanking'));
    presetBar.appendChild(bankChip);

    function getActiveTab() {
      return tabs.find((t) => t.id === activeTabId) || tabs[0];
    }

    async function showTapTranslationPopup(word, contextSentence, langCode) {
      const curTab = getActiveTab();
      if (isSensitiveBankingUrl(curTab?.url)) return;
      triggerHaptic('selection');
      tapCard.classList.remove('hidden');
      tapCard.innerHTML = `<div class="tsb-tap-loading">⚡ Đang tra 0ms «<strong>${word}</strong>»...</div>`;
      const info = await instantLookupWord(word, contextSentence, langCode);
      tapCard.innerHTML = `
        <div class="tsb-tap-head">
          <div>
            <strong class="tsb-tap-word">${info.word}</strong>
            ${info.phonetic ? `<span class="tsb-tap-ipa">${info.phonetic}</span>` : ''}
            <span class="tsb-tap-lang-tag">${String(info.lang || langCode || 'en').toUpperCase()}</span>
          </div>
          <button type="button" class="tsb-tap-close" aria-label="Đóng thẻ dịch">✕</button>
        </div>
        <div class="tsb-tap-meaning">${info.meaning}</div>
        ${contextSentence ? `<div class="tsb-tap-ctx">“${contextSentence}”</div>` : ''}
        <div class="tsb-tap-actions">
          <button type="button" class="tsb-act-btn" id="tsbSpeakWordBtn">🔊 Phát âm Neural</button>
          <button type="button" class="tsb-act-btn primary" id="tsbSaveSm2Btn">+ Lưu SM-2</button>
        </div>
      `;
      tapCard.querySelector('.tsb-tap-close')?.addEventListener('click', () => tapCard.classList.add('hidden'));
      tapCard.querySelector('#tsbSpeakWordBtn')?.addEventListener('click', () => {
        const VS = window.TeleCore?.VoiceStudio;
        if (VS?.speakUnified) VS.speakUnified({ text: info.word, lang: info.lang || langCode || 'en', rate: 0.95 });
        else window.chrome.runtime.sendMessage({ type: 'NEURAL_TTS_SYNTHESIZE', text: info.word, lang: info.lang || 'en' });
      });
      tapCard.querySelector('#tsbSaveSm2Btn')?.addEventListener('click', async (ev) => {
        const btn = ev.currentTarget;
        const saved = await saveWordQuickToSm2(info.word, info.meaning, contextSentence, info.lang || langCode || 'en');
        if (saved.ok) {
          btn.textContent = `✓ Đã lưu SM-2 (${saved.lang.toUpperCase()})`;
          btn.disabled = true;
        }
      });
    }

    function bindInteractiveWordTokens(containerEl, sentenceText, langCode, blockedSensitive) {
      const tokens = tokenizeInteractiveText(sentenceText, langCode);
      tokens.forEach((tok) => {
        if (!tok.isWord || blockedSensitive) {
          containerEl.appendChild(document.createTextNode(tok.text));
          return;
        }
        const span = document.createElement('span');
        span.className = 'tsb-word-token';
        span.textContent = tok.text;
        span.tabIndex = 0;
        let pressTimer = null;
        let longTriggered = false;

        span.addEventListener('pointerdown', () => {
          longTriggered = false;
          pressTimer = setTimeout(async () => {
            longTriggered = true;
            const info = await instantLookupWord(tok.text, sentenceText, langCode);
            await saveWordQuickToSm2(info.word, info.meaning, sentenceText, info.lang || langCode);
            span.classList.add('is-saved-flash');
            showTapTranslationPopup(tok.text, sentenceText, langCode);
          }, 460);
        });
        const cancelPress = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };
        span.addEventListener('pointerup', cancelPress);
        span.addEventListener('pointercancel', cancelPress);
        span.addEventListener('pointermove', cancelPress);
        span.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!longTriggered) showTapTranslationPopup(tok.text, sentenceText, langCode);
        });
        containerEl.appendChild(span);
      });
    }

    function renderBrowserTabs() {
      tabsStrip.replaceChildren();
      tabs.forEach((t) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `tsb-tab-pill ${t.id === activeTabId ? 'active' : ''}`;
        btn.innerHTML = `<span class="tsb-tab-lbl">${t.title}</span>`;
        btn.addEventListener('click', () => {
          activeTabId = t.id;
          tapCard.classList.add('hidden');
          renderBrowserTabs();
          renderActiveWebPage();
        });
        if (tabs.length > 1) {
          const closeX = document.createElement('span');
          closeX.className = 'tsb-tab-x';
          closeX.textContent = '✕';
          closeX.addEventListener('click', (ev) => {
            ev.stopPropagation();
            tabs = tabs.filter((x) => x.id !== t.id);
            if (activeTabId === t.id) activeTabId = tabs[0].id;
            renderBrowserTabs();
            renderActiveWebPage();
          });
          btn.appendChild(closeX);
        }
        tabsStrip.appendChild(btn);
      });
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'tsb-tab-add';
      addBtn.setAttribute('aria-label', 'Mở tab mới');
      addBtn.textContent = '+';
      addBtn.addEventListener('click', () => {
        const nextSample = SMART_BROWSER_SAMPLES[tabs.length % SMART_BROWSER_SAMPLES.length];
        const newId = `tab_${Date.now()}`;
        tabs.push({ id: newId, sampleId: nextSample.id, url: nextSample.url, title: `${nextSample.host}` });
        activeTabId = newId;
        renderBrowserTabs();
        renderActiveWebPage();
      });
      tabsStrip.appendChild(addBtn);
    }

    function renderActiveWebPage() {
      const tab = getActiveTab();
      if (!tab) return;
      urlInput.value = tab.url;
      const sensitive = isSensitiveBankingUrl(tab.url);
      sensitiveBanner.classList.toggle('hidden', !sensitive);
      if (sensitive) tapCard.classList.add('hidden');

      viewport.replaceChildren();

      if (sensitive) {
        const safeBox = document.createElement('div');
        safeBox.className = 'tsb-reader-article sensitive-shield';
        safeBox.innerHTML = `
          <h3>🔒 Trang Giao Dịch Tài Chính Được Bảo Vệ (${new URL(tab.url).hostname})</h3>
          <p>Theo chính sách bảo mật của Tele Language, mọi tính năng đọc DOM, phụ đề và Chạm-để-dịch đều tự động ngắt hoàn toàn trên các cổng ngân hàng và thanh toán.</p>
        `;
        viewport.appendChild(safeBox);
        return;
      }

      // Check if YouTube URL
      const ytMatch = String(tab.url).match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
      const sample = SMART_BROWSER_SAMPLES.find((s) => s.id === tab.sampleId || tab.url.includes(s.host)) || SMART_BROWSER_SAMPLES[0];

      const article = document.createElement('article');
      article.className = 'tsb-reader-article';

      if (ytMatch) {
        const ytWrap = document.createElement('div');
        ytWrap.className = 'tsb-video-stage';
        const ifr = document.createElement('iframe');
        ifr.src = normalizeYoutubeEmbedUrl(`https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0`);
        ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        ifr.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        ifr.setAttribute('allowfullscreen', 'allowfullscreen');
        ytWrap.appendChild(ifr);
        article.appendChild(ytWrap);
      }

      const headRow = document.createElement('div');
      headRow.className = 'tsb-article-head';
      headRow.innerHTML = `
        <div>
          <span class="tsb-badge">Chạm 1 lần: Tra từ 0ms • Chạm giữ: Lưu thẳng SM-2</span>
          <h3>${ytMatch ? 'YouTube Interactive Bilingual Study' : sample.title}</h3>
        </div>
        <button type="button" class="tsb-sub-toggle-btn">${bilingualSubEnabled ? '💬 Phụ đề Song ngữ: BẬT' : '💬 Phụ đề Song ngữ: TẮT'}</button>
      `;
      headRow.querySelector('.tsb-sub-toggle-btn').addEventListener('click', () => {
        bilingualSubEnabled = !bilingualSubEnabled;
        renderActiveWebPage();
      });
      article.appendChild(headRow);

      // Interactive Bilingual Video Subtitle Rail
      if (Array.isArray(sample.subtitles) && sample.subtitles.length) {
        const subBox = document.createElement('div');
        subBox.className = 'tsb-bilingual-sub-box';
        sample.subtitles.forEach((cue) => {
          const row = document.createElement('div');
          row.className = 'tsb-sub-cue';
          const srcLine = document.createElement('div');
          srcLine.className = 'tsb-sub-src';
          const timeTag = document.createElement('span');
          timeTag.className = 'tsb-sub-time';
          timeTag.textContent = cue.t;
          srcLine.appendChild(timeTag);
          bindInteractiveWordTokens(srcLine, cue.src, sample.lang, false);
          row.appendChild(srcLine);
          if (bilingualSubEnabled && cue.vi) {
            const viLine = document.createElement('div');
            viLine.className = 'tsb-sub-vi';
            viLine.textContent = cue.vi;
            row.appendChild(viLine);
          }
          subBox.appendChild(row);
        });
        article.appendChild(subBox);
      }

      // Interactive Reading Paragraphs
      (sample.paragraphs || []).forEach((para) => {
        const p = document.createElement('p');
        p.className = 'tsb-para';
        bindInteractiveWordTokens(p, para, sample.lang, false);
        article.appendChild(p);
      });

      // Quick Grammar Quiz Solver Integration (lemma_quiz_solver.js)
      if (sample.quiz) {
        const qBox = document.createElement('div');
        qBox.className = 'tsb-inline-quiz';
        qBox.innerHTML = `
          <div class="tsb-quiz-kicker">🧠 Phát hiện câu hỏi trắc nghiệm trên trang Web</div>
          <div class="tsb-quiz-stem">${sample.quiz.stem}</div>
          <div class="tsb-quiz-opts">${sample.quiz.options.map((o) => `<span>${o}</span>`).join('')}</div>
          <button type="button" class="tsb-act-btn primary" id="tsbSolveQuizBtn">⚡ Giải nhanh với LemmaQuiz</button>
          <div class="tsb-quiz-ans hidden" id="tsbQuizAnsMount"></div>
        `;
        qBox.querySelector('#tsbSolveQuizBtn').addEventListener('click', () => {
          const ansEl = qBox.querySelector('#tsbQuizAnsMount');
          const LQ = window.TeleCore?.LemmaQuiz;
          let solvedTxt = `✓ Đáp án đúng: ${sample.quiz.answer} — ${sample.quiz.explain}`;
          if (LQ?.solveSingleMultipleChoice) {
            try {
              const r = LQ.solveSingleMultipleChoice(`${sample.quiz.stem}\n${sample.quiz.options.join('\n')}`);
              if (r?.answerLetter) {
                solvedTxt = `✓ Đáp án: ${r.answerLetter} (${r.matchedOptionText || sample.quiz.answer}) — ${r.explanationVi || sample.quiz.explain}`;
              }
            } catch {}
          }
          ansEl.textContent = solvedTxt;
          ansEl.classList.remove('hidden');
          triggerHaptic('success');
        });
        article.appendChild(qBox);
      }

      viewport.appendChild(article);
    }

    function navigateActiveTab(rawUrl, explicitSampleId = '') {
      let cleanUrl = String(rawUrl || '').trim();
      if (!cleanUrl) return;
      if (!/^https?:\/\//i.test(cleanUrl)) cleanUrl = `https://${cleanUrl}`;
      const tab = getActiveTab();
      tab.url = cleanUrl;
      const matched = SMART_BROWSER_SAMPLES.find((s) => s.id === explicitSampleId || cleanUrl.includes(s.host));
      tab.sampleId = matched?.id || '';
      try {
        tab.title = new URL(cleanUrl).hostname.replace(/^www\./, '');
      } catch {
        tab.title = 'Web Tab';
      }
      tapCard.classList.add('hidden');
      renderBrowserTabs();
      renderActiveWebPage();
    }

    addrForm.addEventListener('submit', (e) => {
      e.preventDefault();
      navigateActiveTab(urlInput.value);
    });

    modal.querySelector('#tsbCloseBtn').addEventListener('click', () => {
      modal.classList.add('hidden');
      document.body.classList.remove('tele-smart-browser-open');
    });

    pipBtn.addEventListener('click', () => {
      pipActive = !pipActive;
      modal.classList.toggle('is-pip-mini', pipActive);
      pipBtn.classList.toggle('active', pipActive);
      if (isNativeContainerActive()) {
        callNativeBridge('SET_PIP_MODE', { enabled: pipActive }, 3000).catch(() => {});
      }
      triggerHaptic('selection');
    });

    bgAudioBtn.addEventListener('click', () => {
      bgAudioEnabled = !bgAudioEnabled;
      bgAudioBtn.classList.toggle('active', bgAudioEnabled);
      if (isNativeContainerActive()) {
        callNativeBridge('SET_BACKGROUND_AUDIO', { enabled: bgAudioEnabled }, 3000).catch(() => {});
      }
      triggerHaptic('selection');
    });

    window.TeleSmartBrowser = {
      open(url = '') {
        modal.classList.remove('hidden');
        modal.classList.remove('is-pip-mini');
        document.body.classList.add('tele-smart-browser-open');
        if (url) navigateActiveTab(url);
        else {
          renderBrowserTabs();
          renderActiveWebPage();
        }
      },
      close() {
        modal.classList.add('hidden');
        modal.classList.remove('is-pip-mini');
        document.body.classList.remove('tele-smart-browser-open');
      },
      isOpen: () => !modal.classList.contains('hidden'),
      isSensitiveUrl: isSensitiveBankingUrl,
      lookupWord: instantLookupWord,
      saveWordToSm2: saveWordQuickToSm2,
      getActiveUrl: () => getActiveTab()?.url || window.location.href,
      getActiveSelection: () => ({
        ok: true,
        selection: window.getSelection?.()?.toString?.()?.trim() || '',
        url: getActiveTab()?.url || window.location.href,
        title: getActiveTab()?.title || document.title
      })
    };
  }

  // =========================================================================
  // 8. TABLET & FOLDABLE ADAPTIVE SPLIT-PANE (>= 768px LIVE SIDE PANEL)
  // =========================================================================
  function initAdaptiveTabletSplitPane() {
    const appLayout = document.getElementById('appLayout');
    if (!appLayout || document.getElementById('teleTabletSplitSidePanel')) return;

    const spHost = document.createElement('aside');
    spHost.id = 'teleTabletSplitSidePanel';
    spHost.className = 'tele-tablet-sidepanel-pane hidden';
    spHost.setAttribute('aria-label', 'Thanh công cụ học song song Side Panel');
    spHost.innerHTML = `
      <div class="tele-tsp-head">
        <span>◫ Side Panel Song Song</span>
        <button type="button" id="teleCloseSplitPaneBtn" class="icon-square-btn" aria-label="Thu gọn Side Panel">✕</button>
      </div>
      <iframe id="teleSidePanelFrame" title="Tele Language Side Panel" loading="lazy"></iframe>
    `;
    appLayout.appendChild(spHost);

    const iframe = spHost.querySelector('#teleSidePanelFrame');
    let frameLoaded = false;

    function setSplitOpen(open) {
      const canSplit = (window.innerWidth || 0) >= 768;
      const shouldShow = Boolean(open && canSplit);
      spHost.classList.toggle('hidden', !shouldShow);
      appLayout.classList.toggle('has-tablet-split-pane', shouldShow);
      if (shouldShow && !frameLoaded) {
        frameLoaded = true;
        iframe.src = new URL('sidepanel.html', ROOT_URL).href;
      }
      localStorage.setItem('tele_tablet_split_open', shouldShow ? '1' : '0');
    }

    spHost.querySelector('#teleCloseSplitPaneBtn').addEventListener('click', () => setSplitOpen(false));

    window.TeleAdaptiveSplitPane = {
      open: () => setSplitOpen(true),
      close: () => setSplitOpen(false),
      toggle: () => {
        if ((window.innerWidth || 0) < 768) {
          // On compact phones <= 640px, open quick lookup drawer instead
          document.getElementById('cornerLookupDrawer')?.classList.toggle('hidden');
          return;
        }
        setSplitOpen(spHost.classList.contains('hidden'));
      },
      isOpen: () => !spHost.classList.contains('hidden')
    };

    window.addEventListener('resize', () => {
      if ((window.innerWidth || 0) < 768 && !spHost.classList.contains('hidden')) {
        spHost.classList.add('hidden');
        appLayout.classList.remove('has-tablet-split-pane');
      } else if ((window.innerWidth || 0) >= 1100 && localStorage.getItem('tele_tablet_split_open') === '1') {
        setSplitOpen(true);
      }
    }, { passive: true });
  }

  // =========================================================================
  // 9. TOUCH ERGONOMICS: SWIPE DRAWER, SWIPE FLASHCARDS, LONG-PRESS SM-2, VIRTUAL KEYBOARD, PREDICTIVE BACK & BATTERY SAVER
  // =========================================================================
  function enforceForeignInputAttributes(rootNode = document) {
    if (!rootNode?.querySelectorAll) return;
    const inputs = rootNode.querySelectorAll(
      'input[type="text"], input[type="search"], input[type="url"], input:not([type]), textarea'
    );
    inputs.forEach((inp) => {
      if (inp.dataset.teleInputNormalized === '1') return;
      // Preserve email/username login fields if explicitly marked, disable autocorrect/autocapitalize/spellcheck on all study inputs
      if (inp.id === 'stOwnerPwdInput' || inp.type === 'password') return;
      inp.setAttribute('autocorrect', 'off');
      inp.setAttribute('autocapitalize', 'none');
      inp.setAttribute('spellcheck', 'false');
      inp.dataset.teleInputNormalized = '1';
    });
  }

  function initVirtualKeyboardErgonomics() {
    const applyKeyboardInset = (kbHeightPx) => {
      const h = Math.max(0, Math.round(Number(kbHeightPx) || 0));
      document.documentElement.style.setProperty('--tele-ime-height', `${h}px`);
      document.body.classList.toggle('tele-keyboard-open', h > 80);
      if (h > 80) {
        const active = document.activeElement;
        if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) {
          setTimeout(() => {
            try {
              active.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } catch {}
          }, 60);
        }
      }
    };

    // Native Android WindowInsetsCompat.Type.ime() & iOS UIKeyboardWillChangeFrame hook
    window.__teleOnNativeKeyboardInset = applyKeyboardInset;

    if (window.visualViewport) {
      const onVvChange = () => {
        const layoutH = window.innerHeight || document.documentElement.clientHeight || 0;
        const vvH = window.visualViewport.height || layoutH;
        const offset = Math.max(0, layoutH - vvH - (window.visualViewport.offsetTop || 0));
        applyKeyboardInset(offset > 90 ? offset : 0);
      };
      window.visualViewport.addEventListener('resize', onVvChange, { passive: true });
      window.visualViewport.addEventListener('scroll', onVvChange, { passive: true });
    }

    document.addEventListener('focusin', (ev) => {
      const t = ev.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) {
        enforceForeignInputAttributes(document);
        if ((window.innerWidth || 1280) <= 900) {
          setTimeout(() => {
            try { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch {}
          }, 120);
        }
      }
    }, { passive: true });
  }

  function initTouchGesturesAndSpringSwipe() {
    // A. Edge Swipe-to-open & Swipe-to-close Drawer + iOS Left-Edge Predictive Back
    let touchStartX = 0;
    let touchStartY = 0;
    let trackingDrawerGesture = false;
    let trackingCardEl = null;

    document.addEventListener('touchstart', (ev) => {
      if (!ev.touches || ev.touches.length !== 1) return;
      const t = ev.touches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;

      const isPhone = (window.innerWidth || 1280) <= 640;
      const drawerOpen = document.body.classList.contains('ios-drawer-open');
      trackingDrawerGesture = Boolean(isPhone && (touchStartX <= 26 || drawerOpen));

      const swipeCard = ev.target?.closest?.('.vms-swipe-card, #flashcard3dBox, .flashcard-3d-scene');
      trackingCardEl = swipeCard || null;
    }, { passive: true });

    document.addEventListener('touchmove', (ev) => {
      if (!trackingCardEl || !ev.touches || ev.touches.length !== 1) return;
      const dx = ev.touches[0].clientX - touchStartX;
      const dy = ev.touches[0].clientY - touchStartY;
      if (Math.abs(dx) > 18 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        const clamped = Math.max(-120, Math.min(120, dx));
        const rot = (clamped / 120) * 6.5;
        trackingCardEl.style.transition = 'none';
        trackingCardEl.style.transform = `translate3d(${clamped}px, 0, 0) rotate(${rot}deg)`;
      }
    }, { passive: true });

    document.addEventListener('touchend', (ev) => {
      const changed = ev.changedTouches?.[0];
      if (!changed) return;
      const dx = changed.clientX - touchStartX;
      const dy = changed.clientY - touchStartY;

      if (trackingCardEl) {
        const card = trackingCardEl;
        trackingCardEl = null;
        card.style.transition = 'transform 0.34s cubic-bezier(0.22, 1.25, 0.36, 1)';
        card.style.transform = '';
        if (Math.abs(dx) >= 64 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          triggerHaptic('medium');
          if (card.classList.contains('vms-swipe-card')) {
            const stage = card.closest('.vms-stage-box');
            const jumpBtns = stage ? Array.from(stage.querySelectorAll('.vms-jump-bar > button.vms-mini-pill')) : [];
            if (dx < 0 && jumpBtns[1]) jumpBtns[1].click(); // Next card
            else if (dx > 0 && jumpBtns[0]) jumpBtns[0].click(); // Prev card
          } else {
            const goodBtn = document.getElementById('sm2GoodBtn');
            const hardBtn = document.getElementById('sm2HardBtn');
            if (dx < 0 && goodBtn && !goodBtn.closest('.hidden')) goodBtn.click();
            else if (dx > 0 && hardBtn && !hardBtn.closest('.hidden')) hardBtn.click();
          }
          return;
        }
      }

      if (trackingDrawerGesture && Math.abs(dx) >= 58 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        const drawerOpen = document.body.classList.contains('ios-drawer-open');
        if (!drawerOpen && touchStartX <= 26 && dx > 58) {
          // If an overlay/modal is open, left-edge swipe performs sequential iOS back navigation first!
          if (handleSequentialPredictiveBack(true)) {
            triggerHaptic('selection');
            return;
          }
          document.body.classList.add('ios-drawer-open');
          triggerHaptic('selection');
        } else if (drawerOpen && dx < -58) {
          document.body.classList.remove('ios-drawer-open');
          triggerHaptic('selection');
        }
      }
      trackingDrawerGesture = false;
    }, { passive: true });

    // B. Long-Press (460ms) anywhere on IPA cards, Bilingual Reader words, or Atlas vocab chips -> Quick Save to SM-2
    let lpTimer = null;
    document.addEventListener('pointerdown', (ev) => {
      const cand = ev.target?.closest?.('[data-word], .br-word, .ipa-example-word, .vms-word-cell strong');
      if (!cand) return;
      const rawWord = (cand.getAttribute('data-word') || cand.textContent || '').trim();
      if (!rawWord || rawWord.length > 48) return;
      lpTimer = setTimeout(async () => {
        const info = await instantLookupWord(rawWord, '');
        const res = await saveWordQuickToSm2(info.word, info.meaning, '');
        if (res.ok) {
          cand.setAttribute('data-tele-saved', '1');
        }
      }, 480);
    }, { passive: true });
    ['pointerup', 'pointercancel', 'pointermove'].forEach((evName) => {
      document.addEventListener(evName, () => {
        if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; }
      }, { passive: true });
    });
  }

  // =========================================================================
  // 10. ANDROID 14/15+ PREDICTIVE BACK & iOS SEQUENTIAL BACK STACK
  // Order: Lightbox WebP -> Action Modal / Corner Lookup -> Smart Browser / Split SidePanel -> Drawer Menu -> Tab "Hôm nay"
  // =========================================================================
  function handleSequentialPredictiveBack(onlyOverlays = false) {
    // 1. Vocab WebP Lightbox Modal
    const lightbox = document.querySelector('.vms-lightbox-backdrop:not(.hidden), #vmsImageLightbox:not(.hidden)');
    if (lightbox) {
      const closeBtn = lightbox.querySelector('button, .vms-lightbox-close');
      if (closeBtn) closeBtn.click();
      else lightbox.remove();
      return true;
    }

    // 2. Primary Action / Word Detail Modal
    const actionModal = document.getElementById('actionModal');
    if (actionModal && !actionModal.classList.contains('hidden')) {
      document.getElementById('closeModalBtn')?.click();
      actionModal.classList.add('hidden');
      return true;
    }

    // 3. Instant Lookup Popover or Corner Lookup Drawer
    const instantPop = document.getElementById('globalInstantLookupPopover');
    if (instantPop && !instantPop.classList.contains('hidden')) {
      instantPop.classList.add('hidden');
      return true;
    }
    const cornerDrawer = document.getElementById('cornerLookupDrawer');
    if (cornerDrawer && !cornerDrawer.classList.contains('hidden')) {
      document.getElementById('cornerLookupCloseBtn')?.click();
      cornerDrawer.classList.add('hidden');
      return true;
    }

    // 4. In-App Smart Study Browser
    if (window.TeleSmartBrowser?.isOpen?.()) {
      window.TeleSmartBrowser.close();
      return true;
    }

    // 5. Tablet Split Side Panel
    if (window.TeleAdaptiveSplitPane?.isOpen?.() && (window.innerWidth || 0) < 1024) {
      window.TeleAdaptiveSplitPane.close();
      return true;
    }

    // 6. Left Navigation Drawer
    if (document.body.classList.contains('ios-drawer-open')) {
      document.body.classList.remove('ios-drawer-open');
      return true;
    }

    if (onlyOverlays) return false;

    // 7. Return to "Hôm nay" (Today) pillar before exiting app
    const todayBtn = document.querySelector('#sidebarNavMenu .sb-nav-item[data-pillar="today"]');
    if (todayBtn && !todayBtn.classList.contains('active')) {
      todayBtn.click();
      return true;
    }

    return false;
  }

  window.__teleHandlePredictiveBack = handleSequentialPredictiveBack;

  window.addEventListener('popstate', () => {
    if (handleSequentialPredictiveBack(false)) {
      try { history.pushState({ teleGuard: 1 }, ''); } catch {}
    }
  });

  // =========================================================================
  // 11. GPU & BATTERY OPTIMIZATION (PAUSE RAF IN BACKGROUND + LOW POWER MODE)
  // =========================================================================
  function initGpuAndBatteryOptimizer() {
    let lowPowerActive = false;
    const origRaf = window.requestAnimationFrame.bind(window);
    const deferredRafCallbacks = [];

    window.requestAnimationFrame = function(cb) {
      if (document.hidden) {
        deferredRafCallbacks.push(cb);
        return deferredRafCallbacks.length;
      }
      return origRaf(cb);
    };

    const syncPowerClass = () => {
      const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
      const freeze = Boolean(document.hidden || lowPowerActive || reducedMotion);
      document.documentElement.classList.toggle('tele-power-save', Boolean(lowPowerActive || reducedMotion));
      document.documentElement.classList.toggle('tele-app-backgrounded', Boolean(document.hidden));
      if (!document.hidden && deferredRafCallbacks.length > 0) {
        const pending = deferredRafCallbacks.splice(0, deferredRafCallbacks.length);
        origRaf((ts) => {
          pending.forEach((fn) => { try { fn(ts); } catch {} });
        });
      }
      if (!document.hidden) {
        syncFromNativeSharedStorage();
      }
      if (freeze && isNativeContainerActive()) {
        // Notify native layer of current media/Pomodoro state when entering background
        callNativeBridge('ON_VISIBILITY_CHANGE', { hidden: Boolean(document.hidden) }, 2000).catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', syncPowerClass);
    window.__teleSetNativeLowPowerMode = (enabled) => {
      lowPowerActive = Boolean(enabled);
      syncPowerClass();
    };

    if (typeof navigator.getBattery === 'function') {
      navigator.getBattery().then((bat) => {
        const evalBat = () => {
          lowPowerActive = Boolean(!bat.charging && bat.level <= 0.20);
          syncPowerClass();
        };
        evalBat();
        bat.addEventListener('levelchange', evalBat);
        bat.addEventListener('chargingchange', evalBat);
      }).catch(() => {});
    }
  }

  // =========================================================================
  // 12. BOOTSTRAP MOBILE SHELL, BOTTOM 6-PILLAR GLASS TAB BAR & SMART BROWSER ENTRY
  // =========================================================================
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncFromNativeSharedStorage();
    initGpuAndBatteryOptimizer();
    initVirtualKeyboardErgonomics();
    initTouchGesturesAndSpringSwipe();
    initInAppSmartStudyBrowser();
    initAdaptiveTabletSplitPane();
    enforceForeignInputAttributes(document);

    // Observe dynamic DOM mutations for YouTube embeds & newly rendered foreign language inputs
    if (typeof MutationObserver !== 'undefined' && document.body) {
      const domObs = new MutationObserver((mutations) => {
        for (const m of mutations) {
          for (const node of m.addedNodes) {
            if (node.nodeType !== 1) continue;
            if (node.tagName === 'IFRAME') patchYoutubeIframeElement(node);
            else if (node.querySelectorAll) {
              node.querySelectorAll('iframe').forEach(patchYoutubeIframeElement);
              enforceForeignInputAttributes(node);
            }
          }
        }
      });
      domObs.observe(document.body, { childList: true, subtree: true });
    }

    // Check startup URL for deep link query parameter (?deeplink=...)
    try {
      const curUrl = new URL(window.location.href);
      if (curUrl.searchParams.has('deeplink')) {
        handleTeleDeepLink(curUrl.searchParams.get('deeplink'));
      }
    } catch {}

    // Inject Smart Study Browser button in Top Bar for instant access on both iOS & Android
    const topBarActions = document.querySelector('.top-bar-actions');
    if (topBarActions && !document.getElementById('topSmartBrowserBtn')) {
      const browserBtn = document.createElement('button');
      browserBtn.type = 'button';
      browserBtn.id = 'topSmartBrowserBtn';
      browserBtn.className = 'outline-action-btn tele-smart-browser-top-btn';
      browserBtn.title = 'Mở Trình duyệt Học tập Thông minh đa tab (Chạm dịch 0ms & Phụ đề song ngữ)';
      browserBtn.innerHTML = '🌐<span class="tsb-top-lbl"> Web Học</span>';
      browserBtn.addEventListener('click', () => {
        triggerHaptic('selection');
        window.TeleSmartBrowser?.open();
      });
      topBarActions.prepend(browserBtn);
    }

    if (document.getElementById('iosDrawerToggleBtn')) return;
    const sidebar = document.getElementById('leftSidebar');
    const topBarLeft = document.querySelector('.top-bar-left');
    if (!sidebar || !topBarLeft) return;

    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.id = 'iosDrawerToggleBtn';
    menuBtn.className = 'icon-square-btn ios-only-btn';
    menuBtn.setAttribute('aria-label', 'Mở menu Tele Language');
    menuBtn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
    topBarLeft.prepend(menuBtn);

    const backdrop = document.createElement('div');
    backdrop.id = 'iosDrawerBackdrop';
    backdrop.className = 'ios-drawer-backdrop';
    document.body.appendChild(backdrop);

    const closeDrawer = () => document.body.classList.remove('ios-drawer-open');
    menuBtn.addEventListener('click', () => {
      triggerHaptic('selection');
      document.body.classList.toggle('ios-drawer-open');
    });
    backdrop.addEventListener('click', closeDrawer);

    const tabs = [
      { pillar: 'today', label: 'Hôm nay', svg: '<path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"/>' },
      { pillar: 'skills', label: 'Kỹ năng', svg: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>' },
      { pillar: 'vocab_ipa', label: 'Từ & IPA', svg: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/>' },
      { pillar: 'library', label: 'Đọc/Video', svg: '<rect x="2" y="4" width="20" height="16" rx="3.5"/><polygon points="10 8.5 16.2 12 10 15.5 10 8.5"/>' },
      { pillar: 'atlas', label: 'Bản đồ', svg: '<circle cx="12" cy="12" r="9.5"/><path d="M2.6 12h18.8"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>' },
      { pillar: 'settings', label: 'Cài đặt', svg: '<circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>' }
    ];

    const bottomNav = document.createElement('nav');
    bottomNav.id = 'iosBottomTabBar';
    bottomNav.className = 'ios-bottom-tabbar';
    bottomNav.setAttribute('aria-label', 'Điều hướng 6 trụ cột Tele Language');

    tabs.forEach((t, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ios-tab-btn' + (i === 0 ? ' active' : '');
      btn.dataset.targetPillar = t.pillar;
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${t.svg}</svg><span>${t.label}</span>`;
      btn.addEventListener('click', () => {
        triggerHaptic('selection');
        const orig = document.querySelector(`#sidebarNavMenu .sb-nav-item[data-pillar="${t.pillar}"]`);
        if (orig) orig.click();
        closeDrawer();
      });
      bottomNav.appendChild(btn);
    });
    document.body.appendChild(bottomNav);

    const syncTabs = () => {
      const activeOrig = document.querySelector('#sidebarNavMenu .sb-nav-item.active');
      const activePillar = activeOrig?.dataset?.pillar || 'today';
      bottomNav.querySelectorAll('.ios-tab-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.targetPillar === activePillar);
      });
    };
    sidebar.addEventListener('click', () => {
      setTimeout(syncTabs, 30);
      if (window.innerWidth <= 767) closeDrawer();
    });
    const obs = new MutationObserver(syncTabs);
    const navMenu = document.getElementById('sidebarNavMenu');
    if (navMenu) obs.observe(navMenu, { subtree: true, attributes: true, attributeFilter: ['class'] });

    try { history.pushState({ teleGuard: 1 }, ''); } catch {}
  });
})();

document.addEventListener('touchstart', (e) => {
  if (!document.body.classList.contains('ios-drawer-open')) return;
  const sb = document.getElementById('leftSidebar');
  const btn = document.getElementById('iosDrawerToggleBtn');
  if (sb && !sb.contains(e.target) && (!btn || !btn.contains(e.target))) {
    document.body.classList.remove('ios-drawer-open');
  }
}, { passive: true });
