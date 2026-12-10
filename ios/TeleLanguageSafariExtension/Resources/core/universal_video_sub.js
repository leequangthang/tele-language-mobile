/*! Tele Language v5.7.5 (v1.2 Stability & Release Edition) Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__UNIVERSAL_VIDEO_SUB_LOADED__) return;
  root.TeleCore.__UNIVERSAL_VIDEO_SUB_LOADED__ = true;

  const PREFS_KEY = 'teleUnivVideoSubPrefsV1';
  const SOURCE_LANG_OPTIONS = [
    { id: 'auto', label: 'Tự nhận diện', speechLocale: 'en-US', gtx: 'auto' },
    { id: 'vi', label: 'Tiếng Việt (Tự quay)', speechLocale: 'vi-VN', gtx: 'vi' },
    { id: 'en', label: 'Tiếng Anh', speechLocale: 'en-US', gtx: 'en' },
    { id: 'zh', label: 'Tiếng Trung', speechLocale: 'zh-CN', gtx: 'zh-CN' },
    { id: 'ja', label: 'Tiếng Nhật', speechLocale: 'ja-JP', gtx: 'ja' },
    { id: 'ko', label: 'Tiếng Hàn', speechLocale: 'ko-KR', gtx: 'ko' },
    { id: 'de', label: 'Tiếng Đức', speechLocale: 'de-DE', gtx: 'de' },
    { id: 'fr', label: 'Tiếng Pháp', speechLocale: 'fr-FR', gtx: 'fr' },
    { id: 'es', label: 'Tiếng Tây Ban Nha', speechLocale: 'es-ES', gtx: 'es' },
    { id: 'ru', label: 'Tiếng Nga', speechLocale: 'ru-RU', gtx: 'ru' },
    { id: 'th', label: 'Tiếng Thái', speechLocale: 'th-TH', gtx: 'th' }
  ];

  const TARGET_LANG_OPTIONS = [
    { id: 'vi', label: '➔ Tiếng Việt', gtx: 'vi' },
    { id: 'en', label: '➔ Tiếng Anh', gtx: 'en' },
    { id: 'zh', label: '➔ Tiếng Trung', gtx: 'zh-CN' },
    { id: 'ja', label: '➔ Tiếng Nhật', gtx: 'ja' },
    { id: 'ko', label: '➔ Tiếng Hàn', gtx: 'ko' },
    { id: 'de', label: '➔ Tiếng Đức', gtx: 'de' },
    { id: 'none', label: 'Chỉ hiện gốc', gtx: 'none' }
  ];

  let isActive = false;
  let isPaused = false;
  let captureMode = 'idle'; // 'offscreen_tab' | 'local_video' | 'display_tab' | 'web_speech' | 'srt_file'
  let latestRenderedSeq = 0;
  let localChunkSeq = 0;

  let prefs = {
    sourceLang: 'auto',
    targetLang: 'vi',
    fontSize: 20,
    posLeft: null,
    posBottom: 64
  };

  let hostEl = null;
  let shadow = null;
  let boxEl = null;
  let statusDotEl = null;
  let statusTxtEl = null;
  let origLineEl = null;
  let transLineEl = null;
  let pauseBtnEl = null;
  let fileInputEl = null;
  let stateListeners = new Set();

  // Local audio capture / fallback resources
  let localMediaStream = null;
  let localAudioCtx = null;
  let localProcessorNode = null;
  let localSourceNode = null;
  let localMuteGain = null;
  let speechRecog = null;
  let speechRestartTimer = null;

  // SRT / VTT file state
  let srtCues = [];
  let srtTimer = null;
  let srtManualClockStart = 0;
  let srtManualOffsetSec = 0;
  const srtTranslateCache = new Map();
  let srtPrefetchInFlight = new Set();

  function sendBgMessage(payload) {
    return new Promise((resolve) => {
      if (typeof chrome === 'undefined' || !chrome.runtime?.id) {
        resolve({ ok: false, error: 'Extension context unavailable' });
        return;
      }
      try {
        chrome.runtime.sendMessage(payload, (res) => {
          if (chrome.runtime.lastError) {
            resolve({ ok: false, error: chrome.runtime.lastError.message || 'Runtime error' });
            return;
          }
          resolve(res || { ok: false });
        });
      } catch (err) {
        resolve({ ok: false, error: err?.message || 'Send failed' });
      }
    });
  }

  async function loadPrefs() {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        const res = await chrome.storage.local.get([PREFS_KEY]);
        if (res?.[PREFS_KEY] && typeof res[PREFS_KEY] === 'object') {
          prefs = { ...prefs, ...res[PREFS_KEY] };
        }
      }
    } catch {}
    prefs.fontSize = Math.max(14, Math.min(36, Number(prefs.fontSize) || 20));
  }

  function savePrefs() {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.set({ [PREFS_KEY]: prefs });
      }
    } catch {}
  }

  function emitStateChange() {
    for (const fn of stateListeners) {
      try { fn(isActive); } catch {}
    }
    try {
      window.dispatchEvent(new CustomEvent('tele:univ-sub-state', { detail: { active: isActive } }));
    } catch {}
  }

  function mk(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined) continue;
      if (k === 'className') node.className = v;
      else if (k === 'text') node.textContent = String(v);
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, String(v));
    }
    for (const c of children) {
      if (c === null || c === undefined) continue;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return node;
  }

  // Downsample Float32 PCM -> 16kHz 16-bit Mono WAV Base64
  function encodePcmToWav16kBase64(floatSamples, inputSampleRate) {
    const targetRate = 16000;
    const ratio = inputSampleRate / targetRate;
    const outLength = Math.max(1, Math.floor(floatSamples.length / ratio));
    const pcm16 = new Int16Array(outLength);
    for (let i = 0; i < outLength; i++) {
      const srcIdx = Math.min(floatSamples.length - 1, Math.floor(i * ratio));
      const s = Math.max(-1, Math.min(1, floatSamples[srcIdx] || 0));
      pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }

    const dataBytes = pcm16.byteLength;
    const buffer = new ArrayBuffer(44 + dataBytes);
    const view = new DataView(buffer);
    const writeAscii = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };
    writeAscii(0, 'RIFF');
    view.setUint32(4, 36 + dataBytes, true);
    writeAscii(8, 'WAVE');
    writeAscii(12, 'fmt ');
    view.setUint32(16, 16, true); // PCM chunk size
    view.setUint16(20, 1, true);  // AudioFormat = 1 (PCM)
    view.setUint16(22, 1, true);  // NumChannels = 1 (Mono)
    view.setUint32(24, targetRate, true);
    view.setUint32(28, targetRate * 2, true); // ByteRate
    view.setUint16(32, 2, true);  // BlockAlign
    view.setUint16(34, 16, true); // BitsPerSample
    writeAscii(36, 'data');
    view.setUint32(40, dataBytes, true);
    new Uint8Array(buffer, 44).set(new Uint8Array(pcm16.buffer));

    const bytes = new Uint8Array(buffer);
    let binary = '';
    const step = 0x8000;
    for (let i = 0; i < bytes.length; i += step) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
    }
    return btoa(binary);
  }

  function findBestPlayableVideoOnPage() {
    const vids = Array.from(document.querySelectorAll('video'));
    if (!vids.length) return null;
    const playing = vids.find((v) => !v.paused && !v.ended && v.readyState >= 2);
    if (playing) return playing;
    return vids.sort((a, b) => (b.clientWidth * b.clientHeight) - (a.clientWidth * a.clientHeight))[0] || null;
  }

  function setStatusIndicator(modeTone, text) {
    if (!statusDotEl || !statusTxtEl) return;
    statusDotEl.className = `uvs-dot ${modeTone}`;
    statusTxtEl.textContent = text;
  }

  function tokenizeSubtitleWords(lineText, langHint = 'en') {
    const clean = String(lineText || '').trim();
    if (!clean) return [];
    const isCjk = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/.test(clean) || ['zh', 'ja'].includes(langHint);
    if (isCjk && typeof Intl !== 'undefined' && Intl.Segmenter) {
      try {
        const seg = new Intl.Segmenter(langHint === 'ja' ? 'ja' : 'zh', { granularity: 'word' });
        return Array.from(seg.segment(clean)).map((s) => ({ text: s.segment, isWord: Boolean(s.isWordLike) }));
      } catch {}
    }
    const parts = clean.split(/(\s+)/);
    return parts.filter(Boolean).map((p) => ({
      text: p,
      isWord: !/^\s+$/.test(p) && p.replace(/[.,!?;:"'()[\]{}…—–-]/g, '').length > 0
    }));
  }

  function renderBilingualCue({ original = '', translated = '', detectedLang = '' }) {
    if (!origLineEl || !transLineEl) return;
    const cleanOrig = String(original || '').trim();
    const cleanTrans = String(translated || '').trim();
    if (!cleanOrig && !cleanTrans) return;

    const effSrcLang = (detectedLang || prefs.sourceLang || 'en').split('-')[0].toLowerCase();
    const effTgtLang = (prefs.targetLang || 'vi').split('-')[0].toLowerCase();

    // If video is already in target language (e.g. self-recorded Vietnamese video with target = vi), show 1 crisp single line
    const sameLang = effTgtLang === 'none' || (effSrcLang === effTgtLang) || (cleanOrig && cleanTrans && cleanOrig.toLowerCase() === cleanTrans.toLowerCase());

    origLineEl.replaceChildren();
    const primaryLine = sameLang ? (cleanTrans || cleanOrig) : cleanOrig;
    const tokens = tokenizeSubtitleWords(primaryLine, effSrcLang);

    tokens.forEach((tok) => {
      if (!tok.isWord) {
        origLineEl.appendChild(document.createTextNode(tok.text));
        return;
      }
      const cleanWord = tok.text.replace(/^[.,!?;:"'()[\]{}“”‘’]+|[.,!?;:"'()[\]{}“”‘’]+$/g, '');
      const span = mk('span', {
        className: 'uvs-word',
        text: tok.text,
        title: 'Bấm để tra nhanh từ này',
        onClick: (ev) => {
          ev.stopPropagation();
          const vid = findBestPlayableVideoOnPage();
          if (vid && !vid.paused) {
            try { vid.pause(); } catch {}
          }
          const rect = span.getBoundingClientRect();
          if (typeof window.__teleOpenQuickLookup === 'function' && cleanWord) {
            window.__teleOpenQuickLookup({
              text: cleanWord,
              sourceLang: effSrcLang === 'auto' ? '' : effSrcLang,
              context: primaryLine,
              x: rect.left + rect.width / 2,
              y: Math.max(40, rect.top - 10),
              preferAbove: true
            });
          }
        }
      });
      origLineEl.appendChild(span);
    });

    if (sameLang || !cleanTrans) {
      transLineEl.textContent = '';
      transLineEl.classList.add('hidden');
      origLineEl.classList.add('single-primary');
    } else {
      origLineEl.classList.remove('single-primary');
      transLineEl.classList.remove('hidden');
      transLineEl.textContent = cleanTrans;
    }
    scheduleVideoAnchorSync();
  }

  let anchorRafId = 0;
  let resetPosBtnEl = null;
  let boundAnchorSync = null;

  function applyTypographyAndPosition() {
    if (!boxEl || !origLineEl || !transLineEl) return;
    const basePx = Math.max(14, Math.min(36, Number(prefs.fontSize) || 20));
    origLineEl.style.fontSize = `${Math.round(basePx * 0.92)}px`;
    transLineEl.style.fontSize = `${basePx}px`;

    const vw = Math.max(320, window.innerWidth || 1280);
    const vh = Math.max(240, window.innerHeight || 720);
    const hasCustomDragPos = typeof prefs.posLeft === 'number' && typeof prefs.posTop === 'number';

    if (resetPosBtnEl) {
      resetPosBtnEl.classList.toggle('hidden', !hasCustomDragPos);
    }

    if (hasCustomDragPos) {
      const clampedLeft = Math.max(10, Math.min(vw - 260, prefs.posLeft));
      const clampedTop = Math.max(10, Math.min(vh - 80, prefs.posTop));
      boxEl.style.left = `${clampedLeft}px`;
      boxEl.style.top = `${clampedTop}px`;
      boxEl.style.bottom = 'auto';
      boxEl.style.transform = 'none';
      boxEl.style.maxWidth = 'min(92vw, 820px)';
      boxEl.dataset.anchorMode = 'custom_drag';
      return;
    }

    if (document.fullscreenElement) {
      boxEl.style.left = '50%';
      boxEl.style.top = 'auto';
      boxEl.style.bottom = `${prefs.posBottom || 64}px`;
      boxEl.style.transform = 'translateX(-50%)';
      boxEl.style.maxWidth = 'min(92vw, 860px)';
      boxEl.dataset.anchorMode = 'fullscreen';
      return;
    }

    const vid = findBestPlayableVideoOnPage();
    const vRect = vid && typeof vid.getBoundingClientRect === 'function' ? vid.getBoundingClientRect() : null;
    if (vRect && vRect.width >= 160 && vRect.height >= 90 && vRect.bottom > 40 && vRect.top < vh - 40) {
      const maxBoxW = Math.min(820, Math.max(240, Math.min(vw - 24, Math.round(vRect.width - 24))));
      boxEl.style.maxWidth = `${maxBoxW}px`;
      const measuredRect = boxEl.getBoundingClientRect();
      const boxH = Math.max(64, Math.round(measuredRect.height || boxEl.offsetHeight || 92));
      const actualW = Math.min(maxBoxW, Math.max(220, Math.round(measuredRect.width || maxBoxW)));
      const halfW = Math.round(actualW / 2);
      const rawCenterX = Math.round(vRect.left + vRect.width / 2);
      const clampedCenterX = Math.max(halfW + 12, Math.min(vw - halfW - 12, rawCenterX));
      const marginFromVideoBottom = vRect.height >= 260 ? 24 : 18;
      const rawTop = Math.round(vRect.bottom - boxH - marginFromVideoBottom);
      const clampedTop = Math.max(12, Math.min(vh - boxH - 12, rawTop));

      boxEl.style.left = `${clampedCenterX}px`;
      boxEl.style.top = `${clampedTop}px`;
      boxEl.style.bottom = 'auto';
      boxEl.style.transform = 'translateX(-50%)';
      boxEl.dataset.anchorMode = 'video_frame';
    } else {
      boxEl.style.left = '50%';
      boxEl.style.top = 'auto';
      boxEl.style.bottom = `${prefs.posBottom || 64}px`;
      boxEl.style.transform = 'translateX(-50%)';
      boxEl.style.maxWidth = 'min(92vw, 820px)';
      boxEl.dataset.anchorMode = 'viewport_fallback';
    }
  }

  function scheduleVideoAnchorSync() {
    if (!isActive || !boxEl) return;
    if (anchorRafId) return;
    anchorRafId = window.requestAnimationFrame(() => {
      anchorRafId = 0;
      syncFullscreenMountParent();
      applyTypographyAndPosition();
    });
  }

  function syncFullscreenMountParent() {
    if (!hostEl) return;
    const targetParent = document.fullscreenElement || document.documentElement;
    if (hostEl.parentNode !== targetParent) {
      try {
        targetParent.appendChild(hostEl);
      } catch {}
    }
  }

  // Parse .SRT and .VTT subtitle files for downloaded movies without embedded subs
  function parseSrtOrVtt(rawContent) {
    const text = String(rawContent || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const blocks = text.split(/\n{2,}/);
    const cues = [];
    const timeRe = /(\d{1,2}:)?(\d{2}):(\d{2})[.,](\d{3})\s*-->\s*(\d{1,2}:)?(\d{2}):(\d{2})[.,](\d{3})/;
    const toSec = (h, m, s, ms) => (Number(h ? h.replace(':', '') : 0) * 3600) + (Number(m) * 60) + Number(s) + (Number(ms) / 1000);

    for (const blk of blocks) {
      const lines = blk.split('\n').map((l) => l.trim()).filter(Boolean);
      if (!lines.length || lines[0] === 'WEBVTT') continue;
      let timeIdx = lines.findIndex((l) => timeRe.test(l));
      if (timeIdx === -1) continue;
      const m = lines[timeIdx].match(timeRe);
      if (!m) continue;
      const start = toSec(m[1], m[2], m[3], m[4]);
      const end = toSec(m[5], m[6], m[7], m[8]);
      const body = lines.slice(timeIdx + 1).join(' ').replace(/<[^>]+>/g, '').trim();
      if (body) cues.push({ start, end, text: body });
    }
    return cues;
  }

  async function prefetchSrtBatchAround(centerIdx) {
    if (prefs.targetLang === 'none') return;
    const tgtOpt = TARGET_LANG_OPTIONS.find((x) => x.id === prefs.targetLang) || TARGET_LANG_OPTIONS[0];
    const srcOpt = SOURCE_LANG_OPTIONS.find((x) => x.id === prefs.sourceLang) || SOURCE_LANG_OPTIONS[0];
    const batch = [];
    for (let i = centerIdx; i < Math.min(srtCues.length, centerIdx + 12); i++) {
      const cueTxt = srtCues[i]?.text;
      if (!cueTxt) continue;
      const key = `${srcOpt.gtx}::${tgtOpt.gtx}::${cueTxt}`;
      if (!srtTranslateCache.has(key) && !srtPrefetchInFlight.has(key)) {
        srtPrefetchInFlight.add(key);
        batch.push({ key, text: cueTxt });
      }
    }
    if (!batch.length) return;
    const res = await sendBgMessage({
      type: 'TRANSLATE_BATCH',
      texts: batch.map((b) => b.text),
      sourceLang: srcOpt.gtx,
      targetLang: tgtOpt.gtx
    });
    batch.forEach((b, idx) => {
      srtPrefetchInFlight.delete(b.key);
      const tr = String(res?.translations?.[idx] || '').trim();
      if (tr) srtTranslateCache.set(b.key, tr);
    });
  }

  function startSrtSyncLoop(fileName) {
    stopCaptureStreamsOnly();
    captureMode = 'srt_file';
    srtManualClockStart = performance.now();
    srtManualOffsetSec = 0;
    setStatusIndicator('ok', `📂 ${fileName} (${srtCues.length} câu)`);
    let lastCueIdx = -1;

    if (srtTimer) clearInterval(srtTimer);
    srtTimer = setInterval(() => {
      if (!isActive || isPaused || captureMode !== 'srt_file') return;
      const vid = findBestPlayableVideoOnPage();
      const curSec = vid ? vid.currentTime : ((performance.now() - srtManualClockStart) / 1000) + srtManualOffsetSec;
      const idx = srtCues.findIndex((c) => curSec >= c.start && curSec <= c.end + 0.25);
      if (idx === -1) return;
      const cue = srtCues[idx];
      const tgtOpt = TARGET_LANG_OPTIONS.find((x) => x.id === prefs.targetLang) || TARGET_LANG_OPTIONS[0];
      const srcOpt = SOURCE_LANG_OPTIONS.find((x) => x.id === prefs.sourceLang) || SOURCE_LANG_OPTIONS[0];
      const key = `${srcOpt.gtx}::${tgtOpt.gtx}::${cue.text}`;
      const cachedTr = srtTranslateCache.get(key) || '';

      if (idx !== lastCueIdx || (cachedTr && transLineEl?.textContent !== cachedTr)) {
        lastCueIdx = idx;
        renderBilingualCue({ original: cue.text, translated: cachedTr, detectedLang: prefs.sourceLang });
        prefetchSrtBatchAround(idx);
      }
    }, 180);
  }

  function startWebSpeechFallback() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setStatusIndicator('err', 'Trình duyệt không hỗ trợ Web Speech. Hãy nhập Gemini/OpenAI Key hoặc nạp .SRT.');
      return;
    }
    stopCaptureStreamsOnly();
    captureMode = 'web_speech';
    const srcOpt = SOURCE_LANG_OPTIONS.find((x) => x.id === prefs.sourceLang) || SOURCE_LANG_OPTIONS[2];
    const locale = prefs.sourceLang === 'auto' ? 'en-US' : (srcOpt.speechLocale || 'en-US');

    const recog = new SpeechRec();
    speechRecog = recog;
    recog.lang = locale;
    recog.continuous = true;
    recog.interimResults = true;

    setStatusIndicator('ok', `🎙 Đang nghe (${srcOpt.label})`);

    recog.onresult = async (ev) => {
      if (!isActive || isPaused || captureMode !== 'web_speech') return;
      let interim = '';
      let finalStr = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const txt = ev.results[i][0]?.transcript || '';
        if (ev.results[i].isFinal) finalStr += txt + ' ';
        else interim += txt;
      }
      const liveOrig = (finalStr || interim).trim();
      if (!liveOrig) return;

      if (!finalStr.trim()) {
        renderBilingualCue({ original: liveOrig, translated: transLineEl?.textContent || '...', detectedLang: locale });
        return;
      }

      const seq = ++localChunkSeq;
      const tgtOpt = TARGET_LANG_OPTIONS.find((x) => x.id === prefs.targetLang) || TARGET_LANG_OPTIONS[0];
      if (tgtOpt.gtx === 'none' || locale.startsWith(tgtOpt.id)) {
        if (seq >= latestRenderedSeq) {
          latestRenderedSeq = seq;
          renderBilingualCue({ original: finalStr.trim(), translated: '', detectedLang: locale });
        }
        return;
      }
      const trRes = await sendBgMessage({
        type: 'TRANSLATE_BATCH',
        texts: [finalStr.trim()],
        sourceLang: srcOpt.gtx,
        targetLang: tgtOpt.gtx
      });
      if (seq >= latestRenderedSeq && isActive) {
        latestRenderedSeq = seq;
        renderBilingualCue({
          original: finalStr.trim(),
          translated: trRes?.translations?.[0] || '',
          detectedLang: locale
        });
      }
    };

    recog.onerror = () => {};
    recog.onend = () => {
      if (isActive && !isPaused && captureMode === 'web_speech' && speechRecog === recog) {
        clearTimeout(speechRestartTimer);
        speechRestartTimer = setTimeout(() => {
          try { recog.start(); } catch {}
        }, 250);
      }
    };
    try { recog.start(); } catch {}
  }

  function attachInPageVadPipeline(stream, passthroughToDestination = false) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    localAudioCtx = ctx;
    const source = ctx.createMediaStreamSource(stream);
    localSourceNode = source;
    const processor = ctx.createScriptProcessor(4096, 1, 1);
    localProcessorNode = processor;

    if (passthroughToDestination) {
      source.connect(ctx.destination);
    }

    // Keep ScriptProcessor alive with zero-volume sink so speaker audio doesn't double-echo
    const zeroGain = ctx.createGain();
    zeroGain.gain.value = 0;
    localMuteGain = zeroGain;
    source.connect(processor);
    processor.connect(zeroGain);
    zeroGain.connect(ctx.destination);

    const sampleRate = ctx.sampleRate || 48000;
    const SPEECH_RMS = 0.008;
    const MIN_SPEECH_SEC = 1.65;
    const MAX_SPEECH_SEC = 3.6;
    const PAUSE_SILENCE_SEC = 0.28;

    let preRoll = new Float32Array(0);
    let activeChunks = [];
    let activeSamples = 0;
    let voicedSamples = 0;
    let trailingSilentSamples = 0;
    let speaking = false;

    function flushChunk() {
      if (!activeChunks.length || voicedSamples < sampleRate * 0.32) {
        activeChunks = [];
        activeSamples = 0;
        voicedSamples = 0;
        trailingSilentSamples = 0;
        speaking = false;
        return;
      }
      const merged = new Float32Array(activeSamples);
      let offset = 0;
      for (const arr of activeChunks) {
        merged.set(arr, offset);
        offset += arr.length;
      }
      activeChunks = [];
      activeSamples = 0;
      voicedSamples = 0;
      trailingSilentSamples = 0;
      speaking = false;

      const wavBase64 = encodePcmToWav16kBase64(merged, sampleRate);
      const seq = ++localChunkSeq;
      setStatusIndicator('busy', '⚡ AI đang dịch lời thoại...');

      sendBgMessage({
        type: 'UNIV_VIDEO_SUB_PROCESS_CHUNK',
        wavBase64,
        seq,
        sourceLang: prefs.sourceLang,
        targetLang: prefs.targetLang
      }).then((res) => {
        if (!isActive || isPaused) return;
        if (!res?.ok) {
          if (res?.missingAiKey) {
            setStatusIndicator('warn', 'Chưa có AI Key — Đã chuyển sang chế độ Nghe miễn phí (hoặc nạp .SRT)');
            startWebSpeechFallback();
            return;
          }
          setStatusIndicator('warn', res?.error || 'Đang chờ lời thoại...');
          return;
        }
        setStatusIndicator('ok', '🟢 Đang dịch trực tiếp Video');
        if (res.hasSpeech && seq >= latestRenderedSeq) {
          latestRenderedSeq = seq;
          renderBilingualCue({
            original: res.original || '',
            translated: res.translated || '',
            detectedLang: res.detectedLang || prefs.sourceLang
          });
        }
      });
    }

    processor.onaudioprocess = (ev) => {
      if (!isActive || isPaused) return;
      const input = ev.inputBuffer.getChannelData(0);
      const copy = new Float32Array(input.length);
      copy.set(input);

      let sumSq = 0;
      for (let i = 0; i < copy.length; i++) sumSq += copy[i] * copy[i];
      const rms = Math.sqrt(sumSq / Math.max(1, copy.length));

      if (!speaking) {
        if (rms >= SPEECH_RMS) {
          speaking = true;
          if (preRoll.length > 0) {
            activeChunks.push(preRoll);
            activeSamples += preRoll.length;
          }
          activeChunks.push(copy);
          activeSamples += copy.length;
          voicedSamples += copy.length;
          trailingSilentSamples = 0;
        } else {
          preRoll = copy;
        }
        return;
      }

      activeChunks.push(copy);
      activeSamples += copy.length;
      if (rms >= SPEECH_RMS) {
        voicedSamples += copy.length;
        trailingSilentSamples = 0;
      } else {
        trailingSilentSamples += copy.length;
      }

      const totalSec = activeSamples / sampleRate;
      const silentSec = trailingSilentSamples / sampleRate;
      if ((totalSec >= MIN_SPEECH_SEC && silentSec >= PAUSE_SILENCE_SEC) || totalSec >= MAX_SPEECH_SEC) {
        flushChunk();
      }
    };
  }

  async function tryLocalVideoOrDisplayCapture() {
    // 1. Try direct same-origin <video>.captureStream() first (0 prompts, works on file:///* & HTML5 video!)
    const vid = findBestPlayableVideoOnPage();
    if (vid && (typeof vid.captureStream === 'function' || typeof vid.mozCaptureStream === 'function')) {
      try {
        const vStream = vid.captureStream ? vid.captureStream() : vid.mozCaptureStream();
        const audioTracks = vStream?.getAudioTracks?.() || [];
        if (audioTracks.length > 0) {
          localMediaStream = new MediaStream(audioTracks);
          captureMode = 'local_video';
          attachInPageVadPipeline(localMediaStream, false);
          setStatusIndicator('ok', '🟢 Đang bắt âm trực tiếp từ Video');
          return true;
        }
      } catch {
        // Cross-origin CORS tainted video -> proceed to Tab Audio Share
      }
    }

    // 2. Cross-origin iframe video (e.g., Google Drive player) or CORS-protected stream -> Current-Tab Display Audio Share
    if (navigator.mediaDevices?.getDisplayMedia) {
      try {
        setStatusIndicator('busy', 'Chọn "Chia sẻ âm thanh Tab này" để dịch video nhúng...');
        const dStream = await navigator.mediaDevices.getDisplayMedia({
          video: { width: 2, height: 2, frameRate: 1 },
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false,
            suppressLocalAudioPlayback: false
          },
          preferCurrentTab: true,
          selfBrowserSurface: 'include',
          systemAudio: 'include'
        });
        const aTracks = dStream.getAudioTracks();
        if (!aTracks.length) {
          dStream.getTracks().forEach((t) => { try { t.stop(); } catch {} });
          setStatusIndicator('warn', 'Chưa bật nút "Cũng chia sẻ âm thanh tab". Hãy bấm thử lại hoặc nạp .SRT.');
          return false;
        }
        localMediaStream = dStream;
        aTracks[0].addEventListener('ended', () => {
          if (isActive && captureMode === 'display_tab') stop();
        });
        captureMode = 'display_tab';
        attachInPageVadPipeline(localMediaStream, false);
        setStatusIndicator('ok', '🟢 Đang dịch trực tiếp Âm thanh Tab');
        return true;
      } catch {
        setStatusIndicator('warn', 'Đã hủy chia sẻ âm thanh tab • Bạn có thể bấm 📂 .SRT hoặc 🎙 Web Speech');
        return false;
      }
    }
    return false;
  }

  function stopCaptureStreamsOnly() {
    if (srtTimer) {
      clearInterval(srtTimer);
      srtTimer = null;
    }
    clearTimeout(speechRestartTimer);
    if (speechRecog) {
      const r = speechRecog;
      speechRecog = null;
      try { r.onend = null; r.stop(); } catch {}
    }
    if (localProcessorNode) {
      try { localProcessorNode.onaudioprocess = null; localProcessorNode.disconnect(); } catch {}
      localProcessorNode = null;
    }
    if (localSourceNode) {
      try { localSourceNode.disconnect(); } catch {}
      localSourceNode = null;
    }
    if (localMuteGain) {
      try { localMuteGain.disconnect(); } catch {}
      localMuteGain = null;
    }
    if (localAudioCtx) {
      try { localAudioCtx.close(); } catch {}
      localAudioCtx = null;
    }
    if (localMediaStream) {
      try {
        localMediaStream.getTracks().forEach((t) => { try { t.stop(); } catch {} });
      } catch {}
      localMediaStream = null;
    }
    sendBgMessage({ type: 'UNIV_VIDEO_SUB_STOP' });
    captureMode = 'idle';
  }

  function mountOverlayDom() {
    if (hostEl && hostEl.isConnected) return;
    hostEl = document.createElement('div');
    hostEl.id = 'tele-univ-video-sub-host';
    Object.assign(hostEl.style, {
      position: 'fixed',
      inset: '0',
      width: '0',
      height: '0',
      zIndex: '2147483646',
      pointerEvents: 'none'
    });
    shadow = hostEl.attachShadow({ mode: 'open' });

    const styleEl = document.createElement('style');
    styleEl.textContent = `
      :host { all: initial; }
      .uvs-box {
        position: fixed;
        left: 50%;
        bottom: 64px;
        transform: translateX(-50%);
        min-width: 320px;
        max-width: min(840px, calc(100vw - 28px));
        width: max-content;
        background: rgba(11, 15, 29, 0.84);
        backdrop-filter: blur(14px) saturate(145%);
        -webkit-backdrop-filter: blur(14px) saturate(145%);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 16px;
        padding: 8px 16px 12px;
        box-shadow: 0 18px 44px rgba(0, 0, 0, 0.52);
        pointer-events: auto;
        font-family: "Public Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        color: #F8FAFC;
        z-index: 2147483646;
        user-select: none;
        transition: border-color 180ms ease, background 180ms ease;
      }
      .uvs-box:hover {
        border-color: rgba(99, 116, 255, 0.55);
        background: rgba(11, 15, 29, 0.91);
      }
      .uvs-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        padding-bottom: 6px;
        margin-bottom: 6px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        opacity: 0.35;
        transition: opacity 180ms ease;
      }
      .uvs-box:hover .uvs-toolbar,
      .uvs-box.is-fresh .uvs-toolbar {
        opacity: 1;
      }
      .uvs-drag-handle {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: grab;
        font-size: 11px;
        font-weight: 700;
        color: #CBD5E1;
        padding: 2px 6px;
        border-radius: 6px;
      }
      .uvs-drag-handle:active { cursor: grabbing; }
      .uvs-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #94A3B8;
        flex-shrink: 0;
      }
      .uvs-dot.ok { background: #10B981; box-shadow: 0 0 8px #10B981; }
      .uvs-dot.busy { background: #38BDF8; box-shadow: 0 0 8px #38BDF8; }
      .uvs-dot.warn { background: #F59E0B; }
      .uvs-dot.err { background: #EF4444; }
      .uvs-controls {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex-wrap: wrap;
      }
      .uvs-sel, .uvs-btn {
        height: 23px;
        padding: 0 7px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(30, 41, 59, 0.85);
        color: #F1F5F9;
        font-size: 10.8px;
        font-weight: 700;
        cursor: pointer;
        outline: none;
      }
      .uvs-sel:hover, .uvs-btn:hover {
        border-color: #6374FF;
        background: rgba(51, 65, 85, 0.95);
      }
      .uvs-btn.close:hover {
        background: #EF4444;
        border-color: #EF4444;
        color: #FFFFFF;
      }
      .uvs-stage {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 4px;
        padding: 2px 4px 0;
      }
      .uvs-line-orig {
        color: #F8FAFC;
        font-weight: 600;
        line-height: 1.42;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
        max-width: 780px;
        word-break: break-word;
      }
      .uvs-line-orig.single-primary {
        color: #FDE047;
        font-weight: 750;
      }
      .uvs-word {
        cursor: pointer;
        border-radius: 4px;
        padding: 0 1.5px;
        transition: background 120ms ease, color 120ms ease;
      }
      .uvs-word:hover {
        background: rgba(99, 116, 255, 0.36);
        color: #FFFFFF;
      }
      .uvs-line-trans {
        color: #FDE047;
        font-weight: 750;
        line-height: 1.44;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.92);
        max-width: 780px;
        word-break: break-word;
      }
      .hidden { display: none !important; }
    `;

    statusDotEl = mk('span', { className: 'uvs-dot busy' });
    statusTxtEl = mk('span', { text: 'Đang khởi động phụ đề AI...' });
    const dragHandle = mk('div', { className: 'uvs-drag-handle', title: 'Kéo giữ để di chuyển hộp phụ đề' }, [
      mk('span', { text: '⠿' }),
      statusDotEl,
      statusTxtEl
    ]);

    const srcSelect = mk('select', { className: 'uvs-sel', title: 'Ngôn ngữ nói trong Video' },
      SOURCE_LANG_OPTIONS.map((o) => mk('option', { value: o.id, text: o.label }))
    );
    srcSelect.value = prefs.sourceLang || 'auto';
    srcSelect.addEventListener('change', () => {
      prefs.sourceLang = srcSelect.value;
      savePrefs();
      sendBgMessage({ type: 'UNIV_VIDEO_SUB_UPDATE_LANG', sourceLang: prefs.sourceLang, targetLang: prefs.targetLang });
      if (captureMode === 'web_speech') startWebSpeechFallback();
    });

    const tgtSelect = mk('select', { className: 'uvs-sel', title: 'Ngôn ngữ phụ đề dịch song song' },
      TARGET_LANG_OPTIONS.map((o) => mk('option', { value: o.id, text: o.label }))
    );
    tgtSelect.value = prefs.targetLang || 'vi';
    tgtSelect.addEventListener('change', () => {
      prefs.targetLang = tgtSelect.value;
      savePrefs();
      sendBgMessage({ type: 'UNIV_VIDEO_SUB_UPDATE_LANG', sourceLang: prefs.sourceLang, targetLang: prefs.targetLang });
    });

    const fontDownBtn = mk('button', {
      type: 'button',
      className: 'uvs-btn',
      title: 'Giảm cỡ chữ phụ đề',
      text: 'A-',
      onClick: () => {
        prefs.fontSize = Math.max(14, (Number(prefs.fontSize) || 20) - 2);
        applyTypographyAndPosition();
        savePrefs();
      }
    });

    const fontUpBtn = mk('button', {
      type: 'button',
      className: 'uvs-btn',
      title: 'Tăng cỡ chữ phụ đề',
      text: 'A+',
      onClick: () => {
        prefs.fontSize = Math.min(36, (Number(prefs.fontSize) || 20) + 2);
        applyTypographyAndPosition();
        savePrefs();
      }
    });

    fileInputEl = mk('input', {
      type: 'file',
      accept: '.srt,.vtt',
      className: 'hidden'
    });
    fileInputEl.addEventListener('change', async () => {
      const f = fileInputEl.files?.[0];
      if (!f) return;
      const content = await f.text();
      const parsed = parseSrtOrVtt(content);
      if (!parsed.length) {
        setStatusIndicator('err', 'File .SRT/.VTT không hợp lệ hoặc trống');
        return;
      }
      srtCues = parsed;
      prefetchSrtBatchAround(0);
      startSrtSyncLoop(f.name);
    });

    const loadSrtBtn = mk('button', {
      type: 'button',
      className: 'uvs-btn',
      title: 'Nạp file .SRT / .VTT rời cho phim tải sẵn (tự động dịch song ngữ miễn phí)',
      text: '📂 .SRT',
      onClick: () => fileInputEl.click()
    });

    const webSpeechBtn = mk('button', {
      type: 'button',
      className: 'uvs-btn',
      title: 'Chế độ nhận diện giọng nói trình duyệt miễn phí (không cần API Key)',
      text: '🎙 Free',
      onClick: () => {
        if (captureMode === 'web_speech') {
          startAudioPipeline();
        } else {
          startWebSpeechFallback();
        }
      }
    });

    pauseBtnEl = mk('button', {
      type: 'button',
      className: 'uvs-btn',
      title: 'Tạm dừng / Tiếp tục dịch phụ đề',
      text: '⏸',
      onClick: () => {
        isPaused = !isPaused;
        pauseBtnEl.textContent = isPaused ? '▶' : '⏸';
        setStatusIndicator(isPaused ? 'warn' : 'ok', isPaused ? 'Đã tạm dừng phụ đề' : 'Đang dịch phụ đề');
      }
    });

    const closeBtn = mk('button', {
      type: 'button',
      className: 'uvs-btn close',
      title: 'Tắt phụ đề & ngắt thu âm thanh ngay lập tức',
      text: '✕',
      onClick: () => stop()
    });

    resetPosBtnEl = mk('button', {
      type: 'button',
      className: 'uvs-btn hidden',
      title: 'Đặt lại vị trí phụ đề tự động bám theo khung hình Video',
      text: '⌖',
      onClick: () => {
        prefs.posLeft = null;
        prefs.posTop = null;
        savePrefs();
        applyTypographyAndPosition();
      }
    });

    const toolbar = mk('div', { className: 'uvs-toolbar' }, [
      dragHandle,
      mk('div', { className: 'uvs-controls' }, [
        srcSelect,
        tgtSelect,
        fontDownBtn,
        fontUpBtn,
        resetPosBtnEl,
        loadSrtBtn,
        webSpeechBtn,
        pauseBtnEl,
        closeBtn,
        fileInputEl
      ])
    ]);

    origLineEl = mk('div', {
      className: 'uvs-line-orig',
      text: '🎬 Phụ đề AI Song Ngữ đã sẵn sàng — Hãy phát video...'
    });
    transLineEl = mk('div', {
      className: 'uvs-line-trans',
      text: 'Bấm vào từ bất kỳ trên dòng gốc để tra từ điển • Có thể kéo thả hộp phụ đề hoặc nạp file .SRT'
    });

    boxEl = mk('div', { className: 'uvs-box is-fresh' }, [
      toolbar,
      mk('div', { className: 'uvs-stage' }, [origLineEl, transLineEl])
    ]);

    setTimeout(() => boxEl?.classList.remove('is-fresh'), 3500);

    // Free drag positioning
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let initLeft = 0;
    let initTop = 0;

    dragHandle.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      ev.preventDefault();
      ev.stopPropagation();
      const rect = boxEl.getBoundingClientRect();
      dragging = true;
      startX = ev.clientX;
      startY = ev.clientY;
      initLeft = rect.left;
      initTop = rect.top;
      boxEl.style.left = `${initLeft}px`;
      boxEl.style.top = `${initTop}px`;
      boxEl.style.bottom = 'auto';
      boxEl.style.transform = 'none';
      try { dragHandle.setPointerCapture(ev.pointerId); } catch {}
    });

    dragHandle.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      const vw = Math.max(320, window.innerWidth || 1280);
      const vh = Math.max(240, window.innerHeight || 720);
      const rect = boxEl.getBoundingClientRect();
      const nextLeft = Math.max(8, Math.min(vw - Math.min(rect.width, vw - 16), initLeft + (ev.clientX - startX)));
      const nextTop = Math.max(8, Math.min(vh - Math.min(rect.height, vh - 16), initTop + (ev.clientY - startY)));
      boxEl.style.left = `${nextLeft}px`;
      boxEl.style.top = `${nextTop}px`;
      prefs.posLeft = Math.round(nextLeft);
      prefs.posTop = Math.round(nextTop);
    });

    dragHandle.addEventListener('pointerup', (ev) => {
      if (!dragging) return;
      dragging = false;
      try { dragHandle.releasePointerCapture(ev.pointerId); } catch {}
      if (resetPosBtnEl) {
        resetPosBtnEl.classList.toggle('hidden', !(typeof prefs.posLeft === 'number' && typeof prefs.posTop === 'number'));
      }
      savePrefs();
    });

    ['mousedown', 'mouseup', 'click', 'dblclick', 'keydown'].forEach((evName) => {
      boxEl.addEventListener(evName, (e) => e.stopPropagation());
    });

    shadow.append(styleEl, boxEl);
    (document.fullscreenElement || document.documentElement).appendChild(hostEl);
    if (!boundAnchorSync) {
      boundAnchorSync = () => scheduleVideoAnchorSync();
      window.addEventListener('scroll', boundAnchorSync, { passive: true, capture: true });
      window.addEventListener('resize', boundAnchorSync, { passive: true });
      document.addEventListener('fullscreenchange', boundAnchorSync);
    }
    applyTypographyAndPosition();
    requestAnimationFrame(() => applyTypographyAndPosition());
  }

  async function startAudioPipeline(preCapturedMode = '') {
    stopCaptureStreamsOnly();
    isPaused = false;
    if (pauseBtnEl) pauseBtnEl.textContent = '⏸';

    if (preCapturedMode === 'offscreen_tab') {
      captureMode = 'offscreen_tab';
      setStatusIndicator('ok', '🟢 Đang dịch trực tiếp Âm thanh Tab');
      return true;
    }

    // On file:// local movies, go straight to direct <video>.captureStream() (instant, 0 prompt!)
    if (location.protocol === 'file:') {
      const okLocal = await tryLocalVideoOrDisplayCapture();
      if (okLocal) return true;
    }

    // Try Chrome MV3 background tabCapture + Offscreen Document first
    setStatusIndicator('busy', 'Đang kết nối luồng âm thanh Video...');
    const startRes = await sendBgMessage({
      type: 'UNIV_VIDEO_SUB_START',
      sourceLang: prefs.sourceLang,
      targetLang: prefs.targetLang
    });

    if (startRes?.ok && startRes.mode === 'offscreen_tab') {
      captureMode = 'offscreen_tab';
      setStatusIndicator('ok', '🟢 Đang dịch trực tiếp Âm thanh Video');
      return true;
    }

    if (startRes?.missingAiKey) {
      setStatusIndicator('warn', 'Chưa cấu hình AI Key — Đang chạy chế độ Nghe miễn phí (hoặc bấm 📂 .SRT)');
      startWebSpeechFallback();
      return true;
    }

    // Fallback seamlessly to in-page <video>.captureStream() or Current-Tab Display Audio Share
    const okFallback = await tryLocalVideoOrDisplayCapture();
    if (okFallback) return true;

    return false;
  }

  async function start(options = {}) {
    if (options.onStateChange && typeof options.onStateChange === 'function') {
      stateListeners.add(options.onStateChange);
    }
    await loadPrefs();
    isActive = true;
    latestRenderedSeq = 0;
    mountOverlayDom();
    emitStateChange();
    await startAudioPipeline(options.preCapturedMode || '');
    return { ok: true, active: isActive };
  }

  function stop() {
    isActive = false;
    isPaused = false;
    if (anchorRafId) {
      cancelAnimationFrame(anchorRafId);
      anchorRafId = 0;
    }
    if (boundAnchorSync) {
      window.removeEventListener('scroll', boundAnchorSync, { capture: true });
      window.removeEventListener('resize', boundAnchorSync);
      document.removeEventListener('fullscreenchange', boundAnchorSync);
      boundAnchorSync = null;
    }
    resetPosBtnEl = null;
    stopCaptureStreamsOnly();
    if (hostEl) {
      try { hostEl.remove(); } catch {}
      hostEl = null;
      shadow = null;
      boxEl = null;
    }
    emitStateChange();
    return { ok: true, active: false };
  }

  async function toggle(options = {}) {
    if (options.onStateChange && typeof options.onStateChange === 'function') {
      stateListeners.add(options.onStateChange);
    }
    if (isActive) {
      return stop();
    }
    return start(options);
  }

  // Receive pushed subtitle cues & control events from background.js
  if (typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (!msg || typeof msg !== 'object') return false;
      if (msg.type === 'UNIV_VIDEO_SUB_CUE') {
        if (!isActive || isPaused) return false;
        const seq = Number(msg.seq) || 0;
        if (seq >= latestRenderedSeq) {
          latestRenderedSeq = seq;
          setStatusIndicator('ok', '🟢 Đang dịch trực tiếp Video');
          renderBilingualCue({
            original: msg.original || '',
            translated: msg.translated || '',
            detectedLang: msg.detectedLang || prefs.sourceLang
          });
        }
        return false;
      }
      if (msg.type === 'UNIV_VIDEO_SUB_STATUS') {
        if (!isActive) return false;
        if (msg.missingAiKey) {
          setStatusIndicator('warn', 'Chưa nhập Gemini/OpenAI Key — Tự chuyển sang chế độ Nghe miễn phí');
          startWebSpeechFallback();
        } else if (msg.message) {
          setStatusIndicator(msg.tone || 'busy', msg.message);
        }
        return false;
      }
      if (msg.type === 'UNIV_VIDEO_SUB_QUERY_STATE') {
        sendResponse({ ok: true, active: isActive });
        return false;
      }
      if (msg.type === 'UNIV_VIDEO_SUB_TOGGLE_FROM_POPUP') {
        if (isActive) {
          stop();
          sendResponse({ ok: true, active: false });
        } else {
          start({ preCapturedMode: msg.preCapturedMode || '' }).then((r) => sendResponse(r));
          return true;
        }
        return false;
      }
      return false;
    });
  }

  document.addEventListener('fullscreenchange', syncFullscreenMountParent);
  window.addEventListener('pagehide', () => { if (isActive) stop(); });
  window.addEventListener('beforeunload', () => { if (isActive) stop(); });

  root.TeleCore.UniversalVideoSub = {
    start,
    stop,
    toggle,
    isActive: () => isActive,
    onStateChange: (fn) => {
      if (typeof fn === 'function') stateListeners.add(fn);
    }
  };
})();
