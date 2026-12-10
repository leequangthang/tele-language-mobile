/*! Tele Language v5.7.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
importScripts(
  'core/copyright_guard.js',
  'core/error_handler.js',
  'core/storage_schema.js',
  'core/cloud_config.js',
  'core/account_sync.js',
  'core/learning_tracks.js',
  'core/ai_prompts.js',
  'core/video_recommender.js',
  'core/scenic_engine.js',
  'core/vocab_packs.js',
  'core/deep_dictionary.js',
  'core/voice_studio.js',
  'core/grammar_hub.js',
  'core/lemma_quiz_solver.js',
  'core/vocab_visuals.js'
);

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_LRU_ENTRIES = 600;
const BADGE_ALARM_NAME = 'tele-sm2-badge-sync';
const SMART_TIMER_ALARM = 'tele-smart-study-timer';
const SMART_TIMER_TICK_ALARM = 'tele-smart-timer-badge-tick';
let lastToolbarVariant = 'puff';

const DEFAULT_CUSTOM_SHORTCUTS = {
  toggleMasterPower: 'Alt+Shift+H',
  togglePhraseChunking: 'Alt+Shift+S',
  toggleQuickTranslate: 'Alt+Shift+T',
  saveHoveredVocab: 'Alt+Shift+D',
  openStudioWorkspace: 'Ctrl+Shift+Y',
  wsHome: 'Ctrl+H',
  wsVideoStudio: 'Ctrl+Y',
  wsCourses: 'Ctrl+L',
  wsFlashcards: 'Ctrl+I',
  wsGrammar: 'Ctrl+G',
  wsWriting: 'Ctrl+J',
  wsBooks: 'Ctrl+O',
  wsAtlas: 'Ctrl+M',
  wsLookup: 'Ctrl+K',
  wsSwitchLang: 'Ctrl+Q',
  wsToggleTheme: 'Ctrl+E',
  wsShortcutSheet: 'Ctrl+/'
};

const DEFAULT_SETTINGS = {
  extensionEnabled: true,
  phraseChunkingEnabled: true,
  directSubTranslate: true,
  clickableSubtitles: true,
  hoverAutoPause: false,
  pauseOnSubLookup: false,
  blindListeningMode: false,
  dictationEnabled: false,
  cefrFilter: 'A2',
  loopCurrentSentence: false,
  selectionTooltip: true,
  doubleClickTranslate: true,
  highlightSavedWords: true,
  pageTranslateEnabled: true,
  pageTranslateMode: 'bilingual',
  dualSubExport: false,
  subExportMode: 'bilingual',
  aiFeatureEnabled: true,
  videoSpeed: 1.0,
  subFontSize: 22,
  subBgOpacity: 82,
  subHighlightColor: 'emerald',
  targetLang: 'vi',
  theme: 'light',
  aiProvider: 'gemini',
  aiApiKey: '',
  aiModel: 'gemini-2.5-flash',
  aiBaseUrl: 'https://api.openai.com/v1',
  customShortcuts: DEFAULT_CUSTOM_SHORTCUTS,
  vocabList: [],
  vocabClearedIntentionally: false,
  vocabDecks: [],
  savedVideos: [],
  savedStructures: [],
  studyActivityDays: {},
  userLearningProfile: TeleCore.Schema.createDefaultLearningProfile(),
  dailyStudySession: TeleCore.Schema.createDailyStudySession(),
  activeRecallQueue: TeleCore.Schema.createDefaultActiveRecallQueue(),
  deskCustomization: TeleCore.Schema.createDefaultDeskCustomization(),
  subtitleStyleConfig: TeleCore.Schema.createDefaultSubtitleStyleConfig(),
  bgmDockState: TeleCore.Schema.createDefaultBgmDockState(),
  smartTimerState: TeleCore.Schema.createDefaultSmartTimerState(),
  teleVoiceStudioPrefsV1: TeleCore.Schema.createDefaultVoiceStudioPrefs(),
  teleGrammarExamsV1: TeleCore.Schema.createDefaultGrammarExamStore(),
  teleGrammarMasteryV1: TeleCore.Schema.createDefaultGrammarMasteryStore(),
  knownSubtitleTerms: TeleCore.Schema.createDefaultKnownSubtitleTerms(),
  teleAtlasQuizCooldownsV1: TeleCore.Schema.createDefaultAtlasQuizCooldowns(),
  halowLruCache: { order: [], items: {}, hits: 0 },
  excludedDomains: [],
  siteAllowlist: [],
  siteBlocklist: []
};

const LRU_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const inFlightRequests = new Map();

function withInFlightDedup(dedupKey, asyncTaskFn) {
  const key = String(dedupKey || '');
  if (!key) return asyncTaskFn();
  if (inFlightRequests.has(key)) {
    return inFlightRequests.get(key);
  }
  const p = Promise.resolve()
    .then(() => asyncTaskFn())
    .finally(() => {
      inFlightRequests.delete(key);
    });
  inFlightRequests.set(key, p);
  return p;
}

async function getEphemeralSwState() {
  return TeleCore.StorageManager.getSession(['lastShortcutExec', 'lastToolbarVariant']);
}

async function setEphemeralSwState(patch) {
  return TeleCore.StorageManager.setSession(patch);
}

function getTodayIsoKey(date = new Date()) {
  return TeleCore.Schema.getTodayIsoKey(date);
}

function isCardDueSM2(item, now = Date.now()) {
  if (!item || typeof item !== 'object') return false;
  if (typeof item.nextReviewAt === 'number' && !Number.isNaN(item.nextReviewAt)) {
    return item.nextReviewAt <= 0 || now >= item.nextReviewAt;
  }
  return !item.mastered;
}

function computeStreakCount(daysMap) {
  if (TeleCore.StreakEngine?.computeStrictStreakCount) {
    return TeleCore.StreakEngine.computeStrictStreakCount(daysMap);
  }
  return 0;
}

async function syncToolbarMascotIcon(explicitVariant = null) {
  try {
    let targetVariant = explicitVariant;
    if (!targetVariant) {
      const store = await TeleCore.Storage.safeStorageGet([
        'dailyStudySession',
        'studyActivityDays',
        'deskCustomization'
      ]);
      const override = store.deskCustomization?.mascotOverride || 'auto';
      if (['puff', 'blaze', 'lumi', 'tako', 'pomo', 'boo'].includes(override)) {
        targetVariant = override;
      } else {
        const sess = TeleCore.Schema.ensureTodaySession(store.dailyStudySession);
        const doneSteps = Object.values(sess.steps || {}).filter((s) => s?.done).length;
        const targetSec = (Number(sess.targetMinutes) || 12) * 60;
        const goalMet =
          sess.status === 'completed' ||
          doneSteps >= 6 ||
          (Number(sess.elapsedSeconds) || 0) >= targetSec;
        const streak = computeStreakCount(store.studyActivityDays || {});
        targetVariant = goalMet || streak >= 7 ? 'blaze' : 'puff';
      }
    }
    lastToolbarVariant = targetVariant;
    const iconPaths = targetVariant === 'blaze'
      ? {
          16: 'icons/blaze16.png',
          48: 'icons/blaze48.png',
          128: 'icons/blaze128.png'
        }
      : {
          16: 'icons/icon16.png',
          48: 'icons/icon48.png',
          128: 'icons/icon128.png'
        };
    await chrome.action.setIcon({ path: iconPaths });
    return targetVariant;
  } catch {
    return lastToolbarVariant || 'puff';
  }
}

function normalizeVocabList(rawList) {
  if (!Array.isArray(rawList)) return { list: [], changed: false };
  let changed = false;
  const list = rawList.map((item) => {
    if (!item || typeof item !== 'object') return item;
    const copy = { ...item };
    if (typeof copy.easeFactor !== 'number' || Number.isNaN(copy.easeFactor)) {
      copy.easeFactor = 2.5;
      changed = true;
    }
    if (typeof copy.interval !== 'number' || Number.isNaN(copy.interval)) {
      copy.interval = copy.mastered ? 6 : 0;
      changed = true;
    }
    if (typeof copy.repetitions !== 'number' || Number.isNaN(copy.repetitions)) {
      copy.repetitions = copy.mastered ? 2 : 0;
      changed = true;
    }
    if (typeof copy.nextReviewAt !== 'number' || Number.isNaN(copy.nextReviewAt)) {
      const createdTs = copy.createdAt ? new Date(copy.createdAt).getTime() : Date.now();
      copy.nextReviewAt = copy.mastered
        ? (Number.isNaN(createdTs) ? Date.now() : createdTs) + 6 * DAY_MS
        : 0;
      changed = true;
    }
    if (typeof copy.reviewCount !== 'number') {
      copy.reviewCount = 0;
      changed = true;
    }
    const normLang = TeleCore.Schema?.normalizeStudyLang?.(copy.lang || 'en') || 'en';
    if (copy.lang !== normLang) {
      copy.lang = normLang;
      changed = true;
    }
    if (!copy.grammarTag) {
      copy.grammarTag = inferGrammarTag(copy.word || '', copy.pos || '');
      changed = true;
    }
    if (!copy.cefrLevel) {
      copy.cefrLevel = estimateCefrLevel(copy.word || '');
      changed = true;
    }
    if (!copy.sourceType) {
      const u = String(copy.url || '');
      copy.sourceType = u.includes('youtube.com')
        ? 'youtube'
        : u.includes('netflix.com')
          ? 'netflix'
          : u
            ? 'web'
            : 'manual';
      changed = true;
    }
    return copy;
  });
  return { list, changed };
}

async function isUserAuthenticatedBg() {
  try {
    const st = await TeleCore.AccountSync.getAccountStatus();
    return Boolean(st?.loggedIn);
  } catch {
    return false;
  }
}

async function openOrFocusAuthLoginTab() {
  const loginUrl = chrome.runtime.getURL('flashcards.html');
  try {
    const tabs = await chrome.tabs.query({});
    const existing = tabs.find((t) => typeof t.url === 'string' && t.url.startsWith(loginUrl));
    if (existing?.id) {
      await chrome.tabs.update(existing.id, { active: true });
      return { ok: true, tabId: existing.id };
    }
    const created = await chrome.tabs.create({ url: loginUrl });
    return { ok: true, tabId: created?.id || 0 };
  } catch {
    return { ok: false };
  }
}

function broadcastMessageToAllViewsAndTabs(msgPayload) {
  try {
    chrome.runtime.sendMessage(msgPayload, () => { void chrome.runtime.lastError; });
  } catch {}
  try {
    chrome.tabs.query({}, (tabs) => {
      for (const t of tabs || []) {
        if (t?.id && (/^https?:\/\//i.test(t.url || '') || /^chrome-extension:\/\//i.test(t.url || ''))) {
          try {
            chrome.tabs.sendMessage(t.id, msgPayload, () => { void chrome.runtime.lastError; });
          } catch {}
        }
      }
    });
  } catch {}
}

async function cancelSmartTimerAlarms() {
  try {
    await chrome.alarms.clear(SMART_TIMER_ALARM);
    await chrome.alarms.clear(SMART_TIMER_TICK_ALARM);
  } catch {}
}

async function getSmartTimerSnapshot() {
  const store = await TeleCore.Storage.safeStorageGet(['smartTimerState', 'deskCustomization']);
  const fallbackStudy = Number(store.deskCustomization?.sessionGoalMins) || 15;
  const raw = store.smartTimerState;
  const studyMinutes = Math.max(1, Math.min(180, Math.round(Number(raw?.studyMinutes) || fallbackStudy)));
  const restMinutes = Math.max(1, Math.min(60, Math.round(Number(raw?.restMinutes) || 5)));
  const phase = raw?.phase === 'rest' ? 'rest' : 'study';
  const maxSec = (phase === 'rest' ? restMinutes : studyMinutes) * 60;
  const running = Boolean(raw?.running);
  const endTimeMs = running ? Math.max(0, Number(raw?.endTimeMs) || 0) : 0;

  if (running && endTimeMs > 0 && Date.now() >= endTimeMs) {
    return handleSmartTimerPhaseComplete();
  }

  const remainingSeconds = running && endTimeMs > 0
    ? Math.max(0, Math.ceil((endTimeMs - Date.now()) / 1000))
    : Math.max(1, Math.min(180 * 60, Math.floor(Number(raw?.remainingSeconds) || maxSec)));

  return {
    phase,
    running,
    studyMinutes,
    restMinutes,
    remainingSeconds,
    endTimeMs,
    muted: Boolean(raw?.muted),
    completedCycles: Math.max(0, Math.floor(Number(raw?.completedCycles) || 0)),
    lastTransitionEvent: raw?.lastTransitionEvent || null,
    updatedAt: Number(raw?.updatedAt) || Date.now()
  };
}

async function handleSmartTimerPhaseComplete() {
  await cancelSmartTimerAlarms();
  const loggedIn = await isUserAuthenticatedBg();
  if (!loggedIn) {
    return TeleCore.Schema.createDefaultSmartTimerState();
  }

  const store = await TeleCore.Storage.safeStorageGet([
    'smartTimerState',
    'deskCustomization',
    'userLearningProfile',
    'dailyStudySession',
    'studyActivityDays'
  ]);
  const cur = store.smartTimerState || {};
  const studyMinutes = Math.max(1, Math.min(180, Math.round(Number(cur.studyMinutes || store.deskCustomization?.sessionGoalMins) || 15)));
  const restMinutes = Math.max(1, Math.min(60, Math.round(Number(cur.restMinutes) || 5)));
  const muted = Boolean(cur.muted);
  const finishedPhase = cur.phase === 'rest' ? 'rest' : 'study';
  const now = Date.now();

  let nextState;
  const patch = {};

  if (finishedPhase === 'study') {
    const completedCycles = Math.max(0, Math.floor(Number(cur.completedCycles) || 0)) + 1;
    const restEndMs = now + restMinutes * 60 * 1000;
    const evt = {
      id: `timer_evt_${now}`,
      fromPhase: 'study',
      toPhase: 'rest',
      studyMinutes,
      restMinutes,
      muted,
      mascotExpression: 'sleeping',
      title: `🎉 Hoàn thành ${studyMinutes} phút học tập trung!`,
      message: `Đã đến giờ nghỉ giải lao ${restMinutes} phút cho mắt và trí não. Đồng hồ đang tự đếm giờ nghỉ cùng Linh thú!`,
      ts: now
    };
    nextState = {
      schemaVersion: TeleCore.Schema.SCHEMA_VERSION_V54,
      phase: 'rest',
      running: true,
      studyMinutes,
      restMinutes,
      remainingSeconds: restMinutes * 60,
      endTimeMs: restEndMs,
      muted,
      completedCycles,
      lastTransitionEvent: evt,
      updatedAt: now
    };

    const prof = TeleCore.Schema.ensureValidProfile(store.userLearningProfile);
    prof.totalStudyMinutes = Math.max(0, Number(prof.totalStudyMinutes) || 0) + studyMinutes;
    prof.totalSessionsCompleted = Math.max(0, Number(prof.totalSessionsCompleted) || 0) + 1;
    prof.updatedAt = now;

    const sess = TeleCore.Schema.ensureTodaySession(store.dailyStudySession, studyMinutes);
    sess.elapsedSeconds = Math.max(Number(sess.elapsedSeconds) || 0, studyMinutes * 60);
    const doneStepsCnt = Object.values(sess.steps || {}).filter((st) => st && st.done).length;
    if (doneStepsCnt >= 6) {
      sess.status = 'completed';
      sess.completedAt = new Date(now).toISOString();
    } else if (sess.status !== 'completed') {
      sess.status = 'in_progress';
    }
    sess.updatedAt = now;

    const days = store.studyActivityDays && typeof store.studyActivityDays === 'object' ? { ...store.studyActivityDays } : {};
    const todayKey = getTodayIsoKey();
    days[todayKey] = (Number(days[todayKey]) || 0) + 1;

    patch.smartTimerState = nextState;
    patch.userLearningProfile = prof;
    patch.dailyStudySession = sess;
    patch.studyActivityDays = days;

    await TeleCore.Storage.safeStorageSet(patch);
    chrome.alarms.create(SMART_TIMER_ALARM, { when: restEndMs });
    chrome.alarms.create(SMART_TIMER_TICK_ALARM, { periodInMinutes: 1 });

    try {
      chrome.notifications?.create?.(`tele_study_done_${now}`, {
        type: 'basic',
        iconUrl: chrome.runtime.getURL('icons/icon128.png'),
        title: evt.title,
        message: evt.message,
        priority: 2
      });
    } catch {}
    broadcastMessageToAllViewsAndTabs({ type: 'SMART_TIMER_PHASE_TRANSITION', event: evt, timer: nextState });
  } else {
    const evt = {
      id: `timer_evt_${now}`,
      fromPhase: 'rest',
      toPhase: 'study',
      studyMinutes,
      restMinutes,
      muted,
      mascotExpression: 'wave',
      title: `⚡ Đã hết ${restMinutes} phút nghỉ giải lao!`,
      message: `Năng lượng đã sạc đầy! Linh thú đang vẫy chào mời bạn bắt đầu hiệp học ${studyMinutes} phút tiếp theo.`,
      ts: now
    };
    nextState = {
      schemaVersion: TeleCore.Schema.SCHEMA_VERSION_V54,
      phase: 'study',
      running: false,
      studyMinutes,
      restMinutes,
      remainingSeconds: studyMinutes * 60,
      endTimeMs: 0,
      muted,
      completedCycles: Math.max(0, Math.floor(Number(cur.completedCycles) || 0)),
      lastTransitionEvent: evt,
      updatedAt: now
    };
    await TeleCore.Storage.safeStorageSet({ smartTimerState: nextState });

    try {
      chrome.notifications?.create?.(`tele_rest_done_${now}`, {
        type: 'basic',
        iconUrl: chrome.runtime.getURL('icons/icon128.png'),
        title: evt.title,
        message: evt.message,
        priority: 2
      });
    } catch {}
    broadcastMessageToAllViewsAndTabs({ type: 'SMART_TIMER_PHASE_TRANSITION', event: evt, timer: nextState });
  }

  await updateExtensionDueBadge();
  return nextState;
}

async function controlSmartTimer(cmd = {}) {
  const action = String(cmd.action || 'get');
  let cur = await getSmartTimerSnapshot();
  if (action === 'get') {
    return { ok: true, timer: cur };
  }

  const now = Date.now();
  const patch = {};

  if (action === 'configure') {
    const nextStudy = cmd.studyMinutes !== undefined
      ? Math.max(1, Math.min(180, Math.round(Number(cmd.studyMinutes) || cur.studyMinutes)))
      : cur.studyMinutes;
    const nextRest = cmd.restMinutes !== undefined
      ? Math.max(1, Math.min(60, Math.round(Number(cmd.restMinutes) || cur.restMinutes)))
      : cur.restMinutes;
    const nextMuted = cmd.muted !== undefined ? Boolean(cmd.muted) : cur.muted;

    let nextRem = cur.remainingSeconds;
    let nextEnd = cur.endTimeMs;
    if (!cur.running) {
      nextRem = (cur.phase === 'rest' ? nextRest : nextStudy) * 60;
      nextEnd = 0;
    } else if (cur.phase === 'study' && nextStudy !== cur.studyMinutes) {
      nextRem = nextStudy * 60;
      nextEnd = now + nextRem * 1000;
      chrome.alarms.create(SMART_TIMER_ALARM, { when: nextEnd });
    } else if (cur.phase === 'rest' && nextRest !== cur.restMinutes) {
      nextRem = nextRest * 60;
      nextEnd = now + nextRem * 1000;
      chrome.alarms.create(SMART_TIMER_ALARM, { when: nextEnd });
    }

    cur = {
      ...cur,
      studyMinutes: nextStudy,
      restMinutes: nextRest,
      muted: nextMuted,
      remainingSeconds: nextRem,
      endTimeMs: nextEnd,
      updatedAt: now
    };
    patch.smartTimerState = cur;

    const store = await TeleCore.Storage.safeStorageGet(['deskCustomization', 'dailyStudySession']);
    const desk = TeleCore.Schema.ensureValidDesk(store.deskCustomization);
    if (desk.sessionGoalMins !== nextStudy) {
      desk.sessionGoalMins = nextStudy;
      desk.updatedAt = now;
      patch.deskCustomization = desk;
    }
    const sess = TeleCore.Schema.ensureTodaySession(store.dailyStudySession, nextStudy);
    sess.targetMinutes = nextStudy;
    patch.dailyStudySession = sess;
  } else if (action === 'start') {
    const targetPhase = cmd.phase === 'rest' ? 'rest' : (cmd.phase === 'study' ? 'study' : cur.phase);
    const phaseChanged = targetPhase !== cur.phase;
    const baseSec = phaseChanged || cur.remainingSeconds <= 0
      ? (targetPhase === 'rest' ? cur.restMinutes : cur.studyMinutes) * 60
      : cur.remainingSeconds;
    const endTimeMs = now + baseSec * 1000;
    cur = {
      ...cur,
      phase: targetPhase,
      running: true,
      remainingSeconds: baseSec,
      endTimeMs,
      updatedAt: now
    };
    patch.smartTimerState = cur;
    chrome.alarms.create(SMART_TIMER_ALARM, { when: endTimeMs });
    chrome.alarms.create(SMART_TIMER_TICK_ALARM, { periodInMinutes: 1 });
  } else if (action === 'pause') {
    const rem = cur.running && cur.endTimeMs > 0
      ? Math.max(1, Math.ceil((cur.endTimeMs - now) / 1000))
      : cur.remainingSeconds;
    await cancelSmartTimerAlarms();
    cur = {
      ...cur,
      running: false,
      remainingSeconds: rem,
      endTimeMs: 0,
      updatedAt: now
    };
    patch.smartTimerState = cur;
  } else if (action === 'reset') {
    await cancelSmartTimerAlarms();
    const targetPhase = cmd.phase === 'rest' ? 'rest' : 'study';
    const fullSec = (targetPhase === 'rest' ? cur.restMinutes : cur.studyMinutes) * 60;
    cur = {
      ...cur,
      phase: targetPhase,
      running: false,
      remainingSeconds: fullSec,
      endTimeMs: 0,
      updatedAt: now
    };
    patch.smartTimerState = cur;
  } else if (action === 'switch_phase') {
    await cancelSmartTimerAlarms();
    const nextPhase = cur.phase === 'study' ? 'rest' : 'study';
    const fullSec = (nextPhase === 'rest' ? cur.restMinutes : cur.studyMinutes) * 60;
    cur = {
      ...cur,
      phase: nextPhase,
      running: false,
      remainingSeconds: fullSec,
      endTimeMs: 0,
      updatedAt: now
    };
    patch.smartTimerState = cur;
  }

  await TeleCore.Storage.safeStorageSet(patch);
  await updateExtensionDueBadge();
  broadcastMessageToAllViewsAndTabs({ type: 'SMART_TIMER_UPDATED', timer: cur });
  return { ok: true, timer: cur };
}

async function updateExtensionDueBadge() {
  try {
    const loggedIn = await isUserAuthenticatedBg();
    if (!loggedIn) {
      await chrome.action.setBadgeText({ text: '' });
      return 0;
    }
    const store = await TeleCore.Storage.safeStorageGet(['vocabList', 'extensionEnabled', 'smartTimerState', 'userLearningProfile']);
    await syncToolbarMascotIcon();
    if (store.extensionEnabled === false) {
      await chrome.action.setBadgeText({ text: 'OFF' });
      await chrome.action.setBadgeBackgroundColor({ color: '#475569' });
      return 0;
    }
    const timer = store.smartTimerState;
    if (timer?.running && timer.endTimeMs > Date.now()) {
      const minsLeft = Math.max(1, Math.ceil((timer.endTimeMs - Date.now()) / 60000));
      await chrome.action.setBadgeText({ text: `${minsLeft}p` });
      await chrome.action.setBadgeBackgroundColor({ color: timer.phase === 'rest' ? '#10B981' : '#F59E0B' });
      return minsLeft;
    }
    const activeStudyLang = TeleCore.LearningTracks?.normalizeLanguageId?.(store.userLearningProfile?.studyLanguage || 'en') || 'en';
    const list = (Array.isArray(store.vocabList) ? store.vocabList : []).filter((it) => (it?.lang || 'en') === activeStudyLang);
    const now = Date.now();
    const dueCount = list.filter((item) => isCardDueSM2(item, now)).length;
    const badgeText = dueCount <= 0 ? '' : dueCount > 99 ? '99+' : String(dueCount);
    await chrome.action.setBadgeText({ text: badgeText });
    if (dueCount > 0) {
      await chrome.action.setBadgeBackgroundColor({ color: '#4B6BFB' });
    }
    return dueCount;
  } catch {
    return 0;
  }
}

const EDGE_SPEECH_DNR_RULE_ID = 5701;
const BG_EDGE_CIRCUIT_COOLDOWN_MS = 8 * 1000;
let bgEdgeWsCircuitUntilMs = 0;
let bgEdgeConsecutiveFailures = 0;

function generateRandomMuidHex() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}
const SESSION_EDGE_MUID = generateRandomMuidHex();

// Clean up legacy 30-minute permanent circuit breaker V2 key on Service Worker boot!
try {
  chrome.storage?.local?.remove?.(['teleEdgeWsCircuitUntilV2'], () => {
    void chrome.runtime?.lastError;
  });
} catch {}

async function getBgEdgeCircuitUntilMs() {
  if (bgEdgeWsCircuitUntilMs > Date.now()) return bgEdgeWsCircuitUntilMs;
  try {
    const res = await TeleCore.Storage.safeStorageGet(['teleEdgeWsCircuitUntilV3']);
    const ts = Number(res?.teleEdgeWsCircuitUntilV3) || 0;
    if (ts > Date.now() && ts - Date.now() <= 20000) bgEdgeWsCircuitUntilMs = ts;
  } catch {}
  return bgEdgeWsCircuitUntilMs;
}

async function armBgEdgeCircuitBreaker(untilMs = 0) {
  bgEdgeConsecutiveFailures += 1;
  if (bgEdgeConsecutiveFailures < 3 && !untilMs) return 0;
  const maxAllowed = Date.now() + 15000;
  bgEdgeWsCircuitUntilMs = untilMs > Date.now() ? Math.min(untilMs, maxAllowed) : (Date.now() + BG_EDGE_CIRCUIT_COOLDOWN_MS);
  try {
    await chrome.storage.local.set({ teleEdgeWsCircuitUntilV3: bgEdgeWsCircuitUntilMs });
  } catch {}
  return bgEdgeWsCircuitUntilMs;
}

function resetBgEdgeCircuitBreaker() {
  bgEdgeConsecutiveFailures = 0;
  bgEdgeWsCircuitUntilMs = 0;
  try {
    chrome.storage?.local?.remove?.(['teleEdgeWsCircuitUntilV3'], () => {
      void chrome.runtime?.lastError;
    });
  } catch {}
}

async function ensureEdgeSpeechDnrRules() {
  try {
    if (typeof chrome === 'undefined' || !chrome.declarativeNetRequest?.updateDynamicRules) return;
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [EDGE_SPEECH_DNR_RULE_ID],
      addRules: [
        {
          id: EDGE_SPEECH_DNR_RULE_ID,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            requestHeaders: [
              {
                header: 'Origin',
                operation: 'set',
                value: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold'
              },
              {
                header: 'User-Agent',
                operation: 'set',
                value: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0'
              },
              {
                header: 'Sec-CH-UA',
                operation: 'set',
                value: '"Microsoft Edge";v="143", "Chromium";v="143", "Not A(Brand";v="24"'
              },
              {
                header: 'Sec-CH-UA-Platform',
                operation: 'set',
                value: '"Windows"'
              },
              {
                header: 'Referer',
                operation: 'remove'
              },
              {
                header: 'Cookie',
                operation: 'set',
                value: `muid=${SESSION_EDGE_MUID};`
              },
              {
                header: 'Pragma',
                operation: 'set',
                value: 'no-cache'
              },
              {
                header: 'Cache-Control',
                operation: 'set',
                value: 'no-cache'
              }
            ]
          },
          condition: {
            requestDomains: ['speech.platform.bing.com', 'api.msedgeservices.com'],
            resourceTypes: ['websocket', 'xmlhttprequest', 'other']
          }
        }
      ]
    });
  } catch {}
}

let offscreenCreatingPromise = null;
async function ensureOffscreenTtsDocument() {
  if (typeof chrome === 'undefined' || !chrome.offscreen?.createDocument) return false;
  const offscreenUrl = chrome.runtime.getURL('offscreen_tts.html');
  if (chrome.runtime.getContexts) {
    const existing = await chrome.runtime.getContexts({
      contextTypes: ['OFFSCREEN_DOCUMENT'],
      documentUrls: [offscreenUrl]
    });
    if (existing && existing.length > 0) return true;
  }
  if (!offscreenCreatingPromise) {
    offscreenCreatingPromise = chrome.offscreen.createDocument({
      url: 'offscreen_tts.html',
      reasons: ['AUDIO_PLAYBACK', 'USER_MEDIA'],
      justification: 'Synthesize Neural TTS and capture tab audio stream for live bilingual video subtitles'
    }).then(() => true).catch(() => false).finally(() => {
      offscreenCreatingPromise = null;
    });
  }
  return offscreenCreatingPromise;
}

async function synthesizeCloudFallbackAudioInBg(rawText, locale = 'en-US') {
  const tlMap = {
    'en-US': 'en', 'en-GB': 'en-GB', 'en-AU': 'en-AU',
    'zh-CN': 'zh-CN', 'ko-KR': 'ko', 'de-DE': 'de',
    'ja-JP': 'ja', 'vi-VN': 'vi', 'fr-FR': 'fr', 'es-ES': 'es',
    'ru-RU': 'ru', 'th-TH': 'th', 'id-ID': 'id', 'it-IT': 'it',
    'pt-BR': 'pt-BR', 'ar-SA': 'ar'
  };
  const tl = tlMap[locale] || String(locale || 'en').split('-')[0] || 'en';
  const chunks = [];
  const parts = String(rawText || '').trim().split(/(?<=[.!?。！？；;,\n])\s*/).filter(Boolean);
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
  const bufParts = [];
  let totalBytes = 0;
  for (const seg of chunks.slice(0, 16)) {
    const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(seg)}`;
    const r = await fetchWithTimeout(ttsUrl, {}, 9000);
    if (!r.ok) throw new Error(`Fallback TTS HTTP ${r.status}`);
    const ab = await r.arrayBuffer();
    if (ab.byteLength > 200) {
      const cleanU8 = TeleCore.VoiceStudio?.stripLeadingId3v2Bytes
        ? TeleCore.VoiceStudio.stripLeadingId3v2Bytes(ab, bufParts.length === 0)
        : new Uint8Array(ab);
      bufParts.push(cleanU8);
      totalBytes += cleanU8.byteLength;
    }
  }
  if (totalBytes === 0) throw new Error('No fallback audio bytes');
  const merged = new Uint8Array(totalBytes);
  let off = 0;
  for (const b of bufParts) {
    merged.set(b, off);
    off += b.byteLength;
  }
  return {
    audioBase64: TeleCore.VoiceStudio.bytesToBase64(merged),
    voiceName: `cloud-fallback-${tl}`
  };
}
ensureEdgeSpeechDnrRules();

async function ensureYouTubeEmbedRefererRule() {
  await ensureEdgeSpeechDnrRules();
}

chrome.runtime.onInstalled.addListener(async (details) => {
  await ensureYouTubeEmbedRefererRule();
  await TeleCore.AccountSync?.restoreSessionFromMirrorIfMissing?.().catch(() => {});
  const loggedIn = await isUserAuthenticatedBg();
  if (loggedIn) {
    await TeleCore.StorageManager.migrateSchemaToV54(DEFAULT_SETTINGS);
    if (details?.reason === 'update') {
      const cur = await TeleCore.Storage.safeStorageGet(['vocabList']);
      if (Array.isArray(cur.vocabList) && cur.vocabList.length > 0) {
        const { list, changed } = normalizeVocabList(cur.vocabList);
        if (changed) await TeleCore.Storage.safeStorageSet({ vocabList: list });
      }
    }
    await TeleCore.AccountSync?.syncTwoWayNow?.({ reason: 'installed_or_updated' }).catch(() => {});
  }
  chrome.alarms.create(BADGE_ALARM_NAME, { periodInMinutes: 30 });
  await updateExtensionDueBadge();
});

chrome.runtime.onStartup.addListener(async () => {
  await ensureEdgeSpeechDnrRules();
  await TeleCore.AccountSync?.restoreSessionFromMirrorIfMissing?.().catch(() => {});
  const loggedIn = await isUserAuthenticatedBg();
  if (loggedIn) {
    await TeleCore.AccountSync?.syncTwoWayNow?.({ reason: 'browser_startup' }).catch(() => {});
    const { dailyStudySession, deskCustomization, smartTimerState } = await TeleCore.Storage.safeStorageGet(['dailyStudySession', 'deskCustomization', 'smartTimerState']);
    await TeleCore.Storage.safeStorageSet({
      dailyStudySession: TeleCore.Schema.ensureTodaySession(dailyStudySession, deskCustomization?.sessionGoalMins)
    });
    if (smartTimerState?.running && smartTimerState.endTimeMs > 0) {
      if (Date.now() >= smartTimerState.endTimeMs) {
        await handleSmartTimerPhaseComplete();
      } else {
        chrome.alarms.create(SMART_TIMER_ALARM, { when: smartTimerState.endTimeMs });
        chrome.alarms.create(SMART_TIMER_TICK_ALARM, { periodInMinutes: 1 });
      }
    }
  }
  chrome.alarms.create(BADGE_ALARM_NAME, { periodInMinutes: 30 });
  updateExtensionDueBadge();
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm?.name === SMART_TIMER_ALARM) {
    handleSmartTimerPhaseComplete().catch(() => {});
  } else if (alarm?.name === SMART_TIMER_TICK_ALARM || alarm?.name === BADGE_ALARM_NAME) {
    getSmartTimerSnapshot().then(() => updateExtensionDueBadge()).catch(() => {});
  } else if (alarm?.name === TeleCore.AccountSync?.CLOUD_SYNC_ALARM) {
    TeleCore.AccountSync?.pushToCloudNow?.({ reason: 'alarm_flush' }).catch(() => {});
  }
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if (changes.vocabList || changes.extensionEnabled || changes.userLearningProfile) {
    updateExtensionDueBadge();
  }
  if (changes.dailyStudySession || changes.studyActivityDays || changes.deskCustomization) {
    syncToolbarMascotIcon();
  }
  if (TeleCore.AccountSync?.hasWatchedStorageChange?.(changes) && !TeleCore.AccountSync.isApplyingRemoteSync()) {
    TeleCore.AccountSync.scheduleDebouncedPush('storage_change');
  }
});

function normalizeCacheKey(prefix, targetLang, text, extra = '') {
  const clean = String(text || '').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 220);
  const ext = String(extra || '').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 120);
  return `${prefix}::${targetLang || 'vi'}::${clean}::${ext}`;
}

let memLruMap = null;
let memLruHits = 0;
let lruHydratePromise = null;
let lruFlushTimer = null;

async function ensureLruHydrated() {
  if (memLruMap) return memLruMap;
  if (!lruHydratePromise) {
    lruHydratePromise = (async () => {
      try {
        const { halowLruCache } = await TeleCore.Storage.safeStorageGet(['halowLruCache']);
        const cache = halowLruCache && typeof halowLruCache === 'object' ? halowLruCache : { order: [], items: {}, hits: 0 };
        const map = new Map();
        const order = Array.isArray(cache.order) ? cache.order : Object.keys(cache.items || {});
        for (const k of order) {
          if (cache.items && k in cache.items) {
            map.set(k, cache.items[k]);
          }
        }
        memLruHits = Number(cache.hits) || 0;
        memLruMap = map;
      } catch {
        memLruMap = new Map();
        memLruHits = 0;
      }
      return memLruMap;
    })();
  }
  return lruHydratePromise;
}

async function flushLruToStorageNow() {
  if (lruFlushTimer) {
    clearTimeout(lruFlushTimer);
    lruFlushTimer = null;
  }
  if (!memLruMap) return;
  try {
    const order = Array.from(memLruMap.keys());
    const items = Object.fromEntries(memLruMap.entries());
    await TeleCore.Storage.safeStorageSet({
      halowLruCache: { order, items, hits: memLruHits }
    });
  } catch {}
}

function scheduleLruFlush() {
  if (lruFlushTimer) return;
  lruFlushTimer = setTimeout(() => {
    lruFlushTimer = null;
    flushLruToStorageNow();
  }, 350);
}

async function lruGet(key, ttlMs = LRU_TTL_MS) {
  try {
    const map = await ensureLruHydrated();
    if (!map.has(key)) return null;
    const entry = map.get(key);
    if (!entry || Date.now() - (Number(entry.ts) || 0) > ttlMs) {
      map.delete(key);
      scheduleLruFlush();
      return null;
    }
    map.delete(key);
    map.set(key, entry);
    memLruHits += 1;
    scheduleLruFlush();
    return entry?.value || null;
  } catch {
    return null;
  }
}

async function lruSet(key, value) {
  try {
    const map = await ensureLruHydrated();
    if (map.has(key)) map.delete(key);
    map.set(key, { value, ts: Date.now() });
    while (map.size > MAX_LRU_ENTRIES) {
      const oldestKey = map.keys().next().value;
      if (oldestKey === undefined) break;
      map.delete(oldestKey);
    }
    scheduleLruFlush();
  } catch {}
}

async function getLruCacheStats() {
  const map = await ensureLruHydrated();
  const snapshot = {
    order: Array.from(map.keys()),
    items: Object.fromEntries(map.entries()),
    hits: memLruHits
  };
  const serialized = JSON.stringify(snapshot);
  const byteSize = new TextEncoder().encode(serialized).length;
  return {
    ok: true,
    entryCount: map.size,
    maxEntries: MAX_LRU_ENTRIES,
    byteSize,
    kbSize: Number((byteSize / 1024).toFixed(1)),
    hits: memLruHits
  };
}

async function clearLruCache() {
  if (lruFlushTimer) {
    clearTimeout(lruFlushTimer);
    lruFlushTimer = null;
  }
  memLruMap = new Map();
  memLruHits = 0;
  await TeleCore.Storage.safeStorageSet({
    halowLruCache: { order: [], items: {}, hits: 0 },
    teleScenicCacheV3: {}
  });
  return { ok: true, entryCount: 0, kbSize: 0, hits: 0 };
}

const POS_VN_MAP = {
  noun: 'Danh từ',
  verb: 'Động từ',
  adjective: 'Tính từ',
  adverb: 'Trạng từ',
  preposition: 'Giới từ',
  conjunction: 'Liên từ',
  pronoun: 'Đại từ',
  interjection: 'Thán từ',
  exclamation: 'Thán từ',
  article: 'Mạo từ',
  abbreviation: 'Viết tắt',
  phrase: 'Cụm từ',
  'danh từ': 'Danh từ',
  'động từ': 'Động từ',
  'tính từ': 'Tính từ',
  'trạng từ': 'Trạng từ',
  'giới từ': 'Giới từ',
  'liên từ': 'Liên từ',
  'đại từ': 'Đại từ',
  'thán từ': 'Thán từ'
};

const POS_USAGE_HINTS = {
  'Danh từ': 'Làm chủ ngữ, tân ngữ hoặc đứng sau mạo từ (a/an/the) và tính từ bổ nghĩa.',
  'Động từ': 'Diễn tả hành động/trạng thái; chú ý chia thì và cấu trúc tân ngữ hoặc giới từ đi kèm.',
  'Tính từ': 'Đứng trước danh từ hoặc sau linking verbs (be, seem, become, remain) để mô tả tính chất.',
  'Trạng từ': 'Bổ nghĩa cho động từ, tính từ hoặc cả mệnh đề nhằm nhấn mạnh mức độ, tần suất, sắc thái.',
  'Giới từ': 'Liên kết danh từ / cụm danh từ / V-ing để chỉ quan hệ thời gian, không gian, nguyên nhân.',
  'Liên từ': 'Kết nối các mệnh đề độc lập hoặc phụ thuộc để tạo câu ghép / câu phức mạch lạc.',
  'Cụm từ': 'Đơn vị từ vựng ghép cố định; nên học nguyên cụm trong ngữ cảnh thay vì dịch từng từ rời.'
};

const IDIOM_PATTERNS = [
  'piece of cake', 'under the weather', 'break a leg', 'once in a blue moon', 'out of the blue',
  'on the same page', 'in the long run', 'at the end of the day', 'take for granted', 'take it for granted',
  'get the hang of', 'jump to conclusions', 'call it a day', 'behind the scenes', 'from scratch',
  'second nature', 'rule of thumb', 'silver lining', 'pros and cons', 'the big picture',
  'keep in mind', 'out of hand', 'in a nutshell', 'hit the nail on the head', 'cost an arm and a leg',
  'spill the beans', 'cut corners', 'bite the bullet', 'burn the midnight oil', 'blessing in disguise',
  'back to square one', 'beat around the bush', 'better late than never', 'by heart', 'go the extra mile',
  'in hot water', 'make ends meet', 'miss the boat', 'no pain no gain', 'off the hook', 'on cloud nine',
  "pull someone's leg", 'see eye to eye', 'sit on the fence', 'so far so good', 'speak of the devil',
  'time flies', 'up in the air', 'wrap your head around', 'pain in the neck'
];

const PHRASAL_PARTICLES = new Set([
  'up', 'down', 'out', 'in', 'on', 'off', 'away', 'back', 'over', 'through', 'into', 'across', 'along', 'apart', 'around', 'forward', 'aside', 'by'
]);

const CLAUSE_MARKERS = [
  'as long as', 'even though', 'even if', 'in order to', 'so that', 'provided that', 'assuming that',
  'no matter how', 'no matter what', 'whether or not', 'when it comes to', 'as soon as', 'by the time',
  'on the other hand', 'as a result', 'in spite of', 'despite the fact that', 'not only', 'would rather',
  'had better', 'used to', 'be supposed to', 'supposed to'
];

const BASIC_A1_WORDS = new Set([
  'the', 'be', 'is', 'am', 'are', 'was', 'were', 'been', 'to', 'of', 'and', 'a', 'an', 'in', 'that',
  'have', 'has', 'had', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
  'my', 'your', 'his', 'its', 'our', 'their', 'this', 'these', 'those', 'for', 'not', 'on', 'with',
  'as', 'do', 'does', 'did', 'at', 'but', 'by', 'from', 'or', 'say', 'go', 'will', 'can', 'if', 'would',
  'what', 'all', 'get', 'make', 'know', 'time', 'year', 'good', 'new', 'day', 'man', 'see', 'come',
  'yes', 'no', 'one', 'two', 'three', 'up', 'out', 'so', 'about', 'who', 'into', 'just', 'like', 'now',
  'very', 'here', 'there', 'how', 'when', 'where', 'why', 'big', 'small', 'old', 'young', 'eat', 'drink'
]);

const CEFR_LEXICON = {
  C2: new Set(['ubiquitous', 'ephemeral', 'quintessential', 'juxtaposition', 'idiosyncrasy', 'paradigm', 'conundrum', 'meticulous', 'unprecedented', 'ostensibly', 'pragmatic', 'ambiguous', 'alleviate', 'corroborate', 'discrepancy', 'exacerbate', 'scrutinize', 'proliferation', 'unequivocal']),
  C1: new Set(['resilient', 'sustainable', 'inevitable', 'comprehensive', 'subtle', 'coherent', 'sophisticated', 'articulate', 'compelling', 'deteriorate', 'empirical', 'feasible', 'fluctuate', 'inherent', 'mitigate', 'notwithstanding', 'plausible', 'predominantly', 'subsequent', 'substantial', 'vulnerable', 'phenomenon', 'infrastructure', 'controversial', 'simultaneously', 'implication', 'collaborate', 'authentic', 'allocate']),
  B2: new Set(['significant', 'perspective', 'consequence', 'essential', 'efficient', 'strategy', 'approach', 'assumption', 'capacity', 'commitment', 'consistent', 'contribute', 'crucial', 'demonstrate', 'diverse', 'emphasize', 'enhance', 'establish', 'evaluate', 'evidence', 'factor', 'fundamental', 'generate', 'impact', 'implement', 'indicate', 'initial', 'innovative', 'integrate', 'interpret', 'investigate', 'maintain', 'obtain', 'perceive', 'potential', 'priority', 'relevant', 'require', 'retain', 'sufficient', 'transform', 'trigger']),
  B1: new Set(['experience', 'opportunity', 'environment', 'community', 'develop', 'improve', 'achieve', 'advantage', 'attitude', 'average', 'behavior', 'benefit', 'challenge', 'communicate', 'compare', 'confident', 'connect', 'consider', 'contain', 'continue', 'create', 'culture', 'decide', 'describe', 'determine', 'discover', 'discuss', 'education', 'effect', 'encourage', 'effort', 'expect', 'explain', 'express', 'familiar', 'feature', 'focus', 'function', 'global', 'independent', 'influence', 'involve', 'issue', 'manage', 'measure', 'method', 'natural', 'notice', 'organize', 'participate', 'perform', 'positive', 'prepare', 'prevent', 'process', 'produce', 'protect', 'provide', 'purpose', 'quality', 'realize', 'recognize', 'reduce', 'reflect', 'relationship', 'replace', 'represent', 'resource', 'respond', 'responsible', 'result', 'solution', 'support', 'survive', 'tradition', 'value', 'variety'])
};

function inferGrammarTag(term, fallbackPos = '') {
  const clean = String(term || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (!clean) return fallbackPos || 'Từ vựng';
  if (IDIOM_PATTERNS.some((id) => clean.includes(id))) return 'Idiom';
  if (CLAUSE_MARKERS.some((cm) => clean === cm || clean.startsWith(`${cm} `))) return 'Clause';
  const tokens = clean.split(' ');
  if (tokens.length >= 2 && tokens.length <= 4) {
    const second = tokens[1];
    const last = tokens[tokens.length - 1];
    if (TeleCore.GrammarHub?.isGenuinePhrasalVerb?.(tokens[0], second)) return 'Phrasal Verb';
    if (/^(make|take|pay|have|do|give|keep|break|catch|draw|find|get|go|hold|lose|play|put|raise|reach|run|set|tell)\b/.test(clean)) return 'Collocation';
    if (/^(the|a|an|this|that|my|our|their|his|her)\s+/.test(clean) || /(tion|ment|ness|ity|ship|ance|ence|ogy|ism)$/.test(last)) return 'Noun Phrase';
    if (/^(can|could|will|would|should|must|may|might|have|has|had|be|is|are|was|were)\s+/.test(clean)) return 'Verb Phrase';
    return 'Collocation';
  }
  if (tokens.length >= 5) return 'Clause';
  return fallbackPos || 'Từ vựng';
}

function estimateCefrLevel(term, langHint = '') {
  const rawStr = String(term || '').trim();
  const detectedLg = TeleCore.DeepDict?.detectWordLanguage
    ? TeleCore.DeepDict.detectWordLanguage(rawStr, langHint || '')
    : '';
  const normHint = TeleCore.Schema?.normalizeStudyLang ? TeleCore.Schema.normalizeStudyLang(detectedLg || langHint || 'en') : 'en';
  if (normHint !== 'en') {
    const coreHit = TeleCore.DeepDict?.lookupMultilangCoreEntry?.(rawStr, normHint);
    if (coreHit?.cefrLevel) return coreHit.cefrLevel;
    const stripped = rawStr.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
    if (normHint === 'zh' || /[一-鿿]/.test(stripped)) {
      if (stripped.length >= 4) return 'HSK 5';
      if (stripped.length === 3) return 'HSK 4';
      if (stripped.length === 2) return 'HSK 3';
      return 'HSK 2';
    }
    if (normHint === 'ko' || /[가-힯]/.test(stripped)) {
      if (/(적|성|화|율)$/.test(stripped) || stripped.length >= 5) return 'TOPIK 4';
      if (stripped.length >= 3) return 'TOPIK 3';
      return 'TOPIK 2';
    }
    if (normHint === 'ja' || /[぀-ヿ]/.test(stripped)) {
      const kj = (stripped.match(/[一-鿿]/g) || []).length;
      if (kj >= 3) return 'JLPT N2';
      if (kj === 2) return 'JLPT N3';
      if (kj === 1) return 'JLPT N4';
      return 'JLPT N5';
    }
    if (normHint === 'de') {
      if (stripped.length >= 12) return 'Goethe C1';
      if (stripped.length >= 9) return 'Goethe B2';
      if (stripped.length >= 6) return 'Goethe B1';
      return 'Goethe A2';
    }
  }
  const clean = rawStr.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
  if (!clean) return 'A2';
  if (IDIOM_PATTERNS.some((id) => clean.includes(id))) return 'B2';
  if (CLAUSE_MARKERS.some((cm) => clean.includes(cm))) return 'B1';
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    if (words.some((w) => CEFR_LEXICON.C2.has(w))) return 'C2';
    if (words.some((w) => CEFR_LEXICON.C1.has(w))) return 'C1';
    if (words.some((w) => CEFR_LEXICON.B2.has(w))) return 'B2';
    return 'B1';
  }
  const w = words[0];
  if (BASIC_A1_WORDS.has(w)) return 'A2';
  if (CEFR_LEXICON.C2.has(w)) return 'C2';
  if (CEFR_LEXICON.C1.has(w)) return 'C1';
  if (CEFR_LEXICON.B2.has(w)) return 'B2';
  if (CEFR_LEXICON.B1.has(w)) return 'B1';
  if (/(ification|ibility|ological|aneously|ominantly|istically|prudence|morphism)$/.test(w) || w.length >= 12) return 'C1';
  if (/(tion|sion|ment|ence|ance|tude|ship|ive|ous|able|ible|ize|ise|ify)$/.test(w) || w.length >= 9) return 'B2';
  if (w.length >= 6) return 'B1';
  return 'A2';
}

function stripHtmlTags(str) {
  return String(str || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 15000, maxRetries = 2) {
  return TeleCore.ErrorHandler.fetchApiWithRetry(url, options, {
    timeoutMs,
    maxRetries,
    baseDelayMs: 420,
    location: 'Dịch vụ API'
  });
}

async function quickTranslateSentence(text, targetLang = 'vi', sourceLang = 'auto') {
  const clean = String(text || '').trim();
  if (!clean) return '';
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sourceLang)}&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(clean)}`;
  const res = await fetchWithTimeout(url, {}, 12000);
  if (!res.ok) return '';
  const data = await res.json();
  const raw = Array.isArray(data?.[0]) ? data[0].map((p) => p?.[0] || '').join('').trim() : '';
  return targetLang === 'vi' && TeleCore.DeepDict?.sanitizeVietnameseGloss
    ? TeleCore.DeepDict.sanitizeVietnameseGloss(raw)
    : raw;
}

