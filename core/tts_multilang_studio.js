/*! Tele Language v6.0.1 Flagship Verified Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__TTS_MULTILANG_STUDIO_LOADED__) return;
  root.TeleCore.__TTS_MULTILANG_STUDIO_LOADED__ = true;

  const DRAFT_STORAGE_KEY = 'teleTtsStudioDraftV1';

  const SAMPLE_PASSAGES = [
    {
      id: 'en_story',
      label: '🇺🇸 Truyện ngắn & Podcast Tiếng Anh',
      text: `Learning a language is much like planting a quiet garden. In the first few weeks, you water the soil every morning without seeing much above the surface. Yet beneath the ground, invisible roots are connecting one word to another.\n\nWhen you listen to natural human voices and read aloud at an unhurried pace, your ears stop translating word by word. Instead, whole phrases begin to carry warmth, rhythm, and emotion. Fifteen focused minutes every day will always take you further than a single exhausting weekend.`
    },
    {
      id: 'vi_essay',
      label: '🇻🇳 Tản văn Tiếng Việt truyền cảm',
      text: `Buổi sáng mùa thu ở Hà Nội hay Hải Phòng luôn mang một nhịp điệu rất riêng. Khi nắng sớm vừa chạm qua tán cây bên cửa sổ, một tách cà phê ấm cùng vài trang sách song ngữ cũng đủ đánh thức sự hứng khởi cho cả ngày dài.\n\nThay vì học thuộc lòng những danh sách từ vựng khô khan, việc lắng nghe ngữ điệu tự nhiên như người thật kể chuyện giúp trí não ghi nhớ sâu hơn gấp nhiều lần.`
    },
    {
      id: 'jp_kr_cn',
      label: '🌏 Đa ngôn ngữ Á – Âu',
      text: `Every journey begins with curiosity and patience. Take a deep breath, listen closely to the melody of each sentence, and shadow along comfortably.`
    }
  ];

  const __TELE_BOOL_PROPS = { disabled: 'disabled', checked: 'checked', selected: 'selected', readonly: 'readOnly', readOnly: 'readOnly', multiple: 'multiple', required: 'required', hidden: 'hidden', autofocus: 'autofocus', open: 'open', novalidate: 'noValidate', noValidate: 'noValidate' };
  function el(tag, attrs = {}, children = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null) continue;
      if (k === 'className') { n.className = v; continue; }
      if (k === 'text') { n.textContent = String(v); continue; }
      if (k === 'value') { n.value = String(v); continue; }
      if (k.startsWith('on') && typeof v === 'function') {
        n.addEventListener(k.slice(2).toLowerCase(), v);
        continue;
      }
      const isStrAttr = k.startsWith('aria-') || k.startsWith('data-') || k === 'draggable' || k === 'spellcheck' || k === 'contenteditable';
      if (!isStrAttr && (Object.prototype.hasOwnProperty.call(__TELE_BOOL_PROPS, k) || typeof v === 'boolean')) {
        const bVal = Boolean(v) && v !== 'false';
        const prop = __TELE_BOOL_PROPS[k] || k;
        const attr = k.toLowerCase();
        if (prop in n) { try { n[prop] = bVal; } catch {} }
        if (bVal) n.setAttribute(attr, ''); else n.removeAttribute(attr);
        continue;
      }
      n.setAttribute(k, String(v));
    }
    const appendSafe = (parent, item) => {
      if (item === null || item === undefined || typeof item === 'boolean' || item === '') return;
      if (Array.isArray(item)) { item.forEach((sub) => appendSafe(parent, sub)); return; }
      if (typeof item === 'string' || typeof item === 'number') {
        parent.appendChild(document.createTextNode(String(item)));
      } else if (typeof Node !== 'undefined' && item instanceof Node) {
        parent.appendChild(item);
      } else if (item && typeof item === 'object' && typeof item.nodeType === 'number') {
        parent.appendChild(item);
      }
    };
    const list = Array.isArray(children) ? children : [children];
    for (const c of list) appendSafe(n, c);
    return n;
  }

  /**
   * Splits arbitrarily long documents (5,000 – 50,000+ words) into interactive sentences
   * preserving paragraph boundaries and Asian/Western/Arabic punctuation!
   */
  function parseDocumentIntoSentences(rawText) {
    const normalized = String(rawText || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .trim();
    if (!normalized) return [];

    const rawParas = normalized.split(/\n{2,}|\n(?=[•\-*]\s|\d+\.\s)/);
    const sentences = [];
    let globalIdx = 0;

    for (let pIdx = 0; pIdx < rawParas.length; pIdx++) {
      const pClean = rawParas[pIdx].replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
      if (!pClean) continue;

      const protectedTxt = pClean.replace(
        /\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|No|vs|etc|e\.g|i\.e|a\.m|p\.m|TP|TS|ThS|GS)\./gi,
        '$1\uE000'
      );

      const rawSegs = protectedTxt
        .replace(/([.!?…।।。！？؟]+['"”’)\]]*)\s+/g, '$1\uE001')
        .split('\uE001')
        .map((s) => s.replace(/\uE000/g, '.').trim())
        .filter(Boolean);

      const finalSegs = [];
      for (const seg of rawSegs) {
        if (seg.length <= 460) {
          finalSegs.push(seg);
        } else {
          const subParts = seg
            .replace(/([;；:：,，])\s+/g, '$1\uE002')
            .split('\uE002')
            .map((x) => x.trim())
            .filter(Boolean);
          let acc = '';
          for (const sp of subParts) {
            if (acc && acc.length + sp.length + 1 > 380) {
              finalSegs.push(acc);
              acc = sp;
            } else {
              acc = acc ? `${acc} ${sp}` : sp;
            }
          }
          if (acc) finalSegs.push(acc);
        }
      }

      finalSegs.forEach((sText, sInPara) => {
        sentences.push({
          index: globalIdx++,
          paraIdx: pIdx,
          isParaEnd: sInPara === finalSegs.length - 1,
          text: sText
        });
      });
    }
    return sentences;
  }

  /**
   * Groups sentences into ~320–520 char synthesis blocks preserving exact sentence & paragraph break markers for MP3 export
   */
  function groupSentencesForMp3Export(sentences, style = 'auto_context') {
    const VS = root.TeleCore?.VoiceStudio;
    const styleSpec = VS?.SPEAKING_STYLES?.[style] || { sentenceBreakMs: 280, paragraphBreakMs: 600 };
    const blocks = [];
    let curTexts = [];
    let curLen = 0;
    let lastWasParaEnd = false;

    for (let i = 0; i < sentences.length; i++) {
      const s = sentences[i];
      if (curTexts.length > 0 && (curLen + s.text.length > 480 || (curTexts.length >= 4 && lastWasParaEnd))) {
        blocks.push({
          text: curTexts.join(' ').trim(),
          trailingBreakMs: lastWasParaEnd ? styleSpec.paragraphBreakMs : styleSpec.sentenceBreakMs
        });
        curTexts = [];
        curLen = 0;
      }
      curTexts.push(s.isParaEnd ? `${s.text}\n\n` : s.text);
      curLen += s.text.length + 2;
      lastWasParaEnd = s.isParaEnd;
    }
    if (curTexts.length > 0) {
      blocks.push({
        text: curTexts.join(' ').trim(),
        trailingBreakMs: 0
      });
    }
    return { blocks, styleSpec };
  }

  function stripLeadingId3v2(arrayBuf, keepFirstHeader = false) {
    const VS = root.TeleCore?.VoiceStudio;
    if (VS?.stripLeadingId3v2Bytes) return VS.stripLeadingId3v2Bytes(arrayBuf, keepFirstHeader);
    const u8 = new Uint8Array(arrayBuf);
    if (keepFirstHeader || u8.length < 10) return u8;
    if (u8[0] === 0x49 && u8[1] === 0x44 && u8[2] === 0x33) {
      const tagSize =
        ((u8[6] & 0x7f) << 21) |
        ((u8[7] & 0x7f) << 14) |
        ((u8[8] & 0x7f) << 7) |
        (u8[9] & 0x7f);
      const offset = 10 + tagSize;
      if (offset < u8.length) return u8.subarray(offset);
    }
    return u8;
  }

  function countWordsAndDuration(rawText) {
    const clean = String(rawText || '').trim();
    if (!clean) return { words: 0, chars: 0, estMins: 0 };
    const cjkChars = (clean.match(/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/g) || []).length;
    const latinPart = clean.replace(/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/g, ' ').trim();
    const latinWords = latinPart ? latinPart.split(/\s+/).filter(Boolean).length : 0;
    const totalWords = latinWords + Math.ceil(cjkChars / 2);
    const estMins = Math.max(1, Math.round(totalWords / 145));
    return {
      words: totalWords,
      chars: clean.length,
      estMins: totalWords === 0 ? 0 : estMins
    };
  }

  function createTtsStudioController({ onAwardXp } = {}) {
    let rootMount = null;
    let rawText = SAMPLE_PASSAGES[0].text;
    let langMode = 'auto';
    let genderMode = 'female';
    let activeVoiceId = '';
    let speakingStyle = 'auto_context';
    let speedRate = 1.0;
    let pitchVal = 1.0;
    let repeatCurrentSentence = false;
    let unsubscribePrefs = null;
    let suppressPrefsEcho = false;

    let sentences = [];
    let renderedSentencesSig = '';
    let currentIndex = 0;
    let playState = 'stopped'; // 'stopped' | 'playing' | 'paused'
    let sessionRunId = 0;
    let currentAudioEl = null;
    let activeBufferPlayer = null;
    let activeBufferSynthMeta = null;
    let activeSessionLock = null;
    let progressRafId = 0;
    let draftSaveTimer = null;
    let liveParamDebounceTimer = null;
    let prebufferCache = new Map(); // cacheKey -> { promise, sentIdx }
    let exportAbortId = 0;
    let isExportingMp3 = false;

    let langSelectEl = null;
    let langMismatchBtnEl = null;
    let textareaEl = null;
    let statsLabelEl = null;
    let detectedLangBadgeEl = null;
    let voiceSelectEl = null;
    let readerStageEl = null;
    let statusBannerEl = null;
    let playPauseBtnEl = null;
    let progressFillEl = null;
    let progressTextEl = null;
    let exportProgressWrapEl = null;
    let exportProgressFillEl = null;
    let exportProgressTextEl = null;

    function getVS() {
      return root.TeleCore?.VoiceStudio;
    }

    function resolveEffectiveLocale() {
      const VS = getVS();
      if (langMode !== 'auto' && VS?.NEURAL_VOICE_CATALOG?.[langMode]) return langMode;
      return VS?.detectTextLanguage ? VS.detectTextLanguage(rawText, '') : 'en-US';
    }

    /**
     * Strictly resolves `activeVoiceId` inside the active language AND active gender pool!
     * Zero cross-gender leakage: Male mode NEVER resolves to a Female voice, and vice versa.
     */
    function resolveActiveVoice() {
      const VS = getVS();
      const loc = resolveEffectiveLocale();
      if (!VS) return 'en-US-AvaMultilingualNeural';
      const catalogEntry = VS.NEURAL_VOICE_CATALOG[loc] || VS.NEURAL_VOICE_CATALOG['en-US'];
      const gPool = genderMode === 'male' ? (catalogEntry.male || []) : (catalogEntry.female || []);
      const allPool = [...(catalogEntry.female || []), ...(catalogEntry.male || [])];

      if (activeVoiceId && gPool.some((v) => v.id === activeVoiceId)) {
        return activeVoiceId;
      }

      const prefs = VS.getPrefs ? VS.getPrefs() : {};
      const savedForLang = prefs.selectedVoicesByLang?.[catalogEntry.code];
      if (savedForLang && gPool.some((v) => v.id === savedForLang)) {
        activeVoiceId = savedForLang;
        return savedForLang;
      }

      const firstInGender = gPool[0]?.id || allPool[0]?.id || 'en-US-AvaMultilingualNeural';
      activeVoiceId = firstInGender;
      return firstInGender;
    }

    async function syncSelectionToGlobalVoiceStudio(patchExtra = {}) {
      const VS = getVS();
      if (!VS?.updateVoicePrefs) return;
      const loc = resolveEffectiveLocale();
      const vId = resolveActiveVoice();
      suppressPrefsEcho = true;
      try {
        await VS.updateVoicePrefs({
          gender: genderMode,
          accent: loc,
          rate: speedRate,
          pitch: pitchVal,
          style: speakingStyle,
          selectedVoicesByLang: vId ? { [loc]: vId } : {},
          ...patchExtra
        });
      } catch {} finally {
        setTimeout(() => { suppressPrefsEcho = false; }, 40);
      }
    }

    function flushDraftToStorageNow() {
      if (typeof chrome === 'undefined' || !chrome.storage?.local) return Promise.resolve();
      return chrome.storage.local.set({
        [DRAFT_STORAGE_KEY]: {
          rawText: rawText.slice(0, 350000),
          langMode,
          genderMode,
          explicitVoiceId: activeVoiceId,
          activeVoiceId,
          speakingStyle,
          speedRate,
          pitchVal,
          repeatCurrentSentence,
          updatedAt: Date.now()
        }
      }).catch(() => {});
    }

    function saveDraftDebounced(immediate = false) {
      if (draftSaveTimer) {
        clearTimeout(draftSaveTimer);
        draftSaveTimer = null;
      }
      if (immediate) return flushDraftToStorageNow();
      draftSaveTimer = setTimeout(() => {
        draftSaveTimer = null;
        flushDraftToStorageNow();
      }, 300);
      return Promise.resolve();
    }

    async function loadSavedDraft() {
      const VS = getVS();
      if (VS?.loadVoicePrefs) await VS.loadVoicePrefs();
      const prefs = VS?.getPrefs ? VS.getPrefs() : {};
      if (prefs.gender === 'male' || prefs.gender === 'female') genderMode = prefs.gender;
      if (prefs.rate) speedRate = Number(prefs.rate) || 1.0;
      if (prefs.pitch) pitchVal = Number(prefs.pitch) || 1.0;
      if (prefs.style && VS?.SPEAKING_STYLES?.[prefs.style]) speakingStyle = prefs.style;

      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        try {
          const st = await chrome.storage.local.get([DRAFT_STORAGE_KEY, 'teleTtsIncomingText']);
          if (st?.teleTtsIncomingText && String(st.teleTtsIncomingText).trim()) {
            rawText = String(st.teleTtsIncomingText).trim();
            langMode = 'auto';
            await chrome.storage.local.remove(['teleTtsIncomingText']);
          } else if (st?.[DRAFT_STORAGE_KEY]?.rawText) {
            const d = st[DRAFT_STORAGE_KEY];
            rawText = String(d.rawText);
            langMode = d.langMode || 'auto';
            // Global VoiceStudio prefs take precedence if updated more recently than the draft
            const draftTs = Number(d.updatedAt) || 0;
            const prefsTs = Number(prefs.updatedAt) || 0;
            if (prefsTs > draftTs && (prefs.gender === 'male' || prefs.gender === 'female')) {
              genderMode = prefs.gender;
              speakingStyle = prefs.style || d.speakingStyle || 'auto_context';
              speedRate = Number(prefs.rate) || 1.0;
              pitchVal = Number(prefs.pitch) || 1.0;
              activeVoiceId = '';
            } else {
              genderMode = d.genderMode === 'male' ? 'male' : 'female';
              activeVoiceId = d.activeVoiceId || d.explicitVoiceId || '';
              speakingStyle = (d.speakingStyle && VS?.SPEAKING_STYLES?.[d.speakingStyle]) ? d.speakingStyle : 'auto_context';
              speedRate = Number(d.speedRate) || 1.0;
              pitchVal = Number(d.pitchVal) || 1.0;
            }
            repeatCurrentSentence = Boolean(d.repeatCurrentSentence);
          }
        } catch {}
      }
      sentences = parseDocumentIntoSentences(rawText);
      resolveActiveVoice();
    }

    function stopProgressLoop() {
      if (progressRafId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(progressRafId);
      }
      progressRafId = 0;
    }

    function startSmoothProgressLoop() {
      stopProgressLoop();
      if (typeof requestAnimationFrame !== 'function') return;
      const tick = () => {
        if (playState !== 'playing' || !sentences.length) {
          progressRafId = 0;
          return;
        }
        let sentRatio = 0;
        if (activeBufferPlayer?.getProgressRatio) {
          sentRatio = activeBufferPlayer.getProgressRatio();
        } else if (currentAudioEl && currentAudioEl.duration > 0) {
          sentRatio = Math.max(0, Math.min(1, currentAudioEl.currentTime / currentAudioEl.duration));
        }
        if (progressFillEl) {
          const pct = Math.min(100, Math.max(0, ((currentIndex + sentRatio) / sentences.length) * 100));
          progressFillEl.style.width = `${pct.toFixed(2)}%`;
        }
        progressRafId = requestAnimationFrame(tick);
      };
      progressRafId = requestAnimationFrame(tick);
    }

    function invalidateAllVoiceCaches() {
      prebufferCache.clear();
    }

    function invalidateFutureSentenceCaches(afterIdx) {
      for (const [k, entry] of prebufferCache.entries()) {
        if (typeof entry?.sentIdx === 'number' && entry.sentIdx > afterIdx) {
          prebufferCache.delete(k);
        }
      }
    }

    function stopCurrentAudioInstance() {
      stopProgressLoop();
      if (activeBufferPlayer) {
        const p = activeBufferPlayer;
        activeBufferPlayer = null;
        try { p.stop(); } catch {}
      }
      activeBufferSynthMeta = null;
      if (currentAudioEl) {
        try {
          currentAudioEl.pause();
          if (currentAudioEl.__blobUrl) URL.revokeObjectURL(currentAudioEl.__blobUrl);
          currentAudioEl.removeAttribute('src');
        } catch {}
        currentAudioEl = null;
      }
      getVS()?.stopSpeaking?.();
    }

    function stopPlayback() {
      sessionRunId += 1;
      playState = 'stopped';
      activeSessionLock = null;
      stopCurrentAudioInstance();
      syncTransportButtons();
      highlightActiveSentenceDom(-1);
    }

    function pausePlayback() {
      if (playState !== 'playing') return;
      playState = 'paused';
      stopProgressLoop();
      if (activeBufferPlayer) {
        try { activeBufferPlayer.pause(); } catch {}
      } else if (currentAudioEl) {
        try { currentAudioEl.pause(); } catch {}
      } else {
        getVS()?.stopSpeaking?.();
      }
      syncTransportButtons();
    }

    function resumeOrStartPlayback() {
      if (!sentences.length) {
        sentences = parseDocumentIntoSentences(rawText);
      }
      if (!sentences.length) {
        if (statusBannerEl) statusBannerEl.textContent = '⚠️ Vui lòng nhập hoặc dán văn bản cần đọc trước khi phát.';
        return;
      }
      if (playState === 'paused' && activeBufferPlayer) {
        playState = 'playing';
        syncTransportButtons();
        activeBufferPlayer.resume();
        startSmoothProgressLoop();
        return;
      }
      if (playState === 'paused' && currentAudioEl) {
        playState = 'playing';
        syncTransportButtons();
        currentAudioEl.play().then(() => startSmoothProgressLoop()).catch(() => startFromSentence(currentIndex));
        return;
      }
      startFromSentence(currentIndex >= 0 && currentIndex < sentences.length ? currentIndex : 0);
    }

    function buildSentenceCacheKey(sentText, voiceName, locale, lockedGender, lockedStyle, lockedRate, lockedPitch, forceEngine = 'edge') {
      const VS = getVS();
      const baseKey = VS?.buildAudioCacheKey
        ? VS.buildAudioCacheKey({
            text: sentText,
            lang: locale,
            gender: lockedGender,
            voiceId: voiceName,
            style: lockedStyle,
            rate: lockedRate,
            pitch: lockedPitch,
            insertBreaks: true
          })
        : `${sentText}::${locale}::${lockedGender}::${voiceName}::${lockedStyle}::${lockedRate.toFixed(2)}::${lockedPitch.toFixed(2)}`;
      return `${baseKey}::${forceEngine}`;
    }

    function getSentenceSynthesisPromise(idx, sessionLock, { forceRefresh = false } = {}) {
      if (idx < 0 || idx >= sentences.length) return null;
      const VS = getVS();
      const sentText = sentences[idx].text;
      const {
        lockedLocale,
        lockedVoiceName,
        lockedGender,
        lockedStyle,
        lockedRate,
        lockedPitch,
        sessionEngine
      } = sessionLock;

      const cacheKey = buildSentenceCacheKey(
        sentText,
        lockedVoiceName,
        lockedLocale,
        lockedGender,
        lockedStyle,
        lockedRate,
        lockedPitch,
        sessionEngine
      );

      if (forceRefresh) {
        prebufferCache.delete(cacheKey);
      } else if (prebufferCache.has(cacheKey)) {
        return prebufferCache.get(cacheKey).promise;
      }

      const useCloudFallback = sessionEngine === 'cloud-fallback';
      const reqRate = lockedRate;
      const reqPitch = lockedPitch;
      const p = VS.synthesizeToArrayBuffer({
        text: sentText,
        lang: lockedLocale,
        voiceName: lockedVoiceName,
        gender: lockedGender,
        rate: reqRate,
        pitch: reqPitch,
        style: lockedStyle,
        insertBreaks: true,
        allowHumanDictWord: false,
        lockLocale: true,
        lockVoice: true,
        allowSilentFallback: useCloudFallback,
        strictVoiceConsistency: !useCloudFallback,
        forceEngine: sessionEngine
      })
        .then(async (res) => {
          if (!res?.buffer || res.buffer.byteLength <= 100) return res;
          let audioBuffer = null;
          if (VS?.decodeAndTrimSpeechAudioBuffer) {
            try {
              audioBuffer = await VS.decodeAndTrimSpeechAudioBuffer(res.buffer);
            } catch {}
          }
          return {
            ...res,
            audioBuffer,
            synthRate: reqRate,
            synthPitch: reqPitch
          };
        })
        .catch((err) => {
          prebufferCache.delete(cacheKey);
          throw err;
        });

      prebufferCache.set(cacheKey, { promise: p, sentIdx: idx });
      while (prebufferCache.size > 20) {
        const firstKey = prebufferCache.keys().next().value;
        if (firstKey === undefined) break;
        prebufferCache.delete(firstKey);
      }
      return p;
    }

    // Serialized 2-sentence sliding lookahead (idx + 1 -> idx + 2 with concurrency = 1 so Edge WS is never rate-limited)
    function warmNextBuffer(idx, sessionLock) {
      if (idx + 1 >= sentences.length) return;
      const p1 = getSentenceSynthesisPromise(idx + 1, sessionLock);
      if (!p1) return;
      p1.then(() => {
        if (activeSessionLock === sessionLock && playState !== 'stopped' && idx + 2 < sentences.length) {
          getSentenceSynthesisPromise(idx + 2, sessionLock)?.catch(() => {});
        }
      }).catch(() => {});
    }

    function isSentenceComfortablyVisible(target) {
      if (!target || typeof window === 'undefined') return true;
      const r = target.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return true;
      const stageRect = readerStageEl?.getBoundingClientRect?.();
      if (stageRect && readerStageEl.scrollHeight > readerStageEl.clientHeight + 8) {
        const pad = 26;
        if (r.top < stageRect.top + pad || r.bottom > stageRect.bottom - pad) return false;
      }
      const vh = window.innerHeight || document.documentElement?.clientHeight || 800;
      return r.top >= 64 && r.bottom <= vh - 48;
    }

    function highlightActiveSentenceDom(activeIdx) {
      if (!readerStageEl) return;
      const prev = readerStageEl.querySelectorAll('.tele-tts-sent.is-speaking');
      prev.forEach((n) => {
        if (String(n.getAttribute('data-sidx')) !== String(activeIdx)) {
          n.classList.remove('is-speaking');
        }
      });
      if (activeIdx >= 0) {
        const target = readerStageEl.querySelector(`.tele-tts-sent[data-sidx="${activeIdx}"]`);
        if (target) {
          if (!target.classList.contains('is-speaking')) {
            target.classList.add('is-speaking');
          }
          if (!isSentenceComfortablyVisible(target)) {
            try {
              target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } catch {}
          }
        }
      }
      if (progressFillEl && sentences.length > 0) {
        const pct = activeIdx >= 0 ? ((activeIdx / sentences.length) * 100) : 0;
        progressFillEl.style.width = `${pct.toFixed(2)}%`;
      }
      if (progressTextEl) {
        progressTextEl.textContent = sentences.length > 0
          ? (activeIdx >= 0
              ? `Câu ${Math.min(sentences.length, Math.max(1, activeIdx + 1))} / ${sentences.length}`
              : `0 / ${sentences.length} câu`)
          : '0 / 0 câu';
      }
    }

    function syncTransportButtons() {
      if (!playPauseBtnEl) return;
      if (playState === 'playing') {
        playPauseBtnEl.textContent = '⏸️ Tạm dừng';
      } else if (playState === 'paused') {
        playPauseBtnEl.textContent = '▶️ Tiếp tục nghe';
      } else {
        playPauseBtnEl.textContent = '▶️ Phát tự nhiên';
      }
    }

    function renderVoiceInterruptionBanner(sentIdx, niceVoice) {
      if (!statusBannerEl) return;
      statusBannerEl.replaceChildren(
        el('span', {
          text: `⚠️ Kết nối giọng «${niceVoice}» tạm gián đoạn ở câu #${sentIdx + 1}. Đã tạm dừng để không trộn giọng khác vào bài.`
        }),
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          style: 'height:26px;padding:0 10px;font-size:11.5px;margin-left:8px;',
          text: '🔄 Thử lại câu này',
          onClick: () => startFromSentence(sentIdx, { forceSessionFallback: false })
        }),
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          style: 'height:26px;padding:0 10px;font-size:11.5px;margin-left:6px;',
          text: '🔁 Chuyển toàn bài sang giọng dự phòng',
          onClick: () => startFromSentence(sentIdx, { forceSessionFallback: true })
        })
      );
    }

    function computeSentencesSignature(list) {
      if (!Array.isArray(list) || !list.length) return '';
      return `${list.length}::${list[0]?.text || ''}::${list[list.length - 1]?.text || ''}::${rawText.length}`;
    }

    async function startFromSentence(startIndex = 0, { forceSessionFallback = false } = {}) {
      const nextParsed = parseDocumentIntoSentences(rawText);
      const nextSig = computeSentencesSignature(nextParsed);
      sentences = nextParsed;
      const hasDomSpans = Boolean(readerStageEl && readerStageEl.querySelectorAll('.tele-tts-sent').length === sentences.length && sentences.length > 0);
      if (!hasDomSpans || renderedSentencesSig !== nextSig) {
        renderInteractiveReaderStage();
      }
      if (!sentences.length) return;

      sessionRunId += 1;
      const myRun = sessionRunId;
      stopCurrentAudioInstance();

      playState = 'playing';
      currentIndex = Math.max(0, Math.min(sentences.length - 1, startIndex));
      syncTransportButtons();

      const VS = getVS();
      const useWebSpeechDirect = Boolean(VS?.isWebSpeechOnlyEnv?.());
      // Session Voice, Locale & Engine Lock: never drift or mix voices mid-article!
      const sessionLock = {
        lockedLocale: resolveEffectiveLocale(),
        lockedVoiceName: resolveActiveVoice(),
        lockedGender: genderMode,
        lockedStyle: speakingStyle,
        lockedRate: speedRate,
        lockedPitch: pitchVal,
        sessionEngine: useWebSpeechDirect ? 'web-speech' : (forceSessionFallback ? 'cloud-fallback' : 'edge')
      };
      activeSessionLock = sessionLock;
      const styleSpec = VS?.SPEAKING_STYLES?.[sessionLock.lockedStyle] || { sentenceBreakMs: 280, paragraphBreakMs: 600 };
      const persona = VS?.VOICE_PERSONA_PROFILES?.[sessionLock.lockedVoiceName] || null;
      const niceVoice = persona?.displayName ? `${persona.displayName} Neural` : sessionLock.lockedVoiceName.replace(/Neural$/, '');
      let hasPlayedEdgeSentence = false;

      while (myRun === sessionRunId && currentIndex < sentences.length) {
        if (playState === 'paused') {
          await new Promise((r) => setTimeout(r, 120));
          continue;
        }
        if (playState !== 'playing') break;

        const sentObj = sentences[currentIndex];
        highlightActiveSentenceDom(currentIndex);
        if (statusBannerEl) {
          statusBannerEl.textContent = sessionLock.sessionEngine === 'cloud-fallback'
            ? `🎧 Đang đọc bằng giọng dự phòng nhất quán (${sessionLock.lockedLocale}) — Click câu bất kỳ để nhảy tới nghe ngay.`
            : `🎧 Đang đọc bằng giọng «${niceVoice}» (${styleSpec.labelVi || sessionLock.lockedStyle}) — Khóa cố định 1 giọng suốt bài.`;
        }

        if (sessionLock.sessionEngine === 'web-speech' && VS?.speakFallbackSmartOs) {
          if (statusBannerEl) {
            statusBannerEl.textContent = `🎧 Đang đọc trên Web bằng giọng «${niceVoice}» (${styleSpec.labelVi || sessionLock.lockedStyle} • ${sessionLock.lockedLocale}) — Khóa cố định cấu hình suốt bài.`;
          }
          const liveRateForWeb = Math.max(0.55, Math.min(1.85, Number(speedRate) || sessionLock.lockedRate || 1.0));
          const livePitchForWeb = Number(pitchVal) || sessionLock.lockedPitch || 1.0;
          await VS.speakFallbackSmartOs(
            sentObj.text,
            sessionLock.lockedLocale,
            sessionLock.lockedGender,
            liveRateForWeb,
            livePitchForWeb,
            sessionLock.lockedStyle,
            sessionLock.lockedVoiceName
          );
          if (myRun !== sessionRunId || playState === 'stopped') return;
          while (myRun === sessionRunId && playState === 'paused') {
            await new Promise((r) => setTimeout(r, 120));
          }
          if (myRun !== sessionRunId || playState !== 'playing') return;
          const webPauseMs = Math.max(80, Math.min(480, Math.round((sentObj.isParaEnd ? 360 : 180) / Math.max(0.65, liveRateForWeb))));
          await new Promise((r) => setTimeout(r, webPauseMs));
          if (myRun !== sessionRunId || playState !== 'playing') return;
          if (!repeatCurrentSentence) {
            currentIndex += 1;
          }
          continue;
        }

        let synthRes = null;
        const retryDelays = sessionLock.sessionEngine === 'edge' ? [450, 1100] : [500];
        for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
          if (myRun !== sessionRunId || playState !== 'playing') return;
          try {
            const candidate = await getSentenceSynthesisPromise(currentIndex, sessionLock, { forceRefresh: attempt > 0 });
            if (myRun !== sessionRunId) return;
            const isFallbackBuf = String(candidate?.voiceName || '').startsWith('cloud-fallback');
            if (sessionLock.sessionEngine === 'edge' && isFallbackBuf) {
              throw new Error('Rejected silent fallback in Edge-locked session');
            }
            if (candidate?.buffer && candidate.buffer.byteLength > 100) {
              synthRes = candidate;
              break;
            }
            throw new Error('Empty audio buffer');
          } catch {
            if (attempt < retryDelays.length) {
              await new Promise((r) => setTimeout(r, retryDelays[attempt]));
            }
          }
        }

        if (myRun !== sessionRunId || playState !== 'playing') return;

        // If Edge failed on the very first sentence (e.g. corporate WS firewall), lock the ENTIRE session to cloud-fallback consistently
        if (!synthRes && sessionLock.sessionEngine === 'edge' && !hasPlayedEdgeSentence) {
          sessionLock.sessionEngine = 'cloud-fallback';
          try {
            const fbRes = await getSentenceSynthesisPromise(currentIndex, sessionLock, { forceRefresh: true });
            if (myRun !== sessionRunId) return;
            if (fbRes?.buffer && fbRes.buffer.byteLength > 100) {
              synthRes = fbRes;
              if (statusBannerEl) {
                statusBannerEl.textContent = `⚠️ Edge Neural tạm không khả dụng — Đã khóa toàn bài sang giọng dự phòng nhất quán (${sessionLock.lockedLocale}).`;
              }
            }
          } catch {}
        }

        // If Edge already played earlier sentences and now fails after retries, PAUSE cleanly instead of mixing another voice!
        if (!synthRes) {
          playState = 'paused';
          syncTransportButtons();
          renderVoiceInterruptionBanner(currentIndex, niceVoice);
          return;
        }

        if (sessionLock.sessionEngine === 'edge') {
          hasPlayedEdgeSentence = true;
        }

        // Serialized 2-sentence lookahead (idx + 1 -> idx + 2) for 0ms inter-sentence transition
        warmNextBuffer(currentIndex, sessionLock);

        let playedOk = false;
        let usedTrimmedWebAudio = false;
        try {
          const buf = synthRes.buffer;
          const isCloudFallbackVoice = String(synthRes.voiceName || '').startsWith('cloud-fallback');
          const synthRateBase = Number(synthRes.synthRate) || sessionLock.lockedRate || 1.0;
          const synthPitchBase = Number(synthRes.synthPitch) || sessionLock.lockedPitch || 1.0;
          activeBufferSynthMeta = {
            synthRate: synthRateBase,
            synthPitch: synthPitchBase,
            isCloudFallbackVoice,
            rateShift: isCloudFallbackVoice
              ? 1 + ((styleSpec.rateDeltaPct || 0) + (persona?.baseRatePct || 0)) / 100
              : 1.0
          };

          const computeEffectivePlaybackRate = () => {
            if (isCloudFallbackVoice) {
              return Math.max(0.55, Math.min(1.95, speedRate * activeBufferSynthMeta.rateShift));
            }
            return Math.max(0.55, Math.min(2.0, speedRate / Math.max(0.4, synthRateBase)));
          };
          const computeEffectiveDetuneCents = () => {
            const userDeltaCents = (pitchVal - synthPitchBase) * 500;
            const personaCents = (isCloudFallbackVoice && persona?.basePitchHz)
              ? (persona.basePitchHz * 14)
              : 0;
            return Math.max(-500, Math.min(500, userDeltaCents + personaCents));
          };

          if (synthRes.audioBuffer && VS?.createMasteredBufferPlayer) {
            const player = VS.createMasteredBufferPlayer(synthRes.audioBuffer, {
              voiceName: sessionLock.lockedVoiceName,
              styleId: sessionLock.lockedStyle,
              playbackRate: computeEffectivePlaybackRate(),
              detuneCents: computeEffectiveDetuneCents()
            });
            if (player) {
              usedTrimmedWebAudio = true;
              activeBufferPlayer = player;
              startSmoothProgressLoop();
              playedOk = await player.start();
              stopProgressLoop();
              if (activeBufferPlayer === player) activeBufferPlayer = null;
            }
          }

          if (!usedTrimmedWebAudio) {
            await new Promise((resolve, reject) => {
              const blob = new Blob([buf], { type: 'audio/mpeg' });
              const url = URL.createObjectURL(blob);
              const audio = new Audio(url);
              audio.__blobUrl = url;
              audio.preload = 'auto';
              audio.playbackRate = computeEffectivePlaybackRate();
              currentAudioEl = audio;
              const detachDsp = VS?.attachPersonaMasteringToAudioElement
                ? VS.attachPersonaMasteringToAudioElement(audio, sessionLock.lockedVoiceName, sessionLock.lockedStyle)
                : null;
              const cleanup = () => {
                stopProgressLoop();
                if (currentAudioEl === audio) currentAudioEl = null;
                if (detachDsp) detachDsp();
                try { URL.revokeObjectURL(url); } catch {}
              };
              audio.onended = () => { cleanup(); resolve(true); };
              audio.onerror = (err) => { cleanup(); reject(err); };
              audio.play().then(() => startSmoothProgressLoop()).catch((err) => { cleanup(); reject(err); });
            });
            playedOk = true;
          }
        } catch {} finally {
          activeBufferSynthMeta = null;
        }

        if (!playedOk && myRun === sessionRunId && playState === 'playing') {
          playState = 'paused';
          syncTransportButtons();
          renderVoiceInterruptionBanner(currentIndex, niceVoice);
          return;
        }

        if (myRun !== sessionRunId || playState === 'stopped') return;

        while (myRun === sessionRunId && playState === 'paused') {
          await new Promise((r) => setTimeout(r, 120));
        }
        if (myRun !== sessionRunId || playState !== 'playing') return;

        const pauseScale = persona?.pauseScale || 1.0;
        const rawBreakMs = sentObj.isParaEnd
          ? Math.round((styleSpec.paragraphBreakMs || 600) * (usedTrimmedWebAudio ? 0.56 : 0.72))
          : Math.round((styleSpec.sentenceBreakMs || 280) * (usedTrimmedWebAudio ? 0.52 : 0.65));
        const basePause = repeatCurrentSentence
          ? 380
          : Math.round(rawBreakMs * pauseScale);
        const liveRateNow = Math.max(0.65, speedRate || sessionLock.lockedRate || 1.0);
        const scaledPause = Math.max(85, Math.min(520, Math.round(basePause / liveRateNow)));
        await new Promise((r) => setTimeout(r, scaledPause));

        if (myRun !== sessionRunId || playState !== 'playing') return;

        if (!repeatCurrentSentence) {
          currentIndex += 1;
        }
      }

      if (myRun === sessionRunId) {
        playState = 'stopped';
        activeSessionLock = null;
        currentIndex = 0;
        syncTransportButtons();
        highlightActiveSentenceDom(-1);
        if (progressFillEl) progressFillEl.style.width = '100%';
        if (statusBannerEl) {
          statusBannerEl.textContent = `✅ Đã đọc trọn vẹn ${sentences.length} câu! Bạn có thể bấm Tải trọn bộ Audio (.MP3) để lưu nghe offline.`;
        }
        onAwardXp?.(15);
      }
    }

    /**
     * Sequential Neural Audio Exporter -> Concatenates clean 24kHz/48kbps MP3 buffers + True CBR Silence Pauses matching exact Voice & Speaking Style!
     */
    async function exportFullMp3File() {
      if (isExportingMp3) {
        exportAbortId += 1;
        isExportingMp3 = false;
        if (exportProgressTextEl) exportProgressTextEl.textContent = '⏹ Đã hủy kết xuất tệp .MP3.';
        return;
      }

      const parsed = parseDocumentIntoSentences(rawText);
      if (!parsed.length) {
        if (statusBannerEl) statusBannerEl.textContent = '⚠️ Chưa có nội dung văn bản để kết xuất tệp .MP3.';
        return;
      }

      const VS = getVS();
      const lockedLocale = resolveEffectiveLocale();
      const lockedVoiceName = resolveActiveVoice();
      if (VS?.isWebSpeechOnlyEnv?.()) {
        exportProgressWrapEl?.classList.remove('hidden');
        if (exportProgressFillEl) exportProgressFillEl.style.width = '100%';
        const msg = `ℹ️ Kết xuất tệp .MP3 Neural 24kHz trực tiếp yêu cầu môi trường Tiện ích Chrome (Offscreen/DNR API). Trên trình duyệt Web/PWA, bạn vẫn nghe đọc trực tiếp không giới hạn với giọng «${lockedVoiceName.replace(/Neural$/i, '')}».`;
        if (exportProgressTextEl) exportProgressTextEl.textContent = msg;
        if (statusBannerEl) statusBannerEl.textContent = msg;
        return { ok: false, webFallbackOnly: true, lockedLocale, lockedVoiceName };
      }
      const lockedGender = genderMode;
      const lockedStyle = speakingStyle;
      const lockedRate = speedRate;
      const lockedPitch = pitchVal;
      const voiceName = lockedVoiceName;
      const { blocks } = groupSentencesForMp3Export(parsed, lockedStyle);
      if (!blocks.length) return;

      isExportingMp3 = true;
      const myExportId = ++exportAbortId;
      exportProgressWrapEl?.classList.remove('hidden');
      if (exportProgressFillEl) exportProgressFillEl.style.width = '2%';
      if (exportProgressTextEl) exportProgressTextEl.textContent = `⏳ Đang kết xuất Neural Audio (${lockedVoiceName.replace(/Neural$/i, '')} • ${lockedStyle}): 0% (0/${blocks.length} đoạn)...`;

      const collectedParts = [];
      let completedBlocks = 0;

      try {
        for (let idx = 0; idx < blocks.length; idx++) {
          if (myExportId !== exportAbortId) return;
          const blkSpec = blocks[idx];

          // Strict sequential synthesis (CONCURRENCY = 1) with retries to guarantee 100% single-voice 24kHz CBR MP3
          let res = null;
          const retryDelays = [500, 1200, 2000];
          for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
            if (myExportId !== exportAbortId) return;
            try {
              const candidate = await VS.synthesizeToArrayBuffer({
                text: blkSpec.text,
                lang: lockedLocale,
                voiceName: lockedVoiceName,
                gender: lockedGender,
                rate: lockedRate,
                pitch: lockedPitch,
                style: lockedStyle,
                insertBreaks: true,
                allowHumanDictWord: false,
                lockLocale: true,
                lockVoice: true,
                allowSilentFallback: false,
                strictVoiceConsistency: true,
                forceEngine: 'edge'
              });
              if (candidate?.buffer && candidate.buffer.byteLength > 100 && !String(candidate.voiceName || '').startsWith('cloud-fallback')) {
                res = candidate;
                break;
              }
              throw new Error('Fallback voice rejected for MP3 consistency');
            } catch (blockErr) {
              if (attempt < retryDelays.length) {
                await new Promise((r) => setTimeout(r, retryDelays[attempt]));
              } else {
                throw new Error(`Đoạn ${idx + 1}/${blocks.length} không thể tải bằng giọng «${lockedVoiceName.replace(/Neural$/i, '')}» (đã dừng để không ghép lẫn giọng khác).`);
              }
            }
          }

          if (myExportId !== exportAbortId) return;
          const cleanFrame = stripLeadingId3v2(res.buffer, idx === 0);
          collectedParts.push(cleanFrame);
          if (blkSpec.trailingBreakMs >= 48 && VS.createMp3SilenceBytes) {
            collectedParts.push(VS.createMp3SilenceBytes(blkSpec.trailingBreakMs));
          }
          completedBlocks += 1;

          const pct = Math.min(100, Math.round((completedBlocks / blocks.length) * 100));
          if (exportProgressFillEl) exportProgressFillEl.style.width = `${pct}%`;
          if (exportProgressTextEl) {
            exportProgressTextEl.textContent = `⏳ Đang tổng hợp & ghép luồng MP3 24kHz (1 giọng cố định): ${pct}% (${completedBlocks}/${blocks.length} đoạn)...`;
          }
        }

        let totalBytes = 0;
        for (const u8 of collectedParts) totalBytes += u8 ? u8.byteLength : 0;
        if (totalBytes < 200) throw new Error('Không nhận được dữ liệu âm thanh MP3.');

        const finalMp3 = new Uint8Array(totalBytes);
        let writeOffset = 0;
        for (const u8 of collectedParts) {
          if (!u8) continue;
          finalMp3.set(u8, writeOffset);
          writeOffset += u8.byteLength;
        }

        const blob = new Blob([finalMp3], { type: 'audio/mpeg' });
        const dlUrl = URL.createObjectURL(blob);
        const now = new Date();
        const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
        const a = document.createElement('a');
        a.href = dlUrl;
        a.download = `Tele-Language-${voiceName.replace(/Neural$/i, '')}-${speakingStyle}-${stamp}.mp3`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(dlUrl), 15000);

        const sizeMb = (totalBytes / (1024 * 1024)).toFixed(2);
        if (exportProgressFillEl) exportProgressFillEl.style.width = '100%';
        if (exportProgressTextEl) {
          exportProgressTextEl.textContent = `🎉 Đã kết xuất & tải xuống hoàn chỉnh tệp .MP3 (${sizeMb} MB • ${parsed.length} câu • Giọng ${voiceName.replace(/Neural$/i, '')})!`;
        }
      } catch (err) {
        if (exportProgressTextEl) {
          exportProgressTextEl.textContent = `⚠️ Không thể kết xuất .MP3 lúc này: ${err?.message || 'Kiểm tra kết nối mạng để tải luồng Neural MP3.'}`;
        }
      } finally {
        isExportingMp3 = false;
      }
    }

    function autoSyncLanguageOnBulkText(nextText) {
      const VS = getVS();
      const clean = String(nextText || '').trim();
      if (!clean || !VS?.detectTextLanguage) return false;
      const detectedLoc = VS.detectTextLanguage(clean, '');
      if (detectedLoc && langMode !== 'auto' && detectedLoc !== langMode) {
        langMode = 'auto';
        activeVoiceId = '';
        if (langSelectEl) langSelectEl.value = 'auto';
        return true;
      }
      return false;
    }

    function syncStatsAndVoiceDropdown() {
      const VS = getVS();
      const { words, chars, estMins } = countWordsAndDuration(rawText);
      const locale = resolveEffectiveLocale();
      const cat = VS?.NEURAL_VOICE_CATALOG?.[locale] || VS?.NEURAL_VOICE_CATALOG?.['en-US'];

      if (langSelectEl && langSelectEl.value !== langMode) {
        langSelectEl.value = langMode;
      }
      if (statsLabelEl) {
        statsLabelEl.textContent = `${words.toLocaleString('vi-VN')} từ • ${chars.toLocaleString('vi-VN')} ký tự • ~${estMins} phút nghe • Không giới hạn độ dài`;
      }
      if (detectedLangBadgeEl && cat) {
        detectedLangBadgeEl.textContent = langMode === 'auto'
          ? `✨ Tự nhận diện: ${cat.flag} ${cat.nameVi}`
          : `${cat.flag} ${cat.nameVi}`;
      }
      if (langMismatchBtnEl) {
        const trimmed = String(rawText || '').trim();
        const detectedLoc = (langMode !== 'auto' && trimmed.length >= 12 && VS?.detectTextLanguage)
          ? VS.detectTextLanguage(trimmed, '')
          : '';
        const detCat = detectedLoc && detectedLoc !== langMode ? VS?.NEURAL_VOICE_CATALOG?.[detectedLoc] : null;
        if (detCat) {
          langMismatchBtnEl.textContent = `💡 Phát hiện ${detCat.flag} ${detCat.nameVi} — Chuyển ngay`;
          langMismatchBtnEl.dataset.targetLocale = detectedLoc;
          langMismatchBtnEl.classList.remove('hidden');
        } else {
          langMismatchBtnEl.textContent = '';
          langMismatchBtnEl.dataset.targetLocale = '';
          langMismatchBtnEl.classList.add('hidden');
        }
      }
      if (voiceSelectEl && cat) {
        voiceSelectEl.replaceChildren();
        const gList = genderMode === 'male' ? (cat.male || []) : (cat.female || []);
        const fallbackList = gList.length ? gList : [...(cat.female || []), ...(cat.male || [])];

        // Ensure activeVoiceId strictly belongs to fallbackList (current language & current gender)
        if (!activeVoiceId || !fallbackList.some((v) => v.id === activeVoiceId)) {
          const prefs = VS?.getPrefs ? VS.getPrefs() : {};
          const savedForLang = prefs.selectedVoicesByLang?.[cat.code];
          activeVoiceId = (savedForLang && fallbackList.some((v) => v.id === savedForLang))
            ? savedForLang
            : (fallbackList[0]?.id || '');
        }

        fallbackList.forEach((v) => {
          const opt = el('option', { value: v.id, text: v.label });
          if (v.id === activeVoiceId) opt.selected = true;
          voiceSelectEl.appendChild(opt);
        });
        if (activeVoiceId) voiceSelectEl.value = activeVoiceId;
        activeVoiceId = voiceSelectEl.value || fallbackList[0]?.id || '';
      }
    }

    function renderInteractiveReaderStage() {
      if (!readerStageEl) return;
      renderedSentencesSig = computeSentencesSignature(sentences);
      if (!sentences.length) {
        const emptyMascotSlot = el('div', { className: 'tele-empty-mascot-wrap' });
        if (root.TeleCore?.Mascot?.mountMascot) {
          root.TeleCore.Mascot.mountMascot(emptyMascotSlot, {
            variant: 'lumi',
            expression: 'wave',
            outfit: 'headphones',
            size: 68,
            eyeFollow: true,
            bounceOnClick: true
          });
        }
        const emptyBox = el('div', { className: 'empty-state-box' }, [
          emptyMascotSlot,
          el('div', {
            text: 'Dán bài báo, truyện ngắn, giáo trình dài không giới hạn từ vào khung bên trên hoặc tải tệp .TXT / .MD lên để cùng Lumi nghe sách nói Neural 24kHz tương tác.'
          })
        ]);
        readerStageEl.replaceChildren(emptyBox);
        return;
      }

      const paraMap = new Map();
      for (const s of sentences) {
        if (!paraMap.has(s.paraIdx)) paraMap.set(s.paraIdx, []);
        paraMap.get(s.paraIdx).push(s);
      }

      const frag = document.createDocumentFragment();
      for (const [, pSents] of paraMap.entries()) {
        const pNode = el('p', { className: 'tele-tts-para' });
        pSents.forEach((s) => {
          const span = el('span', {
            className: `tele-tts-sent ${playState !== 'stopped' && s.index === currentIndex ? 'is-speaking' : ''}`,
            'data-sidx': String(s.index),
            title: `Câu #${s.index + 1} — Nhấp để nhảy tới nghe ngay từ câu này`,
            text: `${s.text} `,
            onClick: () => {
              currentIndex = s.index;
              startFromSentence(s.index);
            }
          });
          pNode.appendChild(span);
        });
        frag.appendChild(pNode);
      }
      readerStageEl.replaceChildren(frag);
      highlightActiveSentenceDom(playState !== 'stopped' ? currentIndex : -1);
    }

    function render() {
      if (!rootMount) return;
      const VS = getVS();
      const catalog = VS?.NEURAL_VOICE_CATALOG || {};

      const langSelect = el('select', { className: 'form-control', 'data-testid': 'tts-lang-select' }, [
        el('option', { value: 'auto', text: '✨ Tự động nhận diện ngôn ngữ văn bản' }),
        ...Object.values(catalog).map((c) => {
          const o = el('option', { value: c.code, text: `${c.flag} ${c.nameVi}` });
          if (langMode === c.code) o.selected = true;
          return o;
        })
      ]);
      langSelectEl = langSelect;
      if (langMode === 'auto') langSelect.value = 'auto';
      langSelect.addEventListener('change', async () => {
        stopPlayback();
        langMode = langSelect.value;
        const effLoc = resolveEffectiveLocale();
        const cat = catalog[effLoc] || catalog['en-US'];
        const gPool = genderMode === 'male' ? (cat?.male || []) : (cat?.female || []);
        activeVoiceId = gPool[0]?.id || '';
        invalidateAllVoiceCaches();
        syncStatsAndVoiceDropdown();
        await syncSelectionToGlobalVoiceStudio();
        saveDraftDebounced();
      });

      const genderRow = el('div', { className: 'stage-switcher', 'data-testid': 'tts-gender-switcher' }, [
        el('button', {
          type: 'button',
          'data-gender': 'female',
          className: `stage-mode-btn ${genderMode === 'female' ? 'active' : ''}`,
          text: '👩 Giọng Nữ Neural',
          onClick: async () => {
            if (genderMode === 'female' && activeVoiceId) return;
            const wasPlaying = playState === 'playing';
            stopPlayback();
            genderMode = 'female';
            const effLoc = resolveEffectiveLocale();
            const cat = catalog[effLoc] || catalog['en-US'];
            activeVoiceId = cat?.female?.[0]?.id || '';
            invalidateAllVoiceCaches();
            render();
            await syncSelectionToGlobalVoiceStudio();
            saveDraftDebounced();
            if (wasPlaying) startFromSentence(currentIndex);
          }
        }),
        el('button', {
          type: 'button',
          'data-gender': 'male',
          className: `stage-mode-btn ${genderMode === 'male' ? 'active' : ''}`,
          text: '👨 Giọng Nam Neural',
          onClick: async () => {
            if (genderMode === 'male' && activeVoiceId) return;
            const wasPlaying = playState === 'playing';
            stopPlayback();
            genderMode = 'male';
            const effLoc = resolveEffectiveLocale();
            const cat = catalog[effLoc] || catalog['en-US'];
            activeVoiceId = cat?.male?.[0]?.id || '';
            invalidateAllVoiceCaches();
            render();
            await syncSelectionToGlobalVoiceStudio();
            saveDraftDebounced();
            if (wasPlaying) startFromSentence(currentIndex);
          }
        })
      ]);

      voiceSelectEl = el('select', {
        className: 'form-control',
        'data-testid': 'tts-artist-select',
        style: 'flex:1;min-width:0;'
      });
      voiceSelectEl.addEventListener('change', async () => {
        const wasPlaying = playState === 'playing';
        stopPlayback();
        activeVoiceId = voiceSelectEl.value;
        invalidateAllVoiceCaches();
        await syncSelectionToGlobalVoiceStudio();
        saveDraftDebounced();
        if (wasPlaying) startFromSentence(currentIndex);
      });

      const previewVoiceBtn = el('button', {
        type: 'button',
        'data-testid': 'tts-preview-btn',
        className: 'outline-action-btn',
        style: 'height:38px;padding:0 12px;font-size:12px;white-space:nowrap;flex-shrink:0;',
        title: 'Nghe thử chất giọng & phong cách truyền tải đang chọn',
        text: '🔊 Nghe thử',
        onClick: async () => {
          const loc = resolveEffectiveLocale();
          const vId = resolveActiveVoice();
          const catEntry = VS?.NEURAL_VOICE_CATALOG?.[loc];
          const trimmedEditor = String(rawText || '').trim();
          const editorLoc = trimmedEditor && VS?.detectTextLanguage ? VS.detectTextLanguage(trimmedEditor, '') : '';
          // If editor already contains text in the selected language, preview the first 1-2 sentences directly so user can A/B compare voices & styles on the exact same text!
          let sampleTxt = '';
          if (trimmedEditor && (langMode === 'auto' || editorLoc === loc)) {
            const previewSents = parseDocumentIntoSentences(trimmedEditor).slice(0, 2);
            sampleTxt = previewSents.map((s) => s.text).join(' ').slice(0, 260);
          }
          if (!sampleTxt) {
            sampleTxt = catEntry?.sampleText || 'Hello! Ready to read with natural neural prosody.';
          }

          previewVoiceBtn.disabled = true;
          previewVoiceBtn.textContent = '⏳ Đang phát...';
          try {
            stopPlayback();
            await VS?.speakUnified({
              text: sampleTxt,
              lang: loc,
              mode: 'studio',
              voiceName: vId,
              gender: genderMode,
              rate: speedRate,
              pitch: pitchVal,
              style: speakingStyle,
              insertBreaks: true,
              allowHumanDictWord: false,
              lockLocale: true,
              lockVoice: true
            });
          } finally {
            previewVoiceBtn.disabled = false;
            previewVoiceBtn.textContent = '🔊 Nghe thử';
          }
        }
      });

      const voicePickerRow = el('div', { style: 'display:flex;gap:8px;align-items:center;' }, [
        voiceSelectEl,
        previewVoiceBtn
      ]);

      const styleRow = el('div', { className: 'tele-tts-style-grid', 'data-testid': 'tts-style-grid' },
        Object.values(VS?.SPEAKING_STYLES || {}).map((st) =>
          el('button', {
            type: 'button',
            'data-style-id': st.id,
            className: `tele-tts-style-card ${speakingStyle === st.id ? 'active' : ''}`,
            onClick: async () => {
              const wasPlaying = playState === 'playing';
              stopPlayback();
              speakingStyle = st.id;
              invalidateAllVoiceCaches();
              render();
              await syncSelectionToGlobalVoiceStudio();
              saveDraftDebounced();
              if (wasPlaying) startFromSentence(currentIndex);
            }
          }, [
            el('strong', { text: st.labelVi }),
            el('small', { text: st.descVi || 'Ngữ điệu tự nhiên chuẩn giọng người thật' })
          ])
        )
      );

      const fileInp = el('input', {
        type: 'file',
        accept: '.txt,.md,.markdown,.text',
        className: 'hidden'
      });
      fileInp.addEventListener('change', async () => {
        const f = fileInp.files?.[0];
        if (!f) return;
        const content = await f.text();
        if (content.trim()) {
          stopPlayback();
          invalidateAllVoiceCaches();
          rawText = content.trim();
          const switched = autoSyncLanguageOnBulkText(rawText);
          if (textareaEl) textareaEl.value = rawText;
          sentences = parseDocumentIntoSentences(rawText);
          currentIndex = 0;
          syncStatsAndVoiceDropdown();
          if (switched) await syncSelectionToGlobalVoiceStudio();
          renderInteractiveReaderStage();
          saveDraftDebounced();
          if (statusBannerEl) statusBannerEl.textContent = `📂 Đã nạp tệp «${f.name}» (${sentences.length} câu) — Bấm Phát tự nhiên để nghe ngay!`;
        }
        fileInp.value = '';
      });

      const grabWebBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: '📥 Lấy văn bản đang bôi đen trên Web',
        onClick: async () => {
          try {
            if (typeof chrome !== 'undefined' && chrome.tabs?.query) {
              const tabs = await chrome.tabs.query({ currentWindow: true });
              const webTab = tabs.find((t) => /^https?:\/\//i.test(t.url || '') && !t.url.includes('flashcards.html'));
              if (webTab?.id) {
                const resp = await new Promise((resolve) => {
                  chrome.tabs.sendMessage(webTab.id, { type: 'GET_ACTIVE_SELECTION_AND_URL' }, (r) => {
                    if (chrome.runtime.lastError) resolve(null);
                    else resolve(r);
                  });
                });
                if (resp?.selection?.trim()) {
                  stopPlayback();
                  invalidateAllVoiceCaches();
                  rawText = resp.selection.trim();
                  const switched = autoSyncLanguageOnBulkText(rawText);
                  textareaEl.value = rawText;
                  sentences = parseDocumentIntoSentences(rawText);
                  currentIndex = 0;
                  syncStatsAndVoiceDropdown();
                  if (switched) await syncSelectionToGlobalVoiceStudio();
                  renderInteractiveReaderStage();
                  saveDraftDebounced();
                  if (statusBannerEl) statusBannerEl.textContent = `📥 Đã lấy ${sentences.length} câu từ trang ${resp.hostname || 'Web'}!`;
                  return;
                }
              }
            }
            if (navigator.clipboard?.readText) {
              const clip = (await navigator.clipboard.readText())?.trim();
              if (clip) {
                stopPlayback();
                invalidateAllVoiceCaches();
                rawText = clip;
                const switched = autoSyncLanguageOnBulkText(rawText);
                textareaEl.value = rawText;
                sentences = parseDocumentIntoSentences(rawText);
                currentIndex = 0;
                syncStatsAndVoiceDropdown();
                if (switched) await syncSelectionToGlobalVoiceStudio();
                renderInteractiveReaderStage();
                saveDraftDebounced();
                if (statusBannerEl) statusBannerEl.textContent = `📋 Đã dán ${sentences.length} câu từ bộ nhớ tạm!`;
                return;
              }
            }
            if (statusBannerEl) statusBannerEl.textContent = '💡 Hãy bôi đen một đoạn bài viết trên trang Web hoặc sao chép vào Clipboard rồi bấm lại.';
          } catch {
            if (statusBannerEl) statusBannerEl.textContent = '💡 Hãy dán trực tiếp văn bản vào khung bên dưới.';
          }
        }
      });

      detectedLangBadgeEl = el('span', { className: 'pill-badge emerald', text: '✨ Tự nhận diện' });
      langMismatchBtnEl = el('button', {
        type: 'button',
        className: 'outline-action-btn hidden',
        style: 'height:26px;padding:0 10px;font-size:11.5px;border-color:var(--emerald);color:var(--emerald);',
        text: '',
        onClick: async () => {
          stopPlayback();
          langMode = 'auto';
          if (langSelectEl) langSelectEl.value = 'auto';
          activeVoiceId = '';
          invalidateAllVoiceCaches();
          syncStatsAndVoiceDropdown();
          await syncSelectionToGlobalVoiceStudio();
          saveDraftDebounced();
        }
      });
      statsLabelEl = el('span', { className: 'tele-tts-metrics-txt', text: '0 từ • 0 ký tự' });

      textareaEl = el('textarea', {
        className: 'form-control tele-tts-unlimited-textarea',
        rows: '7',
        placeholder: 'Dán bài báo, truyện ngắn, luận văn hoặc sách dài 5.000 – 50.000+ từ vào đây (Không giới hạn số từ)...',
        value: rawText
      });
      let pendingBulkPaste = false;
      textareaEl.addEventListener('paste', (ev) => {
        const pasted = ev.clipboardData?.getData?.('text') || '';
        const prevLen = String(rawText || '').trim().length;
        const selLen = Math.abs((textareaEl.selectionEnd || 0) - (textareaEl.selectionStart || 0));
        if (pasted.trim().length >= 25 && (prevLen === 0 || selLen >= prevLen * 0.5 || pasted.trim().length >= prevLen * 0.5)) {
          pendingBulkPaste = true;
        }
      });
      textareaEl.addEventListener('input', () => {
        const prevText = rawText;
        const prevLoc = resolveEffectiveLocale();
        rawText = textareaEl.value;
        const lenDelta = Math.abs(rawText.trim().length - String(prevText || '').trim().length);
        const isMajorReplace = pendingBulkPaste || (String(prevText || '').trim().length === 0 && rawText.trim().length >= 25) || (lenDelta >= Math.max(40, String(prevText || '').trim().length * 0.5));
        pendingBulkPaste = false;
        let switchedLang = false;
        if (isMajorReplace) {
          switchedLang = autoSyncLanguageOnBulkText(rawText);
        }
        const nextLoc = resolveEffectiveLocale();
        if (prevLoc !== nextLoc || switchedLang) activeVoiceId = '';
        invalidateAllVoiceCaches();
        sentences = parseDocumentIntoSentences(rawText);
        if (currentIndex >= sentences.length) currentIndex = 0;
        syncStatsAndVoiceDropdown();
        if (switchedLang) syncSelectionToGlobalVoiceStudio();
        renderInteractiveReaderStage();
        saveDraftDebounced();
      });

      const sampleRow = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;' }, [
        el('span', { style: 'font-size:12px;color:var(--muted);font-weight:700;', text: 'Văn bản mẫu:' }),
        ...SAMPLE_PASSAGES.map((sp) =>
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            style: 'height:30px;padding:0 10px;font-size:12px;',
            text: sp.label,
            onClick: async () => {
              stopPlayback();
              invalidateAllVoiceCaches();
              rawText = sp.text;
              textareaEl.value = rawText;
              langMode = 'auto';
              langSelect.value = 'auto';
              activeVoiceId = '';
              sentences = parseDocumentIntoSentences(rawText);
              currentIndex = 0;
              syncStatsAndVoiceDropdown();
              renderInteractiveReaderStage();
              await syncSelectionToGlobalVoiceStudio();
              saveDraftDebounced();
            }
          })
        ),
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          style: 'height:30px;padding:0 10px;font-size:12px;margin-left:auto;',
          text: '🗑 Xóa trống',
          onClick: () => {
            stopPlayback();
            invalidateAllVoiceCaches();
            rawText = '';
            textareaEl.value = '';
            sentences = [];
            currentIndex = 0;
            syncStatsAndVoiceDropdown();
            renderInteractiveReaderStage();
            saveDraftDebounced();
          }
        })
      ]);

      playPauseBtnEl = el('button', {
        type: 'button',
        'data-testid': 'tts-play-btn',
        className: 'emerald-action-btn',
        text: '▶️ Phát tự nhiên',
        onClick: () => {
          if (playState === 'playing') pausePlayback();
          else resumeOrStartPlayback();
        }
      });

      const stopBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: '⏹️ Dừng',
        onClick: stopPlayback
      });

      const prevSentBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: '⏮️ Câu trước',
        onClick: () => {
          if (!sentences.length) return;
          currentIndex = Math.max(0, currentIndex - 1);
          startFromSentence(currentIndex);
        }
      });

      const nextSentBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: '⏭️ Câu sau',
        onClick: () => {
          if (!sentences.length) return;
          currentIndex = Math.min(sentences.length - 1, currentIndex + 1);
          startFromSentence(currentIndex);
        }
      });

      const loopSentBtn = el('button', {
        type: 'button',
        className: repeatCurrentSentence ? 'emerald-action-btn' : 'outline-action-btn',
        text: repeatCurrentSentence ? '🔁 Đang lặp câu này' : '🔁 Lặp lại câu hiện tại',
        onClick: () => {
          repeatCurrentSentence = !repeatCurrentSentence;
          loopSentBtn.className = repeatCurrentSentence ? 'emerald-action-btn' : 'outline-action-btn';
          loopSentBtn.textContent = repeatCurrentSentence ? '🔁 Đang lặp câu này' : '🔁 Lặp lại câu hiện tại';
          saveDraftDebounced();
        }
      });

      const speedValLbl = el('strong', { text: `${speedRate.toFixed(2)}x` });
      const speedRange = el('input', {
        type: 'range',
        min: '0.6',
        max: '1.8',
        step: '0.05',
        value: String(speedRate),
        className: 'emerald-range',
        style: 'width:120px;'
      });
      const scheduleLiveNeuralRebuffer = () => {
        if (liveParamDebounceTimer) clearTimeout(liveParamDebounceTimer);
        liveParamDebounceTimer = setTimeout(() => {
          liveParamDebounceTimer = null;
          syncSelectionToGlobalVoiceStudio();
          saveDraftDebounced();
          if (activeSessionLock && playState !== 'stopped') {
            activeSessionLock.lockedRate = speedRate;
            activeSessionLock.lockedPitch = pitchVal;
            invalidateFutureSentenceCaches(currentIndex);
            if (playState === 'playing') {
              warmNextBuffer(currentIndex, activeSessionLock);
            }
          } else {
            invalidateAllVoiceCaches();
          }
        }, 180);
      };

      speedRange.addEventListener('input', () => {
        speedRate = Number(speedRange.value) || 1.0;
        speedValLbl.textContent = `${speedRate.toFixed(2)}x`;
        if (activeBufferPlayer && activeBufferSynthMeta) {
          const liveRatio = activeBufferSynthMeta.isCloudFallbackVoice
            ? speedRate * (activeBufferSynthMeta.rateShift || 1.0)
            : speedRate / Math.max(0.4, activeBufferSynthMeta.synthRate || 1.0);
          activeBufferPlayer.setLivePlaybackRate(liveRatio);
        } else if (currentAudioEl && activeBufferSynthMeta) {
          const liveRatio = activeBufferSynthMeta.isCloudFallbackVoice
            ? speedRate * (activeBufferSynthMeta.rateShift || 1.0)
            : speedRate / Math.max(0.4, activeBufferSynthMeta.synthRate || 1.0);
          currentAudioEl.playbackRate = Math.max(0.55, Math.min(2.0, liveRatio));
        }
        scheduleLiveNeuralRebuffer();
      });

      const pitchValLbl = el('strong', { text: `${pitchVal >= 1 ? '+' : ''}${Math.round((pitchVal - 1) * 50)}Hz` });
      const pitchRange = el('input', {
        type: 'range',
        min: '0.85',
        max: '1.15',
        step: '0.02',
        value: String(pitchVal),
        className: 'emerald-range',
        style: 'width:105px;'
      });
      pitchRange.addEventListener('input', () => {
        pitchVal = Number(pitchRange.value) || 1.0;
        pitchValLbl.textContent = `${pitchVal >= 1 ? '+' : ''}${Math.round((pitchVal - 1) * 50)}Hz`;
        if (activeBufferPlayer && activeBufferSynthMeta) {
          const liveCents = (pitchVal - (activeBufferSynthMeta.synthPitch || 1.0)) * 500;
          activeBufferPlayer.setLiveDetuneCents(liveCents);
        }
        scheduleLiveNeuralRebuffer();
      });

      const exportMp3Btn = el('button', {
        type: 'button',
        'data-testid': 'tts-export-mp3-btn',
        className: 'emerald-action-btn',
        text: '⬇️ Tải trọn bộ Audio (.MP3)',
        onClick: exportFullMp3File
      });

      progressFillEl = el('div', { className: 'sb-xp-fill', style: 'width:0%;' });
      progressTextEl = el('span', { style: 'font-size:12px;font-weight:750;color:var(--muted);', text: `0 / ${sentences.length} câu` });

      exportProgressFillEl = el('div', { className: 'sb-xp-fill', style: 'width:0%;' });
      exportProgressTextEl = el('div', { style: 'font-size:12.5px;font-weight:700;color:var(--emerald);', text: '' });
      exportProgressWrapEl = el('div', { className: 'tele-tts-export-box hidden' }, [
        exportProgressTextEl,
        el('div', { className: 'sb-xp-track' }, [exportProgressFillEl])
      ]);

      statusBannerEl = el('div', {
        className: 'tele-tts-status-bar',
        text: '💡 Đệm âm thanh trước 2 đoạn (0ms độ trễ) • Click trực tiếp vào câu bất kỳ bên dưới để nhảy tới nghe ngay.'
      });

      readerStageEl = el('div', { className: 'tele-tts-reader-stage' });

      rootMount.replaceChildren(
        el('div', { className: 'tele-panel-card tele-tts-studio-shell' }, [
          el('div', { className: 'tele-tts-top-grid' }, [
            el('div', { className: 'tele-tts-cfg-col' }, [
              el('label', { className: 'form-label', style: 'margin-top:0;', text: '1. Ngôn ngữ đọc (16 thứ tiếng bản xứ)' }),
              langSelect
            ]),
            el('div', { className: 'tele-tts-cfg-col' }, [
              el('label', { className: 'form-label', style: 'margin-top:0;', text: '2. Giới tính giọng đọc' }),
              genderRow
            ]),
            el('div', { className: 'tele-tts-cfg-col' }, [
              el('label', { className: 'form-label', style: 'margin-top:0;', text: '3. Nghệ sĩ lồng tiếng Neural (24kHz HD)' }),
              voicePickerRow
            ])
          ]),
          el('div', {}, [
            el('label', { className: 'form-label', text: 'Phong cách truyền tải (Speaking Feel)' }),
            styleRow
          ]),
          el('div', { className: 'tele-tts-editor-head' }, [
            el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;' }, [
              detectedLangBadgeEl,
              langMismatchBtnEl,
              statsLabelEl
            ]),
            el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
              fileInp,
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                text: '📂 Tải tệp văn bản (.TXT / .MD)',
                onClick: () => fileInp.click()
              }),
              grabWebBtn
            ])
          ]),
          textareaEl,
          sampleRow
        ]),

        el('div', { className: 'tele-panel-card tele-tts-player-card' }, [
          el('div', { className: 'tele-tts-controls-bar' }, [
            el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;' }, [
              playPauseBtnEl,
              stopBtn,
              prevSentBtn,
              nextSentBtn,
              loopSentBtn
            ]),
            el('div', { style: 'display:flex;gap:14px;flex-wrap:wrap;align-items:center;' }, [
              el('label', { className: 'tele-tts-slider-pill' }, [
                el('span', { text: 'Tốc độ:' }),
                speedRange,
                speedValLbl
              ]),
              el('label', { className: 'tele-tts-slider-pill' }, [
                el('span', { text: 'Pitch:' }),
                pitchRange,
                pitchValLbl
              ]),
              exportMp3Btn
            ])
          ]),
          el('div', { style: 'display:flex;align-items:center;gap:12px;' }, [
            el('div', { className: 'sb-xp-track', style: 'flex:1;' }, [progressFillEl]),
            progressTextEl
          ]),
          exportProgressWrapEl,
          statusBannerEl,
          readerStageEl
        ])
      );

      syncStatsAndVoiceDropdown();
      syncTransportButtons();
      renderInteractiveReaderStage();
    }

    return {
      async mount(container) {
        rootMount = container;
        await loadSavedDraft();
        const VS = getVS();
        if (!unsubscribePrefs && VS?.onPrefsChanged) {
          unsubscribePrefs = VS.onPrefsChanged((nextPrefs) => {
            if (suppressPrefsEcho || !nextPrefs || playState === 'playing') return;
            let changed = false;
            if ((nextPrefs.gender === 'male' || nextPrefs.gender === 'female') && nextPrefs.gender !== genderMode) {
              genderMode = nextPrefs.gender;
              activeVoiceId = '';
              changed = true;
            }
            if (nextPrefs.style && VS.SPEAKING_STYLES?.[nextPrefs.style] && nextPrefs.style !== speakingStyle) {
              speakingStyle = nextPrefs.style;
              changed = true;
            }
            if (nextPrefs.rate && Math.abs(Number(nextPrefs.rate) - speedRate) > 0.02) {
              speedRate = Number(nextPrefs.rate);
              changed = true;
            }
            const effLoc = resolveEffectiveLocale();
            const savedV = nextPrefs.selectedVoicesByLang?.[effLoc];
            if (savedV && savedV !== activeVoiceId) {
              activeVoiceId = savedV;
              changed = true;
            }
            if (changed) {
              invalidateAllVoiceCaches();
              if (rootMount) render();
            }
          });
        }
        render();
      },
      async setTextAndPlay(incomingText, autoStart = true) {
        if (incomingText && String(incomingText).trim()) {
          stopPlayback();
          invalidateAllVoiceCaches();
          rawText = String(incomingText).trim();
          langMode = 'auto';
          activeVoiceId = '';
          sentences = parseDocumentIntoSentences(rawText);
          currentIndex = 0;
          if (rootMount) render();
          await saveDraftDebounced(true);
          if (autoStart) startFromSentence(0);
        }
      },
      getState: () => ({
        langMode,
        effectiveLocale: resolveEffectiveLocale(),
        genderMode,
        activeVoiceId: resolveActiveVoice(),
        speakingStyle,
        speedRate,
        pitchVal,
        sentenceCount: sentences.length
      }),
      startFromSentence,
      getSessionLock: () => (activeSessionLock ? { ...activeSessionLock } : null),
      exportFullMp3File,
      stop: stopPlayback,
      render
    };
  }

  root.TeleCore.TtsStudio = {
    DRAFT_STORAGE_KEY,
    parseDocumentIntoSentences,
    groupSentencesForMp3Export,
    createTtsStudioController
  };
})();
