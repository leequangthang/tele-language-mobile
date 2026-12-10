/*! Tele Language v6.0.1 Flagship Verified Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const activeTabCaptures = new Map(); // tabId -> { stream, audioCtx, source, processor, muteGain }
  let activeOffscreenTtsAudio = null;
  let activeOffscreenDetachDsp = null;

  function stopActiveOffscreenPlayback() {
    if (activeOffscreenTtsAudio) {
      try {
        activeOffscreenTtsAudio.pause();
        if (activeOffscreenTtsAudio.__blobUrl) URL.revokeObjectURL(activeOffscreenTtsAudio.__blobUrl);
        activeOffscreenTtsAudio.removeAttribute('src');
      } catch {}
      activeOffscreenTtsAudio = null;
    }
    if (activeOffscreenDetachDsp) {
      try { activeOffscreenDetachDsp(); } catch {}
      activeOffscreenDetachDsp = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function encodeFloat32ToWav16kBase64(floatSamples, inputRate) {
    const targetRate = 16000;
    const ratio = inputRate / targetRate;
    const outLen = Math.max(1, Math.floor(floatSamples.length / ratio));
    const pcm16 = new Int16Array(outLen);
    for (let i = 0; i < outLen; i++) {
      const idx = Math.min(floatSamples.length - 1, Math.floor(i * ratio));
      const s = Math.max(-1, Math.min(1, floatSamples[idx] || 0));
      pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    const dataBytes = pcm16.byteLength;
    const buf = new ArrayBuffer(44 + dataBytes);
    const view = new DataView(buf);
    const putStr = (off, s) => {
      for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
    };
    putStr(0, 'RIFF');
    view.setUint32(4, 36 + dataBytes, true);
    putStr(8, 'WAVE');
    putStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, targetRate, true);
    view.setUint32(28, targetRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    putStr(36, 'data');
    view.setUint32(40, dataBytes, true);
    new Uint8Array(buf, 44).set(new Uint8Array(pcm16.buffer));

    const u8 = new Uint8Array(buf);
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < u8.length; i += chunk) {
      bin += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function stopOffscreenTabCapture(tabId) {
    const key = Number(tabId);
    const entry = activeTabCaptures.get(key);
    if (!entry) return false;
    activeTabCaptures.delete(key);
    try {
      if (entry.processor) {
        entry.processor.onaudioprocess = null;
        entry.processor.disconnect();
      }
    } catch {}
    try { entry.source?.disconnect(); } catch {}
    try { entry.muteGain?.disconnect(); } catch {}
    try { entry.audioCtx?.close(); } catch {}
    try {
      entry.stream?.getTracks?.().forEach((t) => {
        try { t.stop(); } catch {}
      });
    } catch {}
    return true;
  }

  async function startOffscreenTabCapture(tabId, streamId) {
    const key = Number(tabId);
    stopOffscreenTabCapture(key);

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        mandatory: {
          chromeMediaSource: 'tab',
          chromeMediaSourceId: streamId
        }
      },
      video: false
    });

    const AudioCtx = self.AudioContext || self.webkitAudioContext;
    const audioCtx = new AudioCtx();
    const source = audioCtx.createMediaStreamSource(stream);

    // Play captured tab audio directly back to speakers so video audio is never muted!
    source.connect(audioCtx.destination);

    const processor = audioCtx.createScriptProcessor(4096, 1, 1);
    const muteGain = audioCtx.createGain();
    muteGain.gain.value = 0;
    source.connect(processor);
    processor.connect(muteGain);
    muteGain.connect(audioCtx.destination);

    const sampleRate = audioCtx.sampleRate || 48000;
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

    function flushSpeechSegment() {
      if (!activeChunks.length || voicedSamples < sampleRate * 0.32) {
        activeChunks = [];
        activeSamples = 0;
        voicedSamples = 0;
        trailingSilentSamples = 0;
        speaking = false;
        return;
      }
      const merged = new Float32Array(activeSamples);
      let off = 0;
      for (const c of activeChunks) {
        merged.set(c, off);
        off += c.length;
      }
      activeChunks = [];
      activeSamples = 0;
      voicedSamples = 0;
      trailingSilentSamples = 0;
      speaking = false;

      const wavBase64 = encodeFloat32ToWav16kBase64(merged, sampleRate);
      try {
        chrome.runtime.sendMessage({
          type: 'OFFSCREEN_TAB_AUDIO_CHUNK',
          tabId: key,
          wavBase64
        }, () => { void chrome.runtime.lastError; });
      } catch {}
    }

    processor.onaudioprocess = (ev) => {
      if (!activeTabCaptures.has(key)) return;
      const inp = ev.inputBuffer.getChannelData(0);
      const copy = new Float32Array(inp.length);
      copy.set(inp);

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
        flushSpeechSegment();
      }
    };

    const track = stream.getAudioTracks()[0];
    if (track) {
      track.addEventListener('ended', () => stopOffscreenTabCapture(key));
    }

    activeTabCaptures.set(key, { stream, audioCtx, source, processor, muteGain });
    return true;
  }

  /**
   * Plays synthesized Neural MP3 buffer inside Offscreen Document through the 6-Stage Web Audio API
   * Persona Formant/Timbre + Speaking Style EQ/Compressor chain!
   */
  async function playMasteredAudioInOffscreen({ audioBase64, voiceName = '', style = 'auto_context', rate = 1.0 }) {
    stopActiveOffscreenPlayback();
    const VS = globalThis.TeleCore?.VoiceStudio;
    if (!VS || !audioBase64) return { ok: false, error: 'Missing audio data' };
    const buf = VS.base64ToArrayBuffer(audioBase64);
    return new Promise((resolve) => {
      try {
        const blob = new Blob([buf], { type: 'audio/mpeg' });
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.__blobUrl = url;
        audio.preload = 'auto';
        audio.playbackRate = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
        activeOffscreenTtsAudio = audio;
        activeOffscreenDetachDsp = VS.attachPersonaMasteringToAudioElement
          ? VS.attachPersonaMasteringToAudioElement(audio, voiceName, style)
          : null;

        const finish = (ok, errMsg = '') => {
          if (activeOffscreenTtsAudio === audio) activeOffscreenTtsAudio = null;
          if (activeOffscreenDetachDsp) {
            try { activeOffscreenDetachDsp(); } catch {}
            activeOffscreenDetachDsp = null;
          }
          try { URL.revokeObjectURL(url); } catch {}
          resolve(ok ? { ok: true } : { ok: false, error: errMsg });
        };

        audio.onended = () => finish(true);
        audio.onerror = () => finish(false, 'Offscreen audio playback error');
        audio.play().catch((err) => finish(false, err?.message || 'Offscreen play blocked'));
      } catch (e) {
        resolve({ ok: false, error: e?.message || 'Offscreen audio exception' });
      }
    });
  }

  function speakWithOffscreenSpeechSynthesis({ text, locale = 'en-US', gender = 'female', rate = 1.0, pitch = 1.0 }) {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
        resolve({ ok: false, error: 'speechSynthesis unavailable' });
        return;
      }
      try {
        stopActiveOffscreenPlayback();
        const voices = window.speechSynthesis.getVoices?.() || [];
        const langPrefix = String(locale || 'en-US').slice(0, 2).toLowerCase();
        const langPool = voices.filter((v) => String(v.lang || '').toLowerCase().startsWith(langPrefix));
        const exactPool = langPool.filter((v) => String(v.lang || '').toLowerCase().replace('_', '-') === locale.toLowerCase());
        const pool = exactPool.length > 0 ? exactPool : langPool;

        const score = (v) => {
          const n = String(v.name || '');
          let sc = /Neural|Online|Natural/i.test(n) ? 80 : 0;
          if (gender === 'male' && /Andrew|Brian|Guy|Ryan|Thomas|William|NamMinh|An|Keita|InJoon|Yunxi|Henri|Conrad|Alvaro|Dmitry|Diego|Antonio|Niwat|Ardi|Hamed/i.test(n)) sc += 50;
          if (gender !== 'male' && /Ava|Emma|Aria|Jenny|Sonia|Libby|Natasha|HoaiMy|Linh|Nanami|SunHi|Xiaoxiao|Denise|Katja|Elvira|Elsa|Francisca|Premwadee|Gadis|Zariyah/i.test(n)) sc += 50;
          return sc;
        };
        pool.sort((a, b) => score(b) - score(a));

        const utter = new SpeechSynthesisUtterance(String(text));
        utter.lang = locale;
        if (pool[0]) utter.voice = pool[0];
        utter.rate = Math.max(0.55, Math.min(1.75, Number(rate) || 1.0));
        utter.pitch = Math.max(0.7, Math.min(1.35, Number(pitch) || 1.0));
        utter.onend = () => resolve({ ok: true });
        utter.onerror = () => resolve({ ok: false, error: 'speechSynthesis playback error' });
        window.speechSynthesis.speak(utter);
      } catch (e) {
        resolve({ ok: false, error: e?.message || 'speechSynthesis exception' });
      }
    });
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (!msg) return false;
    if (msg.type === 'OFFSCREEN_START_TAB_AUDIO_CAPTURE') {
      startOffscreenTabCapture(msg.tabId, msg.streamId)
        .then(() => sendResponse({ ok: true }))
        .catch((err) => sendResponse({ ok: false, error: err?.message || 'Offscreen tabCapture failed' }));
      return true;
    }
    if (msg.type === 'OFFSCREEN_STOP_TAB_AUDIO_CAPTURE') {
      if (msg.all) {
        for (const k of Array.from(activeTabCaptures.keys())) stopOffscreenTabCapture(k);
      } else {
        stopOffscreenTabCapture(msg.tabId);
      }
      sendResponse({ ok: true });
      return false;
    }
    if (msg.type === 'OFFSCREEN_STOP_TTS_PLAYBACK') {
      stopActiveOffscreenPlayback();
      sendResponse({ ok: true });
      return false;
    }
    if (msg.type === 'OFFSCREEN_PLAY_MASTERED_AUDIO') {
      playMasteredAudioInOffscreen(msg).then(sendResponse);
      return true;
    }
    if (msg.type === 'OFFSCREEN_OS_TTS_SPEAK') {
      speakWithOffscreenSpeechSynthesis(msg).then(sendResponse);
      return true;
    }
    if (msg.type === 'OFFSCREEN_CONCAT_MP3_BUFFERS') {
      try {
        const VS = globalThis.TeleCore?.VoiceStudio;
        const base64Chunks = Array.isArray(msg.chunksBase64) ? msg.chunksBase64 : [];
        const pauseBetweenMs = Number(msg.pauseBetweenMs) || 0;
        const parts = [];
        let total = 0;
        base64Chunks.forEach((b64, idx) => {
          const ab = VS.base64ToArrayBuffer(b64);
          const clean = VS.stripLeadingId3v2Bytes(ab, idx === 0);
          if (clean.byteLength > 0) {
            parts.push(clean);
            total += clean.byteLength;
            if (pauseBetweenMs >= 48 && idx < base64Chunks.length - 1) {
              const sil = VS.createMp3SilenceBytes(pauseBetweenMs);
              parts.push(sil);
              total += sil.byteLength;
            }
          }
        });
        const merged = new Uint8Array(total);
        let off = 0;
        for (const p of parts) {
          merged.set(p, off);
          off += p.byteLength;
        }
        sendResponse({ ok: true, audioBase64: VS.bytesToBase64(merged), byteLength: total });
      } catch (e) {
        sendResponse({ ok: false, error: e?.message || 'MP3 concat error' });
      }
      return false;
    }
    if (msg.type !== 'OFFSCREEN_NEURAL_TTS_SYNTHESIZE') return false;
    (async () => {
      try {
        const VS = globalThis.TeleCore?.VoiceStudio;
        if (!VS?.synthesizeEdgeNeuralDirect) {
          sendResponse({ ok: false, error: 'VoiceStudio unavailable in offscreen' });
          return;
        }
        const buf = await VS.synthesizeEdgeNeuralDirect({
          text: msg.text,
          voiceName: msg.voiceName,
          locale: msg.locale || '',
          rate: msg.rate,
          pitch: msg.pitch,
          style: msg.style,
          insertBreaks: msg.insertBreaks,
          strictVoiceConsistency: Boolean(msg.strictVoiceConsistency),
          handshakeTimeoutMs: 4500
        });
        if (!buf || !(buf.byteLength > 100)) {
          sendResponse({ ok: false, error: 'Empty Edge TTS stream' });
          return;
        }
        const audioBase64 = VS.bytesToBase64(new Uint8Array(buf));
        sendResponse({
          ok: true,
          audioBase64,
          mimeType: 'audio/mpeg',
          voiceName: msg.voiceName
        });
      } catch (err) {
        sendResponse({ ok: false, error: err?.message || 'Offscreen Neural TTS unavailable' });
      }
    })();
    return true;
  });
})();