// Item 2: Ranked Everyday Dictionary Lookup + Vietnamese Spelling Sanitization + Typo Suggestion

let __teleBatchLaneActive = 0;
const __TELE_BATCH_MAX_CONCURRENCY = 2;
const __teleBatchLaneQueue = [];

function runInLowPriorityBatchLane(taskFn) {
  return new Promise((resolve, reject) => {
    const runNext = () => {
      if (__teleBatchLaneActive >= __TELE_BATCH_MAX_CONCURRENCY || __teleBatchLaneQueue.length === 0) return;
      const item = __teleBatchLaneQueue.shift();
      __teleBatchLaneActive++;
      Promise.resolve()
        .then(() => item.fn())
        .then(item.resolve, item.reject)
        .finally(() => {
          __teleBatchLaneActive = Math.max(0, __teleBatchLaneActive - 1);
          runNext();
        });
    };
    __teleBatchLaneQueue.push({ fn: taskFn, resolve, reject });
    runNext();
  });
}

async function fetchSecondaryWordTranslationFallback(queryStr, targetLang = 'vi', sourceLang = 'auto') {
  const q = String(queryStr || '').trim();
  if (!q) return '';
  const sl = sourceLang && sourceLang !== 'auto' ? sourceLang : 'en';
  const tl = targetLang || 'vi';
  // Secondary 1: clients5 dict-chrome-ex endpoint
  try {
    const u1 = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${encodeURIComponent(sourceLang || 'auto')}&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(q)}`;
    const r1 = await fetchWithTimeout(u1, {}, 5500, 0);
    if (r1.ok) {
      const j1 = await r1.json();
      const cand = Array.isArray(j1)
        ? (typeof j1[0] === 'string' ? j1[0] : (Array.isArray(j1[0]) ? j1[0][0] : ''))
        : (j1?.sentences?.[0]?.trans || '');
      const cleanCand = String(cand || '').trim();
      if (cleanCand && !TeleCore.DeepDict?.isEchoedUntranslated?.(cleanCand, q, tl)) {
        return TeleCore.DeepDict?.sanitizeVietnameseGloss ? TeleCore.DeepDict.sanitizeVietnameseGloss(cleanCand) : cleanCand;
      }
    }
  } catch {}
  // Secondary 2: MyMemory API
  try {
    const u2 = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(sl)}|${encodeURIComponent(tl)}`;
    const r2 = await fetchWithTimeout(u2, {}, 5500, 0);
    if (r2.ok) {
      const j2 = await r2.json();
      const cand2 = String(j2?.responseData?.translatedText || '').trim();
      if (cand2 && !/MYMEMORY WARNING/i.test(cand2) && !TeleCore.DeepDict?.isEchoedUntranslated?.(cand2, q, tl)) {
        return TeleCore.DeepDict?.sanitizeVietnameseGloss ? TeleCore.DeepDict.sanitizeVietnameseGloss(cand2) : cand2;
      }
    }
  } catch {}
  return '';
}

async function translateDictionaryRankedGTX(text, targetLang = 'vi', sourceLang = 'auto', context = '', grammarHint = '', cefrHint = '', selectedRaw = '') {
  const cleanQuery = String(text || '').trim();
  const rawToken = String(selectedRaw || cleanQuery).trim();
  if (!cleanQuery) {
    return { ok: true, translatedText: '', rankedGroups: [], usageNote: '', nuanceNote: '', fromCache: false };
  }
  const cleanCtx = String(context || '').replace(/\s+/g, ' ').trim();
  const cacheKey = normalizeCacheKey('dict_v55', targetLang, `${rawToken}::${cleanQuery}`, cleanCtx.slice(0, 90));
  const cached = await lruGet(cacheKey);
  if (cached) return { ...cached, fromCache: true };

  let didYouMean = TeleCore.DeepDict?.suggestSpellingFix?.(rawToken) || '';
  const effectiveQuery = didYouMean || cleanQuery;

  const sl = sourceLang || 'auto';
  let effectiveTarget = targetLang || 'vi';

  // Fast everyday lexicon check for high-polysemy words ("order", "book", "run", "right", "mean", etc.)
  const localLexHit = effectiveTarget === 'vi' && TeleCore.DeepDict?.lookupLocalInstantLexicon
    ? TeleCore.DeepDict.lookupLocalInstantLexicon(rawToken, sl !== 'auto' ? sl : 'en')
    : null;
  const everydayHit = (effectiveTarget === 'vi' && TeleCore.DeepDict?.resolveEverydayOverride
    ? TeleCore.DeepDict.resolveEverydayOverride(rawToken, effectiveQuery, cleanCtx, sl !== 'auto' ? sl : '')
    : null) || (localLexHit ? {
      cefrLevel: localLexHit.cefrLevel,
      phonetic: localLexHit.phonetic,
      primaryMeaning: localLexHit.meaning,
      pos: localLexHit.pos,
      rankedGroups: localLexHit.rankedGroups || [{ pos: localLexHit.pos || 'Từ vựng', meanings: [localLexHit.meaning], topSynonyms: [] }]
    } : null);

  const buildGtxUrl = (tlCode, qStr) =>
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(tlCode)}&hl=vi&dt=t&dt=bd&dt=at&dt=md&dt=ex&dt=rm&q=${encodeURIComponent(qStr)}`;

  const shouldTranslateContext = cleanCtx.length > rawToken.length + 3 && cleanCtx.length <= 280;
  let res = null;
  let contextTranslated = '';
  let data = null;
  try {
    [res, contextTranslated] = await Promise.all([
      fetchWithTimeout(buildGtxUrl(effectiveTarget, effectiveQuery), {}, 8500),
      shouldTranslateContext ? quickTranslateSentence(cleanCtx, effectiveTarget, sl).catch(() => '') : Promise.resolve('')
    ]);
    if (res && res.ok) {
      data = await res.json();
    }
  } catch {}

  if (!data) {
    const secMeaning = everydayHit ? '' : await fetchSecondaryWordTranslationFallback(effectiveQuery, effectiveTarget, sl);
    if (everydayHit || secMeaning) {
      const fbMeaning = everydayHit?.primaryMeaning || secMeaning;
      const fbPos = everydayHit?.pos || 'Từ vựng';
      const fbCefr = cefrHint || everydayHit?.cefrLevel || estimateCefrLevel(effectiveQuery, sl !== 'auto' ? sl : 'en');
      const fbPayload = {
        ok: true,
        translatedText: fbMeaning,
        phonetic: everydayHit?.phonetic || '',
        pos: fbPos,
        grammarTag: grammarHint || inferGrammarTag(effectiveQuery, fbPos),
        cefrLevel: fbCefr,
        rankedGroups: everydayHit?.rankedGroups || [{ pos: fbPos, maxScore: 5, totalScore: 5, meanings: [fbMeaning], topSynonyms: [] }],
        nuanceNote: '',
        contextTranslated: '',
        didYouMean: didYouMean || '',
        detectedLang: sl !== 'auto' ? sl : 'en',
        effectiveTargetLang: effectiveTarget,
        fromCache: false,
        fromLocalOrSecondary: true
      };
      await lruSet(cacheKey, fbPayload);
      return fbPayload;
    }
    throw new Error(`Lỗi kết nối dịch thuật (${res?.status || 'offline'})`);
  }
  const rawDetected = String(data?.[2] || '').toLowerCase();
  const normTargetBase = String(effectiveTarget).toLowerCase().split('-')[0];

  if (sl === 'auto' && rawDetected && rawDetected.split('-')[0] === normTargetBase && !everydayHit) {
    effectiveTarget = normTargetBase === 'vi' ? 'en' : 'vi';
    const [res2, ctx2] = await Promise.all([
      fetchWithTimeout(buildGtxUrl(effectiveTarget, effectiveQuery), {}, 12000),
      shouldTranslateContext ? quickTranslateSentence(cleanCtx, effectiveTarget, sl).catch(() => '') : Promise.resolve('')
    ]);
    if (res2.ok) {
      data = await res2.json();
      contextTranslated = ctx2;
    }
  }

  let neuralTranslated = Array.isArray(data?.[0])
    ? data[0].map((part) => part?.[0] || '').join('').trim()
    : '';
  if (effectiveTarget === 'vi' && TeleCore.DeepDict?.sanitizeVietnameseGloss) {
    neuralTranslated = TeleCore.DeepDict.sanitizeVietnameseGloss(neuralTranslated);
  }

  // If single English word was echoed back untranslated, check Datamuse spell suggestion!
  if (
    !didYouMean &&
    !everydayHit &&
    !effectiveQuery.includes(' ') &&
    /^[a-zA-Z]{4,24}$/.test(effectiveQuery) &&
    (!Array.isArray(data?.[1]) || data[1].length === 0) &&
    neuralTranslated.toLowerCase() === effectiveQuery.toLowerCase()
  ) {
    try {
      const sugRes = await fetchWithTimeout(`https://api.datamuse.com/sug?s=${encodeURIComponent(effectiveQuery.toLowerCase())}&max=3`, {}, 2500, 0);
      if (sugRes.ok) {
        const sugs = await sugRes.json();
        const bestSug = sugs?.find((s) => s?.word && s.word.toLowerCase() !== effectiveQuery.toLowerCase() && !s.word.includes(' '));
        if (bestSug?.word) {
          didYouMean = bestSug.word;
          const fixedRes = await fetchWithTimeout(buildGtxUrl(effectiveTarget, didYouMean), {}, 6000, 0);
          if (fixedRes.ok) {
            data = await fixedRes.json();
            neuralTranslated = Array.isArray(data?.[0])
              ? data[0].map((part) => part?.[0] || '').join('').trim()
              : neuralTranslated;
            if (effectiveTarget === 'vi' && TeleCore.DeepDict?.sanitizeVietnameseGloss) {
              neuralTranslated = TeleCore.DeepDict.sanitizeVietnameseGloss(neuralTranslated);
            }
          }
        }
      }
    } catch {}
  }

  let phonetic = everydayHit?.phonetic || '';
  if (!phonetic && Array.isArray(data?.[0])) {
    for (const part of data[0]) {
      if (part?.[3]) {
        phonetic = part[3];
        break;
      }
    }
  }

  const rankedGroups = [];
  let topCollocations = [];

  if (everydayHit && effectiveTarget === 'vi') {
    for (const g of everydayHit.rankedGroups || []) {
      rankedGroups.push({
        pos: g.pos,
        maxScore: 10,
        totalScore: 10,
        meanings: g.meanings,
        topSynonyms: []
      });
    }
  }

  if (Array.isArray(data?.[1]) && data[1].length > 0) {
    for (const block of data[1]) {
      const rawPos = String(block?.[0] || '').toLowerCase().trim();
      const posLabel = POS_VN_MAP[rawPos] || rawPos || 'Từ vựng';
      if (everydayHit && rankedGroups.some((g) => g.pos === posLabel)) continue;

      const detailedEntries = Array.isArray(block?.[2]) ? block[2] : [];
      let maxScore = 0;
      let totalScore = 0;
      const scoredMeanings = [];

      if (detailedEntries.length > 0) {
        detailedEntries.forEach((item, entryIdx) => {
          const rawGloss = String(item?.[0] || '').trim();
          const wordMeaning = effectiveTarget === 'vi' && TeleCore.DeepDict?.sanitizeVietnameseGloss
            ? TeleCore.DeepDict.sanitizeVietnameseGloss(rawGloss)
            : rawGloss;
          if (!wordMeaning) return;
          const reverseWords = Array.isArray(item?.[1]) ? item[1].slice(0, 3) : [];
          const orderWeight = Math.max(0.02, 0.42 - entryIdx * 0.06);
          const rawFreq = typeof item?.[3] === 'number' ? item[3] : 0;
          const exactPrimaryBoost = (neuralTranslated && wordMeaning.toLowerCase() === neuralTranslated.toLowerCase()) ? 2.5 : 0;
          const freqScore = exactPrimaryBoost + rawFreq + orderWeight;
          if (freqScore > maxScore) maxScore = freqScore;
          totalScore += freqScore;
          scoredMeanings.push({ meaning: wordMeaning, synonyms: reverseWords, score: freqScore });
        });
        scoredMeanings.sort((a, b) => b.score - a.score);
      } else if (Array.isArray(block?.[1])) {
        block[1].slice(0, 5).forEach((m, idx) => {
          const cleanM = effectiveTarget === 'vi' && TeleCore.DeepDict?.sanitizeVietnameseGloss
            ? TeleCore.DeepDict.sanitizeVietnameseGloss(String(m))
            : String(m);
          const s = Math.max(0.01, 0.25 - idx * 0.04);
          if (s > maxScore) maxScore = s;
          scoredMeanings.push({ meaning: cleanM, synonyms: [], score: s });
        });
      }

      const cleanedList = effectiveTarget === 'vi' && TeleCore.DeepDict?.cleanAndRankMeaningsList
        ? TeleCore.DeepDict.cleanAndRankMeaningsList(scoredMeanings.map((m) => m.meaning), neuralTranslated)
        : scoredMeanings.slice(0, 4).map((m) => m.meaning);

      if (cleanedList.length > 0) {
        rankedGroups.push({
          pos: posLabel,
          maxScore,
          totalScore,
          meanings: cleanedList,
          topSynonyms: scoredMeanings[0]?.synonyms || []
        });
      }
    }
    if (!everydayHit) {
      rankedGroups.sort((a, b) => b.maxScore - a.maxScore || b.totalScore - a.totalScore);
    }
    if (rankedGroups[0]?.topSynonyms?.length) {
      topCollocations = rankedGroups[0].topSynonyms;
    }
  }

  if (rankedGroups.length === 0 && Array.isArray(data?.[5]) && data[5].length > 0) {
    const altSet = [];
    for (const seg of data[5]) {
      const candidates = Array.isArray(seg?.[2]) ? seg[2] : [];
      for (const cand of candidates) {
        const rawTxt = String(cand?.[0] || '').trim();
        const txt = effectiveTarget === 'vi' && TeleCore.DeepDict?.sanitizeVietnameseGloss
          ? TeleCore.DeepDict.sanitizeVietnameseGloss(rawTxt)
          : rawTxt;
        if (txt && !altSet.some((x) => x.toLowerCase() === txt.toLowerCase())) altSet.push(txt);
      }
    }
    const cleanedAlt = effectiveTarget === 'vi' && TeleCore.DeepDict?.cleanAndRankMeaningsList
      ? TeleCore.DeepDict.cleanAndRankMeaningsList(altSet, neuralTranslated)
      : altSet.slice(0, 4);
    if (cleanedAlt.length > 0) {
      rankedGroups.push({
        pos: effectiveQuery.includes(' ') ? 'Cụm từ' : 'Nghĩa thông dụng',
        maxScore: 1,
        totalScore: 1,
        meanings: cleanedAlt,
        topSynonyms: []
      });
    }
  }

  if (rankedGroups.length === 0 && neuralTranslated) {
    rankedGroups.push({
      pos: effectiveQuery.includes(' ') ? 'Cụm từ' : 'Nghĩa thông dụng',
      maxScore: 1,
      totalScore: 1,
      meanings: [neuralTranslated],
      topSynonyms: []
    });
  }

  // Choose primary meaning: Everyday contextual override > natural neural primary / top ranked everyday gloss
  const primaryGroup = rankedGroups[0] || { pos: '', meanings: [neuralTranslated] };
  let primaryMeaning = everydayHit?.primaryMeaning || '';
  if (!primaryMeaning) {
    if (neuralTranslated && neuralTranslated.toLowerCase() !== effectiveQuery.toLowerCase()) {
      const topGroupMeaning = primaryGroup.meanings?.[0] || '';
      primaryMeaning = topGroupMeaning && topGroupMeaning.toLowerCase() !== neuralTranslated.toLowerCase()
        ? `${neuralTranslated}${rankedGroups.length > 0 && topGroupMeaning ? ` (${topGroupMeaning})` : ''}`
        : (topGroupMeaning || neuralTranslated);
      // Avoid redundant "đặt hàng (đặt hàng)" or overly long strings
      if (topGroupMeaning && neuralTranslated.toLowerCase().includes(topGroupMeaning.toLowerCase())) {
        primaryMeaning = neuralTranslated;
      } else if (topGroupMeaning && topGroupMeaning.toLowerCase().includes(neuralTranslated.toLowerCase())) {
        primaryMeaning = topGroupMeaning;
      }
    } else {
      const candFb = primaryGroup.meanings?.[0] || neuralTranslated || '';
      if (TeleCore.DeepDict?.isEchoedUntranslated?.(candFb, effectiveQuery, effectiveTarget)) {
        const secTry = await fetchSecondaryWordTranslationFallback(effectiveQuery, effectiveTarget, sl);
        primaryMeaning = secTry || localLexHit?.meaning || '';
      } else {
        primaryMeaning = candFb;
      }
    }
  }

  const primaryPos = everydayHit?.pos || primaryGroup.pos || '';
  const grammarTag = grammarHint || inferGrammarTag(effectiveQuery, primaryPos);
  const detectedBaseForLv = normalizeBaseLangTagBg(rawDetected || sl);
  const cefrLevel = cefrHint || everydayHit?.cefrLevel || estimateCefrLevel(effectiveQuery, detectedBaseForLv);

  const nuanceParts = [];
  if (grammarTag === 'Phrasal Verb') {
    nuanceParts.push('Cụm động từ (Phrasal Verb): nghĩa kết hợp khác với động từ gốc đơn lẻ; rất phổ biến trong giao tiếp tự nhiên.');
  } else if (grammarTag === 'Idiom') {
    nuanceParts.push('Thành ngữ (Idiom): mang nghĩa bóng giàu hình ảnh, giúp diễn đạt tự nhiên như người bản xứ.');
  } else if (grammarTag === 'Collocation') {
    nuanceParts.push('Cụm kết hợp từ tự nhiên (Collocation): ghi nhớ nguyên cụm giúp nói và viết chuẩn xác hơn.');
  } else if (primaryPos && POS_USAGE_HINTS[primaryPos]) {
    nuanceParts.push(POS_USAGE_HINTS[primaryPos]);
  }
  if (topCollocations.length > 0) {
    nuanceParts.push(`Từ đồng nghĩa / liên quan: ${topCollocations.join(', ')}.`);
  }

  const nuanceNote = nuanceParts.join('\n');
  const payload = {
    ok: true,
    translatedText: primaryMeaning,
    phonetic,
    pos: primaryPos || grammarTag,
    grammarTag,
    cefrLevel,
    rankedGroups,
    usageNote: nuanceNote,
    nuanceNote,
    contextTranslated,
    didYouMean,
    detectedLang: data?.[2] || sl,
    effectiveTargetLang: effectiveTarget,
    fromCache: false
  };

  await lruSet(cacheKey, payload);
  return payload;
}

