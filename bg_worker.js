/*! Tele Language v1.2 (Build 6.0.5) — Native Mobile & Hybrid Background Worker Host */
(() => {
  const ROOT_URL = new URL('./', self.location.href).href;
  const DB_NAME = 'tele_pwa_chrome_storage_v1';
  const STORE_NAME = 'kv';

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

  const storageListeners = new Set();
  const messageListeners = new Set();
  const alarmListeners = new Set();
  const activeAlarms = new Map();

  // RPC channel from Worker -> UI Main Thread -> Native Host (iOS Swift / Android Kotlin)
  const pendingHostRpc = new Map();
  let hostRpcSeq = 1;
  let hasNativeNetworkProxy = false;

  function callHostRpc(method, payload = {}, timeoutMs = 18000) {
    return new Promise((resolve, reject) => {
      const rpcId = `wh_${hostRpcSeq++}_${Date.now()}`;
      const timer = setTimeout(() => {
        if (pendingHostRpc.has(rpcId)) {
          pendingHostRpc.delete(rpcId);
          reject(new Error(`Native host RPC timeout (${method})`));
        }
      }, timeoutMs);
      pendingHostRpc.set(rpcId, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        }
      });
      self.postMessage({
        __teleBridge: 'WORKER_HOST_RPC',
        rpcId,
        method,
        payload
      });
    });
  }

  function clearAlarmByName(name) {
    const entry = activeAlarms.get(name);
    if (entry) {
      if (entry.timeoutId) clearTimeout(entry.timeoutId);
      if (entry.intervalId) clearInterval(entry.intervalId);
      activeAlarms.delete(name);
      self.postMessage({ __teleBridge: 'NATIVE_ALARM_CLEAR', name });
      return true;
    }
    return false;
  }

  function fireAlarm(name) {
    const entry = activeAlarms.get(name);
    const alarmObj = {
      name,
      scheduledTime: entry?.scheduledTime || Date.now(),
      periodInMinutes: entry?.periodInMinutes
    };
    if (entry && !entry.periodInMinutes) {
      activeAlarms.delete(name);
    }
    for (const fn of alarmListeners) {
      try { fn(alarmObj); } catch {}
    }
  }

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
            self.postMessage({
              __teleBridge: 'STORAGE_CHANGED',
              changes,
              areaName: ns,
              rawPatch: items,
              syncNative: true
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
            self.postMessage({
              __teleBridge: 'STORAGE_CHANGED',
              changes,
              areaName: ns,
              removedKeys: Array.isArray(keys) ? keys : [keys],
              syncNative: true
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
            self.postMessage({
              __teleBridge: 'STORAGE_CHANGED',
              changes,
              areaName: ns,
              cleared: true,
              syncNative: true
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

  // Native-proxied fetch & WebSocket support for zero-CORS mobile execution
  const nativeFetch = self.fetch.bind(self);
  const CORS_SENSITIVE_HOSTS_RE = /(?:translate\.googleapis\.com|clients5\.google\.com|speech\.platform\.bing\.com|api\.msedgeservices\.com|nominatim\.openstreetmap\.org)/i;

  async function proxyFetchViaNativeHost(urlStr, init = {}) {
    const headersObj = {};
    if (init && init.headers) {
      if (typeof Headers !== 'undefined' && init.headers instanceof Headers) {
        init.headers.forEach((v, k) => { headersObj[k] = v; });
      } else if (Array.isArray(init.headers)) {
        for (const [k, v] of init.headers) headersObj[k] = v;
      } else if (typeof init.headers === 'object') {
        Object.assign(headersObj, init.headers);
      }
    }
    const bodyStr = typeof init?.body === 'string' ? init.body : undefined;
    const res = await callHostRpc('NATIVE_HTTP_FETCH', {
      url: urlStr,
      method: (init?.method || 'GET').toUpperCase(),
      headers: headersObj,
      body: bodyStr
    }, 15000);
    if (!res || !res.okProxy) {
      throw new Error(res?.error || 'Native HTTP proxy failed');
    }
    if (res.bodyBase64) {
      const bin = atob(res.bodyBase64);
      const u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      return new Response(u8.buffer, {
        status: Number(res.status) || 200,
        headers: res.headers || { 'Content-Type': res.contentType || 'application/octet-stream' }
      });
    }
    return new Response(res.bodyText ?? '', {
      status: Number(res.status) || 200,
      headers: res.headers || { 'Content-Type': res.contentType || 'application/json' }
    });
  }

  self.fetch = async function(input, init) {
    const urlStr = typeof input === 'string' ? input : (input?.url || String(input));
    if (urlStr.startsWith(ROOT_URL) || !/^https?:\/\//i.test(urlStr)) {
      return nativeFetch(input, init);
    }
    if (hasNativeNetworkProxy && CORS_SENSITIVE_HOSTS_RE.test(urlStr)) {
      try {
        return await proxyFetchViaNativeHost(urlStr, init);
      } catch {}
    }
    try {
      return await nativeFetch(input, init);
    } catch (err) {
      if (hasNativeNetworkProxy) {
        try {
          return await proxyFetchViaNativeHost(urlStr, init);
        } catch {}
      }
      if (urlStr.includes('translate.googleapis.com/translate_a/single') || urlStr.includes('clients5.google.com')) {
        const u = new URL(urlStr);
        const q = u.searchParams.get('q') || '';
        const sl = u.searchParams.get('sl') || 'en';
        const tl = u.searchParams.get('tl') || 'vi';
        const pair = `${sl === 'auto' ? 'en' : sl}|${tl}`;
        const fbRes = await nativeFetch(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(pair)}`
        );
        const fbJson = await fbRes.json();
        const trText = fbJson?.responseData?.translatedText || q;
        const gtxShape = [[[trText, q, null, null, 10]], null, sl === 'auto' ? 'en' : sl];
        return new Response(JSON.stringify(gtxShape), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      throw err;
    }
  };

  // Native Edge Neural TTS WebSocket Proxy Shim (injects Origin, User-Agent Edg/143, Cookie muid & Sec-MS-GEC v2 headers natively on Swift URLSessionWebSocketTask / Kotlin OkHttp)
  const NativeWebSocketOrig = self.WebSocket;
  if (typeof NativeWebSocketOrig === 'function') {
    class TeleEdgeProxyWebSocket {
      constructor(url, protocols) {
        const urlStr = String(url || '');
        if (hasNativeNetworkProxy && /speech\.platform\.bing\.com|api\.msedgeservices\.com/i.test(urlStr)) {
          this._isProxied = true;
          this.url = urlStr;
          this.binaryType = 'arraybuffer';
          this.readyState = 0; // CONNECTING
          this.onopen = null;
          this.onmessage = null;
          this.onerror = null;
          this.onclose = null;
          this._configMsg = '';
          this._ssmlMsg = '';
          this._dispatched = false;
          queueMicrotask(() => {
            if (this.readyState !== 0) return;
            this.readyState = 1; // OPEN
            if (typeof this.onopen === 'function') {
              try { this.onopen({ type: 'open' }); } catch {}
            }
          });
          return;
        }
        return protocols !== undefined ? new NativeWebSocketOrig(url, protocols) : new NativeWebSocketOrig(url);
      }

      send(data) {
        if (!this._isProxied || this.readyState !== 1) return;
        const txt = String(data || '');
        if (txt.includes('Path:speech.config')) {
          this._configMsg = txt;
        } else if (txt.includes('Path:ssml')) {
          this._ssmlMsg = txt;
          if (!this._dispatched) {
            this._dispatched = true;
            this._executeNativeEdgeTurn();
          }
        }
      }

      async _executeNativeEdgeTurn() {
        try {
          const res = await callHostRpc('NATIVE_EDGE_TTS_WS', {
            wsUrl: this.url,
            configMessage: this._configMsg,
            ssmlMessage: this._ssmlMsg
          }, 22000);
          if (this.readyState > 1) return;
          if (!res || !res.ok || !res.audioBase64) {
            this.readyState = 3;
            if (typeof this.onerror === 'function') this.onerror(new Error(res?.error || 'Native Edge WS failed'));
            if (typeof this.onclose === 'function') this.onclose({ code: res?.closeCode || 1006, reason: res?.error || '' });
            return;
          }
          const bin = atob(res.audioBase64);
          const audioBytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) audioBytes[i] = bin.charCodeAt(i);

          // Construct standard Edge binary audio frame [2-byte header len][Path:audio header][MP3 payload]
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
          if (typeof this.onclose === 'function') {
            this.onclose({ code: 1000, reason: 'Normal Closure' });
          }
        } catch (err) {
          this.readyState = 3;
          if (typeof this.onerror === 'function') this.onerror(err);
          if (typeof this.onclose === 'function') this.onclose({ code: 1006, reason: err?.message || 'Proxy error' });
        }
      }

      close() {
        if (!this._isProxied) return;
        this.readyState = 3;
      }
    }
    TeleEdgeProxyWebSocket.CONNECTING = 0;
    TeleEdgeProxyWebSocket.OPEN = 1;
    TeleEdgeProxyWebSocket.CLOSING = 2;
    TeleEdgeProxyWebSocket.CLOSED = 3;
    self.WebSocket = TeleEdgeProxyWebSocket;
  }

  self.chrome = {
    runtime: {
      id: 'fojkkfgjpiemiaidacgiagdpcjhhdnpg',
      lastError: null,
      getURL: (rel = '') => new URL(String(rel).replace(/^\/+/, ''), ROOT_URL).href,
      onInstalled: { addListener: (fn) => setTimeout(() => { try { fn({ reason: 'install' }); } catch {} }, 50) },
      onStartup: { addListener: () => {} },
      onMessage: { addListener: (fn) => messageListeners.add(fn) },
      sendMessage: (msg, cb) => {
        self.postMessage({ __teleBridge: 'BG_TO_UI_MSG', msg });
        if (typeof cb === 'function') cb({ ok: true });
        return Promise.resolve({ ok: true });
      }
    },
    storage: {
      local: makeArea('local'),
      sync: makeArea('sync'),
      session: makeArea('session'),
      onChanged: { addListener: (fn) => storageListeners.add(fn) }
    },
    alarms: {
      create(nameOrInfo, maybeInfo) {
        const name = typeof nameOrInfo === 'string' ? nameOrInfo : '';
        const info = typeof nameOrInfo === 'object' ? nameOrInfo : (maybeInfo || {});
        clearAlarmByName(name);
        const now = Date.now();
        let delayMs = 1000;
        if (typeof info.when === 'number') {
          delayMs = Math.max(50, info.when - now);
        } else if (typeof info.delayInMinutes === 'number') {
          delayMs = Math.max(50, info.delayInMinutes * 60 * 1000);
        } else if (typeof info.periodInMinutes === 'number') {
          delayMs = Math.max(50, info.periodInMinutes * 60 * 1000);
        }
        const scheduledTime = now + delayMs;
        const entry = {
          name,
          scheduledTime,
          periodInMinutes: info.periodInMinutes,
          timeoutId: null,
          intervalId: null
        };
        entry.timeoutId = setTimeout(() => {
          fireAlarm(name);
          if (info.periodInMinutes && activeAlarms.has(name)) {
            const periodMs = Math.max(1000, info.periodInMinutes * 60 * 1000);
            entry.intervalId = setInterval(() => fireAlarm(name), periodMs);
          }
        }, delayMs);
        activeAlarms.set(name, entry);
        // Mirror alarm to iOS UNUserNotificationCenter / Android AlarmManager so Pomodoro & Streak fire accurately when screen is off
        self.postMessage({
          __teleBridge: 'NATIVE_ALARM_SCHEDULE',
          name,
          scheduledTime,
          delayMs,
          periodInMinutes: info.periodInMinutes || 0
        });
      },
      clear(name, cb) {
        const cleared = clearAlarmByName(String(name || ''));
        if (typeof cb === 'function') cb(cleared);
        return Promise.resolve(cleared);
      },
      clearAll(cb) {
        for (const k of Array.from(activeAlarms.keys())) clearAlarmByName(k);
        if (typeof cb === 'function') cb(true);
        return Promise.resolve(true);
      },
      get(name, cb) {
        const entry = activeAlarms.get(String(name || '')) || undefined;
        const res = entry ? { name: entry.name, scheduledTime: entry.scheduledTime, periodInMinutes: entry.periodInMinutes } : undefined;
        if (typeof cb === 'function') cb(res);
        return Promise.resolve(res);
      },
      onAlarm: { addListener: (fn) => alarmListeners.add(fn) }
    },
    notifications: {
      create(idOrOpts, maybeOpts, maybeCb) {
        const opts = typeof idOrOpts === 'object' ? idOrOpts : (maybeOpts || {});
        const cb = typeof idOrOpts === 'object' ? maybeOpts : maybeCb;
        const notifId = typeof idOrOpts === 'string' && idOrOpts ? idOrOpts : `n_${Date.now()}`;
        self.postMessage({ __teleBridge: 'SHOW_NOTIFICATION', id: notifId, options: opts });
        if (typeof cb === 'function') cb(notifId);
        return Promise.resolve(notifId);
      },
      clear(id, cb) {
        if (typeof cb === 'function') cb(true);
        return Promise.resolve(true);
      }
    },
    action: {
      setBadgeText: () => Promise.resolve(),
      setBadgeBackgroundColor: () => Promise.resolve(),
      setIcon: () => Promise.resolve()
    },
    commands: { onCommand: { addListener: () => {} } },
    sidePanel: {
      open: () => {
        self.postMessage({ __teleBridge: 'TOGGLE_ADAPTIVE_SIDEPANEL' });
        return Promise.resolve();
      }
    },
    declarativeNetRequest: {
      updateDynamicRules: () => Promise.resolve(),
      getDynamicRules: () => Promise.resolve([])
    },
    permissions: {
      contains: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); },
      request: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); }
    },
    scripting: {
      executeScript: () => Promise.resolve([]),
      insertCSS: () => Promise.resolve()
    },
    windows: {
      getLastFocused: () => Promise.resolve({ id: 1 }),
      getCurrent: (cb) => { if (cb) cb({ id: 1 }); return Promise.resolve({ id: 1 }); }
    },
    tabs: {
      query: (_, cb) => { const t = [{ id: 1, url: ROOT_URL, active: true }]; if (cb) cb(t); return Promise.resolve(t); },
      create: (opts) => { self.postMessage({ __teleBridge: 'OPEN_URL', url: opts?.url }); return Promise.resolve({ id: 2 }); },
      update: () => Promise.resolve({}),
      sendMessage: (_, __, cb) => { if (cb) cb({ ok: false }); return Promise.resolve({ ok: false }); },
      onUpdated: { addListener: () => {} }
    }
  };

  self.addEventListener('message', (ev) => {
    const data = ev.data;
    if (!data || typeof data !== 'object') return;
    if (data.__teleBridge === 'HOST_CAPABILITIES') {
      hasNativeNetworkProxy = Boolean(data.nativeNetworkProxy);
      return;
    }
    if (data.__teleBridge === 'WORKER_HOST_RPC_REPLY') {
      const pending = pendingHostRpc.get(data.rpcId);
      if (pending) {
        pendingHostRpc.delete(data.rpcId);
        if (data.error) pending.reject(new Error(data.error));
        else pending.resolve(data.result);
      }
      return;
    }
    if (data.__teleBridge === 'NATIVE_ALARM_FIRED' && data.name) {
      fireAlarm(data.name);
      return;
    }
    if (data.__teleBridge === 'NATIVE_STORAGE_HYDRATE' && data.patch) {
      const ns = data.areaName || 'local';
      idbSetPatch(ns, data.patch).then((changes) => {
        if (Object.keys(changes).length) {
          for (const fn of storageListeners) {
            try { fn(changes, ns); } catch {}
          }
        }
      }).catch(() => {});
      return;
    }
    if (data.__teleBridge === 'STORAGE_CHANGED_FROM_UI') {
      for (const fn of storageListeners) {
        try { fn(data.changes, data.areaName); } catch {}
      }
      return;
    }
    if (data.__teleBridge === 'UI_TO_BG_MSG') {
      const { reqId, msg } = data;
      let responded = false;
      const sendResponse = (reply) => {
        if (responded) return;
        responded = true;
        self.postMessage({ __teleBridge: 'BG_MSG_REPLY', reqId, reply });
      };
      let asyncKeepChannel = false;
      for (const fn of messageListeners) {
        try {
          const ret = fn(msg, { id: 'fojkkfgjpiemiaidacgiagdpcjhhdnpg', url: ROOT_URL }, sendResponse);
          if (ret === true) asyncKeepChannel = true;
        } catch (err) {
          sendResponse({ ok: false, error: err?.message || 'Worker error' });
        }
      }
      if (!asyncKeepChannel && !responded) {
        sendResponse({ ok: false, error: 'No handler registered' });
      }
    }
  });

  importScripts('background.js');
})();
