/*! Tele Language v5.7.1 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  if (window.__TELE_MEDIA_V2__) return;
  window.__TELE_MEDIA_V2__ = true;

  const { safeStorageGet, safeStorageSet, safeSendMessage, isExtensionContextValid } =
    globalThis.TeleCore?.Storage || {};

  const SubtitleStyler = new Proxy({}, { get: (_t, prop) => (globalThis.TeleCore?.SubtitleStyler || {})[prop] });
  const YouTubeStudio = null;
  let ytStudioBridge = null;

  const isYouTube = location.hostname.includes('youtube.com');
  const isNetflix = location.hostname.includes('netflix.com');
  const isTed = location.hostname.includes('ted.com');
  const isCoursera = location.hostname.includes('coursera.org');
  const CEFR_RANK = { ALL: 0, A2: 1, B1: 2, B2: 3, C1: 4, C2: 5 };

  let cfg = {
    extensionEnabled: true,
    phraseChunkingEnabled: true,
    directSubTranslate: true,
    clickableSubtitles: true,
    hoverAutoPause: false,
    pauseOnSubLookup: false,
    blindListeningMode: false,
    dictationEnabled: false,
    cefrFilter: 'A2',
    cefrFilterByLang: {},
    loopCurrentSentence: false,
    dualSubExport: false,
    subExportMode: 'bilingual',
    videoSpeed: 1.0,
    subFontSize: 22,
    subBgOpacity: 82,
    subHighlightColor: 'emerald',
    targetLang: 'vi',
    nativeLanguage: 'vi',
    theme: 'light'
  };

  let subStyleCfg = globalThis.TeleCore?.Schema?.createDefaultSubtitleStyleConfig
    ? globalThis.TeleCore.Schema.createDefaultSubtitleStyleConfig()
    : {};
  let deskCfg = globalThis.TeleCore?.Schema?.createDefaultDeskCustomization
    ? globalThis.TeleCore.Schema.createDefaultDeskCustomization()
    : { worldTheme: 'studio-indigo', mascotOutfit: 'none' };
  let learningProfile = globalThis.TeleCore?.Schema?.createDefaultLearningProfile
    ? globalThis.TeleCore.Schema.createDefaultLearningProfile()
    : { currentCefr: 'A2', dictationMaskRatio: 0.3, weakWords: {} };

  let isUserLoggedIn = false;
  function isAuthSessionValid(auth) {
    return Boolean(auth && typeof auth === 'object' && auth.userId && auth.refreshToken && !auth.needsReauth);
  }

  const MAX_CUE_CACHE_SIZE = 2800;
  const MAX_LIVE_DOM_CUES = 1500;
  const ANTI_FLICKER_GRACE_MS = 320;
  const NEXT_CUE_BRIDGE_MAX_SEC = 0.45;
  const CAPTION_RETRY_BACKOFF_MS = [600, 1000, 1400, 1800, 2400, 3000, 3000, 3500, 4000, 4500];

  const subState = {
    cues: [],
    cuesSource: 'none',
    tracks: [],
    selectedTrackIndex: -1,
    language: '',
    videoTitle: '',
    videoDuration: 0,
    activeIndex: -1,
    lastActiveCueIdx: -1,
    lastActiveCueWallMs: 0,
    lastRenderVideoTime: 0,
    lastVideoId: '',
    lastMediaSessionKey: '',
    lastEnRenderSig: '',
    lastViRenderSig: '',
    currentSubLine: '',
    lastValidSubLine: '',
    pointerDownOnSub: false,
    isDraggingSelection: false,
    dragStartPos: { x: 0, y: 0 },
    suppressClickUntil: 0,
    isClickTooltipOpen: false,
    wasPlayingBeforePause: false,
    isHoveringSub: false,
    isHoveringTooltip: false,
    hoverOpenTimer: null,
    hoverResumeTimer: null,
    pillCollapsed: false,
    dlMenuOpen: false,
    dlExportMode: 'bilingual',
    stylerPopoverOpen: false,
    levelPopoverOpen: false,
    digestPanelOpen: false,
    labDrawerOpen: false,
    blindRevealedForText: '',
    loopMode: 'off',
    loopRemaining: 0,
    reflexLadderActive: false,
    reflexStepIdx: 0,
    activeChunkRange: null,
    dictationCueKey: '',
    dictationChallenge: null,
    dictationAnswers: {},
    dictationCompletedKeys: new Set(),
    // Keyed by `${videoId}::${targetLang}::${cueIndex}` AND `txt::${targetLang}::${text}`
    cueTranslationMap: new Map(),
    prefetchingKeys: new Set()
  };

  let mediaShadowHost = null;
  let mediaShadowRoot = null;
  let mediaRootWrap = null;
  let liveSubContainer = null;
  let persistentSubBox = null;
  let persistentEnSlot = null;
  let persistentViSlot = null;
  let controlPillContainer = null;
  let digestDrawerContainer = null;
  let labDrawerContainer = null;
  let stylerDrawerContainer = null;
  let levelDrawerContainer = null;
  let autoPauseCardContainer = null;
  let lastLocalStylerEditMs = 0;
  let stylerSaveDebounceTimer = null;
  let activeStylerColorField = 'enColor';
  let savedVocabTermSet = new Set();
  let knownSubtitleTermsStore = { en: {}, zh: {}, ko: {}, de: {}, ja: {} };
  let lastAutoPauseWallMs = 0;
  const autoPausedCueKeys = new Set();
  let pendingAutoPauseSuggestion = null;
  let activeAutoPauseSuggestion = null;
  let observedPlayerNode = null;
  let observedCaptionNode = null;
  let currentBoundVideo = null;
  let playerMountTimer = null;
  let captionRetryTimer = null;
  let spaWatchTimer = null;
  let liveCaptionRafId = null;
  let lastControlSig = '';
  let lastLabRenderSig = '';
  let syncRafId = null;
  let wasShowingAd = false;
  let inFlightCaptionReqVid = '';
  let playRetryTriggeredForKey = '';
  let lastKnownHref = location.href;
  let lastObservedCcPressed = null;

  const boundTextTracks = new WeakSet();
  const boundTextTrackLists = new WeakSet();

  const INLINE_SOUND_TAG_RE = /(?:\[(?:music|applause|laughter|laughing|cheering|cheers|sighs?|gasps?|groans?|coughs?|clears\s+throat|sniffs?|crying|sobbing|screaming|shouting|inaudible|indistinct|silence|silent|no\s+audio|no\s+speech|instrumental|beat|beats|intro|outro|interlude|chuckles?|grunts?|beeps?|buzzing|ringing|âm\s*nhạc|nhạc(?:\s+[^\]]+)?|không\s*lời|dạo\s*nhạc|im\s*lặng|vỗ\s*tay|cười|tiếng\s+[^\]]+)\]|\((?:music|applause|laughter|laughing|cheering|cheers|sighs?|gasps?|groans?|coughs?|clears\s+throat|sniffs?|crying|sobbing|screaming|shouting|inaudible|indistinct|silence|silent|no\s+audio|no\s+speech|instrumental|beat|beats|intro|outro|interlude|chuckles?|grunts?|beeps?|buzzing|ringing|âm\s*nhạc|nhạc(?:\s+[^)]+)?|không\s*lời|dạo\s*nhạc|im\s*lặng|vỗ\s*tay|cười|tiếng\s+[^)]+)\)|[♪♫♬♩]+)/giu;
  const PURE_NON_SPEECH_LINE_RE = /^(?:[\s♪♫♬♩#*~>–—_.,!?;:'"\-/|\\]|\[[^\]\n]{1,80}\]|\([^)\n]{1,80}\))+$/u;
  const CLIENT_SEO_SPAM_RE = /(?:spotify[\s-]*playlist|top[\s-]*hits\s*20\d{2}|tiktok.*(?:playlist|songs|hits)|(?:subscribe|đăng\s*ký)\s+(?:to|kênh|channel)|https?:\/\/\S+)/i;

  function computeClientCueMaxDuration(txt) {
    const str = String(txt || '').trim();
    const wc = str ? str.split(/\s+/).filter(Boolean).length : 0;
    const cjk = (str.match(/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/g) || []).length;
    const units = Math.max(wc, Math.ceil(cjk * 0.55));
    return Math.min(10.5, Math.max(2.8, units * 0.55 + 1.6));
  }

  function isLikelyTitleSeoSpamLine(text, cueDurationSec = 0) {
    const t = String(text || '').trim();
    if (!t) return true;
    if (CLIENT_SEO_SPAM_RE.test(t) && (cueDurationSec === 0 || cueDurationSec > 9)) return true;
    const refTitle = String(subState.videoTitle || (typeof document !== 'undefined' ? document.title : '') || '')
      .replace(/\s*-\s*YouTube$/i, '')
      .trim();
    if (refTitle && cueDurationSec > 10) {
      const tok = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]+/gu, ' ').split(/\s+/).filter((w) => w.length >= 2);
      const a = tok(t);
      const b = new Set(tok(refTitle));
      if (a.length >= 4 && b.size >= 4) {
        let hits = 0;
        for (const w of a) if (b.has(w)) hits += 1;
        if (hits / Math.min(a.length, b.size) >= 0.65) return true;
      }
    }
    return false;
  }

  function stripNonSpeechSubtitleTags(rawText) {
    if (typeof SubtitleStyler.stripSoundEffectTags === 'function') {
      const res = SubtitleStyler.stripSoundEffectTags(rawText);
      return (!res || PURE_NON_SPEECH_LINE_RE.test(res)) ? '' : res;
    }
    const base = String(rawText || '').replace(/\r?\n/g, ' ').trim();
    if (!base || PURE_NON_SPEECH_LINE_RE.test(base)) return '';
    const cleaned = base
      .replace(INLINE_SOUND_TAG_RE, ' ')
      .replace(/^(?:>>+|[-–—•]+)\s*/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned || PURE_NON_SPEECH_LINE_RE.test(cleaned) || !/[\p{L}\p{N}]/u.test(cleaned)) {
      return '';
    }
    return cleaned;
  }

  function isPureSoundEffectText(rawText) {
    return stripNonSpeechSubtitleTags(rawText) === '';
  }

  function setCacheEntry(key, val) {
    if (!key || !val) return;
    if (subState.cueTranslationMap.has(key)) subState.cueTranslationMap.delete(key);
    subState.cueTranslationMap.set(key, val);
    while (subState.cueTranslationMap.size > MAX_CUE_CACHE_SIZE) {
      const oldest = subState.cueTranslationMap.keys().next().value;
      if (oldest === undefined) break;
      subState.cueTranslationMap.delete(oldest);
    }
  }

  function normalizeCueKeyText(rawText) {
    return String(rawText || '')
      .replace(/\r?\n/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function normalizeBaseVideoLang(rawCode) {
    const s = String(rawCode || '').trim().toLowerCase().replace(/_/g, '-');
    if (!s || s === 'auto' || s === 'und' || s === 'zxx') return '';
    const base = s.split('-')[0];
    if (base === 'cmn' || base === 'yue' || base === 'wuu' || base === 'zho' || base === 'chi') return 'zh';
    if (base === 'iw') return 'he';
    if (base === 'in') return 'id';
    if (base === 'ji') return 'yi';
    return base;
  }

  function detectSubtitleTextLanguage(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return '';
    if (/[\u3040-\u30ff]/.test(text)) return 'ja';
    if (/[\uac00-\ud7af\u1100-\u11ff]/.test(text)) return 'ko';
    if (/[\u0e00-\u0e7f]/.test(text)) return 'th';
    if (/[\u4e00-\u9fff]/.test(text)) return 'zh';
    if (/[\u0400-\u04ff]/.test(text)) return 'ru';
    if (/[\u0600-\u06ff]/.test(text)) return 'ar';
    if (/[ăâđơưảãạấầẩẫậắằẳẵặẻẽẹếềểễệỉĩịỏõọốồổỗộớờởỡợủũụứừửữựỷỹỵ]/i.test(text)) return 'vi';
    if (/\b(hsk\s*[1-9]?|chinese\s+(?:listening|conversation|story|stories|podcast|practice|lesson|comprehension|dialogue|speaking)|mandarin|putonghua|pinyin|learn\s+chinese|simple\s+chinese|slow\s+chinese|everyday\s+chinese)\b/i.test(text)) return 'zh';
    if (/\b(topik\s*(?:i|ii|[1-6])?|korean\s+(?:listening|conversation|podcast|practice|lesson)|learn\s+korean)\b/i.test(text)) return 'ko';
    if (/\b(jlpt\s*n?[1-5]?|japanese\s+(?:listening|conversation|podcast|practice|lesson)|learn\s+japanese)\b/i.test(text)) return 'ja';
    if (/\b(goethe\s*[abc][12]|german\s+(?:listening|conversation|podcast|practice|lesson)|learn\s+german|deutsch\s+lernen)\b/i.test(text)) return 'de';

    const scores = {
      vi: (text.match(/\b(của|những|không|được|trong|người|chúng|mình|bạn|như|này|khi|với|cho|một)\b/gi) || []).length * 3,
      de: (text.match(/\b(und|nicht|ist|ich|sie|wir|mit|auf|für|eine|einer|der|die|das|ein|dem|den|von|auch|sich)\b/gi) || []).length * 2 + ((text.match(/[ßäöüÄÖÜ]/g) || []).length * 2),
      fr: (text.match(/\b(les|des|est|une|dans|pour|pas|plus|avec|sur|nous|vous|mais|cette|sont|aux)\b/gi) || []).length * 2 + ((text.match(/[œæçàâéèêëîïôùû]/gi) || []).length),
      es: (text.match(/\b(los|las|que|para|con|una|está|pero|como|más|por|del|sobre|todo|también)\b/gi) || []).length * 2 + ((text.match(/[¿¡ñÑ]/g) || []).length * 3),
      pt: (text.match(/\b(não|você|para|com|uma|está|muito|mais|são|então|como|dos|das)\b/gi) || []).length * 2 + ((text.match(/[ãõÃÕ]/g) || []).length * 3),
      it: (text.match(/\b(che|non|per|una|sono|della|questo|anche|più|degli|nella|come)\b/gi) || []).length * 2,
      id: (text.match(/\b(yang|dan|tidak|untuk|dengan|dalam|adalah|dari|pada|saya|anda)\b/gi) || []).length * 2,
      en: (text.match(/\b(the|and|with|from|this|that|your|have|what|about|how|why|when|where|their|there)\b/gi) || []).length * 2
    };
    let best = '';
    let bestSc = 0;
    for (const [lg, sc] of Object.entries(scores)) {
      if (sc > bestSc) {
        bestSc = sc;
        best = lg;
      }
    }
    return bestSc >= 2 ? best : '';
  }

  function getEffectiveNativeTargetLang() {
    return String(cfg.targetLang || learningProfile?.nativeLanguage || cfg.nativeLanguage || 'vi').trim() || 'vi';
  }

  function getDetectedOriginalVideoLang(sampleText = '') {
    const fromState = normalizeBaseVideoLang(subState.language);
    if (fromState) return fromState;
    const vEl = typeof document !== 'undefined' ? document.querySelector('video') : null;
    const vLang = normalizeBaseVideoLang(vEl?.getAttribute?.('lang') || vEl?.dataset?.lang || '');
    if (vLang) return vLang;
    const fromSample = detectSubtitleTextLanguage(sampleText || subState.currentSubLine || subState.videoTitle || document.title || '');
    if (fromSample) return fromSample;
    if (!isYouTube && typeof document !== 'undefined') {
      const docLang = normalizeBaseVideoLang(document.documentElement?.getAttribute?.('lang') || '');
      if (docLang) return docLang;
    }
    return '';
  }

  function isOriginalSameAsNativeTarget(cueText = '') {
    const targetBase = normalizeBaseVideoLang(getEffectiveNativeTargetLang()) || 'vi';
    const origBase = getDetectedOriginalVideoLang(cueText);
    if (origBase && origBase === targetBase) return true;
    if (!origBase && cueText) {
      const detectedCueLang = detectSubtitleTextLanguage(cueText);
      if (detectedCueLang && detectedCueLang === targetBase) return true;
    }
    return false;
  }

  function makeCueTextKey(targetLang, text, sourceLang = '') {
    const sl = normalizeBaseVideoLang(sourceLang || subState.language) || 'auto';
    const tl = normalizeBaseVideoLang(targetLang || getEffectiveNativeTargetLang()) || 'vi';
    return `txt::${sl}->${tl}::${normalizeCueKeyText(text)}`;
  }

  function getCachedCueTranslation(_cueIdx, cueText, targetLang = getEffectiveNativeTargetLang(), sourceLang = '') {
    const norm = normalizeCueKeyText(cueText);
    if (!norm) return '';
    return subState.cueTranslationMap.get(makeCueTextKey(targetLang, cueText, sourceLang)) || '';
  }

  function storeCachedCueTranslation(_cueIdx, cueText, translated, targetLang = getEffectiveNativeTargetLang(), sourceLang = '') {
    const norm = normalizeCueKeyText(cueText);
    const clean = String(translated || '').replace(/\[\[#?TL_\d+#?\]\]/gi, '').trim();
    if (!norm || !clean) return;
    setCacheEntry(makeCueTextKey(targetLang, cueText, sourceLang), clean);
  }

  const RAW_PHRASE_ENTRIES = [
    ['piece of cake', 'Idiom', 'B1', 'dễ như ăn kẹo', 'Thành ngữ thân mật chỉ việc rất dễ thực hiện'],
    ['under the weather', 'Idiom', 'B2', 'hơi mệt / không khỏe', 'Thành ngữ giao tiếp chỉ trạng thái mệt nhẹ'],
    ['out of the blue', 'Idiom', 'B2', 'bất ngờ, không báo trước', 'Diễn tả sự việc xảy ra hoàn toàn đột ngột'],
    ['once in a blue moon', 'Idiom', 'B2', 'hiếm khi, năm thì mười họa', 'Nhấn mạnh tần suất cực kỳ hiếm'],
    ['on the same page', 'Idiom', 'B2', 'đồng quan điểm, hiểu ý nhau', 'Rất phổ biến trong công việc và thảo luận'],
    ['in the long run', 'Idiom', 'B2', 'về lâu dài', 'Đánh giá kết quả trong tương lai xa'],
    ['at the end of the day', 'Idiom', 'B2', 'suy cho cùng, rốt cuộc', 'Dùng để chốt lại điều cốt lõi nhất'],
    ['take for granted', 'Idiom', 'B2', 'coi là điều hiển nhiên', 'Thường dùng: take something/someone for granted'],
    ['take it for granted', 'Idiom', 'B2', 'coi đó là điều hiển nhiên', 'Cấu trúc cố định rất hay gặp trong phim'],
    ['get the hang of', 'Idiom', 'B2', 'nắm được cách làm, quen tay', 'Đi với danh từ hoặc V-ing'],
    ['call it a day', 'Idiom', 'B2', 'nghỉ tay, kết thúc công việc hôm nay', 'Giao tiếp đời thường và công sở'],
    ['behind the scenes', 'Idiom', 'B2', 'ở hậu trường / âm thầm phía sau', 'Chỉ hoạt động không phô trương ra ngoài'],
    ['from scratch', 'Idiom', 'B2', 'từ con số không, từ đầu', 'Thường đi với build / start / learn from scratch'],
    ['rule of thumb', 'Idiom', 'C1', 'nguyên tắc kinh nghiệm thực tế', 'Quy tắc ước lượng nhanh dựa trên kinh nghiệm'],
    ['silver lining', 'Idiom', 'C1', 'tia sáng hy vọng trong khó khăn', 'Từ thành ngữ Every cloud has a silver lining'],
    ['the big picture', 'Idiom', 'B2', 'bức tranh toàn cảnh', 'Nhìn tổng thể thay vì tiểu tiết'],
    ['keep in mind', 'Idiom', 'B1', 'ghi nhớ, lưu tâm', 'Nhắc nhở ai đó nhớ một thông tin quan trọng'],
    ['bear in mind', 'Idiom', 'B2', 'lưu ý, ghi nhớ rằng', 'Trang trọng hơn keep in mind một chút'],
    ['out of hand', 'Idiom', 'B2', 'vượt tầm kiểm soát', 'Thường đi với get out of hand'],
    ['in a nutshell', 'Idiom', 'B2', 'tóm gọn lại là', 'Dùng khi tóm tắt ngắn gọn vấn đề'],
    ['hit the nail on the head', 'Idiom', 'C1', 'nói trúng phóc vấn đề', 'Khen ai đó nhận định hoàn toàn chính xác'],
    ['bite the bullet', 'Idiom', 'C1', 'cắn răng chịu đựng / quyết làm việc khó', 'Đối mặt trực diện với việc khó tránh'],
    ['cut corners', 'Idiom', 'C1', 'làm ẩu / cắt bớt công đoạn để tiết kiệm', 'Thường mang sắc thái phê phán chất lượng'],
    ['go the extra mile', 'Idiom', 'B2', 'nỗ lực vượt mong đợi', 'Cố gắng nhiều hơn mức yêu cầu bình thường'],
    ['make ends meet', 'Idiom', 'B2', 'trang trải đủ sống', 'Xoay xở thu nhập vừa đủ chi tiêu'],
    ['up in the air', 'Idiom', 'B2', 'chưa ngã ngũ, còn bỏ ngỏ', 'Kế hoạch hoặc quyết định chưa chắc chắn'],
    ['wrap my head around', 'Idiom', 'C1', 'hiểu thấu điều phức tạp', 'Thường dùng trong câu phủ định'],
    ['wrap your head around', 'Idiom', 'C1', 'hiểu thấu điều phức tạp', 'Giao tiếp bản xứ tự nhiên'],
    ['second nature', 'Idiom', 'B2', 'thói quen phản xạ tự nhiên', 'Kỹ năng thuần thục như bản năng'],
    ['by the way', 'Idiom', 'A2', 'nhân tiện, tiện thể', 'Chuyển ý tự nhiên trong hội thoại'],
    ['make sense', 'Collocation', 'A2', 'hợp lý, có nghĩa', 'Cụm cực kỳ phổ biến: It makes sense!'],
    ['makes sense', 'Collocation', 'A2', 'hợp lý, dễ hiểu', 'Dạng ngôi thứ 3 số ít của make sense'],
    ['figure out', 'Phrasal Verb', 'B1', 'tìm ra lời giải, hiểu ra', 'Tách được: figure something out'],
    ['figured out', 'Phrasal Verb', 'B1', 'đã hiểu ra / tìm ra cách', 'Quá khứ / phân từ của figure out'],
    ['come up with', 'Phrasal Verb', 'B2', 'nghĩ ra, đề xuất (ý tưởng/giải pháp)', 'Cụm 3 từ không tách rời'],
    ['came up with', 'Phrasal Verb', 'B2', 'đã nghĩ ra (ý tưởng/kế hoạch)', 'Quá khứ của come up with'],
    ['put up with', 'Phrasal Verb', 'B2', 'chịu đựng, nhẫn nhịn', 'Đồng nghĩa với tolerate'],
    ['look forward to', 'Phrasal Verb', 'B1', 'mong đợi, háo hức chờ đón', 'Sau "to" là Danh từ hoặc V-ing!'],
    ['looking forward to', 'Phrasal Verb', 'B1', 'đang rất mong chờ', 'Đi kèm Noun / V-ing phía sau'],
    ['turn out', 'Phrasal Verb', 'B1', 'hóa ra là, kết cục là', 'Thường gặp: turn out to be'],
    ['turned out', 'Phrasal Verb', 'B1', 'hóa ra là', 'Quá khứ của turn out'],
    ['turns out', 'Phrasal Verb', 'B1', 'hóa ra là', 'Dạng hiện tại của turn out'],
    ['end up', 'Phrasal Verb', 'B1', 'rốt cuộc lại, kết thúc ở trạng thái', 'Đi kèm V-ing hoặc giới từ nơi chốn'],
    ['ended up', 'Phrasal Verb', 'B1', 'rốt cuộc đã', 'Đi kèm V-ing: ended up doing something'],
    ['give up', 'Phrasal Verb', 'A2', 'từ bỏ, bỏ cuộc', 'Đi với V-ing: give up trying'],
    ['gave up', 'Phrasal Verb', 'A2', 'đã từ bỏ', 'Quá khứ của give up'],
    ['break down', 'Phrasal Verb', 'B1', 'hỏng máy / suy sụp / phân tích nhỏ', 'Đa nghĩa tùy ngữ cảnh'],
    ['take off', 'Phrasal Verb', 'A2', 'cất cánh / phất lên nhanh', 'Nghĩa bóng B2: sự nghiệp bùng nổ'],
    ['run into', 'Phrasal Verb', 'B1', 'tình cờ gặp / vấp phải khó khăn', 'Đồng nghĩa với bump into'],
    ['ran into', 'Phrasal Verb', 'B1', 'đã tình cờ gặp / gặp phải', 'Quá khứ của run into'],
    ['carry out', 'Phrasal Verb', 'B2', 'tiến hành, thực thi', 'Hay đi với experiment, plan, research'],
    ['point out', 'Phrasal Verb', 'B1', 'chỉ ra, nêu rõ', 'Nhấn mạnh một chi tiết quan trọng'],
    ['pointed out', 'Phrasal Verb', 'B1', 'đã chỉ ra rằng', 'Quá khứ của point out'],
    ['bring up', 'Phrasal Verb', 'B1', 'đề cập tới / nuôi nấng', 'Bring up a topic'],
    ['set up', 'Phrasal Verb', 'B1', 'thiết lập, dựng lên', 'Set up a company / system'],
    ['work out', 'Phrasal Verb', 'B1', 'tập thể hình / giải quyết êm đẹp', 'Everything will work out'],
    ['hold on', 'Phrasal Verb', 'A2', 'chờ chút / giữ chặt', 'Giao tiếp cực phổ biến'],
    ['catch up', 'Phrasal Verb', 'B1', 'bắt kịp / cập nhật tình hình', 'Catch up with someone'],
    ['get rid of', 'Phrasal Verb', 'B1', 'loại bỏ, tống khứ', 'Cụm động từ 3 từ thông dụng'],
    ['make up for', 'Phrasal Verb', 'B2', 'bù đắp cho', 'Đồng nghĩa với compensate for'],
    ['take over', 'Phrasal Verb', 'B2', 'tiếp quản, nắm quyền', 'Phổ biến trong công nghệ'],
    ['fall apart', 'Phrasal Verb', 'B2', 'tan vỡ, sụp đổ', 'Dùng cho kế hoạch hoặc vật thể'],
    ['go through', 'Phrasal Verb', 'B1', 'trải qua / xem xét kỹ', 'Go through a tough time'],
    ['keep up with', 'Phrasal Verb', 'B1', 'theo kịp tốc độ / xu hướng', 'Keep up with technology'],
    ['cut down on', 'Phrasal Verb', 'B2', 'cắt giảm tiêu thụ', 'Cut down on sugar / expenses'],
    ['stand out', 'Phrasal Verb', 'B1', 'nổi bật hơn hẳn', 'Stand out from the crowd'],
    ['pay off', 'Phrasal Verb', 'B2', 'đem lại thành quả xứng đáng', 'Hard work pays off'],
    ['pull off', 'Phrasal Verb', 'C1', 'thực hiện thành công việc khó', 'Giao tiếp bản xứ khen nỗ lực lớn'],
    ['show up', 'Phrasal Verb', 'A2', 'xuất hiện, có mặt', 'Thân mật hơn arrive'],
    ['put off', 'Phrasal Verb', 'B2', 'trì hoãn', 'Đồng nghĩa với postpone'],
    ['look into', 'Phrasal Verb', 'B2', 'điều tra, tìm hiểu kỹ', 'Đồng nghĩa với investigate'],
    ['rely on', 'Phrasal Verb', 'B1', 'dựa vào, tin cậy vào', 'Đồng nghĩa với depend on'],
    ['deal with', 'Phrasal Verb', 'B1', 'xử lý, đối phó với', 'Đi kèm vấn đề/tình huống'],
    ['pay attention', 'Collocation', 'A2', 'chú ý, tập trung lắng nghe', 'Đi với "to"'],
    ['make a decision', 'Collocation', 'B1', 'đưa ra quyết định', 'Collocation chuẩn'],
    ['take responsibility', 'Collocation', 'B2', 'chịu trách nhiệm', 'Đi với "for"'],
    ['play a role', 'Collocation', 'B2', 'đóng vai trò', 'Play a key role in'],
    ['have an impact', 'Collocation', 'B2', 'có tác động / ảnh hưởng', 'Đi với "on"'],
    ['meet the deadline', 'Collocation', 'B2', 'hoàn thành đúng hạn chót', 'Giao tiếp công sở'],
    ['take advantage of', 'Collocation', 'B1', 'tận dụng', 'Rất phổ biến'],
    ['as long as', 'Clause', 'B1', 'miễn là, chừng nào mà', 'Liên từ điều kiện'],
    ['even though', 'Clause', 'B1', 'mặc dù, dù cho', 'Nhấn mạnh tương phản'],
    ['in order to', 'Clause', 'B1', 'để mà (mục đích)', 'Theo sau là V-inf'],
    ['so that', 'Clause', 'B1', 'để mà', 'Theo sau là mệnh đề'],
    ['no matter how', 'Clause', 'B2', 'dù có thế nào đi nữa', 'No matter how + adj/adv'],
    ['when it comes to', 'Clause', 'B2', 'khi xét đến / nói về', 'Sau "to" là Noun / V-ing'],
    ['as soon as', 'Clause', 'A2', 'ngay khi', 'Mệnh đề thời gian'],
    ['on the other hand', 'Clause', 'B1', 'mặt khác', 'Liên kết đối chiếu'],
    ['as a result', 'Clause', 'B1', 'kết quả là', 'Chỉ hệ quả'],
    ['supposed to', 'Verb Phrase', 'B1', 'được cho là / phải', 'Be supposed to + V'],
    ['used to', 'Verb Phrase', 'A2', 'đã từng', 'Used to + V nguyên mẫu']
  ];

  const PHRASE_PATTERNS = RAW_PHRASE_ENTRIES
    .map(([phrase, grammarTag, cefrLevel, meaning, nuance]) => ({
      phrase,
      lower: phrase.toLowerCase(),
      regex: new RegExp(`(?<![\\p{L}\\p{N}])(${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\p{L}\\p{N}])`, 'giu'),
      grammarTag,
      cefrLevel,
      meaning,
      nuance
    }))
    .sort((a, b) => b.phrase.length - a.phrase.length);

  const STOP_A1 = new Set([
    'the', 'be', 'is', 'am', 'are', 'was', 'were', 'been', 'being', 'to', 'of', 'and', 'a', 'an', 'in',
    'that', 'have', 'has', 'had', 'having', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him',
    'her', 'us', 'them', 'my', 'your', 'his', 'its', 'our', 'their', 'this', 'these', 'those', 'for',
    'not', 'on', 'with', 'as', 'do', 'does', 'did', 'done', 'at', 'but', 'by', 'from', 'or', 'say',
    'said', 'go', 'went', 'gone', 'will', 'would', 'can', 'could', 'shall', 'should', 'may', 'might',
    'must', 'if', 'what', 'all', 'get', 'got', 'make', 'made', 'know', 'knew', 'time', 'year', 'good',
    'new', 'day', 'man', 'see', 'saw', 'come', 'came', 'yes', 'no', 'one', 'two', 'three', 'up', 'out',
    'so', 'about', 'who', 'into', 'just', 'like', 'now', 'very', 'here', 'there', 'how', 'when', 'where',
    'why', 'big', 'small', 'old', 'young', 'think', 'thought', 'take', 'took', 'want', 'look', 'use',
    'find', 'give', 'tell', 'work', 'call', 'try', 'ask', 'need', 'feel', 'let', 'put', 'mean', 'keep',
    "don't", "doesn't", "didn't", "won't", "can't", "isn't", "aren't", "i'm", "you're", "we're", "it's", "that's"
  ]);

  const COMMON_A1_A2_STEMS = new Set([
    ...STOP_A1,
    'cover', 'street', 'beautiful', 'christmas', 'light', 'decorate', 'house', 'cousin', 'family', 'friend',
    'morning', 'evening', 'afternoon', 'tonight', 'yesterday', 'tomorrow', 'weekend', 'holiday', 'vacation',
    'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday',
    'january', 'february', 'march', 'april', 'june', 'july', 'august', 'september', 'october', 'november', 'december',
    'spring', 'summer', 'autumn', 'winter', 'weather', 'snow', 'rain', 'sunny', 'cloudy', 'windy', 'warm', 'cold', 'cool',
    'school', 'teacher', 'student', 'classroom', 'homework', 'lesson', 'question', 'answer', 'example', 'number',
    'mother', 'father', 'parent', 'brother', 'sister', 'grandparent', 'grandmother', 'grandfather', 'children', 'people', 'person',
    'kitchen', 'bedroom', 'bathroom', 'garden', 'window', 'door', 'table', 'chair', 'picture', 'computer', 'phone',
    'village', 'country', 'city', 'town', 'market', 'hospital', 'station', 'airport', 'restaurant', 'hotel', 'library',
    'breakfast', 'lunch', 'dinner', 'coffee', 'water', 'chicken', 'vegetable', 'chocolate', 'sandwich',
    'happy', 'excited', 'tired', 'hungry', 'thirsty', 'careful', 'quiet', 'bright', 'clean', 'dirty', 'pretty', 'lovely',
    'wonderful', 'favorite', 'favourite', 'important', 'different', 'special', 'popular', 'famous', 'simple', 'easy', 'difficult',
    'together', 'already', 'always', 'usually', 'often', 'sometimes', 'never', 'really', 'almost', 'around', 'outside', 'inside',
    'behind', 'between', 'through', 'without', 'nothing', 'something', 'everything', 'someone', 'everyone', 'anyone', 'another',
    'because', 'before', 'after', 'during', 'until', 'while', 'again', 'today', 'tonight',
    'walk', 'talk', 'watch', 'listen', 'play', 'study', 'learn', 'write', 'read', 'speak', 'drink', 'sleep', 'wake',
    'clean', 'wash', 'cook', 'open', 'close', 'start', 'finish', 'arrive', 'visit', 'travel', 'change', 'follow', 'include',
    'remember', 'forget', 'believe', 'understand', 'happen', 'decide', 'invite', 'prepare', 'enjoy', 'welcome', 'smile', 'laugh'
  ]);

  function normalizeEnglishStem(wordLower) {
    let w = String(wordLower || '').toLowerCase();
    if (w.length <= 4) return w;
    if (w.endsWith('ies') && w.length > 4) return w.slice(0, -3) + 'y';
    if (w.endsWith('ied') && w.length > 4) return w.slice(0, -3) + 'y';
    if (w.endsWith('ing') && w.length > 5) {
      let stem = w.slice(0, -3);
      if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) stem = stem.slice(0, -1);
      if (COMMON_A1_A2_STEMS.has(stem)) return stem;
      if (COMMON_A1_A2_STEMS.has(stem + 'e')) return stem + 'e';
      return stem;
    }
    if (w.endsWith('ed') && w.length > 4) {
      let stem = w.slice(0, -2);
      if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) stem = stem.slice(0, -1);
      if (COMMON_A1_A2_STEMS.has(stem)) return stem;
      if (COMMON_A1_A2_STEMS.has(w.slice(0, -1))) return w.slice(0, -1);
      return stem;
    }
    if (w.endsWith('es') && w.length > 4) {
      if (COMMON_A1_A2_STEMS.has(w.slice(0, -2))) return w.slice(0, -2);
      if (COMMON_A1_A2_STEMS.has(w.slice(0, -1))) return w.slice(0, -1);
    }
    if (w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us') && !w.endsWith('is') && w.length > 4) {
      return w.slice(0, -1);
    }
    return w;
  }

  function classifySingleWordCefr(rawWord, isSentenceStart = false) {
    const trimmed = String(rawWord || '').replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
    if (!trimmed || trimmed.length < 6) return null;
    if (!isSentenceStart && /^[A-Z][a-z]+$/.test(trimmed)) return null;
    if (/^[A-Z]{2,}$/.test(trimmed)) return null;

    const clean = trimmed.toLowerCase();
    const stem = normalizeEnglishStem(clean);
    if (STOP_A1.has(clean) || STOP_A1.has(stem) || COMMON_A1_A2_STEMS.has(clean) || COMMON_A1_A2_STEMS.has(stem)) {
      return null;
    }
    if (/^(christmas|halloween|thanksgiving|easter|english|vietnamese|american|british)$/.test(clean)) {
      return null;
    }

    if (/(ification|ibility|ological|aneously|ominantly|istically|spontane|ubiquit|inevitab|unprecedent|deteriorat|meticulous)/.test(clean) || stem.length >= 12) {
      return { cefr: 'C1', tag: 'Advanced Term', rank: 4 };
    }
    if (/(tion|sion|ment|ence|ance|ive|ous|able|ible|ize|ify|spect|struct|sequent|signific|ustain|phenomen)$/.test(clean) && stem.length >= 8) {
      return { cefr: 'B2', tag: 'Key Term', rank: 3 };
    }
    if (stem.length >= 8) {
      return { cefr: 'B1', tag: 'Từ vựng', rank: 2 };
    }
    return null;
  }

  function passesCefrFilter(itemCefr, filterSetting, langId = 'en', explicitRank = 0) {
    const minRank = globalThis.TeleCore?.Schema?.filterKeyToMinRank
      ? globalThis.TeleCore.Schema.filterKeyToMinRank(filterSetting)
      : (CEFR_RANK[filterSetting] ?? 1);
    if (minRank === 0) return true;
    const itemRank = explicitRank > 0
      ? explicitRank
      : (globalThis.TeleCore?.Schema?.levelBadgeToUnifiedRank
          ? globalThis.TeleCore.Schema.levelBadgeToUnifiedRank(itemCefr, langId)
          : (CEFR_RANK[itemCefr] ?? 1));
    return itemRank >= minRank;
  }

  function segmentSubtitleIntoChunks(text, enableChunking, cefrFilter) {
    if (!enableChunking) return [{ type: 'plain', text }];
    const matches = [];
    const occupied = new Uint8Array(text.length);
    for (const pat of PHRASE_PATTERNS) {
      const minRank = CEFR_RANK[cefrFilter] ?? 1;
      const patRank = CEFR_RANK[pat.cefrLevel] ?? 2;
      if (minRank > 0 && patRank < minRank) continue;
      pat.regex.lastIndex = 0;
      let m;
      while ((m = pat.regex.exec(text)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        let overlap = false;
        for (let i = start; i < end; i++) {
          if (occupied[i]) { overlap = true; break; }
        }
        if (!overlap) {
          for (let i = start; i < end; i++) occupied[i] = 1;
          matches.push({
            start, end, text: m[0],
            grammarTag: pat.grammarTag, cefrLevel: pat.cefrLevel,
            meaning: pat.meaning, nuance: pat.nuance
          });
        }
      }
    }
    matches.sort((a, b) => (CEFR_RANK[b.cefrLevel] || 2) - (CEFR_RANK[a.cefrLevel] || 2) || b.text.length - a.text.length);
    const cappedMatches = matches.slice(0, 3).sort((a, b) => a.start - b.start);

    const segments = [];
    let cursor = 0;
    for (const m of cappedMatches) {
      if (m.start > cursor) segments.push({ type: 'plain', text: text.slice(cursor, m.start) });
      segments.push({ type: 'chunk', ...m });
      cursor = m.end;
    }
    if (cursor < text.length) segments.push({ type: 'plain', text: text.slice(cursor) });
    return segments;
  }

  function appendSafeChild(parent, child) {
    if (child === null || child === undefined || typeof child === 'boolean' || child === '') return;
    if (Array.isArray(child)) {
      for (const sub of child) appendSafeChild(parent, sub);
      return;
    }
    if (typeof child === 'string' || typeof child === 'number') {
      parent.appendChild(document.createTextNode(String(child)));
    } else if (child instanceof Node) {
      parent.appendChild(child);
    }
  }

  function safeReplaceChildren(target, ...children) {
    if (!target) return;
    target.replaceChildren();
    for (const c of children) appendSafeChild(target, c);
  }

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

  function stopInteractiveEventLeak(node) {
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu'].forEach((evName) => {
      node.addEventListener(evName, (ev) => ev.stopPropagation());
    });
  }

  function isElementVisiblyRendered(node) {
    if (!node || !node.isConnected) return false;
    if (node.offsetWidth > 0 && node.offsetHeight > 0) return true;
    const rect = node.getBoundingClientRect?.();
    return Boolean(rect && rect.width > 0 && rect.height > 0);
  }

  function pickBestVisibleVideoFrom(videoNodes) {
    let best = null;
    let bestScore = -1;
    for (let i = 0; i < videoNodes.length; i++) {
      const v = videoNodes[i];
      if (!v || !v.isConnected) continue;
      const rect = v.getBoundingClientRect?.();
      const w = rect ? rect.width : (v.offsetWidth || 0);
      const h = rect ? rect.height : (v.offsetHeight || 0);
      if (w <= 0 || h <= 0) continue;
      let score = w * h;
      if (!v.paused && !v.ended) score *= 1.5;
      if (v.readyState > 0 || v.currentSrc || v.src) score += 1000;
      if (score > bestScore) {
        bestScore = score;
        best = v;
      }
    }
    return best;
  }

  function extractYoutubeIdFromHref(href) {
    const str = String(href || '').trim();
    if (!str) return '';
    try {
      const u = new URL(str, location.origin);
      if (u.searchParams.get('v')) return u.searchParams.get('v') || '';
      const m = u.pathname.match(/\/(?:shorts|watch|embed)\/([a-zA-Z0-9_-]{11})/);
      if (m?.[1]) return m[1];
    } catch {}
    const m2 = str.match(/(?:v=|\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return m2 ? m2[1] : '';
  }

  function getCurrentYouTubeVideoId() {
    if (!isYouTube) return '';
    if (location.pathname === '/watch') {
      return new URLSearchParams(location.search).get('v') || '';
    }
    const mShorts = location.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]{11})/);
    if (mShorts?.[1]) return mShorts[1];
    const mEmbed = location.pathname.match(/^\/embed\/([a-zA-Z0-9_-]{11})/);
    if (mEmbed?.[1]) return mEmbed[1];
    return '';
  }

  function getCurrentMediaSessionKey() {
    if (isYouTube) {
      return getCurrentYouTubeVideoId();
    }
    return `${location.origin}${location.pathname}${location.search}`;
  }

  function isWatchPageNow() {
    if (isYouTube) {
      return (
        location.pathname === '/watch' ||
        location.pathname.startsWith('/shorts/') ||
        location.pathname.startsWith('/embed/')
      );
    }
    if (isNetflix) return location.pathname.startsWith('/watch');
    if (isTed || isCoursera) return Boolean(document.querySelector('video'));
    return Boolean(document.querySelector('video'));
  }

  function getPlayerContainer() {
    if (isYouTube) {
      if (location.pathname.startsWith('/shorts/')) {
        const activeReelPlayer = document.querySelector(
          'ytd-reel-video-renderer[is-active] #shorts-player, ytd-reel-video-renderer[is-active] .html5-video-player'
        );
        if (isElementVisiblyRendered(activeReelPlayer)) return activeReelPlayer;
        const shortsPlayer = document.getElementById('shorts-player');
        if (isElementVisiblyRendered(shortsPlayer)) return shortsPlayer;
        const visibleHtml5 = Array.from(document.querySelectorAll('#shorts-player, ytd-shorts .html5-video-player, .html5-video-player'))
          .find((node) => node.id !== 'movie_player' && isElementVisiblyRendered(node));
        if (visibleHtml5) return visibleHtml5;
        return activeReelPlayer || shortsPlayer || null;
      }
      const moviePlayer = document.getElementById('movie_player');
      if (isElementVisiblyRendered(moviePlayer)) return moviePlayer;
      const visiblePlayer = Array.from(document.querySelectorAll('.html5-video-player, ytd-player'))
        .find(isElementVisiblyRendered);
      return visiblePlayer || moviePlayer || document.querySelector('ytd-player');
    }
    if (isNetflix) {
      const nf = document.querySelector('.watch-video--player-view, .watch-video');
      if (isElementVisiblyRendered(nf)) return nf;
      const bestV = pickBestVisibleVideoFrom(document.getElementsByTagName('video'));
      return nf || bestV?.parentElement || null;
    }
    if (isCoursera) {
      const cCandidates = Array.from(document.querySelectorAll('.rc-VideoMiniPlayer, .video-js, [data-e2e="video-player"]'));
      const visC = cCandidates.find(isElementVisiblyRendered);
      if (visC) return visC;
      const bestV = pickBestVisibleVideoFrom(document.getElementsByTagName('video'));
      return bestV?.closest?.('.rc-VideoMiniPlayer, .video-js') || bestV?.parentElement || document.querySelector('video')?.parentElement || null;
    }
    if (isTed) {
      const tedPlayer = document.querySelector('[data-testid="video-player"]');
      if (isElementVisiblyRendered(tedPlayer)) return tedPlayer;
      const bestV = pickBestVisibleVideoFrom(document.getElementsByTagName('video'));
      return bestV?.parentElement || tedPlayer || document.querySelector('video')?.parentElement || null;
    }
    const bestVis = pickBestVisibleVideoFrom(document.getElementsByTagName('video'));
    if (bestVis?.parentElement) return bestVis.parentElement;
    const v = document.querySelector('video');
    return v?.parentElement || null;
  }

  function isPlayerShowingAd() {
    if (!isYouTube) return false;
    const player = getPlayerContainer();
    if (player && (player.classList.contains('ad-showing') || player.classList.contains('ad-interrupting'))) {
      return true;
    }
    if (!location.pathname.startsWith('/shorts/')) {
      const mp = document.getElementById('movie_player');
      if (mp && (mp.classList.contains('ad-showing') || mp.classList.contains('ad-interrupting'))) {
        return true;
      }
    }
    return false;
  }

  function getVideoElement() {
    const container = getPlayerContainer();
    if (container) {
      const visInContainer = pickBestVisibleVideoFrom(container.getElementsByTagName('video'));
      if (visInContainer) return visInContainer;
    }
    const visInDoc = pickBestVisibleVideoFrom(document.getElementsByTagName('video'));
    if (visInDoc) return visInDoc;
    return container?.querySelector('video') || document.querySelector('video');
  }

  function buildTimestampedVideoUrl(sec) {
    const safeSec = Math.max(0, Math.floor(Number(sec) || 0));
    try {
      const u = new URL(location.href);
      u.searchParams.set('t', `${safeSec}s`);
      return u.toString();
    } catch {
      const sep = location.href.includes('?') ? '&' : '?';
      return `${location.href}${sep}t=${safeSec}s`;
    }
  }

  function getVideoSnapshot() {
    const v = getVideoElement();
    const sec = v ? Math.max(0, Math.floor(v.currentTime || 0)) : 0;
    const vid = getCurrentYouTubeVideoId();
    const title =
      subState.videoTitle ||
      document.querySelector('h1.ytd-watch-metadata, ytd-reel-video-renderer[is-active] h2')?.textContent?.trim() ||
      document.title.replace(/\s*-\s*YouTube$/i, '').trim();
    const duration =
      subState.videoDuration ||
      (v && Number.isFinite(v.duration) ? Math.round(v.duration) : 0);
    return {
      videoTimestamp: sec,
      videoUrl: buildTimestampedVideoUrl(sec),
      videoThumbnail: vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : '',
      videoTitle: title,
      videoDuration: duration
    };
  }

  // Extract cues from HTML5 <video> <track> / TextTrackList for instant zero-lag sync on non-YouTube sites
  function parseWebVttClientCues(vttText) {
    const lines = String(vttText || '').replace(/\r/g, '').split('\n');
    const cues = [];
    const parseTime = (str) => {
      const m = String(str || '').trim().match(/(?:(\d+):)?(\d{2}):(\d{2})[.,](\d{3})/);
      if (!m) return null;
      return (Number(m[1] || 0) * 3600) + (Number(m[2]) * 60) + Number(m[3]) + (Number(m[4]) / 1000);
    };
    let i = 0;
    while (i < lines.length) {
      const ln = lines[i].trim();
      if (ln.includes('-->')) {
        const [sRaw, eRaw] = ln.split('-->');
        const start = parseTime(sRaw);
        const end = parseTime((eRaw || '').trim().split(/\s+/)[0]);
        i += 1;
        const textLines = [];
        while (i < lines.length && lines[i].trim() !== '') {
          textLines.push(lines[i].replace(/<[^>]+>/g, '').trim());
          i += 1;
        }
        const text = stripNonSpeechSubtitleTags(textLines.join(' '));
        if (start !== null && end !== null && text) {
          cues.push({ start, end: Math.max(start + 0.25, end), text });
        }
      } else {
        i += 1;
      }
    }
    return cues;
  }

  function bindTextTrackCueChange(video) {
    if (!video || !video.textTracks) return;
    const trackList = video.textTracks;
    const attachSingleTrack = (tt) => {
      if (!tt || boundTextTracks.has(tt)) return;
      boundTextTracks.add(tt);
      tt.addEventListener('cuechange', () => {
        if (!cfg.extensionEnabled || !isUserLoggedIn || isPlayerShowingAd()) return;
        if (!isYouTube && subState.cuesSource !== 'html5_track') {
          tryExtractHtml5VideoTrackCues();
        }
        if (subState.cuesSource !== 'full_track') {
          captureLiveSubtitleFallback();
          renderSubtitleStage();
        }
      });
    };

    for (let i = 0; i < trackList.length; i++) {
      attachSingleTrack(trackList[i]);
    }
    if (!boundTextTrackLists.has(trackList) && typeof trackList.addEventListener === 'function') {
      boundTextTrackLists.add(trackList);
      trackList.addEventListener('addtrack', (ev) => {
        if (ev?.track) attachSingleTrack(ev.track);
        if (!isYouTube) tryExtractHtml5VideoTrackCues();
      });
    }
  }

  async function tryExtractHtml5VideoTrackCues() {
    if (!isUserLoggedIn || isYouTube) return false;
    const sessionKey = getCurrentMediaSessionKey();
    if (
      subState.lastMediaSessionKey === sessionKey &&
      subState.cuesSource === 'html5_track' &&
      subState.cues.length > 0
    ) {
      return true;
    }
    const v = getVideoElement();
    if (!v) return false;
    bindTextTrackCueChange(v);

    // Determine original language hint for HTML5 video (video[lang] > track[default] > title heuristic > html[lang])
    const defaultTrackEl = v.querySelector('track[default][srclang], track[default]');
    const html5OrigLangHint =
      normalizeBaseVideoLang(v.getAttribute('lang') || v.dataset?.lang || '') ||
      normalizeBaseVideoLang(defaultTrackEl?.getAttribute?.('srclang') || '') ||
      detectSubtitleTextLanguage(document.title || '') ||
      normalizeBaseVideoLang(document.documentElement?.getAttribute?.('lang') || '');

    // 1. Check loaded TextTrack cues (prefer original video language / showing track, NEVER force English)
    if (v.textTracks && v.textTracks.length > 0) {
      const tracksArr = Array.from(v.textTracks).filter((t) => t.kind !== 'metadata' && t.kind !== 'chapters');
      const scoreHtml5TextTrack = (tt) => {
        let sc = 0;
        const b = normalizeBaseVideoLang(tt.language || '');
        if (html5OrigLangHint && b === html5OrigLangHint) sc += 100;
        if (tt.mode === 'showing') sc += 30;
        if (/original|asr|auto/i.test(tt.label || '')) sc += 15;
        return sc;
      };
      tracksArr.sort((a, b) => scoreHtml5TextTrack(b) - scoreHtml5TextTrack(a));
      for (const tt of tracksArr) {
        if (tt.mode === 'disabled') {
          try { tt.mode = 'hidden'; } catch {}
        }
        if (tt.cues && tt.cues.length > 0) {
          const extracted = [];
          for (let j = 0; j < tt.cues.length; j++) {
            const c = tt.cues[j];
            const txt = stripNonSpeechSubtitleTags(String(c.text || '').replace(/<[^>]+>/g, ' '));
            if (txt && !isLikelyTitleSeoSpamLine(txt, c.endTime - c.startTime)) {
              const maxD = computeClientCueMaxDuration(txt);
              extracted.push({ start: c.startTime, end: Math.min(c.startTime + maxD, Math.max(c.startTime + 0.25, c.endTime)), text: txt });
            }
          }
          if (extracted.length > 0) {
            const sampleTxt = extracted.slice(0, 8).map((x) => x.text).join(' ');
            subState.lastMediaSessionKey = sessionKey;
            subState.cues = extracted;
            subState.cuesSource = 'html5_track';
            subState.language = tt.language || detectSubtitleTextLanguage(sampleTxt) || html5OrigLangHint || '';
            syncLiveCaptionObserver();
            renderSubtitleStage();
            prefetchTranslationsAroundCue(0);
            return true;
          }
        }
      }
    }

    // 2. Check <track src="..."> WebVTT URLs (prefer original language / default track, NEVER force English)
    const trackEls = Array.from(v.querySelectorAll('track[src]')).filter((t) => {
      const k = String(t.getAttribute('kind') || 'subtitles').toLowerCase();
      return k !== 'metadata' && k !== 'chapters';
    });
    if (trackEls.length > 0) {
      const preferred =
        (html5OrigLangHint && trackEls.find((t) => normalizeBaseVideoLang(t.srclang || t.getAttribute('srclang') || '') === html5OrigLangHint)) ||
        trackEls.find((t) => t.hasAttribute('default')) ||
        trackEls[0];
      try {
        const res = await fetch(preferred.src);
        if (res.ok) {
          const rawVtt = await res.text();
          const parsed = parseWebVttClientCues(rawVtt);
          if (parsed.length > 0) {
            const sampleTxt = parsed.slice(0, 8).map((x) => x.text).join(' ');
            subState.lastMediaSessionKey = sessionKey;
            subState.cues = parsed;
            subState.cuesSource = 'html5_track';
            subState.language = preferred.srclang || preferred.getAttribute('srclang') || detectSubtitleTextLanguage(sampleTxt) || html5OrigLangHint || '';
            syncLiveCaptionObserver();
            renderSubtitleStage();
            prefetchTranslationsAroundCue(0);
            return true;
          }
        }
      } catch {}
    }
    return false;
  }

  function readNativeDomCaptionText() {
    if (isYouTube) {
      const scope = getPlayerContainer() || document;
      const segs = scope.querySelectorAll('.ytp-caption-segment');
      if (segs.length > 0) {
        const raw = Array.from(segs)
          .map((s) => s.textContent || '')
          .join(' ');
        return stripNonSpeechSubtitleTags(raw);
      }
    } else if (isNetflix) {
      const container = document.querySelector('.watch-video .player-timedtext-text-container, .player-timedtext-text-container, .player-timedtext');
      if (container) {
        return stripNonSpeechSubtitleTags(container.textContent || '');
      }
    } else if (isCoursera) {
      const cNode = document.querySelector('.vjs-text-track-display .vjs-text-track-cue, .rc-VideoMiniPlayer caption');
      if (cNode && cNode.textContent) {
        return stripNonSpeechSubtitleTags(cNode.textContent);
      }
    }
    const v = getVideoElement();
    if (v && v.textTracks) {
      for (let i = 0; i < v.textTracks.length; i++) {
        const tt = v.textTracks[i];
        if (tt.kind === 'metadata' || tt.kind === 'chapters') continue;
        if (tt.activeCues && tt.activeCues.length > 0) {
          const joined = Array.from(tt.activeCues)
            .map((c) => String(c.text || '').replace(/<[^>]+>/g, ' '))
            .join(' ');
          const cleaned = stripNonSpeechSubtitleTags(joined);
          if (cleaned) return cleaned;
        }
      }
    }
    return '';
  }

  function syncNativeSubtitleVisibility(hide) {
    const active = Boolean(cfg.extensionEnabled && cfg.clickableSubtitles && hide);
    document.documentElement.classList.toggle('halow-hide-native-subs', active);
    document.documentElement.classList.toggle('tele-hide-native-subs', active);
    const mp = document.getElementById('movie_player');
    if (mp) mp.classList.toggle('tele-bilingual-sub-active', active);
    const sp = document.getElementById('shorts-player');
    if (sp) sp.classList.toggle('tele-bilingual-sub-active', active);
  }

  const MEDIA_SHADOW_CSS = `
    :host {
      all: initial;
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 68;
      font-family: "Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    :host(.netflix-fixed) {
      position: fixed;
      z-index: 2147483640;
    }
    .halow-media-wrap {
      position: relative;
      width: 100%;
      height: 100%;
      pointer-events: none;
      --panel-bg: rgba(18, 22, 41, 0.96);
      --panel-elev: #212845;
      --panel-border: #2E385C;
      --panel-text: #F1F5FF;
      --panel-muted: #8E9BBF;
      --tele-accent: #6374FF;
      --tele-coral: #4B6BFB;
    }
    .halow-media-wrap[data-theme="light"] {
      --panel-bg: rgba(255, 255, 255, 0.97);
      --panel-elev: #F1F5F9;
      --panel-border: #CBD5E1;
      --panel-text: #0F172A;
      --panel-muted: #64748B;
      --tele-accent: #4B6BFB;
      --tele-coral: #3B82F6;
    }
    * { box-sizing: border-box; }

    /* Interactive Cinema Subtitle Stage */
    .halow-sub-stage {
      position: absolute;
      left: 50%;
      bottom: var(--tele-sub-bottom-offset, 66px);
      transform: translate3d(-50%, 0, 0);
      max-width: 88%;
      width: max-content;
      text-align: center;
      pointer-events: none;
      z-index: 69;
    }

    .halow-sub-box {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      max-width: 100%;
      gap: 5px;
      pointer-events: auto;
      background: var(--tele-sub-box-bg, rgba(11, 19, 16, 0.84));
      backdrop-filter: blur(var(--tele-sub-box-blur, 12px)) saturate(155%);
      -webkit-backdrop-filter: blur(var(--tele-sub-box-blur, 12px)) saturate(155%);
      border: 1px solid var(--tele-sub-box-border, rgba(110, 231, 183, 0.24));
      border-radius: 14px;
      padding: 9px 18px;
      color: var(--tele-sub-en-color, #ffffff);
      font-family: var(--tele-sub-font-family, sans-serif);
      font-size: var(--tele-sub-font-size, 22px);
      font-weight: 650;
      line-height: 1.44;
      box-shadow: var(--tele-sub-box-shadow, 0 12px 32px rgba(0, 0, 0, 0.52));
      user-select: text;
      -webkit-user-select: text;
      cursor: text;
      opacity: 1;
      transition: opacity 0.14s ease;
    }
    .halow-sub-box.is-idle {
      display: none !important;
      opacity: 0 !important;
      visibility: hidden !important;
      pointer-events: none !important;
      user-select: none !important;
    }
    .halow-sub-box::selection,
    .halow-sub-box *::selection {
      background: rgba(99, 116, 255, 0.44);
      color: #ffffff;
    }
    .halow-sub-en-line {
      max-width: 100%;
      overflow-wrap: break-word;
      color: var(--tele-sub-en-color, #ffffff);
      text-shadow: var(--tele-sub-edge-shadow, 0 2px 6px rgba(0,0,0,0.9));
      -webkit-text-stroke: var(--tele-sub-edge-stroke, 0px transparent);
      transition: filter 0.14s ease;
    }
    .halow-sub-vi-line {
      font-size: var(--tele-sub-vi-size, 17.5px);
      font-weight: 560;
      color: var(--tele-sub-vi-color, #99f6e4);
      text-shadow: var(--tele-sub-edge-shadow, 0 2px 6px rgba(0,0,0,0.9));
      -webkit-text-stroke: var(--tele-sub-edge-stroke, 0px transparent);
      line-height: 1.35;
      padding-top: 3px;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      max-width: 100%;
      user-select: none;
      -webkit-user-select: none;
      transition: filter 0.14s ease;
    }

    .halow-sub-box.blind-masked .halow-sub-en-line,
    .halow-sub-box.blind-masked .halow-sub-vi-line {
      filter: blur(8px);
      user-select: none;
    }
    .tele-blind-reveal-bar {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 2px;
      font-size: 11.5px;
      color: #99f6e4;
      user-select: none;
    }
    .tele-mini-pill-btn {
      border: 1px solid rgba(99, 116, 255, 0.55);
      background: rgba(99, 116, 255, 0.20);
      color: #e0e7ff;
      border-radius: 999px;
      padding: 2px 10px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .tele-mini-pill-btn:hover { background: rgba(99, 116, 255, 0.42); color: #ffffff; }

    .halow-sub-word {
      display: inline;
      padding: 1px 2.5px;
      border-radius: 5px;
      cursor: pointer;
      transition: background 0.12s ease, color 0.12s ease;
    }
    .halow-sub-word:hover {
      background: var(--tele-sub-hl-bg, rgba(52, 211, 153, 0.26));
      color: var(--tele-sub-hl-text, #6ee7b7);
    }

    .halow-chunk-pill {
      display: inline;
      padding: 1px 7px;
      margin: 0 1px;
      border-radius: 999px;
      background: var(--tele-sub-hl-bg, rgba(52, 211, 153, 0.26));
      border: 1px solid var(--tele-sub-hl-border, rgba(52, 211, 153, 0.62));
      color: var(--tele-sub-hl-text, #6ee7b7);
      cursor: pointer;
    }
    .halow-chunk-tag {
      display: inline-block;
      margin-left: 4px;
      font-size: 0.54em;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      opacity: 0.9;
      padding: 0 4px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.35);
      vertical-align: middle;
      user-select: none;
      -webkit-user-select: none;
      pointer-events: none;
    }

    /* Top-Right Floating Control Pill */
    .halow-ctrl-dock {
      position: absolute;
      top: 14px;
      right: 16px;
      pointer-events: auto;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
      z-index: 70;
    }
    .halow-ctrl-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 6px;
      background: var(--panel-bg);
      border: 1px solid var(--panel-border);
      border-radius: 999px;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
    }
    .halow-brand-orb {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 1px solid var(--panel-border);
      background: var(--panel-elev);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
    }
    .halow-ctrl-btn {
      border: 1px solid transparent;
      background: transparent;
      color: var(--panel-text);
      border-radius: 999px;
      padding: 5px 9px;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
    }
    .halow-ctrl-btn:hover { background: var(--panel-elev); }
    .halow-ctrl-btn.active {
      background: rgba(99, 116, 255, 0.18);
      border-color: rgba(99, 116, 255, 0.48);
      color: var(--tele-accent);
    }
    .halow-cefr-chip {
      border: 1px solid var(--panel-border);
      background: var(--panel-elev);
      color: var(--tele-accent);
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      flex-shrink: 0;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.12s ease;
    }
    .halow-cefr-chip:hover,
    .halow-cefr-chip.active {
      background: rgba(99, 116, 255, 0.18);
      border-color: var(--tele-accent);
    }
    .tele-level-popover {
      position: absolute;
      top: 54px;
      right: 16px;
      width: 332px;
      max-width: calc(100vw - 32px);
      pointer-events: auto;
      background: var(--panel-bg);
      border: 1.5px solid var(--panel-border);
      border-top: 3px solid var(--tele-accent);
      border-radius: 16px;
      padding: 12px 13px;
      box-shadow: 0 24px 54px rgba(0, 0, 0, 0.65);
      display: flex;
      flex-direction: column;
      gap: 8px;
      color: var(--panel-text);
      z-index: 74;
      font-size: 12px;
    }
    .tele-lv-lang-strip {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 4px;
      padding: 3px;
      border-radius: 10px;
      background: var(--panel-elev);
      border: 1px solid var(--panel-border);
    }
    .tele-lv-lang-btn {
      border: 1px solid transparent;
      background: transparent;
      color: var(--panel-muted);
      border-radius: 7px;
      padding: 5px 3px;
      font-size: 10.5px;
      font-weight: 750;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      white-space: nowrap;
    }
    .tele-lv-lang-btn:hover {
      color: var(--panel-text);
      background: rgba(255, 255, 255, 0.06);
    }
    .tele-lv-lang-btn.active {
      background: var(--tele-accent);
      color: #ffffff;
      font-weight: 800;
    }
    .tele-lv-opt-list {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .tele-lv-opt-btn {
      width: 100%;
      border: 1px solid var(--panel-border);
      background: var(--panel-elev);
      color: var(--panel-text);
      border-radius: 10px;
      padding: 7px 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      text-align: left;
      transition: border-color 0.14s ease, background 0.14s ease;
    }
    .tele-lv-opt-btn:hover {
      border-color: var(--tele-accent);
    }
    .tele-lv-opt-btn.active {
      border-color: var(--tele-accent);
      background: rgba(99, 116, 255, 0.16);
    }
    .tele-lv-opt-main {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }
    .tele-lv-opt-title {
      font-size: 12px;
      font-weight: 800;
      color: var(--panel-text);
    }
    .tele-lv-opt-btn.active .tele-lv-opt-title {
      color: var(--tele-accent);
    }
    .tele-lv-opt-desc {
      font-size: 10.5px;
      color: var(--panel-muted);
      line-height: 1.32;
    }
    .tele-lv-opt-badge {
      font-size: 10.5px;
      font-weight: 850;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(99, 116, 255, 0.14);
      color: var(--tele-accent);
      white-space: nowrap;
      flex-shrink: 0;
    }

    /* Styler & Digest Drawers */
    .tele-styler-popover {
      position: absolute;
      top: 54px;
      right: 16px;
      width: 356px;
      max-width: calc(100vw - 32px);
      pointer-events: auto;
      background: var(--panel-bg);
      border: 1.5px solid var(--panel-border);
      border-top: 3px solid var(--tele-coral);
      border-radius: 16px;
      padding: 13px 14px;
      box-shadow: 0 24px 54px rgba(0, 0, 0, 0.65);
      display: flex;
      flex-direction: column;
      gap: 9px;
      color: var(--panel-text);
      z-index: 73;
      font-size: 12px;
    }
    .tele-styler-presets { display: flex; flex-wrap: wrap; gap: 4px; }
    .tele-sp-chip {
      border: 1px solid var(--panel-border);
      background: var(--panel-elev);
      color: var(--panel-text);
      border-radius: 999px;
      padding: 4px 8px;
      font-size: 10.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .tele-sp-chip.active {
      background: var(--tele-accent);
      border-color: var(--tele-accent);
      color: #ffffff;
    }
    .tele-sp-colors-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 5px;
    }
    .tele-sp-color-cell {
      background: var(--panel-elev);
      border: 1px solid var(--panel-border);
      border-radius: 8px;
      padding: 5px 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      font-size: 10px;
      font-weight: 700;
      cursor: pointer;
    }
    .tele-sp-color-cell input[type="color"] {
      width: 24px;
      height: 20px;
      border: none;
      background: transparent;
      cursor: pointer;
    }
    .tele-sp-range { width: 100%; accent-color: var(--tele-accent); cursor: pointer; }

    .tele-lab-drawer, .halow-digest-drawer {
      position: absolute;
      top: 54px;
      right: 16px;
      width: 392px;
      max-width: calc(100vw - 32px);
      max-height: min(490px, calc(100% - 76px));
      pointer-events: auto;
      background: var(--panel-bg);
      border: 1px solid var(--panel-border);
      border-top: 2.5px solid var(--tele-accent);
      border-radius: 16px;
      padding: 13px 14px;
      box-shadow: 0 24px 54px rgba(0, 0, 0, 0.65);
      display: flex;
      flex-direction: column;
      gap: 10px;
      color: var(--panel-text);
      z-index: 72;
    }

    /* 1-Click Full Subtitle Download Popover */
    .halow-dl-popover {
      width: 268px;
      background: var(--panel-bg);
      border: 1.5px solid var(--panel-border);
      border-top: 3px solid var(--tele-accent);
      border-radius: 14px;
      padding: 11px 12px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.58);
      display: flex;
      flex-direction: column;
      gap: 8px;
      color: var(--panel-text);
      font-size: 12px;
    }
    .halow-dl-select {
      width: 100%;
      appearance: none;
      -webkit-appearance: none;
      background-color: var(--panel-elev);
      color: var(--panel-text);
      border: 1px solid var(--panel-border);
      border-radius: 8px;
      padding: 6px 10px;
      font-family: inherit;
      font-size: 11.5px;
      outline: none;
      cursor: pointer;
    }
    .halow-dl-modes {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
      background: var(--panel-elev);
      padding: 3px;
      border-radius: 8px;
      border: 1px solid var(--panel-border);
    }
    .halow-dl-mode-btn {
      border: none;
      background: transparent;
      color: var(--panel-muted);
      font-size: 10.8px;
      font-weight: 750;
      padding: 4px 4px;
      border-radius: 6px;
      cursor: pointer;
    }
    .halow-dl-mode-btn.active {
      background: var(--tele-accent);
      color: #ffffff;
    }
    .halow-dl-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
    .halow-dl-fmt {
      background: var(--panel-elev);
      color: var(--panel-text);
      border: 1px solid var(--panel-border);
      border-radius: 8px;
      padding: 6px 4px;
      font-size: 11.2px;
      font-weight: 800;
      cursor: pointer;
      text-align: center;
    }
    .halow-dl-fmt:hover:not(:disabled) {
      background: var(--tele-accent);
      border-color: var(--tele-accent);
      color: #ffffff;
    }

    .halow-digest-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .halow-digest-title { font-size: 13.5px; font-weight: 800; display: flex; align-items: center; gap: 6px; }
    .halow-digest-scroll { overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
    .halow-digest-bullets { margin: 0; padding-left: 17px; font-size: 12px; line-height: 1.48; display: flex; flex-direction: column; gap: 4px; }
    .halow-digest-phrase-card {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      background: var(--panel-elev);
      border: 1px solid var(--panel-border);
      border-radius: 10px;
      padding: 8px 9px;
      font-size: 12px;
    }
    .halow-ts-link {
      border: none;
      background: rgba(99, 116, 255, 0.16);
      color: var(--tele-accent);
      border-radius: 6px;
      padding: 1px 6px;
      font-size: 10.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .halow-batch-btn {
      width: 100%;
      background: var(--tele-coral);
      color: #ffffff;
      border: none;
      border-radius: 10px;
      padding: 9px 12px;
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
    }

    .tele-sp-color-cell {
      transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
    }
    .tele-sp-color-cell.is-focused-target {
      border-color: var(--tele-accent, #6374FF) !important;
      box-shadow: 0 0 0 2px rgba(99, 116, 255, 0.25);
      background: rgba(99, 116, 255, 0.09);
    }
    .tele-sp-label-row {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      font-weight: 750;
      white-space: nowrap;
    }
    .tele-sp-quick-swatches-wrap {
      display: flex;
      flex-direction: column;
      gap: 5px;
      padding: 7px 9px;
      border-radius: 10px;
      background: rgba(15, 23, 42, 0.045);
      border: 1px solid var(--panel-border, rgba(148, 163, 184, 0.22));
    }
    .halow-media-wrap[data-theme="dark"] .tele-sp-quick-swatches-wrap {
      background: rgba(255, 255, 255, 0.05);
    }
    .tele-sp-quick-swatches-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 10.5px;
      font-weight: 700;
      color: var(--panel-muted);
    }
    .tele-sp-quick-swatches-row {
      display: grid;
      grid-template-columns: repeat(8, minmax(0, 1fr));
      gap: 6px;
    }
    .tele-sp-swatch-dot {
      width: 100%;
      height: 22px;
      border-radius: 6px;
      border: 1.5px solid rgba(15, 23, 42, 0.22);
      cursor: pointer;
      padding: 0;
      transition: transform 0.12s ease, box-shadow 0.12s ease;
    }
    .tele-sp-swatch-dot:hover {
      transform: scale(1.08);
    }
    .tele-sp-swatch-dot.active {
      border: 2px solid var(--tele-accent, #4F46E5);
      box-shadow: 0 0 0 2px rgba(99, 116, 255, 0.32);
    }
    .tele-sp-autopause-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 9px;
      border-radius: 10px;
      background: rgba(99, 116, 255, 0.07);
      border: 1px solid rgba(99, 116, 255, 0.22);
      font-size: 11.2px;
      font-weight: 700;
    }
    .tele-autopause-card {
      position: absolute;
      left: 50%;
      bottom: calc(var(--tele-sub-bottom-offset, 66px) + 84px);
      transform: translateX(-50%);
      width: min(460px, calc(100vw - 32px));
      background: rgba(15, 23, 42, 0.94);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #F8FAFC;
      border: 1.5px solid rgba(129, 140, 248, 0.45);
      border-radius: 16px;
      padding: 13px 15px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.62);
      z-index: 2147483646;
      pointer-events: auto;
      font-family: var(--tele-sub-font-family, "Public Sans", system-ui, sans-serif);
      animation: teleApSlideUp 180ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes teleApSlideUp {
      from { opacity: 0; transform: translate(-50%, 10px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
    .tele-ap-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }
    .tele-ap-kicker {
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #A5B4FC;
    }
    .tele-ap-badges {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .tele-ap-badge {
      font-size: 10.5px;
      font-weight: 800;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(99, 102, 241, 0.25);
      color: #C7D2FE;
      border: 1px solid rgba(129, 140, 248, 0.38);
    }
    .tele-ap-word-row {
      display: flex;
      align-items: baseline;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 4px;
    }
    .tele-ap-word {
      font-size: 18px;
      font-weight: 850;
      color: #FACC15;
    }
    .tele-ap-phonetic {
      font-size: 12px;
      color: #CBD5E1;
    }
    .tele-ap-audio-btn {
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(255, 255, 255, 0.1);
      color: #F8FAFC;
      border-radius: 999px;
      padding: 2px 8px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .tele-ap-meaning {
      font-size: 14px;
      font-weight: 750;
      color: #6EE7B7;
      margin-bottom: 5px;
    }
    .tele-ap-context {
      font-size: 12px;
      color: #CBD5E1;
      line-height: 1.42;
      padding: 6px 9px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.06);
      margin-bottom: 10px;
    }
    .tele-ap-actions {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
    }
    .tele-ap-btn {
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: rgba(255, 255, 255, 0.09);
      color: #F8FAFC;
      border-radius: 9px;
      padding: 7px 9px;
      font-size: 11.8px;
      font-weight: 750;
      cursor: pointer;
      text-align: center;
      transition: background 0.14s ease, transform 0.1s ease;
    }
    .tele-ap-btn:hover {
      background: rgba(255, 255, 255, 0.18);
    }
    .tele-ap-btn.primary {
      background: #10B981;
      border-color: #059669;
      color: #FFFFFF;
      font-weight: 800;
    }
    .tele-ap-btn.primary:hover {
      background: #059669;
    }
    .tele-ap-btn.known {
      background: rgba(59, 130, 246, 0.24);
      border-color: rgba(96, 165, 250, 0.45);
      color: #DBEAFE;
    }
    .tele-ap-btn.mute {
      color: #FCA5A5;
      border-color: rgba(248, 113, 113, 0.32);
    }

  `;

  function syncMediaStyleVars() {
    const worldTheme = deskCfg?.worldTheme || 'studio-indigo';
    if (SubtitleStyler.applyVarsToElement) {
      SubtitleStyler.applyVarsToElement(document.documentElement, subStyleCfg, worldTheme);
      if (mediaRootWrap) {
        SubtitleStyler.applyVarsToElement(mediaRootWrap, subStyleCfg, worldTheme);
        mediaRootWrap.setAttribute('data-theme', cfg.theme || 'light');
      }
    }
  }

  function resolveEffectiveHostParent() {
    const playerContainer = getPlayerContainer();
    let hostParent = isYouTube ? playerContainer : (playerContainer || document.body);
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement || null;
    if (fsEl) {
      const safeFsContainer = fsEl.tagName === 'VIDEO' ? (fsEl.parentElement || hostParent) : fsEl;
      if (safeFsContainer && (!hostParent || !safeFsContainer.contains(hostParent))) {
        hostParent = safeFsContainer;
      }
    }
    return hostParent;
  }

  function ensureMediaShadowRoot() {
    if (!cfg.extensionEnabled || !isWatchPageNow()) {
      if (mediaShadowHost) {
        mediaShadowHost.remove();
        mediaShadowHost = null;
        mediaShadowRoot = null;
        mediaRootWrap = null;
        liveSubContainer = null;
        persistentSubBox = null;
        persistentEnSlot = null;
        persistentViSlot = null;
        controlPillContainer = null;
        digestDrawerContainer = null;
        labDrawerContainer = null;
        stylerDrawerContainer = null;
        levelDrawerContainer = null;
        autoPauseCardContainer = null;
      }
      syncNativeSubtitleVisibility(false);
      return null;
    }
    const hostParent = resolveEffectiveHostParent();
    if (!hostParent) return null;

    if (!mediaShadowHost) {
      mediaShadowHost = document.createElement('div');
      mediaShadowHost.id = 'halow-media-shadow-host';
      if (isNetflix) mediaShadowHost.classList.add('netflix-fixed');
      mediaShadowRoot = mediaShadowHost.attachShadow({ mode: 'open' });
      const styleEl = document.createElement('style');
      styleEl.textContent = MEDIA_SHADOW_CSS;
      liveSubContainer = el('div', { className: 'halow-sub-stage' });
      controlPillContainer = el('div', { className: 'halow-ctrl-dock' });
      digestDrawerContainer = el('div');
      labDrawerContainer = el('div');
      stylerDrawerContainer = el('div');
      levelDrawerContainer = el('div');
      autoPauseCardContainer = el('div');
      stopInteractiveEventLeak(controlPillContainer);
      stopInteractiveEventLeak(digestDrawerContainer);
      stopInteractiveEventLeak(labDrawerContainer);
      stopInteractiveEventLeak(stylerDrawerContainer);
      stopInteractiveEventLeak(levelDrawerContainer);
      stopInteractiveEventLeak(autoPauseCardContainer);
      mediaRootWrap = el('div', { className: 'halow-media-wrap' }, [
        liveSubContainer,
        controlPillContainer,
        digestDrawerContainer,
        labDrawerContainer,
        stylerDrawerContainer,
        levelDrawerContainer,
        autoPauseCardContainer
      ]);
      mediaShadowRoot.append(styleEl, mediaRootWrap);
    }

    if (!isNetflix && hostParent !== document.body && hostParent !== document.documentElement) {
      try {
        if (window.getComputedStyle(hostParent).position === 'static') {
          hostParent.style.position = 'relative';
        }
      } catch {}
    }

    if (mediaShadowHost.parentElement !== hostParent) {
      hostParent.appendChild(mediaShadowHost);
    }
    syncMediaStyleVars();
    return mediaRootWrap;
  }

  function createShadowFlagSvg(langCode = 'en') {
    if (globalThis.TeleCore?.LearningTracks?.createFlagSvgElement) {
      const extSvg = globalThis.TeleCore.LearningTracks.createFlagSvgElement(langCode, { width: 16, height: 11, className: 'tele-svg-flag' });
      if (extSvg) return extSvg;
    }
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 36 24');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '11');
    svg.style.display = 'inline-block';
    svg.style.verticalAlign = 'middle';
    svg.style.borderRadius = '2.5px';
    const mk = (t, a) => {
      const n = document.createElementNS(ns, t);
      for (const [k, v] of Object.entries(a)) n.setAttribute(k, String(v));
      return n;
    };
    const code = String(langCode || 'en').toLowerCase().split('-')[0];
    if (code === 'vi') {
      svg.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#DA251D' }));
      svg.appendChild(mk('polygon', { points: '18,5.4 19.8,10.8 25.5,10.8 20.9,14.1 22.6,19.5 18,16.2 13.4,19.5 15.1,14.1 10.5,10.8 16.2,10.8', fill: '#FFFF00' }));
    } else if (code === 'zh') {
      svg.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#DE2910' }));
      svg.appendChild(mk('circle', { cx: 7.5, cy: 7.5, r: 3.6, fill: '#FFDE00' }));
    } else if (code === 'ko') {
      svg.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#FFFFFF', stroke: '#CBD5E1', 'stroke-width': 1 }));
      svg.appendChild(mk('circle', { cx: 18, cy: 12, r: 5.5, fill: '#CD2E3A' }));
      svg.appendChild(mk('path', { d: 'M 12.5,12 A 5.5,5.5 0 0,0 23.5,12 Z', fill: '#0047A0' }));
    } else if (code === 'de') {
      svg.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 8, fill: '#111111' }));
      svg.appendChild(mk('rect', { x: 0, y: 8, width: 36, height: 8, fill: '#DD0000' }));
      svg.appendChild(mk('rect', { x: 0, y: 16, width: 36, height: 8, fill: '#FFCE00' }));
    } else if (code === 'ja') {
      svg.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#FFFFFF', stroke: '#CBD5E1', 'stroke-width': 1 }));
      svg.appendChild(mk('circle', { cx: 18, cy: 12, r: 6.4, fill: '#BC002D' }));
    } else {
      svg.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#012169' }));
      svg.appendChild(mk('path', { d: 'M0,0 L36,24 M36,0 L0,24', stroke: '#FFFFFF', 'stroke-width': 4 }));
      svg.appendChild(mk('path', { d: 'M18,0 V24 M0,12 H36', stroke: '#FFFFFF', 'stroke-width': 6 }));
      svg.appendChild(mk('path', { d: 'M18,0 V24 M0,12 H36', stroke: '#C8102E', 'stroke-width': 3.6 }));
    }
    return svg;
  }

  function flushStylePatchToStorageNow() {
    if (stylerSaveDebounceTimer) {
      clearTimeout(stylerSaveDebounceTimer);
      stylerSaveDebounceTimer = null;
    }
    lastLocalStylerEditMs = Date.now();
    safeStorageSet({
      subtitleStyleConfig: subStyleCfg,
      subFontSize: subStyleCfg.enFontSize,
      subBgOpacity: subStyleCfg.boxBgOpacity
    });
  }

  function previewAndScheduleStyleSave(mutateFn, immediate = false) {
    mutateFn();
    lastLocalStylerEditMs = Date.now();
    syncMediaStyleVars();
    if (immediate) {
      flushStylePatchToStorageNow();
      return;
    }
    if (stylerSaveDebounceTimer) clearTimeout(stylerSaveDebounceTimer);
    stylerSaveDebounceTimer = setTimeout(() => {
      stylerSaveDebounceTimer = null;
      flushStylePatchToStorageNow();
    }, 250);
  }

  function normalizeSupportedStudyLangMedia(rawCode) {
    if (globalThis.TeleCore?.Schema?.normalizeStudyLang) {
      return globalThis.TeleCore.Schema.normalizeStudyLang(rawCode);
    }
    const b = normalizeBaseVideoLang(rawCode);
    return ['en', 'zh', 'ko', 'de', 'ja'].includes(b) ? b : 'en';
  }

  function resolveHudStudyLanguage() {
    return normalizeSupportedStudyLangMedia(learningProfile?.studyLanguage || 'en');
  }

  function resolveCurrentVideoOrStudyLang(sampleText = '') {
    const studyLang = resolveHudStudyLanguage();
    const rawSubLang = getDetectedOriginalVideoLang(sampleText);
    if (rawSubLang && ['en', 'zh', 'ko', 'de', 'ja'].includes(rawSubLang)) {
      return rawSubLang;
    }
    return studyLang || 'en';
  }

  function getEffectiveVideoFilterKey(langId = '') {
    const lg = normalizeSupportedStudyLangMedia(langId || resolveHudStudyLanguage());
    const byLang = cfg.cefrFilterByLang && typeof cfg.cefrFilterByLang === 'object' ? cfg.cefrFilterByLang : {};
    const savedForLang = byLang[lg];
    const normFn = globalThis.TeleCore?.Schema?.normalizeVideoFilterKey;
    if (savedForLang) {
      return normFn ? normFn(savedForLang) : savedForLang;
    }
    if (lg === resolveHudStudyLanguage() && cfg.cefrFilter) {
      return normFn ? normFn(cfg.cefrFilter) : cfg.cefrFilter;
    }
    const slotTier = learningProfile?.languageProfiles?.[lg]?.levelTier || learningProfile?.levelTier || 'A1_A2';
    return globalThis.TeleCore?.Schema?.tierToVideoFilterKey
      ? globalThis.TeleCore.Schema.tierToVideoFilterKey(slotTier)
      : 'A2';
  }

  function setVideoLevelFilterForLang(nextFilterKey, langId = '') {
    const lg = normalizeSupportedStudyLangMedia(langId || resolveHudStudyLanguage());
    const normKey = globalThis.TeleCore?.Schema?.normalizeVideoFilterKey
      ? globalThis.TeleCore.Schema.normalizeVideoFilterKey(nextFilterKey)
      : (nextFilterKey || 'A2');
    const nextMap = {
      ...(cfg.cefrFilterByLang && typeof cfg.cefrFilterByLang === 'object' ? cfg.cefrFilterByLang : {}),
      [lg]: normKey
    };
    cfg.cefrFilter = normKey;
    cfg.cefrFilterByLang = nextMap;
    safeStorageSet({ cefrFilter: normKey, cefrFilterByLang: nextMap });
  }

  function switchStudyLanguageFromVideoHud(nextLangId) {
    const nextLang = normalizeSupportedStudyLangMedia(nextLangId);
    const curLang = resolveHudStudyLanguage();
    if (nextLang !== curLang) {
      if (globalThis.TeleCore?.Schema?.switchProfileLanguage) {
        learningProfile = globalThis.TeleCore.Schema.switchProfileLanguage(learningProfile, nextLang);
      } else {
        learningProfile = { ...(learningProfile || {}), studyLanguage: nextLang };
      }
      const nextFilter = getEffectiveVideoFilterKey(nextLang);
      cfg.cefrFilter = nextFilter;
      safeStorageSet({
        userLearningProfile: learningProfile,
        cefrFilter: nextFilter
      });
      safeSendMessage?.({ type: 'REFRESH_BADGE' });
      if (isYouTube && normalizeBaseVideoLang(subState.language) !== nextLang) {
        loadYouTubeCuesIfNeeded(0, true);
      }
    }
    lastControlSig = '';
    subState.lastEnRenderSig = '';
    renderControlPill();
    renderInPlayerLevelPopover();
    renderSubtitleStage();
  }

  function renderInPlayerLevelPopover() {
    if (!levelDrawerContainer) return;
    if (!subState.levelPopoverOpen) {
      levelDrawerContainer.replaceChildren();
      return;
    }
    const activeLang = resolveHudStudyLanguage();
    const scale = globalThis.TeleCore?.Schema?.getLevelScaleForLang
      ? globalThis.TeleCore.Schema.getLevelScaleForLang(activeLang)
      : {
          id: activeLang,
          nameVi: 'Tiếng Anh',
          scaleName: 'CEFR',
          options: [
            { key: 'ALL', chip: 'Tất cả', label: 'Tất cả cấp bậc', desc: 'Hiển thị mọi từ & cụm từ' },
            { key: 'A2', chip: 'A2+', label: 'Sơ cấp A2+', desc: 'Từ nền tảng trở lên' },
            { key: 'B1', chip: 'B1+', label: 'Trung cấp B1+', desc: 'Từ vựng trung cấp trở lên' },
            { key: 'B2', chip: 'B2+', label: 'Trung – Cao cấp B2+', desc: 'Cụm từ & từ học thuật' },
            { key: 'C1', chip: 'C1+', label: 'Cao cấp C1+', desc: 'Từ chuyên sâu' }
          ]
        };
    const activeFilter = getEffectiveVideoFilterKey(activeLang);

    const langItems = [
      { id: 'en', short: 'Anh' },
      { id: 'zh', short: 'Trung' },
      { id: 'ko', short: 'Hàn' },
      { id: 'de', short: 'Đức' },
      { id: 'ja', short: 'Nhật' }
    ];
    const langStrip = el('div', { className: 'tele-lv-lang-strip', role: 'tablist', 'aria-label': 'Ngôn ngữ đang học' });
    langItems.forEach((item) => {
      const btn = el('button', {
        type: 'button',
        className: `tele-lv-lang-btn ${item.id === activeLang ? 'active' : ''}`,
        title: `Chuyển sang chế độ học ${item.short}`,
        onClick: () => switchStudyLanguageFromVideoHud(item.id)
      }, [
        createShadowFlagSvg(item.id),
        el('span', { text: item.short })
      ]);
      langStrip.appendChild(btn);
    });

    const optList = el('div', { className: 'tele-lv-opt-list' });
    (scale.options || []).forEach((opt) => {
      const isSelected = opt.key === activeFilter;
      const optBtn = el('button', {
        type: 'button',
        className: `tele-lv-opt-btn ${isSelected ? 'active' : ''}`,
        onClick: () => {
          setVideoLevelFilterForLang(opt.key, activeLang);
          subState.levelPopoverOpen = false;
          levelDrawerContainer.replaceChildren();
          lastControlSig = '';
          subState.lastEnRenderSig = '';
          renderControlPill();
          renderSubtitleStage();
        }
      }, [
        el('div', { className: 'tele-lv-opt-main' }, [
          el('span', { className: 'tele-lv-opt-title', text: `${isSelected ? '✓ ' : ''}${opt.label}` }),
          el('span', { className: 'tele-lv-opt-desc', text: opt.desc })
        ]),
        el('span', { className: 'tele-lv-opt-badge', text: opt.chip })
      ]);
      optList.appendChild(optBtn);
    });

    const pop = el('div', { className: 'tele-level-popover', role: 'dialog', 'aria-label': `Chọn cấp bậc từ vựng ${scale.nameVi}` }, [
      el('div', { className: 'halow-digest-head' }, [
        el('div', { className: 'halow-digest-title', text: `🎯 Cấp bậc lọc từ ${scale.nameVi} (${scale.scaleName})` }),
        el('button', {
          type: 'button',
          style: 'border:none;background:transparent;color:var(--panel-muted);cursor:pointer;font-size:15px;',
          text: '✕',
          onClick: () => {
            subState.levelPopoverOpen = false;
            lastControlSig = '';
            renderControlPill();
            levelDrawerContainer.replaceChildren();
          }
        })
      ]),
      langStrip,
      optList
    ]);
    safeReplaceChildren(levelDrawerContainer, pop);
  }

  function renderInPlayerStylerPopover() {
    if (!stylerDrawerContainer) return;
    if (!subState.stylerPopoverOpen) {
      stylerDrawerContainer.replaceChildren();
      return;
    }

    const activeOrigLang = resolveCurrentVideoOrStudyLang();
    const targetLangShort = normalizeBaseVideoLang(getEffectiveNativeTargetLang()) || 'vi';
    const targetLabelText = targetLangShort === 'vi' ? 'Dịch Việt' : `Dịch ${targetLangShort.toUpperCase()}`;

    const presetRow = el('div', { className: 'tele-styler-presets' });
    (SubtitleStyler.CINEMA_PRESETS || []).forEach((pr) => {
      const b = el('button', {
        type: 'button',
        className: `tele-sp-chip ${subStyleCfg.presetId === pr.id ? 'active' : ''}`,
        text: pr.shortLabel || pr.label,
        onClick: () => {
          previewAndScheduleStyleSave(() => {
            Object.assign(subStyleCfg, pr.config, { presetId: pr.id });
          }, true);
          renderInPlayerStylerPopover();
        }
      });
      presetRow.appendChild(b);
    });

    const colorInputsByField = {};
    const colorCellsByField = {};
    const fieldMeta = {
      enColor: { title: 'Sub Gốc' },
      viColor: { title: targetLabelText },
      highlightColor: { title: 'Cụm Từ' },
      dictationBlankColor: { title: 'Ô Trống' }
    };

    let swatchTargetLabelEl = null;
    let swatchButtons = [];

    const syncSwatchHighlight = () => {
      const curHex = String(subStyleCfg[activeStylerColorField] || '#FFFFFF').toUpperCase();
      if (swatchTargetLabelEl) {
        swatchTargetLabelEl.textContent = `Đang chỉnh: ${fieldMeta[activeStylerColorField]?.title || 'Sub Gốc'}`;
      }
      Object.entries(colorCellsByField).forEach(([fk, cellNode]) => {
        cellNode.classList.toggle('is-focused-target', fk === activeStylerColorField);
      });
      swatchButtons.forEach(({ btn, hex }) => {
        btn.classList.toggle('active', hex.toUpperCase() === curHex);
      });
    };

    const mkColorCell = (fieldKey, labelNodes, curVal) => {
      const inp = el('input', { type: 'color', value: curVal });
      colorInputsByField[fieldKey] = inp;
      inp.addEventListener('focus', () => {
        activeStylerColorField = fieldKey;
        syncSwatchHighlight();
      });
      inp.addEventListener('click', () => {
        activeStylerColorField = fieldKey;
        syncSwatchHighlight();
      });
      // CRITICAL FIX: 0ms live CSS variable update WITHOUT re-rendering popover DOM so native color picker NEVER closes!
      inp.addEventListener('input', () => {
        activeStylerColorField = fieldKey;
        previewAndScheduleStyleSave(() => {
          subStyleCfg.presetId = 'custom';
          subStyleCfg[fieldKey] = inp.value;
        }, false);
        presetRow.querySelectorAll('.tele-sp-chip').forEach((c) => c.classList.remove('active'));
        syncSwatchHighlight();
      });
      inp.addEventListener('change', () => {
        flushStylePatchToStorageNow();
      });
      const cell = el('label', {
        className: `tele-sp-color-cell ${activeStylerColorField === fieldKey ? 'is-focused-target' : ''}`
      }, [
        el('span', { className: 'tele-sp-label-row' }, labelNodes),
        inp
      ]);
      colorCellsByField[fieldKey] = cell;
      return cell;
    };

    const colorsGrid = el('div', { className: 'tele-sp-colors-row' }, [
      mkColorCell('enColor', [createShadowFlagSvg(activeOrigLang), el('span', { text: 'Sub Gốc' })], subStyleCfg.enColor || '#FFFFFF'),
      mkColorCell('viColor', [createShadowFlagSvg(targetLangShort === 'vi' ? 'vi' : targetLangShort), el('span', { text: targetLabelText })], subStyleCfg.viColor || '#99F6E4'),
      mkColorCell('highlightColor', [el('span', { text: '🧩 Cụm Từ' })], subStyleCfg.highlightColor || '#6EE7B7'),
      mkColorCell('dictationBlankColor', [el('span', { text: '✍ Ô Trống' })], subStyleCfg.dictationBlankColor || '#FBBF24')
    ]);

    const swatchesList = SubtitleStyler.QUICK_COLOR_SWATCHES || [
      { hex: '#FFFFFF', label: 'Trắng Rạp' },
      { hex: '#FFD84D', label: 'Vàng Cinema' },
      { hex: '#99F6E4', label: 'Ngọc Mint' },
      { hex: '#A5B4FC', label: 'Lam Indigo' },
      { hex: '#38BDF8', label: 'Xanh Sky' },
      { hex: '#FB923C', label: 'Cam Hổ Phách' },
      { hex: '#F472B6', label: 'Hồng Đào' },
      { hex: '#4ADE80', label: 'Lục Lá' }
    ];
    swatchTargetLabelEl = el('span', { text: `Đang chỉnh: ${fieldMeta[activeStylerColorField]?.title || 'Sub Gốc'}` });
    const swatchesRow = el('div', { className: 'tele-sp-quick-swatches-row' });
    swatchesList.forEach((sw) => {
      const btn = el('button', {
        type: 'button',
        className: 'tele-sp-swatch-dot',
        style: `background:${sw.hex};`,
        title: `Chọn nhanh màu ${sw.label} (${sw.hex})`,
        onClick: (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          previewAndScheduleStyleSave(() => {
            subStyleCfg.presetId = 'custom';
            subStyleCfg[activeStylerColorField] = sw.hex;
          }, true);
          if (colorInputsByField[activeStylerColorField]) {
            colorInputsByField[activeStylerColorField].value = sw.hex;
          }
          presetRow.querySelectorAll('.tele-sp-chip').forEach((c) => c.classList.remove('active'));
          syncSwatchHighlight();
        }
      });
      swatchButtons.push({ btn, hex: sw.hex });
      swatchesRow.appendChild(btn);
    });
    syncSwatchHighlight();

    const quickSwatchesWrap = el('div', { className: 'tele-sp-quick-swatches-wrap' }, [
      el('div', { className: 'tele-sp-quick-swatches-head' }, [
        el('span', { text: '⚡ 8 màu yêu thích 1 chạm' }),
        swatchTargetLabelEl
      ]),
      swatchesRow
    ]);

    const szLbl = el('strong', { text: `${subStyleCfg.enFontSize || 22}px` });
    const szRange = el('input', { type: 'range', min: '14', max: '38', value: String(subStyleCfg.enFontSize || 22), className: 'tele-sp-range' });
    szRange.addEventListener('input', () => {
      szLbl.textContent = `${szRange.value}px`;
      previewAndScheduleStyleSave(() => { subStyleCfg.enFontSize = Number(szRange.value); }, false);
    });
    szRange.addEventListener('change', flushStylePatchToStorageNow);

    const bgLbl = el('strong', { text: `${subStyleCfg.boxBgOpacity ?? 82}%` });
    const bgRange = el('input', { type: 'range', min: '0', max: '95', value: String(subStyleCfg.boxBgOpacity ?? 82), className: 'tele-sp-range' });
    bgRange.addEventListener('input', () => {
      bgLbl.textContent = `${bgRange.value}%`;
      previewAndScheduleStyleSave(() => { subStyleCfg.presetId = 'custom'; subStyleCfg.boxBgOpacity = Number(bgRange.value); }, false);
    });
    bgRange.addEventListener('change', flushStylePatchToStorageNow);

    const offLbl = el('strong', { text: `${subStyleCfg.verticalOffsetPx ?? 66}px` });
    const offRange = el('input', { type: 'range', min: '24', max: '170', value: String(subStyleCfg.verticalOffsetPx ?? 66), className: 'tele-sp-range' });
    offRange.addEventListener('input', () => {
      offLbl.textContent = `${offRange.value}px`;
      previewAndScheduleStyleSave(() => { subStyleCfg.verticalOffsetPx = Number(offRange.value); }, false);
    });
    offRange.addEventListener('change', flushStylePatchToStorageNow);

    const edgeSel = el('select', { className: 'halow-dl-select' }, [
      el('option', { value: 'shadow', text: 'Viền: Đổ bóng rạp (Drop Shadow)' }),
      el('option', { value: 'stroke', text: 'Viền: Đen sắc nét 2px (Cinema Stroke)' }),
      el('option', { value: 'glow', text: 'Viền: Hào quang dịu (Soft Glow)' }),
      el('option', { value: 'flat', text: 'Viền: Phẳng tối giản (Flat)' })
    ]);
    edgeSel.value = subStyleCfg.edgeMode || 'shadow';
    edgeSel.addEventListener('change', () => {
      previewAndScheduleStyleSave(() => { subStyleCfg.presetId = 'custom'; subStyleCfg.edgeMode = edgeSel.value; }, true);
    });

    const autoPauseChk = el('input', {
      type: 'checkbox',
      checked: Boolean(subStyleCfg.autoPauseSuggestEnabled)
    });
    const cooldownSel = el('select', {
      className: 'halow-dl-select',
      style: 'width:auto;padding:3px 8px;font-size:11px;'
    }, [
      el('option', { value: '25', text: '25s/lần' }),
      el('option', { value: '45', text: '45s/lần' }),
      el('option', { value: '90', text: '90s/lần' })
    ]);
    cooldownSel.value = String([25, 45, 90].includes(Number(subStyleCfg.autoPauseCooldownSec)) ? subStyleCfg.autoPauseCooldownSec : 45);
    autoPauseChk.addEventListener('change', () => {
      previewAndScheduleStyleSave(() => {
        subStyleCfg.autoPauseSuggestEnabled = Boolean(autoPauseChk.checked);
      }, true);
      if (!subStyleCfg.autoPauseSuggestEnabled) dismissAutoPauseSuggestionCard(false);
      lastControlSig = '';
      renderControlPill();
    });
    cooldownSel.addEventListener('change', () => {
      previewAndScheduleStyleSave(() => {
        subStyleCfg.autoPauseCooldownSec = Number(cooldownSel.value) || 45;
      }, true);
    });

    const autoPauseBox = el('div', { className: 'tele-sp-autopause-row' }, [
      el('label', { style: 'display:inline-flex;align-items:center;gap:6px;cursor:pointer;' }, [
        autoPauseChk,
        el('span', { text: '⏸ Tự dừng gợi ý từ/cụm (i+1)' })
      ]),
      cooldownSel
    ]);

    const pop = el('div', { className: 'tele-styler-popover' }, [
      el('div', { className: 'halow-digest-head' }, [
        el('div', { className: 'halow-digest-title', text: '🎨 Tùy Chỉnh Phụ Đề Điện Ảnh' }),
        el('button', {
          type: 'button',
          style: 'border:none;background:transparent;color:var(--panel-muted);cursor:pointer;font-size:15px;',
          text: '✕',
          onClick: () => {
            subState.stylerPopoverOpen = false;
            lastControlSig = '';
            renderControlPill();
            renderInPlayerStylerPopover();
          }
        })
      ]),
      presetRow,
      colorsGrid,
      quickSwatchesWrap,
      el('div', {}, [
        el('div', { style: 'display:flex;justify-content:space-between;font-size:11px;' }, [el('span', { text: 'Cỡ chữ (14–38px)' }), szLbl]),
        szRange
      ]),
      el('div', {}, [
        el('div', { style: 'display:flex;justify-content:space-between;font-size:11px;' }, [el('span', { text: 'Độ đậm nền hộp (0–95%)' }), bgLbl]),
        bgRange
      ]),
      el('div', {}, [
        el('div', { style: 'display:flex;justify-content:space-between;font-size:11px;' }, [el('span', { text: 'Vị trí cao thấp' }), offLbl]),
        offRange
      ]),
      edgeSel,
      autoPauseBox
    ]);
    safeReplaceChildren(stylerDrawerContainer, pop);
  }

  // =========================================================================
  // PHÂN HỆ 5: LEVEL-AWARE (i + 1) AUTO-PAUSE VOCAB/PHRASE SUGGESTION ENGINE
  // =========================================================================
  const MULTILANG_I_PLUS_1_LEXICON = {
    zh: [
      { term: '半途而废', py: 'bàn tú ér fèi', rank: 4, badge: 'HSK 5', tag: 'Thành ngữ', vi: 'bỏ cuộc giữa chừng' },
      { term: '坚持不懈', py: 'jiān chí bú xiè', rank: 4, badge: 'HSK 5', tag: 'Thành ngữ', vi: 'kiên trì không ngừng nghỉ' },
      { term: '熟能生巧', py: 'shú néng shēng qiǎo', rank: 4, badge: 'HSK 5', tag: 'Thành ngữ', vi: 'trăm hay không bằng tay quen' },
      { term: '入乡随俗', py: 'rù xiāng suí sú', rank: 4, badge: 'HSK 5', tag: 'Thành ngữ', vi: 'nhập gia tùy tục' },
      { term: '脚踏实地', py: 'jiǎo tà shí dì', rank: 4, badge: 'HSK 5', tag: 'Thành ngữ', vi: 'vững vàng thực tế, từng bước chắc chắn' },
      { term: '循序渐进', py: 'xún xù jiàn jìn', rank: 4, badge: 'HSK 6', tag: 'Thành ngữ', vi: 'tiến từng bước tuần tự vững chắc' },
      { term: '潜移默化', py: 'qián yí mò huà', rank: 4, badge: 'HSK 6', tag: 'Thành ngữ', vi: 'mưa dầm thấm lâu' },
      { term: '举一反三', py: 'jǔ yī fǎn sān', rank: 4, badge: 'HSK 5', tag: 'Thành ngữ', vi: 'học một hiểu mười' },
      { term: '迫不及待', py: 'pò bù jí dài', rank: 4, badge: 'HSK 5', tag: 'Thành ngữ', vi: 'nóng lòng không chờ nổi' },
      { term: '顺其自然', py: 'shùn qí zì rán', rank: 4, badge: 'HSK 5', tag: 'Thành ngữ', vi: 'thuận theo tự nhiên' },
      { term: '至关重要', py: 'zhì guān zhòng yào', rank: 4, badge: 'HSK 6', tag: 'Thành ngữ', vi: 'vô cùng quan trọng' },
      { term: '不可或缺', py: 'bù kě huò quē', rank: 4, badge: 'HSK 6', tag: 'Thành ngữ', vi: 'không thể thiếu được' },
      { term: '效率', py: 'xiào lǜ', rank: 4, badge: 'HSK 5', tag: 'Danh từ', vi: 'hiệu suất, năng suất' },
      { term: '毕竟', py: 'bì jìng', rank: 4, badge: 'HSK 5', tag: 'Phó từ', vi: 'suy cho cùng, dẫu sao thì' },
      { term: '享受', py: 'xiǎng shòu', rank: 4, badge: 'HSK 5', tag: 'Động từ', vi: 'tận hưởng, thưởng thức' },
      { term: '讲究', py: 'jiǎng jiu', rank: 4, badge: 'HSK 5', tag: 'Động/Tính từ', vi: 'cầu kỳ, chú trọng tinh tế' },
      { term: '传统', py: 'chuán tǒng', rank: 4, badge: 'HSK 5', tag: 'Danh/Tính từ', vi: 'truyền thống' },
      { term: '氛围', py: 'fēn wéi', rank: 4, badge: 'HSK 5', tag: 'Danh từ', vi: 'bầu không khí' },
      { term: '体会', py: 'tǐ huì', rank: 4, badge: 'HSK 5', tag: 'Động/Danh từ', vi: 'thấu hiểu, cảm nhận sâu' },
      { term: '节奏', py: 'jié zòu', rank: 4, badge: 'HSK 5', tag: 'Danh từ', vi: 'nhịp điệu, tiết tấu' },
      { term: '状态', py: 'zhuàng tài', rank: 4, badge: 'HSK 5', tag: 'Danh từ', vi: 'trạng thái' },
      { term: '价值', py: 'jià zhí', rank: 4, badge: 'HSK 5', tag: 'Danh từ', vi: 'giá trị' },
      { term: '趋势', py: 'qū shì', rank: 4, badge: 'HSK 5', tag: 'Danh từ', vi: 'xu hướng' },
      { term: '平衡', py: 'píng héng', rank: 4, badge: 'HSK 5', tag: 'Động/Tính từ', vi: 'cân bằng' },
      { term: '克服', py: 'kè fú', rank: 4, badge: 'HSK 5', tag: 'Động từ', vi: 'khắc phục, vượt qua' },
      { term: '逐渐', py: 'zhú jiàn', rank: 4, badge: 'HSK 5', tag: 'Phó từ', vi: 'dần dần, từng bước' },
      { term: '经验', py: 'jīng yàn', rank: 3, badge: 'HSK 4', tag: 'Danh từ', vi: 'kinh nghiệm thực tế' },
      { term: '经历', py: 'jīng lì', rank: 3, badge: 'HSK 4', tag: 'Động/Danh từ', vi: 'trải qua; trải nghiệm' },
      { term: '坚持', py: 'jiān chí', rank: 3, badge: 'HSK 4', tag: 'Động từ', vi: 'kiên trì, bền bỉ' },
      { term: '值得', py: 'zhí dé', rank: 3, badge: 'HSK 4', tag: 'Động từ', vi: 'xứng đáng, đáng giá' },
      { term: '不仅', py: 'bù jǐn', rank: 3, badge: 'HSK 4', tag: 'Liên từ', vi: 'không những, chẳng những' },
      { term: '尽管', py: 'jǐn guǎn', rank: 3, badge: 'HSK 4', tag: 'Liên từ', vi: 'mặc dù, cho dù' },
      { term: '既然', py: 'jì rán', rank: 3, badge: 'HSK 4', tag: 'Liên từ', vi: 'đã... thì...' },
      { term: '无论', py: 'wú lùn', rank: 3, badge: 'HSK 4', tag: 'Liên từ', vi: 'bất luận, dù cho' },
      { term: '顺便', py: 'shùn biàn', rank: 3, badge: 'HSK 4', tag: 'Phó từ', vi: 'nhân tiện, tiện thể' },
      { term: '耐心', py: 'nài xīn', rank: 3, badge: 'HSK 4', tag: 'Danh/Tính từ', vi: 'kiên nhẫn, nhẫn nại' },
      { term: '过程', py: 'guò chéng', rank: 3, badge: 'HSK 4', tag: 'Danh từ', vi: 'quá trình' },
      { term: '心情', py: 'xīn qíng', rank: 3, badge: 'HSK 4', tag: 'Danh từ', vi: 'tâm trạng' },
      { term: '感受', py: 'gǎn shòu', rank: 3, badge: 'HSK 4', tag: 'Động/Danh từ', vi: 'cảm nhận' },
      { term: '养成', py: 'yǎng chéng', rank: 3, badge: 'HSK 4', tag: 'Động từ', vi: 'hình thành, rèn thói quen' },
      { term: '适应', py: 'shì yìng', rank: 3, badge: 'HSK 4', tag: 'Động từ', vi: 'thích nghi, thích ứng' },
      { term: '积累', py: 'jī lěi', rank: 3, badge: 'HSK 4', tag: 'Động từ', vi: 'tích lũy' },
      { term: '压力', py: 'yā lì', rank: 3, badge: 'HSK 4', tag: 'Danh từ', vi: 'áp lực' },
      { term: '放松', py: 'fàng sōng', rank: 3, badge: 'HSK 4', tag: 'Động từ', vi: 'thư giãn, thả lỏng' },
      { term: '生活', py: 'shēng huó', rank: 3, badge: 'HSK 4', tag: 'Danh/Động từ', vi: 'cuộc sống; sinh hoạt' },
      { term: '自然', py: 'zì rán', rank: 3, badge: 'HSK 4', tag: 'Tính/Danh từ', vi: 'tự nhiên' },
      { term: '其实', py: 'qí shí', rank: 2, badge: 'HSK 3', tag: 'Phó từ', vi: 'thực ra, kỳ thực' },
      { term: '需要', py: 'xū yào', rank: 2, badge: 'HSK 3', tag: 'Động/Danh từ', vi: 'cần, đòi hỏi; nhu cầu' },
      { term: '习惯', py: 'xí guàn', rank: 2, badge: 'HSK 3', tag: 'Danh/Động từ', vi: 'thói quen; quen với' },
      { term: '方便', py: 'fāng biàn', rank: 2, badge: 'HSK 3', tag: 'Tính từ', vi: 'thuận tiện, tiện lợi' },
      { term: '影响', py: 'yǐng xiǎng', rank: 2, badge: 'HSK 3', tag: 'Danh/Động từ', vi: 'ảnh hưởng, tác động' },
      { term: '决定', py: 'jué dìng', rank: 2, badge: 'HSK 3', tag: 'Động/Danh từ', vi: 'quyết định' },
      { term: '选择', py: 'xuǎn zé', rank: 2, badge: 'HSK 3', tag: 'Động/Danh từ', vi: 'lựa chọn' },
      { term: '解决', py: 'jiě jué', rank: 2, badge: 'HSK 3', tag: 'Động từ', vi: 'giải quyết' },
      { term: '提高', py: 'tí gāo', rank: 2, badge: 'HSK 3', tag: 'Động từ', vi: 'nâng cao, cải thiện' },
      { term: '文化', py: 'wén huà', rank: 2, badge: 'HSK 3', tag: 'Danh từ', vi: 'văn hóa' },
      { term: '简单', py: 'jiǎn dān', rank: 2, badge: 'HSK 3', tag: 'Tính từ', vi: 'đơn giản' },
      { term: '特别', py: 'tè bié', rank: 2, badge: 'HSK 3', tag: 'Phó/Tính từ', vi: 'đặc biệt' },
      { term: '重要', py: 'zhòng yào', rank: 2, badge: 'HSK 3', tag: 'Tính từ', vi: 'quan trọng' },
      { term: '办法', py: 'bàn fǎ', rank: 2, badge: 'HSK 3', tag: 'Danh từ', vi: 'cách làm, biện pháp' },
      { term: '机会', py: 'jī huì', rank: 2, badge: 'HSK 3', tag: 'Danh từ', vi: 'cơ hội' },
      { term: '变化', py: 'biàn huà', rank: 2, badge: 'HSK 3', tag: 'Danh/Động từ', vi: 'sự thay đổi' },
      { term: '努力', py: 'nǔ lì', rank: 2, badge: 'HSK 3', tag: 'Tính/Động từ', vi: 'nỗ lực, chăm chỉ' },
      { term: '聊天', py: 'liáo tiān', rank: 2, badge: 'HSK 3', tag: 'Động từ ly hợp', vi: 'trò chuyện, tán gẫu' },
      { term: '泡茶', py: 'pào chá', rank: 2, badge: 'HSK 3', tag: 'Động từ', vi: 'pha trà' },
      { term: '觉得', py: 'jué de', rank: 1, badge: 'HSK 2', tag: 'Động từ', vi: 'cảm thấy, cho rằng' },
      { term: '时间', py: 'shí jiān', rank: 1, badge: 'HSK 2', tag: 'Danh từ', vi: 'thời gian' },
      { term: '喝茶', py: 'hē chá', rank: 1, badge: 'HSK 2', tag: 'Cụm động từ', vi: 'uống trà' },
      { term: '开始', py: 'kāi shǐ', rank: 1, badge: 'HSK 2', tag: 'Động từ', vi: 'bắt đầu' },
      { term: '准备', py: 'zhǔn bèi', rank: 1, badge: 'HSK 2', tag: 'Động từ', vi: 'chuẩn bị' },
      { term: '已经', py: 'yǐ jīng', rank: 1, badge: 'HSK 2', tag: 'Phó từ', vi: 'đã... rồi' },
      { term: '一起', py: 'yì qǐ', rank: 1, badge: 'HSK 2', tag: 'Phó từ', vi: 'cùng nhau' },
      { term: '希望', py: 'xī wàng', rank: 1, badge: 'HSK 2', tag: 'Động/Danh từ', vi: 'hy vọng' },
      { term: '虽然', py: 'suī rán', rank: 1, badge: 'HSK 2', tag: 'Liên từ', vi: 'tuy rằng, mặc dù' },
      { term: '但是', py: 'dàn shì', rank: 1, badge: 'HSK 2', tag: 'Liên từ', vi: 'nhưng mà' },
      { term: '因为', py: 'yīn wèi', rank: 1, badge: 'HSK 2', tag: 'Liên từ', vi: 'bởi vì' },
      { term: '所以', py: 'suǒ yǐ', rank: 1, badge: 'HSK 2', tag: 'Liên từ', vi: 'cho nên, vì vậy' },
      { term: '慢慢', py: 'màn màn', rank: 1, badge: 'HSK 2', tag: 'Phó từ', vi: 'từ từ, thong thả' },
      { term: '问题', py: 'wèn tí', rank: 1, badge: 'HSK 2', tag: 'Danh từ', vi: 'vấn đề, câu hỏi' },
      { term: '意思', py: 'yì si', rank: 1, badge: 'HSK 2', tag: 'Danh từ', vi: 'ý nghĩa, thú vị' }
    ],
    ko: [
      { term: '눈코 뜰 새 없다', py: 'nun-ko tteul sae eop-tta', rank: 4, badge: 'TOPIK 5', tag: 'Quán dụng ngữ', vi: 'bận không kịp mở mắt mở mũi' },
      { term: '일석이조', py: 'il-seog-i-jo', rank: 4, badge: 'TOPIK 5', tag: 'Thành ngữ Hán-Hàn', vi: 'một công đôi việc' },
      { term: '필수적', py: 'pil-su-jeok', rank: 4, badge: 'TOPIK 5', tag: 'Danh/Tính từ', vi: 'thiết yếu, bắt buộc' },
      { term: '기여하다', py: 'gi-yeo-ha-da', rank: 4, badge: 'TOPIK 5', tag: 'Động từ', vi: 'đóng góp, cống hiến' },
      { term: '효율적', py: 'hyo-yul-jeok', rank: 3, badge: 'TOPIK 4', tag: 'Danh/Tính từ', vi: 'có tính hiệu quả cao' },
      { term: '영향을 미치다', py: 'yeong-hyang-eul mi-chi-da', rank: 3, badge: 'TOPIK 4', tag: 'Cụm cố định', vi: 'gây ảnh hưởng tới' },
      { term: '불구하고', py: 'bul-gu-ha-go', rank: 3, badge: 'TOPIK 4', tag: 'Cấu trúc', vi: 'bất chấp, mặc dù' },
      { term: '극복하다', py: 'geuk-bok-ha-da', rank: 3, badge: 'TOPIK 4', tag: 'Động từ', vi: 'khắc phục, vượt qua' },
      { term: '개선하다', py: 'gae-seon-ha-da', rank: 3, badge: 'TOPIK 4', tag: 'Động từ', vi: 'cải thiện' },
      { term: '관점', py: 'gwan-jeom', rank: 3, badge: 'TOPIK 4', tag: 'Danh từ', vi: 'quan điểm, góc nhìn' },
      { term: '핵심', py: 'haek-sim', rank: 3, badge: 'TOPIK 4', tag: 'Danh từ', vi: 'cốt lõi, trọng tâm' },
      { term: '꾸준히', py: 'kku-jun-hi', rank: 2, badge: 'TOPIK 3', tag: 'Phó từ', vi: 'đều đặn, bền bỉ' },
      { term: '익숙해지다', py: 'ik-su-kae-ji-da', rank: 2, badge: 'TOPIK 3', tag: 'Động từ', vi: 'trở nên quen thuộc' },
      { term: '익숙해', py: 'ik-su-kae', rank: 2, badge: 'TOPIK 3', tag: 'Động từ', vi: 'quen thuộc với' },
      { term: '마음에 들다', py: 'ma-eu-me deul-da', rank: 2, badge: 'TOPIK 3', tag: 'Quán dụng ngữ', vi: 'ưng ý, vừa lòng' },
      { term: '해결하다', py: 'hae-gyeol-ha-da', rank: 2, badge: 'TOPIK 3', tag: 'Động từ', vi: 'giải quyết, tháo gỡ' },
      { term: '기대하다', py: 'gi-dae-ha-da', rank: 2, badge: 'TOPIK 3', tag: 'Động từ', vi: 'kỳ vọng, mong đợi' },
      { term: '경험', py: 'gyeong-heom', rank: 2, badge: 'TOPIK 3', tag: 'Danh từ', vi: 'kinh nghiệm, trải nghiệm' },
      { term: '집중하다', py: 'jip-jung-ha-da', rank: 2, badge: 'TOPIK 3', tag: 'Động từ', vi: 'tập trung' },
      { term: '적응하다', py: 'jeog-eung-ha-da', rank: 2, badge: 'TOPIK 3', tag: 'Động từ', vi: 'thích nghi' },
      { term: '습관', py: 'seup-gwan', rank: 1, badge: 'TOPIK 2', tag: 'Danh từ', vi: 'thói quen' },
      { term: '중요하다', py: 'jung-yo-ha-da', rank: 1, badge: 'TOPIK 2', tag: 'Tính từ', vi: 'quan trọng' },
      { term: '노력하다', py: 'no-ryeok-ha-da', rank: 1, badge: 'TOPIK 2', tag: 'Động từ', vi: 'nỗ lực, cố gắng' },
      { term: '준비하다', py: 'jun-bi-ha-da', rank: 1, badge: 'TOPIK 1', tag: 'Động từ', vi: 'chuẩn bị' },
      { term: '천천히', py: 'cheon-cheon-hi', rank: 1, badge: 'TOPIK 1', tag: 'Phó từ', vi: 'chầm chậm, thong thả' }
    ],
    de: [
      { term: 'zur Verfügung stehen', py: '/fɛɐ̯ˈfyːɡʊŋ/', rank: 3, badge: 'Goethe B2', tag: 'Cụm Nomen-Verb', vi: 'có sẵn để sử dụng / hỗ trợ' },
      { term: 'eine Entscheidung treffen', py: '/ɛntˈʃaɪ̯dʊŋ/', rank: 2, badge: 'Goethe B1', tag: 'Cụm Nomen-Verb', vi: 'đưa ra quyết định' },
      { term: 'in Anspruch nehmen', py: '/ˈanʃpʁʊx/', rank: 4, badge: 'Goethe C1', tag: 'Cụm Nomen-Verb', vi: 'sử dụng quyền lợi; tốn thời gian' },
      { term: 'Voraussetzung', py: '/foˈʁaʊ̯szɛtsʊŋ/', rank: 4, badge: 'Goethe C1', tag: 'Danh từ (die)', vi: 'điều kiện tiên quyết' },
      { term: 'unerlässlich', py: '/ʊnɛɐ̯ˈlɛslɪç/', rank: 4, badge: 'Goethe C1', tag: 'Tính từ', vi: 'thiết yếu, không thể thiếu' },
      { term: 'Herausforderung', py: '/hɛˈʁaʊ̯sfɔʁdəʁʊŋ/', rank: 3, badge: 'Goethe B2', tag: 'Danh từ (die)', vi: 'thử thách' },
      { term: 'Verantwortung', py: '/fɛɐ̯ˈʔantvɔʁtʊŋ/', rank: 3, badge: 'Goethe B2', tag: 'Danh từ (die)', vi: 'trách nhiệm' },
      { term: 'Gelegenheit', py: '/ɡəˈleːɡn̩haɪ̯t/', rank: 3, badge: 'Goethe B2', tag: 'Danh từ (die)', vi: 'cơ hội, dịp thuận lợi' },
      { term: 'Zusammenhang', py: '/tsuˈzamənhaŋ/', rank: 3, badge: 'Goethe B2', tag: 'Danh từ (der)', vi: 'mối liên hệ, ngữ cảnh' },
      { term: 'nachhaltig', py: '/ˈnaːxhaltɪç/', rank: 3, badge: 'Goethe B2', tag: 'Tính từ', vi: 'bền vững' },
      { term: 'berücksichtigen', py: '/bəˈʁʏkzɪçtɪɡn̩/', rank: 3, badge: 'Goethe B2', tag: 'Động từ', vi: 'cân nhắc, tính đến' },
      { term: 'Gewohnheit', py: '/ɡəˈvoːnhaɪ̯t/', rank: 2, badge: 'Goethe B1', tag: 'Danh từ (die)', vi: 'thói quen' },
      { term: 'Fortschritt', py: '/ˈfɔʁtʃʁɪt/', rank: 2, badge: 'Goethe B1', tag: 'Danh từ (der)', vi: 'sự tiến bộ' },
      { term: 'Entscheidung', py: '/ɛntˈʃaɪ̯dʊŋ/', rank: 2, badge: 'Goethe B1', tag: 'Danh từ (die)', vi: 'quyết định' },
      { term: 'Erfahrung', py: '/ɛɐ̯ˈfaːʁʊŋ/', rank: 2, badge: 'Goethe B1', tag: 'Danh từ (die)', vi: 'kinh nghiệm, trải nghiệm' },
      { term: 'verbessern', py: '/fɛɐ̯ˈbɛsɐn/', rank: 2, badge: 'Goethe B1', tag: 'Động từ', vi: 'cải thiện, nâng cao' },
      { term: 'erklären', py: '/ɛɐ̯ˈklɛːʁən/', rank: 1, badge: 'Goethe A2', tag: 'Động từ', vi: 'giải thích' },
      { term: 'versuchen', py: '/fɛɐ̯ˈzuːxn̩/', rank: 1, badge: 'Goethe A2', tag: 'Động từ', vi: 'cố gắng, thử' },
      { term: 'möglich', py: '/ˈmøːklɪç/', rank: 1, badge: 'Goethe A2', tag: 'Tính từ', vi: 'có thể, khả thi' }
    ],
    ja: [
      { term: '試行錯誤', py: 'しこうさくご (shikō sakugo)', rank: 4, badge: 'JLPT N1', tag: '四字熟語', vi: 'thử và sai để tìm giải pháp' },
      { term: '臨機応変', py: 'りんきおうへん (rinki ōhen)', rank: 4, badge: 'JLPT N1', tag: '四字熟語', vi: 'ứng biến linh hoạt' },
      { term: '一期一会', py: 'いちごいちえ (ichigo ichie)', rank: 4, badge: 'JLPT N2', tag: '四字熟語', vi: 'trân trọng từng cuộc gặp gỡ' },
      { term: '不可欠', py: 'ふかけつ (fukaketsu)', rank: 4, badge: 'JLPT N2', tag: 'Tính từ な', vi: 'không thể thiếu' },
      { term: '乗り越える', py: 'のりこえる (norikoeru)', rank: 4, badge: 'JLPT N2', tag: 'Động từ', vi: 'vượt qua khó khăn' },
      { term: '身につける', py: 'みにつける (mi ni tsukeru)', rank: 4, badge: 'JLPT N2', tag: 'Quán dụng ngữ', vi: 'trang bị, nắm vững kỹ năng' },
      { term: '効率', py: 'こうりつ (kōritsu)', rank: 4, badge: 'JLPT N2', tag: 'Danh từ', vi: 'hiệu suất' },
      { term: '工夫', py: 'くふう (kufū)', rank: 3, badge: 'JLPT N3', tag: 'Danh/Động từ', vi: 'khéo léo xoay xở, tìm cách hay' },
      { term: '影響', py: 'えいきょう (eikyō)', rank: 3, badge: 'JLPT N3', tag: 'Danh từ', vi: 'ảnh hưởng' },
      { term: '解決', py: 'かいけつ (kaiketsu)', rank: 3, badge: 'JLPT N3', tag: 'Danh/Động từ', vi: 'giải quyết' },
      { term: 'きっかけ', py: 'kikkake', rank: 3, badge: 'JLPT N3', tag: 'Danh từ', vi: 'cơ duyên, động lực khởi đầu' },
      { term: '目的', py: 'もくてき (mokuteki)', rank: 3, badge: 'JLPT N3', tag: 'Danh từ', vi: 'mục đích' },
      { term: '目標', py: 'もくひょう (mokuhyō)', rank: 3, badge: 'JLPT N3', tag: 'Danh từ', vi: 'mục tiêu' },
      { term: '意識', py: 'いしき (ishiki)', rank: 3, badge: 'JLPT N3', tag: 'Danh/Động từ', vi: 'ý thức, để tâm' },
      { term: '習慣', py: 'しゅうかん (shūkan)', rank: 2, badge: 'JLPT N4', tag: 'Danh từ', vi: 'thói quen' },
      { term: '経験', py: 'けいけん (keiken)', rank: 2, badge: 'JLPT N4', tag: 'Danh từ', vi: 'kinh nghiệm' },
      { term: 'おかげで', py: 'okage de', rank: 2, badge: 'JLPT N4', tag: 'Cấu trúc', vi: 'nhờ có...' },
      { term: '続ける', py: 'つづける (tsuzukeru)', rank: 2, badge: 'JLPT N4', tag: 'Động từ', vi: 'tiếp tục, duy trì' },
      { term: '準備', py: 'じゅんび (junbi)', rank: 2, badge: 'JLPT N4', tag: 'Danh từ', vi: 'sự chuẩn bị' },
      { term: '気持ち', py: 'きもち (kimochi)', rank: 2, badge: 'JLPT N4', tag: 'Danh từ', vi: 'cảm xúc, tâm trạng' },
      { term: '大切', py: 'たいせつ (taisetsu)', rank: 1, badge: 'JLPT N5', tag: 'Tính từ な', vi: 'quan trọng, trân quý' },
      { term: '時間', py: 'じかん (jikan)', rank: 1, badge: 'JLPT N5', tag: 'Danh từ', vi: 'thời gian' },
      { term: '毎日', py: 'まいにち (mainichi)', rank: 1, badge: 'JLPT N5', tag: 'Danh từ', vi: 'mỗi ngày' }
    ]
  };

  const MULTILANG_LEXICON_MAP = (() => {
    const out = {};
    for (const [lg, arr] of Object.entries(MULTILANG_I_PLUS_1_LEXICON)) {
      const sorted = [...arr].sort((a, b) => b.term.length - a.term.length);
      MULTILANG_I_PLUS_1_LEXICON[lg] = sorted;
      const mp = new Map();
      for (const item of sorted) {
        mp.set(item.term.toLowerCase(), item);
      }
      out[lg] = mp;
    }
    return out;
  })();

  const ZH_STOP_TOKENS = new Set([
    '的', '了', '着', '过', '吗', '呢', '吧', '啊', '哇', '哦', '呀', '嘛', '啦', '呗',
    '我', '你', '您', '他', '她', '它', '我们', '你们', '他们', '咱们', '自己',
    '这', '那', '这个', '那个', '这些', '那些', '这么', '那么', '什么', '怎么', '哪', '哪里', '谁',
    '是', '在', '有', '没有', '不', '没', '也', '都', '很', '太', '真', '最', '更', '就', '才', '还', '又', '再',
    '和', '跟', '与', '或', '把', '被', '给', '对', '从', '到', '向', '往', '里', '上', '下',
    '去', '来', '说', '听', '看', '吃', '喝', '做', '走', '好', '多', '少', '大', '小', '很多', '一点',
    '人', '个', '次', '天', '年', '月', '号', '点', '分', '岁', '块', '一', '二', '两', '三', '四', '五', '六', '七', '八', '九', '十', '百', '千', '万'
  ]);
  const KO_STOP_TOKENS = new Set([
    '은', '는', '이', '가', '을', '를', '에', '에서', '도', '만', '와', '과', '하고', '랑', '의', '로', '으로',
    '나', '저', '너', '우리', '그', '이거', '그거', '저거', '여기', '거기', '저기', '뭐', '왜', '언제', '어디',
    '있다', '없다', '있어요', '없어요', '하다', '해요', '합니다', '되다', '이다', '아니다', '같다',
    '너무', '아주', '정말', '진짜', '많이', '조금', '잘', '더', '또', '안', '못', '네', '예', '아니요'
  ]);
  const JA_STOP_TOKENS = new Set([
    'は', 'が', 'を', 'に', 'で', 'と', 'も', 'の', 'へ', 'や', 'か', 'ね', 'よ', 'な', 'わ', 'さ', 'から', 'まで', 'より', 'だけ', 'ほど',
    'て', 'た', 'だ', 'です', 'ます', 'ました', 'ません', 'ない', 'なかった', 'する', 'した', 'して', 'いる', 'いた', 'ある', 'なる',
    'これ', 'それ', 'あれ', 'この', 'その', 'あの', 'ここ', 'そこ', 'あそこ', '私', '僕', '俺', 'あなた', '彼', '彼女', '何', 'どう', 'とても', 'すごく'
  ]);
  const DE_STOP_TOKENS = new Set([
    'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einer', 'einem', 'einen', 'eines',
    'und', 'oder', 'aber', 'denn', 'sondern', 'nicht', 'kein', 'keine', 'keinen', 'keinem',
    'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'mich', 'dich', 'sich', 'uns', 'euch', 'mir', 'dir', 'ihm', 'ihnen',
    'mein', 'dein', 'sein', 'unser', 'euer', 'ist', 'sind', 'war', 'waren', 'bin', 'bist', 'hat', 'haben', 'hatte', 'wird', 'werden', 'kann', 'muss', 'soll', 'will',
    'mit', 'auf', 'für', 'von', 'zu', 'zur', 'zum', 'im', 'am', 'um', 'an', 'in', 'aus', 'bei', 'nach', 'über', 'unter', 'vor', 'durch',
    'auch', 'noch', 'schon', 'sehr', 'nur', 'so', 'wie', 'was', 'wer', 'wo', 'wann', 'warum', 'wenn', 'weil', 'dass', 'hier', 'dort', 'heute', 'jetzt', 'immer'
  ]);

  function classifyMultilingualWordLevel(rawWord, langBase, isSentenceStart = false) {
    const lg = normalizeSupportedStudyLangMedia(langBase);
    if (lg === 'en') return classifySingleWordCefr(rawWord, isSentenceStart);
    const trimmed = String(rawWord || '').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();
    if (!trimmed) return null;
    const lexMap = MULTILANG_LEXICON_MAP[lg];
    const directHit = lexMap?.get(trimmed.toLowerCase());
    if (directHit) {
      return {
        cefr: directHit.badge,
        tag: directHit.tag || 'Từ vựng',
        rank: directHit.rank || 2,
        meaning: directHit.vi || '',
        nuance: directHit.py || ''
      };
    }

    if (lg === 'zh') {
      if (!/^[一-鿿]+$/.test(trimmed)) return null;
      if (trimmed.length < 2 || ZH_STOP_TOKENS.has(trimmed)) return null;
      if (trimmed.length === 4) {
        return { cefr: 'HSK 5', tag: 'Thành ngữ / Cụm 4 chữ', rank: 4 };
      }
      if (trimmed.length >= 3) {
        return { cefr: 'HSK 4', tag: 'Từ ghép HSK', rank: 3 };
      }
      return { cefr: 'HSK 3', tag: 'Từ vựng HSK', rank: 2 };
    }

    if (lg === 'ko') {
      if (!/[가-힯]/.test(trimmed)) return null;
      if (trimmed.length < 2 || KO_STOP_TOKENS.has(trimmed)) return null;
      const stripped = trimmed.replace(/(은|는|이|가|을|를|에서|에게|한테|부터|까지|처럼|보다|으로|로|도|만|의|와|과)$/, '');
      if (!stripped || stripped.length < 2 || KO_STOP_TOKENS.has(stripped)) return null;
      const stemHit = lexMap?.get(stripped.toLowerCase()) || lexMap?.get(`${stripped}하다`.toLowerCase());
      if (stemHit) {
        return {
          cefr: stemHit.badge,
          tag: stemHit.tag || 'Từ vựng',
          rank: stemHit.rank || 2,
          meaning: stemHit.vi || '',
          nuance: stemHit.py || ''
        };
      }
      if (/(적|성|화|율|권)$/.test(stripped) || stripped.length >= 4) {
        return { cefr: 'TOPIK 4', tag: 'Từ vựng TOPIK', rank: 3 };
      }
      if (stripped.length >= 3) {
        return { cefr: 'TOPIK 3', tag: 'Từ vựng TOPIK', rank: 2 };
      }
      return { cefr: 'TOPIK 2', tag: 'Từ sơ cấp', rank: 1 };
    }

    if (lg === 'ja') {
      if (!/[぀-ヿ一-鿿]/.test(trimmed)) return null;
      if (trimmed.length < 2 || JA_STOP_TOKENS.has(trimmed)) return null;
      if (/^[぀-ゟ]{1,2}$/.test(trimmed)) return null;
      const kanjiCount = (trimmed.match(/[一-鿿]/g) || []).length;
      if (kanjiCount >= 4) return { cefr: 'JLPT N2', tag: '四字熟語 / Từ ghép', rank: 4 };
      if (kanjiCount >= 3) return { cefr: 'JLPT N2', tag: 'Từ ghép Hán-Nhật', rank: 4 };
      if (kanjiCount === 2) return { cefr: 'JLPT N3', tag: 'Từ vựng JLPT', rank: 3 };
      if (kanjiCount === 1 || /^[゠-ヿ]{4,}$/.test(trimmed)) {
        return { cefr: 'JLPT N4', tag: 'Từ vựng JLPT', rank: 2 };
      }
      return null;
    }

    if (lg === 'de') {
      if (trimmed.length < 5) return null;
      const lower = trimmed.toLowerCase();
      if (DE_STOP_TOKENS.has(lower)) return null;
      if (/(ung|keit|heit|schaft|tion|ität|ismus|verzeichnis|voraussetzung|entscheidung)$/i.test(lower) && trimmed.length >= 12) {
        return { cefr: 'Goethe C1', tag: 'Danh từ ghép', rank: 4 };
      }
      if (trimmed.length >= 10 || /(ung|keit|heit|schaft|bar|lich|isch)$/i.test(lower)) {
        return { cefr: 'Goethe B2', tag: 'Từ trọng tâm', rank: 3 };
      }
      if (trimmed.length >= 6) {
        return { cefr: 'Goethe B1', tag: 'Từ vựng Goethe', rank: 2 };
      }
      return { cefr: 'Goethe A2', tag: 'Từ sơ cấp', rank: 1 };
    }

    return null;
  }

  function rebuildSavedVocabLookupSet(rawList) {
    const next = new Set();
    if (Array.isArray(rawList)) {
      for (let i = 0; i < rawList.length; i++) {
        const it = rawList[i];
        const w = String(it?.word || '').trim().toLowerCase();
        if (!w) continue;
        const lg = String(it?.lang || 'en').toLowerCase();
        next.add(`${lg}::${w}`);
        next.add(w);
      }
    }
    savedVocabTermSet = next;
  }

  function isTermKnownOrSaved(term, langCode) {
    const clean = String(term || '').trim().toLowerCase();
    if (!clean) return true;
    const lg = String(langCode || 'en').toLowerCase();
    if (savedVocabTermSet.has(`${lg}::${clean}`) || (lg === 'en' && savedVocabTermSet.has(clean))) {
      return true;
    }
    const bucket = knownSubtitleTermsStore?.[lg];
    if (bucket && typeof bucket === 'object' && Object.prototype.hasOwnProperty.call(bucket, clean)) {
      return true;
    }
    if (lg === 'en') {
      const stem = normalizeEnglishStem(clean);
      if (savedVocabTermSet.has(`en::${stem}`) || (bucket && Object.prototype.hasOwnProperty.call(bucket, stem))) {
        return true;
      }
    }
    return false;
  }

  function getLearnerRankForAutoPause(langId = '') {
    const activeFilter = getEffectiveVideoFilterKey(langId);
    const filterRank = globalThis.TeleCore?.Schema?.filterKeyToMinRank
      ? globalThis.TeleCore.Schema.filterKeyToMinRank(activeFilter)
      : 0;
    if (filterRank >= 1) return filterRank;
    const tier = String(learningProfile?.levelTier || '').toUpperCase();
    if (tier === 'C1') return 4;
    if (tier === 'B2') return 3;
    if (tier === 'B1') return 2;
    return 1;
  }

  function scanCueForIPlusOneCandidate(cueText, cueIdx, cueStart, cueEnd) {
    if (!subStyleCfg.autoPauseSuggestEnabled) return null; // 0ms immediate exit when OFF
    const text = String(cueText || '').trim();
    if (!text || text.length < 3) return null;

    const lang = resolveCurrentVideoOrStudyLang(text);
    const learnerRank = getLearnerRankForAutoPause(lang);
    const minTargetRank = Math.max(1, learnerRank);
    const maxTargetRank = Math.min(4, Math.max(2, learnerRank + 1));

    if (lang !== 'en' && MULTILANG_I_PLUS_1_LEXICON[lang]) {
      for (const entry of MULTILANG_I_PLUS_1_LEXICON[lang]) {
        if (entry.rank >= minTargetRank && entry.rank <= maxTargetRank && text.includes(entry.term)) {
          if (!isTermKnownOrSaved(entry.term, lang)) {
            return {
              lang,
              word: entry.term,
              phonetic: entry.py || '',
              cefrLevel: entry.badge,
              grammarTag: entry.tag,
              meaning: entry.vi,
              context: text,
              cueIdx,
              cueStart,
              cueEnd
            };
          }
        }
      }
      const segTokens = splitMultilingualTokens(text, lang);
      for (let i = 0; i < segTokens.length; i++) {
        if (!segTokens[i].isWord) continue;
        const info = classifyMultilingualWordLevel(segTokens[i].text, lang, i === 0);
        if (!info || info.rank < minTargetRank || info.rank > maxTargetRank) continue;
        const cleanWord = segTokens[i].text.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
        if (!cleanWord || isTermKnownOrSaved(cleanWord, lang)) continue;
        return {
          lang,
          word: cleanWord,
          phonetic: info.nuance || '',
          cefrLevel: info.cefr,
          grammarTag: info.tag,
          meaning: info.meaning || '',
          context: text,
          cueIdx,
          cueStart,
          cueEnd
        };
      }
      return null;
    }

    // 1. Prioritize natural English multi-word idioms, phrasal verbs & collocations at learner's i / i+1 level
    for (let i = 0; i < PHRASE_PATTERNS.length; i++) {
      const pat = PHRASE_PATTERNS[i];
      const patRank = CEFR_RANK[pat.cefrLevel] || 2;
      if (patRank < minTargetRank || patRank > maxTargetRank + 1) continue;
      pat.regex.lastIndex = 0;
      const m = pat.regex.exec(text);
      if (m && !isTermKnownOrSaved(pat.phrase, 'en')) {
        return {
          lang: 'en',
          word: pat.phrase,
          phonetic: '',
          cefrLevel: pat.cefrLevel,
          grammarTag: pat.grammarTag,
          meaning: pat.meaning,
          nuanceNote: pat.nuance || '',
          context: text,
          cueIdx,
          cueStart,
          cueEnd
        };
      }
    }

    // 2. Scan single i+1 content words in O(K) tokens without blocking playback
    const tokens = text.split(/\s+/);
    for (let i = 0; i < tokens.length; i++) {
      const info = classifySingleWordCefr(tokens[i], i === 0);
      if (!info) continue;
      if (info.rank < minTargetRank || info.rank > maxTargetRank) continue;
      const cleanWord = tokens[i].replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
      if (!cleanWord || isTermKnownOrSaved(cleanWord, 'en')) continue;
      return {
        lang: 'en',
        word: cleanWord.toLowerCase(),
        phonetic: '',
        cefrLevel: info.cefr,
        grammarTag: info.tag,
        meaning: '',
        context: text,
        cueIdx,
        cueStart,
        cueEnd
      };
    }
    return null;
  }

  function dismissAutoPauseSuggestionCard(resumePlayback = false) {
    activeAutoPauseSuggestion = null;
    pendingAutoPauseSuggestion = null;
    if (autoPauseCardContainer) autoPauseCardContainer.replaceChildren();
    if (resumePlayback) {
      const v = getVideoElement();
      if (v && v.paused) v.play().catch(() => {});
    }
  }

  function renderAutoPauseSuggestionCard(cand) {
    ensureMediaShadowRoot();
    if (!autoPauseCardContainer || !cand) return;
    activeAutoPauseSuggestion = cand;

    const meaningEl = el('div', {
      className: 'tele-ap-meaning',
      text: cand.meaning ? `→ ${cand.meaning}` : '⏳ Đang tra nghĩa tiếng Việt sát ngữ cảnh...'
    });
    const phoneticEl = el('span', {
      className: 'tele-ap-phonetic',
      text: cand.phonetic || ''
    });

    if (!cand.meaning) {
      safeSendMessage({
        type: 'TRANSLATE_TEXT',
        text: cand.word,
        sourceLang: cand.lang || 'auto',
        targetLang: 'vi',
        context: cand.context || ''
      }).then((res) => {
        if (activeAutoPauseSuggestion !== cand) return;
        const tr = res?.translation || res?.translatedText || '';
        if (tr) {
          cand.meaning = tr;
          meaningEl.textContent = `→ ${tr}`;
        } else {
          meaningEl.textContent = '→ Cụm từ trọng tâm nên lưu ôn SM-2';
        }
        if (res?.phonetic && !cand.phonetic) {
          cand.phonetic = res.phonetic;
          phoneticEl.textContent = res.phonetic;
        }
      }).catch(() => {});
    }

    const card = el('div', { className: 'tele-autopause-card', role: 'dialog', 'aria-label': 'Gợi ý từ vựng vừa sức i+1' }, [
      el('div', { className: 'tele-ap-top' }, [
        el('span', { className: 'tele-ap-kicker', text: '💡 Từ / Cụm vừa sức (i + 1) trong câu vừa nghe' }),
        el('div', { className: 'tele-ap-badges' }, [
          el('span', { className: 'tele-ap-badge', text: cand.cefrLevel || 'B1' }),
          el('span', { className: 'tele-ap-badge', text: cand.grammarTag || 'Từ vựng' })
        ])
      ]),
      el('div', { className: 'tele-ap-word-row' }, [
        el('strong', { className: 'tele-ap-word', text: cand.word }),
        phoneticEl,
        el('button', {
          type: 'button',
          className: 'tele-ap-audio-btn',
          text: '🔊 Nghe',
          onClick: (ev) => {
            ev.stopPropagation();
            const ttsCode = cand.lang === 'zh' ? 'zh-CN' : cand.lang === 'ko' ? 'ko-KR' : cand.lang === 'de' ? 'de-DE' : cand.lang === 'ja' ? 'ja-JP' : 'en-US';
            globalThis.TeleCore?.VoiceStudio?.speak?.(cand.word, { lang: ttsCode });
          }
        })
      ]),
      meaningEl,
      el('div', { className: 'tele-ap-context', text: `“${cand.context}”` }),
      el('div', { className: 'tele-ap-actions' }, [
        el('button', {
          type: 'button',
          className: 'tele-ap-btn primary',
          text: '⭐ Lưu & Xem tiếp',
          onClick: (ev) => {
            ev.stopPropagation();
            const snap = getVideoSnapshot();
            const title = subState.videoTitle || document.title;
            const normLang = cand.lang || resolveCurrentVideoOrStudyLang();
            savedVocabTermSet.add(`${normLang}::${String(cand.word).toLowerCase()}`);
            window.dispatchEvent(new CustomEvent('halow:batch-save-vocab', {
              detail: {
                items: [{
                  lang: normLang,
                  word: cand.word,
                  translation: cand.meaning || cand.word,
                  phonetic: cand.phonetic || '',
                  grammarTag: cand.grammarTag || 'Từ vựng',
                  cefrLevel: cand.cefrLevel || 'B1',
                  nuanceNote: cand.nuanceNote || '',
                  context: cand.context || cand.word,
                  videoTimestamp: Math.floor(cand.cueStart || 0),
                  videoUrl: buildTimestampedVideoUrl(Math.floor(cand.cueStart || 0)),
                  videoThumbnail: snap.videoThumbnail,
                  videoTitle: title,
                  videoDuration: snap.videoDuration
                }]
              }
            }));
            dismissAutoPauseSuggestionCard(true);
          }
        }),
        el('button', {
          type: 'button',
          className: 'tele-ap-btn known',
          text: '✓ Đã biết (Không hỏi lại)',
          onClick: (ev) => {
            ev.stopPropagation();
            const normLang = cand.lang || resolveCurrentVideoOrStudyLang();
            const termKey = String(cand.word || '').trim().toLowerCase();
            if (termKey) {
              knownSubtitleTermsStore[normLang] = { ...(knownSubtitleTermsStore[normLang] || {}), [termKey]: Date.now() };
              knownSubtitleTermsStore.updatedAt = Date.now();
              safeStorageSet({ knownSubtitleTerms: knownSubtitleTermsStore });
            }
            dismissAutoPauseSuggestionCard(true);
          }
        }),
        el('button', {
          type: 'button',
          className: 'tele-ap-btn',
          text: '▶ Xem tiếp',
          onClick: (ev) => {
            ev.stopPropagation();
            dismissAutoPauseSuggestionCard(true);
          }
        }),
        el('button', {
          type: 'button',
          className: 'tele-ap-btn mute',
          text: '🔕 Tắt tự dừng',
          onClick: (ev) => {
            ev.stopPropagation();
            previewAndScheduleStyleSave(() => {
              subStyleCfg.autoPauseSuggestEnabled = false;
            }, true);
            lastControlSig = '';
            renderControlPill();
            if (!subStyleCfg.autoPauseSuggestEnabled && activeAutoPauseSuggestion) {
        dismissAutoPauseSuggestionCard(false);
      }
      // Guard against destroying open native <input type="color"> / range slider during active local drag!
      if (subState.stylerPopoverOpen && (Date.now() - lastLocalStylerEditMs >= 800)) {
        renderInPlayerStylerPopover();
      }
            dismissAutoPauseSuggestionCard(true);
          }
        })
      ])
    ]);

    safeReplaceChildren(autoPauseCardContainer, card);
  }

  function maybePrepareAutoPauseForActiveCue(cueIdx, subText) {
    if (!subStyleCfg.autoPauseSuggestEnabled) return; // 0ms fast exit
    if (!isUserLoggedIn || cfg.dictationEnabled || cfg.blindListeningMode || activeAutoPauseSuggestion) return;
    const cue = cueIdx >= 0 ? subState.cues[cueIdx] : null;
    if (!cue || !(cue.end > cue.start + 0.6)) return;
    const cooldownMs = Math.max(15, Number(subStyleCfg.autoPauseCooldownSec) || 45) * 1000;
    if (lastAutoPauseWallMs > 0 && Date.now() - lastAutoPauseWallMs < cooldownMs) return;

    const vidKey = getCurrentYouTubeVideoId() || location.pathname;
    const cueKey = `${vidKey}::${cueIdx}::${Math.round(cue.start * 10)}`;
    if (autoPausedCueKeys.has(cueKey)) return;

    const cand = scanCueForIPlusOneCandidate(subText, cueIdx, cue.start, cue.end);
    if (!cand) {
      pendingAutoPauseSuggestion = null;
      return;
    }
    cand.cueKey = cueKey;
    pendingAutoPauseSuggestion = cand;
    // Prefetch meaning asynchronously while video plays smoothly so card opens with 0ms wait at cue end!
    if (!cand.meaning) {
      safeSendMessage({
        type: 'TRANSLATE_TEXT',
        text: cand.word,
        sourceLang: cand.lang || 'auto',
        targetLang: 'vi',
        context: cand.context || ''
      }).then((res) => {
        if (res?.translation || res?.translatedText) {
          cand.meaning = res.translation || res.translatedText;
        }
        if (res?.phonetic && !cand.phonetic) {
          cand.phonetic = res.phonetic;
        }
      }).catch(() => {});
    }
  }

  function getShadowSelectedTextAndRect() {
    let sel = null;
    if (mediaShadowRoot && typeof mediaShadowRoot.getSelection === 'function') {
      sel = mediaShadowRoot.getSelection();
    }
    if (!sel || !sel.toString().trim()) {
      sel = window.getSelection();
    }
    if (!sel) return null;
    const raw = sel.toString().replace(/\s+/g, ' ').trim();
    if (raw.length < 2) return null;
    let rect = null;
    try {
      if (sel.rangeCount > 0) {
        const r = sel.getRangeAt(0).getBoundingClientRect();
        if (r && (r.width > 0 || r.height > 0)) rect = r;
      }
    } catch {}
    if (!rect && persistentSubBox) {
      rect = persistentSubBox.getBoundingClientRect();
    }
    return { text: raw, rect };
  }

  function bindSubtitleDragSelectionEvents(subBoxNode) {
    stopInteractiveEventLeak(subBoxNode);
    subBoxNode.addEventListener('pointerdown', (e) => {
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'BUTTON') return;
      subState.pointerDownOnSub = true;
      subState.isDraggingSelection = false;
      subState.dragStartPos = { x: e.clientX, y: e.clientY };
      clearTimeout(subState.hoverOpenTimer);
    });
    subBoxNode.addEventListener('pointermove', (e) => {
      if (!subState.pointerDownOnSub) return;
      const dx = Math.abs(e.clientX - subState.dragStartPos.x);
      const dy = Math.abs(e.clientY - subState.dragStartPos.y);
      if (dx > 4 || dy > 4) {
        subState.isDraggingSelection = true;
        clearTimeout(subState.hoverOpenTimer);
      }
    });
    subBoxNode.addEventListener('pointerup', (e) => {
      if (!subState.pointerDownOnSub) return;
      const wasDragging = subState.isDraggingSelection;
      subState.pointerDownOnSub = false;
      subState.isDraggingSelection = false;
      if (!wasDragging) return;
      setTimeout(() => {
        const selInfo = getShadowSelectedTextAndRect();
        if (selInfo && selInfo.text.length >= 2) {
          subState.suppressClickUntil = Date.now() + 300;
          subState.isClickTooltipOpen = true;
          if (cfg.pauseOnSubLookup) {
            const v = getVideoElement();
            if (v && !v.paused && !isPlayerShowingAd()) {
              subState.wasPlayingBeforePause = true;
              v.pause();
            }
          }
          const snap = getVideoSnapshot();
          const anchorX = selInfo.rect ? selInfo.rect.left + selInfo.rect.width / 2 : e.clientX;
          const anchorY = selInfo.rect ? selInfo.rect.top : e.clientY - 20;
          window.dispatchEvent(
            new CustomEvent('halow:open-selection-pill', {
              detail: {
                text: selInfo.text,
                context: subState.currentSubLine || selInfo.text,
                sourceLang: getDetectedOriginalVideoLang(subState.currentSubLine) || 'auto',
                x: anchorX,
                y: anchorY,
                ...snap
              }
            })
          );
        }
      }, 15);
    });
  }

  function pauseVideoOnHoverIfEnabled() {
    if (!cfg.hoverAutoPause) return;
    clearTimeout(subState.hoverResumeTimer);
    const v = getVideoElement();
    if (v && !v.paused && !isPlayerShowingAd()) {
      subState.wasPlayingBeforePause = true;
      v.pause();
    }
  }

  function scheduleResumeVideoIfLeftBoth() {
    clearTimeout(subState.hoverResumeTimer);
    subState.hoverResumeTimer = setTimeout(() => {
      if (subState.isHoveringSub || subState.isHoveringTooltip || subState.isClickTooltipOpen) return;
      if (!subState.wasPlayingBeforePause) return;
      subState.wasPlayingBeforePause = false;
      const v = getVideoElement();
      if (v && v.paused && !isPlayerShowingAd()) {
        v.play().catch(() => {});
      }
    }, 280);
  }

  window.addEventListener('halow:tooltip-hover-enter', () => {
    subState.isHoveringTooltip = true;
    clearTimeout(subState.hoverResumeTimer);
  });
  window.addEventListener('halow:tooltip-hover-leave', () => {
    subState.isHoveringTooltip = false;
    scheduleResumeVideoIfLeftBoth();
  });
  window.addEventListener('halow:tooltip-opened', (e) => {
    if (e?.detail?.pinned) {
      subState.isClickTooltipOpen = true;
    }
  });
  window.addEventListener('halow:tooltip-closed', () => {
    subState.isHoveringTooltip = false;
    subState.isClickTooltipOpen = false;
    scheduleResumeVideoIfLeftBoth();
  });

  function emitTooltipOpen({ text, grammarTag = '', cefrLevel = '', preMeaning = '', preNuance = '', rect, pinnedByClick = false }) {
    const snap = getVideoSnapshot();
    const detectedSrc = getDetectedOriginalVideoLang(subState.currentSubLine || text) || 'auto';
    window.dispatchEvent(
      new CustomEvent('halow:open-tooltip', {
        detail: {
          text,
          context: subState.currentSubLine || text,
          sourceLang: detectedSrc,
          x: rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
          y: rect ? rect.top : window.innerHeight - 140,
          preferAbove: true,
          initialMode: 'dict',
          pinnedByClick,
          grammarTag,
          cefrLevel,
          preMeaning,
          preNuance,
          ...snap
        }
      })
    );
  }

  function bindInteractiveTokenEvents(node, payload) {
    node.addEventListener('mouseenter', () => {
      if (subState.pointerDownOnSub || subState.isDraggingSelection) return;
      subState.isHoveringSub = true;
      pauseVideoOnHoverIfEnabled();
      const snap = getVideoSnapshot();
      window.dispatchEvent(
        new CustomEvent('halow:hover-candidate', {
          detail: {
            word: payload.text,
            context: subState.currentSubLine || payload.text,
            lang: getDetectedOriginalVideoLang(subState.currentSubLine || payload.text) || 'en',
            sourceLang: getDetectedOriginalVideoLang(subState.currentSubLine || payload.text) || 'auto',
            grammarTag: payload.grammarTag || 'Từ vựng',
            cefrLevel: payload.cefrLevel || 'B1',
            preMeaning: payload.meaning || '',
            preNuance: payload.nuance || '',
            ...snap
          }
        })
      );
      if (!cfg.hoverAutoPause || subState.isClickTooltipOpen) return;
      clearTimeout(subState.hoverOpenTimer);
      subState.hoverOpenTimer = setTimeout(() => {
        if (!node.isConnected || subState.pointerDownOnSub || subState.isDraggingSelection) return;
        emitTooltipOpen({
          text: payload.text,
          grammarTag: payload.grammarTag,
          cefrLevel: payload.cefrLevel,
          preMeaning: payload.meaning,
          preNuance: payload.nuance,
          rect: node.getBoundingClientRect(),
          pinnedByClick: false
        });
      }, 210);
    });

    node.addEventListener('mouseleave', () => {
      clearTimeout(subState.hoverOpenTimer);
      subState.isHoveringSub = false;
      scheduleResumeVideoIfLeftBoth();
    });

    node.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      clearTimeout(subState.hoverOpenTimer);
      if (Date.now() < subState.suppressClickUntil) return;
      const selInfo = getShadowSelectedTextAndRect();
      if (selInfo && selInfo.text.includes(' ') && selInfo.text.length > payload.text.length + 2) {
        return;
      }
      if (cfg.blindListeningMode && subState.blindRevealedForText !== subState.currentSubLine) {
        subState.blindRevealedForText = subState.currentSubLine;
        subState.lastEnRenderSig = '';
        renderSubtitleStage();
        return;
      }
      if (cfg.pauseOnSubLookup) {
        const v = getVideoElement();
        if (v && !v.paused && !isPlayerShowingAd()) {
          subState.wasPlayingBeforePause = true;
          v.pause();
        }
      }
      subState.isClickTooltipOpen = true;
      emitTooltipOpen({
        text: payload.text,
        grammarTag: payload.grammarTag,
        cefrLevel: payload.cefrLevel,
        preMeaning: payload.meaning,
        preNuance: payload.nuance,
        rect: node.getBoundingClientRect(),
        pinnedByClick: true
      });
    });
  }

  // Pre-fetch & Batch Translation (ahead by 22 cues, from detected original video language -> nativeLanguage)
  async function prefetchTranslationsAroundCue(centerIdx) {
    if (!cfg.directSubTranslate || centerIdx < 0 || subState.cues.length === 0) return;
    if (isOriginalSameAsNativeTarget(subState.cues[centerIdx]?.text || '')) {
      updateViSlotOnly();
      return;
    }
    const tl = getEffectiveNativeTargetLang();
    const sl = getDetectedOriginalVideoLang(subState.cues[centerIdx]?.text || '') || 'auto';
    const vid = subState.lastVideoId || getCurrentYouTubeVideoId() || 'web';
    const windowEnd = Math.min(subState.cues.length, centerIdx + 22);

    const batchItems = [];
    for (let i = centerIdx; i < windowEnd; i++) {
      const cueText = subState.cues[i]?.text;
      if (!cueText) continue;
      const txtKey = makeCueTextKey(tl, cueText, sl);
      if (!getCachedCueTranslation(i, cueText, tl, sl) && !subState.prefetchingKeys.has(txtKey)) {
        subState.prefetchingKeys.add(txtKey);
        batchItems.push({ index: i, text: cueText, txtKey, normLower: normalizeCueKeyText(cueText) });
      }
    }
    if (batchItems.length === 0) return;

    try {
      const resp = await safeSendMessage({
        type: 'PREFETCH_VIDEO_SUB_BATCH',
        videoId: vid,
        sourceLang: sl,
        targetLang: tl,
        cues: batchItems.map((b) => ({ index: b.index, text: b.text }))
      });

      if (resp?.ok && (resp.byText || resp.translations || resp.skippedSameLang)) {
        for (const item of batchItems) {
          const trans = String(resp.byText?.[item.normLower] || resp.translations?.[item.index] || '').trim();
          if (trans) {
            storeCachedCueTranslation(item.index, item.text, trans, tl, sl);
          }
        }
        updateViSlotOnly();
        return;
      }

      const fb = await safeSendMessage({
        type: 'TRANSLATE_BATCH',
        texts: batchItems.map((b) => b.text),
        sourceLang: sl,
        targetLang: tl
      });
      if (fb?.ok && Array.isArray(fb.translations) && fb.translations.length === batchItems.length) {
        batchItems.forEach((item, offset) => {
          const trans = String(fb.translations[offset] || '').trim();
          if (trans) storeCachedCueTranslation(item.index, item.text, trans, tl, sl);
        });
        updateViSlotOnly();
      }
    } finally {
      batchItems.forEach((item) => subState.prefetchingKeys.delete(item.txtKey));
    }
  }

  async function translateSingleLiveLine(line) {
    if (!line || isOriginalSameAsNativeTarget(line)) {
      updateViSlotOnly();
      return;
    }
    const tl = getEffectiveNativeTargetLang();
    const sl = getDetectedOriginalVideoLang(line) || 'auto';
    const txtKey = makeCueTextKey(tl, line, sl);
    if (getCachedCueTranslation(-1, line, tl, sl) || subState.prefetchingKeys.has(txtKey)) return;
    subState.prefetchingKeys.add(txtKey);
    try {
      const resp = await safeSendMessage({
        type: 'TRANSLATE_BATCH',
        texts: [line],
        sourceLang: sl,
        targetLang: tl
      });
      const trans = String(resp?.translations?.[0] || '').trim();
      if (trans) {
        storeCachedCueTranslation(-1, line, trans, tl, sl);
        updateViSlotOnly();
      }
    } finally {
      subState.prefetchingKeys.delete(txtKey);
    }
  }

  function updateViSlotOnly() {
    if (!persistentViSlot || !subState.currentSubLine) return;
    const sameLang = isOriginalSameAsNativeTarget(subState.currentSubLine);
    const tl = getEffectiveNativeTargetLang();
    const sl = getDetectedOriginalVideoLang(subState.currentSubLine) || 'auto';
    const rawVi = (cfg.directSubTranslate && !sameLang)
      ? getCachedCueTranslation(subState.activeIndex, subState.currentSubLine, tl, sl)
      : '';
    // Hide bottom line if video is already in nativeLanguage or translation equals original text
    const vi = (rawVi && normalizeCueKeyText(rawVi) !== normalizeCueKeyText(subState.currentSubLine)) ? rawVi : '';
    const sig = `${Boolean(cfg.directSubTranslate)}|${sameLang}|${vi}`;
    if (subState.lastViRenderSig === sig) return;
    subState.lastViRenderSig = sig;
    if (vi) {
      persistentViSlot.textContent = vi;
      persistentViSlot.style.display = '';
    } else {
      persistentViSlot.textContent = '';
      persistentViSlot.style.display = 'none';
    }
  }

  function shortTagLabel(grammarTag) {
    if (grammarTag === 'Phrasal Verb') return 'PV';
    if (grammarTag === 'Idiom') return 'IDIOM';
    if (grammarTag === 'Collocation') return 'COLLOC';
    if (grammarTag === 'Clause') return 'CLAUSE';
    if (grammarTag === 'Verb Phrase') return 'VP';
    return grammarTag;
  }

  const segmenterCache = new Map();
  function splitMultilingualTokens(rawSegText, langBase) {
    if ((langBase === 'ja' || langBase === 'zh' || langBase === 'th') && typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      try {
        if (!segmenterCache.has(langBase)) {
          segmenterCache.set(langBase, new Intl.Segmenter(langBase, { granularity: 'word' }));
        }
        const seg = segmenterCache.get(langBase);
        return Array.from(seg.segment(rawSegText), (part) => ({
          text: part.segment,
          isWord: Boolean(part.isWordLike)
        }));
      } catch {}
    }
    return rawSegText.split(/(\s+)/).filter((x) => x.length > 0).map((tok) => ({
      text: tok,
      isWord: Boolean(tok.trim())
    }));
  }

  function segmentMultilingualSubtitle(subText, origLangBase, enableChunking, cefrFilter) {
    if (origLangBase === 'en') {
      return segmentSubtitleIntoChunks(subText, enableChunking, cefrFilter);
    }
    if (!enableChunking || !MULTILANG_I_PLUS_1_LEXICON[origLangBase]) {
      return [{ type: 'plain', text: subText }];
    }
    const minRank = globalThis.TeleCore?.Schema?.filterKeyToMinRank
      ? globalThis.TeleCore.Schema.filterKeyToMinRank(cefrFilter)
      : (CEFR_RANK[cefrFilter] ?? 1);
    const lex = MULTILANG_I_PLUS_1_LEXICON[origLangBase];
    const occupied = new Uint8Array(subText.length);
    const matches = [];
    for (const entry of lex) {
      if (!entry.term) continue;
      if (minRank > 0 && (entry.rank || 2) < minRank) continue;
      let fromIdx = 0;
      while (fromIdx < subText.length) {
        const hit = subText.indexOf(entry.term, fromIdx);
        if (hit === -1) break;
        const end = hit + entry.term.length;
        let overlap = false;
        for (let k = hit; k < end; k++) {
          if (occupied[k]) { overlap = true; break; }
        }
        if (!overlap) {
          for (let k = hit; k < end; k++) occupied[k] = 1;
          matches.push({
            start: hit,
            end,
            text: entry.term,
            rank: entry.rank || 2,
            grammarTag: entry.tag || 'Từ trọng tâm',
            cefrLevel: entry.badge || 'HSK 3',
            meaning: entry.vi || '',
            nuance: entry.py || ''
          });
        }
        fromIdx = end;
      }
    }
    matches.sort((a, b) => (b.rank || 2) - (a.rank || 2) || b.text.length - a.text.length);
    const capped = matches.slice(0, 3).sort((a, b) => a.start - b.start);
    const out = [];
    let cur = 0;
    for (const m of capped) {
      if (m.start > cur) out.push({ type: 'plain', text: subText.slice(cur, m.start) });
      out.push({ type: 'chunk', ...m });
      cur = m.end;
    }
    if (cur < subText.length) out.push({ type: 'plain', text: subText.slice(cur) });
    return out;
  }

  function defaultBaseWordBadgeForLang(langBase) {
    if (langBase === 'zh') return 'HSK 1';
    if (langBase === 'ko') return 'TOPIK 1';
    if (langBase === 'ja') return 'JLPT N5';
    if (langBase === 'de') return 'Goethe A1';
    return 'A2';
  }

  function populateEnglishTokensInto(enContainer, subText) {
    enContainer.replaceChildren();
    const rawDetected = getDetectedOriginalVideoLang(subText);
    const origLangBase = (rawDetected && ['en', 'zh', 'ko', 'de', 'ja'].includes(rawDetected))
      ? rawDetected
      : resolveHudStudyLanguage();
    const effectiveFilter = getEffectiveVideoFilterKey(origLangBase);
    const segments = segmentMultilingualSubtitle(subText, origLangBase, cfg.phraseChunkingEnabled, effectiveFilter);
    const MAX_HIGHLIGHTS_PER_LINE = 3;
    let highlightCount = segments.filter((s) => s.type === 'chunk').length;
    let seenFirstWord = false;

    segments.forEach((seg) => {
      if (seg.type === 'chunk') {
        seenFirstWord = true;
        const pillBadgeText = origLangBase === 'en' ? shortTagLabel(seg.grammarTag) : seg.cefrLevel;
        const pill = el('span', { className: 'halow-chunk-pill' }, [
          el('span', { text: seg.text }),
          el('span', { className: 'halow-chunk-tag', text: pillBadgeText })
        ]);
        bindInteractiveTokenEvents(pill, {
          text: seg.text,
          grammarTag: seg.grammarTag,
          cefrLevel: seg.cefrLevel,
          meaning: seg.meaning,
          nuance: seg.nuance
        });
        enContainer.appendChild(pill);
        return;
      }
      const tokenItems = splitMultilingualTokens(seg.text, origLangBase);
      tokenItems.forEach(({ text: tok, isWord }) => {
        if (!isWord || !tok.trim()) {
          enContainer.appendChild(document.createTextNode(tok));
          return;
        }
        const isFirstWord = !seenFirstWord;
        seenFirstWord = true;
        const cleanWord = tok.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '') || tok;
        const wordCefr = (cfg.phraseChunkingEnabled && highlightCount < MAX_HIGHLIGHTS_PER_LINE)
          ? classifyMultilingualWordLevel(cleanWord, origLangBase, isFirstWord)
          : null;
        if (wordCefr && passesCefrFilter(wordCefr.cefr, effectiveFilter, origLangBase, wordCefr.rank) && highlightCount < MAX_HIGHLIGHTS_PER_LINE) {
          highlightCount += 1;
          const wPill = el('span', { className: 'halow-chunk-pill' }, [
            el('span', { text: tok }),
            el('span', { className: 'halow-chunk-tag', text: wordCefr.cefr })
          ]);
          bindInteractiveTokenEvents(wPill, {
            text: cleanWord,
            grammarTag: wordCefr.tag,
            cefrLevel: wordCefr.cefr,
            meaning: wordCefr.meaning || '',
            nuance: wordCefr.nuance || ''
          });
          enContainer.appendChild(wPill);
        } else {
          const fallbackCefr = wordCefr?.cefr || defaultBaseWordBadgeForLang(origLangBase);
          const wSpan = el('span', { className: 'halow-sub-word', text: tok });
          bindInteractiveTokenEvents(wSpan, {
            text: cleanWord,
            grammarTag: wordCefr?.tag || 'Từ vựng',
            cefrLevel: fallbackCefr,
            meaning: wordCefr?.meaning || '',
            nuance: wordCefr?.nuance || ''
          });
          enContainer.appendChild(wSpan);
        }
      });
    });
  }

  // O(log N) binary search cue lookup with backward overlap recovery
  function findCueIndexAtTime(t) {
    if (SubtitleStyler.binarySearchCueIndex) {
      return SubtitleStyler.binarySearchCueIndex(subState.cues, t, 0.06, 0.18);
    }
    const cues = subState.cues;
    if (!Array.isArray(cues) || cues.length === 0 || !Number.isFinite(t)) return -1;
    let lo = 0;
    let hi = cues.length - 1;
    let candidate = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      if (cues[mid].start - 0.06 <= t) {
        candidate = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    if (candidate !== -1) {
      if (t <= cues[candidate].end + 0.18) return candidate;
      const minIdx = Math.max(0, candidate - 4);
      for (let idx = candidate - 1; idx >= minIdx; idx--) {
        if (cues[idx].start - 0.06 <= t && t <= cues[idx].end + 0.18) return idx;
      }
    }
    return -1;
  }

  function findNextUpcomingCueGapSec(timeSec) {
    const cues = subState.cues;
    if (!Array.isArray(cues) || cues.length === 0 || !Number.isFinite(timeSec)) return Infinity;
    const hintIdx = subState.lastActiveCueIdx + 1;
    if (hintIdx >= 0 && hintIdx < cues.length && cues[hintIdx].start >= timeSec) {
      return cues[hintIdx].start - timeSec;
    }
    let lo = 0;
    let hi = cues.length - 1;
    let nextIdx = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      if (cues[mid].start >= timeSec) {
        nextIdx = mid;
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    }
    return nextIdx !== -1 ? (cues[nextIdx].start - timeSec) : Infinity;
  }

  function replayCurrentCue(customSpeed = null) {
    const v = getVideoElement();
    if (!v) return;
    if (customSpeed) v.playbackRate = customSpeed;
    const targetIdx = subState.activeIndex >= 0 ? subState.activeIndex : subState.lastActiveCueIdx;
    if (targetIdx >= 0 && subState.cues[targetIdx]) {
      v.currentTime = Math.max(0, subState.cues[targetIdx].start + 0.01);
    } else {
      v.currentTime = Math.max(0, v.currentTime - 2.8);
    }
    v.play().catch(() => {});
  }

  function clearPersistentSubtitleDom() {
    if (liveSubContainer) liveSubContainer.replaceChildren();
    persistentSubBox = null;
    persistentEnSlot = null;
    persistentViSlot = null;
    subState.lastEnRenderSig = '';
    subState.lastViRenderSig = '';
  }

  function renderSubtitleStage() {
    const root = ensureMediaShadowRoot();
    if (!root || !liveSubContainer) return;
    renderControlPill();

    if (!isUserLoggedIn || !cfg.clickableSubtitles || isPlayerShowingAd()) {
      clearPersistentSubtitleDom();
      syncNativeSubtitleVisibility(false);
      return;
    }
    if (subState.pointerDownOnSub || subState.isDraggingSelection) return;

    const video = getVideoElement();
    const now = video ? video.currentTime : 0;
    const timeDelta = Math.abs(now - (subState.lastRenderVideoTime || 0));
    const isUserSeekJump = Boolean(video?.seeking) || timeDelta > 1.25;
    subState.lastRenderVideoTime = now;

    const isFullCueTrack =
      (subState.cuesSource === 'full_track' || subState.cuesSource === 'html5_track') &&
      subState.cues.length > 0;
    const cueIdx = subState.cues.length > 0 ? findCueIndexAtTime(now) : -1;

    if (cueIdx !== -1 && cueIdx !== subState.activeIndex) {
      subState.activeIndex = cueIdx;
      subState.lastActiveCueIdx = cueIdx;
      if (isFullCueTrack) prefetchTranslationsAroundCue(cueIdx);
    } else if (cueIdx === -1) {
      subState.activeIndex = -1;
    }

    const isBeforeFirstSpeechCue = isFullCueTrack && subState.cues.length > 0 && now < (subState.cues[0].start - 0.06);

    let subText = '';
    if (!isBeforeFirstSpeechCue && isFullCueTrack && cueIdx !== -1) {
      const cueObj = subState.cues[cueIdx];
      const cleanedCue = stripNonSpeechSubtitleTags(cueObj.text);
      if (cleanedCue && !isLikelyTitleSeoSpamLine(cleanedCue, cueObj.end - cueObj.start)) {
        subText = cleanedCue;
      }
    }
    if (!subText && !isBeforeFirstSpeechCue && !isFullCueTrack) {
      const liveDomText = readNativeDomCaptionText();
      if (liveDomText && !isPureSoundEffectText(liveDomText) && !isLikelyTitleSeoSpamLine(liveDomText, 12)) {
        subText = liveDomText;
        captureLiveSubtitleFallback(liveDomText);
      } else if (cueIdx !== -1) {
        const fbCue = subState.cues[cueIdx];
        if (fbCue && (now - fbCue.start) <= 10) {
          subText = stripNonSpeechSubtitleTags(fbCue.text);
        }
      }
    }

    const nowWallMs = performance.now();
    if (subText) {
      subState.lastActiveCueWallMs = nowWallMs;
      if (cueIdx !== -1) subState.lastActiveCueIdx = cueIdx;
    } else if (!isBeforeFirstSpeechCue && subState.lastValidSubLine) {
      if (subState.isClickTooltipOpen || subState.isHoveringSub) {
        subText = subState.lastValidSubLine;
      } else if (!isUserSeekJump) {
        const elapsedSinceActiveMs = nowWallMs - (subState.lastActiveCueWallMs || 0);
        const upcomingGapSec = isFullCueTrack ? findNextUpcomingCueGapSec(now) : Infinity;
        if (
          elapsedSinceActiveMs <= ANTI_FLICKER_GRACE_MS ||
          (upcomingGapSec >= 0 && upcomingGapSec <= NEXT_CUE_BRIDGE_MAX_SEC)
        ) {
          subText = subState.lastValidSubLine;
        } else {
          // Grace period expired during silence/music -> wipe stale subtitle immediately!
          subState.currentSubLine = '';
          subState.lastValidSubLine = '';
        }
      } else {
        subState.currentSubLine = '';
        subState.lastValidSubLine = '';
      }
    } else if (isBeforeFirstSpeechCue) {
      subState.currentSubLine = '';
      subState.lastValidSubLine = '';
    }

    if (!subText || isPureSoundEffectText(subText)) {
      subState.currentSubLine = '';
      if (!subState.isClickTooltipOpen && !subState.isHoveringSub) {
        subState.lastValidSubLine = '';
      }
      if (persistentSubBox && persistentSubBox.isConnected) {
        persistentSubBox.classList.add('is-idle');
      }
      if (subState.cuesSource === 'none') {
        syncNativeSubtitleVisibility(false);
      } else {
        syncNativeSubtitleVisibility(isFullCueTrack || subState.cuesSource === 'live_dom');
      }
      return;
    }

    syncNativeSubtitleVisibility(true);
    const prevSubLine = subState.currentSubLine;
    subState.currentSubLine = subText;
    subState.lastValidSubLine = subText;
    if (subStyleCfg.autoPauseSuggestEnabled && subText !== prevSubLine && cueIdx >= 0) {
      maybePrepareAutoPauseForActiveCue(cueIdx, subText);
    }

    const activeTl = getEffectiveNativeTargetLang();
    const activeSl = getDetectedOriginalVideoLang(subText) || 'auto';
    if (cfg.directSubTranslate && !isOriginalSameAsNativeTarget(subText) && !getCachedCueTranslation(cueIdx, subText, activeTl, activeSl)) {
      if (isFullCueTrack && cueIdx >= 0) prefetchTranslationsAroundCue(cueIdx);
      else translateSingleLiveLine(subText);
    }

    const isBlindMasked = Boolean(cfg.blindListeningMode && !cfg.dictationEnabled && subState.blindRevealedForText !== subText);
    const activeHudLg = resolveHudStudyLanguage();
    const effSubFilter = getEffectiveVideoFilterKey(activeHudLg);
    const enSig = `${activeHudLg}|${cfg.phraseChunkingEnabled}|${effSubFilter}|${cfg.dictationEnabled}|${isBlindMasked}|${subText}`;

    if (!persistentSubBox || !persistentSubBox.isConnected) {
      persistentEnSlot = el('div', { className: 'halow-sub-en-line' });
      persistentViSlot = el('div', { className: 'halow-sub-vi-line', style: 'display:none;' });
      persistentSubBox = el('div', { className: 'halow-sub-box' }, [persistentEnSlot, persistentViSlot]);
      bindSubtitleDragSelectionEvents(persistentSubBox);
      liveSubContainer.replaceChildren(persistentSubBox);
      subState.lastEnRenderSig = '';
      subState.lastViRenderSig = '';
    } else {
      persistentSubBox.classList.remove('is-idle');
    }

    if (subState.lastEnRenderSig !== enSig) {
      subState.lastEnRenderSig = enSig;
      subState.lastViRenderSig = '';
      persistentSubBox.classList.toggle('blind-masked', isBlindMasked);
      populateEnglishTokensInto(persistentEnSlot, subText);
      persistentSubBox.querySelector('.tele-blind-reveal-bar')?.remove();
      if (isBlindMasked) {
        const revealBar = el('div', { className: 'tele-blind-reveal-bar' }, [
          el('span', { text: '🙈 Blind Listening: Hãy nghe trước!' }),
          el('button', {
            type: 'button',
            className: 'tele-mini-pill-btn',
            text: '👁 Hiện câu [B]',
            onClick: (ev) => {
              ev.stopPropagation();
              subState.blindRevealedForText = subText;
              subState.lastEnRenderSig = '';
              renderSubtitleStage();
            }
          }),
          el('button', {
            type: 'button',
            className: 'tele-mini-pill-btn',
            text: '↺ Nghe lại [R]',
            onClick: (ev) => {
              ev.stopPropagation();
              replayCurrentCue();
            }
          })
        ]);
        persistentSubBox.appendChild(revealBar);
      }
    }
    updateViSlotOnly();
  }

  // Zero-Lag requestAnimationFrame Sync Loop while video is actively playing
  function runZeroLagFrameTick() {
    syncRafId = null;
    if (!cfg.extensionEnabled || document.hidden || !isWatchPageNow()) return;
    const video = getVideoElement();
    if (!video || video.paused || video.ended) return;

    checkAdTransition();
    if (!isPlayerShowingAd()) {
      const now = video.currentTime;
      const isFullCueTrack = subState.cuesSource === 'full_track' || subState.cuesSource === 'html5_track';
      const cueIdx = subState.cues.length > 0 ? findCueIndexAtTime(now) : -1;
      const inGraceHold =
        cueIdx === -1 &&
        persistentSubBox &&
        !persistentSubBox.classList.contains('is-idle');
      if (
        cueIdx !== subState.activeIndex ||
        !isFullCueTrack ||
        inGraceHold ||
        subState.activeChunkRange ||
        subState.reflexLadderActive ||
        cfg.loopCurrentSentence ||
        subState.loopMode !== 'off' ||
        (subStyleCfg.autoPauseSuggestEnabled && pendingAutoPauseSuggestion !== null)
      ) {
        onVideoTimeUpdate(video);
      }
    }
    syncRafId = requestAnimationFrame(runZeroLagFrameTick);
  }

  function startZeroLagSyncLoop() {
    if (syncRafId !== null) return;
    syncRafId = requestAnimationFrame(runZeroLagFrameTick);
  }

  function stopZeroLagSyncLoop() {
    if (syncRafId !== null) {
      cancelAnimationFrame(syncRafId);
      syncRafId = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopZeroLagSyncLoop();
    } else {
      const v = getVideoElement();
      if (v && !v.paused && cfg.extensionEnabled) startZeroLagSyncLoop();
    }
  });

  function pad2(n) { return String(n).padStart(2, '0'); }
  function pad3(n) { return String(n).padStart(3, '0'); }
  function formatSubTime(sec, sep = ',') {
    const totalMs = Math.max(0, Math.round(sec * 1000));
    const h = Math.floor(totalMs / 3600000);
    const m = Math.floor((totalMs % 3600000) / 60000);
    const s = Math.floor((totalMs % 60000) / 1000);
    const ms = totalMs % 1000;
    return `${pad2(h)}:${pad2(m)}:${pad2(s)}${sep}${pad3(ms)}`;
  }
  function formatShortMMSS(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
  }

  window.__teleGetMediaSubMeta = () => {
    if (!isWatchPageNow()) return { ok: false, isVideoPage: false };
    const title = subState.videoTitle || document.querySelector('h1.ytd-watch-metadata')?.textContent?.trim() || document.title;
    return {
      ok: true,
      isVideoPage: true,
      platform: isNetflix ? 'netflix' : isYouTube ? 'youtube' : 'web_video',
      videoId: getCurrentYouTubeVideoId(),
      videoTitle: title,
      cueCount: subState.cues.length,
      tracks: subState.tracks
    };
  };

  function hideHoverQuickBadge() {}

  async function openAiVideoDigestPanel() {
    if (!isUserLoggedIn) {
      safeSendMessage({ type: 'OPEN_AUTH_LOGIN_PAGE' });
      return;
    }
    ensureMediaShadowRoot();
    if (!digestDrawerContainer) return;
    subState.digestPanelOpen = true;
    subState.labDrawerOpen = false;
    subState.stylerPopoverOpen = false;
    subState.levelPopoverOpen = false;
    subState.dlMenuOpen = false;
    lastControlSig = '';
    renderControlPill();
    labDrawerContainer?.replaceChildren();
    stylerDrawerContainer?.replaceChildren();
    levelDrawerContainer?.replaceChildren();

    const closeDrawer = () => {
      subState.digestPanelOpen = false;
      digestDrawerContainer?.replaceChildren();
    };

    const bodyArea = el('div', { className: 'halow-digest-scroll' }, [
      el('div', { style: 'color:var(--panel-muted);font-size:12.5px;padding:12px 0;', text: '⏳ AI đang tóm tắt & chọn đúng 5–7 cụm từ đắt giá nhất...' })
    ]);

    const curHudLang = resolveHudStudyLanguage();
    const curScale = globalThis.TeleCore?.Schema?.getLevelScaleForLang?.(curHudLang) || { nameVi: 'Tiếng Anh', scaleName: 'CEFR' };
    const curChipLbl = globalThis.TeleCore?.Schema?.formatHudLevelChipLabel?.(getEffectiveVideoFilterKey(curHudLang), curHudLang) || 'A2+';
    const drawer = el('div', { className: 'halow-digest-drawer' }, [
      el('div', { className: 'halow-digest-head' }, [
        el('div', { className: 'halow-digest-title', text: `✨ Chọn 5–7 Từ ${curScale.nameVi} (${curChipLbl})` }),
        el('button', { type: 'button', style: 'border:none;background:transparent;color:var(--panel-muted);cursor:pointer;font-size:15px;', text: '✕', onClick: closeDrawer })
      ]),
      bodyArea
    ]);

    safeReplaceChildren(digestDrawerContainer, drawer);

    let cues = subState.cues;
    let transcript = cues.map((c) => c.text).join(' ');
    let title = subState.videoTitle || document.querySelector('h1.ytd-watch-metadata')?.textContent?.trim() || document.title;

    if (isYouTube && (subState.cuesSource !== 'full_track' || cues.length === 0)) {
      const vid = getCurrentYouTubeVideoId();
      const ytResp = await safeSendMessage({
        type: 'EXTRACT_FULL_VIDEO_CAPTIONS',
        videoId: vid,
        url: location.href,
        preferredLang: resolveHudStudyLanguage()
      });
      if (ytResp?.ok && Array.isArray(ytResp.cues) && ytResp.cues.length > 0) {
        cues = ytResp.cues;
        subState.cues = cues;
        subState.cuesSource = 'full_track';
        syncLiveCaptionObserver();
        transcript = ytResp.fullTranscript || cues.map((c) => c.text).join(' ');
        title = ytResp.videoTitle || title;
      }
    }

    if (!transcript) {
      safeReplaceChildren(
        bodyArea,
        el('div', { style: 'color:#fbbf24;font-size:12.5px;', text: '⚠️ Video này hiện không có bản phụ đề (CC) để trích xuất.' })
      );
      return;
    }

    const detectedDigestLang = resolveCurrentVideoOrStudyLang(transcript.slice(0, 600));
    const effectiveDigestFilter = getEffectiveVideoFilterKey(detectedDigestLang);
    const resp = await safeSendMessage({
      type: 'AI_CURATE_SESSION_VOCAB',
      title,
      transcript,
      cues,
      videoLang: detectedDigestLang,
      cefrFilter: effectiveDigestFilter
    });
    if (!subState.digestPanelOpen || !digestDrawerContainer) return;
    if (!resp?.ok) {
      safeReplaceChildren(
        bodyArea,
        el('div', { style: 'color:#f87171;font-size:12.5px;', text: `⚠️ ${resp?.error || 'Không thể phân tích lúc này.'}` })
      );
      return;
    }

    const bulletsEl = el('ul', { className: 'halow-digest-bullets' });
    (resp.summaryBullets || []).forEach((b) => bulletsEl.appendChild(el('li', { text: b })));

    const phraseChecks = [];
    const phrasesWrap = el('div', { style: 'display:flex;flex-direction:column;gap:6px;' });
    const snap = getVideoSnapshot();

    (resp.keyPhrases || []).slice(0, 7).forEach((p) => {
      const chk = el('input', { type: 'checkbox', checked: true });
      phraseChecks.push({ chk, item: p });

      const tsBtn = el('button', {
        type: 'button',
        className: 'halow-ts-link',
        text: `▶ ${formatShortMMSS(p.timestamp || 0)}`,
        onClick: (ev) => {
          ev.preventDefault();
          const v = getVideoElement();
          if (v) {
            v.currentTime = p.timestamp || 0;
            v.play().catch(() => {});
          }
        }
      });

      phrasesWrap.appendChild(
        el('label', { className: 'halow-digest-phrase-card' }, [
          chk,
          el('div', { style: 'flex:1;min-width:0;' }, [
            el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:6px;' }, [
              el('strong', { style: 'color:var(--tele-accent);font-size:12.8px;', text: p.word }),
              tsBtn
            ]),
            el('div', { style: 'font-weight:600;margin-top:2px;', text: `→ ${p.translation}` }),
            el('div', {
              style: 'font-size:11px;color:var(--panel-muted);margin-top:2px;',
              text: `${p.phonetic ? `${p.phonetic} • ` : ''}${p.grammarTag} • ${globalThis.TeleCore?.Schema?.formatWordLevelTagDisplay ? globalThis.TeleCore.Schema.formatWordLevelTagDisplay(p.cefrLevel, detectedDigestLang) : p.cefrLevel}`
            })
          ])
        ])
      );
    });

    const batchSaveBtn = el('button', {
      type: 'button',
      className: 'halow-batch-btn',
      text: `🚀 Lưu ${phraseChecks.length} mục vào Kho SM-2 (${curScale.nameVi})`,
      onClick: () => {
        const selected = phraseChecks
          .filter((x) => x.chk.checked)
          .map(({ item }) => ({
            lang: detectedDigestLang,
            word: item.word,
            translation: item.translation,
            phonetic: item.phonetic || '',
            grammarTag: item.grammarTag || 'Từ trọng tâm',
            cefrLevel: globalThis.TeleCore?.Schema?.normalizeSavedLevelForLang
              ? globalThis.TeleCore.Schema.normalizeSavedLevelForLang(item.cefrLevel, detectedDigestLang)
              : (item.cefrLevel || 'B1'),
            nuanceNote: item.nuanceNote || '',
            context: item.context || item.word,
            videoTimestamp: item.timestamp || 0,
            videoUrl: buildTimestampedVideoUrl(item.timestamp || 0),
            videoThumbnail: snap.videoThumbnail,
            videoTitle: title,
            videoDuration: snap.videoDuration
          }));
        if (selected.length === 0) return;
        window.dispatchEvent(new CustomEvent('halow:batch-save-vocab', { detail: { items: selected } }));
        batchSaveBtn.textContent = `✓ Đã nạp ${selected.length} cụm vào Active Recall!`;
      }
    });

    safeReplaceChildren(
      bodyArea,
      resp.notice ? el('div', { style: 'font-size:11px;color:#fbbf24;background:rgba(245,158,11,0.1);padding:6px 8px;border-radius:8px;', text: resp.notice }) : null,
      (resp.summaryBullets || []).length > 0 ? el('div', { style: 'font-size:11.5px;font-weight:800;color:var(--tele-accent);text-transform:uppercase;', text: '📌 Tóm tắt nhanh Video' }) : null,
      bulletsEl,
      (resp.keyPhrases || []).length > 0 ? el('div', { style: 'font-size:11.5px;font-weight:800;color:var(--tele-accent);text-transform:uppercase;margin-top:4px;', text: '💎 5–7 Cụm Đắt Giá Nhất Hôm Nay' }) : null,
      phrasesWrap,
      (resp.keyPhrases || []).length > 0 ? batchSaveBtn : null
    );
  }

  function renderControlPill() {
    if (!controlPillContainer) return;
    const activeHudLang = resolveHudStudyLanguage();
    const effectiveFilter = getEffectiveVideoFilterKey(activeHudLang);
    const sig = `${isUserLoggedIn}|${activeHudLang}|${effectiveFilter}|${subState.pillCollapsed}|${cfg.phraseChunkingEnabled}|${subState.stylerPopoverOpen}|${subState.levelPopoverOpen}|${Boolean(subStyleCfg.autoPauseSuggestEnabled)}|${cfg.blindListeningMode}|${cfg.dictationEnabled}|${subState.cuesSource}|${subState.cues.length}|${deskCfg?.mascotOutfit}|${deskCfg?.mascotOverride}`;
    if (lastControlSig === sig) return;
    lastControlSig = sig;

    const orbBtn = el('button', {
      type: 'button',
      className: 'halow-brand-orb',
      title: subState.pillCollapsed ? 'Mở thanh Tele Language' : 'Thu gọn thanh điều khiển',
      onClick: () => {
        subState.pillCollapsed = !subState.pillCollapsed;
        lastControlSig = '';
        renderControlPill();
      }
    });

    if (globalThis.TeleCore?.Mascot?.createMascotSvg) {
      const chosenVariant = (deskCfg?.mascotOverride && deskCfg.mascotOverride !== 'auto')
        ? deskCfg.mascotOverride
        : 'puff';
      orbBtn.appendChild(
        globalThis.TeleCore.Mascot.createMascotSvg({
          variant: chosenVariant,
          outfit: isUserLoggedIn ? (deskCfg?.mascotOutfit || 'none') : 'none',
          size: 24,
          interactive: false
        })
      );
    } else {
      orbBtn.textContent = isUserLoggedIn ? '☁️' : '🔒';
    }

    if (subState.pillCollapsed) {
      safeReplaceChildren(controlPillContainer, el('div', { className: 'halow-ctrl-pill' }, [orbBtn]));
      return;
    }

    if (!isUserLoggedIn) {
      const unlockBtn = el('button', {
        type: 'button',
        className: 'halow-ctrl-btn active',
        title: 'Đăng nhập hoặc đăng ký tài khoản Tele Language để mở khóa toàn bộ tính năng',
        text: '🔒 Đăng nhập để mở khóa toàn bộ tính năng',
        onClick: () => {
          safeSendMessage({ type: 'OPEN_AUTH_LOGIN_PAGE' });
        }
      });
      safeReplaceChildren(controlPillContainer, el('div', { className: 'halow-ctrl-pill' }, [orbBtn, unlockBtn]));
      return;
    }

    const manualLookupBtn = el('button', {
      type: 'button',
      className: 'halow-ctrl-btn',
      title: 'Tra từ vựng thủ công (Nhập từ bất kỳ)',
      text: '🔍 Tra từ',
      onClick: (ev) => {
        const r = ev.currentTarget.getBoundingClientRect();
        window.dispatchEvent(
          new CustomEvent('halow:open-manual-lookup', {
            detail: { x: r.left, y: r.bottom + 8 }
          })
        );
      }
    });

    const stylerBtn = el('button', {
      type: 'button',
      className: `halow-ctrl-btn ${subState.stylerPopoverOpen ? 'active' : ''}`,
      title: 'Màu sắc & Kiểu chữ Phụ đề Điện Ảnh',
      text: '🎨 Phụ đề',
      onClick: () => {
        subState.stylerPopoverOpen = !subState.stylerPopoverOpen;
        if (subState.stylerPopoverOpen) {
          subState.labDrawerOpen = false;
          subState.digestPanelOpen = false;
          subState.levelPopoverOpen = false;
          labDrawerContainer?.replaceChildren();
          digestDrawerContainer?.replaceChildren();
          levelDrawerContainer?.replaceChildren();
        }
        lastControlSig = '';
        renderControlPill();
        renderInPlayerStylerPopover();
      }
    });

    const chunkBtn = el('button', {
      type: 'button',
      className: `halow-ctrl-btn ${cfg.phraseChunkingEnabled ? 'active' : ''}`,
      title: 'Bật/tắt Tách cụm từ & Cấu trúc câu (Alt+Shift+S)',
      text: '🧩 Cụm từ',
      onClick: () => safeStorageSet({ phraseChunkingEnabled: !cfg.phraseChunkingEnabled })
    });

    const scaleMeta = globalThis.TeleCore?.Schema?.getLevelScaleForLang
      ? globalThis.TeleCore.Schema.getLevelScaleForLang(activeHudLang)
      : { nameVi: 'Tiếng Anh', scaleName: 'CEFR' };
    const chipLabelText = globalThis.TeleCore?.Schema?.formatHudLevelChipLabel
      ? globalThis.TeleCore.Schema.formatHudLevelChipLabel(effectiveFilter, activeHudLang)
      : (effectiveFilter === 'ALL' ? 'All' : `${effectiveFilter}+`);
    const cefrBtn = el('button', {
      type: 'button',
      className: `halow-cefr-chip ${subState.levelPopoverOpen ? 'active' : ''}`,
      title: `Chọn cấp bậc lọc từ ${scaleMeta.nameVi} (${scaleMeta.scaleName}: ${chipLabelText}) — Bấm để đổi cấp bậc hoặc ngôn ngữ`,
      onClick: () => {
        subState.levelPopoverOpen = !subState.levelPopoverOpen;
        if (subState.levelPopoverOpen) {
          subState.stylerPopoverOpen = false;
          subState.labDrawerOpen = false;
          subState.digestPanelOpen = false;
          stylerDrawerContainer?.replaceChildren();
          labDrawerContainer?.replaceChildren();
          digestDrawerContainer?.replaceChildren();
        }
        lastControlSig = '';
        renderControlPill();
        renderInPlayerLevelPopover();
      }
    }, [
      createShadowFlagSvg(activeHudLang),
      el('span', { text: `${chipLabelText} ▾` })
    ]);

    const digestBtn = el('button', {
      type: 'button',
      className: 'halow-ctrl-btn',
      title: 'AI chọn lọc 5–7 cụm từ đắt giá nhất trong Video',
      text: '✨ Chọn 5–7 từ',
      onClick: () => {
        if (subState.digestPanelOpen) {
          subState.digestPanelOpen = false;
          digestDrawerContainer?.replaceChildren();
        } else {
          openAiVideoDigestPanel();
        }
      }
    });

    const autoPauseBtn = el('button', {
      type: 'button',
      className: `halow-ctrl-btn ${subStyleCfg.autoPauseSuggestEnabled ? 'active' : ''}`,
      title: 'Tự dừng cuối câu thoại khi gặp từ/cụm mới vừa sức (i + 1)',
      text: subStyleCfg.autoPauseSuggestEnabled ? '⏸ i+1: Bật' : '⏸ i+1',
      onClick: () => {
        previewAndScheduleStyleSave(() => {
          subStyleCfg.autoPauseSuggestEnabled = !subStyleCfg.autoPauseSuggestEnabled;
        }, true);
        if (!subStyleCfg.autoPauseSuggestEnabled) dismissAutoPauseSuggestionCard(false);
        lastControlSig = '';
        renderControlPill();
        if (subState.stylerPopoverOpen) renderInPlayerStylerPopover();
      }
    });

    const pillRow = el('div', { className: 'halow-ctrl-pill' }, [
      orbBtn, manualLookupBtn, stylerBtn, chunkBtn, cefrBtn, autoPauseBtn, digestBtn
    ]);

    safeReplaceChildren(controlPillContainer, pillRow);
  }

  function ensureYtStudioInitialized() {
    if (!isYouTube || !YouTubeStudio?.createYouTubeStudioBridge) return null;
    if (!ytStudioBridge) {
      ytStudioBridge = YouTubeStudio.createYouTubeStudioBridge({
        getCues: () => subState.cues,
        getTranslationMap: () => subState.cueTranslationMap,
        getActiveIndex: () => subState.activeIndex,
        getVideoElement,
        getThemeMode: () => cfg.theme || 'dark',
        onWordLookup: (word, _contextLine, rect) => {
          emitTooltipOpen({ text: word, rect, pinnedByClick: true });
        },
        onRequestPrefetch: (idx) => prefetchTranslationsAroundCue(Math.max(0, idx - 1))
      });
    }
    return ytStudioBridge;
  }

  function resetSubtitleSessionState(newVideoId = '', newSessionKey = '') {
    subState.lastVideoId = newVideoId;
    subState.lastMediaSessionKey = newSessionKey;
    subState.cues = [];
    subState.cuesSource = 'none';
    subState.tracks = [];
    subState.language = '';
    subState.activeIndex = -1;
    subState.lastActiveCueIdx = -1;
    subState.lastActiveCueWallMs = 0;
    subState.lastEnRenderSig = '';
    subState.lastViRenderSig = '';
    subState.currentSubLine = '';
    subState.lastValidSubLine = '';
    subState.digestPanelOpen = false;
    playRetryTriggeredForKey = '';
    inFlightCaptionReqVid = '';
    digestDrawerContainer?.replaceChildren();
    if (persistentSubBox && persistentSubBox.isConnected) {
      persistentSubBox.classList.add('is-idle');
    }
  }

  function checkAdTransition() {
    if (!isYouTube) return false;
    const showingNow = isPlayerShowingAd();
    if (showingNow && !wasShowingAd) {
      wasShowingAd = true;
      clearTimeout(captionRetryTimer);
      captionRetryTimer = null;
      renderSubtitleStage();
    } else if (!showingNow && wasShowingAd) {
      wasShowingAd = false;
      clearTimeout(captionRetryTimer);
      captionRetryTimer = null;
      inFlightCaptionReqVid = '';
      bindVideoEvents();
      loadYouTubeCuesIfNeeded(0, true);
      syncLiveCaptionObserver();
      renderSubtitleStage();
    }
    return showingNow;
  }

  // Direct Caption Track Pre-extraction with Ad-Hold & Exponential Backoff
  function loadYouTubeCuesIfNeeded(attempt = 0, forceReload = false) {
    if (!cfg.extensionEnabled || !isUserLoggedIn) return;
    if (!isYouTube) {
      const sessionKey = getCurrentMediaSessionKey();
      if (subState.lastMediaSessionKey && subState.lastMediaSessionKey !== sessionKey) {
        resetSubtitleSessionState('', sessionKey);
      } else if (!subState.lastMediaSessionKey) {
        subState.lastMediaSessionKey = sessionKey;
      }
      tryExtractHtml5VideoTrackCues();
      syncLiveCaptionObserver();
      return;
    }
    if (!isWatchPageNow()) return;
    const vid = getCurrentYouTubeVideoId();
    if (!vid) return;

    if (subState.lastVideoId !== vid) {
      resetSubtitleSessionState(vid, vid);
      syncLiveCaptionObserver();
    }

    if (!forceReload && subState.lastVideoId === vid && subState.cuesSource === 'full_track' && subState.cues.length > 0) {
      return;
    }

    // Never exhaust retry attempts while YouTube is playing pre-roll / mid-roll ads
    if (checkAdTransition()) {
      clearTimeout(captionRetryTimer);
      captionRetryTimer = setTimeout(() => loadYouTubeCuesIfNeeded(attempt, false), 1200);
      return;
    }

    if (!forceReload && inFlightCaptionReqVid === vid && attempt === 0) {
      return;
    }

    clearTimeout(captionRetryTimer);
    captionRetryTimer = null;
    inFlightCaptionReqVid = vid;

    safeSendMessage({
      type: 'EXTRACT_FULL_VIDEO_CAPTIONS',
      videoId: vid,
      url: location.href,
      preferredLang: resolveHudStudyLanguage()
    }).then((resp) => {
      if (inFlightCaptionReqVid === vid) {
        inFlightCaptionReqVid = '';
      }
      if (getCurrentYouTubeVideoId() !== vid) return;

      // If an ad started mid-flight, hold attempt count without burning retries
      if (checkAdTransition()) {
        clearTimeout(captionRetryTimer);
        captionRetryTimer = setTimeout(() => loadYouTubeCuesIfNeeded(attempt, false), 1200);
        return;
      }

      if (resp?.ok && Array.isArray(resp.cues) && resp.cues.length > 0) {
        const sampleOrigText = resp.cues.slice(0, 10).map((c) => c.text).join(' ');
        subState.cues = resp.cues;
        subState.cuesSource = 'full_track';
        subState.tracks = Array.isArray(resp.tracks) ? resp.tracks : [];
        subState.language =
          (resp.language && resp.language !== 'auto' ? resp.language : '') ||
          detectSubtitleTextLanguage(sampleOrigText) ||
          '';
        subState.videoTitle = resp.videoTitle || document.title;
        subState.videoDuration = resp.lengthSeconds || 0;
        lastControlSig = '';
        lastLabRenderSig = '';
        syncLiveCaptionObserver();
        renderSubtitleStage();
        const v = getVideoElement();
        const startIdx = v ? Math.max(0, findCueIndexAtTime(v.currentTime)) : 0;
        prefetchTranslationsAroundCue(startIdx);
        ensureYtStudioInitialized()?.render();
      } else if (resp?.reason === 'no_speech_track' || resp?.retry === false) {
        subState.cues = [];
        subState.cuesSource = 'none';
        subState.currentSubLine = '';
        subState.lastValidSubLine = '';
        clearPersistentSubtitleDom();
        syncNativeSubtitleVisibility(false);
      } else if (attempt < CAPTION_RETRY_BACKOFF_MS.length) {
        const delayMs = CAPTION_RETRY_BACKOFF_MS[attempt] || 3000;
        clearTimeout(captionRetryTimer);
        captionRetryTimer = setTimeout(() => loadYouTubeCuesIfNeeded(attempt + 1, false), delayMs);
      }
    });
  }

  function captureLiveSubtitleFallback(preReadText = null) {
    if (!cfg.extensionEnabled || !isUserLoggedIn || isPlayerShowingAd()) return;
    if (subState.cuesSource === 'full_track' || subState.cuesSource === 'html5_track') return;

    const video = getVideoElement();
    const rawText = preReadText !== null ? preReadText : readNativeDomCaptionText();
    const liveText = stripNonSpeechSubtitleTags(rawText);
    if (!video) return;
    const now = video.currentTime;
    const lastCue = subState.cues[subState.cues.length - 1];

    if (!liveText || isLikelyTitleSeoSpamLine(liveText, 12)) {
      if (lastCue && lastCue.end > now) {
        lastCue.end = Number(Math.max(lastCue.start + 0.15, now).toFixed(3));
      }
      return;
    }

    if (lastCue && lastCue.text === liveText && Math.abs(now - lastCue.end) < 6) {
      if (now - lastCue.start < 10) {
        lastCue.end = Math.min(lastCue.start + 10, Math.max(lastCue.end, now + 0.45));
      }
      return;
    }
    if (!subState.cues.some((c) => c.text === liveText && Math.abs(c.start - now) < 3.5)) {
      if (lastCue && lastCue.end > now && lastCue.start <= now) {
        lastCue.end = Math.max(lastCue.start + 0.15, now - 0.02);
      }
      if (subState.cues.length >= MAX_LIVE_DOM_CUES) {
        const dropCount = subState.cues.length - MAX_LIVE_DOM_CUES + 1;
        subState.cues.splice(0, dropCount);
        if (subState.activeIndex >= 0) {
          subState.activeIndex = Math.max(-1, subState.activeIndex - dropCount);
        }
        if (subState.lastActiveCueIdx >= 0) {
          subState.lastActiveCueIdx = Math.max(-1, subState.lastActiveCueIdx - dropCount);
        }
      }
      subState.cues.push({ start: Math.max(0, now - 0.08), end: now + 2.6, text: liveText });
      subState.cuesSource = 'live_dom';
      const inferredLiveLang = detectSubtitleTextLanguage(liveText);
      if (inferredLiveLang) {
        subState.language = inferredLiveLang;
      }
      if (lastCue && lastCue.start > now) {
        subState.cues.sort((a, b) => a.start - b.start);
      }
    }
  }

  // Dedicated real-time MutationObserver on native caption containers when full_track is not yet active
  const liveCaptionObserver = new MutationObserver(() => {
    if (liveCaptionRafId !== null) return;
    liveCaptionRafId = requestAnimationFrame(() => {
      liveCaptionRafId = null;
      if (!cfg.extensionEnabled || !isUserLoggedIn || !isWatchPageNow() || isPlayerShowingAd()) return;
      if (subState.cuesSource === 'full_track') {
        disconnectLiveCaptionObserver();
        return;
      }
      captureLiveSubtitleFallback();
      renderSubtitleStage();
    });
  });

  function disconnectLiveCaptionObserver() {
    liveCaptionObserver.disconnect();
    observedCaptionNode = null;
    if (liveCaptionRafId !== null) {
      cancelAnimationFrame(liveCaptionRafId);
      liveCaptionRafId = null;
    }
  }

  function findNativeCaptionContainer() {
    const player = getPlayerContainer();
    if (isYouTube) {
      return (player || document).querySelector('.ytp-caption-window-container');
    }
    if (isNetflix) {
      return document.querySelector('.watch-video .player-timedtext, .player-timedtext');
    }
    if (isCoursera) {
      return (player || document).querySelector('.vjs-text-track-display');
    }
    return null;
  }

  function syncLiveCaptionObserver() {
    if (
      !cfg.extensionEnabled ||
      !isUserLoggedIn ||
      !isWatchPageNow() ||
      subState.cuesSource === 'full_track'
    ) {
      disconnectLiveCaptionObserver();
      return;
    }
    const v = getVideoElement();
    if (v) bindTextTrackCueChange(v);

    const capContainer = findNativeCaptionContainer();
    if (!capContainer) {
      if (observedCaptionNode && !observedCaptionNode.isConnected) {
        disconnectLiveCaptionObserver();
      }
      return;
    }
    if (observedCaptionNode !== capContainer) {
      liveCaptionObserver.disconnect();
      observedCaptionNode = capContainer;
      liveCaptionObserver.observe(capContainer, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }
  }

  function applyVideoSpeed() {
    const v = getVideoElement();
    if (!v || isPlayerShowingAd() || subState.reflexLadderActive) return;
    if (cfg.extensionEnabled && cfg.videoSpeed) {
      v.playbackRate = Number(cfg.videoSpeed) || 1.0;
    }
  }

  function onVideoTimeUpdate(video) {
    if (!cfg.extensionEnabled) return;
    if (checkAdTransition()) {
      renderSubtitleStage();
      return;
    }

    if (subState.activeChunkRange && video.currentTime >= subState.activeChunkRange.end) {
      subState.activeChunkRange = null;
      video.pause();
      return;
    }

    const activeCue = subState.activeIndex >= 0 ? subState.cues[subState.activeIndex] : null;

    if (subState.reflexLadderActive && activeCue && video.currentTime >= activeCue.end - 0.05) {
      const speeds = [0.75, 1.0, 1.25];
      subState.reflexStepIdx += 1;
      if (subState.reflexStepIdx < speeds.length) {
        const nextSpd = speeds[subState.reflexStepIdx];
        video.playbackRate = nextSpd;
        video.currentTime = Math.max(0, activeCue.start + 0.01);
        video.play().catch(() => {});
        return;
      } else {
        subState.reflexLadderActive = false;
        video.playbackRate = Number(cfg.videoSpeed) || 1.0;
      }
    }

    if ((cfg.loopCurrentSentence || subState.loopMode !== 'off') && activeCue && video.currentTime >= activeCue.end - 0.04) {
      if (subState.loopMode === '3x') {
        if (subState.loopRemaining > 1) {
          subState.loopRemaining -= 1;
          video.currentTime = Math.max(0, activeCue.start + 0.01);
          video.play().catch(() => {});
          return;
        } else {
          subState.loopMode = 'off';
          safeStorageSet({ loopCurrentSentence: false });
        }
      } else {
        video.currentTime = Math.max(0, activeCue.start + 0.01);
        video.play().catch(() => {});
        return;
      }
    }

    if (
      subStyleCfg.autoPauseSuggestEnabled &&
      pendingAutoPauseSuggestion &&
      !activeAutoPauseSuggestion &&
      !video.paused &&
      !cfg.loopCurrentSentence &&
      subState.loopMode === 'off' &&
      !subState.reflexLadderActive &&
      activeCue &&
      pendingAutoPauseSuggestion.cueIdx === subState.activeIndex &&
      video.currentTime >= Math.max(activeCue.start + 0.35, activeCue.end - 0.16)
    ) {
      const cand = pendingAutoPauseSuggestion;
      pendingAutoPauseSuggestion = null;
      const cooldownMs = Math.max(15, Number(subStyleCfg.autoPauseCooldownSec) || 45) * 1000;
      if (
        !autoPausedCueKeys.has(cand.cueKey) &&
        !isTermKnownOrSaved(cand.word, cand.lang) &&
        (lastAutoPauseWallMs === 0 || Date.now() - lastAutoPauseWallMs >= cooldownMs)
      ) {
        autoPausedCueKeys.add(cand.cueKey);
        lastAutoPauseWallMs = Date.now();
        video.pause();
        renderAutoPauseSuggestionCard(cand);
      }
    }

    captureLiveSubtitleFallback();
    renderSubtitleStage();
    ensureYtStudioInitialized()?.onTimeTick();
  }

  function triggerOneShotPlayCaptionRetry() {
    if (!cfg.extensionEnabled || !isUserLoggedIn || isPlayerShowingAd()) return;
    if (subState.cues.length > 0 && (subState.cuesSource === 'full_track' || subState.cuesSource === 'html5_track')) {
      return;
    }
    const key = getCurrentMediaSessionKey();
    if (!key) return;
    if (isYouTube) {
      if (playRetryTriggeredForKey !== key && subState.cues.length === 0) {
        playRetryTriggeredForKey = key;
        loadYouTubeCuesIfNeeded(0, true);
      }
    } else if (subState.cues.length === 0) {
      tryExtractHtml5VideoTrackCues();
    }
  }

  function bindVideoEvents() {
    const video = getVideoElement();
    if (!video) return;
    currentBoundVideo = video;
    bindTextTrackCueChange(video);
    if (video.dataset.teleBoundV55 === '1') return;
    video.dataset.teleBoundV55 = '1';

    applyVideoSpeed();
    video.addEventListener('loadedmetadata', () => {
      checkAdTransition();
      applyVideoSpeed();
      bindTextTrackCueChange(video);
      if (!isYouTube) tryExtractHtml5VideoTrackCues();
      syncLiveCaptionObserver();
      renderSubtitleStage();
    });
    video.addEventListener('play', () => {
      checkAdTransition();
      triggerOneShotPlayCaptionRetry();
      syncLiveCaptionObserver();
      renderSubtitleStage();
      startZeroLagSyncLoop();
    });
    video.addEventListener('playing', () => {
      checkAdTransition();
      triggerOneShotPlayCaptionRetry();
      syncLiveCaptionObserver();
      startZeroLagSyncLoop();
    });
    video.addEventListener('pause', () => {
      stopZeroLagSyncLoop();
      renderSubtitleStage();
    });
    video.addEventListener('ended', () => {
      stopZeroLagSyncLoop();
    });
    video.addEventListener('seeking', () => {
      renderSubtitleStage();
    });
    video.addEventListener('seeked', () => {
      renderSubtitleStage();
      const idx = findCueIndexAtTime(video.currentTime);
      if (idx >= 0) prefetchTranslationsAroundCue(idx);
    });
    video.addEventListener('timeupdate', () => onVideoTimeUpdate(video));

    if (!video.paused && !video.ended) {
      startZeroLagSyncLoop();
    }
  }

  let rafPending = false;
  function scheduleMediaRefresh() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      checkAdTransition();
      syncPlayerObserver();
      syncLiveCaptionObserver();
      if (cfg.extensionEnabled && isWatchPageNow()) {
        loadYouTubeCuesIfNeeded();
        ensureYtStudioInitialized()?.render();
      }
      renderSubtitleStage();
      bindVideoEvents();
    });
  }

  function isHighFrequencyIgnoredPlayerTarget(elNode) {
    if (!elNode) return true;
    if (elNode.id === 'halow-media-shadow-host' || elNode.closest?.('#halow-media-shadow-host')) return true;
    if (elNode.classList?.contains?.('tele-ytp-quick-dl-btn')) return true;
    if (
      elNode.closest?.(
        '.ytp-time-current, .ytp-time-display, .ytp-progress-bar-container, .ytp-scrubber-container, .ytp-bound-time-left, .ytp-bound-time-right, .ytp-caption-window-container, .player-timedtext, .vjs-time-control, .vjs-progress-control'
      )
    ) {
      return true;
    }
    return false;
  }

  const playerObserver = new MutationObserver((mutations) => {
    let shouldRefresh = false;
    for (let i = 0; i < mutations.length; i++) {
      const m = mutations[i];
      const t = m.target instanceof Element ? m.target : m.target?.parentElement;
      if (!t) continue;
      if (m.type === 'attributes') {
        if (m.attributeName === 'class' && (t === observedPlayerNode || t.id === 'movie_player' || t.id === 'shorts-player')) {
          checkAdTransition();
          shouldRefresh = true;
        } else if (
          m.attributeName === 'aria-pressed' &&
          t.classList?.contains?.('ytp-subtitles-button') &&
          !document.documentElement.classList.contains('tele-silent-pot-harvest')
        ) {
          const nowPressed = t.getAttribute('aria-pressed') === 'true';
          if (nowPressed && lastObservedCcPressed !== true && subState.cuesSource !== 'full_track') {
            clearTimeout(captionRetryTimer);
            captionRetryTimer = setTimeout(() => loadYouTubeCuesIfNeeded(0, false), 260);
          }
          lastObservedCcPressed = nowPressed;
        }
        continue;
      }
      if (!isHighFrequencyIgnoredPlayerTarget(t)) {
        shouldRefresh = true;
      }
    }
    if (shouldRefresh) scheduleMediaRefresh();
  });

  function syncPlayerObserver(retry = 0) {
    if (!cfg.extensionEnabled || !isWatchPageNow()) {
      playerObserver.disconnect();
      observedPlayerNode = null;
      clearTimeout(playerMountTimer);
      return;
    }
    const container = getPlayerContainer();
    if (!container) {
      if (retry < 25) {
        clearTimeout(playerMountTimer);
        playerMountTimer = setTimeout(() => syncPlayerObserver(retry + 1), 300);
      }
      return;
    }
    if (observedPlayerNode !== container) {
      playerObserver.disconnect();
      observedPlayerNode = container;
      playerObserver.observe(container, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'aria-pressed']
      });
    }
  }

  function syncSpaWatchTimer() {
    if (!cfg.extensionEnabled || !isExtensionContextValid()) {
      if (spaWatchTimer !== null) {
        clearInterval(spaWatchTimer);
        spaWatchTimer = null;
      }
      return;
    }
    if (spaWatchTimer !== null) return;
    spaWatchTimer = setInterval(() => {
      if (!cfg.extensionEnabled || !isExtensionContextValid()) {
        clearInterval(spaWatchTimer);
        spaWatchTimer = null;
        return;
      }
      if (document.hidden) return;

      if (location.href !== lastKnownHref) {
        lastKnownHref = location.href;
        onSpaRouteOrPlayerChange();
        return;
      }

      if (!isWatchPageNow()) {
        if (mediaShadowHost) ensureMediaShadowRoot();
        return;
      }

      checkAdTransition();
      const activeContainer = getPlayerContainer();
      if (activeContainer && activeContainer !== observedPlayerNode) {
        syncPlayerObserver();
      }
      const expectedParent = resolveEffectiveHostParent();
      if (expectedParent && (!mediaShadowHost || mediaShadowHost.parentElement !== expectedParent)) {
        ensureMediaShadowRoot();
        renderSubtitleStage();
      }
      const activeVid = getVideoElement();
      if (activeVid && (activeVid !== currentBoundVideo || activeVid.dataset.teleBoundV55 !== '1')) {
        bindVideoEvents();
        if (!isYouTube) tryExtractHtml5VideoTrackCues();
      }
      if (subState.cuesSource !== 'full_track') {
        syncLiveCaptionObserver();
      }
    }, 1000);
  }

  function onSpaRouteOrPlayerChange() {
    lastKnownHref = location.href;
    dismissAutoPauseSuggestionCard(false);
    subState.lastEnRenderSig = '';
    subState.lastViRenderSig = '';
    lastControlSig = '';
    hideHoverQuickBadge();
    const sessionKey = getCurrentMediaSessionKey();
    if (!isYouTube && subState.lastMediaSessionKey && subState.lastMediaSessionKey !== sessionKey) {
      resetSubtitleSessionState('', sessionKey);
    }
    checkAdTransition();
    syncPlayerObserver();
    syncLiveCaptionObserver();
    if (cfg.extensionEnabled && isWatchPageNow()) {
      loadYouTubeCuesIfNeeded();
      ensureYtStudioInitialized()?.onNavigate?.();
    }
    scheduleMediaRefresh();
  }

  function onFullscreenChange() {
    if (!cfg.extensionEnabled) return;
    ensureMediaShadowRoot();
    renderSubtitleStage();
  }

  document.addEventListener('keydown', (e) => {
    if (!cfg.extensionEnabled || !isUserLoggedIn || !isWatchPageNow()) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const path = e.composedPath ? e.composedPath() : [];
    const inInput = path.some((n) => n?.tagName === 'INPUT' || n?.tagName === 'TEXTAREA' || n?.isContentEditable);
    if (inInput) return;

    const v = getVideoElement();
    if (!v) return;

    const k = e.key.toLowerCase();
    if (k === 'r') {
      e.preventDefault();
      replayCurrentCue();
    } else if (k === 'l') {
      e.preventDefault();
      const nextLoop = !cfg.loopCurrentSentence;
      subState.loopMode = nextLoop ? 'inf' : 'off';
      safeStorageSet({ loopCurrentSentence: nextLoop });
      window.dispatchEvent(
        new CustomEvent('halow:toast', {
          detail: {
            title: 'Lặp câu hiện tại (Loop Cue)',
            message: nextLoop ? 'Đang lặp lại câu thoại hiện tại' : 'Đã tắt lặp câu',
            badge: nextLoop ? 'LOOP' : 'OFF',
            tone: nextLoop ? 'emerald' : 'slate'
          }
        })
      );
    } else if (k === 'b') {
      e.preventDefault();
      if (cfg.blindListeningMode && subState.blindRevealedForText !== subState.currentSubLine) {
        subState.blindRevealedForText = subState.currentSubLine;
        subState.lastEnRenderSig = '';
        renderSubtitleStage();
      } else {
        subState.blindRevealedForText = '';
        safeStorageSet({ blindListeningMode: !cfg.blindListeningMode });
      }
    } else if (e.key === '[' && subState.cues.length > 0) {
      e.preventDefault();
      const baseIdx = subState.activeIndex >= 0 ? subState.activeIndex : Math.max(0, subState.lastActiveCueIdx);
      const idx = Math.max(0, baseIdx - 1);
      subState.activeIndex = idx;
      v.currentTime = Math.max(0, subState.cues[idx].start + 0.02);
    } else if (e.key === ']' && subState.cues.length > 0) {
      e.preventDefault();
      const baseIdx = subState.activeIndex >= 0 ? subState.activeIndex : subState.lastActiveCueIdx;
      const idx = Math.min(subState.cues.length - 1, baseIdx + 1);
      subState.activeIndex = idx;
      v.currentTime = Math.max(0, subState.cues[idx].start + 0.02);
    }
  });

  window.addEventListener('yt-navigate-finish', onSpaRouteOrPlayerChange);
  window.addEventListener('yt-page-data-updated', onSpaRouteOrPlayerChange);
  window.addEventListener('popstate', onSpaRouteOrPlayerChange);
  try {
    window.navigation?.addEventListener?.('navigatesuccess', onSpaRouteOrPlayerChange);
  } catch {}
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('webkitfullscreenchange', onFullscreenChange);

  document.addEventListener('loadedmetadata', (e) => {
    if (e.target?.tagName === 'VIDEO') scheduleMediaRefresh();
  }, true);

  if (isExtensionContextValid()) {
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (msg?.type === 'GET_MEDIA_SUB_META') {
        sendResponse(window.__teleGetMediaSubMeta());
        return false;
      }

      if (msg?.type === 'OPEN_AI_VIDEO_DIGEST' || msg?.type === 'OPEN_YOUTUBE_VIDEO_STUDIO' || msg?.type === 'OPEN_YOUTUBE_STUDIO_FALLBACK') {
        openAiVideoDigestPanel();
        sendResponse({ ok: true });
        return false;
      }
      return false;
    });

    safeStorageGet([...Object.keys(cfg), 'userLearningProfile', 'subtitleStyleConfig', 'deskCustomization', 'teleCloudAuthV1', 'vocabList', 'knownSubtitleTerms']).then((res) => {
      const { userLearningProfile, subtitleStyleConfig, deskCustomization, teleCloudAuthV1, vocabList, knownSubtitleTerms, ...rest } = res;
      rebuildSavedVocabLookupSet(vocabList);
      if (knownSubtitleTerms && typeof knownSubtitleTerms === 'object') {
        knownSubtitleTermsStore = knownSubtitleTerms;
      }
      isUserLoggedIn = isAuthSessionValid(teleCloudAuthV1);
      cfg = { ...cfg, ...rest };
      subState.dlExportMode = rest.subExportMode || (rest.dualSubExport ? 'bilingual' : 'bilingual');
      if (userLearningProfile) learningProfile = userLearningProfile;
      if (deskCustomization) deskCfg = deskCustomization;
      subStyleCfg = globalThis.TeleCore?.Schema?.ensureValidSubtitleConfig
        ? globalThis.TeleCore.Schema.ensureValidSubtitleConfig(subtitleStyleConfig, rest)
        : (subtitleStyleConfig || {});
      syncMediaStyleVars();
      syncPlayerObserver();
      syncLiveCaptionObserver();
      syncSpaWatchTimer();
      scheduleMediaRefresh();
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      for (const k of Object.keys(cfg)) {
        if (changes[k] !== undefined) cfg[k] = changes[k].newValue;
      }
      if (changes.teleCloudAuthV1 !== undefined) {
        const nextLogged = isAuthSessionValid(changes.teleCloudAuthV1.newValue);
        if (nextLogged !== isUserLoggedIn) {
          isUserLoggedIn = nextLogged;
          hideHoverQuickBadge();
          if (!isUserLoggedIn) {
            resetSubtitleSessionState('', '');
            subState.cueTranslationMap.clear();
            subState.dlMenuOpen = false;
            subState.stylerPopoverOpen = false;
            subState.levelPopoverOpen = false;
            subState.labDrawerOpen = false;
            labDrawerContainer?.replaceChildren();
            stylerDrawerContainer?.replaceChildren();
            levelDrawerContainer?.replaceChildren();
            disconnectLiveCaptionObserver();
            clearPersistentSubtitleDom();
            syncNativeSubtitleVisibility(false);
          }
        }
      }
      if (changes.targetLang) {
        subState.lastViRenderSig = '';
        if (subState.activeIndex >= 0) prefetchTranslationsAroundCue(subState.activeIndex);
      }
      if (changes.vocabList) {
        rebuildSavedVocabLookupSet(changes.vocabList.newValue);
      }
      if (changes.knownSubtitleTerms?.newValue) {
        knownSubtitleTermsStore = changes.knownSubtitleTerms.newValue;
      }
      if (changes.userLearningProfile?.newValue) {
        learningProfile = changes.userLearningProfile.newValue;
      }
      if (changes.deskCustomization?.newValue) {
        deskCfg = changes.deskCustomization.newValue;
      }
      if (changes.subtitleStyleConfig?.newValue || changes.subFontSize || changes.subBgOpacity) {
        subStyleCfg = globalThis.TeleCore?.Schema?.ensureValidSubtitleConfig
          ? globalThis.TeleCore.Schema.ensureValidSubtitleConfig(
              changes.subtitleStyleConfig?.newValue || subStyleCfg,
              cfg
            )
          : (changes.subtitleStyleConfig?.newValue || subStyleCfg);
      }
      subState.lastEnRenderSig = '';
      subState.lastViRenderSig = '';
      lastControlSig = '';
      lastLabRenderSig = '';
      syncMediaStyleVars();
      applyVideoSpeed();
      if (!cfg.extensionEnabled) {
        stopZeroLagSyncLoop();
        hideHoverQuickBadge();
        clearTimeout(captionRetryTimer);
        clearTimeout(playerMountTimer);
        try { playerObserver?.disconnect?.(); } catch {}
        disconnectLiveCaptionObserver();
        syncSpaWatchTimer();
        syncNativeSubtitleVisibility(false);
        if (mediaShadowHost) mediaShadowHost.style.display = 'none';
      } else if (mediaShadowHost) {
        mediaShadowHost.style.display = '';
      }
      syncPlayerObserver();
      syncLiveCaptionObserver();
      syncSpaWatchTimer();
      renderSubtitleStage();
      if (subState.stylerPopoverOpen) renderInPlayerStylerPopover();
      if (subState.levelPopoverOpen) renderInPlayerLevelPopover();
      if (cfg.extensionEnabled) loadYouTubeCuesIfNeeded();
    });
  }

  globalThis.TeleCore?.ErrorHandler?.registerContextCleanup?.(() => {
    stopZeroLagSyncLoop();
    hideHoverQuickBadge();
    clearTimeout(captionRetryTimer);
    clearTimeout(playerMountTimer);
    if (spaWatchTimer !== null) {
      clearInterval(spaWatchTimer);
      spaWatchTimer = null;
    }
    window.removeEventListener('yt-navigate-finish', onSpaRouteOrPlayerChange);
    window.removeEventListener('yt-page-data-updated', onSpaRouteOrPlayerChange);
    window.removeEventListener('popstate', onSpaRouteOrPlayerChange);
    try { window.navigation?.removeEventListener?.('navigatesuccess', onSpaRouteOrPlayerChange); } catch {}
    document.removeEventListener('fullscreenchange', onFullscreenChange);
    document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
    try { playerObserver?.disconnect?.(); } catch {}
    try { disconnectLiveCaptionObserver(); } catch {}
    try { syncNativeSubtitleVisibility(false); } catch {}
  });
})();