function localSentenceBreakdown(sentence) {
  const clean = String(sentence || '').replace(/\s+/g, ' ').trim();
  const lower = clean.toLowerCase();
  let sentenceType = 'Câu đơn (Simple Sentence)';
  const subordinating = ['although', 'though', 'even though', 'because', 'since', 'unless', 'while', 'whereas', 'whenever', 'if ', 'whether', 'who ', 'which ', 'that ', 'whose ', 'where ', 'as soon as', 'so that', 'as long as'];
  const coordinating = [', and ', ', but ', ', so ', ', yet ', ', or ', '; however', '; therefore'];
  const hasSub = subordinating.some((m) => lower.includes(m));
  const hasCoord = coordinating.some((m) => lower.includes(m));
  if (hasSub && hasCoord) sentenceType = 'Câu phức hợp (Compound-Complex Sentence)';
  else if (hasSub) sentenceType = 'Câu phức (Complex Sentence — Mệnh đề chính + Mệnh đề phụ thuộc)';
  else if (hasCoord) sentenceType = 'Câu ghép (Compound Sentence — Liên kết các mệnh đề độc lập)';

  const grammarNotes = [];
  if (/\b(is|are|was|were|been|being)\s+\w+(ed|en|wn|lt|pt)\b/i.test(clean)) {
    grammarNotes.push('Thể bị động (Passive Voice: be + V3/ed) nhấn mạnh đối tượng chịu tác động.');
  }
  if (/\b(have|has|had)\s+(been\s+)?\w+(ed|en|ing)\b/i.test(clean)) {
    grammarNotes.push('Cấu trúc Hoàn thành (Perfect Aspect) liên kết hành động quá khứ với hiện tại.');
  }
  if (/\b(would|could|should|might|must)\s+have\s+\w+/i.test(clean)) {
    grammarNotes.push('Động từ khuyết thiếu hoàn thành (Modal + have + V3) diễn tả giả định hoặc suy luận quá khứ.');
  }
  if (/\b(in order to|so as to|to\s+[a-z]{3,})\b/i.test(clean)) {
    grammarNotes.push('Cụm nguyên mẫu có "to" (To-Infinitive Phrase).');
  }
  if (/\b(if|unless|provided that|as long as)\b/i.test(clean)) {
    grammarNotes.push('Mệnh đề điều kiện (Conditional Clause) nêu giả thiết và hệ quả.');
  }
  if (grammarNotes.length === 0) {
    grammarNotes.push('Cấu trúc chủ–vị trực tiếp (S + V + O/Complement) truyền tải thông tin rõ ràng.');
  }

  const chunks = [];
  for (const idiom of IDIOM_PATTERNS) {
    if (lower.includes(idiom)) chunks.push({ phrase: idiom, tag: 'Idiom', cefr: 'B2' });
  }
  for (const marker of CLAUSE_MARKERS) {
    if (lower.includes(marker)) chunks.push({ phrase: marker, tag: 'Clause Connector', cefr: 'B1' });
  }
  const words = clean.split(/\s+/);
  for (let i = 0; i < words.length - 1; i++) {
    const w1 = words[i].replace(/[^\p{L}']/gu, '');
    const w2 = words[i + 1].replace(/[^\p{L}]/gu, '');
    // Strictly validate genuine phrasal verb stems — NEVER misclassify "country in", "here in", "it out"!
    if (TeleCore.GrammarHub?.isGenuinePhrasalVerb?.(w1, w2)) {
      const candidate = `${w1} ${w2}`;
      if (!chunks.some((c) => c.phrase.toLowerCase() === candidate.toLowerCase())) {
        chunks.push({ phrase: candidate, tag: 'Phrasal Verb', cefr: 'B1' });
      }
    }
  }
  for (const rawW of words) {
    const cleanW = rawW.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
    if (cleanW.length >= 6 && !BASIC_A1_WORDS.has(cleanW.toLowerCase())) {
      const lvl = estimateCefrLevel(cleanW);
      if ((lvl === 'B2' || lvl === 'C1' || lvl === 'C2') && chunks.length < 6) {
        if (!chunks.some((c) => c.phrase.toLowerCase().includes(cleanW.toLowerCase()))) {
          chunks.push({ phrase: cleanW, tag: 'Key Term', cefr: lvl });
        }
      }
    }
  }
  return { sentenceType, grammarNotes, chunks: chunks.slice(0, 6) };
}

// Item 3: Strictly Focused Grammar Analysis for `selectedText` (with opt-in `scope === 'sentence'`)
async function analyzeGrammarAndStructure(text, context = '', targetLang = 'vi', forceAI = false, scope = 'auto', selectedText = '') {
  const cleanSelected = String(selectedText || text || '').replace(/\s+/g, ' ').trim();
  const cleanContext = String(context || cleanSelected).replace(/\s+/g, ' ').trim();
  if (!cleanSelected) return { ok: false, error: 'Không có văn bản để phân tích.' };

  const selWordCount = cleanSelected.split(/\s+/).filter(Boolean).length;
  const effectiveScope = scope === 'selection' || scope === 'sentence'
    ? scope
    : (selWordCount <= 7 && !/[.!?]$/.test(cleanSelected) ? 'selection' : 'sentence');

  const cacheKey = normalizeCacheKey(
    forceAI ? `gram_ai_${effectiveScope}` : `gram_${effectiveScope}`,
    targetLang,
    cleanSelected,
    cleanContext.slice(0, 90)
  );
  const cached = await lruGet(cacheKey);
  if (cached) return { ...cached, fromCache: true };

  if (effectiveScope === 'selection') {
    const dictRes = await translateDictionaryRankedGTX(cleanSelected, targetLang, 'auto', cleanContext, '', '', cleanSelected).catch(() => null);
    const localSel = TeleCore.GrammarHub.analyzeSelectionGrammarLocally(cleanSelected, cleanContext);

    let enrichedChunks = localSel.chunks || [];
    if (enrichedChunks.length > 0) {
      const chunkTrans = await translateBatchViaGTX(enrichedChunks.map((c) => c.phrase), targetLang).catch(() => ({ translations: [] }));
      enrichedChunks = enrichedChunks.map((c, idx) => ({
        ...c,
        meaning: c.meaning || chunkTrans?.translations?.[idx] || ''
      }));
    }

    let usedAI = false;
    let sentenceType = localSel.sentenceType;
    let structureFormula = localSel.structureFormula || '';
    let grammarNotes = localSel.grammarNotes || [];
    let posInContext = dictRes?.pos || '';
    let translated = dictRes?.translatedText || '';

    const aiStore = await TeleCore.Storage.safeStorageGet(['aiApiKey', 'aiFeatureEnabled']);
    const hasKey = Boolean(String(aiStore.aiApiKey || '').trim()) && aiStore.aiFeatureEnabled !== false;

    if (forceAI) {
      if (!hasKey) {
        throw new Error('Chưa cấu hình AI API Key. Hãy mở Popup -> Tab Cài đặt để nhập Gemini hoặc OpenAI API Key.');
      }
      const usrPrompt = TeleCore.AIPrompts.buildUserPromptFocusedGrammar({
        selectedText: cleanSelected,
        contextSentence: cleanContext,
        scope: 'selection'
      });
      const rawJson = await callAI(TeleCore.AIPrompts.SYSTEM_PROMPT_FOCUSED_GRAMMAR, usrPrompt, null, { jsonMode: true, timeoutMs: 15000 });
      const parsed = extractJsonObject(rawJson);
      usedAI = true;
      sentenceType = parsed.headlineVi || sentenceType;
      posInContext = parsed.posInContextVi || posInContext;
      structureFormula = parsed.structureFormula || structureFormula;
      if (parsed.meaningInContextVi) translated = parsed.meaningInContextVi;
      if (Array.isArray(parsed.grammarPointsVi) && parsed.grammarPointsVi.length > 0) {
        grammarNotes = parsed.grammarPointsVi;
      }
      if (Array.isArray(parsed.collocationsOrPatterns) && parsed.collocationsOrPatterns.length > 0) {
        enrichedChunks = parsed.collocationsOrPatterns;
      }
    }

    const result = {
      ok: true,
      scope: 'selection',
      usedAI,
      original: cleanSelected,
      translated,
      posInContext,
      sentenceType,
      structureFormula,
      grammarNotes,
      chunks: enrichedChunks,
      aiExplanation: '',
      fromCache: false
    };
    await lruSet(cacheKey, result);
    return result;
  }

  // Full sentence analysis (`effectiveScope === 'sentence'`)
  const targetSentence = cleanContext.length >= cleanSelected.length ? cleanContext : cleanSelected;
  const translated = await quickTranslateSentence(targetSentence, targetLang, 'auto').catch(() => '');
  const local = localSentenceBreakdown(targetSentence);
  let enrichedChunks = local.chunks;
  if (local.chunks.length > 0) {
    const chunkTrans = await translateBatchViaGTX(local.chunks.map((c) => c.phrase), targetLang).catch(() => ({ translations: [] }));
    enrichedChunks = local.chunks.map((c, idx) => ({
      ...c,
      meaning: chunkTrans?.translations?.[idx] || ''
    }));
  }

  let aiExplanation = '';
  let usedAI = false;
  if (forceAI) {
    const cfg = await TeleCore.Storage.safeStorageGet(['aiApiKey']);
    if ((cfg.aiApiKey || '').trim()) {
      const usrPrompt = TeleCore.AIPrompts.buildUserPromptFocusedGrammar({
        selectedText: targetSentence,
        contextSentence: targetSentence,
        scope: 'sentence'
      });
      const rawJson = await callAI(TeleCore.AIPrompts.SYSTEM_PROMPT_FOCUSED_GRAMMAR, usrPrompt, null, { jsonMode: true, timeoutMs: 16000 });
      const parsed = extractJsonObject(rawJson);
      usedAI = true;
      if (parsed.headlineVi) local.sentenceType = parsed.headlineVi;
      if (Array.isArray(parsed.grammarPointsVi) && parsed.grammarPointsVi.length > 0) {
        local.grammarNotes = parsed.grammarPointsVi;
      }
      if (Array.isArray(parsed.collocationsOrPatterns) && parsed.collocationsOrPatterns.length > 0) {
        enrichedChunks = parsed.collocationsOrPatterns;
      }
    } else {
      throw new Error('Chưa cấu hình AI API Key. Hãy nhập API Key trong Popup -> Tab Cài đặt.');
    }
  }

  const result = {
    ok: true,
    scope: 'sentence',
    usedAI,
    original: targetSentence,
    translated,
    sentenceType: local.sentenceType,
    grammarNotes: local.grammarNotes,
    chunks: enrichedChunks,
    aiExplanation,
    fromCache: false
  };
  await lruSet(cacheKey, result);
  return result;
}

function normalizeSubtitleCacheText(rawText) {
  return String(rawText || '')
    .replace(/\r?\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeBaseLangTagBg(rawCode) {
  const s = String(rawCode || '').trim().toLowerCase().replace(/_/g, '-');
  if (!s || s === 'auto' || s === 'und' || s === 'zxx') return '';
  const base = s.split('-')[0];
  if (base === 'cmn' || base === 'yue' || base === 'wuu' || base === 'zho' || base === 'chi') return 'zh';
  if (base === 'iw') return 'he';
  if (base === 'in') return 'id';
  if (base === 'ji') return 'yi';
  return base;
}

function normalizeGtxLangParamBg(rawCode, fallback = 'auto') {
  const s = String(rawCode || '').trim().replace(/_/g, '-');
  if (!s || s.toLowerCase() === 'auto') return fallback;
  const lower = s.toLowerCase();
  if (
    lower.startsWith('zh-hant') || lower === 'zh-tw' || lower === 'zh-hk' || lower === 'zh-mo' ||
    lower.startsWith('cmn-hant') || lower.startsWith('yue')
  ) return 'zh-TW';
  if (
    lower.startsWith('zh') || lower.startsWith('cmn') || lower.startsWith('wuu') ||
    lower === 'zho' || lower === 'chi'
  ) return 'zh-CN';
  return normalizeBaseLangTagBg(lower) || fallback;
}

async function translateSingleGuaranteed(itemText, targetLang = 'vi', sourceLang = 'auto') {
  const clean = normalizeSubtitleCacheText(itemText);
  if (!clean) return '';
  const sl = normalizeGtxLangParamBg(sourceLang, 'auto');
  const tl = normalizeGtxLangParamBg(targetLang, 'vi');
  if (sl !== 'auto' && normalizeBaseLangTagBg(sl) === normalizeBaseLangTagBg(tl)) {
    return '';
  }
  const memKey = `tr_single::${sl}->${tl}::${clean.toLowerCase()}`;
  const hit = await lruGet(memKey);
  if (hit && typeof hit === 'string') return hit;
  try {
    const single = await quickTranslateSentence(clean, tl, sl);
    const out = String(single || clean).replace(/\[\[#?TL_\d+#?\]\]/gi, '').trim() || clean;
    if (out && out !== clean) {
      await lruSet(memKey, out);
    }
    return out;
  } catch {
    return clean;
  }
}

async function translateItemsAligned(items, targetLang = 'vi', sourceLang = 'auto') {
  if (!Array.isArray(items) || items.length === 0) return [];
  const sl = normalizeGtxLangParamBg(sourceLang, 'auto');
  const tl = normalizeGtxLangParamBg(targetLang, 'vi');
  if (sl !== 'auto' && normalizeBaseLangTagBg(sl) === normalizeBaseLangTagBg(tl)) {
    return items.map(() => '');
  }
  if (items.length === 1) {
    return [await translateSingleGuaranteed(items[0], tl, sl)];
  }

  // Strict 1-to-1 Token-Anchored Batch Translation:
  // Every item i is prefixed with an invariant marker `[[#TL_i#]]` so GTX can never silently merge or shift cue indices.
  const taggedLines = items.map((line, idx) => `[[#TL_${idx}#]] ${line}`);
  const joinedPayload = taggedLines.join('\n');

  try {
    const rawTranslated = await quickTranslateSentence(joinedPayload, tl, sl);
    if (rawTranslated) {
      const extracted = new Array(items.length).fill('');
      const markerRegex = /\[\[\s*#?\s*TL_(\d+)\s*#?\s*\]\]/gi;
      const matches = Array.from(rawTranslated.matchAll(markerRegex));

      if (matches.length === items.length) {
        let allAligned = true;
        for (let k = 0; k < matches.length; k++) {
          const parsedIdx = Number(matches[k][1]);
          if (parsedIdx !== k) {
            allAligned = false;
            break;
          }
          const segStart = matches[k].index + matches[k][0].length;
          const segEnd = k + 1 < matches.length ? matches[k + 1].index : rawTranslated.length;
          const segText = rawTranslated
            .slice(segStart, segEnd)
            .replace(/\[\[\s*#?\s*TL_\d+\s*#?\s*\]\]/gi, '')
            .replace(/\s+/g, ' ')
            .trim();
          if (items[k] && !segText) {
            allAligned = false;
            break;
          }
          extracted[k] = segText;
        }
        if (allAligned && extracted.length === items.length) {
          return extracted;
        }
      }
    }
  } catch {}

  // Guaranteed Per-Item Fallback: if any token was altered/merged by the translator, translate each item independently!
  const fallbackOut = new Array(items.length);
  const PARALLEL_STEP = 4;
  for (let i = 0; i < items.length; i += PARALLEL_STEP) {
    const sub = items.slice(i, i + PARALLEL_STEP);
    const subDone = await Promise.all(sub.map((line) => translateSingleGuaranteed(line, tl, sl)));
    subDone.forEach((val, offset) => {
      fallbackOut[i + offset] = val;
    });
  }
  return fallbackOut;
}

async function translateBatchViaGTX(texts, targetLang = 'vi', sourceLang = 'auto') {
  if (!Array.isArray(texts) || texts.length === 0) return { ok: true, translations: [] };
  const sl = normalizeGtxLangParamBg(sourceLang, 'auto');
  const tl = normalizeGtxLangParamBg(targetLang, 'vi');
  if (sl !== 'auto' && normalizeBaseLangTagBg(sl) === normalizeBaseLangTagBg(tl)) {
    return { ok: true, skippedSameLang: true, translations: texts.map(() => '') };
  }
  const sanitized = texts.map((t) => normalizeSubtitleCacheText(t));
  const results = new Array(sanitized.length).fill('');
  const pendingIndices = [];

  for (let i = 0; i < sanitized.length; i++) {
    const line = sanitized[i];
    if (!line) {
      results[i] = '';
      continue;
    }
    const cacheKey = `tr_single::${sl}->${tl}::${line.toLowerCase()}`;
    const hit = await lruGet(cacheKey);
    if (hit && typeof hit === 'string') {
      results[i] = hit;
    } else {
      pendingIndices.push(i);
    }
  }

  if (pendingIndices.length === 0) {
    return { ok: true, translations: results };
  }

  const BATCH_CHAR_LIMIT = 1450;
  const MAX_ITEMS_PER_BUCKET = 14;
  const buckets = [];
  let currentBucket = [];
  let currentLen = 0;

  for (const origIdx of pendingIndices) {
    const line = sanitized[origIdx];
    if (
      currentBucket.length > 0 &&
      (currentLen + line.length + 16 > BATCH_CHAR_LIMIT || currentBucket.length >= MAX_ITEMS_PER_BUCKET)
    ) {
      buckets.push(currentBucket);
      currentBucket = [];
      currentLen = 0;
    }
    currentBucket.push({ origIdx, line });
    currentLen += line.length + 16;
  }
  if (currentBucket.length > 0) buckets.push(currentBucket);

  const CONCURRENCY = 3;
  for (let i = 0; i < buckets.length; i += CONCURRENCY) {
    const slice = buckets.slice(i, i + CONCURRENCY);
    const resolvedBuckets = await Promise.all(
      slice.map(async (bucket) => {
        const lines = bucket.map((b) => b.line);
        let aligned = await translateItemsAligned(lines, tl, sl);
        if (!Array.isArray(aligned) || aligned.length !== lines.length) {
          aligned = await Promise.all(lines.map((l) => translateSingleGuaranteed(l, tl, sl)));
        }
        return { bucket, aligned };
      })
    );

    for (const { bucket, aligned } of resolvedBuckets) {
      for (let k = 0; k < bucket.length; k++) {
        const { origIdx, line } = bucket[k];
        const tr = String(aligned[k] || '').trim() || (await translateSingleGuaranteed(line, tl, sl));
        results[origIdx] = tr;
        if (tr && tr !== line) {
          await lruSet(`tr_single::${sl}->${tl}::${line.toLowerCase()}`, tr);
        }
      }
    }
  }

  return { ok: true, translations: results };
}

// Pre-fetch & Batch Subtitle Translation keyed STRICTLY by normalizedCueText + sourceLang -> targetLang
async function prefetchVideoSubtitleBatch({ cues = [], targetLang = 'vi', sourceLang = 'auto' }) {
  if (!Array.isArray(cues) || cues.length === 0) {
    return { ok: true, translations: {}, byText: {} };
  }
  const sl = normalizeGtxLangParamBg(sourceLang, 'auto');
  const tl = normalizeGtxLangParamBg(targetLang, 'vi');
  if (sl !== 'auto' && normalizeBaseLangTagBg(sl) === normalizeBaseLangTagBg(tl)) {
    return { ok: true, skippedSameLang: true, translations: {}, byText: {} };
  }
  const translations = {};
  const byText = {};
  const missing = [];
  const seenMissingNorm = new Map();

  for (const item of cues) {
    const idx = Number(item?.index);
    const cleanTxt = normalizeSubtitleCacheText(item?.text || '');
    if (!cleanTxt) continue;
    const normLower = cleanTxt.toLowerCase();
    const key = `sub_txt::${sl}->${tl}::${normLower}`;
    const hit = await lruGet(key);
    if (hit && typeof hit === 'string') {
      if (!Number.isNaN(idx)) translations[idx] = hit;
      byText[normLower] = hit;
    } else if (seenMissingNorm.has(normLower)) {
      seenMissingNorm.get(normLower).indices.push(idx);
    } else {
      const entry = { indices: Number.isNaN(idx) ? [] : [idx], txt: cleanTxt, normLower, key };
      seenMissingNorm.set(normLower, entry);
      missing.push(entry);
    }
  }

  if (missing.length > 0) {
    const batchRes = await translateBatchViaGTX(missing.map((m) => m.txt), tl, sl);
    const arr = batchRes?.translations || [];
    for (let i = 0; i < missing.length; i++) {
      const tr = String(arr[i] || '').trim();
      if (tr) {
        byText[missing[i].normLower] = tr;
        for (const cIdx of missing[i].indices) {
          if (!Number.isNaN(cIdx)) translations[cIdx] = tr;
        }
        await lruSet(missing[i].key, tr);
      }
    }
  }
  return { ok: true, translations, byText };
}

function extractJsonObject(raw) {
  const txt = String(raw || '')
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  if (!txt) throw new Error('Phản hồi AI rỗng.');
  try {
    return JSON.parse(txt);
  } catch {
    const m = txt.match(/\{[\s\S]*\}/);
    if (m) {
      const cleaned = m[0].replace(/,\s*([}\]])/g, '$1');
      return JSON.parse(cleaned);
    }
    throw new Error('Không thể phân tích cú pháp JSON từ AI.');
  }
}

async function callAI(systemPrompt, userPrompt, overrideCfg = null, options = {}) {
  const stored = await TeleCore.Storage.safeStorageGet(['aiProvider', 'aiApiKey', 'aiModel', 'aiBaseUrl']);
  const cfg = overrideCfg ? { ...stored, ...overrideCfg } : stored;
  const apiKey = String(cfg.aiApiKey || '').trim();
  const maxPromptLen = Number(options.maxPromptLen) || 18000;
  userPrompt = TeleCore.Schema.sanitizeForAiPrompt(userPrompt, maxPromptLen);
  if (!apiKey) {
    throw new Error('Chưa có API Key AI. Hãy mở Popup -> Tab Cài đặt để nhập Gemini hoặc OpenAI API Key.');
  }
  const provider = cfg.aiProvider || 'gemini';
  const model = String(cfg.aiModel || '').trim() || (provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini');
  const jsonMode = Boolean(options.jsonMode);
  const timeoutMs = options.timeoutMs || 24000;

  if (provider === 'gemini') {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const generationConfig = { temperature: 0.2 };
    if (jsonMode) generationConfig.responseMimeType = 'application/json';
    const res = await fetchWithTimeout(
      endpoint,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig
        })
      },
      timeoutMs
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `Gemini API lỗi HTTP ${res.status}`);
    return (data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '').trim();
  }

  const baseUrl = String(cfg.aiBaseUrl || 'https://api.openai.com/v1').trim().replace(/\/+$/, '');
  const bodyObj = {
    model,
    temperature: 0.2,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ]
  };
  if (jsonMode) bodyObj.response_format = { type: 'json_object' };
  const res = await fetchWithTimeout(
    `${baseUrl}/chat/completions`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(bodyObj)
    },
    timeoutMs
  );
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `AI API lỗi HTTP ${res.status}`);
  return (data?.choices?.[0]?.message?.content || '').trim();
}

async function testAiConnection(overrideCfg = null) {
  const t0 = Date.now();
  const reply = await callAI('Reply with exact word OK.', 'Ping connection check.', overrideCfg, { timeoutMs: 12000 });
  return {
    ok: true,
    latencyMs: Date.now() - t0,
    reply: reply.slice(0, 40)
  };
}

function findBestCueForTerm(cues, term) {
  if (!Array.isArray(cues) || cues.length === 0 || !term) return null;
  const lower = String(term).toLowerCase();
  for (const c of cues) {
    if (String(c.text || '').toLowerCase().includes(lower)) {
      return { timestamp: Math.max(0, Math.floor(c.start || 0)), context: c.text };
    }
  }
  return null;
}

const BG_MULTILANG_CURATE_STOP = {
  zh: new Set(['的', '了', '着', '过', '吗', '呢', '吧', '啊', '哇', '哦', '呀', '我', '你', '您', '他', '她', '它', '我们', '你们', '他们', '这', '那', '这个', '那个', '这么', '那么', '什么', '怎么', '哪里', '是', '在', '有', '没有', '不', '没', '也', '都', '很', '太', '真', '就', '才', '还', '又', '再', '和', '跟', '把', '被', '给', '去', '来', '说', '听', '看', '吃', '喝', '好', '多', '少', '大', '小', '很多', '一点', '自己', '可以', '时候']),
  ko: new Set(['은', '는', '이', '가', '을', '를', '에', '에서', '도', '만', '와', '과', '하고', '의', '로', '으로', '나', '저', '너', '우리', '이거', '그거', '저거', '있다', '없다', '있어요', '없어요', '하다', '해요', '합니다', '되다', '이다', '너무', '아주', '정말', '진짜', '많이', '조금', '그리고', '하지만', '그래서']),
  ja: new Set(['は', 'が', 'を', 'に', 'で', 'と', 'も', 'の', 'へ', 'や', 'か', 'ね', 'よ', 'な', 'から', 'まで', 'だけ', 'て', 'た', 'だ', 'です', 'ます', 'ました', 'ない', 'する', 'した', 'いる', 'ある', 'これ', 'それ', 'あれ', 'この', 'その', 'あの', '私', '僕', 'あなた', 'とても', 'すごく']),
  de: new Set(['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einer', 'einem', 'einen', 'und', 'oder', 'aber', 'nicht', 'kein', 'keine', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sich', 'ist', 'sind', 'war', 'haben', 'hat', 'werden', 'wird', 'kann', 'muss', 'mit', 'auf', 'für', 'von', 'zu', 'im', 'am', 'an', 'in', 'aus', 'bei', 'nach', 'über', 'auch', 'noch', 'schon', 'sehr', 'nur', 'wie', 'was', 'wenn', 'weil', 'dass'])
};

function detectTranscriptStudyLangBg(cues = [], fallbackLang = 'en') {
  const sample = (Array.isArray(cues) ? cues.slice(0, 24) : []).map((c) => c?.text || '').join(' ');
  if (/[぀-ヿ]/.test(sample)) return 'ja';
  if (/[가-힯]/.test(sample)) return 'ko';
  if (/[一-鿿]/.test(sample)) return fallbackLang === 'ja' ? 'ja' : 'zh';
  if (/[ßäöüÄÖÜ]/.test(sample) || /\b(und|nicht|ist|wir|mit|für|eine|der|die|das)\b/i.test(sample)) return 'de';
  return TeleCore.Schema?.normalizeStudyLang ? TeleCore.Schema.normalizeStudyLang(fallbackLang) : 'en';
}

function segmentLineForCurateBg(line, langId) {
  if ((langId === 'zh' || langId === 'ja') && typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    try {
      const seg = new Intl.Segmenter(langId, { granularity: 'word' });
      return Array.from(seg.segment(line), (p) => (p.isWordLike ? p.segment.trim() : '')).filter(Boolean);
    } catch {}
  }
  if (langId === 'zh') {
    return line.match(/[一-鿿]{2,4}/g) || [];
  }
  return line.split(/\s+/).map((t) => t.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')).filter(Boolean);
}

async function buildLocalFallbackDigest(title, cues, targetLang = 'vi', maxPhrases = 7, opts = {}) {
  const safeCues = Array.isArray(cues) ? cues : [];
  const videoLang = detectTranscriptStudyLangBg(safeCues, opts.videoLang || 'en');
  const filterKey = TeleCore.Schema?.normalizeVideoFilterKey
    ? TeleCore.Schema.normalizeVideoFilterKey(opts.cefrFilter || 'A2')
    : (opts.cefrFilter || 'A2');
  const minRank = TeleCore.Schema?.filterKeyToMinRank
    ? TeleCore.Schema.filterKeyToMinRank(filterKey)
    : 1;
  const scaleMeta = TeleCore.Schema?.getLevelScaleForLang
    ? TeleCore.Schema.getLevelScaleForLang(videoLang)
    : { nameVi: 'Tiếng Anh', scaleName: 'CEFR' };

  const sampleSentences = [];
  if (safeCues.length > 0) {
    const minLineLen = (videoLang === 'zh' || videoLang === 'ja') ? 7 : 16;
    const step = Math.max(1, Math.floor(safeCues.length / 5));
    for (let i = 0; i < safeCues.length && sampleSentences.length < 5; i += step) {
      if ((safeCues[i]?.text || '').trim().length >= minLineLen) sampleSentences.push(safeCues[i].text);
    }
  }
  const translatedBullets = sampleSentences.length > 0
    ? (await translateBatchViaGTX(sampleSentences, targetLang, videoLang)).translations
    : ['Video hiện chưa có phụ đề để trích xuất nội dung chi tiết.'];

  const seen = new Set();
  const allCandidates = [];

  if (videoLang === 'en') {
    for (const cue of safeCues) {
      const line = String(cue.text || '').trim();
      const lower = line.toLowerCase();
      for (const idm of IDIOM_PATTERNS) {
        if (lower.includes(idm) && !seen.has(idm)) {
          seen.add(idm);
          allCandidates.push({ word: idm, grammarTag: 'Idiom', cefrLevel: 'B2', rank: 3, context: line, timestamp: Math.max(0, Math.floor(cue.start || 0)) });
        }
      }
      const tokens = line.split(/\s+/);
      for (let i = 0; i < tokens.length - 1 && allCandidates.length < 24; i++) {
        const w1 = tokens[i].replace(/[^\p{L}]/gu, '');
        const w2 = tokens[i + 1].replace(/[^\p{L}]/gu, '');
        if (TeleCore.GrammarHub?.isGenuinePhrasalVerb?.(w1, w2)) {
          const phr = `${w1} ${w2}`;
          const key = phr.toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            allCandidates.push({ word: phr, grammarTag: 'Phrasal Verb', cefrLevel: 'B1', rank: 2, context: line, timestamp: Math.max(0, Math.floor(cue.start || 0)) });
          }
        }
      }
      for (const rawTok of tokens) {
        if (allCandidates.length >= 28) break;
        const cleanW = rawTok.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
        const key = cleanW.toLowerCase();
        if (cleanW.length >= 5 && !seen.has(key) && !BASIC_A1_WORDS.has(key)) {
          const lvl = estimateCefrLevel(cleanW, 'en');
          const rk = TeleCore.Schema?.levelBadgeToUnifiedRank ? TeleCore.Schema.levelBadgeToUnifiedRank(lvl, 'en') : 2;
          seen.add(key);
          allCandidates.push({ word: cleanW, grammarTag: 'Vocabulary', cefrLevel: lvl, rank: rk, context: line, timestamp: Math.max(0, Math.floor(cue.start || 0)) });
        }
      }
    }
  } else {
    const stopSet = BG_MULTILANG_CURATE_STOP[videoLang] || new Set();
    for (const cue of safeCues) {
      if (allCandidates.length >= 32) break;
      const line = String(cue.text || '').trim();
      if (!line) continue;
      const tokens = segmentLineForCurateBg(line, videoLang);
      for (const rawTok of tokens) {
        if (allCandidates.length >= 32) break;
        let cleanW = rawTok.trim();
        if (!cleanW || stopSet.has(cleanW.toLowerCase())) continue;
        if (videoLang === 'zh' && (!/^[一-鿿]{2,6}$/.test(cleanW) || stopSet.has(cleanW))) continue;
        if (videoLang === 'ko') {
          if (!/[가-힯]/.test(cleanW) || cleanW.length < 2) continue;
          const stem = cleanW.replace(/(은|는|이|가|을|를|에서|에게|부터|까지|처럼|보다|으로|로|도|만|의|와|과)$/, '');
          if (stem.length >= 2) cleanW = stem;
          if (stopSet.has(cleanW)) continue;
        }
        if (videoLang === 'ja' && (!/[぀-ヿ一-鿿]/.test(cleanW) || cleanW.length < 2 || /^[぀-ゟ]{1,2}$/.test(cleanW))) continue;
        if (videoLang === 'de' && (cleanW.length < 5 || stopSet.has(cleanW.toLowerCase()))) continue;

        const key = cleanW.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        const coreHit = TeleCore.DeepDict?.lookupMultilangCoreEntry?.(cleanW, videoLang);
        const lvl = coreHit?.cefrLevel || estimateCefrLevel(cleanW, videoLang);
        const rk = TeleCore.Schema?.levelBadgeToUnifiedRank ? TeleCore.Schema.levelBadgeToUnifiedRank(lvl, videoLang) : 2;
        allCandidates.push({
          word: cleanW,
          phonetic: coreHit?.phonetic || '',
          preMeaning: coreHit?.meaning || '',
          grammarTag: coreHit?.pos || (cleanW.length >= 4 && videoLang === 'zh' ? 'Thành ngữ / Cụm từ' : 'Từ trọng tâm'),
          cefrLevel: lvl,
          rank: rk,
          context: line,
          timestamp: Math.max(0, Math.floor(cue.start || 0))
        });
      }
    }
  }

  let matchedByLevel = minRank > 0
    ? allCandidates.filter((c) => (c.rank || 2) >= minRank)
    : [...allCandidates];
  if (matchedByLevel.length < Math.min(5, allCandidates.length)) {
    const pickedKeys = new Set(matchedByLevel.map((c) => c.word.toLowerCase()));
    const fallbackSorted = [...allCandidates]
      .filter((c) => !pickedKeys.has(c.word.toLowerCase()))
      .sort((a, b) => (b.rank || 1) - (a.rank || 1));
    matchedByLevel = [...matchedByLevel, ...fallbackSorted];
  }

  const topItems = matchedByLevel.slice(0, maxPhrases);
  const needTransIdx = [];
  const needTransWords = [];
  topItems.forEach((it, idx) => {
    if (!it.preMeaning) {
      needTransIdx.push(idx);
      needTransWords.push(it.word);
    }
  });
  const transBatch = needTransWords.length > 0
    ? await translateBatchViaGTX(needTransWords, targetLang, videoLang)
    : { translations: [] };
  const resolvedMeanings = new Map();
  needTransIdx.forEach((origIdx, batchOffset) => {
    resolvedMeanings.set(origIdx, transBatch.translations?.[batchOffset] || '');
  });

  const keyPhrases = topItems.map((item, idx) => ({
    lang: videoLang,
    word: item.word,
    phonetic: item.phonetic || '',
    grammarTag: item.grammarTag,
    cefrLevel: TeleCore.Schema?.normalizeSavedLevelForLang
      ? TeleCore.Schema.normalizeSavedLevelForLang(item.cefrLevel, videoLang)
      : item.cefrLevel,
    translation: item.preMeaning || resolvedMeanings.get(idx) || item.word,
    nuanceNote: `Trích xuất theo thang ${scaleMeta.scaleName} từ video «${title || 'YouTube'}»`,
    context: item.context,
    timestamp: item.timestamp
  }));

  return {
    ok: true,
    usedAI: false,
    lang: videoLang,
    notice: `Đang lọc thông minh ${keyPhrases.length} từ/cụm ${scaleMeta.nameVi} (thang ${scaleMeta.scaleName}). Nhập AI API Key trong Cài đặt để bật AI phân tích sâu.`,
    summaryBullets: translatedBullets.filter(Boolean),
    keyPhrases
  };
}

async function generateAiVideoDigest({ title, transcript, cues = [], targetLang = 'vi', videoLang = '', cefrFilter = 'A2', strictSessionLimit = true }) {
  const store = await TeleCore.Storage.safeStorageGet(['aiApiKey', 'aiFeatureEnabled', 'userLearningProfile', 'cefrFilter', 'cefrFilterByLang']);
  const profile = TeleCore.Schema.ensureValidProfile(store.userLearningProfile);
  const resolvedLang = detectTranscriptStudyLangBg(cues, videoLang || profile.studyLanguage || 'en');
  const resolvedFilter = TeleCore.Schema?.normalizeVideoFilterKey
    ? TeleCore.Schema.normalizeVideoFilterKey(cefrFilter || store.cefrFilterByLang?.[resolvedLang] || store.cefrFilter || 'A2')
    : (cefrFilter || 'A2');
  const filterChipLabel = TeleCore.Schema?.formatHudLevelChipLabel
    ? TeleCore.Schema.formatHudLevelChipLabel(resolvedFilter, resolvedLang)
    : resolvedFilter;
  const cacheKey = normalizeCacheKey('digest_v3', `${resolvedLang}:${resolvedFilter}->${targetLang}`, title || transcript.slice(0, 120), String(cues.length));
  const cached = await lruGet(cacheKey);
  if (cached) return { ...cached, fromCache: true };

  const hasKey = Boolean(String(store.aiApiKey || '').trim());
  if (!hasKey || store.aiFeatureEnabled === false) {
    return buildLocalFallbackDigest(title, cues, targetLang, strictSessionLimit ? 6 : 7, {
      videoLang: resolvedLang,
      cefrFilter: resolvedFilter
    });
  }
  try {
    const weakWords = TeleCore.Adaptive.getTopWeakWords(profile, 6);
    const learnerBand = TeleCore.Schema?.resolveBandForLangTier
      ? TeleCore.Schema.resolveBandForLangTier(resolvedLang, profile.levelTier, profile.targetBand || profile.currentCefr)
      : (profile.currentCefr || 'B1');
    const sysPrompt = TeleCore.AIPrompts.buildSystemPromptCurateVocab
      ? TeleCore.AIPrompts.buildSystemPromptCurateVocab(resolvedLang)
      : TeleCore.AIPrompts.SYSTEM_PROMPT_CURATE_VOCAB;
    const usr = TeleCore.AIPrompts.buildUserPromptCurateVocab({
      title,
      transcript,
      lang: resolvedLang,
      learnerCefr: learnerBand,
      minFilterLabel: filterChipLabel,
      weakWords
    });
    const raw = await callAI(sysPrompt, usr, null, { jsonMode: true });
    const parsed = extractJsonObject(raw);
    const items = Array.isArray(parsed.curatedItems) ? parsed.curatedItems : [];
    const enrichedPhrases = items.slice(0, 7).map((p) => {
      const matched = findBestCueForTerm(cues, p.word);
      const rawLv = p.cefrLevel || estimateCefrLevel(p.word || '', resolvedLang);
      return {
        lang: resolvedLang,
        word: String(p.word || '').trim(),
        phonetic: String(p.phonetic || '').trim(),
        grammarTag: String(p.grammarTag || inferGrammarTag(p.word || '')),
        cefrLevel: TeleCore.Schema?.normalizeSavedLevelForLang
          ? TeleCore.Schema.normalizeSavedLevelForLang(rawLv, resolvedLang)
          : String(rawLv),
        translation: String(p.translation || '').trim(),
        nuanceNote: String(p.whyWorthLearningVi || p.nuanceNote || '').trim(),
        context: matched?.context || String(p.context || '').trim(),
        timestamp: matched?.timestamp ?? 0
      };
    }).filter((p) => p.word);
    const summaryBullets = parsed.videoSummaryVi
      ? String(parsed.videoSummaryVi).split(/(?<=[.!?])\s+/).filter(Boolean)
      : [];
    const result = {
      ok: true,
      usedAI: true,
      lang: resolvedLang,
      summaryBullets,
      recommendedCefr: parsed.recommendedCefr || learnerBand,
      keyPhrases: enrichedPhrases
    };
    await lruSet(cacheKey, result);
    return result;
  } catch {
    return buildLocalFallbackDigest(title, cues, targetLang, 6, {
      videoLang: resolvedLang,
      cefrFilter: resolvedFilter
    });
  }
}

async function evaluateLearnerSentence({ targetWord, targetMeaning, originalContext, userSentence }) {
  const store = await TeleCore.Storage.safeStorageGet(['aiApiKey', 'aiFeatureEnabled', 'userLearningProfile']);
  let profile = TeleCore.Schema.ensureValidProfile(store.userLearningProfile);
  const hasKey = Boolean(String(store.aiApiKey || '').trim());
  let evalResult;
  if (!hasKey || store.aiFeatureEnabled === false) {
    evalResult = TeleCore.AIPrompts.evaluateSentenceLocally({ targetWord, userSentence, lang: profile.studyLanguage || 'en' });
  } else {
    const cacheKey = normalizeCacheKey('sent_eval', 'vi', `${targetWord}::${userSentence}`);
    const cached = await lruGet(cacheKey);
    if (cached) {
      evalResult = { ...cached, fromCache: true };
    } else {
      try {
        const usr = TeleCore.AIPrompts.buildUserPromptEvaluateSentence({
          targetWord,
          targetMeaning,
          originalContext,
          userSentence,
          learnerCefr: profile.currentCefr
        });
        const raw = await callAI(TeleCore.AIPrompts.SYSTEM_PROMPT_EVALUATE_SENTENCE, usr, null, { jsonMode: true });
        const parsed = extractJsonObject(raw);
        evalResult = {
          ok: true,
          usedAI: true,
          isCorrect: Boolean(parsed.isCorrect),
          naturalnessScore: Math.max(0, Math.min(100, Number(parsed.naturalnessScore) || 78)),
          verdictVi: String(parsed.verdictVi || 'Câu khá tốt!'),
          correctedSentence: String(parsed.correctedSentence || userSentence),
          nativeUpgrade: String(parsed.nativeUpgrade || parsed.correctedSentence || userSentence),
          grammarErrors: Array.isArray(parsed.grammarErrors) ? parsed.grammarErrors : []
        };
        await lruSet(cacheKey, evalResult);
      } catch {
        evalResult = TeleCore.AIPrompts.evaluateSentenceLocally({ targetWord, userSentence, lang: profile.studyLanguage || 'en' });
      }
    }
  }
  profile = TeleCore.Adaptive.recordExerciseOutcome(profile, {
    isCorrect: evalResult.isCorrect && evalResult.naturalnessScore >= 70,
    skill: 'grammar',
    wordItem: { word: targetWord, translation: targetMeaning, context: originalContext },
    source: 'sentence_builder',
    grammarErrors: evalResult.grammarErrors || []
  });
  await TeleCore.Storage.safeStorageSet({ userLearningProfile: profile });
  await TeleCore.IDB.idbPut('sentence_attempts', {
    id: `sent_${Date.now()}`,
    word: targetWord,
    userSentence,
    evalResult,
    createdAt: new Date().toISOString()
  });
  return { ...evalResult, updatedProfile: profile };
}

async function generatePersonalizedMicroLesson() {
  const store = await TeleCore.Storage.safeStorageGet(['aiApiKey', 'aiFeatureEnabled', 'userLearningProfile', 'vocabList']);
  const profile = TeleCore.Schema.ensureValidProfile(store.userLearningProfile);
  const weakWords = TeleCore.Adaptive.getTopWeakWords(profile, 6);
  const grammarWeaknesses = TeleCore.Adaptive.getTopGrammarWeaknesses(profile, 4);
  const activeLang = TeleCore.LearningTracks?.normalizeLanguageId?.(profile.studyLanguage || 'en') || 'en';
  const langMeta = TeleCore.LearningTracks?.getLanguageMeta?.(activeLang) || { nameVi: 'Tiếng Anh' };
  const vocabList = (Array.isArray(store.vocabList) ? store.vocabList : []).filter((v) => (v?.lang || 'en') === activeLang);
  const hasKey = Boolean(String(store.aiApiKey || '').trim());
  if (!hasKey || store.aiFeatureEnabled === false || (weakWords.length === 0 && grammarWeaknesses.length === 0)) {
    const localLesson = TeleCore.AIPrompts.generateMicroLessonLocally({
      learnerCefr: profile.currentCefr,
      weakWords,
      grammarWeaknesses,
      fallbackVocab: vocabList,
      lang: activeLang
    });
    profile.lastMicroLesson = localLesson;
    await TeleCore.Storage.safeStorageSet({ userLearningProfile: profile });
    return localLesson;
  }
  try {
    const usr = TeleCore.AIPrompts.buildUserPromptMicroLesson({
      learnerCefr: profile.currentCefr,
      weakWords,
      grammarWeaknesses
    });
    const raw = await callAI(TeleCore.AIPrompts.SYSTEM_PROMPT_MICRO_LESSON, usr, null, { jsonMode: true });
    const parsed = extractJsonObject(raw);
    const lesson = {
      ok: true,
      usedAI: true,
      lessonTitleVi: String(parsed.lessonTitleVi || 'Bài ôn 3 phút cá nhân hóa'),
      coachDiagnosisVi: String(parsed.coachDiagnosisVi || ''),
      drills: Array.isArray(parsed.drills) ? parsed.drills.slice(0, 5) : [],
      nextRecommendedActionVi: String(parsed.nextRecommendedActionVi || 'Tiếp tục hoàn thành phiên học 12 phút hôm nay.')
    };
    profile.lastMicroLesson = lesson;
    await TeleCore.Storage.safeStorageSet({ userLearningProfile: profile });
    return lesson;
  } catch {
    return TeleCore.AIPrompts.generateMicroLessonLocally({
      learnerCefr: profile.currentCefr,
      weakWords,
      grammarWeaknesses,
      fallbackVocab: vocabList,
      lang: activeLang
    });
  }
}

/**
 * Khử trùng lặp phụ đề cuộn bậc thang (Rolling / Staircase Auto-Captions) triệt để 100%:
 * Xử lý hoàn hảo chuỗi bậc thang kiểu YouTube ASR:
 *   "Everyone," -> "Everyone, once again," -> "Everyone, once again, I'm thrilled..."
 * và trường hợp gối đầu 2 dòng VTT/SRV3/JSON3 mà vẫn giữ trọn 100% thời lượng từ 00:00 đến hết video.
 */
function dedupeRawYoutubeCueList(rawCues) {
  if (!Array.isArray(rawCues) || rawCues.length === 0) return [];
  const normToken = (w) => String(w || '').toLowerCase().replace(/[^\p{L}\p{N}']/gu, '');

  const INLINE_SDH_SOUND_RE = /(?:\[(?:music|applause|laughter|laughing|cheering|cheers|sighs?|gasps?|groans?|coughs?|clears\s+throat|sniffs?|crying|sobbing|screaming|shouting|inaudible|indistinct|silence|instrumental|intro|outro|chuckles?|grunts?|beeps?|buzzing|ringing|âm\s*nhạc|nhạc(?:\s+[^\]]+)?|vỗ\s*tay|cười|tiếng\s+[^\]]+)\]|\((?:music|applause|laughter|laughing|cheering|cheers|sighs?|gasps?|groans?|coughs?|clears\s+throat|sniffs?|crying|sobbing|screaming|shouting|inaudible|indistinct|silence|instrumental|intro|outro|chuckles?|grunts?|beeps?|buzzing|ringing|âm\s*nhạc|nhạc(?:\s+[^)]+)?|vỗ\s*tay|cười|tiếng\s+[^)]+)\)|[♪♫♬♩]+)/giu;
  const PURE_NON_SPEECH_CUE_RE = /^(?:[\s♪♫♬♩#*~>–—.,!?;:'"-]|\[[^\]\n]{1,80}\]|\([^)\n]{1,80}\))+$/u;

  const cleanCueText = (rawText) => {
    const base = String(rawText || '').replace(/\r?\n/g, ' ').trim();
    if (!base || PURE_NON_SPEECH_CUE_RE.test(base)) return '';
    let text = base
      .replace(INLINE_SDH_SOUND_RE, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!text || PURE_NON_SPEECH_CUE_RE.test(text) || !/[\p{L}\p{N}]/u.test(text)) return '';

    // Khử lặp cụm từ nội bộ trong cùng 1 cue (khi VTT nối dòng cũ + dòng mới trong cùng cue)
    let words = text.split(' ').filter(Boolean);
    let guard = 0;
    let modified = true;
    while (modified && guard < 6 && words.length >= 4) {
      modified = false;
      guard += 1;
      const norms = words.map(normToken);
      const maxSpan = Math.min(20, Math.floor(words.length / 2));
      for (let span = maxSpan; span >= 2; span--) {
        let hitIdx = -1;
        for (let i = 0; i + span * 2 <= words.length; i++) {
          let matchAll = true;
          let validCnt = 0;
          for (let k = 0; k < span; k++) {
            if (!norms[i + k] || norms[i + k] !== norms[i + span + k]) {
              matchAll = false;
              break;
            }
            validCnt += 1;
          }
          if (matchAll && validCnt >= 2) {
            hitIdx = i;
            break;
          }
        }
        if (hitIdx >= 0) {
          words.splice(hitIdx, span);
          modified = true;
          break;
        }
      }
    }
    return words.join(' ').trim();
  };

  const getNormWords = (txt) => txt.split(/\s+/).map(normToken).filter(Boolean);

  // Bước 1: Làm sạch từng cue thô và sắp xếp theo start
  const step1 = [];
  for (const raw of rawCues) {
    const text = cleanCueText(raw?.text);
    if (!text) continue;
    const start = Math.max(0, Number(raw.start) || 0);
    const end = Math.max(start + 0.25, Number(raw.end) || start + 2.2);
    step1.push({ start, end, text });
  }
  if (!step1.length) return [];
  step1.sort((a, b) => a.start - b.start || a.end - b.end);

  // Bước 2: Gộp triệt để các dòng cuộn bậc thang (Prefix Growth & Suffix-Prefix Overlap)
  const step2 = [];
  for (const cue of step1) {
    const curWords = cue.text.split(/\s+/).filter(Boolean);
    const curNorms = curWords.map(normToken).filter(Boolean);
    if (!curNorms.length) continue;

    if (step2.length === 0) {
      step2.push({ start: cue.start, end: cue.end, text: cue.text });
      continue;
    }

    const prev = step2[step2.length - 1];
    const prevWords = prev.text.split(/\s+/).filter(Boolean);
    const prevNorms = prevWords.map(normToken).filter(Boolean);
    const timeNear = (cue.start - prev.start <= 14.0) && (cue.start - prev.end <= 4.5);

    if (timeNear && prevNorms.length > 0) {
      const prevJoined = prevNorms.join(' ');
      const curJoined = curNorms.join(' ');

      // 2A. Trùng khớp hoàn toàn hoặc dòng mới bị chứa trọn trong cuối dòng trước -> mở rộng end
      if (curJoined === prevJoined || (prevNorms.length >= curNorms.length && prevJoined.endsWith(' ' + curJoined)) || prevJoined === curJoined) {
        prev.end = Math.max(prev.end, cue.end);
        continue;
      }

      // 2B. Hiện tượng bậc thang tiến triển (Staircase: "Everyone," -> "Everyone, once again," -> "Everyone, once again, I'm...")
      // Dòng mới bắt đầu bằng TOÀN BỘ từ của dòng ngay trước đó -> thay thế dòng cụt trước bằng câu đầy đủ hơn!
      if (curNorms.length > prevNorms.length) {
        let isPrefixExpansion = true;
        for (let k = 0; k < prevNorms.length; k++) {
          if (curNorms[k] !== prevNorms[k]) {
            isPrefixExpansion = false;
            break;
          }
        }
        if (isPrefixExpansion) {
          prev.text = cue.text;
          prev.end = Math.max(prev.end, cue.end);
          continue;
        }
      }

      // 2C. Gối đầu đuôi dòng trước trùng với đầu dòng sau (Suffix-Prefix Overlap)
      const maxOverlap = Math.min(prevNorms.length, curNorms.length, 28);
      let overlapCount = 0;
      for (let k = maxOverlap; k >= 1; k--) {
        if (k === 1 && curNorms[0].length <= 2 && cue.start - prev.end > 0.35) continue;
        let ok = true;
        for (let idx = 0; idx < k; idx++) {
          if (prevNorms[prevNorms.length - k + idx] !== curNorms[idx]) {
            ok = false;
            break;
          }
        }
        if (ok) {
          overlapCount = k;
          break;
        }
      }

      if (overlapCount >= curNorms.length) {
        prev.end = Math.max(prev.end, cue.end);
        continue;
      }

      if (overlapCount > 0) {
        // Cắt đúng số từ đã xuất hiện ở cuối câu trước (bỏ qua các token ký hiệu không chữ cái)
        let normSeen = 0;
        let sliceStartToken = 0;
        for (let ti = 0; ti < curWords.length; ti++) {
          if (normToken(curWords[ti])) {
            normSeen += 1;
            if (normSeen === overlapCount) {
              sliceStartToken = ti + 1;
              break;
            }
          }
        }
        const remainderText = curWords.slice(sliceStartToken).join(' ').replace(/^[,.;:!?]+\s*/, '').trim();
        if (!remainderText) {
          prev.end = Math.max(prev.end, cue.end);
          continue;
        }
        const adjStart = Number(Math.max(cue.start, Math.min(prev.end, cue.end - 0.25)).toFixed(3));
        step2.push({
          start: adjStart,
          end: Number(Math.max(adjStart + 0.28, cue.end).toFixed(3)),
          text: remainderText
        });
        continue;
      }
    }

    step2.push({
      start: Number(cue.start.toFixed(3)),
      end: Number(Math.max(cue.start + 0.28, cue.end).toFixed(3)),
      text: cue.text
    });
  }

  // Bước 3: Nối mượt các mảnh câu rời quá ngắn (ASR 1-4 chữ chưa có dấu kết câu) thành câu hoàn chỉnh dễ đọc
  const mergedSentences = [];
  for (const seg of step2) {
    const cleanTxt = seg.text.replace(/\s*>>\s*/g, ' ').replace(/\s+/g, ' ').trim();
    if (!cleanTxt) continue;
    const prev = mergedSentences[mergedSentences.length - 1];
    if (prev) {
      const prevWordsCount = prev.text.split(/\s+/).length;
      const segWordsCount = cleanTxt.split(/\s+/).length;
      const prevEndsPunct = /[.!?…।。！？]$/.test(prev.text);
      const gap = seg.start - prev.end;
      const totalChars = prev.text.length + 1 + cleanTxt.length;
      const totalDur = seg.end - prev.start;

      if (!prevEndsPunct && gap <= 1.0 && totalChars <= 105 && totalDur <= 9.5 && (prevWordsCount <= 6 || segWordsCount <= 4)) {
        prev.text = `${prev.text} ${cleanTxt}`.replace(/\s+/g, ' ').trim();
        prev.end = Number(Math.max(prev.end, seg.end).toFixed(3));
        continue;
      }
    }
    mergedSentences.push({
      start: Number(seg.start.toFixed(3)),
      end: Number(Math.max(seg.start + 0.28, seg.end).toFixed(3)),
      text: cleanTxt
    });
  }

  return finalizeCueBoundaries(mergedSentences);
}

function parseCaptionPayloadString(rawBody) {
  const trimmed = String(rawBody || '').trim();
  if (!trimmed) return [];

  const decodeEntities = (s) =>
    String(s || '')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]*>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec) || 32))
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ')
      .trim();

  // 1. JSON3 format (chuẩn của YouTube TimedText)
  if (trimmed.startsWith('{')) {
    try {
      const data = JSON.parse(trimmed);
      const cues = [];
      for (const ev of data?.events || []) {
        if (!Array.isArray(ev?.segs) || typeof ev.tStartMs !== 'number') continue;
        // Nối chuẩn xác toàn bộ segs[].utf8 trong event (bỏ các event chỉ có ký tự xuống dòng aAppend rỗng)
        const joinedRaw = ev.segs.map((s) => String(s?.utf8 ?? '')).join('');
        const text = joinedRaw.replace(/\r?\n/g, ' ').replace(/\s+/g, ' ').trim();
        if (!text) continue;
        const start = ev.tStartMs / 1000;
        let duration = (Number(ev.dDurationMs) || 0) / 1000;
        if (duration <= 0.15) {
          const lastSegOffset = Math.max(0, ...ev.segs.map((s) => Number(s?.tOffsetMs) || 0)) / 1000;
          duration = Math.max(1.8, lastSegOffset + 1.2);
        }
        cues.push({ start, end: start + duration, text });
      }
      if (cues.length > 0) return dedupeRawYoutubeCueList(cues);
    } catch {}
  }

  // 2. WebVTT format
  if (/^WEBVTT/i.test(trimmed) || trimmed.includes('-->')) {
    const lines = trimmed.replace(/\r/g, '').split('\n');
    const vttCues = [];
    const parseVttTime = (str) => {
      const m = String(str || '').trim().match(/(?:(\d+):)?(\d{2}):(\d{2})[.,](\d{3})/);
      if (!m) return null;
      return (Number(m[1] || 0) * 3600) + (Number(m[2]) * 60) + Number(m[3]) + (Number(m[4]) / 1000);
    };
    let i = 0;
    while (i < lines.length) {
      const ln = lines[i].trim();
      if (ln.includes('-->')) {
        const [sRaw, eRaw] = ln.split('-->');
        const start = parseVttTime(sRaw);
        const end = parseVttTime((eRaw || '').trim().split(/\s+/)[0]);
        i += 1;
        const textLines = [];
        while (i < lines.length && lines[i].trim() !== '') {
          const cleanLn = decodeEntities(lines[i]);
          if (cleanLn) textLines.push(cleanLn);
          i += 1;
        }
        const text = textLines.join(' ').replace(/\s+/g, ' ').trim();
        if (start !== null && end !== null && text) {
          vttCues.push({ start, end: Math.max(start + 0.25, end), text });
        }
      } else {
        i += 1;
      }
    }
    if (vttCues.length > 0) return dedupeRawYoutubeCueList(vttCues);
  }

  // 3. TimedText XML (<text start="..." dur="..."> hoặc SRV3 <p t="..." d="..."><s>...</s></p>)
  const xmlCues = [];
  const textTagRe = /<text\b[^>]*\bstart="([\d.]+)"[^>]*?(?:\bdur="([\d.]+)")?[^>]*>([\s\S]*?)<\/text>/gi;
  let m;
  while ((m = textTagRe.exec(trimmed)) !== null) {
    const start = parseFloat(m[1]) || 0;
    const dur = parseFloat(m[2]) || 2.4;
    const text = decodeEntities(m[3]);
    if (text) xmlCues.push({ start, end: start + dur, text });
  }
  if (xmlCues.length > 0) return dedupeRawYoutubeCueList(xmlCues);

  const pTagRe = /<p\b[^>]*\bt="(\d+)"[^>]*?(?:\bd="(\d+)")?[^>]*>([\s\S]*?)<\/p>/gi;
  while ((m = pTagRe.exec(trimmed)) !== null) {
    const start = (parseInt(m[1], 10) || 0) / 1000;
    const dur = (parseInt(m[2], 10) || 2400) / 1000;
    // Trong srv3, các thẻ <s> nối trực tiếp nguyên cả khoảng trắng bên trong
    const rawInner = m[3]
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/s>\s*<s[^>]*>/gi, '')
      .replace(/<[^>]*>/g, '');
    const text = decodeEntities(rawInner);
    if (text) xmlCues.push({ start, end: start + dur, text });
  }
  return dedupeRawYoutubeCueList(xmlCues);
}

function extractBalancedJsonFromHtml(html, marker = 'ytInitialPlayerResponse') {
  const idx = html.indexOf(marker);
  if (idx < 0) return null;
  const braceStart = html.indexOf('{', idx + marker.length);
  if (braceStart < 0) return null;
  let depth = 0;
  let inStr = false;
  let escaped = false;
  for (let i = braceStart; i < html.length; i++) {
    const ch = html[i];
    if (inStr) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      continue;
    }
    if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        try {
          return JSON.parse(html.slice(braceStart, i + 1));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

function buildTimedTextFormatUrl(baseUrl, fmt = '') {
  try {
    const u = new URL(baseUrl, 'https://www.youtube.com');
    // Never force tlang auto-translation when fetching original video caption tracks
    u.searchParams.delete('tlang');
    if (fmt) u.searchParams.set('fmt', fmt);
    else u.searchParams.delete('fmt');
    return u.toString();
  } catch {
    const stripped = String(baseUrl || '').replace(/([?&])tlang=[^&]*(&|$)/gi, '$1').replace(/[?&]$/, '');
    return fmt ? `${stripped}&fmt=${fmt}` : stripped;
  }
}

function detectCourseTitleLangMarkerBg(rawText) {
  const text = String(rawText || '').trim();
  if (!text) return '';
  if (/\b(hsk\s*[1-9]?|chinese\s+(?:listening|conversation|story|stories|podcast|practice|lesson|comprehension|dialogue|speaking)|mandarin|putonghua|pinyin|learn\s+chinese|simple\s+chinese|slow\s+chinese|everyday\s+chinese)\b/i.test(text)) return 'zh';
  if (/\b(topik\s*(?:i|ii|[1-6])?|korean\s+(?:listening|conversation|podcast|practice|lesson)|learn\s+korean)\b/i.test(text)) return 'ko';
  if (/\b(jlpt\s*n?[1-5]?|japanese\s+(?:listening|conversation|podcast|practice|lesson)|learn\s+japanese)\b/i.test(text)) return 'ja';
  if (/\b(goethe\s*[abc][12]|german\s+(?:listening|conversation|podcast|practice|lesson)|learn\s+german|deutsch\s+lernen)\b/i.test(text)) return 'de';
  return '';
}

function detectLanguageHeuristicBg(rawText) {
  const text = String(rawText || '').trim();
  if (!text) return '';
  if (/[\u3040-\u30ff]/.test(text)) return 'ja';
  if (/[\uac00-\ud7af\u1100-\u11ff]/.test(text)) return 'ko';
  if (/[\u0e00-\u0e7f]/.test(text)) return 'th';
  if (/[\u4e00-\u9fff]/.test(text)) return 'zh';
  if (/[\u0400-\u04ff]/.test(text)) return 'ru';
  if (/[\u0600-\u06ff]/.test(text)) return 'ar';

  if (/[ăâđơưảãạấầẩẫậắằẳẵặẻẽẹếềểễệỉĩịỏõọốồổỗộớờởỡợủũụứừửữựỷỹỵ]/i.test(text)) return 'vi';
  const courseMarker = detectCourseTitleLangMarkerBg(text);
  if (courseMarker) return courseMarker;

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
  let bestLang = '';
  let bestScore = 0;
  for (const [lg, sc] of Object.entries(scores)) {
    if (sc > bestScore) {
      bestScore = sc;
      bestLang = lg;
    }
  }
  return bestScore >= 2 ? bestLang : '';
}

function isChineseTrackNameBg(nameStr) {
  return /chinese|mandarin|cantonese|中文|汉语|漢語|普通话|國語|简体|繁體|중문|中国語/i.test(String(nameStr || ''));
}

function trackMatchesBaseLangBg(track, baseCode) {
  if (!track || !baseCode) return false;
  const tBase = normalizeBaseLangTagBg(track.languageCode);
  if (tBase === baseCode) return true;
  if (baseCode === 'zh' && (!tBase || tBase === 'und') && isChineseTrackNameBg(track.name)) return true;
  if (baseCode === 'zh' && isChineseTrackNameBg(track.name) && /^(?:zh|cmn|yue|wuu|zho|chi)/i.test(String(track.languageCode || ''))) return true;
  return false;
}

function scoreCaptionTrackCandidateBg(track, baseCode) {
  let score = 0;
  if (!track.isTranslated) score += 1000;
  if (!track.isAuto) {
    score += 400;
    if (String(track.vssId || '').startsWith('.')) score += 60;
  } else {
    score += 150;
  }
  if (baseCode === 'zh') {
    const code = String(track.languageCode || '').toLowerCase().replace(/_/g, '-');
    const nm = String(track.name || '');
    if (
      code === 'zh-hans' || code.startsWith('zh-hans-') ||
      code === 'zh-cn' || code === 'zh-sg' ||
      code === 'cmn-hans' || code.startsWith('cmn-hans-') ||
      /简体|simplified/i.test(nm)
    ) {
      score += 45;
    } else if (code === 'zh' || code === 'cmn') {
      score += 30;
    } else if (
      code === 'zh-hant' || code.startsWith('zh-hant-') ||
      code === 'zh-tw' || code === 'zh-hk' || code === 'cmn-hant' ||
      /繁體|traditional/i.test(nm)
    ) {
      score += 15;
    }
  }
  return score;
}

function selectOriginalVideoCaptionTrackBg(pr, mappedTracks, domVideoLang = '', preferredLang = '') {
  if (!Array.isArray(mappedTracks) || mappedTracks.length === 0) return null;
  const prefBase = normalizeBaseLangTagBg(preferredLang);

  const pickTrackForBase = (baseCode) => {
    const b = normalizeBaseLangTagBg(baseCode);
    if (!b) return null;
    const candidates = mappedTracks.filter((t) => !t.isTranslated && trackMatchesBaseLangBg(t, b));
    if (!candidates.length) return null;
    candidates.sort((a, c) => scoreCaptionTrackCandidateBg(c, b) - scoreCaptionTrackCandidateBg(a, b));
    return candidates[0] || null;
  };

  // Priority 1: True spoken audio metadata ONLY (NEVER defaultLanguage / videoElLang, which is often 'en' on international HSK videos!)
  const renderer = pr?.captions?.playerCaptionsTracklistRenderer || {};
  const audioTracks = Array.isArray(renderer.audioTracks) ? renderer.audioTracks : [];
  let audioOrigLang = '';
  for (const at of audioTracks) {
    const aid = String(at?.audioTrackId || '');
    if (/\.original$/i.test(aid) || at?.isDefault || at?.audioIsDefault) {
      const prefix = aid.split('.')[0];
      if (
        prefix &&
        /^[a-z]{2,3}(-[a-z0-9]+)?$/i.test(prefix) &&
        !/^(?:default|und|auto|zxx|mul)$/i.test(prefix)
      ) {
        audioOrigLang = prefix;
        break;
      }
    }
  }

  const audioMetaCandidates = [
    pr?.videoDetails?.defaultAudioLanguage,
    pr?.microformat?.playerMicroformatRenderer?.defaultAudioLanguage,
    audioOrigLang
  ];
  for (const cand of audioMetaCandidates) {
    const matched = pickTrackForBase(cand);
    if (matched) return matched;
  }

  // Priority 2: Title/course marker & active study language ('zh' prioritized when Chinese track exists)
  const titleOnly = [
    pr?.videoDetails?.title || '',
    pr?.microformat?.playerMicroformatRenderer?.title?.simpleText || ''
  ].join(' ');
  const courseMarker = detectCourseTitleLangMarkerBg(titleOnly) || (/[\u4e00-\u9fff]/.test(titleOnly) && !/[\u3040-\u30ff]/.test(titleOnly) ? 'zh' : '');
  if (courseMarker) {
    const markerMatched = pickTrackForBase(courseMarker);
    if (markerMatched) return markerMatched;
  }
  if (prefBase === 'zh') {
    const zhPrefMatched = pickTrackForBase('zh');
    if (zhPrefMatched) return zhPrefMatched;
  }

  // Priority 3: YouTube ASR track reflects true spoken audio language (prefers manual track of same base language first)
  const asrTrack = mappedTracks.find((t) => t.isAuto && !t.isTranslated);
  if (asrTrack) {
    const bestForAsrLang = pickTrackForBase(asrTrack.languageCode);
    if (bestForAsrLang) return bestForAsrLang;
    return asrTrack;
  }

  // Priority 4: Heuristic title + description language match, then user's active study language
  const titleAndDesc = [
    titleOnly,
    String(pr?.videoDetails?.shortDescription || '').slice(0, 450)
  ].join(' ');
  const heurLang = detectLanguageHeuristicBg(titleAndDesc);
  if (heurLang) {
    const heurMatched = pickTrackForBase(heurLang);
    if (heurMatched) return heurMatched;
  }
  if (prefBase) {
    const prefMatched = pickTrackForBase(prefBase);
    if (prefMatched) return prefMatched;
  }

  // Fallback: defaultLanguage / domVideoLang if non-English or only option, then first non-auto-translated manual track
  for (const weakCand of [pr?.microformat?.playerMicroformatRenderer?.defaultLanguage, domVideoLang]) {
    const weakBase = normalizeBaseLangTagBg(weakCand);
    if (weakBase && weakBase !== 'en') {
      const m = pickTrackForBase(weakBase);
      if (m) return m;
    }
  }

  return (
    mappedTracks.find((t) => !t.isTranslated && !t.isAuto) ||
    mappedTracks.find((t) => !t.isTranslated) ||
    mappedTracks[0]
  );
}

async function fetchCuesFromTrackBaseUrl(baseUrl) {
  if (!baseUrl) return [];
  for (const fmt of ['json3', 'srv3', 'vtt', '']) {
    try {
      const targetUrl = buildTimedTextFormatUrl(baseUrl, fmt);
      const r = await fetchWithTimeout(targetUrl, {}, 11000, 1);
      if (r.ok) {
        const txt = await r.text();
        const cues = parseCaptionPayloadString(txt);
        if (cues.length > 0) return cues;
      }
    } catch {}
  }
  return [];
}

const SEO_SPAM_SUBTITLE_RE = /(?:spotify[\s-]*playlist|top[\s-]*hits\s*20\d{2}|tiktok.*(?:playlist|songs|hits)|(?:subscribe|đăng\s*ký)\s+(?:to|kênh|channel)|https?:\/\/\S+|www\.[a-z0-9.-]+\.[a-z]{2,})/i;
const PURE_NON_SPEECH_BG_RE = /^(?:[\s♪♫♬♩#*~>–—_.,!?;:'"\-/|\\]|\[(?:music|âm\s*nhạc|nhạc|instrumental|applause|vỗ\s*tay|silence|im\s*lặng|intro|outro)[^\]]*\]|\((?:music|âm\s*nhạc|nhạc|instrumental|applause|vỗ\s*tay|silence|im\s*lặng|intro|outro)[^)]*\))+$/iu;

function computeTokenSimilarityBg(textA, textB) {
  const tok = (s) =>
    String(s || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 2);
  const aList = tok(textA);
  const bList = tok(textB);
  if (aList.length < 3 || bList.length < 3) return 0;
  const bSet = new Set(bList);
  let hits = 0;
  for (const w of aList) {
    if (bSet.has(w)) hits += 1;
  }
  return hits / Math.min(aList.length, bList.length);
}

function isValidSpeechCaptionTrack(rawCues, videoDurationSec = 0, videoTitle = '', isAutoTrack = false) {
  if (!Array.isArray(rawCues) || rawCues.length === 0) {
    return { valid: false, cues: [], reason: 'empty_cues' };
  }
  const durSec = Math.max(0, Number(videoDurationSec) || 0);
  const cleanTitle = String(videoTitle || '').replace(/\s*-\s*YouTube$/i, '').trim();

  let maxRawSpan = 0;
  let longCueCount = 0;
  const filtered = [];

  for (const c of rawCues) {
    if (!c || typeof c.text !== 'string') continue;
    const txt = c.text.replace(/\s+/g, ' ').trim();
    if (!txt || PURE_NON_SPEECH_BG_RE.test(txt)) continue;
    const rawDur = Math.max(0, (Number(c.end) || 0) - (Number(c.start) || 0));
    if (rawDur > maxRawSpan) maxRawSpan = rawDur;
    if (rawDur > 20) longCueCount += 1;

    const titleSim = cleanTitle ? computeTokenSimilarityBg(txt, cleanTitle) : 0;
    const looksLikeSeoSpam = SEO_SPAM_SUBTITLE_RE.test(txt) || titleSim >= 0.65;
    if (rawDur > 10 && looksLikeSeoSpam) {
      continue;
    }
    filtered.push({ start: Number(c.start) || 0, end: Number(c.end) || 0, text: txt });
  }

  if (filtered.length === 0) {
    return { valid: false, cues: [], reason: 'all_cues_filtered_as_spam_or_nonspeech' };
  }

  if (!isAutoTrack && durSec >= 90) {
    const densityPer120s = (filtered.length / durSec) * 120;
    const allTitleEcho = cleanTitle && filtered.length <= 6 && filtered.every((c) => computeTokenSimilarityBg(c.text, cleanTitle) >= 0.55 || SEO_SPAM_SUBTITLE_RE.test(c.text));
    if (
      filtered.length <= 3 ||
      densityPer120s < 1 ||
      allTitleEcho ||
      (maxRawSpan > 20 && filtered.length <= Math.max(5, Math.floor(durSec / 180))) ||
      (longCueCount === rawCues.length && rawCues.length <= 8)
    ) {
      return { valid: false, cues: [], reason: 'seo_metadata_track' };
    }
  }

  return { valid: true, cues: filtered, reason: 'ok' };
}

function computeMaxSpeechCueDurationSec(text) {
  const str = String(text || '').trim();
  const wordCount = str ? str.split(/\s+/).filter(Boolean).length : 0;
  const cjkCount = (str.match(/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/g) || []).length;
  const effectiveWords = Math.max(wordCount, Math.ceil(cjkCount * 0.55));
  return Math.min(10.5, Math.max(2.8, effectiveWords * 0.55 + 1.6));
}

function finalizeCueBoundaries(cues) {
  for (let i = 0; i < cues.length; i++) {
    if (i < cues.length - 1 && cues[i].end > cues[i + 1].start) {
      cues[i].end = Number(Math.max(cues[i].start + 0.22, cues[i + 1].start - 0.02).toFixed(3));
    }
    const maxDur = computeMaxSpeechCueDurationSec(cues[i].text);
    if (cues[i].end - cues[i].start > maxDur) {
      cues[i].end = Number((cues[i].start + maxDur).toFixed(3));
    }
  }
  return cues;
}

async function ensureYouTubeMainWorldPotBridge(tabId) {
  if (!tabId) return false;
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      world: 'MAIN',
      func: () => {
        if (window.__TELE_YT_POT_BRIDGE__) return true;
        const MAX_BRIDGE_ITEMS = 24;
        const bridge = {
          lastPot: '',
          potByVideo: Object.create(null),
          signedUrlByKey: Object.create(null),
          payloadByKey: Object.create(null),
          keyOrder: [],
          origFetch: typeof window.fetch === 'function' ? window.fetch.bind(window) : null,
          recordTimedText(rawUrl, bodyText = '') {
            try {
              const urlStr = String(rawUrl || '');
              if (!urlStr.includes('/api/timedtext')) return;
              const u = new URL(urlStr, location.origin);
              const v = u.searchParams.get('v') || '';
              const lang = u.searchParams.get('lang') || '';
              const tlang = u.searchParams.get('tlang') || '';
              const pot = u.searchParams.get('pot') || '';
              if (pot) {
                bridge.lastPot = pot;
                if (v) bridge.potByVideo[v] = pot;
              }
              if (v && lang && !tlang) {
                const k = `${v}::${lang}`;
                if (!bridge.keyOrder.includes(k)) {
                  bridge.keyOrder.push(k);
                  while (bridge.keyOrder.length > MAX_BRIDGE_ITEMS) {
                    const dropKey = bridge.keyOrder.shift();
                    if (dropKey) {
                      delete bridge.signedUrlByKey[dropKey];
                      delete bridge.payloadByKey[dropKey];
                      const dropVid = dropKey.split('::')[0];
                      if (dropVid && !bridge.keyOrder.some((item) => item.startsWith(`${dropVid}::`))) {
                        delete bridge.potByVideo[dropVid];
                      }
                    }
                  }
                }
                if (pot || !bridge.signedUrlByKey[k]) {
                  bridge.signedUrlByKey[k] = u.toString();
                }
                if (typeof bodyText === 'string' && bodyText.trim().length > 20) {
                  bridge.payloadByKey[k] = bodyText;
                }
              }
            } catch {}
          }
        };

        if (typeof window.fetch === 'function') {
          const nativeFetch = window.fetch;
          window.fetch = function (...args) {
            let reqUrl = '';
            try {
              const first = args[0];
              reqUrl = typeof first === 'string' ? first : (first?.url || '');
              if (reqUrl && reqUrl.includes('/api/timedtext')) {
                bridge.recordTimedText(reqUrl);
              }
            } catch {}
            const p = nativeFetch.apply(this, args);
            if (reqUrl && reqUrl.includes('/api/timedtext') && p && typeof p.then === 'function') {
              p.then((res) => {
                try {
                  if (res && res.ok && typeof res.clone === 'function') {
                    res.clone().text().then((txt) => bridge.recordTimedText(reqUrl, txt)).catch(() => {});
                  }
                } catch {}
              }).catch(() => {});
            }
            return p;
          };
        }

        if (typeof XMLHttpRequest !== 'undefined' && XMLHttpRequest.prototype) {
          const nativeOpen = XMLHttpRequest.prototype.open;
          const nativeSend = XMLHttpRequest.prototype.send;
          XMLHttpRequest.prototype.open = function (method, url, ...rest) {
            try {
              const urlStr = typeof url === 'string' ? url : String(url || '');
              if (urlStr.includes('/api/timedtext')) {
                this.__teleTimedTextUrl = urlStr;
                bridge.recordTimedText(urlStr);
              } else {
                this.__teleTimedTextUrl = '';
              }
            } catch {}
            return nativeOpen.call(this, method, url, ...rest);
          };
          XMLHttpRequest.prototype.send = function (...args) {
            try {
              if (this.__teleTimedTextUrl && !this.__teleTimedTextBound) {
                this.__teleTimedTextBound = true;
                this.addEventListener(
                  'load',
                  function () {
                    try {
                      const capturedUrl = this.responseURL || this.__teleTimedTextUrl;
                      if (!capturedUrl || !capturedUrl.includes('/api/timedtext')) return;
                      if (!this.responseType || this.responseType === 'text') {
                        bridge.recordTimedText(capturedUrl, this.responseText || '');
                      } else {
                        bridge.recordTimedText(capturedUrl);
                      }
                    } catch {}
                  },
                  { once: true }
                );
              }
            } catch {}
            return nativeSend.apply(this, args);
          };
        }

        window.__TELE_YT_POT_BRIDGE__ = bridge;
        return true;
      }
    });
    return true;
  } catch {
    return false;
  }
}

async function extractYouTubeCaptionTracks(tabId, expectedVideoId = '', requestedTrackIndex = -1, preferredLang = '') {
  if (!tabId) return { ok: false, retry: false, cues: [], tracks: [], fullTranscript: '' };
  await ensureYouTubeMainWorldPotBridge(tabId);
  const injection = await chrome.scripting.executeScript({
    target: { tabId },
    world: 'MAIN',
    args: [expectedVideoId, requestedTrackIndex, String(preferredLang || '')],
    func: async (expId, reqIdx, prefLangArg) => {
      try {
        const bridge = window.__TELE_YT_POT_BRIDGE__ || null;
        const doFetch = bridge?.origFetch || window.fetch.bind(window);
        const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

        const isShorts = location.pathname.startsWith('/shorts/');
        const activeShortsPlayer =
          document.querySelector('ytd-reel-video-renderer[is-active] #shorts-player, ytd-reel-video-renderer[is-active] .html5-video-player') ||
          document.getElementById('shorts-player');
        const moviePlayer = document.getElementById('movie_player');
        const player = isShorts ? (activeShortsPlayer || moviePlayer) : (moviePlayer || activeShortsPlayer);

        // If player is currently showing an ad, signal caller to wait rather than mismatching or reading ad tracks
        if (player && (player.classList?.contains?.('ad-showing') || player.classList?.contains?.('ad-interrupting'))) {
          return { mismatch: true, showingAd: true, tracks: [], videoTitle: document.title, lengthSeconds: 0, rawCaptionText: '' };
        }

        const flexy = document.querySelector('ytd-watch-flexy');
        const activeReel = document.querySelector('ytd-reel-video-renderer[is-active]');
        const candidates = [
          player?.getPlayerResponse?.(),
          activeReel?.data?.playerResponse,
          activeReel?.playerResponse,
          flexy?.playerData?.playerResponse,
          flexy?.data?.playerResponse,
          moviePlayer?.getPlayerResponse?.(),
          window.ytInitialPlayerResponse
        ].filter((x) => x && typeof x === 'object');

        let resp = null;
        if (expId) {
          resp = candidates.find((c) => c?.videoDetails?.videoId === expId) || null;
          if (!resp) {
            return { mismatch: true, tracks: [], videoTitle: document.title, lengthSeconds: 0, rawCaptionText: '' };
          }
        } else {
          resp = candidates[0] || null;
        }

        const vid = resp?.videoDetails?.videoId || expId || '';
        const tracks = resp?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
        const videoTitle = resp?.videoDetails?.title || document.title || 'video_subtitles';
        const lengthSeconds = Number(resp?.videoDetails?.lengthSeconds || player?.getDuration?.()) || 0;
        const normBase = (rawCode) => {
          const s = String(rawCode || '').trim().toLowerCase().replace(/_/g, '-');
          if (!s || s === 'auto' || s === 'und' || s === 'zxx') return '';
          const b = s.split('-')[0];
          if (b === 'cmn' || b === 'yue' || b === 'wuu' || b === 'zho' || b === 'chi') return 'zh';
          return b === 'iw' ? 'he' : b === 'in' ? 'id' : b === 'ji' ? 'yi' : b;
        };
        const prefBase = normBase(prefLangArg);
        const isChineseName = (nm) => /chinese|mandarin|cantonese|中文|汉语|漢語|普通话|國語|简体|繁體|중문|中国語/i.test(String(nm || ''));
        const detectCourseMarker = (rawTxt) => {
          const t = String(rawTxt || '').trim();
          if (!t) return '';
          if (/\b(hsk\s*[1-9]?|chinese\s+(?:listening|conversation|story|stories|podcast|practice|lesson|comprehension|dialogue|speaking)|mandarin|putonghua|pinyin|learn\s+chinese|simple\s+chinese|slow\s+chinese|everyday\s+chinese)\b/i.test(t)) return 'zh';
          if (/\b(topik\s*(?:i|ii|[1-6])?|korean\s+(?:listening|conversation|podcast|practice|lesson)|learn\s+korean)\b/i.test(t)) return 'ko';
          if (/\b(jlpt\s*n?[1-5]?|japanese\s+(?:listening|conversation|podcast|practice|lesson)|learn\s+japanese)\b/i.test(t)) return 'ja';
          if (/\b(goethe\s*[abc][12]|german\s+(?:listening|conversation|podcast|practice|lesson)|learn\s+german|deutsch\s+lernen)\b/i.test(t)) return 'de';
          return '';
        };
        const hasTlangParam = (uStr) => /[?&]tlang=[^&]+/i.test(String(uStr || ''));
        const stripTlangParam = (uStr) => {
          try {
            const u = new URL(uStr, location.origin);
            u.searchParams.delete('tlang');
            return u.toString();
          } catch {
            return String(uStr || '').replace(/([?&])tlang=[^&]*(&|$)/gi, '$1').replace(/[?&]$/, '');
          }
        };
        const detectTitleDescLang = (rawTxt) => {
          const text = String(rawTxt || '').trim();
          if (!text) return '';
          if (/[\u3040-\u30ff]/.test(text)) return 'ja';
          if (/[\uac00-\ud7af\u1100-\u11ff]/.test(text)) return 'ko';
          if (/[\u0e00-\u0e7f]/.test(text)) return 'th';
          if (/[\u4e00-\u9fff]/.test(text)) return 'zh';
          if (/[\u0400-\u04ff]/.test(text)) return 'ru';
          if (/[\u0600-\u06ff]/.test(text)) return 'ar';
          if (/[ăâđơưảãạấầẩẫậắằẳẵặẻẽẹếềểễệỉĩịỏõọốồổỗộớờởỡợủũụứừửữựỷỹỵ]/i.test(text)) return 'vi';
          const cm = detectCourseMarker(text);
          if (cm) return cm;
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
          let best = '', maxSc = 0;
          for (const [k, sc] of Object.entries(scores)) {
            if (sc > maxSc) { maxSc = sc; best = k; }
          }
          return maxSc >= 2 ? best : '';
        };

        const mappedTracks = tracks.map((t, idx) => ({
          index: idx,
          baseUrl: stripTlangParam(t.baseUrl || ''),
          languageCode: t.languageCode,
          name: t.name?.simpleText || t.name?.runs?.[0]?.text || t.languageCode,
          vssId: t.vssId || '',
          kind: t.kind || '',
          isTranslated: hasTlangParam(t.baseUrl || ''),
          isAuto: Boolean(t.kind === 'asr' || String(t.vssId || '').startsWith('a.'))
        }));
        if (!mappedTracks.length) {
          return { mismatch: false, videoTitle, lengthSeconds, tracks: [], rawCaptionText: '' };
        }

        const matchesBaseTrack = (t, b) => {
          const tb = normBase(t.languageCode);
          if (tb === b) return true;
          if (b === 'zh' && (!tb || tb === 'und') && isChineseName(t.name)) return true;
          if (b === 'zh' && isChineseName(t.name) && /^(?:zh|cmn|yue|wuu|zho|chi)/i.test(String(t.languageCode || ''))) return true;
          return false;
        };
        const scoreTrackVariant = (t, b) => {
          let sc = !t.isAuto ? (String(t.vssId || '').startsWith('.') ? 460 : 400) : 150;
          if (b === 'zh') {
            const code = String(t.languageCode || '').toLowerCase().replace(/_/g, '-');
            const nm = String(t.name || '');
            if (code === 'zh-hans' || code.startsWith('zh-hans-') || code === 'zh-cn' || code === 'zh-sg' || code === 'cmn-hans' || code.startsWith('cmn-hans-') || /简体|simplified/i.test(nm)) sc += 45;
            else if (code === 'zh' || code === 'cmn') sc += 30;
            else if (code === 'zh-hant' || code.startsWith('zh-hant-') || code === 'zh-tw' || code === 'zh-hk' || code === 'cmn-hant' || /繁體|traditional/i.test(nm)) sc += 15;
          }
          return sc;
        };
        const pickForBaseLang = (baseCode) => {
          const b = normBase(baseCode);
          if (!b) return null;
          const cands = mappedTracks.filter((t) => !t.isTranslated && matchesBaseTrack(t, b));
          if (!cands.length) return null;
          cands.sort((a, c) => scoreTrackVariant(c, b) - scoreTrackVariant(a, b));
          return cands[0] || null;
        };

        let chosen = null;
        let resolvedAudioMetaBase = '';
        const titleHeadline = [
          videoTitle,
          resp?.microformat?.playerMicroformatRenderer?.title?.simpleText || ''
        ].join(' ');
        const titleCourseLang = detectCourseMarker(titleHeadline) || (/[\u4e00-\u9fff]/.test(titleHeadline) && !/[\u3040-\u30ff]/.test(titleHeadline) ? 'zh' : '');

        if (reqIdx >= 0 && reqIdx < mappedTracks.length) {
          chosen = mappedTracks[reqIdx];
        } else {
          const renderer = resp?.captions?.playerCaptionsTracklistRenderer || {};
          const audioTracks = Array.isArray(renderer.audioTracks) ? renderer.audioTracks : [];
          let audioOrigLang = '';
          for (const at of audioTracks) {
            const aid = String(at?.audioTrackId || '');
            if (/\.original$/i.test(aid) || at?.isDefault || at?.audioIsDefault) {
              const pfx = aid.split('.')[0];
              if (
                pfx &&
                /^[a-z]{2,3}(-[a-z0-9]+)?$/i.test(pfx) &&
                !/^(?:default|und|auto|zxx|mul)$/i.test(pfx)
              ) {
                audioOrigLang = pfx;
                break;
              }
            }
          }

          // Priority 1: True spoken audio metadata ONLY (never defaultLanguage / videoElLang!)
          const audioMetaLangs = [
            resp?.videoDetails?.defaultAudioLanguage,
            resp?.microformat?.playerMicroformatRenderer?.defaultAudioLanguage,
            audioOrigLang
          ];
          for (const ml of audioMetaLangs) {
            const b = normBase(ml);
            if (b && !resolvedAudioMetaBase) resolvedAudioMetaBase = b;
            chosen = pickForBaseLang(ml);
            if (chosen) break;
          }

          // Priority 2: Explicit course title marker (HSK/Chinese/TOPIK/JLPT/Goethe) & user's Chinese study preference
          if (!chosen && titleCourseLang) {
            chosen = pickForBaseLang(titleCourseLang);
          }
          if (!chosen && prefBase === 'zh') {
            chosen = pickForBaseLang('zh');
          }

          // Priority 3: ASR track reflects original spoken audio; prefer manual track of same language first, then ASR
          if (!chosen) {
            const asrTrack = mappedTracks.find((t) => t.isAuto && !t.isTranslated);
            if (asrTrack) {
              chosen = pickForBaseLang(asrTrack.languageCode) || asrTrack;
            }
          }

          // Priority 4: Heuristic title/description language match + user's active study language
          if (!chosen) {
            const metaText = [
              titleHeadline,
              String(resp?.videoDetails?.shortDescription || '').slice(0, 450)
            ].join(' ');
            const hLang = detectTitleDescLang(metaText);
            if (hLang) chosen = pickForBaseLang(hLang);
          }
          if (!chosen && prefBase) {
            chosen = pickForBaseLang(prefBase);
          }
          if (!chosen) {
            chosen =
              mappedTracks.find((t) => !t.isTranslated && !t.isAuto) ||
              mappedTracks.find((t) => !t.isTranslated) ||
              mappedTracks[0];
          }
        }

        const bridgeKey = `${vid}::${chosen.languageCode}`;
        const scanPotAndSignedUrl = () => {
          let pot = (vid && bridge?.potByVideo?.[vid]) || '';
          let signedUrl = (bridgeKey && bridge?.signedUrlByKey?.[bridgeKey]) || '';
          try {
            const perfList = performance.getEntriesByType('resource') || [];
            for (let i = perfList.length - 1; i >= 0; i--) {
              const name = String(perfList[i]?.name || '');
              if (name.includes('/api/timedtext') && (!vid || name.includes(`v=${vid}`))) {
                bridge?.recordTimedText?.(name);
                const pu = new URL(name, location.origin);
                if (!pot && pu.searchParams.get('pot')) {
                  pot = pu.searchParams.get('pot') || '';
                }
                if (!signedUrl && pu.searchParams.get('lang') === chosen.languageCode && !pu.searchParams.get('tlang')) {
                  signedUrl = name;
                }
              }
            }
          } catch {}
          if (!pot && bridge?.lastPot) {
            pot = bridge.lastPot;
          }
          return { pot, signedUrl };
        };

        const fetchTrackWithPot = async (potVal, signedUrlVal) => {
          if (bridgeKey && bridge?.payloadByKey?.[bridgeKey]?.trim?.().length > 20) {
            return bridge.payloadByKey[bridgeKey];
          }
          const makeUrl = (rawBase, fmt) => {
            const u = new URL(rawBase, location.origin);
            u.searchParams.delete('tlang');
            if (potVal && !u.searchParams.get('pot')) {
              u.searchParams.set('pot', potVal);
            }
            if (fmt) u.searchParams.set('fmt', fmt);
            else u.searchParams.delete('fmt');
            return u.toString();
          };
          const bases = signedUrlVal ? [signedUrlVal, chosen.baseUrl] : [chosen.baseUrl];
          for (const bUrl of bases) {
            for (const fmt of ['json3', 'srv3', 'vtt', '']) {
              try {
                const targetUrl = makeUrl(bUrl, fmt);
                const r = await doFetch(targetUrl, { credentials: 'include' });
                if (r.ok) {
                  const txt = await r.text();
                  if (txt && txt.trim().length > 20) {
                    bridge?.recordTimedText?.(targetUrl, txt);
                    return txt;
                  }
                }
              } catch {}
            }
          }
          return '';
        };

        let { pot: harvestedPot, signedUrl: signedPerfUrl } = scanPotAndSignedUrl();
        let rawCaptionText = await fetchTrackWithPot(harvestedPot, signedPerfUrl);

        // Silent POT Harvest when user has native YouTube CC turned OFF and baseUrl without pot returned empty
        if ((!rawCaptionText || rawCaptionText.trim().length <= 20) && player) {
          if (!document.getElementById('tele-pot-harvest-mask')) {
            const maskStyle = document.createElement('style');
            maskStyle.id = 'tele-pot-harvest-mask';
            maskStyle.textContent =
              'html.tele-silent-pot-harvest .ytp-caption-window-container,' +
              'html.tele-silent-pot-harvest .caption-window,' +
              'html.tele-silent-pot-harvest .ytp-caption-segment{opacity:0!important;pointer-events:none!important;}';
            (document.head || document.documentElement).appendChild(maskStyle);
          }

          const ccBtn = player.querySelector?.('.ytp-subtitles-button') || null;
          const wasCcPressed = ccBtn ? ccBtn.getAttribute('aria-pressed') === 'true' : null;
          let prevTrackOpt = null;
          try { prevTrackOpt = player.getOption?.('captions', 'track') || null; } catch {}
          const wasCcOff = wasCcPressed === false || !prevTrackOpt || Object.keys(prevTrackOpt).length === 0;

          document.documentElement.classList.add('tele-silent-pot-harvest');
          try {
            const trackTarget = chosen.vssId
              ? { languageCode: chosen.languageCode, vss_id: chosen.vssId }
              : { languageCode: chosen.languageCode };
            try {
              player.loadModule?.('captions');
              player.setOption?.('captions', 'track', trackTarget);
            } catch {}

            for (let step = 0; step < 8; step++) {
              await sleep(75);
              if (step === 1) {
                try { player.setOption?.('captions', 'track', trackTarget); } catch {}
              } else if (step === 3 && !harvestedPot && !(bridgeKey && bridge?.payloadByKey?.[bridgeKey])) {
                try {
                  if (wasCcPressed === false) {
                    if (typeof player.toggleSubtitles === 'function') player.toggleSubtitles();
                    else ccBtn?.click?.();
                  }
                  player.setOption?.('captions', 'track', trackTarget);
                } catch {}
              }
              const polled = scanPotAndSignedUrl();
              if (polled.pot) harvestedPot = polled.pot;
              if (polled.signedUrl) signedPerfUrl = polled.signedUrl;
              if ((bridgeKey && bridge?.payloadByKey?.[bridgeKey]?.trim?.().length > 20) || harvestedPot) {
                break;
              }
            }
          } finally {
            try {
              if (wasCcOff) {
                player.setOption?.('captions', 'track', {});
                const nowPressed = ccBtn ? ccBtn.getAttribute('aria-pressed') === 'true' : false;
                if (wasCcPressed === false && nowPressed) {
                  if (typeof player.toggleSubtitles === 'function') player.toggleSubtitles();
                  else ccBtn?.click?.();
                }
              } else if (prevTrackOpt && prevTrackOpt.languageCode) {
                player.setOption?.('captions', 'track', prevTrackOpt);
              }
            } catch {}
            document.documentElement.classList.remove('tele-silent-pot-harvest');
          }

          if (!rawCaptionText || rawCaptionText.trim().length <= 20) {
            rawCaptionText = await fetchTrackWithPot(harvestedPot, signedPerfUrl);
          }
        }

        const finalBaseUrl = (() => {
          try {
            const u = new URL(signedPerfUrl || chosen.baseUrl, location.origin);
            u.searchParams.delete('tlang');
            if (harvestedPot && !u.searchParams.get('pot')) u.searchParams.set('pot', harvestedPot);
            u.searchParams.delete('fmt');
            return u.toString();
          } catch {
            return chosen.baseUrl;
          }
        })();

        let rawZhTranslatedText = '';
        const isChineseHardsubCandidate =
          reqIdx < 0 &&
          normBase(chosen.languageCode) !== 'zh' &&
          (prefBase === 'zh' || resolvedAudioMetaBase === 'zh' || titleCourseLang === 'zh') &&
          (resolvedAudioMetaBase === 'zh' || titleCourseLang === 'zh' || /\b(hsk|chinese|mandarin|pinyin|putonghua|cantonese)\b|[\u4e00-\u9fff]/i.test(titleHeadline));

        if (isChineseHardsubCandidate && finalBaseUrl) {
          for (const fmt of ['json3', 'srv3', 'vtt', '']) {
            try {
              const zhUrl = new URL(finalBaseUrl, location.origin);
              zhUrl.searchParams.set('tlang', 'zh-Hans');
              if (harvestedPot && !zhUrl.searchParams.get('pot')) zhUrl.searchParams.set('pot', harvestedPot);
              if (fmt) zhUrl.searchParams.set('fmt', fmt);
              else zhUrl.searchParams.delete('fmt');
              const zr = await doFetch(zhUrl.toString(), { credentials: 'include' });
              if (zr.ok) {
                const zt = await zr.text();
                if (zt && zt.trim().length > 20 && /[\u4e00-\u9fff]/.test(zt)) {
                  rawZhTranslatedText = zt;
                  break;
                }
              }
            } catch {}
          }
        }

        return {
          mismatch: false,
          videoTitle,
          lengthSeconds,
          tracks: mappedTracks,
          chosenIndex: chosen.index,
          chosenLang: chosen.languageCode,
          chosenBaseUrl: finalBaseUrl,
          audioOrigBase: resolvedAudioMetaBase,
          titleCourseLang,
          rawCaptionText,
          rawZhTranslatedText
        };
      } catch {
        return { mismatch: false, tracks: [], videoTitle: document.title, lengthSeconds: 0, rawCaptionText: '' };
      }
    }
  }).catch(() => null);

  const payload = injection?.[0]?.result || { mismatch: false, tracks: [], videoTitle: 'subtitles', lengthSeconds: 0, rawCaptionText: '' };
  if (payload.mismatch) return { ok: false, retry: true, showingAd: Boolean(payload.showingAd), cues: [], tracks: [], fullTranscript: '' };
  const tracks = payload.tracks || [];
  if (!tracks.length) {
    return {
      ok: false,
      retry: false,
      cues: [],
      tracks: [],
      videoTitle: payload.videoTitle,
      lengthSeconds: payload.lengthSeconds,
      fullTranscript: ''
    };
  }
  let selectedIdx = payload.chosenIndex ?? 0;
  let selectedLang = payload.chosenLang || tracks[0]?.languageCode || 'auto';
  const chosenTrackObj = tracks[selectedIdx] || tracks[0] || null;
  let cues = parseCaptionPayloadString(payload.rawCaptionText);
  if (cues.length === 0 && payload.chosenBaseUrl) {
    cues = await fetchCuesFromTrackBaseUrl(payload.chosenBaseUrl);
  }

  let trackCheck = isValidSpeechCaptionTrack(
    cues,
    payload.lengthSeconds,
    payload.videoTitle,
    Boolean(chosenTrackObj?.isAuto)
  );

  // If manual track was rejected as SEO spam / non-speech metadata, fall back to true spoken ASR track
  if (!trackCheck.valid && requestedTrackIndex < 0) {
    const asrFallback = tracks.find((t) => t.isAuto && !t.isTranslated && t.index !== selectedIdx);
    if (asrFallback && asrFallback.baseUrl) {
      const asrCues = await fetchCuesFromTrackBaseUrl(asrFallback.baseUrl);
      const asrCheck = isValidSpeechCaptionTrack(asrCues, payload.lengthSeconds, payload.videoTitle, true);
      if (asrCheck.valid) {
        trackCheck = asrCheck;
        selectedIdx = asrFallback.index;
        selectedLang = asrFallback.languageCode || selectedLang;
      }
    }
  }

  if (!trackCheck.valid) {
    const isSpamOrNoSpeech = trackCheck.reason === 'seo_metadata_track' || trackCheck.reason === 'all_cues_filtered_as_spam_or_nonspeech';
    return {
      ok: false,
      retry: !isSpamOrNoSpeech && cues.length === 0,
      reason: isSpamOrNoSpeech ? 'no_speech_track' : 'empty_cues',
      cues: [],
      tracks: isSpamOrNoSpeech ? [] : tracks,
      videoTitle: payload.videoTitle,
      fullTranscript: ''
    };
  }

  cues = finalizeCueBoundaries(trackCheck.cues);
  const fullTranscript = cues.map((c) => c.text).join(' ');
  return {
    ok: true,
    cues,
    tracks: tracks.map((t) => ({
      index: t.index,
      languageCode: t.languageCode,
      name: t.name,
      isAuto: t.isAuto
    })),
    selectedTrackIndex: selectedIdx,
    language: selectedLang,
    chosenBaseUrl: payload.chosenBaseUrl || '',
    audioOrigBase: payload.audioOrigBase || '',
    titleCourseLang: payload.titleCourseLang || '',
    rawZhTranslatedText: payload.rawZhTranslatedText || '',
    videoTitle: payload.videoTitle,
    lengthSeconds: payload.lengthSeconds,
    fullTranscript
  };
}

async function ensureChineseCuesForHardsubLessonBg(capRes, preferredLang = '', trackIndex = -1) {
  if (!capRes?.ok || !Array.isArray(capRes.cues) || capRes.cues.length === 0 || trackIndex >= 0) {
    return capRes;
  }
  if (normalizeBaseLangTagBg(capRes.language) === 'zh') {
    return capRes;
  }
  const sampleTxt = capRes.cues.slice(0, 8).map((c) => c.text).join(' ');
  if (/[\u4e00-\u9fff]/.test(sampleTxt) && !/[\u3040-\u30ff]/.test(sampleTxt)) {
    return { ...capRes, language: 'zh-CN' };
  }
  const prefBase = normalizeBaseLangTagBg(preferredLang);
  const titleStr = String(capRes.videoTitle || '');
  const isZhTopic =
    capRes.audioOrigBase === 'zh' ||
    capRes.titleCourseLang === 'zh' ||
    detectCourseTitleLangMarkerBg(titleStr) === 'zh' ||
    (/[\u4e00-\u9fff]/.test(titleStr) && !/[\u3040-\u30ff]/.test(titleStr)) ||
    /\b(hsk|chinese|mandarin|pinyin|putonghua|cantonese)\b/i.test(titleStr);

  if (!isZhTopic || (prefBase && prefBase !== 'zh' && capRes.audioOrigBase !== 'zh' && detectCourseTitleLangMarkerBg(titleStr) !== 'zh')) {
    return capRes;
  }

  // 1. Try YouTube's official tlang=zh-Hans timedtext payload if harvested or reachable
  let zhTimedCues = [];
  if (capRes.rawZhTranslatedText) {
    zhTimedCues = parseCaptionPayloadString(capRes.rawZhTranslatedText);
  }
  if (zhTimedCues.length === 0 && capRes.chosenBaseUrl) {
    try {
      const u = new URL(capRes.chosenBaseUrl, 'https://www.youtube.com');
      u.searchParams.set('tlang', 'zh-Hans');
      zhTimedCues = await fetchCuesFromTrackBaseUrl(u.toString());
    } catch {}
  }
  if (zhTimedCues.length > 0 && /[\u4e00-\u9fff]/.test(zhTimedCues.slice(0, 8).map((c) => c.text).join(' '))) {
    const validCheck = isValidSpeechCaptionTrack(zhTimedCues, capRes.lengthSeconds, capRes.videoTitle, false);
    const cleanZhCues = finalizeCueBoundaries(validCheck.valid ? validCheck.cues : zhTimedCues);
    if (cleanZhCues.length > 0) {
      return {
        ...capRes,
        cues: cleanZhCues,
        language: 'zh-CN',
        reconstructedChineseSub: 'youtube_tlang',
        fullTranscript: cleanZhCues.map((c) => c.text).join(' ')
      };
    }
  }

  // 2. Fallback: 1-to-1 aligned GTX translation from soft-CC (e.g. '.en') -> Simplified Chinese ('zh-CN')
  try {
    const srcLines = capRes.cues.map((c) => c.text);
    const zhLines = [];
    const srcLang = capRes.language || 'auto';
    for (let i = 0; i < srcLines.length; i += 60) {
      const chunk = srcLines.slice(i, i + 60);
      const tr = await translateBatchViaGTX(chunk, 'zh-CN', srcLang);
      const arr = Array.isArray(tr?.translations) ? tr.translations : [];
      for (let k = 0; k < chunk.length; k++) {
        zhLines.push(String(arr[k] || chunk[k]).trim());
      }
    }
    if (zhLines.length === capRes.cues.length && /[\u4e00-\u9fff]/.test(zhLines.slice(0, 8).join(' '))) {
      const rebuiltCues = capRes.cues.map((c, idx) => ({
        ...c,
        text: zhLines[idx] || c.text
      }));
      return {
        ...capRes,
        cues: rebuiltCues,
        language: 'zh-CN',
        reconstructedChineseSub: 'gtx_zh_cn',
        fullTranscript: rebuiltCues.map((c) => c.text).join(' ')
      };
    }
  } catch {}

  return capRes;
}

// Trích xuất trọn bộ 100% phụ đề từ giây 00:00 đến hết video (hỗ trợ cả SPA chuyển bài & Shorts trên YouTube)
async function extractFullVideoCaptionsDirect({ tabId = null, videoId = '', url = '', trackIndex = -1, preferredLang = '' }) {
  const cleanId = extractYtIdFromAnyUrl(videoId || url);
  if (!cleanId) {
    return { ok: false, error: 'Không xác định được mã Video ID.' };
  }

  let effectivePrefLang = normalizeBaseLangTagBg(preferredLang);
  if (!effectivePrefLang) {
    try {
      const profSt = await TeleCore.Storage.safeStorageGet(['userLearningProfile']);
      effectivePrefLang = normalizeBaseLangTagBg(profSt?.userLearningProfile?.studyLanguage || '');
    } catch {}
  }

  const cacheKey = `yt_full_cap_v605::${cleanId}::${trackIndex}::${effectivePrefLang || 'auto'}`;
  const cached = await lruGet(cacheKey);
  if (cached && Array.isArray(cached.cues) && cached.cues.length > 0) {
    return { ...cached, fromCache: true };
  }

  // Tự động tìm tab YouTube đang mở đúng video này nếu caller (ví dụ Popup) không truyền tabId
  let effectiveTabId = tabId;
  if (!effectiveTabId) {
    try {
      const ytTabs = await chrome.tabs.query({ url: '*://*.youtube.com/*' });
      const matchedTab = (ytTabs || []).find((t) => extractYtIdFromAnyUrl(t?.url || '') === cleanId);
      if (matchedTab?.id) effectiveTabId = matchedTab.id;
    } catch {}
  }

  // Strategy 1: Trích xuất trực tiếp từ MAIN-world ytInitialPlayerResponse / player.getPlayerResponse() + POT Bridge
  if (effectiveTabId) {
    let mainRes = await extractYouTubeCaptionTracks(effectiveTabId, cleanId, trackIndex, effectivePrefLang);
    if (mainRes?.ok && Array.isArray(mainRes.cues) && mainRes.cues.length > 0) {
      mainRes = await ensureChineseCuesForHardsubLessonBg(mainRes, effectivePrefLang, trackIndex);
      const cleanMainRes = { ...mainRes };
      delete cleanMainRes.rawZhTranslatedText;
      delete cleanMainRes.chosenBaseUrl;
      await lruSet(cacheKey, cleanMainRes);
      return cleanMainRes;
    }
    if (mainRes?.reason === 'no_speech_track') {
      return {
        ok: false,
        retry: false,
        reason: 'no_speech_track',
        cues: [],
        tracks: [],
        fullTranscript: '',
        error: 'Video này không có lời thoại hợp lệ (chỉ có nhạc hoặc tiêu đề SEO).'
      };
    }
    if (mainRes?.showingAd) {
      return {
        ok: false,
        showingAd: true,
        retry: true,
        cues: [],
        tracks: [],
        fullTranscript: '',
        error: 'Trình phát YouTube đang hiển thị quảng cáo.'
      };
    }
  }

  const resolveFromPlayerResponse = async (pr) => {
    const rawTracks = pr?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
    if (!rawTracks.length) return null;
    const mappedTracks = rawTracks.map((t, idx) => {
      const rawBaseUrl = String(t.baseUrl || '');
      const isTranslated = /[?&]tlang=[^&]+/i.test(rawBaseUrl);
      let cleanBaseUrl = rawBaseUrl;
      try {
        const u = new URL(rawBaseUrl, 'https://www.youtube.com');
        u.searchParams.delete('tlang');
        cleanBaseUrl = u.toString();
      } catch {}
      return {
        index: idx,
        baseUrl: cleanBaseUrl,
        languageCode: t.languageCode,
        vssId: t.vssId || '',
        kind: t.kind || '',
        name: t.name?.simpleText || t.name?.runs?.[0]?.text || t.languageCode,
        isTranslated,
        isAuto: Boolean(t.kind === 'asr' || String(t.vssId || '').startsWith('a.'))
      };
    });
    const prTitle = pr?.videoDetails?.title || `YouTube_${cleanId}`;
    const prLenSec = Number(pr?.videoDetails?.lengthSeconds) || 0;
    let chosen = (trackIndex >= 0 && trackIndex < mappedTracks.length)
      ? mappedTracks[trackIndex]
      : selectOriginalVideoCaptionTrackBg(pr, mappedTracks, '', effectivePrefLang);
    if (!chosen) return null;
    let rawCues = await fetchCuesFromTrackBaseUrl(chosen.baseUrl);
    let check = isValidSpeechCaptionTrack(rawCues, prLenSec, prTitle, Boolean(chosen.isAuto));
    if (!check.valid && trackIndex < 0) {
      const asrAlt = mappedTracks.find((t) => t.isAuto && !t.isTranslated && t.index !== chosen.index);
      if (asrAlt) {
        const asrCues = await fetchCuesFromTrackBaseUrl(asrAlt.baseUrl);
        const asrCheck = isValidSpeechCaptionTrack(asrCues, prLenSec, prTitle, true);
        if (asrCheck.valid) {
          chosen = asrAlt;
          check = asrCheck;
        }
      }
    }
    if (!check.valid) {
      if (check.reason === 'seo_metadata_track' || check.reason === 'all_cues_filtered_as_spam_or_nonspeech') {
        return { ok: false, noSpeechTrack: true, cues: [] };
      }
      return null;
    }
    const cues = finalizeCueBoundaries(check.cues);
    const baseResult = {
      ok: true,
      cues,
      tracks: mappedTracks.map(({ index, languageCode, name, isAuto }) => ({ index, languageCode, name, isAuto })),
      selectedTrackIndex: chosen.index,
      language: chosen.languageCode || 'auto',
      chosenBaseUrl: chosen.baseUrl || '',
      audioOrigBase: normalizeBaseLangTagBg(
        pr?.videoDetails?.defaultAudioLanguage ||
        pr?.microformat?.playerMicroformatRenderer?.defaultAudioLanguage ||
        ''
      ),
      videoTitle: prTitle,
      lengthSeconds: prLenSec,
      fullTranscript: cues.map((c) => c.text).join(' ')
    };
    const finalResult = await ensureChineseCuesForHardsubLessonBg(baseResult, effectivePrefLang, trackIndex);
    delete finalResult.chosenBaseUrl;
    return finalResult;
  };

  // Strategy 2: Tải HTML trang watch để lấy ytInitialPlayerResponse mới nhất
  try {
    const watchRes = await fetchWithTimeout(`https://www.youtube.com/watch?v=${encodeURIComponent(cleanId)}`, {}, 10500, 1);
    if (watchRes.ok) {
      const html = await watchRes.text();
      const pr = extractBalancedJsonFromHtml(html, 'ytInitialPlayerResponse');
      if (pr && (!pr?.videoDetails?.videoId || pr.videoDetails.videoId === cleanId)) {
        const resolved = await resolveFromPlayerResponse(pr);
        if (resolved?.noSpeechTrack) {
          return { ok: false, retry: false, reason: 'no_speech_track', cues: [], tracks: [], fullTranscript: '' };
        }
        if (resolved && resolved.cues?.length > 0) {
          await lruSet(cacheKey, resolved);
          return resolved;
        }
      }
    }
  } catch {}

  // Strategy 3: YouTubei Innertube Player Endpoint (IOS -> WEB_EMBEDDED_PLAYER -> ANDROID -> WEB, không bao giờ cache rỗng)
  const innertubeSpecs = [
    {
      clientIdHeader: '5',
      client: {
        clientName: 'IOS',
        clientVersion: '20.10.4',
        deviceMake: 'Apple',
        deviceModel: 'iPhone16,2',
        osName: 'iPhone',
        osVersion: '18.3.1.22D72',
        hl: 'en',
        gl: 'US'
      }
    },
    {
      clientIdHeader: '56',
      thirdPartyEmbedUrl: `https://www.youtube.com/embed/${encodeURIComponent(cleanId)}`,
      client: {
        clientName: 'WEB_EMBEDDED_PLAYER',
        clientVersion: '1.20250304.01.00',
        hl: 'en',
        gl: 'US'
      }
    },
    {
      clientIdHeader: '3',
      client: {
        clientName: 'ANDROID',
        clientVersion: '20.10.38',
        androidSdkVersion: 34,
        osName: 'Android',
        osVersion: '14',
        hl: 'en',
        gl: 'US'
      }
    },
    {
      clientIdHeader: '1',
      client: {
        clientName: 'WEB',
        clientVersion: '2.20250304.01.00',
        hl: 'en',
        gl: 'US'
      }
    }
  ];

  for (const spec of innertubeSpecs) {
    try {
      const contextPayload = spec.thirdPartyEmbedUrl
        ? { client: spec.client, thirdParty: { embedUrl: spec.thirdPartyEmbedUrl } }
        : { client: spec.client };
      const itRes = await fetchWithTimeout(
        'https://www.youtube.com/youtubei/v1/player?prettyPrint=false',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-YouTube-Client-Name': spec.clientIdHeader,
            'X-YouTube-Client-Version': spec.client.clientVersion
          },
          body: JSON.stringify({
            videoId: cleanId,
            contentCheckOk: true,
            racyCheckOk: true,
            context: contextPayload
          })
        },
        9500,
        1
      );
      if (itRes.ok) {
        const itJson = await itRes.json();
        const resolved = await resolveFromPlayerResponse(itJson);
        if (resolved?.noSpeechTrack) {
          return { ok: false, retry: false, reason: 'no_speech_track', cues: [], tracks: [], fullTranscript: '' };
        }
        if (resolved && Array.isArray(resolved.cues) && resolved.cues.length > 0) {
          await lruSet(cacheKey, resolved);
          return resolved;
        }
      }
    } catch {}
  }

  return {
    ok: false,
    cues: [],
    tracks: [],
    fullTranscript: '',
    error: 'Video này hiện không có bản phụ đề (CC) trên máy chủ YouTube.'
  };
}

async function inspectRemoteYouTubeSubtitleFit(videoId) {
  const cleanId = String(videoId || '').trim();
  if (!cleanId) return { ok: false, error: 'Video ID không hợp lệ.' };
  const profStore = await TeleCore.Storage.safeStorageGet(['userLearningProfile']);
  const studyLg = TeleCore.Schema?.normalizeStudyLang
    ? TeleCore.Schema.normalizeStudyLang(profStore?.userLearningProfile?.studyLanguage || 'en')
    : 'en';
  const cacheKey = normalizeCacheKey('sub_fit_v2', studyLg, cleanId);
  const cached = await lruGet(cacheKey);
  if (cached) return { ...cached, fromCache: true };

  const catalogMatch = (TeleCore.VideoRecommender?.EXPLORE_VIDEO_CATALOG || []).find((v) => v.videoId === cleanId);
  if (catalogMatch) {
    const res = {
      ok: true,
      hasSubtitles: true,
      videoTitle: catalogMatch.title,
      durationSec: catalogMatch.durationSec,
      isDurationIdeal: catalogMatch.durationSec >= 300 && catalogMatch.durationSec <= 600,
      isLevelIdeal: true,
      estimatedCefr: catalogMatch.cefrBand || catalogMatch.cefr,
      speechWpm: catalogMatch.speechWpm,
      a2b1CoveragePct: catalogMatch.a2b1CoveragePct,
      recommendedSpeed: 1.0,
      badgeTone: 'emerald',
      verdictVi: `✅ Chuẩn ${catalogMatch.cefr} (${catalogMatch.speechWpm} WPM • ${catalogMatch.a2b1CoveragePct}% từ vựng A2–B1 • Thời lượng ${catalogMatch.durationLabel} vừa khít phiên học).`
    };
    await lruSet(cacheKey, res);
    return res;
  }

  const cap = await extractFullVideoCaptionsDirect({ videoId: cleanId, trackIndex: -1, preferredLang: studyLg });
  if (cap?.ok && cap.cues?.length > 0) {
    const detectedLg = detectTranscriptStudyLangBg(cap.cues, studyLg);
    const fit = TeleCore.VideoRecommender.analyzeSubtitleSuitability({
      cues: cap.cues,
      durationSeconds: cap.lengthSeconds,
      videoTitle: cap.videoTitle,
      lang: detectedLg
    });
    await lruSet(cacheKey, fit);
    return fit;
  }

  const scaleMeta = TeleCore.Schema?.getLevelScaleForLang?.(studyLg) || { nameVi: 'ngoại ngữ' };
  return {
    ok: false,
    hasSubtitles: false,
    error: cap?.error || `Không tìm thấy phụ đề ${scaleMeta.nameVi} (CC) cho video này.`
  };
}

async function checkSiteEligibility(tabUrl) {
  const cfg = await TeleCore.Storage.safeStorageGet(['extensionEnabled', 'siteAllowlist', 'siteBlocklist', 'excludedDomains']);
  const combinedBlocklist = [
    ...(Array.isArray(cfg.siteBlocklist) ? cfg.siteBlocklist : []),
    ...(Array.isArray(cfg.excludedDomains) ? cfg.excludedDomains : [])
  ];
  const policy = TeleCore.SitePolicy.evaluateUrlPolicy(tabUrl, cfg.siteAllowlist || [], combinedBlocklist);
  if (!policy.allowed) {
    return { eligible: false, hasPermission: false, policy, extensionEnabled: cfg.extensionEnabled !== false };
  }
  const hasPermission = await TeleCore.SitePolicy.hasOriginPermission(tabUrl);
  return { eligible: true, hasPermission, policy, extensionEnabled: cfg.extensionEnabled !== false };
}

const LAZY_FEATURE_BUNDLES = Object.freeze({
  bootstrap: {
    css: [],
    js: ['content_bootstrap.js']
  },
  translate_core: {
    css: ['styles_injected.css'],
    js: ['core/error_handler.js', 'core/storage_schema.js', 'core/cloud_config.js', 'core/account_sync.js', 'core/voice_studio.js', 'core/mascot_engine.js', 'core/bilingual_reader.js', 'content_global.js']
  },
  deep_dictionary: {
    css: [],
    js: ['core/vocab_packs.js', 'core/deep_dictionary.js', 'core/grammar_hub.js']
  },
  quiz_tracks: {
    css: [],
    js: ['core/learning_tracks.js', 'core/lemma_quiz_solver.js']
  },
  mascot: {
    css: [],
    js: ['core/mascot_engine.js']
  },
  universal_video_sub: {
    css: [],
    js: ['core/universal_video_sub.js']
  },
  video_subtitles: {
    css: ['styles_injected.css'],
    js: ['core/error_handler.js', 'core/storage_schema.js', 'core/cloud_config.js', 'core/account_sync.js', 'core/voice_studio.js', 'core/subtitle_styler.js', 'core/mascot_engine.js', 'content_media.js']
  }
});

async function injectFeatureBundle(tabId, tabUrl = '', bundleName = 'translate_core') {
  if (!tabId || !/^(?:https?|file):\/\//i.test(tabUrl)) return false;
  const spec = LAZY_FEATURE_BUNDLES[bundleName];
  if (!spec) return false;
  const check = await checkSiteEligibility(tabUrl);
  if (!check.eligible || !check.hasPermission) return false;
  return withInFlightDedup(`bundle::${tabId}::${bundleName}`, async () => {
    try {
      if (spec.css.length > 0) {
        await chrome.scripting.insertCSS({ target: { tabId }, files: spec.css });
      }
      if (bundleName === 'video_subtitles' && /youtube\.com/i.test(tabUrl)) {
        ensureYouTubeMainWorldPotBridge(tabId).catch(() => {});
      }
      if (spec.js.length > 0) {
        await chrome.scripting.executeScript({ target: { tabId }, files: spec.js });
      }
      return true;
    } catch {
      return false;
    }
  });
}

async function ensureTabScriptsInjected(tabId, tabUrl = '') {
  if (!tabId || !/^(?:https?|file):\/\//i.test(tabUrl)) return false;
  const okCore = await injectFeatureBundle(tabId, tabUrl, 'translate_core');
  if (!okCore) return false;
  if (/youtube\.com|netflix\.com|ted\.com|coursera\.org/i.test(tabUrl)) {
    await injectFeatureBundle(tabId, tabUrl, 'video_subtitles');
  }
  return true;
}

if (chrome.tabs?.onUpdated) {
  chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.status !== 'complete' || !tab?.url || !/^(?:https?|file):\/\//i.test(tab.url)) return;
    if (/youtube\.com|netflix\.com|ted\.com|coursera\.org/i.test(tab.url)) return;
    const check = await checkSiteEligibility(tab.url);
    if (check.extensionEnabled && check.eligible && check.hasPermission) {
      await injectFeatureBundle(tabId, tab.url, 'bootstrap');
    }
  });
}

function sendTabMessageSafe(tabId, payload, tabUrl = '') {
  if (!tabId) return;
  try {
    chrome.tabs.sendMessage(tabId, payload, async () => {
      if (chrome.runtime.lastError && tabUrl && /^(?:https?|file):\/\//i.test(tabUrl)) {
        const ok = await ensureTabScriptsInjected(tabId, tabUrl);
        if (ok) {
          try {
            chrome.tabs.sendMessage(tabId, payload, () => { void chrome.runtime.lastError; });
          } catch {}
        }
      }
    });
  } catch {}
}

async function executeShortcutAction(action, explicitTabId = null) {
  const now = Date.now();
  const sess = await getEphemeralSwState();
  const prevExec = sess?.lastShortcutExec || { action: '', ts: 0 };
  if (prevExec.action === action && now - (Number(prevExec.ts) || 0) < 350) {
    return { ok: true, deduped: true };
  }
  await setEphemeralSwState({ lastShortcutExec: { action, ts: now } });

  let tabId = explicitTabId;
  let tabUrl = '';
  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tabId) {
    tabId = activeTab?.id || null;
  }
  if (activeTab?.id === tabId) {
    tabUrl = activeTab?.url || '';
  }

  const store = await TeleCore.Storage.safeStorageGet(['extensionEnabled', 'phraseChunkingEnabled']);
  if (action === 'toggleMasterPower') {
    const next = store.extensionEnabled === false;
    await TeleCore.Storage.safeStorageSet({ extensionEnabled: next });
    sendTabMessageSafe(tabId, {
      type: 'HALOW_TOAST',
      title: 'Tele Language',
      message: next ? 'Đã bật không gian học tập' : 'Đã tạm dừng tiện ích',
      badge: next ? 'ON' : 'OFF',
      tone: next ? 'emerald' : 'slate'
    });
    return { ok: true, value: next };
  }

  if (store.extensionEnabled === false) {
    sendTabMessageSafe(tabId, {
      type: 'HALOW_TOAST',
      title: 'Tele Language đang tắt',
      message: 'Nhấn Alt+Shift+H để bật lại nguồn tiện ích',
      badge: 'OFF',
      tone: 'amber'
    });
    return { ok: false, disabled: true };
  }

  if (action === 'togglePhraseChunking') {
    const next = store.phraseChunkingEnabled === false;
    await TeleCore.Storage.safeStorageSet({ phraseChunkingEnabled: next });
    sendTabMessageSafe(tabId, {
      type: 'HALOW_TOAST',
      title: 'Tách cụm từ & Cấu trúc câu',
      message: next
        ? 'Đã bật nhận diện Phrasal Verbs, Idioms & Clauses trên phụ đề'
        : 'Đã tắt tô sáng cụm từ trên phụ đề',
      badge: next ? 'ON' : 'OFF',
      tone: next ? 'emerald' : 'slate'
    });
    return { ok: true, value: next };
  }

  if (action === 'toggleQuickTranslate') {
    sendTabMessageSafe(tabId, { type: 'HALOW_SHORTCUT_QUICK_TRANSLATE' }, tabUrl);
    return { ok: true };
  }

  if (action === 'saveHoveredVocab') {
    sendTabMessageSafe(tabId, { type: 'HALOW_SHORTCUT_SAVE_HOVERED' }, tabUrl);
    return { ok: true };
  }

  if (action === 'openStudioWorkspace' || action === 'wsVideoStudio') {
    if (activeTab?.id && /(?:youtube\.com\/watch|netflix\.com\/watch|ted\.com\/talks|coursera\.org\/learn)/i.test(activeTab.url || '')) {
      sendTabMessageSafe(activeTab.id, { type: 'OPEN_AI_VIDEO_DIGEST' }, activeTab.url || '');
      return { ok: true, mode: 'video_digest' };
    }
    const studioUrl = chrome.runtime.getURL('flashcards.html?nav=session&skipGate=1');
    const existingTabs = await chrome.tabs.query({ url: `${chrome.runtime.getURL('flashcards.html')}*` }).catch(() => []);
    if (existingTabs?.length && existingTabs[0].id) {
      await chrome.tabs.update(existingTabs[0].id, { active: true });
      return { ok: true, mode: 'focused_studio' };
    }
    await chrome.tabs.create({ url: studioUrl });
    return { ok: true, mode: 'opened_studio' };
  }

  return { ok: false, error: 'Unknown shortcut action' };
}

