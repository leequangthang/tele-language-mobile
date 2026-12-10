/*! Tele Language v5.7.1 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  if (window.__TELE_BOOTSTRAP_V54__) return;
  window.__TELE_BOOTSTRAP_V54__ = true;

  const SENSITIVE_HOST_RE = /(?:^|\.)(?:paypal\.com|stripe\.com|accounts\.google\.com|myaccount\.google\.com|chromewebstore\.google\.com|vietcombank\.com\.vn|techcombank\.com\.vn|bidv\.com\.vn|vietinbank\.vn|mbbank\.com\.vn|acb\.com\.vn|vpbank\.com\.vn|tpbank\.vn|sacombank\.com\.vn|agribank\.com\.vn)$/i;
  const MEDIA_HOST_RE = /(?:^|\.)(?:youtube\.com|netflix\.com|ted\.com|coursera\.org)$/i;

  const loadedBundles = new Set();
  const inFlightBundles = new Map();
  let listenersAttached = false;
  let videoBootstrapListenersAttached = false;
  let isSiteAllowed = false;
  let isMasterEnabled = false;
  let lastBootstrapHref = location.href;
  let spaCheckTimer = null;

  function isRuntimeAlive() {
    try {
      return Boolean(typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id);
    } catch {
      return false;
    }
  }

  function hostMatches(host, rule) {
    const h = String(host || '').toLowerCase().replace(/^www\./, '');
    const r = String(rule || '').trim().toLowerCase().replace(/^\*\./, '').replace(/^www\./, '').replace(/\/.*$/, '');
    if (!h || !r) return false;
    return h === r || h.endsWith(`.${r}`);
  }

  function checkLocalUrlAllowed(allowlist = [], blocklist = []) {
    if (location.protocol === 'file:') return true;
    if (!/^https?:$/i.test(location.protocol)) return false;
    const host = location.hostname.toLowerCase();
    if (blocklist.some((r) => hostMatches(host, r))) return false;
    const inAllow = allowlist.some((r) => hostMatches(host, r));
    if (!inAllow && SENSITIVE_HOST_RE.test(host)) return false;
    return true;
  }

  function detachVideoBootstrapListeners() {
    if (!videoBootstrapListenersAttached) return;
    videoBootstrapListenersAttached = false;
    document.removeEventListener('loadedmetadata', onBootstrapVideoReady, true);
    document.removeEventListener('play', onBootstrapVideoReady, true);
    document.removeEventListener('playing', onBootstrapVideoReady, true);
    document.removeEventListener('mouseover', onBootstrapVideoReady, true);
  }

  function requestLazyBundle(bundleName) {
    if (!isRuntimeAlive()) return Promise.resolve(false);
    if (bundleName === 'translate_core' && window.__TELE_TRANSLATE_CORE_READY__ === true) {
      loadedBundles.add('translate_core');
      return Promise.resolve(true);
    }
    if (bundleName === 'universal_video_sub' && globalThis.TeleCore?.UniversalVideoSub) {
      loadedBundles.add('universal_video_sub');
      return Promise.resolve(true);
    }
    if (bundleName === 'video_subtitles' && window.__TELE_MEDIA_V2__ === true) {
      loadedBundles.add('video_subtitles');
      detachVideoBootstrapListeners();
      return Promise.resolve(true);
    }
    if (loadedBundles.has(bundleName)) return Promise.resolve(true);
    if (inFlightBundles.has(bundleName)) return inFlightBundles.get(bundleName);

    const p = new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(
          { type: 'LAZY_LOAD_FEATURE_BUNDLE', bundle: bundleName, url: location.href },
          (res) => {
            if (chrome.runtime.lastError || !res?.ok) {
              resolve(false);
              return;
            }
            loadedBundles.add(bundleName);
            if (bundleName === 'video_subtitles') {
              detachVideoBootstrapListeners();
            }
            resolve(true);
          }
        );
      } catch {
        resolve(false);
      }
    }).finally(() => {
      inFlightBundles.delete(bundleName);
    });

    inFlightBundles.set(bundleName, p);
    return p;
  }

  window.__teleEnsureBundle = requestLazyBundle;

  function hasValidVideoElement() {
    const videos = document.getElementsByTagName('video');
    for (let i = 0; i < videos.length; i++) {
      const v = videos[i];
      if (
        v.readyState >= 0 &&
        (
          v.videoWidth >= 160 ||
          v.videoHeight >= 160 ||
          v.clientWidth >= 160 ||
          v.clientHeight >= 160 ||
          v.src ||
          v.currentSrc ||
          v.querySelector('source, track') ||
          MEDIA_HOST_RE.test(location.hostname)
        )
      ) {
        return true;
      }
    }
    return false;
  }

  function ensureVideoBundleIfNeeded() {
    if (!isMasterEnabled || !isSiteAllowed) return;
    if (MEDIA_HOST_RE.test(location.hostname)) {
      if (!loadedBundles.has('video_subtitles')) {
        requestLazyBundle('translate_core').then(() => requestLazyBundle('video_subtitles'));
      }
      return;
    }
    if (hasValidVideoElement() || location.hostname.includes('drive.google.com') || location.protocol === 'file:') {
      requestLazyBundle('translate_core');
    }
  }

  function onBootstrapMouseUp(ev) {
    if (window.__TELE_TRANSLATE_CORE_READY__ === true) {
      loadedBundles.add('translate_core');
      return;
    }
    if (!isMasterEnabled || !isSiteAllowed || loadedBundles.has('translate_core')) return;
    const sel = window.getSelection?.()?.toString?.()?.trim() || '';
    // Allow up to 45,000 characters for multi-question reading comprehension & long exercises
    if (sel.length >= 2 && sel.length <= 45000) {
      const clientX = ev.clientX;
      const clientY = ev.clientY;
      requestLazyBundle('translate_core').then((ok) => {
        if (ok) {
          window.dispatchEvent(new CustomEvent('tele:retrigger-selection', { detail: { text: sel, x: clientX, y: clientY } }));
        }
      });
    }
  }

  function onBootstrapDblClick(ev) {
    if (window.__TELE_TRANSLATE_CORE_READY__ === true) {
      loadedBundles.add('translate_core');
      return;
    }
    if (!isMasterEnabled || !isSiteAllowed || loadedBundles.has('translate_core')) return;
    const sel = window.getSelection?.()?.toString?.()?.trim() || '';
    if (sel.length >= 1 && sel.length <= 120) {
      const clientX = ev.clientX;
      const clientY = ev.clientY;
      requestLazyBundle('translate_core').then((ok) => {
        if (ok) {
          window.dispatchEvent(new CustomEvent('tele:retrigger-dblclick', { detail: { text: sel, x: clientX, y: clientY } }));
        }
      });
    }
  }

  function onBootstrapVideoReady(ev) {
    if (!isMasterEnabled || !isSiteAllowed || loadedBundles.has('video_subtitles')) {
      if (loadedBundles.has('video_subtitles')) detachVideoBootstrapListeners();
      return;
    }
    const tgt = ev.target;
    if (
      (
        tgt?.tagName === 'VIDEO' ||
        tgt?.closest?.('video, #movie_player, #shorts-player, .html5-video-player, .watch-video, [data-testid="video-player"], .rc-VideoMiniPlayer, .video-js')
      ) &&
      hasValidVideoElement()
    ) {
      requestLazyBundle('translate_core').then(() => requestLazyBundle('video_subtitles'));
    }
  }

  function onBootstrapSpaNavigate() {
    lastBootstrapHref = location.href;
    if (!isMasterEnabled || !isSiteAllowed) return;
    ensureVideoBundleIfNeeded();
  }

  function attachLightweightBootstrapTriggers() {
    if (!listenersAttached) {
      listenersAttached = true;
      document.addEventListener('mouseup', onBootstrapMouseUp, { passive: true });
      document.addEventListener('touchend', onBootstrapMouseUp, { passive: true });
      document.addEventListener('dblclick', onBootstrapDblClick, { passive: true });
      window.addEventListener('yt-navigate-finish', onBootstrapSpaNavigate, { passive: true });
      window.addEventListener('yt-page-data-updated', onBootstrapSpaNavigate, { passive: true });
      window.addEventListener('popstate', onBootstrapSpaNavigate, { passive: true });
      try {
        window.navigation?.addEventListener?.('navigatesuccess', onBootstrapSpaNavigate);
      } catch {}
    }
    if (!videoBootstrapListenersAttached && !loadedBundles.has('video_subtitles')) {
      videoBootstrapListenersAttached = true;
      document.addEventListener('loadedmetadata', onBootstrapVideoReady, { capture: true, passive: true });
      document.addEventListener('play', onBootstrapVideoReady, { capture: true, passive: true });
      document.addEventListener('playing', onBootstrapVideoReady, { capture: true, passive: true });
      document.addEventListener('mouseover', onBootstrapVideoReady, { capture: true, passive: true });
    }
    if (spaCheckTimer === null && !loadedBundles.has('video_subtitles')) {
      spaCheckTimer = setInterval(() => {
        if (!isRuntimeAlive() || !isMasterEnabled || !isSiteAllowed || loadedBundles.has('video_subtitles')) {
          if (loadedBundles.has('video_subtitles') || !isRuntimeAlive()) {
            clearInterval(spaCheckTimer);
            spaCheckTimer = null;
          }
          return;
        }
        if (document.hidden) return;
        if (location.href !== lastBootstrapHref) {
          lastBootstrapHref = location.href;
          ensureVideoBundleIfNeeded();
        } else if (hasValidVideoElement()) {
          ensureVideoBundleIfNeeded();
        }
      }, 1500);
    }
  }

  function detachLightweightBootstrapTriggers() {
    if (listenersAttached) {
      listenersAttached = false;
      document.removeEventListener('mouseup', onBootstrapMouseUp);
      document.removeEventListener('dblclick', onBootstrapDblClick);
      window.removeEventListener('yt-navigate-finish', onBootstrapSpaNavigate);
      window.removeEventListener('yt-page-data-updated', onBootstrapSpaNavigate);
      window.removeEventListener('popstate', onBootstrapSpaNavigate);
      try {
        window.navigation?.removeEventListener?.('navigatesuccess', onBootstrapSpaNavigate);
      } catch {}
    }
    detachVideoBootstrapListeners();
    if (spaCheckTimer !== null) {
      clearInterval(spaCheckTimer);
      spaCheckTimer = null;
    }
  }

  async function evaluateAndBoot() {
    if (!isRuntimeAlive()) return;
    try {
      const cfg = await chrome.storage.local.get([
        'extensionEnabled',
        'siteAllowlist',
        'siteBlocklist',
        'excludedDomains',
        'highlightSavedWords',
        'vocabList'
      ]);
      isMasterEnabled = cfg.extensionEnabled !== false;
      const mergedBlocks = [
        ...(Array.isArray(cfg.siteBlocklist) ? cfg.siteBlocklist : []),
        ...(Array.isArray(cfg.excludedDomains) ? cfg.excludedDomains : [])
      ];
      isSiteAllowed = checkLocalUrlAllowed(cfg.siteAllowlist || [], mergedBlocks);
      if (!isMasterEnabled || !isSiteAllowed) {
        detachLightweightBootstrapTriggers();
        return;
      }
      attachLightweightBootstrapTriggers();
      if (MEDIA_HOST_RE.test(location.hostname)) {
        await requestLazyBundle('translate_core');
        await requestLazyBundle('video_subtitles');
        return;
      }
      if (hasValidVideoElement() || location.hostname.includes('drive.google.com') || location.protocol === 'file:') {
        await requestLazyBundle('translate_core');
        return;
      }
      const idleFn = window.requestIdleCallback || ((cb) => setTimeout(cb, 700));
      idleFn(() => {
        if (isMasterEnabled && isSiteAllowed) requestLazyBundle('translate_core');
      });
    } catch {}
  }

  if (isRuntimeAlive()) {
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      const t = msg?.type || '';
      if (window.__TELE_TRANSLATE_CORE_READY__ === true) {
        loadedBundles.add('translate_core');
        if (!['GET_MEDIA_SUB_META', 'OPEN_AI_VIDEO_DIGEST'].includes(t)) {
          return false;
        }
      }
      if (window.__TELE_MEDIA_V2__ === true) {
        loadedBundles.add('video_subtitles');
      }
      if (!isMasterEnabled && t !== 'GET_PAGE_STATUS') return false;
      if (t === 'GET_PAGE_STATUS' && !loadedBundles.has('translate_core')) {
        const pageType = /youtube\.com\/(?:watch|shorts)/i.test(location.href)
          ? 'youtube'
          : (/netflix\.com\/watch/i.test(location.href) ? 'netflix' : 'web');
        sendResponse({ ok: true, pageType, pageTranslated: false, mode: 'bilingual', bootstrappedOnly: true });
        return false;
      }
      if (
        !loadedBundles.has('translate_core') &&
        ['TOGGLE_FULL_PAGE_TRANSLATE', 'HALOW_SHORTCUT_QUICK_TRANSLATE', 'HALOW_SHORTCUT_SAVE_HOVERED', 'GET_ACTIVE_SELECTION_AND_URL', 'HALOW_TOAST'].includes(t)
      ) {
        requestLazyBundle('translate_core').then((ok) => {
          if (!ok) {
            sendResponse({ ok: false, error: 'Không thể nạp mô-đun dịch trên trang này.' });
            return;
          }
          if (t === 'TOGGLE_FULL_PAGE_TRANSLATE' && typeof window.__teleToggleFullPageTranslate === 'function') {
            window.__teleToggleFullPageTranslate(msg.targetLang, msg.mode, { action: msg.action }).then(sendResponse);
          } else if (t === 'GET_ACTIVE_SELECTION_AND_URL') {
            sendResponse({
              ok: true,
              selection: window.getSelection()?.toString()?.trim() || '',
              url: location.href,
              hostname: location.hostname,
              title: document.title
            });
          } else {
            sendResponse({ ok: true });
          }
        });
        return true;
      }
      if (
        !loadedBundles.has('video_subtitles') &&
        ['GET_MEDIA_SUB_META', 'OPEN_AI_VIDEO_DIGEST'].includes(t)
      ) {
        requestLazyBundle('translate_core')
          .then(() => requestLazyBundle('video_subtitles'))
          .then((ok) => {
            if (!ok) {
              sendResponse({ ok: false, isVideoPage: false, error: 'Không thể nạp mô-đun phụ đề video.' });
              return;
            }
            if (t === 'GET_MEDIA_SUB_META' && typeof window.__teleGetMediaSubMeta === 'function') {
              sendResponse(window.__teleGetMediaSubMeta());
            } else {
              sendResponse({ ok: true });
            }
          });
        return true;
      }
      return false;
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      if (changes.extensionEnabled || changes.siteAllowlist || changes.siteBlocklist || changes.excludedDomains) {
        evaluateAndBoot();
      }
    });

    evaluateAndBoot();
  }
})();
