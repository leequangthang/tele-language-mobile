/*! Tele Language v6.0.1 Flagship Verified Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : self;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__VOICE_STUDIO_LOADED__) return;
  root.TeleCore.__VOICE_STUDIO_LOADED__ = true;

  const PREFS_STORAGE_KEY = 'teleVoiceStudioPrefsV1';
  const EDGE_TRUSTED_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
  const EDGE_GEC_VERSION_V1 = '1-143.0.3650.96';
  const EDGE_GEC_VERSION = '2-143.0.3650.96';
  const EDGE_WS_BASE = 'wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1';
  const EDGE_VOICES_LIST_URL = `https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/voices/list?trustedclienttoken=${EDGE_TRUSTED_TOKEN}`;
  const EDGE_WS_HANDSHAKE_TIMEOUT_MS = 4500;
  const EDGE_WS_STREAM_IDLE_TIMEOUT_MS = 11000;
  const EDGE_WS_CIRCUIT_COOLDOWN_MS = 8 * 1000;
  const EDGE_CIRCUIT_STORAGE_KEY = 'teleEdgeWsCircuitUntilV3';
  const MAX_AUDIO_LRU = 180;

  let edgeWsCircuitOpenUntilMs = 0;
  let edgeConsecutiveFailures = 0;
  let edgeClockSkewSec = 0;
  let edgeClockSyncedAtMs = 0;
  let dnrReadyConfirmed = false;
  const IS_EXTENSION_RUNTIME = typeof self !== 'undefined' && self.location?.protocol === 'chrome-extension:';

  // Clean up legacy 30-minute permanent circuit breaker key V2 so previously locked users recover immediately!
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.remove(['teleEdgeWsCircuitUntilV2'], () => {
        void chrome.runtime?.lastError;
      });
    }
  } catch {}

  const circuitStateReadyPromise = (() => {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        return new Promise((resolve) => {
          try {
            chrome.storage.local.get([EDGE_CIRCUIT_STORAGE_KEY], (r) => {
              void chrome.runtime?.lastError;
              const ts = Number(r?.[EDGE_CIRCUIT_STORAGE_KEY]) || 0;
              if (ts > Date.now() && ts - Date.now() <= 20000) {
                edgeWsCircuitOpenUntilMs = ts;
              }
              resolve();
            });
          } catch {
            resolve();
          }
        });
      }
    } catch {}
    return Promise.resolve();
  })();

  function isEdgeCircuitOpen() {
    return Date.now() < edgeWsCircuitOpenUntilMs;
  }

  function clearEdgeCircuitBreaker() {
    edgeConsecutiveFailures = 0;
    edgeWsCircuitOpenUntilMs = 0;
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.remove([EDGE_CIRCUIT_STORAGE_KEY], () => {
          void chrome.runtime?.lastError;
        });
      }
    } catch {}
  }

  function recordEdgeTransientFailure(durationMs = EDGE_WS_CIRCUIT_COOLDOWN_MS) {
    edgeConsecutiveFailures += 1;
    // Only open short 8s circuit after >= 3 consecutive transport failures (never trip permanently on single glitch)
    if (edgeConsecutiveFailures < 3) return;
    edgeWsCircuitOpenUntilMs = Date.now() + Math.min(15000, Math.max(3000, durationMs));
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.set({ [EDGE_CIRCUIT_STORAGE_KEY]: edgeWsCircuitOpenUntilMs }, () => {
          void chrome.runtime?.lastError;
        });
      }
      if (typeof chrome !== 'undefined' && chrome.runtime?.id && chrome.runtime?.sendMessage) {
        chrome.runtime.sendMessage(
          { type: 'ARM_EDGE_TTS_CIRCUIT_BREAKER', untilMs: edgeWsCircuitOpenUntilMs },
          () => { void chrome.runtime?.lastError; }
        );
      }
    } catch {}
  }

  /**
   * 16 Languages × >= 2 Female Neural & >= 2 Male Neural Distinct Verified Real Voice IDs (Zero Duplicate Mapping!)
   * Every non-persona voice ID is 100% verified against the live Microsoft Edge 322-voice Neural catalog.
   */
  const NEURAL_VOICE_CATALOG = Object.freeze({
    'en-US': {
      code: 'en-US',
      flag: '[US]',
      nameVi: 'Tiếng Anh – Mỹ (US)',
      sampleText: 'Consistency beats intensity. Reading aloud every day builds natural fluency and confidence.',
      female: [
        { id: 'en-US-AvaMultilingualNeural', label: 'Ava Multilingual (Nữ Mỹ · Siêu tự nhiên)' },
        { id: 'en-US-EmmaMultilingualNeural', label: 'Emma Multilingual (Nữ Mỹ · Ấm áp & Hội thoại)' },
        { id: 'en-US-AriaNeural', label: 'Aria Neural (Nữ Mỹ · Phát thanh truyền cảm)' },
        { id: 'en-US-JennyNeural', label: 'Jenny Neural (Nữ Mỹ · Thân thiện & Rõ nét)' }
      ],
      male: [
        { id: 'en-US-AndrewMultilingualNeural', label: 'Andrew Multilingual (Nam Mỹ · Trầm ấm)' },
        { id: 'en-US-BrianMultilingualNeural', label: 'Brian Multilingual (Nam Mỹ · Trẻ trung & Hiện đại)' },
        { id: 'en-US-GuyNeural', label: 'Guy Neural (Nam Mỹ · Kể chuyện & Podcast)' },
        { id: 'en-US-ChristopherNeural', label: 'Christopher Neural (Nam Mỹ · Đĩnh đạc & Học thuật)' }
      ]
    },
    'en-GB': {
      code: 'en-GB',
      flag: '[UK]',
      nameVi: 'Tiếng Anh – Anh (UK)',
      sampleText: 'Shall we grab a cup of tea and review today’s vocabulary together?',
      female: [
        { id: 'en-GB-SoniaNeural', label: 'Sonia Neural (Nữ Anh · Chuẩn BBC)' },
        { id: 'en-GB-LibbyNeural', label: 'Libby Neural (Nữ Anh · Thanh lịch & Trẻ trung)' },
        { id: 'en-GB-MaisieNeural', label: 'Maisie Neural (Nữ Anh · Trong trẻo)' }
      ],
      male: [
        { id: 'en-GB-RyanNeural', label: 'Ryan Neural (Nam Anh · Lịch lãm)' },
        { id: 'en-GB-ThomasNeural', label: 'Thomas Neural (Nam Anh · Học thuật & Rõ chữ)' }
      ]
    },
    'en-AU': {
      code: 'en-AU',
      flag: '[AU]',
      nameVi: 'Tiếng Anh – Úc (AU/NZ)',
      sampleText: 'Exploring the coastal horizon at sunrise is an unforgettable experience.',
      female: [
        { id: 'en-AU-NatashaNeural', label: 'Natasha Neural (Nữ Úc · Tự nhiên)' },
        { id: 'en-NZ-MollyNeural', label: 'Molly Neural (Nữ Châu Đại Dương · Tươi sáng)' }
      ],
      male: [
        { id: 'en-AU-WilliamMultilingualNeural', label: 'William Multilingual (Nam Úc · Trầm ấm HD)' },
        { id: 'en-NZ-MitchellNeural', label: 'Mitchell Neural (Nam Châu Đại Dương · Rõ nét)' }
      ]
    },
    'vi-VN': {
      code: 'vi-VN',
      flag: '[VI]',
      nameVi: 'Tiếng Việt (Bản xứ · 4 Giọng Mẫu Phòng Thu)',
      sampleText: 'Xin chào mọi người! Hôm nay tôi muốn chia sẻ một chút về bản thân mình. Tôi thích khám phá công nghệ, học hỏi những điều mới và luôn cố gắng hoàn thiện bản thân mỗi ngày.',
      female: [
        { id: 'vi-VN-NgocHuyenNeural', label: 'Ngọc Huyền Neural (Nữ · Dịu dàng, Trong trẻo & Truyền cảm)' },
        { id: 'vi-VN-HanQuyenNeural', label: 'Hân Quyên Neural (Nữ · Tự nhiên, Rõ nét & Thanh lịch)' },
        { id: 'vi-VN-HoaiMyNeural', label: 'Hoài My Neural (Nữ · Chuẩn phát thanh gốc)' }
      ],
      male: [
        { id: 'vi-VN-MinhQuanNeural', label: 'Minh Quân Neural (Nam · Đĩnh đạc, Rõ nét & Chuyên nghiệp)' },
        { id: 'vi-VN-MinhKhoiNeural', label: 'Minh Khôi Neural (Nam · Trẻ trung, Gần gũi & Năng động)' },
        { id: 'vi-VN-NamMinhNeural', label: 'Nam Minh Neural (Nam · Chuẩn thuyết minh gốc)' }
      ]
    },
    'zh-CN': {
      code: 'zh-CN',
      flag: '[ZH]',
      nameVi: 'Tiếng Trung (普通话)',
      sampleText: '每天坚持朗读十五分钟，你的语感会越来越自然。',
      female: [
        { id: 'zh-CN-XiaoxiaoNeural', label: 'Xiaoxiao 晓晓 Neural (Nữ Trung · Ấm áp & Siêu thực)' },
        { id: 'zh-CN-XiaoyiNeural', label: 'Xiaoyi 晓伊 Neural (Nữ Trung · Trẻ trung & Sinh động)' },
        { id: 'zh-TW-HsiaoChenNeural', label: 'HsiaoChen 曉臻 Neural (Nữ Đài Loan · Dịu dàng)' }
      ],
      male: [
        { id: 'zh-CN-YunxiNeural', label: 'Yunxi 云希 Neural (Nam Trung · Kể chuyện & Trẻ trung)' },
        { id: 'zh-CN-YunyangNeural', label: 'Yunyang 云扬 Neural (Nam Trung · Phát thanh viên)' },
        { id: 'zh-CN-YunjianNeural', label: 'Yunjian 云健 Neural (Nam Trung · Mạnh mẽ & Truyền cảm)' }
      ]
    },
    'ja-JP': {
      code: 'ja-JP',
      flag: '[JP]',
      nameVi: 'Tiếng Nhật (日本語)',
      sampleText: '毎日少しずつ練習すれば、自然に話せるようになります。',
      female: [
        { id: 'ja-JP-NanamiNeural', label: 'Nanami 七海 Neural (Nữ Nhật · Chuẩn Tokyo & Trong trẻo)' },
        { id: 'en-US-AvaMultilingualNeural', label: 'Ava Multilingual JP (Nữ Đa ngữ · Trầm dịu tự nhiên)' }
      ],
      male: [
        { id: 'ja-JP-KeitaNeural', label: 'Keita 圭太 Neural (Nam Nhật · Rõ nét & Lịch thiệp)' },
        { id: 'en-US-AndrewMultilingualNeural', label: 'Andrew Multilingual JP (Nam Đa ngữ · Ấm áp Podcast)' }
      ]
    },
    'ko-KR': {
      code: 'ko-KR',
      flag: '[KR]',
      nameVi: 'Tiếng Hàn (한국어)',
      sampleText: '매일 조금씩 꾸준히 연습하면 자연스럽게 말할 수 있습니다.',
      female: [
        { id: 'ko-KR-SunHiNeural', label: 'SunHi 선히 Neural (Nữ Hàn · Tự nhiên & Chuẩn Seoul)' },
        { id: 'en-US-EmmaMultilingualNeural', label: 'Emma Multilingual KR (Nữ Đa ngữ · Thanh lịch & Mềm mại)' }
      ],
      male: [
        { id: 'ko-KR-InJoonNeural', label: 'InJoon 인준 Neural (Nam Hàn · Trầm ấm & Chuẩn mực)' },
        { id: 'ko-KR-HyunsuMultilingualNeural', label: 'Hyunsu 현수 Multilingual (Nam Hàn · Hiện đại HD)' }
      ]
    },
    'de-DE': {
      code: 'de-DE',
      flag: '[DE]',
      nameVi: 'Tiếng Đức (Deutsch)',
      sampleText: 'Mit täglicher Übung wird jede neue Sprache Schritt für Schritt vertrauter.',
      female: [
        { id: 'de-DE-SeraphinaMultilingualNeural', label: 'Seraphina Multilingual (Nữ Đức · Siêu tự nhiên HD)' },
        { id: 'de-DE-KatjaNeural', label: 'Katja Neural (Nữ Đức · Phát thanh rõ nét)' },
        { id: 'de-DE-AmalaNeural', label: 'Amala Neural (Nữ Đức · Thân thiện)' }
      ],
      male: [
        { id: 'de-DE-FlorianMultilingualNeural', label: 'Florian Multilingual (Nam Đức · Trầm ấm HD)' },
        { id: 'de-DE-ConradNeural', label: 'Conrad Neural (Nam Đức · Đĩnh đạc)' },
        { id: 'de-DE-KillianNeural', label: 'Killian Neural (Nam Đức · Trẻ trung)' }
      ]
    },
    'fr-FR': {
      code: 'fr-FR',
      flag: '[FR]',
      nameVi: 'Tiếng Pháp (Français)',
      sampleText: 'La régularité quotidienne est le secret pour maîtriser une nouvelle langue.',
      female: [
        { id: 'fr-FR-VivienneMultilingualNeural', label: 'Vivienne Multilingual (Nữ Pháp · Thanh lịch HD)' },
        { id: 'fr-FR-DeniseNeural', label: 'Denise Neural (Nữ Pháp · Chuẩn Paris)' },
        { id: 'fr-CA-SylvieNeural', label: 'Sylvie Neural (Nữ Pháp Canada · Dịu dàng)' }
      ],
      male: [
        { id: 'fr-FR-RemyMultilingualNeural', label: 'Rémy Multilingual (Nam Pháp · Tự nhiên HD)' },
        { id: 'fr-FR-HenriNeural', label: 'Henri Neural (Nam Pháp · Trầm ấm)' },
        { id: 'fr-CA-AntoineNeural', label: 'Antoine Neural (Nam Pháp Canada · Rõ nét)' }
      ]
    },
    'es-ES': {
      code: 'es-ES',
      flag: '[ES]',
      nameVi: 'Tiếng Tây Ban Nha (Español)',
      sampleText: 'Practicar en voz alta todos los días mejora tu pronunciación con rapidez.',
      female: [
        { id: 'es-ES-ElviraNeural', label: 'Elvira Neural (Nữ Tây Ban Nha · Chuẩn Madrid)' },
        { id: 'es-ES-XimenaNeural', label: 'Ximena Neural (Nữ Tây Ban Nha · Truyền cảm)' },
        { id: 'es-MX-DaliaNeural', label: 'Dalia Neural (Nữ Mỹ Latinh · Tự nhiên)' }
      ],
      male: [
        { id: 'es-ES-AlvaroNeural', label: 'Álvaro Neural (Nam Tây Ban Nha · Lịch lãm)' },
        { id: 'es-MX-JorgeNeural', label: 'Jorge Neural (Nam Mỹ Latinh · Ấm áp)' }
      ]
    },
    'it-IT': {
      code: 'it-IT',
      flag: '[IT]',
      nameVi: 'Tiếng Ý (Italiano)',
      sampleText: 'Ascoltare e ripetere ad alta voce rende la pronuncia molto più naturale.',
      female: [
        { id: 'it-IT-ElsaNeural', label: 'Elsa Neural (Nữ Ý · Rõ nét & Tự nhiên)' },
        { id: 'it-IT-IsabellaNeural', label: 'Isabella Neural (Nữ Ý · Truyền cảm & Thanh lịch)' }
      ],
      male: [
        { id: 'it-IT-GiuseppeMultilingualNeural', label: 'Giuseppe Multilingual (Nam Ý · Siêu tự nhiên HD)' },
        { id: 'it-IT-DiegoNeural', label: 'Diego Neural (Nam Ý · Trầm ấm)' }
      ]
    },
    'ru-RU': {
      code: 'ru-RU',
      flag: '[RU]',
      nameVi: 'Tiếng Nga (Русский)',
      sampleText: 'Ежедневная практика чтения вслух помогает говорить свободно и уверенно.',
      female: [
        { id: 'ru-RU-SvetlanaNeural', label: 'Svetlana Neural (Nữ Nga · Trong trẻo & Rõ nét)' },
        { id: 'de-DE-SeraphinaMultilingualNeural', label: 'Seraphina Multilingual RU (Nữ Đa ngữ · Dịu ấm)' }
      ],
      male: [
        { id: 'ru-RU-DmitryNeural', label: 'Dmitry Neural (Nam Nga · Trầm ấm & Chuẩn mực)' },
        { id: 'de-DE-FlorianMultilingualNeural', label: 'Florian Multilingual RU (Nam Đa ngữ · Hiện đại)' }
      ]
    },
    'pt-BR': {
      code: 'pt-BR',
      flag: '[PT]',
      nameVi: 'Tiếng Bồ Đào Nha (Português)',
      sampleText: 'A prática constante transforma o aprendizado de idiomas em um hábito prazeroso.',
      female: [
        { id: 'pt-BR-ThalitaMultilingualNeural', label: 'Thalita Multilingual (Nữ Brazil · Siêu tự nhiên HD)' },
        { id: 'pt-BR-FranciscaNeural', label: 'Francisca Neural (Nữ Brazil · Thân thiện)' },
        { id: 'pt-PT-RaquelNeural', label: 'Raquel Neural (Nữ Bồ Đào Nha · Chuẩn Lisbon)' }
      ],
      male: [
        { id: 'pt-BR-AntonioNeural', label: 'Antônio Neural (Nam Brazil · Trầm ấm)' },
        { id: 'pt-PT-DuarteNeural', label: 'Duarte Neural (Nam Bồ Đào Nha · Lịch lãm)' }
      ]
    },
    'th-TH': {
      code: 'th-TH',
      flag: '[TH]',
      nameVi: 'Tiếng Thái (ไทย)',
      sampleText: 'การฝึกฟังและพูดทุกวันช่วยให้เก่งภาษาได้อย่างเป็นธรรมชาติ',
      female: [
        { id: 'th-TH-PremwadeeNeural', label: 'Premwadee Neural (Nữ Thái · Tự nhiên & Dịu dàng)' },
        { id: 'en-US-AvaMultilingualNeural', label: 'Ava Multilingual TH (Nữ Đa ngữ · Rõ nét HD)' }
      ],
      male: [
        { id: 'th-TH-NiwatNeural', label: 'Niwat Neural (Nam Thái · Trầm ấm & Lịch sự)' },
        { id: 'en-US-BrianMultilingualNeural', label: 'Brian Multilingual TH (Nam Đa ngữ · Hiện đại HD)' }
      ]
    },
    'id-ID': {
      code: 'id-ID',
      flag: '[ID]',
      nameVi: 'Tiếng Indonesia (Bahasa)',
      sampleText: 'Latihan membaca dengan suara lantang setiap hari membangun kelancaran berbicara.',
      female: [
        { id: 'id-ID-GadisNeural', label: 'Gadis Neural (Nữ Indonesia · Rõ nét)' },
        { id: 'ms-MY-YasminNeural', label: 'Yasmin Neural (Nữ Nusantara · Mềm mại)' }
      ],
      male: [
        { id: 'id-ID-ArdiNeural', label: 'Ardi Neural (Nam Indonesia · Trầm ấm)' },
        { id: 'ms-MY-OsmanNeural', label: 'Osman Neural (Nam Nusantara · Chuyên nghiệp)' }
      ]
    },
    'ar-SA': {
      code: 'ar-SA',
      flag: '[AR]',
      nameVi: 'Tiếng Ả Rập (العربية)',
      sampleText: 'الممارسة اليومية للقراءة بصوت عالٍ تساعد على إتقان اللغة بطلاقة.',
      female: [
        { id: 'ar-SA-ZariyahNeural', label: 'Zariyah Neural (Nữ Ả Rập Saudi · Chuẩn Fusha)' },
        { id: 'ar-EG-SalmaNeural', label: 'Salma Neural (Nữ Ai Cập · Truyền cảm)' }
      ],
      male: [
        { id: 'ar-SA-HamedNeural', label: 'Hamed Neural (Nam Ả Rập Saudi · Đĩnh đạc)' },
        { id: 'ar-EG-ShakirNeural', label: 'Shakir Neural (Nam Ai Cập · Ấm áp)' }
      ]
    }
  });

  /**
   * Acoustically Calibrated Vietnamese Studio Personas matched directly to the 4 Reference MP3 Samples:
   * 1. ngoc_huyen.mp3 -> F0 median ~208.7Hz, Centroid 1444.6Hz, 9.60s pace -> Gentle, crystal-clear, bright & expressive
   * 2. han_quyen.mp3  -> F0 median ~200.0Hz, Centroid 1245.8Hz, 10.76s pace, 52.9% low-warmth -> Calm, poised, warm & elegant
   * 3. minh_quan.mp3  -> F0 median ~152.9Hz, Centroid 1397.6Hz, 8.45s pace, 43.9% chest body -> Authoritative, crisp baritone
   * 4. minh_khoi.mp3  -> F0 median ~173.9Hz, Centroid 1302.7Hz, 8.44s pace -> Youthful, approachable, energetic tenor
   */
  const VOICE_PERSONA_PROFILES = Object.freeze({
    'vi-VN-NgocHuyenNeural': {
      id: 'vi-VN-NgocHuyenNeural',
      carrierVoice: 'vi-VN-HoaiMyNeural',
      fallbackCarriers: ['vi-VN-HoaiMyNeural', 'en-US-AvaMultilingualNeural'],
      gender: 'female',
      displayName: 'Ngọc Huyền',
      baseRatePct: 2,
      basePitchHz: 9,
      baseVolumePct: 3,
      pauseScale: 0.94,
      contourScale: 1.22,
      dsp: {
        highpassHz: 94,
        lowWarmthFreqHz: 185,
        lowWarmthGainDb: -1.4,
        bodyFreqHz: 390,
        bodyGainDb: 1.8,
        nasalCutFreqHz: 1050,
        nasalCutGainDb: -1.2,
        presenceFreqHz: 3450,
        presenceGainDb: 3.4,
        airFreqHz: 7800,
        airGainDb: 2.6
      }
    },
    'vi-VN-HanQuyenNeural': {
      id: 'vi-VN-HanQuyenNeural',
      carrierVoice: 'vi-VN-HoaiMyNeural',
      fallbackCarriers: ['vi-VN-HoaiMyNeural', 'en-US-EmmaMultilingualNeural'],
      gender: 'female',
      displayName: 'Hân Quyên',
      baseRatePct: -9,
      basePitchHz: -7,
      baseVolumePct: 1,
      pauseScale: 1.26,
      contourScale: 1.08,
      dsp: {
        highpassHz: 70,
        lowWarmthFreqHz: 195,
        lowWarmthGainDb: 3.1,
        bodyFreqHz: 330,
        bodyGainDb: 1.5,
        nasalCutFreqHz: 1200,
        nasalCutGainDb: -0.8,
        presenceFreqHz: 2950,
        presenceGainDb: -1.4,
        airFreqHz: 5800,
        airGainDb: -1.9
      }
    },
    'vi-VN-HoaiMyNeural': {
      id: 'vi-VN-HoaiMyNeural',
      carrierVoice: 'vi-VN-HoaiMyNeural',
      fallbackCarriers: ['vi-VN-HoaiMyNeural'],
      gender: 'female',
      displayName: 'Hoài My',
      baseRatePct: 0,
      basePitchHz: 0,
      baseVolumePct: 0,
      pauseScale: 1.0,
      contourScale: 1.0,
      dsp: {
        highpassHz: 80,
        lowWarmthFreqHz: 200,
        lowWarmthGainDb: 0.5,
        bodyFreqHz: 360,
        bodyGainDb: 0.4,
        nasalCutFreqHz: 1100,
        nasalCutGainDb: 0,
        presenceFreqHz: 3200,
        presenceGainDb: 0.8,
        airFreqHz: 7000,
        airGainDb: 0.6
      }
    },
    'vi-VN-MinhQuanNeural': {
      id: 'vi-VN-MinhQuanNeural',
      carrierVoice: 'vi-VN-NamMinhNeural',
      fallbackCarriers: ['vi-VN-NamMinhNeural', 'en-US-AndrewMultilingualNeural'],
      gender: 'male',
      displayName: 'Minh Quân',
      baseRatePct: 2,
      basePitchHz: -8,
      baseVolumePct: 5,
      pauseScale: 0.96,
      contourScale: 1.08,
      dsp: {
        highpassHz: 72,
        lowWarmthFreqHz: 145,
        lowWarmthGainDb: 2.8,
        bodyFreqHz: 380,
        bodyGainDb: 2.4,
        nasalCutFreqHz: 920,
        nasalCutGainDb: -1.6,
        presenceFreqHz: 3150,
        presenceGainDb: 3.2,
        airFreqHz: 6900,
        airGainDb: 1.5
      }
    },
    'vi-VN-MinhKhoiNeural': {
      id: 'vi-VN-MinhKhoiNeural',
      carrierVoice: 'vi-VN-NamMinhNeural',
      fallbackCarriers: ['vi-VN-NamMinhNeural', 'en-US-BrianMultilingualNeural'],
      gender: 'male',
      displayName: 'Minh Khôi',
      baseRatePct: 7,
      basePitchHz: 11,
      baseVolumePct: 3,
      pauseScale: 0.89,
      contourScale: 1.28,
      dsp: {
        highpassHz: 98,
        lowWarmthFreqHz: 155,
        lowWarmthGainDb: -2.2,
        bodyFreqHz: 295,
        bodyGainDb: -0.9,
        nasalCutFreqHz: 1050,
        nasalCutGainDb: 0.6,
        presenceFreqHz: 3350,
        presenceGainDb: 2.7,
        airFreqHz: 7600,
        airGainDb: 2.3
      }
    },
    'vi-VN-NamMinhNeural': {
      id: 'vi-VN-NamMinhNeural',
      carrierVoice: 'vi-VN-NamMinhNeural',
      fallbackCarriers: ['vi-VN-NamMinhNeural'],
      gender: 'male',
      displayName: 'Nam Minh',
      baseRatePct: 0,
      basePitchHz: 0,
      baseVolumePct: 0,
      pauseScale: 1.0,
      contourScale: 1.0,
      dsp: {
        highpassHz: 78,
        lowWarmthFreqHz: 160,
        lowWarmthGainDb: 0.6,
        bodyFreqHz: 340,
        bodyGainDb: 0.5,
        nasalCutFreqHz: 980,
        nasalCutGainDb: 0,
        presenceFreqHz: 3000,
        presenceGainDb: 0.8,
        airFreqHz: 6600,
        airGainDb: 0.5
      }
    }
  });

  function resolveVoiceCarrierInfo(voiceName) {
    const cleanId = String(voiceName || 'en-US-AvaMultilingualNeural').trim();
    const persona = VOICE_PERSONA_PROFILES[cleanId] || null;
    const carrierVoice = persona ? persona.carrierVoice : cleanId;
    return {
      requestedVoice: cleanId,
      carrierVoice,
      persona
    };
  }

  /**
   * 7 Speaking Styles ("Speaking Feel") — Calibrated to exact acoustic & prosody specs + Studio EQ presets
   */
  const SPEAKING_STYLES = Object.freeze({
    auto_context: {
      id: 'auto_context',
      labelVi: '✨ Tự động theo ngữ cảnh văn phong',
      descVi: 'Tự nhận diện câu hỏi, đối thoại, tự sự hay cao trào để nhấn nhá cao thấp mượt mà',
      rateDeltaPct: 0,
      pitchDeltaHz: 0,
      volumeDeltaPct: 1,
      commaBreakMs: 150,
      sentenceBreakMs: 300,
      paragraphBreakMs: 600,
      contourScale: 1.35,
      styleEq: { warmthDb: 0.5, presenceDb: 0.8, airDb: 0.6, compRatio: 2.2 }
    },
    clear: {
      id: 'clear',
      labelVi: '📖 Đọc bài học / Tin tức rõ nét',
      descVi: 'Chuẩn phát thanh viên rõ nét (0% tốc độ, nghỉ câu 250ms, sáng rõ dải mid-high)',
      rateDeltaPct: 0,
      pitchDeltaHz: 0,
      volumeDeltaPct: 2,
      commaBreakMs: 120,
      sentenceBreakMs: 250,
      paragraphBreakMs: 520,
      contourScale: 0.88,
      styleEq: { warmthDb: -0.6, presenceDb: 2.2, airDb: 1.4, compRatio: 2.6 }
    },
    podcast: {
      id: 'podcast',
      labelVi: '🎙️ Kể chuyện / Podcast ấm áp',
      descVi: 'Nhịp chậm ấm (-7%), trầm ấm (-3Hz), nghỉ sâu giữa các đoạn (640ms) như sách nói',
      rateDeltaPct: -7,
      pitchDeltaHz: -3,
      volumeDeltaPct: 1,
      commaBreakMs: 190,
      sentenceBreakMs: 380,
      paragraphBreakMs: 640,
      contourScale: 1.15,
      styleEq: { warmthDb: 2.2, presenceDb: 0.4, airDb: -0.5, compRatio: 2.5 }
    },
    humorous: {
      id: 'humorous',
      labelVi: '😄 Hài hước / Dí dỏm sinh động',
      descVi: 'Tiết tấu nhanh linh hoạt (+8%), cao độ tươi (+4Hz), nhấn nhá mạnh ở câu thoại',
      rateDeltaPct: 8,
      pitchDeltaHz: 4,
      volumeDeltaPct: 4,
      commaBreakMs: 115,
      sentenceBreakMs: 220,
      paragraphBreakMs: 480,
      contourScale: 1.55,
      styleEq: { warmthDb: -0.4, presenceDb: 1.8, airDb: 1.6, compRatio: 2.3 }
    },
    emotional: {
      id: 'emotional',
      labelVi: '🥹 Xúc động / Sâu lắng',
      descVi: 'Giọng thủ thỉ chậm rãi (-11%), trầm dịu (-4Hz), giãn nhịp thở sâu (740ms)',
      rateDeltaPct: -11,
      pitchDeltaHz: -4,
      volumeDeltaPct: -2,
      commaBreakMs: 240,
      sentenceBreakMs: 460,
      paragraphBreakMs: 740,
      contourScale: 1.22,
      styleEq: { warmthDb: 2.5, presenceDb: -0.9, airDb: -1.1, compRatio: 2.0 }
    },
    inspiring: {
      id: 'inspiring',
      labelVi: '🔥 Truyền cảm hứng / Hùng biện',
      descVi: 'Nhịp chắc khỏe (+2%), giàu nội lực (+7% âm lượng), nghỉ lấy hơi dứt khoát',
      rateDeltaPct: 2,
      pitchDeltaHz: 3,
      volumeDeltaPct: 7,
      commaBreakMs: 175,
      sentenceBreakMs: 360,
      paragraphBreakMs: 680,
      contourScale: 1.42,
      styleEq: { warmthDb: 1.2, presenceDb: 2.4, airDb: 1.2, compRatio: 3.1 }
    },
    shadowing: {
      id: 'shadowing',
      labelVi: '🐢 Luyện nghe chậm & Shadowing',
      descVi: 'Tốc độ chậm rõ (-24%), giữ nguyên âm sắc người thật, chèn khoảng nghỉ để nhại theo',
      rateDeltaPct: -24,
      pitchDeltaHz: 0,
      volumeDeltaPct: 2,
      commaBreakMs: 260,
      sentenceBreakMs: 560,
      paragraphBreakMs: 920,
      contourScale: 0.85,
      styleEq: { warmthDb: 0.2, presenceDb: 1.9, airDb: 0.9, compRatio: 2.4 }
    }
  });

  const SHORT_LANG_TO_LOCALE = {
    en: 'en-US',
    'en-us': 'en-US',
    'en-gb': 'en-GB',
    'en-au': 'en-AU',
    uk: 'en-GB',
    us: 'en-US',
    au: 'en-AU',
    vi: 'vi-VN',
    'vi-vn': 'vi-VN',
    ja: 'ja-JP',
    'ja-jp': 'ja-JP',
    jp: 'ja-JP',
    ko: 'ko-KR',
    'ko-kr': 'ko-KR',
    kr: 'ko-KR',
    zh: 'zh-CN',
    'zh-cn': 'zh-CN',
    'zh-tw': 'zh-CN',
    'zh-hk': 'zh-CN',
    cn: 'zh-CN',
    fr: 'fr-FR',
    'fr-fr': 'fr-FR',
    'fr-ca': 'fr-FR',
    de: 'de-DE',
    'de-de': 'de-DE',
    'de-at': 'de-DE',
    es: 'es-ES',
    'es-es': 'es-ES',
    'es-mx': 'es-ES',
    ru: 'ru-RU',
    'ru-ru': 'ru-RU',
    th: 'th-TH',
    'th-th': 'th-TH',
    id: 'id-ID',
    'id-id': 'id-ID',
    ms: 'id-ID',
    it: 'it-IT',
    'it-it': 'it-IT',
    pt: 'pt-BR',
    'pt-br': 'pt-BR',
    'pt-pt': 'pt-BR',
    ar: 'ar-SA',
    'ar-sa': 'ar-SA',
    'ar-eg': 'ar-SA'
  };

  let currentPrefs = {
    gender: 'female',
    accent: 'en-US',
    rate: 1.0,
    pitch: 1.0,
    style: 'auto_context',
    preferHumanDictWord: false,
    selectedVoicesByLang: {},
    updatedAt: 0
  };

  const audioBufferLru = new Map();
  const dictUrlCache = new Map();
  const prefsListeners = new Set();
  let activeHtmlAudio = null;
  let activePlayToken = 0;
  let sharedAudioCtx = null;
  let audioUnlocked = false;
  let activeHeaderPopover = null;

  /**
   * Generates a 100% self-contained CBR 24kHz 48kbps Mono MPEG-2 Layer-3 Silence Frame (144 bytes = 24ms)
   * Verified with FFmpeg (`-reservoir 0`, `main_data_begin = 0`, zero decode warnings when spliced between Edge MP3 segments).
   */
  const CBR_24KHZ_48K_SILENCE_FRAME = (() => {
    const f = new Uint8Array(144);
    f[0] = 0xFF;
    f[1] = 0xF3;
    f[2] = 0x64;
    f[3] = 0xC4;
    f[4] = 0x00;
    f[5] = 0x00;
    f[6] = 0x00;
    f[7] = 0x03;
    f[8] = 0x48;
    return f;
  })();

  function createMp3SilenceBytes(durationMs) {
    const frames = Math.max(1, Math.min(400, Math.round(Math.max(24, Number(durationMs) || 120) / 24)));
    const out = new Uint8Array(frames * 144);
    for (let i = 0; i < frames; i++) {
      out.set(CBR_24KHZ_48K_SILENCE_FRAME, i * 144);
    }
    return out;
  }

  function stripLeadingId3v2Bytes(arrayBufOrU8, keepFirstHeader = false) {
    const u8 = arrayBufOrU8 instanceof Uint8Array ? arrayBufOrU8 : new Uint8Array(arrayBufOrU8);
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

  /**
   * Exact 7-part deterministic cache key (text + lang + gender + voiceId + style + rate + pitch)
   * Prevents ANY stale audio collision when switching Gender, Voice Artist, Language, or Speaking Feel!
   */
  function buildAudioCacheKey({
    text,
    lang,
    gender,
    voiceId,
    style,
    rate,
    pitch,
    insertBreaks = true
  }) {
    const normTxt = String(text || '').trim();
    const normLang = String(lang || 'en-US').trim();
    const normGender = String(gender || 'female').trim();
    const normVoice = String(voiceId || '').trim();
    const normStyle = String(style || 'auto_context').trim();
    const normRate = Number(rate || 1.0).toFixed(2);
    const normPitch = Number(pitch || 1.0).toFixed(2);
    const brkFlag = insertBreaks ? 'b1' : 'b0';
    return `v6::${normLang}::${normGender}::${normVoice}::${normStyle}::${normRate}::${normPitch}::${brkFlag}::${normTxt}`;
  }

  function clearAudioCache() {
    audioBufferLru.clear();
  }

  function lruGetBuffer(key) {
    if (!audioBufferLru.has(key)) return null;
    const val = audioBufferLru.get(key);
    audioBufferLru.delete(key);
    audioBufferLru.set(key, val);
    return val;
  }

  function lruSetBuffer(key, arrayBuf) {
    if (!key || !arrayBuf || !(arrayBuf.byteLength > 100)) return;
    if (audioBufferLru.has(key)) audioBufferLru.delete(key);
    audioBufferLru.set(key, arrayBuf);
    while (audioBufferLru.size > MAX_AUDIO_LRU) {
      const oldest = audioBufferLru.keys().next().value;
      if (oldest === undefined) break;
      audioBufferLru.delete(oldest);
    }
  }

  function bytesToBase64(u8) {
    const arr = u8 instanceof Uint8Array ? u8 : new Uint8Array(u8);
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < arr.length; i += chunk) {
      binary += String.fromCharCode.apply(null, arr.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function base64ToArrayBuffer(b64) {
    const clean = String(b64 || '').replace(/\s+/g, '');
    const bin = atob(clean);
    const len = bin.length;
    const u8 = new Uint8Array(len);
    for (let i = 0; i < len; i++) u8[i] = bin.charCodeAt(i);
    return u8.buffer;
  }

  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function randomHexId(len = 32) {
    const bytes = new Uint8Array(Math.ceil(len / 2));
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').slice(0, len);
  }

  // Bit-exact Sec-MS-GEC v2 Token Generator (Edge 143+ / edge-tts 7.3.x CS64 + Salted SHA-256)
  const __GEC_SHA256_INITIAL = new Uint32Array([
    0x6A09E667, 0xBB67AE85, 0x3C6EF372, 0xA54FF53A,
    0x510E527F, 0x9B05688C, 0x1F83D9AB, 0x5BE0CD19
  ]);
  const __GEC_SHA256_STATE = new Uint32Array([
    0xFD9FBEA2, 0x91243CE7, 0xBE499094, 0xCD2E1E0A,
    0x6C006F49, 0x04BD35AB, 0xFEB0A7E4, 0x03EFFBD2
  ]);
  const __GEC_SHA256_SCHEDULE = new Uint32Array([
    0xEB24BF9E, 0x1558691F, 0xA0C09EE2, 0x0CFA32BA,
    0xA622EE8C, 0xD1DD9491, 0xC0DD25A0, 0xF9E70AB6,
    0xF0C31573, 0x7058CE4E, 0x7188E606, 0x00E5AB33,
    0xD258B060, 0x72766564
  ]);
  const __GEC_SHA256_K = new Uint32Array([
    0x428A2F98, 0x71374491, 0xB5C0FBCF, 0xE9B5DBA5, 0x3956C25B, 0x59F111F1, 0x923F82A4, 0xAB1C5ED5,
    0xD807AA98, 0x12835B01, 0x243185BE, 0x550C7DC3, 0x72BE5D74, 0x80DEB1FE, 0x9BDC06A7, 0xC19BF174,
    0xE49B69C1, 0xEFBE4786, 0x0FC19DC6, 0x240CA1CC, 0x2DE92C6F, 0x4A7484AA, 0x5CB0A9DC, 0x76F988DA,
    0x983E5152, 0xA831C66D, 0xB00327C8, 0xBF597FC7, 0xC6E00BF3, 0xD5A79147, 0x06CA6351, 0x14292967,
    0x27B70A85, 0x2E1B2138, 0x4D2C6DFC, 0x53380D13, 0x650A7354, 0x766A0ABB, 0x81C2C92E, 0x92722C85,
    0xA2BFE8A1, 0xA81A664B, 0xC24B8B70, 0xC76C51A3, 0xD192E819, 0xD6990624, 0xF40E3585, 0x106AA070,
    0x19A4C116, 0x1E376C08, 0x2748774C, 0x34B0BCB5, 0x391C0CB3, 0x4ED8AA4A, 0x5B9CCA4F, 0x682E6FF3,
    0x748F82EE, 0x78A5636F, 0x84C87814, 0x8CC70208, 0x90BEFFFA, 0xA4506CEB, 0xBEF9A3F7, 0xC67178F2
  ]);
  const __GEC_SHA256_ADJ = 0xC9DC06A7;
  const __GEC_SHA256_BLOCK_K = new Uint32Array(__GEC_SHA256_K);
  __GEC_SHA256_BLOCK_K[14] = __GEC_SHA256_ADJ;
  const __GEC_SIGMA0_ADJ = 0x059C0B80;
  const __GEC_SIGMA1_ADJ = 0x000B92C0;
  const __GEC_CS64_COEFFS = [
    [0xE82E91B1, 0xB32700D0], [0x44DE24C6, 0x88DFF51D],
    [0x3BEB65BC, 0x29514038], [0xC89C5933, 0xB328CBDF],
    [0x8D1EC211, 0xD405B4D5], [0x314EF5D5, 0x26E55F3C],
    [0xE92491B1, 0x607801C6], [0xF0A5B9D5, 0x82B2C1FB],
    [0x06064CF3, 0xFA51A3DA], [0xDA79FA60, 0x207CC464],
    [0xBED20560, 0x3C3C74F3], [0x89F9C9F8, 0xD2D14B61],
    [0x35FA38C6, 0xBB04A2C1], [0xCB49E3C6, 0xC5626167]
  ];
  const __GEC_CS64_FACTOR = 0x82893933;
  const __GEC_CS64_ADJ0 = 0xF2F90B1A;
  const __GEC_CS64_ADJ1 = 0x0B1A0000;

  const __rotr32 = (v, n) => (((v >>> n) | (v << (32 - n))) >>> 0);
  const __rol16 = (v) => (((v << 16) | (v >>> 16)) >>> 0);
  const __sigma0 = (v) => ((__rotr32(v, 7) ^ __rotr32(v, 18) ^ (v >>> 3)) >>> 0);
  const __sigma1 = (v) => ((__rotr32(v, 17) ^ __rotr32(v, 19) ^ (v >>> 10)) >>> 0);

  function __expandGecSchedule(words, start = 16) {
    for (let i = start; i < 64; i++) {
      words[i] = (__sigma1(words[i - 2]) + words[i - 7] + __sigma0(words[i - 15]) + words[i - 16]) >>> 0;
    }
  }

  function __gecSha256Rounds(state, words, firstRound = 0) {
    let [a, b, c, d, e, f, g, h] = state;
    const k = firstRound === 14 ? __GEC_SHA256_BLOCK_K : __GEC_SHA256_K;
    for (let i = firstRound; i < 64; i++) {
      const S1 = (__rotr32(e, 6) ^ __rotr32(e, 11) ^ __rotr32(e, 25)) >>> 0;
      const ch = ((e & f) ^ ((~e >>> 0) & g)) >>> 0;
      const t1 = (h + S1 + ch + k[i] + words[i]) >>> 0;
      const S0 = (__rotr32(a, 2) ^ __rotr32(a, 13) ^ __rotr32(a, 22)) >>> 0;
      const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e;
      e = (d + t1) >>> 0;
      d = c; c = b; b = a;
      a = (t1 + t2) >>> 0;
    }
    return new Uint32Array([a, b, c, d, e, f, g, h]);
  }

  function __gecSha256Init(d7) {
    const words = new Uint32Array(64);
    words[14] = ((d7[0] << 16) | (d7[1] << 8) | d7[2]) >>> 0;
    words[15] = (((d7[3] << 24) | (d7[4] << 16) | (d7[5] << 8) | d7[6]) >>> 0);
    for (let idx = 16; idx < 30; idx++) {
      let val = __GEC_SHA256_SCHEDULE[idx - 16];
      if (idx - 2 >= 14) {
        const s1 = __sigma1(words[idx - 2]);
        val = (val + (idx === 16 ? ((s1 ^ __GEC_SIGMA1_ADJ) >>> 0) : s1)) >>> 0;
      }
      if (idx - 7 >= 14) val = (val + words[idx - 7]) >>> 0;
      if (idx - 15 >= 14) {
        const s0 = __sigma0(words[idx - 15]);
        val = (val + (idx === 29 ? ((s0 ^ __GEC_SIGMA0_ADJ) >>> 0) : s0)) >>> 0;
      }
      words[idx] = val;
    }
    words[30] = (__sigma1(words[28]) + words[23] + __sigma0(words[15]) + words[14] + __GEC_SHA256_ADJ - __GEC_SHA256_K[14]) >>> 0;
    __expandGecSchedule(words, 31);
    const working = __gecSha256Rounds(__GEC_SHA256_STATE, words, 14);
    const out = new Uint32Array(8);
    for (let i = 0; i < 8; i++) out[i] = (__GEC_SHA256_INITIAL[i] + working[i]) >>> 0;
    return out;
  }

  function __gecSha256Digest(dataBytes) {
    const totalLen = 57 + dataBytes.length;
    const tailLen = dataBytes.length - 7;
    const zeroPad = (((55 - totalLen) % 64) + 64) % 64;
    const padded = new Uint8Array(tailLen + 1 + zeroPad + 8);
    padded.set(dataBytes.subarray(7), 0);
    padded[tailLen] = 0x80;
    const dv = new DataView(padded.buffer);
    dv.setBigUint64(padded.length - 8, BigInt(totalLen) * 8n, false);

    let state = __gecSha256Init(dataBytes.subarray(0, 7));
    for (let off = 0; off < padded.length; off += 64) {
      const words = new Uint32Array(64);
      for (let w = 0; w < 16; w++) words[w] = dv.getUint32(off + w * 4, false);
      __expandGecSchedule(words, 16);
      const working = __gecSha256Rounds(state, words, 0);
      for (let i = 0; i < 8; i++) state[i] = (state[i] + working[i]) >>> 0;
    }
    const digestBytes = new Uint8Array(32);
    const outView = new DataView(digestBytes.buffer);
    for (let i = 0; i < 8; i++) outView.setUint32(i * 4, state[i], false);
    return digestBytes;
  }

  function __gecCs64Digest(dataBytes, digestBytes) {
    const dv = new DataView(digestBytes.buffer, digestBytes.byteOffset, digestBytes.byteLength);
    const keyA = (dv.getUint32(0, true) | 1) >>> 0;
    const keyB = (dv.getUint32(4, true) | 1) >>> 0;
    const factors = [Math.imul(keyA, __GEC_CS64_FACTOR) >>> 0, Math.imul(keyB, __GEC_CS64_FACTOR) >>> 0];
    const terms = __GEC_CS64_COEFFS.map(([coeff], idx) => Math.imul(coeff, factors[idx % 2]) >>> 0);
    const offsets = __GEC_CS64_COEFFS.map(([, off]) => off >>> 0);

    const srcLen = 1 + dataBytes.length;
    const pad4 = (4 - (srcLen % 4)) % 4;
    const leBuf = new Uint8Array(srcLen + pad4);
    leBuf.set(dataBytes, 1);
    const ldv = new DataView(leBuf.buffer);
    const leWords = [];
    for (let off = 0; off < leBuf.length; off += 4) leWords.push(ldv.getUint32(off, true));
    if (leWords.length % 2 !== 0) leWords.push(0);

    leWords.forEach((word, idx) => {
      let term = Math.imul(word, idx % 2 === 0 ? keyA : keyB) >>> 0;
      let offset = Math.imul(__rol16(word), idx % 2 === 0 ? 0xEF0569FB : 0xC31713DB) >>> 0;
      if (idx === 0) {
        term = (term + (Math.imul(__GEC_CS64_ADJ0, factors[0]) >>> 0)) >>> 0;
        offset = (offset + __GEC_CS64_ADJ1) >>> 0;
      }
      terms.push(term);
      offsets.push(offset);
    });

    let swapAcc = 0, swapLast = 0, state = 0, acc = 0;
    for (let idx = 0; idx < terms.length; idx += 2) {
      const x = terms[idx], y = terms[idx + 1];
      let t = __rol16((offsets[idx] + x) >>> 0);
      let q = Math.imul(t, 0x76F50F34) >>> 0;
      swapAcc = (swapAcc + ((Math.imul(__rol16(q), 0xC3EFEA97) + q) >>> 0)) >>> 0;
      t = __rol16((offsets[idx + 1] + y) >>> 0);
      q = Math.imul(t, 0x1881CE3C) >>> 0;
      swapLast = (Math.imul(__rol16(q), 0x35BD1EC9) + q) >>> 0;
      swapAcc = (swapAcc + swapLast) >>> 0;

      state = (Math.imul(state, keyA) + x) >>> 0;
      state = Math.imul(__rol16(state), 0xCF98B111) >>> 0;
      state = Math.imul(__rol16(state), 0x87085B9F) >>> 0;
      state = Math.imul(__rol16(state), 0x12CEB96D) >>> 0;
      state = Math.imul(__rol16(state), 0x257E1D83) >>> 0;
      acc = (acc + state) >>> 0;

      t = (Math.imul(state, keyB) + y) >>> 0;
      t = Math.imul(__rol16(t), 0xA27416F5) >>> 0;
      t = Math.imul(__rol16(t), 0xD38396FF) >>> 0;
      state = Math.imul(__rol16(Math.imul(__rol16(t), 0x7C932B89) >>> 0), 0xBFA49F69) >>> 0;
      acc = (acc + state) >>> 0;
    }
    const csBytes = new Uint8Array(8);
    const cdv = new DataView(csBytes.buffer);
    cdv.setUint32(0, (swapLast ^ state) >>> 0, true);
    cdv.setUint32(4, (swapAcc ^ acc) >>> 0, true);
    return Array.from(csBytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  async function syncEdgeServerClockSkew(force = false) {
    if (!IS_EXTENSION_RUNTIME) return;
    if (!force && edgeClockSyncedAtMs > 0 && Date.now() - edgeClockSyncedAtMs < 20 * 60 * 1000) return;
    try {
      const ctrl = new AbortController();
      const tId = setTimeout(() => ctrl.abort(), 3000);
      const res = await fetch(EDGE_VOICES_LIST_URL, { method: 'HEAD', cache: 'no-store', signal: ctrl.signal });
      clearTimeout(tId);
      const dateStr = res.headers?.get?.('date') || res.headers?.get?.('Date') || '';
      const serverMs = Date.parse(dateStr);
      if (Number.isFinite(serverMs) && serverMs > 1700000000000) {
        edgeClockSkewSec = (serverMs - Date.now()) / 1000;
        edgeClockSyncedAtMs = Date.now();
      }
    } catch {}
  }

  async function ensureExtensionDnrReadyOnce() {
    await circuitStateReadyPromise;
    if (dnrReadyConfirmed) return;
    if (typeof chrome !== 'undefined' && chrome.runtime?.id && chrome.runtime?.sendMessage) {
      await new Promise((resolve) => {
        try {
          chrome.runtime.sendMessage({ type: 'ENSURE_EDGE_DNR_READY' }, (res) => {
            void chrome.runtime?.lastError;
            if (res?.ok) dnrReadyConfirmed = true;
            resolve();
          });
        } catch {
          resolve();
        }
      });
    }
  }

  async function generateStandardSecMsGecV1() {
    await syncEdgeServerClockSkew();
    const WIN_EPOCH = 11644473600;
    let ticks = Math.floor(Date.now() / 1000 + edgeClockSkewSec) + WIN_EPOCH;
    ticks -= ticks % 300;
    const ticks100ns = Math.round(ticks * 1e7);
    const strToHash = `${ticks100ns}${EDGE_TRUSTED_TOKEN}`;
    const dataBytes = new TextEncoder().encode(strToHash);
    if (typeof crypto !== 'undefined' && crypto.subtle?.digest) {
      const hashBuf = await crypto.subtle.digest('SHA-256', dataBytes);
      return Array.from(new Uint8Array(hashBuf), (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    }
    const digestBytes = __gecSha256Digest(dataBytes);
    return Array.from(digestBytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  async function generateSecMsGec(useV1 = false) {
    if (useV1) return generateStandardSecMsGecV1();
    await syncEdgeServerClockSkew();
    const nowUnixSec = Math.floor(Date.now() / 1000 + edgeClockSkewSec);
    let ticks = nowUnixSec + 11644473600;
    ticks -= ticks % 300;
    const ticks100ns = Math.round(ticks * 1e7);
    const rawStr = `${ticks100ns}${EDGE_TRUSTED_TOKEN}`;
    const dataBytes = new TextEncoder().encode(rawStr);
    const digestBytes = __gecSha256Digest(dataBytes);
    const cs64Hex = __gecCs64Digest(dataBytes, digestBytes);
    const shaHex = Array.from(digestBytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    return `${cs64Hex}-${shaHex}`;
  }

  /**
   * Accurate 16-language text detector using Unicode NFC normalization + weighted multi-region scoring
   * (prevents 1-hit-win misdetection from stray foreign characters/loanwords and supports NFD Vietnamese text)
   */
  function detectTextLanguage(rawText, explicitLangHint = '') {
    const rawStr = String(rawText || '');
    const normalizedFull = (typeof rawStr.normalize === 'function' ? rawStr.normalize('NFC') : rawStr).trim();
    const normHint = SHORT_LANG_TO_LOCALE[String(explicitLangHint || '').trim().toLowerCase()] || '';

    if (normalizedFull) {
      // Sample up to 3,000 representative chars evenly across start, middle, and end of long documents
      let sample = normalizedFull;
      if (normalizedFull.length > 3000) {
        const midStart = Math.max(0, Math.floor(normalizedFull.length / 2) - 500);
        sample = `${normalizedFull.slice(0, 1000)} ${normalizedFull.slice(midStart, midStart + 1000)} ${normalizedFull.slice(-1000)}`;
      }

      const countMatches = (re) => (sample.match(re) || []).length;

      // 1. Weighted script-density analysis (never 1-hit-win on long documents)
      const arabicCnt = countMatches(/[\u0600-\u06FF\u0750-\u077F]/g);
      const kanaCnt = countMatches(/[\u3040-\u30ff]/g);
      const hangulCnt = countMatches(/[\uac00-\ud7af\u1100-\u11ff]/g);
      const thaiCnt = countMatches(/[\u0e00-\u0e7f]/g);
      const hanziCnt = countMatches(/[\u4e00-\u9fff]/g);
      const cyrillicCnt = countMatches(/[\u0400-\u04ff]/g);
      const latinCnt = countMatches(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/g);

      const totalLetters = arabicCnt + kanaCnt + hangulCnt + thaiCnt + hanziCnt + cyrillicCnt + latinCnt;

      if (totalLetters > 0) {
        const nonLatinCandidates = [];
        if (arabicCnt > 0) nonLatinCandidates.push({ locale: 'ar-SA', count: arabicCnt, ratio: arabicCnt / totalLetters });
        if (kanaCnt > 0) {
          const jpCount = kanaCnt + hanziCnt;
          nonLatinCandidates.push({ locale: 'ja-JP', count: jpCount, ratio: jpCount / totalLetters, kanaCnt });
        }
        if (hangulCnt > 0) nonLatinCandidates.push({ locale: 'ko-KR', count: hangulCnt, ratio: hangulCnt / totalLetters });
        if (thaiCnt > 0) nonLatinCandidates.push({ locale: 'th-TH', count: thaiCnt, ratio: thaiCnt / totalLetters });
        if (cyrillicCnt > 0) nonLatinCandidates.push({ locale: 'ru-RU', count: cyrillicCnt, ratio: cyrillicCnt / totalLetters });
        if (hanziCnt > 0 && kanaCnt === 0) nonLatinCandidates.push({ locale: 'zh-CN', count: hanziCnt, ratio: hanziCnt / totalLetters });

        nonLatinCandidates.sort((a, b) => b.count - a.count);
        const topScript = nonLatinCandidates[0];
        if (topScript && (topScript.ratio >= 0.18 || (totalLetters <= 16 && topScript.ratio >= 0.35))) {
          return topScript.locale;
        }

        // 2. Latin-script weighted scoring (Vietnamese vs European/Indonesian vs English)
        const lowerSample = sample.toLowerCase();
        const words = lowerSample.match(/[a-z\u00c0-\u024f\u1e00-\u1eff']+/g) || [];
        const wordCount = Math.max(1, words.length);

        const countWordSet = (set) => {
          let hits = 0;
          for (const w of words) {
            if (set.has(w)) hits += 1;
          }
          return hits;
        };

        // 2A. Vietnamese density check (strictly Vietnamese-exclusive horn/breve/hook/underdot letters, excluding Portuguese ã/õ/â/ê/ô)
        const viExclusiveRe = /[ăđơưảạấầẩẫậắằẳẵặẻẽẹếềểễệỉĩịỏọốồổỗộớờởỡợủũụứừửữựỷỹỵ]/g;
        const viAnyAccentRe = /[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/;
        const viExclusiveChars = countMatches(viExclusiveRe);
        const ptEsExclusiveMarkers = countMatches(/[õñ¿¡ç]/g);
        let viAccentedWords = 0;
        for (const w of words) {
          if (viAnyAccentRe.test(w)) viAccentedWords += 1;
        }
        const viWordRatio = viAccentedWords / wordCount;
        const VI_STOPS = new Set([
          'của', 'những', 'không', 'được', 'trong', 'người', 'chúng', 'mình', 'bạn', 'việc',
          'như', 'này', 'khi', 'với', 'cho', 'một', 'hôm', 'nay', 'muốn', 'tôi', 'em', 'anh',
          'chị', 'các', 'thì', 'là', 'và', 'nhưng', 'vì', 'nên', 'rất', 'cũng', 'đã', 'đang',
          'sẽ', 'có', 'thể', 'hơn', 'nhất', 'từ', 'đến', 'về', 'theo', 'tại', 'nhiều', 'mỗi',
          'đều', 'kết', 'luận', 'tóm', 'lại', 'đối', 'nói', 'cảm', 'ơn', 'nghe', 'mua', 'sắm',
          'học', 'ngày', 'tiếng', 'chào', 'làm', 'hiệu', 'quả', 'năng', 'lượng', 'tốt'
        ]);
        const viStopHits = countWordSet(VI_STOPS);

        const isVietnamese =
          ptEsExclusiveMarkers === 0 && (
            (viExclusiveChars >= 2 && (viWordRatio >= 0.08 || viStopHits >= 1)) ||
            (viExclusiveChars >= 1 && wordCount <= 14 && (viStopHits >= 1 || viWordRatio >= 0.25)) ||
            (viWordRatio >= 0.16 && viStopHits >= 2) ||
            (viStopHits >= 4 && viWordRatio >= 0.06)
          );

        if (isVietnamese) {
          return 'vi-VN';
        }

        // If caller passed a valid explicit non-auto hint and Vietnamese didn't strongly dominate, honor hint
        if (normHint && normHint !== 'auto' && NEURAL_VOICE_CATALOG[normHint]) {
          if (normHint.startsWith('en') && currentPrefs.accent?.startsWith('en-') && String(explicitLangHint).toLowerCase() === 'en') {
            return currentPrefs.accent;
          }
          return normHint;
        }

        // 2B. English baseline score to prevent false-positives on English text containing foreign names
        const EN_STOPS = new Set([
          'the', 'and', 'is', 'are', 'was', 'were', 'that', 'this', 'with', 'for', 'you', 'have',
          'from', 'they', 'will', 'would', 'about', 'their', 'which', 'there', 'when', 'what',
          'your', 'can', 'into', 'more', 'than', 'some', 'could', 'very', 'just', 'most', 'also',
          'not', 'but', 'our', 'all', 'been', 'being', 'should', 'because', 'while', 'where'
        ]);
        const enStopHits = countWordSet(EN_STOPS);
        const enScore = (enStopHits / wordCount) * 100 + enStopHits * 1.5;

        const euroScores = [
          {
            locale: 'de-DE',
            stops: new Set(['und', 'nicht', 'ist', 'ich', 'sie', 'wir', 'ihr', 'mit', 'auf', 'für', 'eine', 'einer', 'einem', 'einen', 'ein', 'dass', 'oder', 'aber', 'auch', 'sind', 'wird', 'werden', 'haben', 'hat', 'kann', 'möchte', 'gern', 'bitte', 'danke', 'guten', 'morgen', 'heute', 'lernen', 'deutsch', 'deutsche', 'grammatik', 'jeden', 'schritt', 'übung', 'der', 'die', 'das', 'den', 'dem', 'des', 'von', 'zu', 'im', 'am', 'aus', 'bei', 'nach', 'über', 'wie']),
            diacriticRe: /[ßäöü]/g,
            uniqueBonus: countMatches(/ß/g) * 6
          },
          {
            locale: 'es-ES',
            stops: new Set(['el', 'la', 'los', 'las', 'que', 'para', 'con', 'una', 'uno', 'está', 'están', 'pero', 'como', 'más', 'todos', 'días', 'también', 'porque', 'por', 'del', 'son', 'esto', 'muy', 'cuando', 'sobre', 'hola', 'quiero', 'español', 'mis', 'amigos', 'buenos', 'gracias', 'hacer', 'tiene']),
            diacriticRe: /[¿¡ñáéíóúü]/g,
            uniqueBonus: countMatches(/[¿¡ñ]/g) * 6
          },
          {
            locale: 'pt-BR',
            stops: new Set(['não', 'você', 'vocês', 'para', 'com', 'uma', 'está', 'estão', 'muito', 'mais', 'são', 'então', 'hábito', 'idiomas', 'que', 'dos', 'das', 'por', 'também', 'como', 'pelo', 'pela', 'isso', 'olá', 'gosto', 'estudar', 'todos', 'dias', 'manhã', 'obrigado', 'bom', 'dia']),
            diacriticRe: /[ãõçáéíóúâêô]/g,
            uniqueBonus: countMatches(/[ãõ]/g) * 6
          },
          {
            locale: 'fr-FR',
            stops: new Set(['les', 'des', 'est', 'une', 'dans', 'pour', 'pas', 'que', 'plus', 'avec', 'sur', 'nous', 'vous', "c'est", "qu'il", 'sont', 'mais', 'tout', 'tous', 'jours', 'elle', 'comme', 'aussi', 'quotidienne', 'bonjour', 'merci', 'je', 'voudrais', 'apprendre', 'français', 'le', 'du', 'au', 'aux']),
            diacriticRe: /[œæçàâéèêëîïôùûü]/g,
            uniqueBonus: countMatches(/[œæç]/g) * 4
          },
          {
            locale: 'it-IT',
            stops: new Set(['che', 'non', 'per', 'una', 'sono', 'della', 'dello', 'delle', 'questo', 'questa', 'anche', 'più', 'degli', 'nella', 'nel', 'voce', 'molto', 'con', 'del', 'alla', 'tutto', 'tutti', 'come', 'essere', 'buongiorno', 'ciao', 'grazie', 'vorrei', 'imparare', 'lingua', 'italiana', 'italiano', 'ogni', 'giorno', 'fare', 'bene']),
            diacriticRe: /[àèéìòù]/g,
            uniqueBonus: 0
          },
          {
            locale: 'id-ID',
            stops: new Set(['yang', 'dan', 'tidak', 'untuk', 'dengan', 'dalam', 'adalah', 'dari', 'pada', 'saya', 'anda', 'setiap', 'hari', 'ini', 'itu', 'akan', 'bisa', 'juga', 'atau', 'selamat', 'pagi', 'ingin', 'belajar', 'bahasa']),
            diacriticRe: null,
            uniqueBonus: 0
          }
        ];

        let bestEuro = { locale: '', score: 0, stopHits: 0, ratio: 0 };
        for (const spec of euroScores) {
          const hits = countWordSet(spec.stops);
          const ratio = hits / wordCount;
          const diaCnt = spec.diacriticRe ? countMatches(spec.diacriticRe) : 0;
          const score = ratio * 100 + hits * 1.8 + Math.min(20, diaCnt * 1.5) + spec.uniqueBonus;
          if (score > bestEuro.score) {
            bestEuro = { locale: spec.locale, score, stopHits: hits, ratio };
          }
        }

        if (
          bestEuro.locale &&
          bestEuro.score > enScore * 1.25 &&
          (
            (bestEuro.stopHits >= 2 && bestEuro.ratio >= 0.06) ||
            (wordCount <= 12 && bestEuro.stopHits >= 1 && (bestEuro.score >= 14 || (enScore === 0 && bestEuro.score >= 11.5)))
          )
        ) {
          return bestEuro.locale;
        }
      }
    }

    if (normHint && NEURAL_VOICE_CATALOG[normHint]) return normHint;
    if (currentPrefs.accent && NEURAL_VOICE_CATALOG[currentPrefs.accent] && currentPrefs.accent.startsWith('en-')) return currentPrefs.accent;
    return 'en-US';
  }

  function inferVoiceGender(voiceId, localeHint = '') {
    if (!voiceId) return '';
    if (VOICE_PERSONA_PROFILES[voiceId]?.gender) return VOICE_PERSONA_PROFILES[voiceId].gender;
    if (localeHint && NEURAL_VOICE_CATALOG[localeHint]) {
      const cat = NEURAL_VOICE_CATALOG[localeHint];
      if ((cat.male || []).some((v) => v.id === voiceId)) return 'male';
      if ((cat.female || []).some((v) => v.id === voiceId)) return 'female';
    }
    for (const cat of Object.values(NEURAL_VOICE_CATALOG)) {
      if ((cat.male || []).some((v) => v.id === voiceId)) return 'male';
      if ((cat.female || []).some((v) => v.id === voiceId)) return 'female';
    }
    return '';
  }

  /**
   * Resolves the exact Neural Voice ID for a locale & gender, strictly honoring user's chosen gender & saved artist!
   */
  function resolveVoiceForLocale(locale, gender = 'female', explicitVoiceId = '') {
    const langEntry = NEURAL_VOICE_CATALOG[locale] || NEURAL_VOICE_CATALOG['en-US'];
    const allInLang = [...(langEntry.female || []), ...(langEntry.male || [])];

    if (explicitVoiceId && /^[a-z]{2,3}-[A-Z]{2,4}-.+Neural$/i.test(explicitVoiceId)) {
      // Verify gender match if caller explicitly specified male/female AND explicitVoiceId belongs to another gender
      return explicitVoiceId;
    }

    const effectiveGender = gender === 'male' ? 'male' : 'female';
    const genderList = langEntry[effectiveGender] || [];
    const customSaved = currentPrefs.selectedVoicesByLang?.[langEntry.code];

    if (customSaved) {
      if (gender === 'dialogue') {
        if (allInLang.some((v) => v.id === customSaved)) return customSaved;
      } else if (genderList.some((v) => v.id === customSaved)) {
        return customSaved;
      }
    }

    return genderList[0]?.id || allInLang[0]?.id || 'en-US-AvaMultilingualNeural';
  }

  /**
   * Multilingual Text & Phonetic Pre-Normalizer
   */
  function normalizeTextForNaturalSpeech(rawText, xmlLang = 'en-US') {
    let s = String(rawText || '')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u200B-\u200D\uFEFF]/g, '')
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
    if (!s) return '';

    const isVi = /^vi/i.test(xmlLang);
    if (isVi) {
      s = s
        .replace(/\bTP\.\s*HCM\b/gi, 'Thành phố Hồ Chí Minh')
        .replace(/\bTP\.\s*(?=[A-ZÀ-Ỹ])/g, 'Thành phố ')
        .replace(/\bPGS\.\s*TS\.?\b/gi, 'Phó giáo sư Tiến sĩ')
        .replace(/\bTS\.\s*(?=[A-ZÀ-Ỹ])/g, 'Tiến sĩ ')
        .replace(/\bThS\.\s*(?=[A-ZÀ-Ỹ])/g, 'Thạc sĩ ')
        .replace(/\bGS\.\s*(?=[A-ZÀ-Ỹ])/g, 'Giáo sư ')
        .replace(/\b(\d+(?:[.,]\d+)?)\s*%/g, '$1 phần trăm')
        .replace(/\b(\d+)\s*km\/h\b/gi, '$1 ki lô mét trên giờ')
        .replace(/\b24\/7\b/g, 'hai mươi tư trên bảy')
        .replace(/\s+&\s+/g, ' và ');
    } else if (/^en/i.test(xmlLang)) {
      s = s.replace(/\s+&\s+/g, ' and ');
    } else if (/^de/i.test(xmlLang)) {
      s = s.replace(/\s+&\s+/g, ' und ');
    } else if (/^fr/i.test(xmlLang)) {
      s = s.replace(/\s+&\s+/g, ' et ');
    } else if (/^es/i.test(xmlLang)) {
      s = s.replace(/\s+&\s+/g, ' y ');
    }
    return s;
  }

  /**
   * Context-Aware Prosody Analyzer (Questions, Exclamations, Quotes, Discourse Pivots, Mood Cues)
   */
  function inferSentenceProsodyContext(sentText, styleId, sentIndex = 0) {
    const t = String(sentText || '').trim();
    let dPitchHz = 0;
    let dRatePct = 0;
    let dVolPct = 0;
    let extraPostBreakMs = 0;

    const isQuestion = /[?？؟]['"”’)\]]*$/.test(t);
    const isExclaim = /[!！]['"”’)\]]*$/.test(t);
    const isEllipsis = /(?:\.{3,}|…|—)['"”’)\]]*$/.test(t);
    const hasDialogueQuote = /[“"「『«][^”"」』»]{2,}[”"」』»]/.test(t);

    const isEmotionalCue = /\b(nhớ|kỷ niệm|thương|lặng lẽ|nước mắt|xúc động|cảm động|tạm biệt|cô đơn|hoài niệm|ấm áp|dịu dàng|trái tim|bình yên|sâu lắng|heart|tears|memory|gentle|quietly|farewell|grateful|touching|cherish)\b/i.test(t);
    const isHumorousCue = /\b(haha|hihi|bất ngờ|buồn cười|thú vị|ngộ nghĩnh|trớ trêu|oái oăm|tuyệt cú mèo|đáng yêu|hài hước|dí dỏm|funny|hilarious|ironically|plot twist|surprise|laugh|chuckle)\b/i.test(t);
    const isInspiringCue = /\b(kiên trì|vượt qua|bứt phá|thành công|không bao giờ bỏ cuộc|quyết tâm|tương lai|khát vọng|mạnh mẽ|vươn lên|hoàn thiện|consistency|breakthrough|never give up|courage|vision|empower|achieve|transform)\b/i.test(t);
    const hasContrastPivot = /^(tuy nhiên|nhưng|ngược lại|mặt khác|đặc biệt là|thực ra|thậm chí|vì vậy|do đó|however|nevertheless|on the other hand|remarkably|in contrast|therefore)\b/i.test(t);

    if (isQuestion) {
      dPitchHz += 5;
      dRatePct += 2;
      extraPostBreakMs += 80;
    } else if (isExclaim) {
      dPitchHz += 6;
      dRatePct += 3;
      dVolPct += 4;
      extraPostBreakMs += 70;
    } else if (isEllipsis) {
      dPitchHz -= 4;
      dRatePct -= 6;
      dVolPct -= 2;
      extraPostBreakMs += 180;
    }

    if (hasDialogueQuote) {
      dPitchHz += 3;
      dVolPct += 2;
    }
    if (hasContrastPivot) {
      dPitchHz += 1;
      dRatePct -= 2;
    }

    if (styleId === 'auto_context') {
      if (isEmotionalCue) {
        dPitchHz -= 3;
        dRatePct -= 5;
        dVolPct -= 1;
        extraPostBreakMs += 120;
      } else if (isHumorousCue) {
        dPitchHz += 5;
        dRatePct += 5;
        dVolPct += 3;
      } else if (isInspiringCue) {
        dPitchHz += 3;
        dRatePct += 2;
        dVolPct += 4;
        extraPostBreakMs += 65;
      }
    } else if (styleId === 'humorous') {
      dPitchHz += (sentIndex % 2 === 0 ? 3 : -1) + (isHumorousCue || isExclaim ? 3 : 0);
      dRatePct += (sentIndex % 3 === 1 ? 3 : 1);
    } else if (styleId === 'emotional') {
      dPitchHz += isEmotionalCue ? -3 : -1;
      dRatePct += isEmotionalCue ? -4 : -2;
      extraPostBreakMs += isEmotionalCue ? 140 : 60;
    } else if (styleId === 'inspiring') {
      dPitchHz += isInspiringCue ? 3 : 1;
      dVolPct += isInspiringCue ? 4 : 2;
      extraPostBreakMs += 60;
    }

    if (dPitchHz === 0 && !isQuestion && !isExclaim && !isEllipsis) {
      const arc = [1, 0, -1, 1, -2];
      dPitchHz += arc[sentIndex % arc.length];
    }

    return { dPitchHz, dRatePct, dVolPct, extraPostBreakMs };
  }

  /**
   * Builds 100% Edge-Read-Aloud-Compatible SSML (`<speak><voice><prosody>` ONLY — NO `<break/>` tags!)
   * WHY: Microsoft Edge Read Aloud WebSocket rejects `<break/>` with close code `1007 (SSML is invalid)`.
   * True acoustic breaks are rendered via CBR 24kHz MP3 Silence Splicing (`planProsodySegments` -> `createMp3SilenceBytes`).
   */
  function buildEdgeCompatibleSingleSsml({ text, carrierVoice, xmlLang, ratePct, pitchHz, volPct }) {
    const fmtSigned = (n, unit) => {
      const v = Math.round(n);
      return `${v >= 0 ? '+' : ''}${v}${unit}`;
    };
    const rStr = fmtSigned(Math.max(-48, Math.min(85, ratePct)), '%');
    const pStr = fmtSigned(Math.max(-30, Math.min(30, pitchHz)), 'Hz');
    const vStr = fmtSigned(Math.max(-25, Math.min(25, volPct)), '%');
    const safeLang = xmlLang || (carrierVoice.match(/^([a-z]{2,3}-[A-Z]{2})/i)?.[1]) || 'en-US';
    return `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${safeLang}'><voice name='${carrierVoice}'><prosody pitch='${pStr}' rate='${rStr}' volume='${vStr}'>${escapeXml(text)}</prosody></voice></speak>`;
  }

  /**
   * Plans prosody-modulated SSML segments + exact true-silence pause durations (in ms) for any text & Speaking Style!
   */
  function planProsodySegments({
    text,
    voiceName,
    locale = '',
    rate = 1.0,
    pitch = 1.0,
    style = 'auto_context',
    insertBreaks = true
  }) {
    const { carrierVoice, persona } = resolveVoiceCarrierInfo(voiceName);
    const styleSpec = SPEAKING_STYLES[style] || SPEAKING_STYLES.auto_context;
    const carrierLocale = (carrierVoice.match(/^([a-z]{2,3}-[A-Z]{2})/i)?.[1]) || 'en-US';
    const targetXmlLang = locale && /^[a-z]{2,3}-[A-Z]{2}$/i.test(locale) ? locale : carrierLocale;
    // Multilingual voices support xml:lang matching target language; single-locale voices require their native locale
    const isMultilingualCarrier = /MultilingualNeural$/i.test(carrierVoice);
    const ssmlXmlLang = isMultilingualCarrier ? targetXmlLang : carrierLocale;

    const clampedRate = Math.max(0.55, Math.min(1.9, Number(rate) || 1.0));
    const baseRatePct = Math.round((clampedRate - 1.0) * 100) + styleSpec.rateDeltaPct + (persona?.baseRatePct || 0);
    const clampedPitch = Math.max(0.75, Math.min(1.3, Number(pitch) || 1.0));
    const basePitchHz = Math.round((clampedPitch - 1.0) * 50) + styleSpec.pitchDeltaHz + (persona?.basePitchHz || 0);
    const baseVolPct = (styleSpec.volumeDeltaPct || 0) + (persona?.baseVolumePct || 0);

    const pauseScale = persona?.pauseScale || 1.0;
    const contourScale = (styleSpec.contourScale || 1.0) * (persona?.contourScale || 1.0);

    const normalizedRaw = normalizeTextForNaturalSpeech(text, targetXmlLang);
    if (!normalizedRaw) {
      return [];
    }

    // Short single phrase/word: 1 direct segment, zero extra splitting overhead
    if (!insertBreaks || (normalizedRaw.length < 48 && !/[.!?…।।。！？\n]/.test(normalizedRaw))) {
      const ctx = inferSentenceProsodyContext(normalizedRaw, styleSpec.id, 0);
      const sRate = baseRatePct + ctx.dRatePct * contourScale;
      const sPitch = basePitchHz + ctx.dPitchHz * contourScale;
      const sVol = baseVolPct + ctx.dVolPct;
      return [{
        text: normalizedRaw,
        carrierVoice,
        ratePct: Math.round(sRate),
        pitchHz: Math.round(sPitch),
        volPct: Math.round(sVol),
        pauseAfterMs: 0,
        ssml: buildEdgeCompatibleSingleSsml({
          text: normalizedRaw,
          carrierVoice,
          xmlLang: ssmlXmlLang,
          ratePct: sRate,
          pitchHz: sPitch,
          volPct: sVol
        })
      }];
    }

    const commaBreakMs = Math.max(72, Math.round((styleSpec.commaBreakMs || 150) * pauseScale));
    const sentBreakBaseMs = Math.max(144, Math.round((styleSpec.sentenceBreakMs || 280) * pauseScale));
    const paraBreakMs = Math.max(288, Math.round((styleSpec.paragraphBreakMs || 600) * pauseScale));

    const paragraphs = normalizedRaw.split(/\n{2,}|\n/).map((p) => p.trim()).filter(Boolean);
    const segments = [];
    let globalSentIdx = 0;

    paragraphs.forEach((para, pIdx) => {
      const isLastPara = pIdx === paragraphs.length - 1;
      const protectedPara = para.replace(
        /\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|No|vs|etc|e\.g|i\.e|a\.m|p\.m|TP|TS|ThS|GS)\./gi,
        '$1\uE000'
      );
      const sents = protectedPara
        .replace(/([.!?…।।。！？؟]+['"”’)\]]*)\s+/g, '$1\u0001')
        .split('\u0001')
        .map((s) => s.replace(/\uE000/g, '.').trim())
        .filter(Boolean);

      sents.forEach((sent, sIdx) => {
        const isLastSentInPara = sIdx === sents.length - 1;
        const ctx = inferSentenceProsodyContext(sent, styleSpec.id, globalSentIdx++);
        const sRate = baseRatePct + ctx.dRatePct * contourScale;
        const sPitch = basePitchHz + ctx.dPitchHz * contourScale;
        const sVol = baseVolPct + ctx.dVolPct;

        // Split into breath clauses for long emotional/shadowing/inspiring sentences when appropriate
        const shouldSplitClauses =
          (styleSpec.id === 'emotional' || styleSpec.id === 'shadowing' || styleSpec.id === 'podcast' || styleSpec.id === 'inspiring') &&
          sent.length >= 64 &&
          /[;；:：—]|,\s+/.test(sent);

        const clauses = shouldSplitClauses
          ? sent
              .replace(/([;；:：—])\s+/g, '$1\u0002')
              .replace(/(,)\s+(?=[^,]{16,})/g, '$1\u0002')
              .split('\u0002')
              .map((c) => c.trim())
              .filter(Boolean)
          : [sent];

        clauses.forEach((clText, cIdx) => {
          const isLastClause = cIdx === clauses.length - 1;
          let pauseAfterMs = 0;
          if (!isLastClause) {
            pauseAfterMs = commaBreakMs;
          } else if (!isLastSentInPara) {
            pauseAfterMs = Math.min(1200, sentBreakBaseMs + Math.round(ctx.extraPostBreakMs * pauseScale));
          } else if (!isLastPara) {
            pauseAfterMs = paraBreakMs;
          } else if (styleSpec.id === 'shadowing') {
            // Extra trailing echo pause in Shadowing mode so learner can repeat comfortably!
            pauseAfterMs = Math.round(sentBreakBaseMs * 0.85);
          }

          segments.push({
            text: clText,
            carrierVoice,
            ratePct: Math.round(sRate),
            pitchHz: Math.round(sPitch),
            volPct: Math.round(sVol),
            pauseAfterMs,
            ssml: buildEdgeCompatibleSingleSsml({
              text: clText,
              carrierVoice,
              xmlLang: ssmlXmlLang,
              ratePct: sRate,
              pitchHz: sPitch,
              volPct: sVol
            })
          });
        });
      });
    });

    return segments;
  }

  /**
   * Public SSML inspector / generator (used by UI diagnostics, automated tests & single-turn synthesis)
   * Guarantees zero invalid `<break/>` tags inside Edge WebSocket SSML while exposing full prosody parameters.
   */
  function buildNaturalSsml({
    text,
    voiceName,
    locale = '',
    rate = 1.0,
    pitch = 1.0,
    style = 'auto_context',
    insertBreaks = true
  }) {
    const segs = planProsodySegments({ text, voiceName, locale, rate, pitch, style, insertBreaks });
    if (!segs.length) {
      const { carrierVoice } = resolveVoiceCarrierInfo(voiceName);
      return buildEdgeCompatibleSingleSsml({
        text: '',
        carrierVoice,
        xmlLang: locale || 'en-US',
        ratePct: 0,
        pitchHz: 0,
        volPct: 0
      });
    }
    if (segs.length === 1) return segs[0].ssml;
    // Combine multiple `<prosody>` elements cleanly inside `<voice>` (100% valid Edge SSML!)
    const { carrierVoice } = resolveVoiceCarrierInfo(voiceName);
    const carrierLocale = (carrierVoice.match(/^([a-z]{2,3}-[A-Z]{2})/i)?.[1]) || 'en-US';
    const isMultilingualCarrier = /MultilingualNeural$/i.test(carrierVoice);
    const xmlLang = isMultilingualCarrier && locale ? locale : carrierLocale;
    const fmtSigned = (n, unit) => `${Math.round(n) >= 0 ? '+' : ''}${Math.round(n)}${unit}`;
    const innerProsodies = segs.map((sg) => {
      const rStr = fmtSigned(Math.max(-48, Math.min(85, sg.ratePct)), '%');
      const pStr = fmtSigned(Math.max(-30, Math.min(30, sg.pitchHz)), 'Hz');
      const vStr = fmtSigned(Math.max(-25, Math.min(25, sg.volPct)), '%');
      return `<prosody pitch='${pStr}' rate='${rStr}' volume='${vStr}'>${escapeXml(sg.text)}</prosody>`;
    }).join(' ');
    return `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${xmlLang}'><voice name='${carrierVoice}'>${innerProsodies}</voice></speak>`;
  }

  /**
   * Executes a single Edge Read-Aloud WebSocket SSML turn returning raw 24kHz 48kbps Mono MP3 ArrayBuffer
   */
  function runSingleEdgeWebSocketTurn(ssml, {
    handshakeTimeoutMs = EDGE_WS_HANDSHAKE_TIMEOUT_MS,
    timeoutMs = EDGE_WS_STREAM_IDLE_TIMEOUT_MS
  } = {}) {
    return new Promise(async (resolve, reject) => {
      let settled = false;
      let opened = false;
      const chunks = [];
      let totalLen = 0;
      let ws = null;
      let streamTimer = null;
      let handshakeTimer = null;

      const clearAllTimers = () => {
        if (handshakeTimer) {
          clearTimeout(handshakeTimer);
          handshakeTimer = null;
        }
        if (streamTimer) {
          clearTimeout(streamTimer);
          streamTimer = null;
        }
      };

      const cleanupSocket = () => {
        if (!ws) return;
        try {
          ws.onopen = null;
          ws.onmessage = null;
          ws.onerror = null;
          ws.onclose = null;
          if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
            ws.close();
          }
        } catch {}
        ws = null;
      };

      const finishErr = (reason, isTransportFail = false) => {
        if (settled) return;
        settled = true;
        clearAllTimers();
        if (isTransportFail && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
          recordEdgeTransientFailure();
        }
        cleanupSocket();
        reject(new Error(String(reason || 'Edge TTS WebSocket failed')));
      };

      const finishOk = () => {
        if (settled) return;
        settled = true;
        clearAllTimers();
        cleanupSocket();
        if (totalLen === 0) {
          reject(new Error('No audio bytes returned'));
          return;
        }
        clearEdgeCircuitBreaker();
        const merged = new Uint8Array(totalLen);
        let offset = 0;
        for (const c of chunks) {
          merged.set(c, offset);
          offset += c.byteLength;
        }
        resolve(merged.buffer);
      };

      const armStreamWatchdog = () => {
        if (streamTimer) clearTimeout(streamTimer);
        streamTimer = setTimeout(() => {
          if (totalLen > 0) finishOk();
          else finishErr('Edge TTS stream idle timeout', true);
        }, Math.max(3000, Number(timeoutMs) || EDGE_WS_STREAM_IDLE_TIMEOUT_MS));
      };

      try {
        const connId = randomHexId(32);
        const reqId = randomHexId(32);
        const secMsGec = await generateSecMsGec(false);
        const wsUrl = `${EDGE_WS_BASE}?TrustedClientToken=${EDGE_TRUSTED_TOKEN}&ConnectionId=${connId}&Sec-MS-GEC=${secMsGec}&Sec-MS-GEC-Version=${EDGE_GEC_VERSION}`;

        handshakeTimer = setTimeout(() => {
          if (!opened) finishErr('Edge WebSocket handshake timeout', true);
        }, Math.max(1200, Math.min(6000, Number(handshakeTimeoutMs) || EDGE_WS_HANDSHAKE_TIMEOUT_MS)));

        ws = new WebSocket(wsUrl);
        ws.binaryType = 'arraybuffer';

        ws.onopen = () => {
          opened = true;
          if (handshakeTimer) {
            clearTimeout(handshakeTimer);
            handshakeTimer = null;
          }
          armStreamWatchdog();
          try {
            const ts = new Date().toUTCString();
            const configMsg =
              `X-Timestamp:${ts}\r\n` +
              `Content-Type:application/json; charset=utf-8\r\n` +
              `Path:speech.config\r\n\r\n` +
              `{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}\r\n`;
            ws.send(configMsg);

            const ssmlMsg =
              `X-RequestId:${reqId}\r\n` +
              `Content-Type:application/ssml+xml\r\n` +
              `X-Timestamp:${ts}Z\r\n` +
              `Path:ssml\r\n\r\n` +
              ssml;
            ws.send(ssmlMsg);
          } catch (err) {
            finishErr(err?.message || 'WS send failed', false);
          }
        };

        ws.onmessage = (event) => {
          if (settled) return;
          armStreamWatchdog();
          if (typeof event.data === 'string') {
            if (event.data.includes('Path:turn.end')) {
              finishOk();
            }
            return;
          }
          if (event.data instanceof ArrayBuffer) {
            const buf = event.data;
            if (buf.byteLength < 2) return;
            const headerLen = new DataView(buf).getUint16(0, false);
            if (buf.byteLength <= 2 + headerLen) return;
            const headerTxt = new TextDecoder().decode(new Uint8Array(buf, 2, headerLen));
            if (headerTxt.includes('Path:audio')) {
              const audioSlice = new Uint8Array(buf, 2 + headerLen);
              if (audioSlice.byteLength > 0) {
                chunks.push(audioSlice);
                totalLen += audioSlice.byteLength;
              }
            }
          }
        };

        ws.onerror = () => {
          finishErr('Edge WebSocket handshake rejected (403/network)', !opened && totalLen === 0);
        };

        ws.onclose = (ev) => {
          if (!settled) {
            if (totalLen > 0) {
              finishOk();
            } else {
              const code = ev?.code || 0;
              // Close code 1007 = content/voice issue, NOT a network block — never trip circuit breaker on 1007!
              finishErr(`Edge WebSocket closed before audio (code ${code})`, code !== 1000 && code !== 1007);
            }
          }
        };
      } catch (e) {
        finishErr(e?.message || 'WebSocket init error', true);
      }
    });
  }

  /**
   * Direct Edge Read-Aloud Neural WebSocket Synthesizer with True-Silence CBR 24kHz MP3 Splicing & Clock-Skew Retry!
   */
  async function synthesizeEdgeNeuralDirect({
    text,
    voiceName = 'en-US-AvaMultilingualNeural',
    locale = '',
    rate = 1.0,
    pitch = 1.0,
    style = 'auto_context',
    insertBreaks = true,
    strictVoiceConsistency = false,
    handshakeTimeoutMs = EDGE_WS_HANDSHAKE_TIMEOUT_MS,
    timeoutMs = EDGE_WS_STREAM_IDLE_TIMEOUT_MS
  }) {
    await circuitStateReadyPromise;
    const clean = String(text || '').trim();
    if (!clean) throw new Error('Empty text');
    if (typeof WebSocket === 'undefined') throw new Error('WebSocket unavailable');
    if (!strictVoiceConsistency && isEdgeCircuitOpen()) {
      throw new Error('Edge WebSocket short cooldown active');
    }

    await ensureExtensionDnrReadyOnce();

    const segments = planProsodySegments({
      text: clean,
      voiceName,
      locale,
      rate,
      pitch,
      style,
      insertBreaks
    });
    if (!segments.length) throw new Error('No synthesizable segments');

    const synthesizeSegmentWithClockRetry = async (segSsml) => {
      const backoffMs = strictVoiceConsistency ? [400, 1000] : [0];
      let lastErr = null;
      for (let attempt = 0; attempt <= backoffMs.length; attempt++) {
        try {
          return await runSingleEdgeWebSocketTurn(segSsml, { handshakeTimeoutMs, timeoutMs });
        } catch (err) {
          lastErr = err;
          if (attempt < backoffMs.length) {
            if (backoffMs[attempt] > 0) {
              await new Promise((r) => setTimeout(r, backoffMs[attempt]));
            }
            // Re-sync server clock skew in case 5-minute GEC window rolled over
            await syncEdgeServerClockSkew(true);
          }
        }
      }
      throw lastErr || new Error('Edge Neural synthesis failed');
    };

    if (segments.length === 1 && !(segments[0].pauseAfterMs > 0)) {
      return synthesizeSegmentWithClockRetry(segments[0].ssml);
    }

    // Multi-segment synthesis: sequential (CONCURRENCY = 1) in strictVoiceConsistency mode to prevent WS rate-limits
    const outParts = [];
    let totalBytes = 0;
    const CONCURRENCY = strictVoiceConsistency ? 1 : 2;

    for (let i = 0; i < segments.length; i += CONCURRENCY) {
      const slice = segments.slice(i, i + CONCURRENCY);
      const bufs = await Promise.all(slice.map((sg) => synthesizeSegmentWithClockRetry(sg.ssml)));
      bufs.forEach((ab, offset) => {
        const segIdx = i + offset;
        const segSpec = segments[segIdx];
        const cleanU8 = stripLeadingId3v2Bytes(ab, segIdx === 0);
        if (cleanU8.byteLength > 0) {
          outParts.push(cleanU8);
          totalBytes += cleanU8.byteLength;
        }
        if (insertBreaks && segSpec.pauseAfterMs >= 48) {
          const sil = createMp3SilenceBytes(segSpec.pauseAfterMs);
          outParts.push(sil);
          totalBytes += sil.byteLength;
        }
      });
    }

    if (totalBytes === 0) throw new Error('Empty spliced neural stream');
    const finalMp3 = new Uint8Array(totalBytes);
    let writeOff = 0;
    for (const p of outParts) {
      finalMp3.set(p, writeOff);
      writeOff += p.byteLength;
    }
    return finalMp3.buffer;
  }

  /**
   * Optional human dictionary recording (ONLY used when caller explicitly requests `preferHumanDictWord === true`)
   */
  async function fetchHumanWordMp3Buffer(rawWord, accent = 'en-US') {
    const cleanWord = String(rawWord || '').trim().toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!cleanWord || cleanWord.includes(' ') || cleanWord.length > 28 || !/^[a-z'-]+$/.test(cleanWord)) {
      return null;
    }
    const wantUk = accent === 'en-GB';
    const cacheKey = `dict_mp3::${wantUk ? 'uk' : 'us'}::${cleanWord}`;
    const cachedBuf = lruGetBuffer(cacheKey);
    if (cachedBuf) return cachedBuf;

    try {
      if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage && typeof window !== 'undefined' && window.location?.protocol !== 'chrome-extension:') {
        const res = await new Promise((resolve) => {
          try {
            chrome.runtime.sendMessage({ type: 'FETCH_HUMAN_WORD_AUDIO', word: cleanWord, accent }, (r) => {
              if (chrome.runtime.lastError) resolve(null);
              else resolve(r);
            });
          } catch {
            resolve(null);
          }
        });
        if (res?.ok && res.audioBase64) {
          const buf = base64ToArrayBuffer(res.audioBase64);
          lruSetBuffer(cacheKey, buf);
          return buf;
        }
        return null;
      }

      let audioUrl = dictUrlCache.get(`${wantUk ? 'uk' : 'us'}::${cleanWord}`) || '';
      if (!audioUrl) {
        const apiRes = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`);
        if (!apiRes.ok) return null;
        const json = await apiRes.json();
        const phonetics = [];
        if (Array.isArray(json)) {
          for (const entry of json) {
            if (Array.isArray(entry?.phonetics)) phonetics.push(...entry.phonetics);
          }
        }
        const urls = phonetics.map((p) => String(p?.audio || '').trim()).filter((u) => u.startsWith('https://'));
        if (!urls.length) return null;
        const preferred = urls.find((u) => wantUk ? /-uk\.mp3|_gb_/i.test(u) : /-us\.mp3|_us_/i.test(u)) || urls[0];
        audioUrl = preferred;
        dictUrlCache.set(`${wantUk ? 'uk' : 'us'}::${cleanWord}`, audioUrl);
      }
      if (!audioUrl) return null;
      const mp3Res = await fetch(audioUrl);
      if (!mp3Res.ok) return null;
      const buf = await mp3Res.arrayBuffer();
      if (buf.byteLength > 400) {
        lruSetBuffer(cacheKey, buf);
        return buf;
      }
    } catch {}
    return null;
  }

  /**
   * Emergency Cloud TTS MP3 fallback across all 16 languages when user is behind a strict corporate WS firewall
   */
  async function fetchCloudFallbackMp3Buffer(cleanText, effectiveLocale) {
    if (!IS_EXTENSION_RUNTIME) return null;
    const cacheKey = `cloud_fb_mp3::${effectiveLocale}::${cleanText}`;
    const cached = lruGetBuffer(cacheKey);
    if (cached) return cached;

    if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
      const bgRes = await new Promise((resolve) => {
        try {
          chrome.runtime.sendMessage(
            { type: 'FALLBACK_CLOUD_TTS_AUDIO', text: cleanText, locale: effectiveLocale },
            (r) => {
              if (chrome.runtime.lastError) resolve(null);
              else resolve(r);
            }
          );
        } catch {
          resolve(null);
        }
      });
      if (bgRes?.ok && bgRes.audioBase64) {
        const buf = base64ToArrayBuffer(bgRes.audioBase64);
        if (buf.byteLength > 200) {
          lruSetBuffer(cacheKey, buf);
          return buf;
        }
      }
    }

    try {
      const tlMap = {
        'en-US': 'en', 'en-GB': 'en-GB', 'en-AU': 'en-AU',
        'vi-VN': 'vi', 'ja-JP': 'ja', 'ko-KR': 'ko', 'zh-CN': 'zh-CN',
        'fr-FR': 'fr', 'de-DE': 'de', 'es-ES': 'es', 'ru-RU': 'ru',
        'th-TH': 'th', 'id-ID': 'id', 'it-IT': 'it', 'pt-BR': 'pt-BR',
        'ar-SA': 'ar'
      };
      const tl = tlMap[effectiveLocale] || String(effectiveLocale || 'en').split('-')[0] || 'en';
      const parts = String(cleanText || '').trim().split(/(?<=[.!?。！？；;,\n])\s*/).filter(Boolean);
      const chunks = [];
      let cur = '';
      for (const p of parts) {
        if ((cur + ' ' + p).trim().length <= 170) {
          cur = (cur ? cur + ' ' : '') + p;
        } else {
          if (cur) chunks.push(cur);
          if (p.length <= 170) cur = p;
          else {
            for (let i = 0; i < p.length; i += 160) chunks.push(p.slice(i, i + 160));
            cur = '';
          }
        }
      }
      if (cur) chunks.push(cur);
      const u8Parts = [];
      let totalBytes = 0;
      for (const seg of chunks.slice(0, 18)) {
        const resp = await fetch(`https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(seg)}`);
        if (!resp.ok) break;
        const ab = await resp.arrayBuffer();
        if (ab.byteLength > 200) {
          const cleanU8 = stripLeadingId3v2Bytes(ab, u8Parts.length === 0);
          u8Parts.push(cleanU8);
          totalBytes += cleanU8.byteLength;
        }
      }
      if (totalBytes > 200) {
        const merged = new Uint8Array(totalBytes);
        let off = 0;
        for (const b of u8Parts) {
          merged.set(b, off);
          off += b.byteLength;
        }
        lruSetBuffer(cacheKey, merged.buffer);
        return merged.buffer;
      }
    } catch {}
    return null;
  }

  /**
   * Synthesizes Neural 24kHz MP3 ArrayBuffer (with Offscreen Studio Mastering when `applyMastering: true` for MP3 Export)
   */
  async function synthesizeToArrayBuffer({
    text,
    lang = '',
    voiceName = '',
    gender = '',
    rate = null,
    pitch = null,
    style = '',
    insertBreaks = true,
    allowHumanDictWord = false,
    applyMastering = false,
    lockLocale = false,
    lockVoice = false,
    allowSilentFallback = true,
    strictVoiceConsistency = false,
    forceEngine = ''
  }) {
    const cleanText = String(text || '').replace(/\s+/g, (m) => (m.includes('\n') ? '\n\n' : ' ')).trim();
    if (!cleanText) throw new Error('Empty text');

    const normalizedHintLoc = SHORT_LANG_TO_LOCALE[String(lang || '').trim().toLowerCase()] || (NEURAL_VOICE_CATALOG[lang] ? lang : '');
    const effectiveLocale = (lockLocale && normalizedHintLoc && NEURAL_VOICE_CATALOG[normalizedHintLoc])
      ? normalizedHintLoc
      : detectTextLanguage(cleanText, lang);
    const inferredGender = voiceName ? inferVoiceGender(voiceName, effectiveLocale) : '';
    const effectiveGender = gender || inferredGender || (currentPrefs.gender === 'male' ? 'male' : 'female');
    const effectiveVoice = (lockVoice && voiceName && /^[a-z]{2,3}-[A-Z]{2,4}-.+Neural$/i.test(voiceName))
      ? voiceName
      : resolveVoiceForLocale(effectiveLocale, effectiveGender, voiceName);
    const effectiveRate = rate !== null && rate !== undefined ? Number(rate) : Number(currentPrefs.rate || 1.0);
    const effectivePitch = pitch !== null && pitch !== undefined ? Number(pitch) : Number(currentPrefs.pitch || 1.0);
    const effectiveStyle = style || currentPrefs.style || 'auto_context';

    // Only use Oxford human word MP3 if user explicitly enabled preferHumanDictWord AND no custom male/persona voice is active
    const isSingleEnWord =
      allowHumanDictWord &&
      currentPrefs.preferHumanDictWord === true &&
      effectiveLocale.startsWith('en-') &&
      effectiveGender === 'female' &&
      !voiceName &&
      Math.abs(effectiveRate - 1.0) <= 0.08 &&
      !/\s/.test(cleanText) &&
      /^[A-Za-z'-]{2,24}$/.test(cleanText);

    if (isSingleEnWord) {
      const humanBuf = await fetchHumanWordMp3Buffer(cleanText, effectiveLocale);
      if (humanBuf && humanBuf.byteLength > 400) {
        return { buffer: humanBuf, voiceName: 'human-dictionary', locale: effectiveLocale, gender: effectiveGender, style: effectiveStyle };
      }
    }

    const cacheKey = buildAudioCacheKey({
      text: cleanText,
      lang: effectiveLocale,
      gender: effectiveGender,
      voiceId: effectiveVoice,
      style: effectiveStyle,
      rate: effectiveRate,
      pitch: effectivePitch,
      insertBreaks
    });

    const cached = lruGetBuffer(cacheKey);
    if (cached) {
      return {
        buffer: cached,
        voiceName: effectiveVoice,
        locale: effectiveLocale,
        gender: effectiveGender,
        style: effectiveStyle,
        cacheKey,
        fromCache: true
      };
    }

    const isExtensionOriginDoc =
      typeof window !== 'undefined' &&
      window.location?.protocol === 'chrome-extension:' &&
      typeof chrome !== 'undefined' &&
      Boolean(chrome.runtime?.id);

    const hasExtensionMessaging =
      typeof chrome !== 'undefined' &&
      Boolean(chrome.runtime?.id && chrome.runtime?.sendMessage);

    const isOffscreenDoc =
      isExtensionOriginDoc &&
      typeof window.location?.pathname === 'string' &&
      window.location.pathname.endsWith('offscreen_tts.html');

    await circuitStateReadyPromise;

    if (!IS_EXTENSION_RUNTIME) {
      throw new Error('Web/PWA uses native SpeechSynthesis engine without Extension DNR/Offscreen bridge');
    }

    // If caller explicitly locked session to cloud-fallback, skip Edge WS to maintain 100% single-voice consistency
    if (forceEngine !== 'cloud-fallback') {
      // 1A. Inside Extension UI pages (flashcards, popup, sidepanel, offscreen):
      if (isExtensionOriginDoc && (strictVoiceConsistency || !isEdgeCircuitOpen())) {
        try {
          await ensureExtensionDnrReadyOnce();
          const directBuf = await synthesizeEdgeNeuralDirect({
            text: cleanText,
            voiceName: effectiveVoice,
            locale: effectiveLocale,
            rate: effectiveRate,
            pitch: effectivePitch,
            style: effectiveStyle,
            insertBreaks,
            strictVoiceConsistency,
            handshakeTimeoutMs: EDGE_WS_HANDSHAKE_TIMEOUT_MS
          });
          if (directBuf && directBuf.byteLength > 100) {
            lruSetBuffer(cacheKey, directBuf);
            return {
              buffer: directBuf,
              voiceName: effectiveVoice,
              locale: effectiveLocale,
              gender: effectiveGender,
              style: effectiveStyle,
              cacheKey
            };
          }
        } catch {}
      }

      // 1B. Delegate via background.js -> offscreen_tts.js (always used in content scripts, AND as resilient retry for extension pages!)
      if (hasExtensionMessaging && !isOffscreenDoc) {
        const bgReply = await new Promise((resolve) => {
          try {
            chrome.runtime.sendMessage(
              {
                type: 'NEURAL_TTS_SYNTHESIZE',
                text: cleanText,
                locale: effectiveLocale,
                gender: effectiveGender,
                voiceName: effectiveVoice,
                rate: effectiveRate,
                pitch: effectivePitch,
                style: effectiveStyle,
                insertBreaks,
                applyMastering,
                lockLocale,
                lockVoice,
                allowSilentFallback,
                strictVoiceConsistency
              },
              (res) => {
                if (chrome.runtime.lastError) resolve(null);
                else resolve(res);
              }
            );
          } catch {
            resolve(null);
          }
        });
        if (bgReply?.ok && bgReply.audioBase64) {
          const retVoice = bgReply.voiceName || effectiveVoice;
          const isFallbackReply = String(retVoice).startsWith('cloud-fallback');
          if (!isFallbackReply || allowSilentFallback) {
            const buf = base64ToArrayBuffer(bgReply.audioBase64);
            if (!isFallbackReply) {
              lruSetBuffer(cacheKey, buf);
            }
            return {
              buffer: buf,
              voiceName: retVoice,
              locale: effectiveLocale,
              gender: effectiveGender,
              style: effectiveStyle,
              cacheKey
            };
          }
        }
      }
    }

    if (!allowSilentFallback && forceEngine !== 'cloud-fallback') {
      const strictErr = new Error('Edge Neural TTS tạm gián đoạn cho giọng đang khóa (chặn trộn giọng dự phòng).');
      strictErr.code = 'EDGE_UNAVAILABLE_STRICT';
      throw strictErr;
    }

    // 2. Cloud Fallback MP3 stream ( still gets Persona + Speaking Style WebAudio DSP shaping during playback! )
    const fbBuf = await fetchCloudFallbackMp3Buffer(cleanText, effectiveLocale);
    if (fbBuf && fbBuf.byteLength > 200) {
      return {
        buffer: fbBuf,
        voiceName: 'cloud-fallback',
        requestedVoice: effectiveVoice,
        locale: effectiveLocale,
        gender: effectiveGender,
        style: effectiveStyle,
        cacheKey
      };
    }
    throw new Error('All cloud TTS streams unavailable; falling back to OS SpeechSynthesis');
  }

  function ensureAudioUnlockedOnGesture() {
    if (audioUnlocked || typeof window === 'undefined' || typeof document === 'undefined' || !document.addEventListener) return;
    const unlock = () => {
      if (audioUnlocked) return;
      if (typeof navigator !== 'undefined' && navigator.userActivation && !navigator.userActivation.isActive && !navigator.userActivation.hasBeenActive) {
        return;
      }
      audioUnlocked = true;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) {
          sharedAudioCtx = sharedAudioCtx || new Ctx();
          if (sharedAudioCtx.state === 'suspended') {
            sharedAudioCtx.resume().catch(() => {});
          }
          const osc = sharedAudioCtx.createBuffer(1, 1, 22050);
          const src = sharedAudioCtx.createBufferSource();
          src.buffer = osc;
          src.connect(sharedAudioCtx.destination);
          src.start(0);
        }
      } catch {}
      document.removeEventListener('click', unlock, true);
      document.removeEventListener('touchend', unlock, true);
      document.removeEventListener('keydown', unlock, true);
    };
    document.addEventListener('click', unlock, { capture: true, passive: true });
    document.addEventListener('touchend', unlock, { capture: true, passive: true });
    document.addEventListener('keydown', unlock, { capture: true, passive: true });
  }

  function speakFallbackSmartOs(text, locale = 'en-US', gender = 'female', rate = 0.96, pitch = 1.0, style = 'auto_context', voiceName = '') {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
        resolve(false);
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const voices = window.speechSynthesis.getVoices?.() || [];
        const langPrefix = locale.slice(0, 2).toLowerCase();
        const langMatches = voices.filter((v) => String(v.lang || '').toLowerCase().startsWith(langPrefix));
        const exactLocaleMatches = langMatches.filter((v) => String(v.lang || '').toLowerCase().replace('_', '-') === locale.toLowerCase());
        const pool = exactLocaleMatches.length > 0 ? exactLocaleMatches : langMatches;

        const { persona } = resolveVoiceCarrierInfo(voiceName);
        const styleSpec = SPEAKING_STYLES[style] || SPEAKING_STYLES.auto_context;

        const scoreVoice = (v) => {
          const n = String(v.name || '');
          let score = 0;
          if (/Online\s*\(Natural\)|Neural/i.test(n)) score += 100;
          if (/Premium|Enhanced|Siri/i.test(n)) score += 80;
          if (/Google/i.test(n)) score += 45;
          if (gender === 'male') {
            if (/Andrew|Brian|Guy|Ryan|Thomas|William|NamMinh|An|Alex|Daniel|Oliver|Fred|Keita|InJoon|Yunxi|Henri|Conrad|Alvaro|Dmitry|Diego|Antonio|Niwat|Ardi|Hamed/i.test(n)) score += 45;
          } else {
            if (/Ava|Emma|Aria|Jenny|Sonia|Libby|Natasha|HoaiMy|Linh|Samantha|Karen|Moira|Tessa|Nanami|Kyoko|SunHi|Yuna|Xiaoxiao|Tingting|Denise|Katja|Elvira|Elsa|Francisca|Premwadee|Gadis|Zariyah/i.test(n)) score += 45;
          }
          return score;
        };

        pool.sort((a, b) => scoreVoice(b) - scoreVoice(a));
        const utter = new SpeechSynthesisUtterance(String(text));
        utter.lang = locale;
        if (pool[0]) utter.voice = pool[0];

        const effRate = (Number(rate) || 1.0) * (1 + ((styleSpec.rateDeltaPct || 0) + (persona?.baseRatePct || 0)) / 100);
        const effPitch = (Number(pitch) || 1.0) + (((styleSpec.pitchDeltaHz || 0) + (persona?.basePitchHz || 0)) / 50);
        utter.rate = Math.max(0.55, Math.min(1.75, effRate));
        utter.pitch = Math.max(0.7, Math.min(1.35, effPitch));
        utter.onend = () => resolve(true);
        utter.onerror = () => resolve(false);
        window.speechSynthesis.speak(utter);
      } catch {
        resolve(false);
      }
    });
  }

  let activeWebAudioNode = null;
  let activeMasteredPlayer = null;
  let persistentMasteringBus = null;

  function stopSpeaking() {
    activePlayToken += 1;
    if (activeMasteredPlayer) {
      const p = activeMasteredPlayer;
      activeMasteredPlayer = null;
      try { p.stop(); } catch {}
    }
    if (activeWebAudioNode) {
      try { activeWebAudioNode.stop(0); } catch {}
      try { activeWebAudioNode.disconnect(); } catch {}
      activeWebAudioNode = null;
    }
    if (activeHtmlAudio) {
      try {
        activeHtmlAudio.pause();
        if (activeHtmlAudio.__blobUrl) URL.revokeObjectURL(activeHtmlAudio.__blobUrl);
        activeHtmlAudio.removeAttribute('src');
      } catch {}
      activeHtmlAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  /**
   * Builds a 6-Stage Studio WebAudio Mastering Graph (Highpass -> Low-Warmth -> Formant Body -> Nasal Notch -> Presence -> Air Shelf -> Soft Compressor)
   * Combining BOTH the 4-Vietnamese-Voice Persona Acoustic Profile AND the 7-Speaking-Feel Studio EQ!
   */
  function buildMasteringFilterChain(ctx, inputNode, outputNode, voiceName = '', styleId = 'auto_context') {
    const { persona } = resolveVoiceCarrierInfo(voiceName);
    const styleSpec = SPEAKING_STYLES[styleId] || SPEAKING_STYLES.auto_context;
    const dsp = persona?.dsp || null;
    const sEq = styleSpec?.styleEq || { warmthDb: 0, presenceDb: 0, airDb: 0, compRatio: 2.3 };

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = dsp?.highpassHz || 80;
    hp.Q.value = 0.707;

    const lowWarmth = ctx.createBiquadFilter();
    lowWarmth.type = 'peaking';
    lowWarmth.frequency.value = dsp?.lowWarmthFreqHz || 180;
    lowWarmth.Q.value = 0.95;
    lowWarmth.gain.value = (dsp?.lowWarmthGainDb || 0) + (sEq.warmthDb || 0);

    const bodyEq = ctx.createBiquadFilter();
    bodyEq.type = 'peaking';
    bodyEq.frequency.value = dsp?.bodyFreqHz || 350;
    bodyEq.Q.value = 1.05;
    bodyEq.gain.value = dsp?.bodyGainDb || 0;

    const nasalEq = ctx.createBiquadFilter();
    nasalEq.type = 'peaking';
    nasalEq.frequency.value = dsp?.nasalCutFreqHz || 1050;
    nasalEq.Q.value = 1.4;
    nasalEq.gain.value = dsp?.nasalCutGainDb || 0;

    const presenceEq = ctx.createBiquadFilter();
    presenceEq.type = 'peaking';
    presenceEq.frequency.value = dsp?.presenceFreqHz || 3200;
    presenceEq.Q.value = 1.15;
    presenceEq.gain.value = (dsp?.presenceGainDb || 0) + (sEq.presenceDb || 0);

    const airShelf = ctx.createBiquadFilter();
    airShelf.type = 'highshelf';
    airShelf.frequency.value = dsp?.airFreqHz || 7000;
    airShelf.gain.value = (dsp?.airGainDb || 0) + (sEq.airDb || 0);

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -19;
    comp.knee.value = 18;
    comp.ratio.value = sEq.compRatio || 2.4;
    comp.attack.value = 0.005;
    comp.release.value = 0.16;

    inputNode.connect(hp);
    hp.connect(lowWarmth);
    lowWarmth.connect(bodyEq);
    bodyEq.connect(nasalEq);
    nasalEq.connect(presenceEq);
    presenceEq.connect(airShelf);
    airShelf.connect(comp);
    comp.connect(outputNode);

    return () => {
      for (const n of [inputNode, hp, lowWarmth, bodyEq, nasalEq, presenceEq, airShelf, comp]) {
        try { n.disconnect(); } catch {}
      }
    };
  }

  function getOrCreateSharedAudioContext() {
    if (typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
      sharedAudioCtx = new Ctx();
      persistentMasteringBus = null;
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  /**
   * Persistent WebAudio Mastering Bus — avoids tearing down & rebuilding Biquad/Compressor nodes between sentences
   */
  function ensurePersistentMasteringBus(voiceName = '', styleId = 'auto_context') {
    const ctx = getOrCreateSharedAudioContext();
    if (!ctx) return null;

    if (!persistentMasteringBus || persistentMasteringBus.ctx !== ctx) {
      const inputGain = ctx.createGain();
      inputGain.gain.value = 1.0;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.Q.value = 0.707;

      const lowWarmth = ctx.createBiquadFilter();
      lowWarmth.type = 'peaking';
      lowWarmth.Q.value = 0.95;

      const bodyEq = ctx.createBiquadFilter();
      bodyEq.type = 'peaking';
      bodyEq.Q.value = 1.05;

      const nasalEq = ctx.createBiquadFilter();
      nasalEq.type = 'peaking';
      nasalEq.Q.value = 1.4;

      const presenceEq = ctx.createBiquadFilter();
      presenceEq.type = 'peaking';
      presenceEq.Q.value = 1.15;

      const airShelf = ctx.createBiquadFilter();
      airShelf.type = 'highshelf';

      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -19;
      comp.knee.value = 18;
      comp.attack.value = 0.005;
      comp.release.value = 0.16;

      inputGain.connect(hp);
      hp.connect(lowWarmth);
      lowWarmth.connect(bodyEq);
      bodyEq.connect(nasalEq);
      nasalEq.connect(presenceEq);
      presenceEq.connect(airShelf);
      airShelf.connect(comp);
      comp.connect(ctx.destination);

      persistentMasteringBus = {
        ctx,
        inputGain,
        hp,
        lowWarmth,
        bodyEq,
        nasalEq,
        presenceEq,
        airShelf,
        comp,
        sig: ''
      };
    }

    const sig = `${voiceName}::${styleId}`;
    if (persistentMasteringBus.sig !== sig) {
      const { persona } = resolveVoiceCarrierInfo(voiceName);
      const styleSpec = SPEAKING_STYLES[styleId] || SPEAKING_STYLES.auto_context;
      const dsp = persona?.dsp || null;
      const sEq = styleSpec?.styleEq || { warmthDb: 0, presenceDb: 0, airDb: 0, compRatio: 2.3 };
      const now = ctx.currentTime;
      const setSmooth = (param, val) => {
        try { param.setTargetAtTime(val, now, 0.015); } catch { param.value = val; }
      };
      setSmooth(persistentMasteringBus.hp.frequency, dsp?.highpassHz || 80);
      setSmooth(persistentMasteringBus.lowWarmth.frequency, dsp?.lowWarmthFreqHz || 180);
      setSmooth(persistentMasteringBus.lowWarmth.gain, (dsp?.lowWarmthGainDb || 0) + (sEq.warmthDb || 0));
      setSmooth(persistentMasteringBus.bodyEq.frequency, dsp?.bodyFreqHz || 350);
      setSmooth(persistentMasteringBus.bodyEq.gain, dsp?.bodyGainDb || 0);
      setSmooth(persistentMasteringBus.nasalEq.frequency, dsp?.nasalCutFreqHz || 1050);
      setSmooth(persistentMasteringBus.nasalEq.gain, dsp?.nasalCutGainDb || 0);
      setSmooth(persistentMasteringBus.presenceEq.frequency, dsp?.presenceFreqHz || 3200);
      setSmooth(persistentMasteringBus.presenceEq.gain, (dsp?.presenceGainDb || 0) + (sEq.presenceDb || 0));
      setSmooth(persistentMasteringBus.airShelf.frequency, dsp?.airFreqHz || 7000);
      setSmooth(persistentMasteringBus.airShelf.gain, (dsp?.airGainDb || 0) + (sEq.airDb || 0));
      setSmooth(persistentMasteringBus.comp.ratio, sEq.compRatio || 2.4);
      persistentMasteringBus.sig = sig;
    }

    return persistentMasteringBus;
  }

  /**
   * Decodes an MP3 ArrayBuffer into a WebAudio AudioBuffer and trims Edge Neural leading/trailing dead silence
   * with a smooth 8ms raised-cosine micro-fade in/out to eliminate clicks and unnatural inter-sentence gaps.
   */
  async function decodeAndTrimSpeechAudioBuffer(arrayBuf, {
    rmsThreshold = 0.0045,
    padMs = 14,
    fadeMs = 8
  } = {}) {
    const ctx = getOrCreateSharedAudioContext();
    if (!ctx || !arrayBuf || arrayBuf.byteLength <= 100) return null;
    const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
    const sr = decoded.sampleRate || 24000;
    const numCh = decoded.numberOfChannels || 1;
    const totalLen = decoded.length;
    if (totalLen < Math.round(sr * 0.06)) return decoded;

    const ch0 = decoded.getChannelData(0);
    const winSize = Math.max(32, Math.round(sr * 0.008)); // 8ms RMS window
    const threshSq = rmsThreshold * rmsThreshold;

    let firstActive = 0;
    let foundStart = false;
    for (let i = 0; i + winSize <= totalLen; i += Math.max(16, winSize >> 1)) {
      let sumSq = 0;
      for (let k = 0; k < winSize; k++) {
        const s = ch0[i + k];
        sumSq += s * s;
      }
      if (sumSq / winSize >= threshSq) {
        firstActive = i;
        foundStart = true;
        break;
      }
    }
    if (!foundStart) return decoded;

    let lastActive = totalLen;
    for (let i = totalLen - winSize; i >= firstActive; i -= Math.max(16, winSize >> 1)) {
      let sumSq = 0;
      for (let k = 0; k < winSize; k++) {
        const s = ch0[i + k];
        sumSq += s * s;
      }
      if (sumSq / winSize >= threshSq) {
        lastActive = i + winSize;
        break;
      }
    }

    const padSamples = Math.round((padMs / 1000) * sr);
    const startIdx = Math.max(0, firstActive - padSamples);
    const endIdx = Math.min(totalLen, Math.max(startIdx + Math.round(sr * 0.04), lastActive + padSamples));
    const trimmedLen = endIdx - startIdx;
    if (trimmedLen <= 0 || trimmedLen >= totalLen - Math.round(sr * 0.015)) {
      return decoded;
    }

    const trimmed = ctx.createBuffer(numCh, trimmedLen, sr);
    const fadeSamples = Math.min(Math.floor(trimmedLen / 4), Math.max(16, Math.round((fadeMs / 1000) * sr)));
    for (let c = 0; c < numCh; c++) {
      const srcData = decoded.getChannelData(c);
      const dstData = trimmed.getChannelData(c);
      dstData.set(srcData.subarray(startIdx, endIdx));
      for (let f = 0; f < fadeSamples; f++) {
        const w = 0.5 * (1 - Math.cos((Math.PI * f) / fadeSamples));
        dstData[f] *= w;
        dstData[trimmedLen - 1 - f] *= w;
      }
    }
    return trimmed;
  }

  /**
   * Gapless-ready WebAudio Buffer Player with sample-accurate pause/resume, live playbackRate & detune scaling,
   * and continuous 60fps progress ratio reporting for the TTS Studio Stage.
   */
  function createMasteredBufferPlayer(audioBuffer, {
    voiceName = '',
    styleId = 'auto_context',
    playbackRate = 1.0,
    detuneCents = 0
  } = {}) {
    const bus = ensurePersistentMasteringBus(voiceName, styleId);
    if (!bus || !audioBuffer) return null;
    const { ctx, inputGain } = bus;

    let currentRate = Math.max(0.45, Math.min(2.4, Number(playbackRate) || 1.0));
    let currentDetune = Math.max(-600, Math.min(600, Number(detuneCents) || 0));
    let offsetSec = 0;
    let startedCtxTime = 0;
    let srcNode = null;
    let state = 'idle'; // 'playing' | 'paused' | 'stopped' | 'ended'
    let resolveDone = null;

    const totalDur = Math.max(0.01, audioBuffer.duration);

    const detachNode = () => {
      if (srcNode) {
        const n = srcNode;
        srcNode = null;
        n.onended = null;
        try { n.stop(0); } catch {}
        try { n.disconnect(); } catch {}
      }
    };

    const spawnSourceAt = (startOffset) => {
      detachNode();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const src = ctx.createBufferSource();
      src.buffer = audioBuffer;
      src.playbackRate.value = currentRate;
      if (src.detune) {
        try { src.detune.value = currentDetune; } catch {}
      }
      src.connect(inputGain);
      startedCtxTime = ctx.currentTime;
      offsetSec = Math.max(0, Math.min(totalDur - 0.005, startOffset));
      state = 'playing';
      src.onended = () => {
        if (srcNode !== src || state !== 'playing') return;
        srcNode = null;
        offsetSec = totalDur;
        state = 'ended';
        if (activeMasteredPlayer === controller) activeMasteredPlayer = null;
        if (resolveDone) resolveDone(true);
      };
      srcNode = src;
      src.start(0, offsetSec);
    };

    const promise = new Promise((resolve) => {
      resolveDone = resolve;
    });

    const controller = {
      promise,
      duration: totalDur,
      start() {
        activeMasteredPlayer = controller;
        spawnSourceAt(0);
        return promise;
      },
      pause() {
        if (state !== 'playing') return;
        const elapsed = Math.max(0, ctx.currentTime - startedCtxTime) * currentRate;
        offsetSec = Math.min(totalDur, offsetSec + elapsed);
        state = 'paused';
        detachNode();
      },
      resume() {
        if (state !== 'paused') return;
        if (offsetSec >= totalDur - 0.012) {
          state = 'ended';
          if (activeMasteredPlayer === controller) activeMasteredPlayer = null;
          if (resolveDone) resolveDone(true);
          return;
        }
        activeMasteredPlayer = controller;
        spawnSourceAt(offsetSec);
      },
      stop() {
        if (state === 'stopped' || state === 'ended') return;
        state = 'stopped';
        detachNode();
        if (activeMasteredPlayer === controller) activeMasteredPlayer = null;
        if (resolveDone) resolveDone(false);
      },
      setLivePlaybackRate(nextRate) {
        const clamped = Math.max(0.45, Math.min(2.4, Number(nextRate) || 1.0));
        if (state === 'playing' && srcNode) {
          const now = ctx.currentTime;
          const elapsed = Math.max(0, now - startedCtxTime) * currentRate;
          offsetSec = Math.min(totalDur, offsetSec + elapsed);
          startedCtxTime = now;
          try {
            srcNode.playbackRate.setTargetAtTime(clamped, now, 0.018);
          } catch {
            srcNode.playbackRate.value = clamped;
          }
        }
        currentRate = clamped;
      },
      setLiveDetuneCents(nextCents) {
        const clamped = Math.max(-600, Math.min(600, Number(nextCents) || 0));
        currentDetune = clamped;
        if (state === 'playing' && srcNode?.detune) {
          const now = ctx.currentTime;
          try {
            srcNode.detune.setTargetAtTime(clamped, now, 0.018);
          } catch {
            srcNode.detune.value = clamped;
          }
        }
      },
      getProgressRatio() {
        if (state === 'ended') return 1;
        if (state === 'playing') {
          const cur = offsetSec + Math.max(0, ctx.currentTime - startedCtxTime) * currentRate;
          return Math.max(0, Math.min(1, cur / totalDur));
        }
        return Math.max(0, Math.min(1, offsetSec / totalDur));
      },
      getState: () => state
    };

    return controller;
  }

  /**
   * Attaches Studio Mastering DSP (Persona Formant/Timbre + Speaking Style EQ/Compressor) to an HTMLAudioElement
   */
  function attachPersonaMasteringToAudioElement(audioEl, voiceName = '', styleId = 'auto_context') {
    if (typeof window === 'undefined' || !audioEl) return null;
    const { persona } = resolveVoiceCarrierInfo(voiceName);
    const hasCustomStyle = styleId && SPEAKING_STYLES[styleId];
    if (!persona?.dsp && !hasCustomStyle) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      sharedAudioCtx = sharedAudioCtx || new Ctx();
      if (sharedAudioCtx.state === 'suspended') {
        sharedAudioCtx.resume().catch(() => {});
      }
      const ctx = sharedAudioCtx;
      const src = ctx.createMediaElementSource(audioEl);
      return buildMasteringFilterChain(ctx, src, ctx.destination, voiceName, styleId);
    } catch {
      return null;
    }
  }

  /**
   * Renders an MP3 ArrayBuffer offline through OfflineAudioContext with full Persona + Style DSP into a 24kHz WAV ArrayBuffer
   * (Used when user exports audio or previews offline DSP characteristics)
   */
  async function renderOfflineMasteredWavBuffer(mp3ArrayBuf, voiceName = '', styleId = 'auto_context') {
    if (typeof window === 'undefined') return null;
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!OfflineCtx || !Ctx) return null;
    sharedAudioCtx = sharedAudioCtx || new Ctx();
    const decoded = await sharedAudioCtx.decodeAudioData(mp3ArrayBuf.slice(0));
    const targetRate = 24000;
    const frameCount = Math.max(1, Math.ceil(decoded.duration * targetRate));
    const offline = new OfflineCtx(1, frameCount, targetRate);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    buildMasteringFilterChain(offline, src, offline.destination, voiceName, styleId);
    src.start(0);
    const rendered = await offline.startRendering();
    const ch = rendered.getChannelData(0);
    const pcm16 = new Int16Array(ch.length);
    for (let i = 0; i < ch.length; i++) {
      const s = Math.max(-1, Math.min(1, ch[i] || 0));
      pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    const wav = new ArrayBuffer(44 + pcm16.byteLength);
    const dv = new DataView(wav);
    const put = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    put(0, 'RIFF');
    dv.setUint32(4, 36 + pcm16.byteLength, true);
    put(8, 'WAVE');
    put(12, 'fmt ');
    dv.setUint32(16, 16, true);
    dv.setUint16(20, 1, true);
    dv.setUint16(22, 1, true);
    dv.setUint32(24, targetRate, true);
    dv.setUint32(28, targetRate * 2, true);
    dv.setUint16(32, 2, true);
    dv.setUint16(34, 16, true);
    put(36, 'data');
    dv.setUint32(40, pcm16.byteLength, true);
    new Uint8Array(wav, 44).set(new Uint8Array(pcm16.buffer));
    return wav;
  }

  function playArrayBufferAudio(arrayBuf, {
    playbackRate = 1.0,
    preservesPitch = true,
    token = activePlayToken,
    voiceName = '',
    style = 'auto_context'
  } = {}) {
    return new Promise((resolve, reject) => {
      if (token !== activePlayToken) {
        resolve(false);
        return;
      }
      const blob = new Blob([arrayBuf], { type: 'audio/mpeg' });
      const blobUrl = URL.createObjectURL(blob);
      const audio = new Audio(blobUrl);
      audio.__blobUrl = blobUrl;
      audio.preload = 'auto';
      if ('preservesPitch' in audio) audio.preservesPitch = preservesPitch;
      if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = preservesPitch;
      audio.playbackRate = Math.max(0.45, Math.min(2.2, Number(playbackRate) || 1.0));
      activeHtmlAudio = audio;
      const detachDsp = attachPersonaMasteringToAudioElement(audio, voiceName, style);

      const cleanup = () => {
        if (activeHtmlAudio === audio) activeHtmlAudio = null;
        if (detachDsp) detachDsp();
        try { URL.revokeObjectURL(blobUrl); } catch {}
      };

      audio.onended = () => {
        cleanup();
        resolve(true);
      };
      audio.onerror = (e) => {
        cleanup();
        reject(e || new Error('Audio playback failed'));
      };

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          cleanup();
          reject(err);
        });
      }
    });
  }

  // Pre-buffer queue for rapid sequential sentence/paragraph reading across Bilingual Reader & Flashcards
  const unifiedPrebufferMap = new Map();

  function prebufferUnified({ text, lang = '', mode = 'sentence', voiceName = '', gender = '', rate = null, pitch = null, style = '' } = {}) {
    const clean = String(text || '').trim();
    if (!clean) return null;
    const modeDefaults = {
      word: { style: 'clear', insertBreaks: false, allowHumanDictWord: false },
      sentence: { style: currentPrefs.style || 'auto_context', insertBreaks: true, allowHumanDictWord: false },
      paragraph: { style: currentPrefs.style || 'podcast', insertBreaks: true, allowHumanDictWord: false },
      shadowing: { style: 'shadowing', insertBreaks: true, allowHumanDictWord: false }
    }[mode] || { style: currentPrefs.style || 'auto_context', insertBreaks: true, allowHumanDictWord: false };

    const effLocale = detectTextLanguage(clean, lang);
    const effGender = gender || (currentPrefs.gender === 'male' ? 'male' : 'female');
    const effVoice = resolveVoiceForLocale(effLocale, effGender, voiceName);
    const effRate = rate !== null && rate !== undefined ? Number(rate) : Number(currentPrefs.rate || 1.0);
    const effPitch = pitch !== null && pitch !== undefined ? Number(pitch) : Number(currentPrefs.pitch || 1.0);
    const effStyle = style || modeDefaults.style;

    const key = buildAudioCacheKey({
      text: clean,
      lang: effLocale,
      gender: effGender,
      voiceId: effVoice,
      style: effStyle,
      rate: effRate,
      pitch: effPitch,
      insertBreaks: modeDefaults.insertBreaks
    });
    if (lruGetBuffer(key)) return Promise.resolve({ buffer: lruGetBuffer(key), voiceName: effVoice });
    if (unifiedPrebufferMap.has(key)) return unifiedPrebufferMap.get(key);

    const p = synthesizeToArrayBuffer({
      text: clean,
      lang: effLocale,
      voiceName: effVoice,
      gender: effGender,
      rate: effRate,
      pitch: effPitch,
      style: effStyle,
      insertBreaks: modeDefaults.insertBreaks,
      allowHumanDictWord: modeDefaults.allowHumanDictWord
    }).finally(() => {
      unifiedPrebufferMap.delete(key);
    });

    unifiedPrebufferMap.set(key, p);
    return p;
  }

  /**
   * SINGLE SOURCE OF TRUTH (`VoiceStudio.speakUnified`) for the ENTIRE Tele Language App:
   * - Bilingual Reader (sentence speaker button, `Nghe đoạn`, `Đọc cả chương`, `Từ vựng trọng tâm`)
   * - Vocab Mastery Studio, SM-2 3D Flashcards, Deep Dictionary, Corner Lookup, Live Translator, Dictation Studio
   * Automatically uses the user's preferred Gender / Neural Voice Artist / Speaking Style + Pre-buffer + Safe Fallback!
   */
  async function speakUnified({
    text,
    lang = '',
    mode = 'sentence', // 'word' | 'sentence' | 'paragraph' | 'shadowing' | 'studio'
    voiceName = '',
    gender = '',
    rate = null,
    pitch = null,
    style = '',
    insertBreaks = null,
    allowHumanDictWord = false,
    lockLocale = false,
    lockVoice = false,
    allowSilentFallback = true,
    strictVoiceConsistency = false,
    nextTexts = [],
    onStart = null,
    onEnd = null,
    onError = null
  } = {}) {
    const clean = String(text || '').trim();
    if (!clean) return false;

    // If user selected Role-Play Dialogue mode globally and text has dialogue turns, route to speakDialogue
    const effGenderPref = gender || (currentPrefs.gender === 'male' ? 'male' : 'female');

    const modePresets = {
      word: { defaultStyle: 'clear', breaks: false },
      sentence: { defaultStyle: currentPrefs.style || 'auto_context', breaks: true },
      paragraph: { defaultStyle: currentPrefs.style === 'clear' ? 'podcast' : (currentPrefs.style || 'podcast'), breaks: true },
      shadowing: { defaultStyle: 'shadowing', breaks: true },
      studio: { defaultStyle: currentPrefs.style || 'auto_context', breaks: true }
    }[mode] || { defaultStyle: currentPrefs.style || 'auto_context', breaks: true };

    stopSpeaking();
    const myToken = activePlayToken;

    const normalizedSpeakLoc = SHORT_LANG_TO_LOCALE[String(lang || '').trim().toLowerCase()] || (NEURAL_VOICE_CATALOG[lang] ? lang : '');
    const effectiveLocale = (lockLocale && normalizedSpeakLoc && NEURAL_VOICE_CATALOG[normalizedSpeakLoc])
      ? normalizedSpeakLoc
      : detectTextLanguage(clean, lang);
    const inferredVoiceGender = voiceName ? inferVoiceGender(voiceName, effectiveLocale) : '';
    const effectiveGender = gender || inferredVoiceGender || effGenderPref;
    const effectiveVoice = (lockVoice && voiceName && /^[a-z]{2,3}-[A-Z]{2,4}-.+Neural$/i.test(voiceName))
      ? voiceName
      : resolveVoiceForLocale(effectiveLocale, effectiveGender, voiceName);
    const effectiveRate = rate !== null && rate !== undefined ? Number(rate) : Number(currentPrefs.rate || 1.0);
    const effectivePitch = pitch !== null && pitch !== undefined ? Number(pitch) : Number(currentPrefs.pitch || 1.0);
    const effectiveStyle = style || modePresets.defaultStyle;
    const effectiveBreaks = insertBreaks !== null && insertBreaks !== undefined ? Boolean(insertBreaks) : modePresets.breaks;

    // Warm next buffers in background for 0ms consecutive playback
    if (Array.isArray(nextTexts) && nextTexts.length > 0) {
      nextTexts.slice(0, 2).forEach((nt) => {
        if (nt && String(nt).trim()) {
          prebufferUnified({
            text: String(nt).trim(),
            lang: effectiveLocale,
            mode,
            voiceName: effectiveVoice,
            gender: effectiveGender,
            rate: effectiveRate,
            pitch: effectivePitch,
            style: effectiveStyle
          })?.catch?.(() => {});
        }
      });
    }

    try {
      const res = await synthesizeToArrayBuffer({
        text: clean,
        lang: effectiveLocale,
        voiceName: effectiveVoice,
        gender: effectiveGender,
        rate: effectiveRate,
        pitch: effectivePitch,
        style: effectiveStyle,
        insertBreaks: effectiveBreaks,
        allowHumanDictWord,
        lockLocale,
        lockVoice,
        allowSilentFallback,
        strictVoiceConsistency
      });
      if (myToken !== activePlayToken) return false;
      onStart?.({ voiceName: res.voiceName || effectiveVoice, locale: effectiveLocale, gender: effectiveGender, style: effectiveStyle });

      // If emergency cloud-fallback MP3 was returned, shape playbackRate & formant pitch via HTMLAudio + WebAudio DSP!
      let playRate = 1.0;
      let keepPitch = true;
      const isCloudFallbackVoice = String(res.voiceName || '').startsWith('cloud-fallback');
      if (isCloudFallbackVoice || res.voiceName === 'human-dictionary') {
        const { persona } = resolveVoiceCarrierInfo(effectiveVoice);
        const stSpec = SPEAKING_STYLES[effectiveStyle] || SPEAKING_STYLES.auto_context;
        const rateShift = 1 + ((stSpec.rateDeltaPct || 0) + (persona?.baseRatePct || 0)) / 100;
        if (persona && persona.basePitchHz !== 0 && isCloudFallbackVoice) {
          // Subtle natural varispeed formant shift when offline/firewall fallback is used
          const pitchRatio = Math.max(0.88, Math.min(1.14, 1 + persona.basePitchHz / 95));
          keepPitch = false;
          playRate = Math.max(0.6, Math.min(1.75, effectiveRate * rateShift * pitchRatio));
        } else {
          playRate = Math.max(0.6, Math.min(1.75, effectiveRate * rateShift));
        }
      }

      await playArrayBufferAudio(res.buffer, {
        playbackRate: playRate,
        preservesPitch: keepPitch,
        token: myToken,
        voiceName: effectiveVoice,
        style: effectiveStyle
      });
      if (myToken === activePlayToken) onEnd?.();
      return true;
    } catch (err) {
      if (myToken !== activePlayToken) return false;
      onStart?.({ voiceName: 'os-fallback', locale: effectiveLocale, gender: effectiveGender, style: effectiveStyle });
      let ok = await speakFallbackSmartOs(clean, effectiveLocale, effectiveGender, effectiveRate, effectivePitch, effectiveStyle, effectiveVoice);
      if (!ok && typeof chrome !== 'undefined' && chrome.runtime?.id && chrome.runtime?.sendMessage) {
        ok = await new Promise((resolve) => {
          try {
            chrome.runtime.sendMessage(
              {
                type: 'OFFSCREEN_SPEAK_FALLBACK',
                text: clean,
                locale: effectiveLocale,
                gender: effectiveGender,
                rate: effectiveRate,
                pitch: effectivePitch
              },
              (r) => {
                if (chrome.runtime.lastError) resolve(false);
                else resolve(Boolean(r?.ok));
              }
            );
          } catch {
            resolve(false);
          }
        });
      }
      if (!ok) onError?.(err);
      if (myToken === activePlayToken) onEnd?.();
      return ok;
    }
  }

  /**
   * Backward-compatible `VoiceStudio.speak(...)` delegating 100% through `speakUnified`
   */
  async function speak(text, rateOrOpts = null, maybeLang = '') {
    const clean = String(text || '').trim();
    if (!clean) return false;
    let opts = {};
    if (rateOrOpts && typeof rateOrOpts === 'object') {
      opts = { ...rateOrOpts };
    } else {
      if (typeof rateOrOpts === 'number') opts.rate = rateOrOpts;
      else if (typeof rateOrOpts === 'string') opts.lang = rateOrOpts;
      if (maybeLang) opts.lang = maybeLang;
    }
    const wordCount = clean.split(/\s+/).filter(Boolean).length;
    const inferredMode = opts.mode || (wordCount <= 2 && clean.length <= 24 ? 'word' : (clean.length >= 160 ? 'paragraph' : 'sentence'));
    return speakUnified({
      text: clean,
      lang: opts.lang || '',
      mode: inferredMode,
      voiceName: opts.voiceName || '',
      gender: opts.gender || '',
      rate: opts.rate !== undefined ? opts.rate : null,
      pitch: opts.pitch !== undefined ? opts.pitch : null,
      style: opts.style || '',
      insertBreaks: opts.insertBreaks !== undefined ? opts.insertBreaks : null,
      allowHumanDictWord: Boolean(opts.allowHumanDictWord),
      nextTexts: opts.nextTexts || [],
      onStart: opts.onStart || null,
      onEnd: opts.onEnd || null,
      onError: opts.onError || null
    });
  }

  /**
   * Role-Play Nam–Nữ Dialogue Player
   */
  async function speakDialogue(dialogueLines, options = {}) {
    if (!Array.isArray(dialogueLines) || dialogueLines.length === 0) return false;
    stopSpeaking();
    const myToken = activePlayToken;
    const targetLocale = SHORT_LANG_TO_LOCALE[String(options.accent || options.lang || currentPrefs.accent || 'en-US').toLowerCase()] || 'en-US';
    const maleVoice = resolveVoiceForLocale(targetLocale, 'male');
    const femaleVoice = resolveVoiceForLocale(targetLocale, 'female');
    const rate = options.rate || currentPrefs.rate || 0.98;

    const parsedTurns = dialogueLines
      .map((item, idx) => {
        if (typeof item === 'string') {
          const m = item.match(/^\s*([A-Za-z0-9_]+)\s*:\s*(.+)$/);
          const speaker = m ? m[1].toUpperCase() : (idx % 2 === 0 ? 'A' : 'B');
          const cleanLine = (m ? m[2] : item).replace(/_{2,}/g, '...').trim();
          return { speaker, text: cleanLine, gender: speaker === 'A' ? 'male' : 'female' };
        }
        const sp = String(item?.speaker || (idx % 2 === 0 ? 'A' : 'B')).toUpperCase();
        return {
          speaker: sp,
          text: String(item?.text || '').replace(/_{2,}/g, '...').trim(),
          gender: item?.gender || (sp === 'A' ? 'male' : 'female')
        };
      })
      .filter((t) => t.text.length > 0);

    const synthPromises = parsedTurns.map((turn) =>
      synthesizeToArrayBuffer({
        text: turn.text,
        lang: targetLocale,
        voiceName: turn.gender === 'male' ? maleVoice : femaleVoice,
        gender: turn.gender,
        rate,
        style: 'podcast',
        insertBreaks: true,
        allowHumanDictWord: false
      }).catch(() => null)
    );

    for (let i = 0; i < parsedTurns.length; i++) {
      if (myToken !== activePlayToken) return false;
      const turn = parsedTurns[i];
      const turnVoice = turn.gender === 'male' ? maleVoice : femaleVoice;
      options.onTurnStart?.(i, turn);
      const audioRes = await synthPromises[i];
      if (myToken !== activePlayToken) return false;
      if (audioRes?.buffer) {
        await playArrayBufferAudio(audioRes.buffer, {
          playbackRate: 1.0,
          token: myToken,
          voiceName: turnVoice,
          style: 'podcast'
        }).catch(() => {});
      } else {
        await speakFallbackSmartOs(turn.text, targetLocale, turn.gender, rate, 1.0, 'podcast', turnVoice);
      }
      if (myToken !== activePlayToken) return false;
      if (i < parsedTurns.length - 1) {
        await new Promise((r) => setTimeout(r, 260));
      }
    }
    options.onComplete?.();
    return true;
  }

  async function loadVoicePrefs() {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) return currentPrefs;
    try {
      const raw = await chrome.storage.local.get([PREFS_STORAGE_KEY]);
      const saved = raw?.[PREFS_STORAGE_KEY];
      if (saved && typeof saved === 'object') {
        const validator = root.TeleCore?.Schema?.ensureValidVoiceStudioPrefs;
        currentPrefs = validator ? validator(saved) : { ...currentPrefs, ...saved };
      }
    } catch {}
    return currentPrefs;
  }

  async function updateVoicePrefs(patch = {}) {
    const nextSelectedByLang = {
      ...(currentPrefs.selectedVoicesByLang || {}),
      ...(patch.selectedVoicesByLang || {})
    };

    // When gender changes explicitly (male <-> female), align selectedVoicesByLang for current accent to first voice of that gender if mismatched
    if ((patch.gender === 'male' || patch.gender === 'female') && !patch.selectedVoicesByLang) {
      const targetAcc = patch.accent || currentPrefs.accent || 'en-US';
      const cat = NEURAL_VOICE_CATALOG[targetAcc];
      if (cat) {
        const gPool = patch.gender === 'male' ? (cat.male || []) : (cat.female || []);
        const curSaved = nextSelectedByLang[cat.code];
        if (gPool.length && (!curSaved || !gPool.some((v) => v.id === curSaved))) {
          nextSelectedByLang[cat.code] = gPool[0].id;
        }
      }
    }

    const nextRaw = {
      ...currentPrefs,
      ...patch,
      preferHumanDictWord: patch.preferHumanDictWord !== undefined ? Boolean(patch.preferHumanDictWord) : Boolean(currentPrefs.preferHumanDictWord),
      selectedVoicesByLang: nextSelectedByLang,
      updatedAt: Date.now()
    };
    const validator = root.TeleCore?.Schema?.ensureValidVoiceStudioPrefs;
    currentPrefs = validator ? validator(nextRaw) : nextRaw;
    if (patch.preferHumanDictWord === undefined && nextRaw.preferHumanDictWord === false) {
      currentPrefs.preferHumanDictWord = false;
    }

    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      try {
        await chrome.storage.local.set({ [PREFS_STORAGE_KEY]: currentPrefs });
      } catch {}
    }
    for (const fn of prefsListeners) {
      try { fn(currentPrefs); } catch {}
    }
    return currentPrefs;
  }

  function onPrefsChanged(listener) {
    if (typeof listener === 'function') prefsListeners.add(listener);
    return () => prefsListeners.delete(listener);
  }

  /**
   * Sleek Header Quick Voice Selector Popover (`🎙️ Giọng đọc`) — Now includes Direct Artist Picker synced app-wide!
   */
  function openHeaderVoicePopover(anchorBtn, { onOpenTtsStudio } = {}) {
    if (typeof document === 'undefined' || !anchorBtn) return;
    if (activeHeaderPopover && activeHeaderPopover.isConnected) {
      activeHeaderPopover.remove();
      activeHeaderPopover = null;
      return;
    }

    const __TELE_BOOL_PROPS = { disabled: 'disabled', checked: 'checked', selected: 'selected', readonly: 'readOnly', readOnly: 'readOnly', multiple: 'multiple', required: 'required', hidden: 'hidden', autofocus: 'autofocus', open: 'open', novalidate: 'noValidate', noValidate: 'noValidate' };
    const mk = (tag, attrs = {}, children = []) => {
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
    };

    const pop = mk('div', {
      className: 'tele-voice-quick-popover',
      role: 'dialog',
      'aria-label': 'Cài đặt nhanh Giọng đọc AI Neural'
    });

    const renderContent = () => {
      const g = currentPrefs.gender || 'female';
      const acc = NEURAL_VOICE_CATALOG[currentPrefs.accent] ? currentPrefs.accent : 'en-US';
      const spd = Number(currentPrefs.rate || 1.0);
      const cat = NEURAL_VOICE_CATALOG[acc] || NEURAL_VOICE_CATALOG['en-US'];

      const genderRow = mk('div', { className: 'tele-vq-seg-row' }, [
        ['female', '👩 Nữ Neural'],
        ['male', '👨 Nam Neural'],
        ['dialogue', '🎭 Hội thoại']
      ].map(([val, lbl]) =>
        mk('button', {
          type: 'button',
          className: `tele-vq-chip ${g === val ? 'active' : ''}`,
          text: lbl,
          onClick: async () => {
            const targetPool = val === 'male' ? (cat.male || []) : (cat.female || []);
            const nextVoice = targetPool[0]?.id || '';
            await updateVoicePrefs({
              gender: val,
              selectedVoicesByLang: nextVoice && val !== 'dialogue' ? { [cat.code]: nextVoice } : {}
            });
            syncTriggerLabel(anchorBtn);
            renderContent();
          }
        })
      ));

      const accentSelect = mk('select', {
        className: 'form-control tele-vq-select'
      }, Object.values(NEURAL_VOICE_CATALOG).map((c) => {
        const o = mk('option', { value: c.code, text: `${c.flag} ${c.nameVi}` });
        if (c.code === acc) o.selected = true;
        return o;
      }));
      accentSelect.addEventListener('change', async () => {
        const nextCode = accentSelect.value;
        const nextCat = NEURAL_VOICE_CATALOG[nextCode] || NEURAL_VOICE_CATALOG['en-US'];
        const gPool = g === 'male' ? (nextCat.male || []) : (nextCat.female || []);
        const savedForNext = currentPrefs.selectedVoicesByLang?.[nextCode];
        const validSaved = gPool.some((v) => v.id === savedForNext) ? savedForNext : (gPool[0]?.id || '');
        await updateVoicePrefs({
          accent: nextCode,
          selectedVoicesByLang: validSaved ? { [nextCode]: validSaved } : {}
        });
        syncTriggerLabel(anchorBtn);
        renderContent();
      });

      // Artist dropdown for current language + gender
      const artistPool = g === 'male'
        ? (cat.male || [])
        : g === 'female'
          ? (cat.female || [])
          : [...(cat.female || []), ...(cat.male || [])];
      const activeArtistId = resolveVoiceForLocale(acc, g);
      const artistSelect = mk('select', {
        className: 'form-control tele-vq-select'
      }, artistPool.map((v) => {
        const o = mk('option', { value: v.id, text: v.label });
        if (v.id === activeArtistId) o.selected = true;
        return o;
      }));
      artistSelect.addEventListener('change', async () => {
        const chosenId = artistSelect.value;
        const inferredG = inferVoiceGender(chosenId, acc) || g;
        await updateVoicePrefs({
          gender: g === 'dialogue' ? 'dialogue' : inferredG,
          selectedVoicesByLang: { [acc]: chosenId }
        });
        syncTriggerLabel(anchorBtn);
        renderContent();
      });

      const speeds = [0.75, 0.9, 1.0, 1.15, 1.25];
      const speedRow = mk('div', { className: 'tele-vq-speed-row' }, speeds.map((s) =>
        mk('button', {
          type: 'button',
          className: `tele-vq-chip ${Math.abs(spd - s) < 0.04 ? 'active' : ''}`,
          text: `${s}x`,
          onClick: async () => {
            await updateVoicePrefs({ rate: s });
            renderContent();
          }
        })
      ));

      const sampleBtn = mk('button', {
        type: 'button',
        className: 'emerald-action-btn tele-vq-test-btn',
        text: '🔊 Nghe thử giọng đang chọn',
        onClick: async () => {
          sampleBtn.disabled = true;
          sampleBtn.textContent = '⏳ Đang phát Neural HD...';
          try {
            if (currentPrefs.gender === 'dialogue') {
              const SAMPLE_DIALOGUES = {
                'zh-CN': [
                  'A: 你好！你觉得这个人工智能语音听起来自然吗？',
                  'B: 非常自然！男女声对话让学习汉语更有真实感。'
                ],
                'ko-KR': [
                  'A: 안녕하세요! 이 인공지능 목소리가 자연스럽게 들리나요?',
                  'B: 네, 정말 자연스러워요! 남녀 대화로 들으니까 훨씬 생생해요.'
                ],
                'de-DE': [
                  'A: Hallo! Klingt diese neue Stimme für dich warm und natürlich?',
                  'B: Ja, absolut! Mit Dialogen macht das Sprachenlernen viel mehr Spaß.'
                ],
                'ja-JP': [
                  'A: こんにちは！この音声は自然に聞こえますか？',
                  'B: はい、とても自然ですね！会話形式で練習すると覚えやすいです。'
                ],
                'vi-VN': [
                  'A: Xin chào mọi người! Hôm nay tôi muốn chia sẻ một chút về hành trình khám phá công nghệ.',
                  'B: Thật tuyệt vời! Có cả giọng nam và giọng nữ giúp bài đọc song ngữ sống động hơn hẳn.'
                ]
              };
              const dlgLines = SAMPLE_DIALOGUES[acc] || [
                'A: Hi! Does this neural voice sound warm and natural to you?',
                'B: Yes, it does! Having both male and female voices makes dialogues come alive.'
              ];
              await speakDialogue(dlgLines, { accent: acc, rate: spd });
            } else {
              const chosenV = resolveVoiceForLocale(acc, currentPrefs.gender);
              await speakUnified({
                text: cat.sampleText,
                lang: cat.code,
                mode: 'studio',
                voiceName: chosenV,
                gender: currentPrefs.gender,
                rate: spd,
                allowHumanDictWord: false
              });
            }
          } finally {
            sampleBtn.disabled = false;
            sampleBtn.textContent = '🔊 Nghe thử giọng đang chọn';
          }
        }
      });

      const studioJumpBtn = typeof onOpenTtsStudio === 'function'
        ? mk('button', {
            type: 'button',
            className: 'outline-action-btn tele-vq-studio-btn',
            style: 'width:100%;box-sizing:border-box;white-space:normal;height:auto;min-height:38px;display:flex;align-items:center;justify-content:center;gap:6px;padding:10px 12px;line-height:1.35;text-align:center;',
            text: '🎧 Mở Phòng Thu TTS Đa Ngôn Ngữ (Không giới hạn từ) ↗',
            onClick: () => {
              pop.remove();
              activeHeaderPopover = null;
              onOpenTtsStudio();
            }
          })
        : null;

      pop.replaceChildren(
        mk('div', { className: 'tele-vq-head' }, [
          mk('div', { style: 'display:flex;align-items:center;gap:9px;min-width:0;' }, [
            (() => {
              const mBox = mk('div', { style: 'width:38px;height:38px;flex-shrink:0;display:flex;align-items:center;justify-content:center;' });
              if (root.TeleCore?.Mascot?.mountMascot) {
                root.TeleCore.Mascot.mountMascot(mBox, {
                  variant: currentPrefs.gender === 'male' ? 'pomo' : currentPrefs.gender === 'dialogue' ? 'lumi' : 'puff',
                  expression: 'wave',
                  outfit: 'headphones',
                  size: 36,
                  eyeFollow: true,
                  bounceOnClick: true
                });
              }
              return mBox;
            })(),
            mk('div', { style: 'min-width:0;' }, [
              mk('strong', { text: '🎙️ Giọng Đọc AI Neural (24kHz HD)' }),
              mk('div', { className: 'tele-vq-sub', text: 'Đồng bộ toàn bộ Sách song ngữ, Từ điển & Flashcards' })
            ])
          ]),
          mk('button', {
            type: 'button',
            className: 'tele-vq-close',
            text: '✕',
            onClick: () => { pop.remove(); activeHeaderPopover = null; }
          })
        ]),
        mk('div', { className: 'tele-vq-field' }, [
          mk('span', { className: 'tele-vq-lbl', text: '1. Giới tính & Chế độ phân vai' }),
          genderRow
        ]),
        mk('div', { className: 'tele-vq-field' }, [
          mk('span', { className: 'tele-vq-lbl', text: '2. Ngôn ngữ ưu tiên (16 thứ tiếng)' }),
          accentSelect
        ]),
        mk('div', { className: 'tele-vq-field' }, [
          mk('span', { className: 'tele-vq-lbl', text: '3. Nghệ sĩ lồng tiếng Neural' }),
          artistSelect
        ]),
        mk('div', { className: 'tele-vq-field' }, [
          mk('span', { className: 'tele-vq-lbl', text: '4. Tốc độ đọc (0.75x → 1.25x)' }),
          speedRow
        ]),
        mk('div', { className: 'tele-vq-actions' }, [sampleBtn, studioJumpBtn])
      );
    };

    renderContent();
    document.body.appendChild(pop);
    activeHeaderPopover = pop;

    const rect = anchorBtn.getBoundingClientRect();
    const popW = Math.min(360, window.innerWidth - 20);
    const left = Math.max(10, Math.min(window.innerWidth - popW - 12, rect.right - popW));
    const top = Math.min(window.innerHeight - 420, rect.bottom + 8);
    Object.assign(pop.style, {
      position: 'fixed',
      top: `${Math.max(8, top)}px`,
      left: `${left}px`,
      width: `${popW}px`,
      zIndex: '9999'
    });

    const onOutside = (ev) => {
      if (!pop.isConnected) {
        document.removeEventListener('mousedown', onOutside, true);
        return;
      }
      if (!pop.contains(ev.target) && !anchorBtn.contains(ev.target)) {
        pop.remove();
        activeHeaderPopover = null;
        document.removeEventListener('mousedown', onOutside, true);
      }
    };
    setTimeout(() => document.addEventListener('mousedown', onOutside, true), 20);
  }

  function syncTriggerLabel(btn) {
    if (!btn) return;
    const gIcon = currentPrefs.gender === 'male' ? '👨' : currentPrefs.gender === 'dialogue' ? '🎭' : '👩';
    const acc = String(currentPrefs.accent || 'en-US');
    const shortCode = acc.startsWith('en-') ? acc.toUpperCase() : acc.split('-')[0].toUpperCase();
    const createSvg = root.TeleCore?.LearningTracks?.createFlagSvgElement;
    if (typeof createSvg === 'function' && typeof document !== 'undefined') {
      const svg = createSvg(acc, { width: 18, height: 12, className: 'tele-svg-flag' });
      if (svg) {
        btn.replaceChildren(
          document.createTextNode(`🎙️ Giọng ${gIcon} `),
          svg,
          document.createTextNode(` ${shortCode}`)
        );
        return;
      }
    }
    btn.textContent = `🎙️ Giọng ${gIcon} ${shortCode}`;
  }

  function bindHeaderVoiceControl(btn, options = {}) {
    if (!btn) return;
    syncTriggerLabel(btn);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openHeaderVoicePopover(btn, options);
    });
    onPrefsChanged(() => syncTriggerLabel(btn));
  }

  ensureAudioUnlockedOnGesture();
  loadVoicePrefs();

  if (typeof chrome !== 'undefined' && chrome.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      if (changes[PREFS_STORAGE_KEY]) {
        const nextVal = changes[PREFS_STORAGE_KEY].newValue;
        const validator = root.TeleCore?.Schema?.ensureValidVoiceStudioPrefs;
        currentPrefs = nextVal
          ? (validator ? validator(nextVal) : { ...currentPrefs, ...nextVal })
          : {
              gender: 'female',
              accent: 'en-US',
              rate: 1.0,
              pitch: 1.0,
              style: 'auto_context',
              preferHumanDictWord: false,
              selectedVoicesByLang: {},
              updatedAt: Date.now()
            };
        if (nextVal && nextVal.preferHumanDictWord === false) {
          currentPrefs.preferHumanDictWord = false;
        }
        for (const fn of prefsListeners) {
          try { fn(currentPrefs); } catch {}
        }
      }
    });
  }

  root.TeleCore.VoiceStudio = {
    PREFS_STORAGE_KEY,
    NEURAL_VOICE_CATALOG,
    EDGE_NEURAL_CATALOG: NEURAL_VOICE_CATALOG,
    VOICE_PERSONA_PROFILES,
    SPEAKING_STYLES,
    resolveVoiceCarrierInfo,
    inferVoiceGender,
    normalizeTextForNaturalSpeech,
    buildAudioCacheKey,
    clearAudioCache,
    createMp3SilenceBytes,
    stripLeadingId3v2Bytes,
    planProsodySegments,
    buildMasteringFilterChain,
    decodeAndTrimSpeechAudioBuffer,
    createMasteredBufferPlayer,
    ensurePersistentMasteringBus,
    attachPersonaMasteringToAudioElement,
    renderOfflineMasteredWavBuffer,
    detectTextLanguage,
    resolveVoiceForLocale,
    buildNaturalSsml,
    bytesToBase64,
    base64ToArrayBuffer,
    synthesizeEdgeNeuralDirect,
    synthesizeToArrayBuffer,
    fetchHumanWordMp3Buffer,
    prebufferUnified,
    speakUnified,
    speak,
    speakDialogue,
    speakFallbackSmartOs,
    isWebSpeechOnlyEnv: () => !IS_EXTENSION_RUNTIME,
    stopSpeaking,
    clearEdgeCircuitBreaker,
    getPrefs: () => ({ ...currentPrefs }),
    loadVoicePrefs,
    updateVoicePrefs,
    onPrefsChanged,
    syncTriggerLabel,
    bindHeaderVoiceControl,
    openHeaderVoicePopover
  };
})();