chrome.commands.onCommand.addListener((command) => {
  const map = {
    'toggle-master-power': 'toggleMasterPower',
    'toggle-phrase-chunking': 'togglePhraseChunking',
    'toggle-quick-translate': 'toggleQuickTranslate',
    'save-hovered-vocab': 'saveHoveredVocab'
  };
  const action = map[command];
  if (action) executeShortcutAction(action);
});

async function fetchDeepWordProfile(text, context = '', targetLang = 'vi', forceAI = false, selectedRaw = '', sourceLangHint = '') {
  const profStore = await TeleCore.Storage.safeStorageGet(['userLearningProfile']);
  const studyLang = TeleCore.LearningTracks?.normalizeLanguageId?.(sourceLangHint || profStore.userLearningProfile?.studyLanguage || 'en') || 'en';
  const clean = String(text || '').trim().replace(/\s+/g, ' ');
  if (!clean) return { ok: false, error: 'Vui lòng nhập từ hoặc cụm từ cần tra.' };
  const effLang = TeleCore.DeepDict?.detectWordLanguage?.(clean, studyLang) || studyLang;
  const cacheKey = normalizeCacheKey(forceAI ? 'deep_ai_v56' : 'deep_v56', `${effLang}->${targetLang}`, `${selectedRaw || clean}::${clean}`, context.slice(0, 70));
  const cached = await lruGet(cacheKey);
  if (cached) return { ...cached, fromCache: true };

  const localFallbackHit = TeleCore.DeepDict?.lookupLocalInstantLexicon?.(selectedRaw || clean, effLang)
    || TeleCore.DeepDict?.lookupLocalInstantLexicon?.(clean, effLang);
  const baseDict = await translateDictionaryRankedGTX(clean, targetLang, 'auto', context, '', '', selectedRaw || clean).catch(() => ({
    translatedText: localFallbackHit?.meaning || '',
    phonetic: localFallbackHit?.phonetic || '',
    pos: localFallbackHit?.pos || 'Từ vựng',
    grammarTag: localFallbackHit?.pos || inferGrammarTag(clean),
    cefrLevel: localFallbackHit?.cefrLevel || estimateCefrLevel(clean),
    rankedGroups: localFallbackHit ? [{ pos: localFallbackHit.pos || 'Từ vựng', meanings: [localFallbackHit.meaning], topSynonyms: [] }] : [],
    contextTranslated: ''
  }));

  const effectiveHead = baseDict.didYouMean || clean;
  const isSingleWord = effLang === 'en' && !effectiveHead.includes(' ') && /^[a-zA-Z'-]+$/.test(effectiveHead);

  const dictApiPromise = isSingleWord
    ? fetchWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(effectiveHead.toLowerCase())}`, {}, 4000, 0)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
    : Promise.resolve(null);

  const datamuseCollocPromise = isSingleWord
    ? Promise.all([
        fetchWithTimeout(`https://api.datamuse.com/words?rel_jjb=${encodeURIComponent(effectiveHead.toLowerCase())}&max=3`, {}, 3200, 0)
          .then((r) => (r.ok ? r.json() : []))
          .catch(() => []),
        fetchWithTimeout(`https://api.datamuse.com/words?lc=${encodeURIComponent(effectiveHead.toLowerCase())}&max=4`, {}, 3200, 0)
          .then((r) => (r.ok ? r.json() : []))
          .catch(() => []),
        fetchWithTimeout(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(effectiveHead.toLowerCase())}&max=4`, {}, 3200, 0)
          .then((r) => (r.ok ? r.json() : []))
          .catch(() => [])
      ])
    : Promise.resolve([[], [], []]);

  const [dictJson, [dmAdjBefore, dmRightColloc, dmSyns]] = await Promise.all([dictApiPromise, datamuseCollocPromise]);

  let englishDefinition = '';
  let apiPhonetic = baseDict.phonetic || '';
  const rawExamplesEn = [];
  const rawSynonyms = [];
  const rawAntonyms = [];

  if (Array.isArray(dictJson) && dictJson[0]) {
    const entry = dictJson[0];
    if (!apiPhonetic && entry.phonetic) apiPhonetic = entry.phonetic;
    if (!apiPhonetic && Array.isArray(entry.phonetics)) {
      const foundP = entry.phonetics.find((p) => p?.text);
      if (foundP?.text) apiPhonetic = foundP.text;
    }
    for (const m of entry.meanings || []) {
      for (const s of m.synonyms || []) {
        if (s && rawSynonyms.length < 5) rawSynonyms.push(s);
      }
      for (const a of m.antonyms || []) {
        if (a && rawAntonyms.length < 4) rawAntonyms.push(a);
      }
      for (const d of m.definitions || []) {
        if (!englishDefinition && d?.definition) englishDefinition = d.definition;
        if (d?.example && rawExamplesEn.length < 3) rawExamplesEn.push(d.example);
      }
    }
  }

  for (const grp of baseDict.rankedGroups || []) {
    for (const syn of grp.topSynonyms || []) {
      if (syn && !rawSynonyms.includes(syn)) rawSynonyms.push(syn);
    }
  }
  for (const ds of dmSyns || []) {
    if (ds?.word && !rawSynonyms.includes(ds.word)) rawSynonyms.push(ds.word);
  }

  const rawCollocStrings = [];
  for (const item of dmAdjBefore || []) {
    if (item?.word && item.word.length >= 3) {
      rawCollocStrings.push(`${item.word} ${effectiveHead.toLowerCase()}`);
    }
  }
  for (const item of dmRightColloc || []) {
    if (item?.word && item.word.length >= 2 && !/^(and|or|but|the|a|an)$/i.test(item.word)) {
      rawCollocStrings.push(`${effectiveHead.toLowerCase()} ${item.word}`);
    }
  }

  const uniqueCollocs = Array.from(new Set(rawCollocStrings)).slice(0, 4);
  const uniqueExamplesEn = Array.from(new Set(rawExamplesEn)).slice(0, 2);
  const batchToTranslate = [...uniqueExamplesEn, ...uniqueCollocs];
  const batchTransRes = batchToTranslate.length > 0
    ? await translateBatchViaGTX(batchToTranslate, targetLang).catch(() => ({ translations: [] }))
    : { translations: [] };
  const transArr = batchTransRes.translations || [];

  const translatedExamples = uniqueExamplesEn.map((enStr, idx) => ({
    en: enStr,
    vi: transArr[idx] || ''
  }));
  const translatedCollocations = uniqueCollocs.map((phr, idx) => ({
    phrase: phr,
    meaning: transArr[uniqueExamplesEn.length + idx] || ''
  }));

  let profile = TeleCore.DeepDict.synthesizeLocalDeepProfile({
    word: effectiveHead,
    lang: effLang,
    translatedText: baseDict.translatedText || localFallbackHit?.meaning || '',
    phonetic: apiPhonetic,
    pos: baseDict.pos || '',
    grammarTag: baseDict.grammarTag || inferGrammarTag(effectiveHead),
    cefrLevel: baseDict.cefrLevel || estimateCefrLevel(effectiveHead),
    rankedGroups: baseDict.rankedGroups || [],
    examples: translatedExamples,
    collocations: translatedCollocations,
    synonyms: rawSynonyms,
    antonyms: rawAntonyms,
    englishDefinition,
    context,
    contextTranslated: baseDict.contextTranslated || ''
  });

  const aiCfg = await TeleCore.Storage.safeStorageGet(['aiApiKey', 'aiFeatureEnabled']);
  const hasAiKey = Boolean(String(aiCfg.aiApiKey || '').trim()) && aiCfg.aiFeatureEnabled !== false;

  if (hasAiKey && (forceAI || !TeleCore.DeepDict.CURATED_DEEP_LEXICON[effectiveHead.toLowerCase()])) {
    try {
      const langMeta = TeleCore.LearningTracks?.getLanguageMeta?.(effLang) || { nameVi: 'Tiếng Anh' };
      const sysPrompt = TeleCore.DeepDict.buildSystemPromptDeepLexicon ? TeleCore.DeepDict.buildSystemPromptDeepLexicon(langMeta.nameVi) : TeleCore.DeepDict.SYSTEM_PROMPT_DEEP_LEXICON;
      const usrPrompt = `Target Language: ${langMeta.nameVi} (${effLang})\nTarget Word/Phrase ONLY: "${effectiveHead}" (Original surface form: "${selectedRaw || clean}")\nPrimary Everyday Meaning (VI): "${profile.translatedText}"\nHidden Context Sentence (DO NOT translate this whole sentence as the word's meaning): "${context || effectiveHead}"\nProvide deep lexical JSON in ${langMeta.nameVi} + Vietnamese explanation.`;
      const rawJson = await callAI(sysPrompt, usrPrompt, null, { jsonMode: true, timeoutMs: 12000 });
      const aiParsed = extractJsonObject(rawJson);
      const cefr = aiParsed.cefrLevel || profile.cefrLevel;
      const cefrMeta = TeleCore.DeepDict.CEFR_DESCRIPTIONS[cefr] || TeleCore.DeepDict.CEFR_DESCRIPTIONS.B1;
      profile = {
        ...profile,
        usedAI: true,
        cefrLevel: cefr,
        cefrBandLabel: cefrMeta.band,
        registerVi: aiParsed.registerVi || profile.registerVi,
        posSummary: aiParsed.posSummary || profile.posSummary,
        grammarPattern: aiParsed.grammarPattern || profile.grammarPattern,
        wordFamily: Array.isArray(aiParsed.wordFamily) && aiParsed.wordFamily.length ? aiParsed.wordFamily : profile.wordFamily,
        examples: Array.isArray(aiParsed.examples) && aiParsed.examples.length ? aiParsed.examples.slice(0, 3) : profile.examples,
        collocations: Array.isArray(aiParsed.collocations) && aiParsed.collocations.length ? aiParsed.collocations.slice(0, 5) : profile.collocations,
        synonyms: Array.isArray(aiParsed.synonyms) && aiParsed.synonyms.length ? aiParsed.synonyms.slice(0, 4) : profile.synonyms,
        antonyms: Array.isArray(aiParsed.antonyms) && aiParsed.antonyms.length ? aiParsed.antonyms.slice(0, 4) : profile.antonyms,
        commonMistake: aiParsed.commonMistake?.noteVi ? aiParsed.commonMistake : profile.commonMistake
      };
    } catch {}
  }

  await lruSet(cacheKey, profile);
  return profile;
}

async function fetchRealVocabPhoto(rawWord, translation = '') {
  const cleanWord = String(rawWord || '').replace(/\([^)]*\)/g, '').trim();
  if (!cleanWord) return { ok: false };
  const cacheKey = normalizeCacheKey('vocab_img_v4', 'en', cleanWord);
  const cached = await lruGet(cacheKey);
  if (cached) return { ok: true, imageUrl: cached, fromCache: true };

  let queryEn = cleanWord;
  if (/[^\x00-\x7F]/.test(cleanWord)) {
    const tr = await quickTranslateSentence(translation || cleanWord, 'en', 'auto').catch(() => '');
    if (tr) queryEn = tr.replace(/[^a-zA-Z\s-]/g, ' ').trim();
  }
  const primaryTerm = queryEn.split(/[,;/]/)[0].trim();
  if (primaryTerm && primaryTerm.split(/\s+/).length <= 3) {
    try {
      const wikiTitle = encodeURIComponent(primaryTerm.replace(/\s+/g, '_'));
      const wRes = await fetchWithTimeout(`https://en.wikipedia.org/api/rest_v1/page/summary/${wikiTitle}`, {}, 5500);
      if (wRes.ok) {
        const wJson = await wRes.json();
        const thumb = wJson?.thumbnail?.source || '';
        const wikiDesc = String(wJson?.description || '');
        const isBadWikiType = wJson?.type === 'disambiguation' || /\b(disambiguation|film|album|song|single|band|novel|surname|given name|television|tv series|episode|magazine|newspaper)\b/i.test(wikiDesc);
        if (!isBadWikiType && thumb && /^https:\/\//i.test(thumb) && !/\.svg(\.png)?$/i.test(thumb) && !/icon|logo|symbol|flag|map|chart|diagram|commons-logo|coat_of_arms/i.test(thumb)) {
          await lruSet(cacheKey, thumb);
          return { ok: true, imageUrl: thumb, source: 'wikipedia' };
        }
      }
    } catch {}
  }

  const fallbackImg = TeleCore.VocabVisuals?.resolveInstantCardImage?.({ word: cleanWord, translation }) || '';
  if (fallbackImg) {
    await lruSet(cacheKey, fallbackImg);
    return { ok: true, imageUrl: fallbackImg, source: 'curated_unsplash' };
  }
  return { ok: false };
}

async function evaluateWritingPassageWithAI({ topicTitle, vietnameseSource, modelAnswer, userPassage, isParaphrase = false, targetLanguage = 'Tiếng Anh', level = 'B1' }) {
  const store = await TeleCore.Storage.safeStorageGet(['aiApiKey', 'aiFeatureEnabled', 'userLearningProfile']);
  const hasKey = Boolean(String(store.aiApiKey || '').trim()) && store.aiFeatureEnabled !== false;
  if (!hasKey) {
    return {
      ok: false,
      error: 'Đang dùng bộ chấm 4 tiêu chí IELTS cục bộ (miễn phí). Nhập Gemini / OpenAI API Key trong Cài đặt nếu bạn muốn AI chấm sâu từng từ.'
    };
  }
  const sys = `Bạn là Giám khảo chấm kỹ năng Viết ${targetLanguage} cao cấp của Tele Language.
QUY TẮC CỐT LÕI: Đáp án mẫu chỉ là tham khảo — nếu học viên viết bằng ${targetLanguage} khác đáp án mẫu nhưng đúng nghĩa, tự nhiên và đúng ngữ pháp ${targetLanguage} thì VẪN ĐẠT ĐIỂM TUYỆT ĐỐI. Mọi gợi ý nâng cấp (lexicalUpgrades.to) và câu sửa (corrections.better) BẮT BUỘC viết bằng ${targetLanguage}.
CHỈ trả về JSON hợp lệ theo cấu trúc:
{
  "score": 86,
  "band": "7.0",
  "summaryVi": "Nhận xét tổng quan 2 câu bằng tiếng Việt",
  "criteria": {
    "taskResponse": { "score": 88, "band": "7.0", "labelVi": "Đáp ứng nội dung (Task Response)", "noteVi": "Nhận xét ngắn 1 câu" },
    "coherence": { "score": 84, "band": "6.5", "labelVi": "Độ mạch lạc (Coherence & Cohesion)", "noteVi": "Nhận xét ngắn 1 câu" },
    "lexical": { "score": 86, "band": "7.0", "labelVi": "Vốn từ vựng (Lexical Resource)", "noteVi": "Nhận xét ngắn 1 câu" },
    "grammar": { "score": 86, "band": "7.0", "labelVi": "Độ chính xác & Đa dạng ngữ pháp", "noteVi": "Nhận xét ngắn 1 câu" }
  },
  "lexicalUpgrades": [
    { "from": "cụm cơ bản", "to": "cụm nâng cao bằng ${targetLanguage}", "level": "${level}", "meaningVi": "nghĩa tiếng Việt" }
  ],
  "corrections": [
    { "original": "cụm chưa chuẩn", "better": "cách sửa tự nhiên bằng ${targetLanguage}", "reasonVi": "lý do ngắn gọn" }
  ]
}`;
  const usr = `Ngôn ngữ đích: ${targetLanguage} (${level})
Chế độ: ${isParaphrase ? `Viết lại nâng cấp câu ${targetLanguage}` : `Dịch đoạn Việt -> ${targetLanguage}`}
Chủ đề: ${topicTitle}
Câu / Đoạn gốc:
"${vietnameseSource}"

Đáp án tham khảo (${targetLanguage}):
"${modelAnswer}"

Bài viết của học viên:
"${userPassage}"

Hãy chấm tách bạch 4 tiêu chí và gợi ý nâng cấp từ vựng/biểu hiện ${targetLanguage}.`;

  const raw = await callAI(sys, usr, null, { jsonMode: true, timeoutMs: 22000 });
  const parsed = extractJsonObject(raw);
  let profile = TeleCore.Schema.ensureValidProfile(store.userLearningProfile);
  profile = TeleCore.Adaptive.recordExerciseOutcome(profile, {
    isCorrect: (Number(parsed.score) || 80) >= 70,
    skill: 'writing',
    source: 'writing_studio',
    bonusXp: 15
  });
  await TeleCore.Storage.safeStorageSet({ userLearningProfile: profile });
  await TeleCore.Portability?.syncCoreProgressToCloud?.().catch(() => {});
  return {
    ok: true,
    score: Math.max(35, Math.min(100, Number(parsed.score) || 82)),
    band: String(parsed.band || '6.5'),
    summaryVi: String(parsed.summaryVi || 'Bài viết truyền tải tốt nội dung đoạn gốc!'),
    criteria: parsed.criteria || null,
    lexicalUpgrades: Array.isArray(parsed.lexicalUpgrades) ? parsed.lexicalUpgrades.slice(0, 5) : [],
    corrections: Array.isArray(parsed.corrections) ? parsed.corrections.slice(0, 6) : []
  };
}

// High-Accuracy Multi-Question & Reading Passage Quiz Solver (AI-First + Zero A-Guessing)
async function solveMultipleChoiceQuestion(rawQuestion, forceAI = false) {
  const cleanRaw = String(rawQuestion || '').trim();
  if (!cleanRaw) {
    return { ok: false, error: 'Vui lòng bôi đen hoặc nhập câu hỏi cần giải.' };
  }

  const localRes = TeleCore.LemmaQuiz.solveMultiQuizLocally(cleanRaw);
  const store = await TeleCore.Storage.safeStorageGet(['aiApiKey', 'aiFeatureEnabled']);
  const hasKey = Boolean(String(store.aiApiKey || '').trim()) && store.aiFeatureEnabled !== false;

  // Khi chưa cấu hình AI API Key: trả về kết quả phân tích ngữ pháp thực tế cục bộ (tuyệt đối không đoán mò đáp án A!)
  if (!hasKey) {
    return {
      ...localRes,
      hasAiKey: false,
      aiNoticeVi: localRes.needsAI
        ? 'Một số câu hỏi từ vựng / ngữ cảnh chuyên sâu cần kết nối AI (Gemini / OpenAI) trong mục Cài đặt AI để giải chính xác 100% thay vì đoán mò.'
        : ''
    };
  }

  let lastAiErr = '';
  try {
    const parsedPayload = TeleCore.LemmaQuiz.parseMultiQuizPayload(cleanRaw);
    const chunks = TeleCore.LemmaQuiz.chunkQuestionsWithPassage(parsedPayload, 10);
    const mergedAiQuestions = [];

    const CONCURRENCY = 2;
    for (let i = 0; i < chunks.length; i += CONCURRENCY) {
      const slice = chunks.slice(i, i + CONCURRENCY);
      const chunkPromises = slice.map(async (chunk) => {
        const usrPrompt = TeleCore.AIPrompts.buildUserPromptMultiQuizSolver({
          sharedPassage: chunk.sharedPassage,
          questionsBlock: chunk.questionsBlock,
          startNumber: chunk.startNumber,
          expectedCount: chunk.expectedCount
        });
        const rawJson = await callAI(
          TeleCore.AIPrompts.SYSTEM_PROMPT_MULTI_QUIZ_SOLVER,
          usrPrompt,
          null,
          { jsonMode: true, timeoutMs: 32000, maxPromptLen: 26000 }
        );
        const parsed = extractJsonObject(rawJson);
        if (Array.isArray(parsed?.questions) && parsed.questions.length > 0) {
          return parsed.questions;
        }
        if (parsed?.bestOptionKey || parsed?.bestAnswerText) {
          return [{
            number: chunk.startNumber,
            questionLabel: `Câu ${chunk.startNumber}`,
            questionSnippet: chunk.questions?.[0]?.stem || '',
            reasoningChainVi: parsed.reasoningChainVi || '',
            bestOptionKey: parsed.bestOptionKey || '',
            bestAnswerText: parsed.bestAnswerText || '',
            grammarRuleTitle: parsed.grammarRuleTitle || 'Phân tích Ngữ pháp & Ngữ cảnh',
            clueAnalysisVi: parsed.clueAnalysisVi || parsed.reasoningChainVi || '',
            explanationVi: parsed.explanationVi || '',
            distractorReasons: Array.isArray(parsed.distractorReasons) ? parsed.distractorReasons : []
          }];
        }
        return [];
      });

      const batchArrays = await Promise.all(chunkPromises);
      batchArrays.forEach((arr) => mergedAiQuestions.push(...arr));
    }

    if (mergedAiQuestions.length > 0) {
      const localMap = new Map((localRes.questions || []).map((q) => [q.number, q]));
      const aiMap = new Map();

      mergedAiQuestions.forEach((aq, idx) => {
        const num = Number(aq.number) || localRes.questions?.[idx]?.number || idx + 1;
        const localQ = localMap.get(num);
        const opts = localQ?.options || [];

        // Chuẩn hóa bestOptionKey ('A' | 'B' | 'C' | 'D') và đối chiếu chéo với bestAnswerText
        let cleanKey = String(aq.bestOptionKey || '').trim().toUpperCase().replace(/[^A-D]/g, '').slice(0, 1);
        let cleanAnsText = String(aq.bestAnswerText || '').replace(/^[A-D][.):\-\s]+/i, '').trim();

        if (!cleanKey && cleanAnsText && opts.length > 0) {
          const matchedOpt = opts.find((o) => o.text.trim().toLowerCase() === cleanAnsText.toLowerCase());
          if (matchedOpt) cleanKey = matchedOpt.key;
        }
        if (cleanKey && opts.length > 0) {
          const optByKey = opts.find((o) => o.key === cleanKey);
          if (optByKey && !cleanAnsText) cleanAnsText = optByKey.text;
        }

        const effectiveKey = cleanKey || localQ?.bestOptionKey || '';
        const effectiveAns = cleanAnsText || localQ?.bestAnswerText || '';

        aiMap.set(num, {
          number: num,
          questionLabel: aq.questionLabel || `Câu ${num}`,
          questionSnippet: aq.questionSnippet || localQ?.questionSnippet || '',
          stem: localQ?.stem || aq.questionSnippet || '',
          options: opts,
          needsAI: !effectiveKey && opts.length > 0,
          bestOptionKey: effectiveKey,
          bestAnswerText: effectiveAns,
          grammarRuleTitle: String(aq.grammarRuleTitle || localQ?.grammarRuleTitle || 'Phân tích Chuyên sâu AI'),
          clueAnalysisVi: String(aq.reasoningChainVi || aq.clueAnalysisVi || localQ?.clueAnalysisVi || ''),
          explanationVi: String(aq.explanationVi || localQ?.explanationVi || ''),
          distractorReasons: Array.isArray(aq.distractorReasons) && aq.distractorReasons.length > 0
            ? aq.distractorReasons
            : (localQ?.distractorReasons || []),
          confidence: effectiveKey ? 96 : 0
        });
      });

      const finalQuestions = [];
      for (const lq of localRes.questions || []) {
        finalQuestions.push(aiMap.get(lq.number) || lq);
        aiMap.delete(lq.number);
      }
      for (const extra of aiMap.values()) {
        finalQuestions.push(extra);
      }
      finalQuestions.sort((a, b) => (a.number || 0) - (b.number || 0));

      const first = finalQuestions[0];
      const unresolvedCount = finalQuestions.filter((q) => q.needsAI || (!q.bestOptionKey && q.options?.length > 0)).length;

      return {
        ...localRes,
        ok: true,
        usedAI: true,
        hasAiKey: true,
        needsAI: unresolvedCount > 0,
        unresolvedCount,
        isMultiQuiz: finalQuestions.length >= 2,
        totalQuestions: finalQuestions.length,
        questions: finalQuestions,
        bestOptionKey: first.bestOptionKey,
        bestAnswerText: first.bestAnswerText,
        grammarRuleTitle: first.grammarRuleTitle,
        clueAnalysisVi: first.clueAnalysisVi,
        explanationVi: first.explanationVi,
        distractorReasons: first.distractorReasons,
        confidence: unresolvedCount > 0 ? 75 : 96
      };
    }
  } catch (err) {
    lastAiErr = err?.message || 'Không thể kết nối AI API.';
  }

  return {
    ...localRes,
    hasAiKey: hasKey,
    aiNoticeVi: lastAiErr
      ? `Không thể kết nối máy chủ AI (${lastAiErr}). Hệ thống chỉ hiển thị các câu xác định được bằng quy tắc ngữ pháp chắc chắn, không đoán mò.`
      : ''
  };
}

async function paraphraseSentenceMultiStyle(rawSentence) {
  const clean = String(rawSentence || '').replace(/\s+/g, ' ').trim();
  if (!clean) return { ok: false, error: 'Hãy nhập một câu tiếng Anh để Paraphrase.' };
  const viMeaning = await quickTranslateSentence(clean, 'vi', 'en').catch(() => '');
  const store = await TeleCore.Storage.safeStorageGet(['aiApiKey', 'aiFeatureEnabled']);
  const hasKey = Boolean(String(store.aiApiKey || '').trim()) && store.aiFeatureEnabled !== false;
  if (hasKey) {
    try {
      const sys = `Bạn là Chuyên gia IELTS Writing C1 của Tele Language. Viết lại câu tiếng Anh theo 3 phong cách (Academic B2-C1, Giao tiếp tự nhiên, Ngắn gọn súc tích) giữ nguyên nghĩa gốc.
CHỈ trả về JSON:
{
  "academic": "...",
  "natural": "...",
  "concise": "...",
  "keyChangesVi": "Giải thích ngắn các từ/cấu trúc đã nâng cấp"
}`;
      const raw = await callAI(sys, `Câu gốc: "${clean}"`, null, { jsonMode: true, timeoutMs: 13000 });
      const parsed = extractJsonObject(raw);
      if (parsed?.academic) {
        return {
          ok: true,
          usedAI: true,
          original: clean,
          meaningVi: viMeaning,
          academic: parsed.academic,
          natural: parsed.natural || clean,
          concise: parsed.concise || clean,
          keyChangesVi: parsed.keyChangesVi || 'Đã nâng cấp cấu trúc và từ vựng học thuật B2–C1.'
        };
      }
    } catch {}
  }

  let academic = clean
    .replace(/\bmany people think that\b/gi, 'It is widely contended that')
    .replace(/\bi think that\b|\bi think\b/gi, 'From an analytical perspective,')
    .replace(/\bvery important\b/gi, 'of paramount importance')
    .replace(/\bimportant\b/gi, 'pivotal')
    .replace(/\bvery good\b/gi, 'substantially beneficial')
    .replace(/\bhelp\b/gi, 'facilitate')
    .replace(/\bhelps\b/gi, 'facilitates')
    .replace(/\bbecause\b/gi, 'owing to the fact that')
    .replace(/\balthough\b/gi, 'notwithstanding that')
    .replace(/\ba lot of\b/gi, 'a considerable amount of')
    .replace(/\bmake better\b|\bimprove\b/gi, 'enhance');
  if (academic.toLowerCase() === clean.toLowerCase()) {
    const uncap = clean.charAt(0).toLowerCase() + clean.slice(1);
    academic = /^it is|there|from|in /i.test(clean)
      ? `Notably, ${uncap}`
      : `In practical terms, it is evident that ${uncap}`;
  }
  let natural = clean
    .replace(/\btherefore\b/gi, 'so')
    .replace(/\bhowever\b/gi, 'though')
    .replace(/\butilize\b/gi, 'use')
    .replace(/\brequire\b/gi, 'need');
  if (natural.toLowerCase() === clean.toLowerCase()) {
    natural = `When you think about it, ${clean.charAt(0).toLowerCase() + clean.slice(1)}`;
  }
  const concise = clean
    .replace(/\bin order to\b/gi, 'to')
    .replace(/\bdue to the fact that\b/gi, 'because')
    .replace(/\bat this point in time\b/gi, 'now')
    .replace(/\bvery\s+/gi, '');

  return {
    ok: true,
    usedAI: false,
    original: clean,
    meaningVi: viMeaning,
    academic,
    natural,
    concise,
    keyChangesVi: 'Thay thế cụm từ thông thường bằng cấu trúc học thuật B2–C1 và tối giản từ thừa.'
  };
}

async function generateSm2StoryWithAI(words = [], studyLanguage = 'en', targetLanguageName = '') {
  const store = await TeleCore.Storage.safeStorageGet(['aiApiKey', 'aiFeatureEnabled', 'userLearningProfile']);
  const hasKey = Boolean(String(store.aiApiKey || '').trim()) && store.aiFeatureEnabled !== false;
  if (!hasKey || !Array.isArray(words) || !words.length) {
    return { ok: false };
  }
  const langId = TeleCore.LearningTracks?.normalizeLanguageId?.(studyLanguage || store.userLearningProfile?.studyLanguage || 'en') || 'en';
  const langName = targetLanguageName || TeleCore.LearningTracks?.getLanguageMeta?.(langId)?.nameVi || 'Tiếng Anh';
  try {
    const listStr = words.slice(0, 12).map((w) => `${w.word} (${w.translation})`).join(', ');
    const sys = `Bạn là Tác giả biên soạn truyện ngắn học ${langName} của Tele Language. Hãy viết một câu chuyện / bài đọc ngắn hấp dẫn (6-10 câu) bằng đúng ${langName}, lồng ghép tự nhiên các từ mục tiêu.
CHỈ trả về JSON:
{
  "title": "Tiêu đề bài đọc hấp dẫn",
  "sentences": [
    { "targetWord": "từ mục tiêu trong câu", "en": "Câu hoàn chỉnh viết bằng ${langName}.", "vi": "Dịch nghĩa tiếng Việt tự nhiên." }
  ]
}`;
    const raw = await callAI(sys, `Danh sách từ cần đưa vào truyện: ${listStr}`, null, { jsonMode: true, timeoutMs: 18000 });
    const parsed = extractJsonObject(raw);
    if (Array.isArray(parsed?.sentences) && parsed.sentences.length > 0) {
      return { ok: true, title: parsed.title, sentences: parsed.sentences };
    }
  } catch {}
  return { ok: false };
}

function extractYtIdFromAnyUrl(raw) {
  const str = String(raw || '').trim();
  if (!str) return '';
  if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
  try {
    const u = new URL(str);
    if (u.hostname.includes('youtu.be')) return u.pathname.replace(/^\/+/, '').split('/')[0] || '';
    if (u.searchParams.get('v')) return u.searchParams.get('v') || '';
    const mPath = u.pathname.match(/\/(?:embed|shorts|live|v)\/([a-zA-Z0-9_-]{11})/);
    if (mPath?.[1]) return mPath[1];
  } catch {}
  const m = str.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : '';
}

function normalizeAndMergeStudyCues(rawCues) {
  if (!Array.isArray(rawCues) || rawCues.length === 0) return [];
  const cleaned = [];
  for (const c of rawCues) {
    const text = String(c?.text || '')
      .replace(/\[(?:Music|Applause|Laughter|âm nhạc|vỗ tay)\]/gi, '')
      .replace(/♪+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!text) continue;
    const start = Math.max(0, Number(c.start) || 0);
    const end = Math.max(start + 0.8, Number(c.end) || start + 2.8);
    cleaned.push({ start, end, text });
  }
  if (!cleaned.length) return [];
  const merged = [];
  for (const item of cleaned) {
    const prev = merged[merged.length - 1];
    if (prev) {
      const prevEndsSentence = /[.!?。！？…]$/.test(prev.text);
      const combinedLen = prev.text.length + 1 + item.text.length;
      const gap = item.start - prev.end;
      const dur = item.end - prev.start;
      if (!prevEndsSentence && gap < 1.1 && dur <= 7.8 && combinedLen <= 92) {
        prev.text = /[぀-ヿ㐀-鿿]/.test(prev.text)
          ? `${prev.text}${item.text}`
          : `${prev.text} ${item.text}`;
        prev.end = Math.max(prev.end, item.end);
        continue;
      }
    }
    merged.push({ ...item });
  }
  for (let i = 0; i < merged.length - 1; i++) {
    if (merged[i].end > merged[i + 1].start) {
      merged[i].end = Math.max(merged[i].start + 0.4, merged[i + 1].start - 0.04);
    }
  }
  return merged.slice(0, 5000).map((c, idx) => ({
    id: `cue_${idx + 1}`,
    index: idx + 1,
    start: Number(c.start.toFixed(2)),
    end: Number(c.end.toFixed(2)),
    text: c.text,
    vi: c.vi || ''
  }));
}

async function fetchYouTubeVideoLessonPayload({ url = '', videoId = '', preferredLang = 'en' }) {
  const cleanId = extractYtIdFromAnyUrl(videoId || url);
  if (!cleanId) {
    return { ok: false, error: 'Đường dẫn YouTube chưa hợp lệ. Hãy dán link dạng https://www.youtube.com/watch?v=...' };
  }
  const cacheKey = normalizeCacheKey('yt_lesson_v5', preferredLang || 'en', cleanId);
  const cached = await lruGet(cacheKey);
  if (cached && Array.isArray(cached.cues) && cached.cues.length > 0) {
    return { ...cached, fromCache: true };
  }

  const oembedPromise = fetchWithTimeout(
    `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${cleanId}`)}&format=json`,
    {},
    6000
  ).then((r) => (r.ok ? r.json() : null)).catch(() => null);

  let tabMatchId = null;
  try {
    const tabs = await chrome.tabs.query({ url: '*://*.youtube.com/watch*' });
    const matchTab = tabs.find((t) => (t.url || '').includes(cleanId));
    tabMatchId = matchTab?.id || null;
  } catch {}

  const directCap = await extractFullVideoCaptionsDirect({ tabId: tabMatchId, videoId: cleanId, trackIndex: -1, preferredLang });
  const oembed = await oembedPromise;

  const title = directCap?.videoTitle || oembed?.title || `Bài học Video YouTube (${cleanId})`;
  const author = oembed?.author_name || 'YouTube Learning';
  const durationSec = directCap?.lengthSeconds || 0;
  const detectedLang = normalizeBaseLangTagBg(directCap?.language) || normalizeBaseLangTagBg(preferredLang) || 'en';
  const cues = normalizeAndMergeStudyCues(directCap?.cues || []);

  if (cues.length > 0 && detectedLang !== 'vi') {
    try {
      const sliceTexts = cues.slice(0, 45).map((c) => c.text);
      const batchVi = await translateBatchViaGTX(sliceTexts, 'vi', detectedLang);
      const trList = batchVi?.translations || [];
      for (let i = 0; i < trList.length && i < cues.length; i++) {
        if (trList[i]) cues[i].vi = trList[i];
      }
    } catch {}
  }

  const result = {
    ok: true,
    videoId: cleanId,
    title,
    channel: author,
    durationSec: durationSec || (cues.length ? Math.ceil(cues[cues.length - 1].end + 3) : 240),
    thumbnailUrl: `https://i.ytimg.com/vi/${cleanId}/hqdefault.jpg`,
    language: detectedLang || preferredLang || 'en',
    hasExtractedSubtitles: cues.length > 0,
    cues
  };
  if (cues.length > 0) {
    await lruSet(cacheKey, result);
  }
  return result;
}


// ============================================================================
// Universal Live Video Subtitle (TabCapture + Multimodal AI STT & Bilingual Translation)
// ============================================================================
const univVideoSubSessions = new Map(); // tabId -> { seq, sourceLang, targetLang, active }

function b64ToUint8ArrayBg(b64) {
  const bin = atob(String(b64 || ''));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function stopUniversalVideoSubSessionBg(tabId) {
  const key = Number(tabId);
  if (!key) return;
  univVideoSubSessions.delete(key);
  try {
    chrome.runtime.sendMessage({ type: 'OFFSCREEN_STOP_TAB_AUDIO_CAPTURE', tabId: key }, () => {
      void chrome.runtime.lastError;
    });
  } catch {}
}

if (chrome.tabs?.onRemoved?.addListener) {
  chrome.tabs.onRemoved.addListener((closedTabId) => {
    if (univVideoSubSessions.has(closedTabId)) {
      stopUniversalVideoSubSessionBg(closedTabId);
    }
  });
}

if (chrome.tabs?.onUpdated?.addListener) {
  chrome.tabs.onUpdated.addListener((updatedTabId, changeInfo) => {
    if (changeInfo.status === 'loading' && univVideoSubSessions.has(updatedTabId)) {
      stopUniversalVideoSubSessionBg(updatedTabId);
    }
  });
}

async function transcribeAndTranslateVideoAudioBg(wavBase64, sourceLang = 'auto', targetLang = 'vi') {
  if (!wavBase64) return { ok: true, hasSpeech: false };
  const stored = await TeleCore.Storage.safeStorageGet(['aiProvider', 'aiApiKey', 'aiModel', 'aiBaseUrl']);
  const apiKey = String(stored.aiApiKey || '').trim();
  if (!apiKey) {
    return {
      ok: false,
      missingAiKey: true,
      error: 'Chưa có API Key AI (Gemini / OpenAI).'
    };
  }

  const provider = stored.aiProvider || 'gemini';
  const tgtNameMap = {
    vi: 'Vietnamese',
    en: 'English',
    zh: 'Simplified Chinese',
    ja: 'Japanese',
    ko: 'Korean',
    de: 'German',
    none: 'NONE'
  };
  const tgtName = tgtNameMap[targetLang] || 'Vietnamese';
  const srcHint = sourceLang && sourceLang !== 'auto' ? sourceLang : 'auto-detect';

  if (provider === 'gemini') {
    const rawModel = String(stored.aiModel || '').trim();
    const model = rawModel && /^gemini/i.test(rawModel) ? rawModel : 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const sysPrompt =
      'You are a real-time video subtitle transcriber and bilingual translator. ' +
      'Listen carefully to the short audio clip. ' +
      'If there is NO clear human speech (only background music, noise, or silence), return exact JSON: {"hasSpeech":false,"original":"","translated":"","detectedLang":""}. ' +
      `Otherwise, transcribe the spoken words accurately in their original spoken language (language hint: ${srcHint}), ` +
      (tgtName === 'NONE'
        ? 'and set "translated" to "". '
        : `and translate the meaning naturally and concisely into ${tgtName} (if the spoken language is already ${tgtName}, set "translated" equal to "original"). `) +
      'Return strict JSON only: {"hasSpeech":true,"original":"...","translated":"...","detectedLang":"iso-code"}.';

    const res = await fetchWithTimeout(
      endpoint,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sysPrompt }] },
          contents: [
            {
              role: 'user',
              parts: [
                { inlineData: { mimeType: 'audio/wav', data: wavBase64 } },
                { text: 'Transcribe spoken dialogue and translate to JSON.' }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: 'application/json'
          }
        })
      },
      15000
    );
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error?.message || `Gemini Audio HTTP ${res.status}`);
    }
    const textOut = (data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '').trim();
    const parsed = extractJsonObject(textOut);
    const orig = String(parsed?.original || '').trim();
    const trans = String(parsed?.translated || parsed?.vi || '').trim();
    if (!parsed?.hasSpeech || !orig) {
      return { ok: true, hasSpeech: false };
    }
    return {
      ok: true,
      hasSpeech: true,
      original: orig,
      translated: tgtName === 'NONE' ? '' : trans,
      detectedLang: String(parsed?.detectedLang || sourceLang || '').trim()
    };
  }

  // OpenAI / Groq / Compatible Whisper Audio Transcription + Fast GTX Parallel Translation
  const baseUrl = String(stored.aiBaseUrl || 'https://api.openai.com/v1').trim().replace(/\/+$/, '');
  const whisperModel = /groq\.com/i.test(baseUrl) ? 'whisper-large-v3-turbo' : 'whisper-1';
  const wavBytes = b64ToUint8ArrayBg(wavBase64);
  const form = new FormData();
  form.append('file', new Blob([wavBytes], { type: 'audio/wav' }), 'chunk.wav');
  form.append('model', whisperModel);
  form.append('response_format', 'verbose_json');
  if (sourceLang && sourceLang !== 'auto') {
    form.append('language', sourceLang.split('-')[0]);
  }

  const wRes = await fetchWithTimeout(
    `${baseUrl}/audio/transcriptions`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}` },
      body: form
    },
    15000
  );
  const wData = await wRes.json();
  if (!wRes.ok) {
    throw new Error(wData?.error?.message || `Whisper STT HTTP ${wRes.status}`);
  }
  const transcript = String(wData?.text || '').trim();
  const hallucinationRe = /^(?:thank you\.?|thanks for watching\.?|subtitles by .*|amara\.org.*|you)$/i;
  if (!transcript || hallucinationRe.test(transcript)) {
    return { ok: true, hasSpeech: false };
  }
  const detLang = String(wData?.language || sourceLang || 'auto').trim();
  let translated = '';
  if (targetLang && targetLang !== 'none') {
    const gtxTarget = targetLang === 'zh' ? 'zh-CN' : targetLang;
    const gtxSource = sourceLang === 'zh' ? 'zh-CN' : (sourceLang || 'auto');
    translated = await translateSingleGuaranteed(transcript, gtxTarget, gtxSource).catch(() => '');
  }
  return {
    ok: true,
    hasSpeech: true,
    original: transcript,
    translated,
    detectedLang: detLang
  };
}

async function startOffscreenTabCaptureForTabBg(tabId, sourceLang = 'auto', targetLang = 'vi') {
  if (!tabId || !chrome.tabCapture?.getMediaStreamId) {
    return { ok: false, fallbackLocalCapture: true, error: 'tabCapture API unavailable' };
  }
  const stored = await TeleCore.Storage.safeStorageGet(['aiApiKey']);
  if (!String(stored?.aiApiKey || '').trim()) {
    return { ok: false, missingAiKey: true, error: 'Chưa cấu hình API Key AI' };
  }
  const offOk = await ensureOffscreenTtsDocument();
  if (!offOk) {
    return { ok: false, fallbackLocalCapture: true, error: 'Offscreen unavailable' };
  }
  const streamId = await new Promise((resolve) => {
    try {
      chrome.tabCapture.getMediaStreamId({ targetTabId: tabId }, (id) => {
        if (chrome.runtime.lastError || !id) {
          resolve('');
          return;
        }
        resolve(id);
      });
    } catch {
      resolve('');
    }
  });
  if (!streamId) {
    return { ok: false, fallbackLocalCapture: true, error: 'tabCapture requires activeTab or local capture' };
  }
  univVideoSubSessions.set(Number(tabId), {
    seq: 0,
    sourceLang: sourceLang || 'auto',
    targetLang: targetLang || 'vi',
    active: true
  });
  const startOff = await new Promise((resolve) => {
    chrome.runtime.sendMessage(
      { type: 'OFFSCREEN_START_TAB_AUDIO_CAPTURE', tabId: Number(tabId), streamId },
      (r) => {
        if (chrome.runtime.lastError) {
          resolve({ ok: false });
          return;
        }
        resolve(r || { ok: false });
      }
    );
  });
  if (!startOff?.ok) {
    univVideoSubSessions.delete(Number(tabId));
    return { ok: false, fallbackLocalCapture: true, error: startOff?.error || 'Offscreen stream failed' };
  }
  return { ok: true, mode: 'offscreen_tab' };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const mType = String(message?.type || '');
  if (
    mType === 'OFFSCREEN_START_TAB_AUDIO_CAPTURE' ||
    mType === 'OFFSCREEN_STOP_TAB_AUDIO_CAPTURE' ||
    mType === 'OFFSCREEN_STOP_TTS_PLAYBACK' ||
    mType === 'OFFSCREEN_PLAY_MASTERED_AUDIO' ||
    mType === 'OFFSCREEN_CONCAT_MP3_BUFFERS' ||
    mType === 'OFFSCREEN_OS_TTS_SPEAK' ||
    mType === 'OFFSCREEN_NEURAL_TTS_SYNTHESIZE'
  ) {
    return false;
  }
  (async () => {
    try {
      if (!TeleCore?.CopyrightGuard?.verifyExtensionIntegrity) {
        sendResponse({ ok: false, error: '🔒 Thiếu mô-đun bảo vệ bản quyền Lee Quang Thang.' });
        return;
      }
      const sealCheck = await TeleCore.CopyrightGuard.verifyExtensionIntegrity();
      if (!sealCheck.ok) {
        sendResponse({ ok: false, errorCategory: 'PermissionError', error: `🔒 ${sealCheck.reason}` });
        return;
      }

      const PUBLIC_UNAUTH_MESSAGES = new Set([
        'CLOUD_GET_STATUS',
        'CLOUD_AUTH_ENSURE_VALID_SESSION',
        'CLOUD_AUTH_SIGNUP',
        'CLOUD_AUTH_LOGIN',
        'CLOUD_AUTH_LOGOUT',
        'OPEN_AUTH_LOGIN_PAGE',
        'CHECK_SITE_ACCESS',
        'ENSURE_TAB_SCRIPTS',
        'LAZY_LOAD_FEATURE_BUNDLE',
        'REFRESH_BADGE',
        'ENSURE_EDGE_DNR_READY',
        'ARM_EDGE_TTS_CIRCUIT_BREAKER',
        'NEURAL_TTS_SYNTHESIZE',
        'FETCH_HUMAN_WORD_AUDIO',
        'FALLBACK_CLOUD_TTS_AUDIO',
        'OFFSCREEN_SPEAK_FALLBACK',
        'OFFSCREEN_TAB_AUDIO_CHUNK',
        'UNIV_VIDEO_SUB_STOP'
      ]);
      if (!PUBLIC_UNAUTH_MESSAGES.has(message?.type)) {
        const authed = await isUserAuthenticatedBg();
        if (!authed) {
          sendResponse({
            ok: false,
            authRequired: true,
            errorCategory: 'PermissionError',
            error: '🔒 Vui lòng đăng nhập hoặc đăng ký tài khoản Tele Language để mở khóa toàn bộ tính năng.'
          });
          return;
        }
      }

      switch (message?.type) {
        case 'OPEN_AUTH_LOGIN_PAGE': {
          sendResponse(await openOrFocusAuthLoginTab());
          break;
        }
        case 'TIMER_CONTROL': {
          sendResponse(await controlSmartTimer(message));
          break;
        }
        case 'SOLVE_QUIZ_QUESTION': {
          const solved = await solveMultipleChoiceQuestion(message.text || '', Boolean(message.forceAI));
          sendResponse(solved);
          break;
        }
        case 'AI_PARAPHRASE_SENTENCE': {
          const paraRes = await paraphraseSentenceMultiStyle(message.text || '');
          sendResponse(paraRes);
          break;
        }
        case 'GENERATE_SM2_STORY': {
          const storyRes = await generateSm2StoryWithAI(message.words || [], message.studyLanguage || '', message.targetLanguageName || '');
          sendResponse(storyRes);
          break;
        }
        case 'SYNC_CLOUD_PROGRESS': {
          const res = message.direction === 'pull'
            ? await TeleCore.Portability.pullCoreProgressFromCloud()
            : await TeleCore.Portability.syncCoreProgressToCloud();
          sendResponse(res);
          break;
        }
        case 'OPEN_SIDE_PANEL': {
          try {
            let winId = Number(message.windowId || sender?.tab?.windowId || 0);
            if (!winId || winId < 0) {
              const lastWin = await chrome.windows.getLastFocused().catch(() => null);
              winId = Number(lastWin?.id || 0);
            }
            if (chrome.sidePanel?.open && winId > 0) {
              await chrome.sidePanel.open({ windowId: winId });
              sendResponse({ ok: true });
            } else {
              sendResponse({ ok: false, error: 'Phiên bản Chrome hiện tại chưa hỗ trợ API mở nhanh Side Panel.' });
            }
          } catch (e) {
            sendResponse({ ok: false, error: e?.message || 'Hãy bấm biểu tượng Side Panel trên thanh công cụ Chrome.' });
          }
          break;
        }
        case 'DEEP_WORD_LOOKUP': {
          const cfg = await TeleCore.Storage.safeStorageGet(['targetLang']);
          const tl = message.targetLang || cfg.targetLang || 'vi';
          const deepRes = await withInFlightDedup(
            `deep::${tl}::${String(message.selectedRaw || message.text || '').trim().toLowerCase()}::${String(message.context || '').slice(0, 60)}::${Boolean(message.forceAI)}`,
            () => fetchDeepWordProfile(message.text || '', message.context || '', tl, Boolean(message.forceAI), message.selectedRaw || '')
          );
          sendResponse(deepRes);
          break;
        }
        case 'TRANSLATE_TEXT': {
          const cfg = await TeleCore.Storage.safeStorageGet(['targetLang']);
          const tl = message.targetLang || cfg.targetLang || 'vi';
          const result = await withInFlightDedup(
            `tr::${tl}::${String(message.selectedRaw || message.text || '').trim().toLowerCase()}::${String(message.context || '').slice(0, 70)}`,
            () => translateDictionaryRankedGTX(
              message.text,
              tl,
              message.sourceLang || 'auto',
              message.context || '',
              message.grammarHint || '',
              message.cefrHint || '',
              message.selectedRaw || ''
            )
          );
          sendResponse(result);
          break;
        }
        case 'ANALYZE_GRAMMAR_STRUCTURE': {
          const cfg = await TeleCore.Storage.safeStorageGet(['targetLang']);
          const tl = message.targetLang || cfg.targetLang || 'vi';
          const result = await analyzeGrammarAndStructure(
            message.text,
            message.context || '',
            tl,
            Boolean(message.forceAI),
            message.scope || 'auto',
            message.selectedText || message.text || ''
          );
          sendResponse(result);
          break;
        }
        case 'TRANSLATE_BATCH': {
          const cfg = await TeleCore.Storage.safeStorageGet(['targetLang', 'userLearningProfile']);
          const tl = message.targetLang || cfg.targetLang || cfg.userLearningProfile?.nativeLanguage || 'vi';
          const sl = message.sourceLang || 'auto';
          const result = await runInLowPriorityBatchLane(() => translateBatchViaGTX(message.texts || [], tl, sl));
          sendResponse(result);
          break;
        }
        case 'PREFETCH_VIDEO_SUB_BATCH': {
          const cfg = await TeleCore.Storage.safeStorageGet(['targetLang', 'userLearningProfile']);
          const tl = message.targetLang || cfg.targetLang || cfg.userLearningProfile?.nativeLanguage || 'vi';
          const sl = message.sourceLang || 'auto';
          const res = await runInLowPriorityBatchLane(() => prefetchVideoSubtitleBatch({
            videoId: message.videoId || 'web',
            cues: message.cues || [],
            sourceLang: sl,
            targetLang: tl
          }));
          sendResponse(res);
          break;
        }
        case 'EXTRACT_FULL_VIDEO_CAPTIONS': {
          const tabId = message.tabId || sender?.tab?.id || null;
          const trackIdx = typeof message.trackIndex === 'number' ? message.trackIndex : -1;
          const prefLg = normalizeBaseLangTagBg(message.preferredLang || '');
          const vid = message.videoId || extractYtIdFromAnyUrl(message.url || sender?.tab?.url || '');
          const result = await withInFlightDedup(
            `fullcap::${vid}::${trackIdx}::${prefLg || 'auto'}`,
            () => extractFullVideoCaptionsDirect({
              tabId,
              videoId: vid,
              url: message.url || sender?.tab?.url || '',
              trackIndex: trackIdx,
              preferredLang: prefLg
            })
          );
          sendResponse(result);
          break;
        }
        case 'ASK_AI_EXPLAIN': {
          const sys = 'Bạn là gia sư ngôn ngữ cá nhân Tele Language. Trả lời bằng Tiếng Việt rõ ràng, súc tích, chuẩn chính tả.';
          const usr = `Phân tích sâu cụm từ / từ vựng: "${message.text}"\nCâu ngữ cảnh: "${message.context || message.text}"\n\nTrình bày gọn trong 3 mục:\n1. Sắc thái nghĩa & Collocations đi kèm.\n2. Vai trò ngữ pháp & lỗi dễ nhầm.\n3. 2 câu ví dụ giao tiếp tự nhiên kèm nghĩa tiếng Việt.`;
          const answer = await callAI(sys, usr);
          sendResponse({ ok: true, result: answer });
          break;
        }
        case 'AI_VIDEO_DIGEST':
        case 'AI_CURATE_SESSION_VOCAB': {
          const cfg = await TeleCore.Storage.safeStorageGet(['targetLang']);
          const digest = await generateAiVideoDigest({
            title: message.title || '',
            transcript: message.transcript || '',
            cues: Array.isArray(message.cues) ? message.cues : [],
            targetLang: cfg.targetLang || 'vi',
            videoLang: message.videoLang || '',
            cefrFilter: message.cefrFilter || '',
            strictSessionLimit: true
          });
          sendResponse(digest);
          break;
        }
        case 'AI_EVALUATE_SENTENCE': {
          const evalRes = await evaluateLearnerSentence({
            targetWord: message.targetWord || '',
            targetMeaning: message.targetMeaning || '',
            originalContext: message.originalContext || '',
            userSentence: message.userSentence || ''
          });
          sendResponse(evalRes);
          break;
        }
        case 'AI_GENERATE_MICRO_LESSON': {
          const lesson = await generatePersonalizedMicroLesson();
          sendResponse(lesson);
          break;
        }
        case 'RECORD_LEARNING_OUTCOME': {
          const store = await TeleCore.Storage.safeStorageGet(['userLearningProfile', 'dailyStudySession', 'studyActivityDays']);
          const updatedProfile = TeleCore.Adaptive.recordExerciseOutcome(store.userLearningProfile, {
            isCorrect: Boolean(message.isCorrect),
            skill: message.skill || 'vocab',
            wordItem: message.wordItem || null,
            source: message.source || 'recall',
            grammarErrors: message.grammarErrors || [],
            bonusXp: Number(message.bonusXp) || 0
          });
          if (typeof message.typingWpm === 'number' && message.typingWpm > (updatedProfile.bestTypingWpm || 0)) {
            updatedProfile.bestTypingWpm = Math.round(message.typingWpm);
          }
          const session = TeleCore.Schema.ensureTodaySession(store.dailyStudySession);
          if (message.source === 'dictation' && message.isCorrect) {
            session.steps[3].dictationCompleted = (session.steps[3].dictationCompleted || 0) + 1;
            if (session.steps[3].dictationCompleted >= (session.steps[3].dictationGoal || 3)) {
              session.steps[3].done = true;
              session.unlockedStep = Math.max(session.unlockedStep || 1, 4);
            }
          }
          const days = store.studyActivityDays && typeof store.studyActivityDays === 'object' ? { ...store.studyActivityDays } : {};
          const todayKey = getTodayIsoKey();
          days[todayKey] = (Number(days[todayKey]) || 0) + 1;
          await TeleCore.Storage.safeStorageSet({
            userLearningProfile: updatedProfile,
            dailyStudySession: session,
            studyActivityDays: days
          });
          if (!message.isCorrect && message.wordItem?.word) {
            await TeleCore.IDB.idbPut('error_events', {
              id: `err_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              word: message.wordItem.word,
              source: message.source || 'recall',
              context: message.wordItem.context || '',
              createdAt: new Date().toISOString()
            });
          }
          await TeleCore.Portability?.syncCoreProgressToCloud?.().catch(() => {});
          await syncToolbarMascotIcon();
          sendResponse({ ok: true, profile: updatedProfile, session });
          break;
        }
        case 'FETCH_SCENIC_IMAGES': {
          const scenicRes = await TeleCore.ScenicEngine.fetchScenicImages({
            query: message.query || 'Hallstatt Austria',
            vibe: message.vibe || 'all',
            provider: message.provider || 'mix',
            lat: typeof message.lat === 'number' ? message.lat : null,
            lon: typeof message.lon === 'number' ? message.lon : null,
            forceRefresh: Boolean(message.forceRefresh)
          });
          sendResponse(scenicRes);
          break;
        }
        case 'REVERSE_GEOCODE_PLACE': {
          const la = Number(message.lat) || 0;
          const lo = Number(message.lon) || 0;
          const geoRes = await withInFlightDedup(
            `geo_rev::${la.toFixed(3)},${lo.toFixed(3)}`,
            () => TeleCore.NominatimCoordinator.reverseGeocodeCoordinate(la, lo)
          );
          sendResponse(geoRes);
          break;
        }
        case 'SEARCH_GEOCODE_PLACE': {
          const qStr = String(message.query || '').trim();
          const fwdRes = await withInFlightDedup(
            `geo_fwd::${qStr.toLowerCase()}`,
            () => TeleCore.NominatimCoordinator.searchGeocodePlace(qStr)
          );
          sendResponse(fwdRes);
          break;
        }
        case 'CHECK_SITE_ACCESS': {
          let targetUrl = message.url || sender?.tab?.url || sender?.tab?.pendingUrl || '';
          if (!targetUrl && message.tabId) {
            const tabObj = await chrome.tabs.get(Number(message.tabId)).catch(() => null);
            targetUrl = tabObj?.url || tabObj?.pendingUrl || '';
          }
          const status = await checkSiteEligibility(targetUrl);
          sendResponse({ ok: true, ...status });
          break;
        }
        case 'LIST_BACKUP_SNAPSHOTS': {
          const snaps = await TeleCore.Portability.listRestoreSnapshots(8);
          sendResponse({ ok: true, snapshots: snaps });
          break;
        }
        case 'ROLLBACK_BACKUP_SNAPSHOT': {
          const rb = await TeleCore.Portability.rollbackToSnapshot(message.snapshotId || '');
          sendResponse(rb);
          break;
        }
        case 'SET_TOOLBAR_MASCOT': {
          const valid = ['puff', 'blaze', 'lumi', 'tako', 'pomo', 'boo'].includes(message.variant) ? message.variant : null;
          const active = await syncToolbarMascotIcon(valid);
          sendResponse({ ok: true, variant: active });
          break;
        }
        case 'FETCH_VOCAB_IMAGE': {
          const imgRes = await fetchRealVocabPhoto(message.word || '', message.translation || '');
          sendResponse(imgRes);
          break;
        }
        case 'AI_EVALUATE_WRITING_PASSAGE': {
          const wRes = await evaluateWritingPassageWithAI(message);
          sendResponse(wRes);
          break;
        }
        case 'AI_GENERATE_VOCAB': {
          const profStore = await TeleCore.Storage.safeStorageGet(['userLearningProfile']);
          const langId = TeleCore.LearningTracks?.normalizeLanguageId?.(message.studyLanguage || profStore.userLearningProfile?.studyLanguage || 'en') || 'en';
          const langMeta = TeleCore.LearningTracks?.getLanguageMeta?.(langId) || { nameVi: 'Tiếng Anh', defaultTierBadge: 'B1' };
          const targetLangName = langMeta.nameVi;
          const topic = String(message.topic || 'Giao tiếp đời sống & Công việc').trim();
          const count = Math.min(12, Math.max(3, Number(message.count) || 6));
          const cefr = String(message.cefrLevel || langMeta.defaultTierBadge || 'B1');
          const phoneticHint = langId === 'zh' ? 'Pinyin có dấu thanh' : langId === 'ja' ? 'Hiragana + Romaji' : langId === 'ko' ? 'phiên âm đọc' : 'IPA';
          const sys = `Bạn là chuyên gia biên soạn thẻ từ vựng ${targetLangName}. CHỈ trả về JSON object hợp lệ {"items": [...]}. Tuyệt đối không trộn ngôn ngữ khác ngoài ${targetLangName} và Tiếng Việt.`;
          const usr = `Tạo ${count} từ/cụm từ ${targetLangName} thực tế nhất (cấp độ ${cefr}) về chủ đề "${topic}".\nTrả về JSON: {"items":[{"word":"từ ${targetLangName}","phonetic":"${phoneticHint}","grammarTag":"Loại từ","cefrLevel":"${cefr}","translation":"nghĩa tiếng Việt tự nhiên","nuanceNote":"ghi chú ngắn cách dùng","context":"1 câu ví dụ thực tế bằng ${targetLangName}"}]}`;
          const raw = await callAI(sys, usr, null, { jsonMode: true });
          const parsed = extractJsonObject(raw);
          const rawItems = Array.isArray(parsed.items) ? parsed.items : (Array.isArray(parsed) ? parsed : []);
          const items = rawItems.map((it) => ({ ...it, lang: langId }));
          sendResponse({ ok: true, items });
          break;
        }
        case 'TEST_AI_CONNECTION': {
          const res = await testAiConnection(message.config || null);
          sendResponse(res);
          break;
        }
        case 'FETCH_YOUTUBE_VIDEO_LESSON': {
          const lessonPayload = await fetchYouTubeVideoLessonPayload({
            url: message.url || '',
            videoId: message.videoId || '',
            preferredLang: message.preferredLang || 'en'
          });
          sendResponse(lessonPayload);
          break;
        }
        case 'CHECK_VIDEO_SUBTITLE_FIT': {
          const fit = await inspectRemoteYouTubeSubtitleFit(message.videoId || '');
          sendResponse(fit);
          break;
        }
        case 'GET_YT_CAPTION_TRACKS': {
          const tabId = message.tabId || sender?.tab?.id || null;
          const trackIdx = typeof message.trackIndex === 'number' ? message.trackIndex : -1;
          const prefLg = normalizeBaseLangTagBg(message.preferredLang || '');
          const vid = message.videoId || extractYtIdFromAnyUrl(sender?.tab?.url || '');
          const result = await extractFullVideoCaptionsDirect({ tabId, videoId: vid, trackIndex: trackIdx, preferredLang: prefLg });
          sendResponse(result);
          break;
        }
        case 'LAZY_LOAD_FEATURE_BUNDLE': {
          const targetTabId = message.tabId || sender?.tab?.id;
          const targetUrl = message.url || sender?.tab?.url || '';
          const ok = await injectFeatureBundle(targetTabId, targetUrl, message.bundle || 'translate_core');
          sendResponse({ ok, bundle: message.bundle });
          break;
        }
        case 'ENSURE_TAB_SCRIPTS': {
          const ok = await ensureTabScriptsInjected(message.tabId, message.url || '');
          sendResponse({ ok });
          break;
        }
        case 'GET_CACHE_STATS': {
          sendResponse(await getLruCacheStats());
          break;
        }
        case 'CLEAR_LRU_CACHE': {
          sendResponse(await clearLruCache());
          break;
        }
        case 'EXEC_SHORTCUT_ACTION': {
          const res = await executeShortcutAction(message.action, sender?.tab?.id || null);
          sendResponse(res);
          break;
        }
        case 'RECORD_STUDY_ACTIVITY': {
          const { studyActivityDays } = await TeleCore.Storage.safeStorageGet(['studyActivityDays']);
          const map = studyActivityDays && typeof studyActivityDays === 'object' ? { ...studyActivityDays } : {};
          const todayKey = getTodayIsoKey();
          map[todayKey] = (Number(map[todayKey]) || 0) + (Number(message.delta) || 1);
          await TeleCore.Storage.safeStorageSet({ studyActivityDays: map });
          await syncToolbarMascotIcon();
          sendResponse({ ok: true, studyActivityDays: map });
          break;
        }
        case 'CLOUD_GET_STATUS': {
          const st = await TeleCore.AccountSync.getAccountStatus();
          sendResponse(st);
          break;
        }
        case 'CLOUD_AUTH_ENSURE_VALID_SESSION': {
          const sess = await TeleCore.AccountSync.ensureValidSessionMutexLocal(Boolean(message.forceRefresh));
          sendResponse({ ok: Boolean(sess), session: sess || null });
          break;
        }
        case 'CLOUD_AUTH_SIGNUP': {
          await cancelSmartTimerAlarms();
          memLruMap = new Map();
          memLruHits = 0;
          const res = await TeleCore.AccountSync.signUp(message.identifier || '', message.password || '', {
            preferredMascot: message.preferredMascot || '',
            userPickedMascot: Boolean(message.userPickedMascot)
          });
          await updateExtensionDueBadge();
          await syncToolbarMascotIcon();
          if (res?.ok) broadcastMessageToAllViewsAndTabs({ type: 'AUTH_STATE_CHANGED', loggedIn: true, userId: res.userId });
          sendResponse(res);
          break;
        }
        case 'CLOUD_AUTH_LOGIN': {
          await cancelSmartTimerAlarms();
          memLruMap = new Map();
          memLruHits = 0;
          const res = await TeleCore.AccountSync.signIn(message.identifier || '', message.password || '', {
            preferredMascot: message.preferredMascot || '',
            userPickedMascot: Boolean(message.userPickedMascot)
          });
          await updateExtensionDueBadge();
          await syncToolbarMascotIcon();
          if (res?.ok) broadcastMessageToAllViewsAndTabs({ type: 'AUTH_STATE_CHANGED', loggedIn: true, userId: res.userId });
          sendResponse(res);
          break;
        }
        case 'CLOUD_AUTH_LOGOUT': {
          await cancelSmartTimerAlarms();
          const res = await TeleCore.AccountSync.signOut();
          memLruMap = new Map();
          memLruHits = 0;
          await updateExtensionDueBadge();
          broadcastMessageToAllViewsAndTabs({ type: 'AUTH_STATE_CHANGED', loggedIn: false });
          sendResponse(res);
          break;
        }
        case 'CLOUD_SYNC_NOW': {
          const res = await TeleCore.AccountSync.syncTwoWayNow({ reason: message.reason || 'manual_ui' });
          await updateExtensionDueBadge();
          await syncToolbarMascotIcon();
          sendResponse(res);
          break;
        }
        case 'ENSURE_EDGE_DNR_READY': {
          await ensureEdgeSpeechDnrRules();
          const circuitOpenUntilMs = await getBgEdgeCircuitUntilMs();
          sendResponse({ ok: true, circuitOpenUntilMs });
          break;
        }
        case 'ARM_EDGE_TTS_CIRCUIT_BREAKER': {
          const untilMs = await armBgEdgeCircuitBreaker(Number(message.untilMs) || 0);
          sendResponse({ ok: true, circuitOpenUntilMs: untilMs });
          break;
        }
        case 'OFFSCREEN_SPEAK_FALLBACK': {
          const text = String(message.text || '').trim();
          const locale = String(message.locale || 'en-US').trim();
          const gender = String(message.gender || 'female').trim();
          const rate = Number(message.rate) || 1.0;
          const pitch = Number(message.pitch) || 1.0;
          if (!text || !(await ensureOffscreenTtsDocument())) {
            sendResponse({ ok: false });
            break;
          }
          const offSpeak = await new Promise((resolve) => {
            try {
              chrome.runtime.sendMessage(
                { type: 'OFFSCREEN_OS_TTS_SPEAK', text, locale, gender, rate, pitch },
                (r) => {
                  if (chrome.runtime.lastError) resolve({ ok: false });
                  else resolve(r || { ok: false });
                }
              );
            } catch {
              resolve({ ok: false });
            }
          });
          sendResponse(offSpeak);
          break;
        }
        case 'NEURAL_TTS_SYNTHESIZE': {
          const text = String(message.text || '').trim();
          const VS = TeleCore.VoiceStudio;
          const lockLocale = Boolean(message.lockLocale);
          const lockVoice = Boolean(message.lockVoice);
          const allowSilentFallback = message.allowSilentFallback !== false;
          const strictVoiceConsistency = Boolean(message.strictVoiceConsistency);
          const rawLocaleHint = String(message.locale || message.lang || '').trim();
          const hasValidHintLocale = Boolean(rawLocaleHint && VS?.NEURAL_VOICE_CATALOG?.[rawLocaleHint]);
          const detectedLocale = (lockLocale && hasValidHintLocale)
            ? rawLocaleHint
            : (VS?.detectTextLanguage ? VS.detectTextLanguage(text, rawLocaleHint) : (rawLocaleHint || 'en-US'));
          const gender = String(message.gender || (VS?.getPrefs?.()?.gender) || 'female');
          const requestedVoice = String(message.voiceName || '').trim();
          const voiceName = (lockVoice && requestedVoice && /^[a-z]{2,3}-[A-Z]{2,4}-.+Neural$/i.test(requestedVoice))
            ? requestedVoice
            : String(
                requestedVoice ||
                (VS?.resolveVoiceForLocale ? VS.resolveVoiceForLocale(detectedLocale, gender) : 'en-US-AvaMultilingualNeural')
              ).trim();
          const locale = detectedLocale || String(voiceName.match(/^([a-z]{2,3}-[A-Z]{2})/i)?.[1] || 'en-US');
          const rate = Number(message.rate) || 1.0;
          const pitch = Number(message.pitch) || 1.0;
          const style = String(message.style || 'auto_context');
          const insertBreaks = message.insertBreaks !== false;
          if (!text) {
            sendResponse({ ok: false, error: 'Empty TTS text' });
            break;
          }
          await ensureEdgeSpeechDnrRules();

          const circuitUntil = await getBgEdgeCircuitUntilMs();
          if (strictVoiceConsistency || Date.now() >= circuitUntil) {
            // 1. Primary: Synthesize via Offscreen DOM Document (inherits full DNR modifyHeaders for WebSockets)
            if (await ensureOffscreenTtsDocument()) {
              const offRes = await new Promise((resolve) => {
                try {
                  chrome.runtime.sendMessage(
                    { type: 'OFFSCREEN_NEURAL_TTS_SYNTHESIZE', text, voiceName, locale, rate, pitch, style, insertBreaks, strictVoiceConsistency },
                    (r) => {
                      if (chrome.runtime.lastError) resolve(null);
                      else resolve(r);
                    }
                  );
                } catch {
                  resolve(null);
                }
              });
              if (offRes?.ok && offRes.audioBase64) {
                resetBgEdgeCircuitBreaker();
                sendResponse(offRes);
                break;
              }
            }
            // 2. Secondary: Direct Service Worker WebSocket attempt (works in PWA worker & Chromium builds where SW DNR applies)
            if (VS?.synthesizeEdgeNeuralDirect) {
              try {
                const swBuf = await VS.synthesizeEdgeNeuralDirect({
                  text,
                  voiceName,
                  locale,
                  rate,
                  pitch,
                  style,
                  insertBreaks,
                  strictVoiceConsistency,
                  handshakeTimeoutMs: 4500
                });
                if (swBuf && swBuf.byteLength > 100) {
                  resetBgEdgeCircuitBreaker();
                  sendResponse({
                    ok: true,
                    audioBase64: VS.bytesToBase64(new Uint8Array(swBuf)),
                    mimeType: 'audio/mpeg',
                    voiceName
                  });
                  break;
                }
              } catch {}
            }
            if (!strictVoiceConsistency) {
              await armBgEdgeCircuitBreaker();
            }
          }

          if (!allowSilentFallback) {
            sendResponse({ ok: false, error: 'Edge Neural TTS unavailable (strict voice lock active)', code: 'EDGE_UNAVAILABLE_STRICT' });
            break;
          }

          // 3. Emergency Cloud TTS fallback matching exact target language code
          try {
            const fb = await synthesizeCloudFallbackAudioInBg(text, locale);
            sendResponse({ ok: true, audioBase64: fb.audioBase64, mimeType: 'audio/mpeg', voiceName: fb.voiceName });
          } catch (err) {
            sendResponse({ ok: false, error: err?.message || 'TTS unavailable' });
          }
          break;
        }
        case 'FALLBACK_CLOUD_TTS_AUDIO': {
          const rawText = String(message.text || '').trim();
          const locale = String(message.locale || 'en-US').trim();
          if (!rawText) {
            sendResponse({ ok: false, error: 'Empty TTS text' });
            break;
          }
          const tlMap = {
            'en-US': 'en',
            'en-GB': 'en-GB',
            'en-AU': 'en-AU',
            'zh-CN': 'zh-CN',
            'ko-KR': 'ko',
            'de-DE': 'de',
            'ja-JP': 'ja',
            'vi-VN': 'vi',
            'fr-FR': 'fr',
            'es-ES': 'es',
            'ru-RU': 'ru',
            'th-TH': 'th',
            'id-ID': 'id',
            'it-IT': 'it',
            'pt-BR': 'pt-BR',
            'ar-SA': 'ar'
          };
          const tl = tlMap[locale] || locale.split('-')[0] || 'en';
          try {
            // Split text into <= 170-char natural chunks so long sentences synthesize cleanly
            const chunks = [];
            const parts = rawText.split(/(?<=[.!?。！？；;,\n])\s*/).filter(Boolean);
            let cur = '';
            for (const p of parts) {
              if ((cur + ' ' + p).trim().length <= 170) {
                cur = (cur ? cur + ' ' : '') + p;
              } else {
                if (cur) chunks.push(cur);
                if (p.length <= 170) {
                  cur = p;
                } else {
                  for (let i = 0; i < p.length; i += 160) chunks.push(p.slice(i, i + 160));
                  cur = '';
                }
              }
            }
            if (cur) chunks.push(cur);
            const bufParts = [];
            let totalBytes = 0;
            for (const seg of chunks.slice(0, 10)) {
              const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(seg)}`;
              const r = await fetchWithTimeout(ttsUrl, {}, 9000);
              if (!r.ok) throw new Error(`Fallback TTS HTTP ${r.status}`);
              const ab = await r.arrayBuffer();
              if (ab.byteLength > 200) {
                const u8 = new Uint8Array(ab);
                bufParts.push(u8);
                totalBytes += u8.byteLength;
              }
            }
            if (totalBytes === 0) throw new Error('No fallback audio bytes');
            const merged = new Uint8Array(totalBytes);
            let off = 0;
            for (const b of bufParts) {
              merged.set(b, off);
              off += b.byteLength;
            }
            const audioBase64 = TeleCore.VoiceStudio.bytesToBase64(merged);
            sendResponse({ ok: true, audioBase64, mimeType: 'audio/mpeg', voiceName: `cloud-fallback-${tl}` });
          } catch (e) {
            sendResponse({ ok: false, error: e?.message || 'Fallback TTS failed' });
          }
          break;
        }
        case 'FETCH_HUMAN_WORD_AUDIO': {
          const word = String(message.word || '').trim().toLowerCase();
          const accent = String(message.accent || 'en-US');
          try {
            const buf = await TeleCore.VoiceStudio.fetchHumanWordMp3Buffer(word, accent);
            if (buf && buf.byteLength > 400) {
              const audioBase64 = TeleCore.VoiceStudio.bytesToBase64(new Uint8Array(buf));
              sendResponse({ ok: true, audioBase64, mimeType: 'audio/mpeg' });
            } else {
              sendResponse({ ok: false });
            }
          } catch {
            sendResponse({ ok: false });
          }
          break;
        }
        case 'OPEN_TTS_STUDIO_WITH_TEXT': {
          const incoming = String(message.text || '').trim();
          if (incoming) {
            await TeleCore.Storage.safeStorageSet({ teleTtsIncomingText: incoming });
          }
          const targetUrl = chrome.runtime.getURL('flashcards.html?nav=tts_studio');
          await chrome.tabs.create({ url: targetUrl });
          sendResponse({ ok: true });
          break;
        }
        case 'AI_SEMANTIC_GRADE_TRANSLATION': {
          const viPrompt = String(message.viPrompt || '').trim();
          const userEn = String(message.userAnswer || '').trim();
          const refEn = String(message.referenceAnswer || '').trim();
          const topicTitle = String(message.topicTitle || 'Present Simple');
          try {
            const sys = 'Bạn là giám khảo chấm thi Ngữ pháp Tiếng Anh công tâm. Trả về JSON duy nhất: {"isAcceptable": boolean, "feedbackVi": "giải thích ngắn gọn 1 câu tiếng Việt"}. Chấp nhận mọi từ vựng tương đương tự nhiên (in/at a hospital, football/soccer, younger/little brother, 5 p.m./five o’clock...) miễn là ĐÚNG ngữ pháp trọng tâm và sát nghĩa câu gốc.';
            const usr = `Chuyên đề: ${topicTitle}\nCâu gốc Tiếng Việt: "${viPrompt}"\nĐáp án chuẩn tham khảo: "${refEn}"\nCâu học sinh viết: "${userEn}"`;
            const rawJson = await callAI(sys, usr, null, { jsonMode: true, timeoutMs: 10000 });
            const parsed = extractJsonObject(rawJson);
            sendResponse({ ok: true, isAcceptable: Boolean(parsed.isAcceptable), feedbackVi: String(parsed.feedbackVi || '') });
          } catch (err) {
            sendResponse({ ok: false, error: err?.message || 'AI grading unavailable' });
          }
          break;
        }
        case 'UNIV_VIDEO_SUB_START': {
          const tabId = Number(message.tabId || sender?.tab?.id || 0);
          const res = await startOffscreenTabCaptureForTabBg(tabId, message.sourceLang || 'auto', message.targetLang || 'vi');
          sendResponse(res);
          break;
        }
        case 'UNIV_VIDEO_SUB_STOP': {
          const tabId = Number(message.tabId || sender?.tab?.id || 0);
          await stopUniversalVideoSubSessionBg(tabId);
          sendResponse({ ok: true });
          break;
        }
        case 'UNIV_VIDEO_SUB_UPDATE_LANG': {
          const tabId = Number(message.tabId || sender?.tab?.id || 0);
          const sess = univVideoSubSessions.get(tabId);
          if (sess) {
            if (message.sourceLang) sess.sourceLang = message.sourceLang;
            if (message.targetLang) sess.targetLang = message.targetLang;
          }
          sendResponse({ ok: true });
          break;
        }
        case 'UNIV_VIDEO_SUB_PROCESS_CHUNK': {
          try {
            const out = await transcribeAndTranslateVideoAudioBg(
              message.wavBase64,
              message.sourceLang || 'auto',
              message.targetLang || 'vi'
            );
            sendResponse({ ...out, seq: message.seq });
          } catch (err) {
            sendResponse({ ok: false, error: err?.message || 'Lỗi xử lý âm thanh AI' });
          }
          break;
        }
        case 'OFFSCREEN_TAB_AUDIO_CHUNK': {
          const tabId = Number(message.tabId || 0);
          const sess = univVideoSubSessions.get(tabId);
          if (!sess || !sess.active) {
            sendResponse({ ok: false });
            break;
          }
          const mySeq = ++sess.seq;
          sendResponse({ ok: true, queued: mySeq });
          transcribeAndTranslateVideoAudioBg(message.wavBase64, sess.sourceLang, sess.targetLang)
            .then((out) => {
              const curSess = univVideoSubSessions.get(tabId);
              if (!curSess || !curSess.active) return;
              if (!out?.ok) {
                if (out?.missingAiKey) {
                  stopUniversalVideoSubSessionBg(tabId);
                  chrome.tabs.sendMessage(tabId, { type: 'UNIV_VIDEO_SUB_STATUS', missingAiKey: true }, () => { void chrome.runtime.lastError; });
                }
                return;
              }
              if (out.hasSpeech && out.original) {
                chrome.tabs.sendMessage(
                  tabId,
                  {
                    type: 'UNIV_VIDEO_SUB_CUE',
                    seq: mySeq,
                    original: out.original,
                    translated: out.translated || '',
                    detectedLang: out.detectedLang || curSess.sourceLang
                  },
                  () => { void chrome.runtime.lastError; }
                );
              }
            })
            .catch(() => {});
          break;
        }
        case 'REFRESH_BADGE': {
          const due = await updateExtensionDueBadge();
          sendResponse({ ok: true, due });
          break;
        }
        default:
          sendResponse({ ok: false, error: 'Yêu cầu không hợp lệ.' });
      }
    } catch (err) {
      sendResponse(TeleCore.ErrorHandler.toUserFeedback(err, message?.type || 'Tiến trình nền'));
    }
  })();
  return true;
});
