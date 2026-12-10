/*! Tele Language v5.6.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : self;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__ACCOUNT_SYNC_LOADED__) return;
  root.TeleCore.__ACCOUNT_SYNC_LOADED__ = true;

  const AUTH_STORAGE_KEY = 'teleCloudAuthV1';
  const SESSION_MIRROR_SYNC_KEY = 'teleCloudSessionMirrorV1';
  const LAST_CACHED_USER_KEY = 'lastCachedUserId';
  const SYNC_STATUS_STORAGE_KEY = 'teleCloudSyncStatusV1';
  const EXPLICIT_LOGOUT_STORAGE_KEY = 'teleExplicitLogoutV1';
  const EXPLICIT_LOGOUT_PROP_KEY = 'explicitlyLoggedOut';
  const REMEMBER_LOGIN_STORAGE_KEY = 'teleLoginRememberV1';
  const LOGIN_MASCOT_PREF_KEY = 'teleLoginMascotChoiceV1';
  const VALID_LOGIN_MASCOTS = new Set(['puff', 'lumi', 'blaze', 'pomo', 'tako', 'boo']);
  const TOMBSTONE_STORAGE_KEY = 'deletedVocabTombstones';
  const INACTIVITY_LIMIT_MS = 7 * 24 * 60 * 60 * 1000;
  const ACTIVITY_TOUCH_THROTTLE_MS = 5 * 60 * 1000;
  const META_STORAGE_KEY = root.TeleCore?.Schema?.META_STORAGE_KEY || '__teleMetaV54';
  const CLOUD_SYNC_ALARM = 'tele-cloud-debounced-push';
  const SMART_TIMER_ALARM = 'tele-smart-study-timer';

  const CLOUD_SYNC_KEYS = [
    'vocabList',
    'vocabClearedIntentionally',
    'vocabDecks',
    'savedVideos',
    'savedStructures',
    'studyActivityDays',
    'userLearningProfile',
    'dailyStudySession',
    'studyTimeStats',
    'deskCustomization',
    'subtitleStyleConfig',
    'smartTimerState',
    'manualLookupHistory',
    'teleWritingStudioV4',
    'teleIpaProgressV52',
    'teleVoiceStudioPrefsV1',
    'teleGrammarExamsV1',
    'teleGrammarMasteryV1',
    'knownSubtitleTerms',
    'teleAtlasQuizCooldownsV1',
    'customShortcuts',
    'siteAllowlist',
    'siteBlocklist',
    'theme',
    'targetLang',
    TOMBSTONE_STORAGE_KEY
  ];

  const CLOUD_WATCH_SET = new Set(CLOUD_SYNC_KEYS);

  let inFlightRefreshPromise = null;
  let inFlightSyncPromise = null;
  let debouncePushTimer = null;
  let applyingRemoteDepth = 0;
  let lastRemoteApplyMs = 0;
  let lastActivityTouchWriteMs = 0;
  let activityListenersBound = false;
  let isSigningOut = false;
  let authGeneration = 0;
  let activeAuthGateController = null;

  function purgeWindowSessionMirrorsSync() {
    try {
      if (typeof localStorage !== 'undefined' && localStorage?.removeItem) {
        localStorage.removeItem(SESSION_MIRROR_SYNC_KEY);
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {}
    try {
      if (typeof sessionStorage !== 'undefined' && sessionStorage?.removeItem) {
        sessionStorage.removeItem(SESSION_MIRROR_SYNC_KEY);
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {}
  }

  function isWindowExplicitLogoutFlagSetSync() {
    if (isSigningOut) return true;
    try {
      if (typeof localStorage !== 'undefined' && localStorage?.getItem) {
        return localStorage.getItem(EXPLICIT_LOGOUT_STORAGE_KEY) === '1';
      }
    } catch {}
    return false;
  }

  function setWindowExplicitLogoutFlagSync(active) {
    try {
      if (typeof localStorage !== 'undefined') {
        if (active) {
          localStorage.setItem(EXPLICIT_LOGOUT_STORAGE_KEY, '1');
        } else {
          localStorage.removeItem(EXPLICIT_LOGOUT_STORAGE_KEY);
        }
      }
    } catch {}
  }

  function prepareUiForLogout() {
    isSigningOut = true;
    authGeneration += 1;
    if (debouncePushTimer) {
      clearTimeout(debouncePushTimer);
      debouncePushTimer = null;
    }
    inFlightRefreshPromise = null;
    inFlightSyncPromise = null;
    purgeWindowSessionMirrorsSync();
    setWindowExplicitLogoutFlagSync(true);
    writeRawLocal({
      [EXPLICIT_LOGOUT_PROP_KEY]: true,
      [EXPLICIT_LOGOUT_STORAGE_KEY]: true
    }).catch(() => {});
  }

  async function isExplicitlyLoggedOutInStorage() {
    if (isWindowExplicitLogoutFlagSetSync()) return true;
    const raw = await readRawLocal([EXPLICIT_LOGOUT_PROP_KEY, EXPLICIT_LOGOUT_STORAGE_KEY, SYNC_STATUS_STORAGE_KEY]);
    if (raw?.[EXPLICIT_LOGOUT_PROP_KEY] === true || raw?.[EXPLICIT_LOGOUT_STORAGE_KEY] === true) return true;
    const st = raw?.[SYNC_STATUS_STORAGE_KEY];
    if (st && typeof st === 'object' && (st.explicitlyLoggedOut === true || st.state === 'logged_out')) {
      return true;
    }
    return false;
  }

  function getCfg() {
    return root.TeleCore?.CloudConfig || {
      SUPABASE_URL: '',
      SUPABASE_ANON_KEY: '',
      VIRTUAL_EMAIL_DOMAIN: 'telelang.app',
      STUDY_DATA_TABLE: 'user_study_data',
      AUTO_SYNC_DEBOUNCE_MS: 3000,
      isCloudConfigured: () => false
    };
  }

  function isSessionInactiveOver7Days(auth, nowMs = Date.now()) {
    if (!auth || typeof auth !== 'object' || !auth.userId) return false;
    const anchorMs = Number(auth.lastActiveAtMs || auth.lastSyncAtMs || auth.loggedInAtMs || 0);
    if (!anchorMs || anchorMs <= 0) return false;
    return nowMs - anchorMs > INACTIVITY_LIMIT_MS;
  }

  function isSessionObjectAuthenticated(auth) {
    if (!auth || typeof auth !== 'object' || !auth.userId || !auth.refreshToken || auth.needsReauth) {
      return false;
    }
    if (isSessionInactiveOver7Days(auth)) {
      return false;
    }
    return true;
  }

  function stripVietnameseAccents(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  }

  /**
   * Chuẩn hóa định danh đăng nhập:
   * - Nếu người dùng nhập Username không có '@': tự động chuyển thành `<username>@telelang.app`
   * - Nếu người dùng nhập Email có '@': giữ nguyên Email chuẩn hóa chữ thường
   */
  function normalizeIdentifier(rawInput) {
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      return { ok: false, error: 'Vui lòng nhập Tên tài khoản hoặc Email.' };
    }

    if (trimmed.includes('@')) {
      const email = trimmed.toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return { ok: false, error: 'Định dạng Email chưa hợp lệ (ví dụ: banhoc@gmail.com).' };
      }
      const localPart = email.split('@')[0];
      return {
        ok: true,
        isVirtualEmail: false,
        email,
        username: localPart,
        displayUsername: trimmed
      };
    }

    const ascii = stripVietnameseAccents(trimmed)
      .toLowerCase()
      .replace(/\s+/g, '_')
      .replace(/[^a-z0-9._-]/g, '')
      .replace(/^[._-]+|[._-]+$/g, '');

    if (ascii.length < 3) {
      return {
        ok: false,
        error: 'Tên tài khoản cần tối thiểu 3 ký tự chữ hoặc số (ví dụ: minhanh99).'
      };
    }
    if (ascii.length > 40) {
      return {
        ok: false,
        error: 'Tên tài khoản tối đa 40 ký tự.'
      };
    }

    const domain = getCfg().VIRTUAL_EMAIL_DOMAIN || 'telelang.app';
    return {
      ok: true,
      isVirtualEmail: true,
      email: `${ascii}@${domain}`,
      username: ascii,
      displayUsername: trimmed
    };
  }

  function validatePassword(rawPassword) {
    const pwd = String(rawPassword || '');
    if (pwd.length < 6) {
      return { ok: false, error: 'Mật khẩu cần có tối thiểu 6 ký tự.' };
    }
    if (pwd.length > 128) {
      return { ok: false, error: 'Mật khẩu tối đa 128 ký tự.' };
    }
    return { ok: true, password: pwd };
  }

  function translateSupabaseError(rawMsg, status = 0) {
    const msg = String(rawMsg || '').trim();
    const low = msg.toLowerCase();

    if (!msg && status === 401) {
      return 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.';
    }
    if (low.includes('invalid login credentials') || low.includes('invalid_grant')) {
      return 'Sai tên tài khoản hoặc mật khẩu. Hãy kiểm tra lại hoặc chuyển sang tab «Đăng ký mới» nếu bạn chưa có tài khoản.';
    }
    if (low.includes('user already registered') || low.includes('already been registered')) {
      return 'Tên tài khoản này đã tồn tại. Nếu đây là tài khoản của bạn, hãy chuyển sang tab «Đăng nhập»!';
    }
    if (low.includes('password should be at least')) {
      return 'Mật khẩu cần có tối thiểu 6 ký tự.';
    }
    if (low.includes('email not confirmed')) {
      return 'Máy chủ Supabase đang bật xác nhận Email. Chủ tiện ích cần tắt mục «Confirm email» trong Authentication → Providers → Email.';
    }
    if (low.includes('rate limit') || status === 429) {
      return 'Thao tác quá nhanh, vui lòng đợi vài giây rồi thử lại.';
    }
    if (low.includes('user_study_data') && (low.includes('does not exist') || low.includes('schema cache') || low.includes('42p01'))) {
      return 'Bảng dữ liệu đám mây chưa được tạo. Chủ tiện ích cần chạy tệp SUPABASE_SETUP.sql trong SQL Editor của Supabase.';
    }
    if (low.includes('row-level security') || low.includes('42501')) {
      return 'Quyền bảo mật RLS từ chối truy cập. Hãy kiểm tra lại SUPABASE_SETUP.sql.';
    }
    if (low.includes('failed to fetch') || low.includes('networkerror')) {
      return 'Không thể kết nối máy chủ đám mây. Hãy kiểm tra kết nối mạng rồi thử lại.';
    }
    return msg || `Lỗi kết nối máy chủ đồng bộ (HTTP ${status || 0}).`;
  }

  async function readRawLocal(keys) {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) return {};
    try {
      return (await chrome.storage.local.get(keys)) || {};
    } catch {
      return {};
    }
  }

  async function writeRawLocal(patch) {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) return false;
    try {
      await chrome.storage.local.set(patch);
      return true;
    } catch {
      return false;
    }
  }

  async function removeRawLocal(keys) {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) return false;
    try {
      await chrome.storage.local.remove(keys);
      return true;
    } catch {
      return false;
    }
  }

  async function writeSessionMirror(session) {
    if (isWindowExplicitLogoutFlagSetSync()) return false;
    if (!session || !session.userId || !session.refreshToken || session.needsReauth) return false;
    const compact = {
      userId: String(session.userId),
      email: String(session.email || ''),
      username: String(session.username || ''),
      displayUsername: String(session.displayUsername || ''),
      isVirtualEmail: Boolean(session.isVirtualEmail),
      accessToken: String(session.accessToken || ''),
      refreshToken: String(session.refreshToken || ''),
      expiresAtMs: Number(session.expiresAtMs || 0),
      loggedInAtMs: Number(session.loggedInAtMs || Date.now()),
      lastActiveAtMs: Number(session.lastActiveAtMs || Date.now()),
      lastSyncAtMs: Number(session.lastSyncAtMs || 0)
    };
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.sync?.set) {
        await chrome.storage.sync.set({ [SESSION_MIRROR_SYNC_KEY]: compact });
      }
    } catch {}
    try {
      if (typeof localStorage !== 'undefined' && localStorage?.setItem) {
        localStorage.setItem(SESSION_MIRROR_SYNC_KEY, JSON.stringify(compact));
      }
    } catch {}
    return true;
  }

  async function readSessionMirror() {
    if (isWindowExplicitLogoutFlagSetSync()) {
      purgeWindowSessionMirrorsSync();
      return null;
    }
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.sync?.get) {
        const res = await chrome.storage.sync.get([SESSION_MIRROR_SYNC_KEY]);
        const m = res?.[SESSION_MIRROR_SYNC_KEY];
        if (m && typeof m === 'object' && m.userId && m.refreshToken) return m;
      }
    } catch {}
    try {
      if (typeof localStorage !== 'undefined' && localStorage?.getItem) {
        const raw = localStorage.getItem(SESSION_MIRROR_SYNC_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object' && parsed.userId && parsed.refreshToken) return parsed;
        }
      }
    } catch {}
    return null;
  }

  async function clearSessionMirror() {
    purgeWindowSessionMirrorsSync();
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.sync?.remove) {
        await chrome.storage.sync.remove([SESSION_MIRROR_SYNC_KEY]);
      }
    } catch {}
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.session?.remove) {
        await chrome.storage.session.remove([SESSION_MIRROR_SYNC_KEY, AUTH_STORAGE_KEY]);
      }
    } catch {}
  }

  /**
   * Hết hạn 7 ngày không hoạt động hoặc phiên hết hiệu lực:
   * - Đẩy nốt thay đổi chưa đồng bộ lên Supabase nếu accessToken còn hạn & có mạng.
   * - CHỈ ĐĂNG XUẤT PHIÊN (xóa accessToken/refreshToken + đặt needsReauth: true),
   *   TUYỆT ĐỐI KHÔNG XÓA dữ liệu trên Supabase và KHÔNG XÓA dữ liệu cục bộ,
   *   giữ nguyên lastCachedUserId để chủ tài khoản đăng nhập lại là khôi phục tức thì!
   */
  async function expireSessionKeepLocalAndCloudData(session, reasonMessage = 'Phiên đăng nhập đã tạm khóa sau 7 ngày không hoạt động. Vui lòng đăng nhập lại để tiếp tục.') {
    const curRaw = await readRawLocal([AUTH_STORAGE_KEY, 'vocabList']);
    const curSess = curRaw?.[AUTH_STORAGE_KEY] || session || {};
    const uid = String(curSess.userId || session?.userId || '');
    const nowMs = Date.now();

    if (
      uid &&
      curSess.accessToken &&
      curSess.expiresAtMs &&
      nowMs < Number(curSess.expiresAtMs) - 15000 &&
      getCfg().isCloudConfigured() &&
      (typeof navigator === 'undefined' || navigator.onLine !== false)
    ) {
      try {
        const localAll = await readRawLocal([...CLOUD_SYNC_KEYS, META_STORAGE_KEY]);
        const metaMap = localAll?.[META_STORAGE_KEY] || {};
        const payload = sanitizePayloadForCloud(localAll, metaMap);
        const vocabCount = Array.isArray(payload.vocabList) ? payload.vocabList.length : 0;
        const xpTotal = Number(payload.userLearningProfile?.totalXpEarned || 0);
        if (payload.deskCustomization && typeof payload.deskCustomization === 'object') {
      const dc = { ...payload.deskCustomization };
      if (typeof dc.customWallpaperUrl === 'string' && dc.customWallpaperUrl.startsWith('data:image/') && dc.customWallpaperUrl.length > 16384) {
        dc.customWallpaperUrl = '';
      }
      payload.deskCustomization = dc;
    }
    const streakDays = computeStreakFromDays(payload.studyActivityDays || {});
        const table = getCfg().STUDY_DATA_TABLE || 'user_study_data';
        await supabaseJsonFetch(`/rest/v1/${table}?on_conflict=user_id`, {
          method: 'POST',
          accessToken: curSess.accessToken,
          headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
          body: {
            user_id: uid,
            username: curSess.username || curSess.email,
            study_payload: payload,
            vocab_count: vocabCount,
            xp_total: xpTotal,
            streak_days: streakDays,
            client_updated_at: nowMs
          }
        });
      } catch {}
    }

    await clearSessionMirror();
    const lockedSession = {
      userId: uid,
      email: String(curSess.email || ''),
      username: String(curSess.username || ''),
      displayUsername: String(curSess.displayUsername || ''),
      isVirtualEmail: Boolean(curSess.isVirtualEmail),
      accessToken: '',
      refreshToken: '',
      expiresAtMs: 0,
      needsReauth: true,
      loggedInAtMs: Number(curSess.loggedInAtMs || 0),
      lastActiveAtMs: Number(curSess.lastActiveAtMs || 0),
      lastSyncAtMs: Number(curSess.lastSyncAtMs || 0)
    };
    const patch = {
      [AUTH_STORAGE_KEY]: lockedSession
    };
    if (uid) {
      patch[LAST_CACHED_USER_KEY] = uid;
    }
    applyingRemoteDepth += 1;
    try {
      await writeRawLocal(patch);
      await setSyncStatusBadge({
        state: 'reauth_required',
        vocabCount: Array.isArray(curRaw?.vocabList) ? curRaw.vocabList.length : 0,
        message: reasonMessage
      });
    } finally {
      applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
    }
    return null;
  }

  async function touchSessionActivity(forceWrite = false) {
    if (isWindowExplicitLogoutFlagSetSync()) return;
    const genAtStart = authGeneration;
    const nowMs = Date.now();
    if (!forceWrite && nowMs - lastActivityTouchWriteMs < ACTIVITY_TOUCH_THROTTLE_MS) {
      return;
    }
    const raw = await readRawLocal([AUTH_STORAGE_KEY, EXPLICIT_LOGOUT_PROP_KEY, EXPLICIT_LOGOUT_STORAGE_KEY, SYNC_STATUS_STORAGE_KEY]);
    if (
      isWindowExplicitLogoutFlagSetSync() ||
      genAtStart !== authGeneration ||
      raw?.[EXPLICIT_LOGOUT_PROP_KEY] === true ||
      raw?.[EXPLICIT_LOGOUT_STORAGE_KEY] === true ||
      raw?.[SYNC_STATUS_STORAGE_KEY]?.explicitlyLoggedOut === true ||
      raw?.[SYNC_STATUS_STORAGE_KEY]?.state === 'logged_out'
    ) {
      purgeWindowSessionMirrorsSync();
      return;
    }
    const session = raw?.[AUTH_STORAGE_KEY];
    if (!session || !session.userId || !session.refreshToken || session.needsReauth) {
      return;
    }
    if (isSessionInactiveOver7Days(session, nowMs)) {
      await expireSessionKeepLocalAndCloudData(session);
      return;
    }
    if (isWindowExplicitLogoutFlagSetSync() || genAtStart !== authGeneration) return;
    lastActivityTouchWriteMs = nowMs;
    const updated = {
      ...session,
      lastActiveAtMs: nowMs
    };
    applyingRemoteDepth += 1;
    try {
      if (isWindowExplicitLogoutFlagSetSync() || genAtStart !== authGeneration) return;
      await writeRawLocal({
        [AUTH_STORAGE_KEY]: updated,
        [LAST_CACHED_USER_KEY]: session.userId
      });
      await writeSessionMirror(updated);
    } finally {
      applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
    }
  }

  function bindSlidingActivityTracker() {
    if (activityListenersBound || typeof document === 'undefined' || !document.addEventListener) return;
    activityListenersBound = true;
    const onAct = (ev) => {
      if (isWindowExplicitLogoutFlagSetSync()) return;
      const tgt = ev && ev.target && typeof ev.target.closest === 'function' ? ev.target : null;
      if (tgt && tgt.closest('#stCloudLogoutBtn, #popupCloudLogoutBtn, #spLogoutQuickBtn, [data-tele-logout], #teleHardAuthGateOverlay')) {
        return;
      }
      touchSessionActivity(false).catch(() => {});
    };
    document.addEventListener('pointerdown', onAct, { passive: true, capture: true });
    document.addEventListener('keydown', onAct, { passive: true, capture: true });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') onAct(null);
    });
  }

  async function restoreSessionFromMirrorIfMissing() {
    if (isWindowExplicitLogoutFlagSetSync()) {
      purgeWindowSessionMirrorsSync();
      return { restored: false, explicitlyLoggedOut: true };
    }
    const raw = await readRawLocal([AUTH_STORAGE_KEY, LAST_CACHED_USER_KEY, EXPLICIT_LOGOUT_PROP_KEY, EXPLICIT_LOGOUT_STORAGE_KEY, SYNC_STATUS_STORAGE_KEY, 'vocabList']);
    const syncSt = raw?.[SYNC_STATUS_STORAGE_KEY];
    if (
      isWindowExplicitLogoutFlagSetSync() ||
      raw?.[EXPLICIT_LOGOUT_PROP_KEY] === true ||
      raw?.[EXPLICIT_LOGOUT_STORAGE_KEY] === true ||
      (syncSt && typeof syncSt === 'object' && (syncSt.explicitlyLoggedOut === true || syncSt.state === 'logged_out'))
    ) {
      await clearSessionMirror();
      return { restored: false, explicitlyLoggedOut: true };
    }
    const localAuth = raw?.[AUTH_STORAGE_KEY];
    if (localAuth && localAuth.userId) {
      if (localAuth.refreshToken && !localAuth.needsReauth && isSessionInactiveOver7Days(localAuth)) {
        await expireSessionKeepLocalAndCloudData(localAuth);
        return { restored: false, expired7d: true };
      }
      return { restored: false, hasLocalAuth: true };
    }

    const mirror = await readSessionMirror();
    if (!mirror || !mirror.userId || !mirror.refreshToken) {
      return { restored: false };
    }
    if (isSessionInactiveOver7Days(mirror)) {
      await clearSessionMirror();
      return { restored: false, expired7d: true };
    }

    const restoredSession = {
      ...mirror,
      needsReauth: false,
      lastActiveAtMs: Date.now()
    };
    applyingRemoteDepth += 1;
    try {
      await writeRawLocal({
        [AUTH_STORAGE_KEY]: restoredSession,
        [LAST_CACHED_USER_KEY]: restoredSession.userId
      });
    } finally {
      applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
    }

    const hasLocalVocab = Array.isArray(raw?.vocabList) && raw.vocabList.length > 0;
    const sameCachedOwner = raw?.[LAST_CACHED_USER_KEY] === restoredSession.userId;
    if (sameCachedOwner || hasLocalVocab) {
      await syncTwoWayNow({ reason: 'mirror_auto_recovery' }).catch(() => {});
    } else {
      await hydrateAccountFromCloudStrict(restoredSession, { isNewSignup: false, preserveIfSameOwner: true }).catch(() => {});
    }
    return { restored: true, userId: restoredSession.userId };
  }


  /**
   * Xóa trắng 100% toàn bộ dữ liệu cá nhân khỏi thiết bị cục bộ (Local Wipe):
   * chrome.storage.local / sync / session, IndexedDB, localStorage, sessionStorage.
   */
  async function wipeAllAccountDataLocal(options = {}) {
    applyingRemoteDepth += 1;
    lastRemoteApplyMs = Date.now();
    try {
      if (root.TeleCore?.StorageManager?.wipeAllPersonalDataLocal) {
        await root.TeleCore.StorageManager.wipeAllPersonalDataLocal(options);
      } else {
        const preserveLogoutBarrier = Boolean(options && options.preserveLogoutBarrier);
        const keepSet = new Set([EXPLICIT_LOGOUT_PROP_KEY, EXPLICIT_LOGOUT_STORAGE_KEY, SYNC_STATUS_STORAGE_KEY, REMEMBER_LOGIN_STORAGE_KEY, LOGIN_MASCOT_PREF_KEY]);
        if (typeof chrome !== 'undefined') {
          try {
            if (preserveLogoutBarrier && chrome.storage?.local?.get && chrome.storage?.local?.remove) {
              const allObj = (await chrome.storage.local.get(null)) || {};
              const delKeys = Object.keys(allObj).filter((k) => !keepSet.has(k));
              if (delKeys.length) await chrome.storage.local.remove(delKeys);
            } else {
              await chrome.storage?.local?.clear?.();
            }
          } catch {}
          try { await chrome.storage?.sync?.clear?.(); } catch {}
          try { await chrome.storage?.session?.clear?.(); } catch {}
        }
        try {
          if (typeof localStorage !== 'undefined' && localStorage?.clear) {
            const savedMascot = localStorage.getItem(LOGIN_MASCOT_PREF_KEY);
            localStorage.clear();
            if (preserveLogoutBarrier) localStorage.setItem(EXPLICIT_LOGOUT_STORAGE_KEY, '1');
            if (savedMascot) localStorage.setItem(LOGIN_MASCOT_PREF_KEY, savedMascot);
          }
        } catch {}
        try { if (typeof sessionStorage !== 'undefined' && sessionStorage?.clear) sessionStorage.clear(); } catch {}
      }
    } finally {
      applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
      lastRemoteApplyMs = Date.now();
    }
  }

  function buildCleanIsolatedWorkspace(displayUsername = '') {
    const Schema = root.TeleCore?.Schema;
    const desk = Schema?.createDefaultDeskCustomization
      ? Schema.createDefaultDeskCustomization()
      : {
          worldTheme: 'studio-indigo',
          plaqueTitle: 'Tele Language',
          nickname: displayUsername || 'Bạn học',
          sessionGoalMins: 15,
          mascotOutfit: 'none',
          mascotOverride: 'auto',
          updatedAt: Date.now()
        };
    if (displayUsername) {
      desk.nickname = displayUsername;
    }
    const profile = Schema?.createDefaultLearningProfile
      ? Schema.createDefaultLearningProfile()
      : { level: 1, xp: 0, totalXpEarned: 0, xpToNextLevel: 100, displayName: '', updatedAt: Date.now() };
    if (displayUsername) {
      profile.displayName = displayUsername;
    }
    const dailySession = Schema?.createDailyStudySession
      ? Schema.createDailyStudySession(Schema.getTodayIsoKey(), desk.sessionGoalMins || 15)
      : null;
    const subtitleCfg = Schema?.createDefaultSubtitleStyleConfig
      ? Schema.createDefaultSubtitleStyleConfig()
      : {};
    const timerState = Schema?.createDefaultSmartTimerState
      ? Schema.createDefaultSmartTimerState(desk.sessionGoalMins || 15, 5)
      : {
          phase: 'study',
          running: false,
          studyMinutes: 15,
          restMinutes: 5,
          remainingSeconds: 15 * 60,
          endTimeMs: 0,
          muted: false,
          completedCycles: 0,
          updatedAt: Date.now()
        };

    return {
      vocabList: [],
      vocabClearedIntentionally: false,
      vocabDecks: [],
      savedVideos: [],
      savedStructures: [],
      studyActivityDays: {},
      userLearningProfile: profile,
      dailyStudySession: dailySession,
      studyTimeStats: Schema?.createDefaultStudyTimeStats ? Schema.createDefaultStudyTimeStats() : { dailyStudySeconds: {}, totalStudySeconds: 0, updatedAt: Date.now() },
      deskCustomization: desk,
      subtitleStyleConfig: subtitleCfg,
      smartTimerState: timerState,
      manualLookupHistory: [],
      teleWritingStudioV4: null,
      teleIpaProgressV52: null,
      teleVoiceStudioPrefsV1: Schema?.createDefaultVoiceStudioPrefs ? Schema.createDefaultVoiceStudioPrefs() : { gender: 'female', accent: 'en-US', rate: 1.0, pitch: 1.0, style: 'auto_context', preferHumanDictWord: false, selectedVoicesByLang: {}, updatedAt: Date.now() },
      teleGrammarExamsV1: Schema?.createDefaultGrammarExamStore ? Schema.createDefaultGrammarExamStore() : { attempts: {}, drafts: {}, generatedExams: {}, updatedAt: Date.now() },
      teleGrammarMasteryV1: Schema?.createDefaultGrammarMasteryStore ? Schema.createDefaultGrammarMasteryStore() : { languages: {}, updatedAt: Date.now() },
      knownSubtitleTerms: Schema?.createDefaultKnownSubtitleTerms ? Schema.createDefaultKnownSubtitleTerms() : { en: {}, zh: {}, ko: {}, de: {}, ja: {}, updatedAt: Date.now() },
      teleAtlasQuizCooldownsV1: {},
      teleTtsStudioDraftV1: null,
      siteAllowlist: [],
      siteBlocklist: [],
      theme: 'light',
      targetLang: 'vi',
      sourceLang: 'auto',
      enabled: true,
      bilingualSub: true,
      autoSpeak: false,
      saveWords: true,
      highlightSavedWords: true,
      cornerLookupWidget: true,
      aiProvider: 'gemini',
      aiModel: 'gemini-2.5-flash',
      aiBaseUrl: '',
      aiApiKey: '',
      [TOMBSTONE_STORAGE_KEY]: {},
      [META_STORAGE_KEY]: {}
    };
  }

  async function setSyncStatusBadge(patch) {
    const cur = await readRawLocal([SYNC_STATUS_STORAGE_KEY]);
    const prev = cur?.[SYNC_STATUS_STORAGE_KEY] && typeof cur[SYNC_STATUS_STORAGE_KEY] === 'object'
      ? cur[SYNC_STATUS_STORAGE_KEY]
      : {};
    const next = {
      ...prev,
      ...patch,
      updatedAtMs: Date.now()
    };
    await writeRawLocal({ [SYNC_STATUS_STORAGE_KEY]: next });
    return next;
  }

  async function getAccountStatus() {
    const cfg = getCfg();
    const configured = cfg.isCloudConfigured();
    let raw = await readRawLocal([
      AUTH_STORAGE_KEY,
      LAST_CACHED_USER_KEY,
      SYNC_STATUS_STORAGE_KEY,
      EXPLICIT_LOGOUT_PROP_KEY,
      EXPLICIT_LOGOUT_STORAGE_KEY,
      'vocabList'
    ]);
    const syncStInit = raw?.[SYNC_STATUS_STORAGE_KEY] || {};
    const explicitlyOut =
      isWindowExplicitLogoutFlagSetSync() ||
      raw?.[EXPLICIT_LOGOUT_PROP_KEY] === true ||
      raw?.[EXPLICIT_LOGOUT_STORAGE_KEY] === true ||
      syncStInit?.explicitlyLoggedOut === true ||
      syncStInit?.state === 'logged_out';

    if (explicitlyOut) {
      purgeWindowSessionMirrorsSync();
      return {
        ok: true,
        configured,
        loggedIn: false,
        explicitlyLoggedOut: true,
        needsReauth: false,
        userId: '',
        username: '',
        displayUsername: '',
        email: '',
        isVirtualEmail: false,
        lastSyncAtMs: Number(syncStInit.lastSyncAtMs || 0),
        lastSyncStatus: 'logged_out',
        lastSyncMessage: syncStInit.message || '',
        cloudVocabCount: 0,
        localVocabCount: 0
      };
    }

    let auth = raw?.[AUTH_STORAGE_KEY] || null;
    if (!auth && configured) {
      const rec = await restoreSessionFromMirrorIfMissing().catch(() => ({ restored: false }));
      if (rec?.restored) {
        raw = await readRawLocal([AUTH_STORAGE_KEY, LAST_CACHED_USER_KEY, SYNC_STATUS_STORAGE_KEY, 'vocabList']);
        auth = raw?.[AUTH_STORAGE_KEY] || null;
      }
    }
    if (auth && auth.userId && auth.refreshToken && !auth.needsReauth && isSessionInactiveOver7Days(auth)) {
      await expireSessionKeepLocalAndCloudData(auth);
      raw = await readRawLocal([AUTH_STORAGE_KEY, LAST_CACHED_USER_KEY, SYNC_STATUS_STORAGE_KEY, 'vocabList']);
      auth = raw?.[AUTH_STORAGE_KEY] || null;
    }
    const syncState = raw?.[SYNC_STATUS_STORAGE_KEY] || {};
    const localVocabCount = Array.isArray(raw?.vocabList) ? raw.vocabList.length : 0;

    if (!configured) {
      return {
        ok: true,
        configured: false,
        loggedIn: false,
        localVocabCount,
        syncState
      };
    }

    const loggedIn = isSessionObjectAuthenticated(auth);
    return {
      ok: true,
      configured: true,
      loggedIn,
      needsReauth: Boolean(auth?.needsReauth),
      userId: loggedIn ? (auth?.userId || '') : '',
      username: loggedIn ? (auth?.username || '') : '',
      displayUsername: loggedIn ? (auth?.displayUsername || auth?.username || auth?.email || '') : '',
      email: loggedIn ? (auth?.email || '') : '',
      isVirtualEmail: Boolean(auth?.isVirtualEmail),
      lastSyncAtMs: Number(syncState.lastSyncAtMs || auth?.lastSyncAtMs || 0),
      lastSyncStatus: syncState.state || (loggedIn ? 'idle' : 'logged_out'),
      lastSyncMessage: syncState.message || '',
      cloudVocabCount: loggedIn ? Number(syncState.vocabCount ?? localVocabCount) : 0,
      localVocabCount: loggedIn ? localVocabCount : 0
    };
  }

  async function supabaseJsonFetch(path, { method = 'GET', headers = {}, body = undefined, accessToken = '' } = {}) {
    const cfg = getCfg();
    if (!cfg.isCloudConfigured()) {
      return {
        ok: false,
        status: 0,
        error: 'Chưa cấu hình SUPABASE_URL và SUPABASE_ANON_KEY trong core/cloud_config.js.'
      };
    }

    const url = `${cfg.SUPABASE_URL}${path}`;
    const finalHeaders = {
      apikey: cfg.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${accessToken || cfg.SUPABASE_ANON_KEY}`,
      ...headers
    };
    if (body !== undefined && !finalHeaders['Content-Type']) {
      finalHeaders['Content-Type'] = 'application/json';
    }

    try {
      const resp = await fetch(url, {
        method,
        headers: finalHeaders,
        body: body !== undefined ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined
      });
      const text = await resp.text();
      let data = null;
      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          data = text;
        }
      }

      if (!resp.ok) {
        const rawErr =
          (data && typeof data === 'object' && (data.error_description || data.msg || data.message || data.error || data.hint)) ||
          (typeof data === 'string' ? data : '');
        return {
          ok: false,
          status: resp.status,
          data,
          rawError: String(rawErr || ''),
          error: translateSupabaseError(rawErr, resp.status)
        };
      }

      return { ok: true, status: resp.status, data };
    } catch (err) {
      return {
        ok: false,
        status: 0,
        rawError: err?.message || 'NetworkError',
        error: translateSupabaseError(err?.message || 'Failed to fetch', 0)
      };
    }
  }

  function buildStoredSessionFromAuthResponse(authData, identInfo, prevSession = null) {
    const nowMs = Date.now();
    const userObj = authData?.user || prevSession?.user || {};
    const expiresInSec = Math.max(60, Number(authData?.expires_in) || 3600);
    const expiresAtMs = authData?.expires_at
      ? Number(authData.expires_at) * 1000
      : nowMs + expiresInSec * 1000;

    const metaUsername = userObj?.user_metadata?.username || identInfo?.username || prevSession?.username || '';
    const metaDisplay = userObj?.user_metadata?.display_name || identInfo?.displayUsername || prevSession?.displayUsername || metaUsername;
    const email = String(userObj?.email || identInfo?.email || prevSession?.email || '').toLowerCase();
    const domain = getCfg().VIRTUAL_EMAIL_DOMAIN || 'telelang.app';
    const isVirtual = email.endsWith(`@${domain}`);

    return {
      userId: String(userObj?.id || prevSession?.userId || ''),
      email,
      username: metaUsername || (email.includes('@') ? email.split('@')[0] : email),
      displayUsername: metaDisplay || metaUsername || email,
      isVirtualEmail: isVirtual,
      accessToken: String(authData?.access_token || ''),
      refreshToken: String(authData?.refresh_token || prevSession?.refreshToken || ''),
      expiresAtMs,
      needsReauth: false,
      loggedInAtMs: prevSession?.loggedInAtMs || nowMs,
      lastActiveAtMs: prevSession?.lastActiveAtMs || nowMs,
      lastSyncAtMs: prevSession?.lastSyncAtMs || 0
    };
  }

  function isRunningInBackgroundWorker() {
    if (typeof ServiceWorkerGlobalScope !== 'undefined' && root instanceof ServiceWorkerGlobalScope) {
      return true;
    }
    if (typeof DedicatedWorkerGlobalScope !== 'undefined' && root instanceof DedicatedWorkerGlobalScope) {
      return true;
    }
    return typeof window === 'undefined';
  }

  async function ensureValidSessionMutexLocal(forceRefresh = false) {
    let raw = await readRawLocal([AUTH_STORAGE_KEY]);
    let session = raw?.[AUTH_STORAGE_KEY];
    if ((!session || !session.userId) && getCfg().isCloudConfigured()) {
      const rec = await restoreSessionFromMirrorIfMissing().catch(() => null);
      if (rec?.restored) {
        raw = await readRawLocal([AUTH_STORAGE_KEY]);
        session = raw?.[AUTH_STORAGE_KEY];
      }
    }
    if (!session || !session.userId || !session.refreshToken || session.needsReauth) {
      return null;
    }

    const nowMs = Date.now();
    if (isSessionInactiveOver7Days(session, nowMs)) {
      await expireSessionKeepLocalAndCloudData(session);
      return null;
    }

    const stillFresh = !forceRefresh && session.accessToken && session.expiresAtMs && nowMs < Number(session.expiresAtMs) - 90 * 1000;
    if (stillFresh) {
      return session;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return session.accessToken ? session : null;
    }

    if (inFlightRefreshPromise) {
      return inFlightRefreshPromise;
    }

    inFlightRefreshPromise = (async () => {
      try {
        const latestBefore = (await readRawLocal([AUTH_STORAGE_KEY]))?.[AUTH_STORAGE_KEY];
        const candidate = latestBefore && latestBefore.refreshToken ? latestBefore : session;
        if (!candidate?.refreshToken || candidate.needsReauth) return null;

        if (!forceRefresh && candidate.accessToken && candidate.expiresAtMs && Date.now() < Number(candidate.expiresAtMs) - 90 * 1000) {
          return candidate;
        }

        const usedRefreshToken = candidate.refreshToken;
        const res = await supabaseJsonFetch('/auth/v1/token?grant_type=refresh_token', {
          method: 'POST',
          body: { refresh_token: usedRefreshToken }
        });

        if (!res.ok || !res.data?.access_token) {
          // Mất mạng / lỗi máy chủ tạm thời -> TUYỆT ĐỐI không tự đăng xuất!
          if (!res.status || res.status >= 500 || res.status === 429) {
            return candidate.accessToken ? candidate : null;
          }
          if (res.status === 400 || res.status === 401) {
            // Kiểm tra lại chrome.storage.local xem tiến trình khác vừa refresh thành công chưa (chống Refresh Token Rotation race)
            const recheck = (await readRawLocal([AUTH_STORAGE_KEY]))?.[AUTH_STORAGE_KEY];
            if (
              recheck &&
              recheck.userId === candidate.userId &&
              !recheck.needsReauth &&
              recheck.refreshToken &&
              (recheck.refreshToken !== usedRefreshToken || Number(recheck.expiresAtMs || 0) > Date.now() + 60 * 1000)
            ) {
              return recheck;
            }
            // Phiên thực sự hết hiệu lực -> CHỈ khóa phiên để đăng nhập lại, bảo toàn 100% dữ liệu local & Supabase!
            await expireSessionKeepLocalAndCloudData(
              candidate,
              'Phiên xác thực đã hết hạn. Vui lòng đăng nhập lại — toàn bộ dữ liệu học tập của bạn vẫn được giữ nguyên.'
            );
          }
          return null;
        }

        const nextSession = buildStoredSessionFromAuthResponse(res.data, null, {
          ...candidate,
          lastActiveAtMs: Date.now()
        });
        applyingRemoteDepth += 1;
        try {
          await writeRawLocal({
            [AUTH_STORAGE_KEY]: nextSession,
            [LAST_CACHED_USER_KEY]: nextSession.userId
          });
          await writeSessionMirror(nextSession);
        } finally {
          applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
        }
        return nextSession;
      } finally {
        inFlightRefreshPromise = null;
      }
    })();

    return inFlightRefreshPromise;
  }

  async function getValidSession(forceRefresh = false) {
    const raw = await readRawLocal([AUTH_STORAGE_KEY]);
    const session = raw?.[AUTH_STORAGE_KEY];
    if (session && session.userId && session.refreshToken && !session.needsReauth) {
      if (isSessionInactiveOver7Days(session)) {
        await expireSessionKeepLocalAndCloudData(session);
        return null;
      }
      if (!forceRefresh && session.accessToken && session.expiresAtMs && Date.now() < Number(session.expiresAtMs) - 90 * 1000) {
        return session;
      }
    }

    // Ủy quyền làm mới token qua Mutex tập trung duy nhất ở background.js để tránh đụng độ Refresh Token Rotation giữa nhiều tab
    if (!isRunningInBackgroundWorker() && typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
      try {
        const bgRes = await new Promise((resolve) => {
          chrome.runtime.sendMessage(
            { type: 'CLOUD_AUTH_ENSURE_VALID_SESSION', forceRefresh: Boolean(forceRefresh) },
            (reply) => {
              if (chrome.runtime.lastError) resolve(null);
              else resolve(reply);
            }
          );
        });
        if (bgRes && Object.prototype.hasOwnProperty.call(bgRes, 'session')) {
          return bgRes.session || null;
        }
      } catch {}
    }

    return ensureValidSessionMutexLocal(forceRefresh);
  }

  function computeStreakFromDays(daysMap) {
    if (root.TeleCore?.StreakEngine?.computeStrictStreakCount) {
      return root.TeleCore.StreakEngine.computeStrictStreakCount(daysMap);
    }
    const safeDays = daysMap && typeof daysMap === 'object' ? daysMap : {};
    const now = new Date();
    const getIso = root.TeleCore?.Schema?.getTodayIsoKey || ((d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    });
    const todayIso = getIso(now);
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const activeKeys = Object.keys(safeDays)
      .filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k) && (Number(safeDays[k]) || 0) > 0)
      .sort();
    if (!activeKeys.length) return 0;
    const lastKey = activeKeys[activeKeys.length - 1];
    const [ly, lm, ld] = lastKey.split('-').map(Number);
    const lastMid = new Date(ly, lm - 1, ld).getTime();
    const diffDays = Math.round((todayMid - lastMid) / (24 * 60 * 60 * 1000));
    if (diffDays > 1) return 0;
    let streak = 0;
    const cur = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (diffDays === 1 ? 1 : 0));
    for (let i = 0; i < 3650; i++) {
      const key = getIso(cur);
      if ((Number(safeDays[key]) || 0) > 0) {
        streak += 1;
        cur.setDate(cur.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function pruneTombstones(rawMap, nowMs = Date.now()) {
    if (!rawMap || typeof rawMap !== 'object') return {};
    const maxAgeMs = 90 * 24 * 60 * 60 * 1000;
    const entries = Object.entries(rawMap)
      .map(([k, ts]) => [String(k || '').trim().toLowerCase(), Number(ts) || 0])
      .filter(([k, ts]) => k && ts > 0 && nowMs - ts <= maxAgeMs)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 500);
    return Object.fromEntries(entries);
  }

  function mergeTombstoneMaps(localMap, cloudMap) {
    const a = pruneTombstones(localMap);
    const b = pruneTombstones(cloudMap);
    const merged = { ...a };
    for (const [wordKey, ts] of Object.entries(b)) {
      merged[wordKey] = Math.max(Number(merged[wordKey]) || 0, Number(ts) || 0);
    }
    return pruneTombstones(merged);
  }

  function mergeArrayByKeyAndUpdatedAt(localArr, cloudArr, keyFn) {
    const a = Array.isArray(localArr) ? localArr : [];
    const b = Array.isArray(cloudArr) ? cloudArr : [];
    const map = new Map();
    const order = [];

    const toTs = (obj) => {
      if (!obj || typeof obj !== 'object') return 0;
      if (typeof obj.updatedAt === 'number') return obj.updatedAt;
      if (obj.updatedAt) {
        const p = Date.parse(obj.updatedAt);
        if (!Number.isNaN(p)) return p;
      }
      if (obj.savedAt) {
        const p = Date.parse(obj.savedAt);
        if (!Number.isNaN(p)) return p;
      }
      if (obj.createdAt) {
        const p = Date.parse(obj.createdAt);
        if (!Number.isNaN(p)) return p;
      }
      return 0;
    };

    for (const item of a) {
      const k = keyFn(item);
      if (!k) continue;
      map.set(k, item);
      order.push(k);
    }
    for (const item of b) {
      const k = keyFn(item);
      if (!k) continue;
      if (!map.has(k)) {
        map.set(k, item);
        order.push(k);
      } else {
        const cur = map.get(k);
        if (toTs(item) > toTs(cur)) {
          map.set(k, { ...cur, ...item });
        }
      }
    }

    const out = [];
    const seen = new Set();
    for (const k of order) {
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(map.get(k));
    }
    return out;
  }

  function pickNewerPartitionValue(key, localVal, cloudVal, localMetaMap, cloudMetaMap) {
    if (cloudVal === undefined || cloudVal === null) return localVal;
    if (localVal === undefined || localVal === null) return cloudVal;

    const lMeta = localMetaMap?.[key] || {};
    const cMeta = cloudMetaMap?.[key] || {};
    const lRev = Number(lMeta.revision) || 0;
    const cRev = Number(cMeta.revision) || 0;

    if (lRev === 0 && cRev > 0) return cloudVal;
    if (cRev === 0 && lRev > 0) return localVal;

    const lTs = Number(lMeta.updatedAt || localVal?.updatedAt || 0);
    const cTs = Number(cMeta.updatedAt || cloudVal?.updatedAt || 0);
    if (cTs > lTs) return cloudVal;
    if (lTs > cTs) return localVal;
    return cRev >= lRev ? cloudVal : localVal;
  }

  function sanitizePayloadForCloud(rawStore, metaMap = {}) {
    const payload = {};
    for (const k of CLOUD_SYNC_KEYS) {
      if (rawStore[k] === undefined) continue;
      if (k === 'deskCustomization' && rawStore[k] && typeof rawStore[k] === 'object') {
        const cleanDesk = { ...rawStore[k] };
        delete cleanDesk.unsplashApiKey;
        payload[k] = cleanDesk;
      } else if (k === 'smartTimerState' && rawStore[k] && typeof rawStore[k] === 'object') {
        // Không đẩy trạng thái đang đếm tạm thời sang máy khác làm nhảy chuông nhầm
        payload[k] = {
          ...rawStore[k],
          running: false,
          endTimeMs: 0,
          lastTransitionEvent: null
        };
      } else if (k === 'manualLookupHistory' && Array.isArray(rawStore[k])) {
        payload[k] = rawStore[k].slice(0, 60);
      } else if (k === TOMBSTONE_STORAGE_KEY) {
        payload[k] = pruneTombstones(rawStore[k]);
      } else {
        payload[k] = rawStore[k];
      }
    }

    const compactMeta = {};
    for (const k of CLOUD_SYNC_KEYS) {
      if (metaMap?.[k]) {
        compactMeta[k] = {
          updatedAt: Number(metaMap[k].updatedAt) || 0,
          revision: Number(metaMap[k].revision) || 0
        };
      }
    }
    payload.__partitionMeta = compactMeta;
    return payload;
  }

  /**
   * Đồng bộ 2 chiều trong CÙNG MỘT TÀI KHOẢN đang đăng nhập (Intra-account 2-way merge).
   */
  function smartMergeStudyPayloads(localStore = {}, localMeta = {}, cloudPayload = {}) {
    if (!cloudPayload || typeof cloudPayload !== 'object' || Object.keys(cloudPayload).length === 0) {
      return {
        mergedStore: sanitizePayloadForCloud(localStore, localMeta),
        mergedMeta: { ...localMeta },
        addedFromCloud: 0,
        updatedFromCloud: 0,
        localHadChangesForCloud: true
      };
    }

    const cloudMeta = cloudPayload.__partitionMeta && typeof cloudPayload.__partitionMeta === 'object'
      ? cloudPayload.__partitionMeta
      : {};

    const mergedTombstones = mergeTombstoneMaps(
      localStore[TOMBSTONE_STORAGE_KEY],
      cloudPayload[TOMBSTONE_STORAGE_KEY]
    );

    const localVocab = Array.isArray(localStore.vocabList) ? localStore.vocabList : [];
    const cloudVocab = Array.isArray(cloudPayload.vocabList) ? cloudPayload.vocabList : [];
    const localVocabTs = Number(localMeta?.vocabList?.updatedAt || 0);
    const cloudVocabTs = Number(cloudMeta?.vocabList?.updatedAt || 0);

    let mergedVocab = [];
    let addedFromCloud = 0;
    let updatedFromCloud = 0;
    let mergedClearedFlag = false;

    // Nếu người dùng vừa bấm "Xoá toàn bộ từ vựng" trên máy này hoặc trên đám mây (có timestamp mới hơn) -> tôn trọng trạng thái trống 100%!
    if (localStore.vocabClearedIntentionally === true && localVocab.length === 0 && localVocabTs >= cloudVocabTs) {
      mergedVocab = [];
      mergedClearedFlag = true;
    } else if (cloudPayload.vocabClearedIntentionally === true && cloudVocab.length === 0 && cloudVocabTs >= localVocabTs) {
      mergedVocab = [];
      mergedClearedFlag = true;
    } else {
      const mergeVocabFn = root.TeleCore?.StorageManager?.mergeVocabListsByUpdatedAt;
      if (typeof mergeVocabFn === 'function') {
        const res = mergeVocabFn(localVocab, cloudVocab);
        mergedVocab = res.merged;
        addedFromCloud = res.addedCount;
        updatedFromCloud = res.updatedCount;
      } else {
        const normL = root.TeleCore?.Schema?.normalizeStudyLang || ((x) => String(x || 'en').toLowerCase());
        mergedVocab = mergeArrayByKeyAndUpdatedAt(
          localVocab,
          cloudVocab,
          (v) => {
            const w = String(v?.word || '').trim().toLowerCase();
            return w ? `${normL(v?.lang || 'en')}::${w}` : '';
          }
        );
      }
      const normL = root.TeleCore?.Schema?.normalizeStudyLang || ((x) => String(x || 'en').toLowerCase());
      mergedVocab = mergedVocab.filter((card) => {
        const wKey = String(card?.word || '').trim().toLowerCase();
        if (!wKey) return false;
        const lg = normL(card?.lang || 'en');
        const nsKey = `${lg}::${wKey}`;
        const deletedAt = Math.max(
          Number(mergedTombstones[nsKey]) || 0,
          lg === 'en' ? (Number(mergedTombstones[wKey]) || 0) : 0
        );
        const cardUpdatedAt = Number(card?.updatedAt) || 0;
        return deletedAt === 0 || cardUpdatedAt > deletedAt;
      });
      mergedClearedFlag = mergedVocab.length === 0
        ? Boolean(pickNewerPartitionValue('vocabClearedIntentionally', localStore.vocabClearedIntentionally, cloudPayload.vocabClearedIntentionally, localMeta, cloudMeta))
        : false;
    }

    const normItemLang = root.TeleCore?.Schema?.normalizeStudyLang || ((x) => String(x || 'en').toLowerCase());
    const tagLangArr = root.TeleCore?.Schema?.normalizeLangTaggedArray || ((a) => Array.isArray(a) ? a : []);
    const mergedDecks = mergedClearedFlag && mergedVocab.length === 0
      ? []
      : tagLangArr(mergeArrayByKeyAndUpdatedAt(
          localStore.vocabDecks,
          cloudPayload.vocabDecks,
          (d) => {
            const k = String(d?.id || d?.name || '').trim().toLowerCase();
            return k ? `${normItemLang(d?.lang || 'en')}::${k}` : '';
          }
        ), 'en');

    const mergedVideos = tagLangArr(mergeArrayByKeyAndUpdatedAt(
      localStore.savedVideos,
      cloudPayload.savedVideos,
      (v) => {
        const k = String(v?.videoId || v?.id || v?.url || '').trim();
        return k ? `${normItemLang(v?.lang || 'en')}::${k}` : '';
      }
    ), 'en');

    const mergedStructures = tagLangArr(mergeArrayByKeyAndUpdatedAt(
      localStore.savedStructures,
      cloudPayload.savedStructures,
      (s) => {
        const k = String(s?.id || s?.word || s?.phrase || '').trim().toLowerCase();
        return k ? `${normItemLang(s?.lang || 'en')}::${k}` : '';
      }
    ), 'en');

    const mergedHistory = mergeArrayByKeyAndUpdatedAt(
      localStore.manualLookupHistory,
      cloudPayload.manualLookupHistory,
      (h) => String(h?.word || '').trim().toLowerCase()
    ).slice(0, 60);

    const mergedDays = {};
    const lDays = localStore.studyActivityDays && typeof localStore.studyActivityDays === 'object' ? localStore.studyActivityDays : {};
    const cDays = cloudPayload.studyActivityDays && typeof cloudPayload.studyActivityDays === 'object' ? cloudPayload.studyActivityDays : {};
    for (const k of new Set([...Object.keys(lDays), ...Object.keys(cDays)])) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) continue;
      const val = Math.max(0, Math.floor(Math.max(Number(lDays[k]) || 0, Number(cDays[k]) || 0)));
      if (val > 0) mergedDays[k] = val;
    }

    const ensureProfile = root.TeleCore?.Schema?.ensureValidProfile || ((x) => x || {});
    const lProf = ensureProfile(localStore.userLearningProfile);
    const cProf = cloudPayload.userLearningProfile ? ensureProfile(cloudPayload.userLearningProfile) : null;
    let mergedProfile = lProf;
    if (cProf) {
      const cloudNewer = Number(cProf.updatedAt || 0) >= Number(lProf.updatedAt || 0);
      const baseProf = cloudNewer ? { ...lProf, ...cProf } : { ...cProf, ...lProf };
      const bestTotalXp = Math.max(Number(lProf.totalXpEarned) || 0, Number(cProf.totalXpEarned) || 0);
      let finalLevel = Number(baseProf.level) || 1;
      let finalXp = Number(baseProf.xp) || 0;
      let rem = bestTotalXp;
      let calcLvl = 1;
      while (rem >= calcLvl * 100 && calcLvl < 200) {
        rem -= calcLvl * 100;
        calcLvl += 1;
      }
      if (calcLvl > finalLevel || (calcLvl === finalLevel && rem > finalXp)) {
        finalLevel = calcLvl;
        finalXp = rem;
      }

      const lRadar = lProf.skillRadar || {};
      const cRadar = cProf.skillRadar || {};
      const mergedLangProfiles = {};
      const langIds = root.TeleCore?.Schema?.SUPPORTED_STUDY_LANGS || ['en', 'zh', 'ko', 'de', 'ja'];
      for (const lid of langIds) {
        const ls = lProf.languageProfiles?.[lid] || {};
        const cs = cProf.languageProfiles?.[lid] || {};
        const csNewer = Number(cs.updatedAt || 0) >= Number(ls.updatedAt || 0);
        const lr = ls.skillRadar || {};
        const cr = cs.skillRadar || {};
        mergedLangProfiles[lid] = {
          ...(csNewer ? { ...ls, ...cs } : { ...cs, ...ls }),
          lang: lid,
          masteredGrammarIds: Array.from(new Set([...(ls.masteredGrammarIds || []), ...(cs.masteredGrammarIds || [])])),
          masteredIpaSymbols: Array.from(new Set([...(ls.masteredIpaSymbols || []), ...(cs.masteredIpaSymbols || [])])),
          completedCourseLessons: Array.from(new Set([...(ls.completedCourseLessons || []), ...(cs.completedCourseLessons || [])])),
          weakWords: { ...(cs.weakWords || {}), ...(ls.weakWords || {}) },
          grammarWeaknesses: { ...(cs.grammarWeaknesses || {}), ...(ls.grammarWeaknesses || {}) },
          skillRadar: {
            listening: Math.max(Number(lr.listening) || 40, Number(cr.listening) || 40),
            vocab: Math.max(Number(lr.vocab) || 40, Number(cr.vocab) || 40),
            grammar: Math.max(Number(lr.grammar) || 40, Number(cr.grammar) || 40),
            reflex: Math.max(Number(lr.reflex) || 38, Number(cr.reflex) || 38),
            writing: Math.max(Number(lr.writing) || 40, Number(cr.writing) || 40)
          },
          updatedAt: Math.max(Number(ls.updatedAt) || 0, Number(cs.updatedAt) || 0)
        };
      }
      mergedProfile = ensureProfile({
        ...baseProf,
        level: finalLevel,
        xp: finalXp,
        totalXpEarned: bestTotalXp,
        xpToNextLevel: Math.max(100, finalLevel * 100),
        bestTypingWpm: Math.max(Number(lProf.bestTypingWpm) || 0, Number(cProf.bestTypingWpm) || 0),
        displayName: (Number(cProf.updatedAt || 0) > Number(lProf.updatedAt || 0) ? (cProf.displayName || lProf.displayName) : (lProf.displayName || cProf.displayName)) || '',
        bestStreak: Math.max(Number(lProf.bestStreak) || 0, Number(cProf.bestStreak) || 0),
        totalSessionsCompleted: Math.max(Number(lProf.totalSessionsCompleted) || 0, Number(cProf.totalSessionsCompleted) || 0),
        totalStudyMinutes: Math.max(Number(lProf.totalStudyMinutes) || 0, Number(cProf.totalStudyMinutes) || 0),
        totalStudySeconds: Math.max(Number(lProf.totalStudySeconds) || 0, Number(cProf.totalStudySeconds) || 0),
        masteredGrammarIds: Array.from(new Set([...(lProf.masteredGrammarIds || []), ...(cProf.masteredGrammarIds || [])])),
        masteredIpaSymbols: Array.from(new Set([...(lProf.masteredIpaSymbols || []), ...(cProf.masteredIpaSymbols || [])])),
        completedCourseLessons: Array.from(new Set([...(lProf.completedCourseLessons || []), ...(cProf.completedCourseLessons || [])])),
        weakWords: { ...(cProf.weakWords || {}), ...(lProf.weakWords || {}) },
        grammarWeaknesses: { ...(cProf.grammarWeaknesses || {}), ...(lProf.grammarWeaknesses || {}) },
        skillRadar: {
          listening: Math.max(Number(lRadar.listening) || 40, Number(cRadar.listening) || 40),
          vocab: Math.max(Number(lRadar.vocab) || 40, Number(cRadar.vocab) || 40),
          grammar: Math.max(Number(lRadar.grammar) || 40, Number(cRadar.grammar) || 40),
          reflex: Math.max(Number(lRadar.reflex) || 38, Number(cRadar.reflex) || 38),
          writing: Math.max(Number(lRadar.writing) || 40, Number(cRadar.writing) || 40)
        },
        languageProfiles: mergedLangProfiles,
        updatedAt: Math.max(Number(lProf.updatedAt) || 0, Number(cProf.updatedAt) || 0, Date.now())
      });
    }

    let mergedSession = localStore.dailyStudySession;
    if (cloudPayload.dailyStudySession && typeof cloudPayload.dailyStudySession === 'object') {
      const lSess = localStore.dailyStudySession;
      const cSess = cloudPayload.dailyStudySession;
      if (!lSess || cSess.dateKey > (lSess.dateKey || '')) {
        mergedSession = cSess;
      } else if (lSess.dateKey === cSess.dateKey) {
        const mergedSteps = {};
        for (let i = 1; i <= 6; i++) {
          const ls = lSess.steps?.[i] || {};
          const cs = cSess.steps?.[i] || {};
          mergedSteps[i] = {
            ...ls,
            ...cs,
            done: Boolean(ls.done || cs.done),
            dictationCompleted: Math.max(Number(ls.dictationCompleted) || 0, Number(cs.dictationCompleted) || 0),
            curatedCount: Math.max(Number(ls.curatedCount) || 0, Number(cs.curatedCount) || 0),
            completedWords: Math.max(Number(ls.completedWords) || 0, Number(cs.completedWords) || 0),
            quizScore: Math.max(Number(ls.quizScore) || 0, Number(cs.quizScore) || 0)
          };
        }
        mergedSession = {
          ...lSess,
          ...(Number(cSess.updatedAt || 0) > Number(lSess.updatedAt || 0) ? cSess : {}),
          elapsedSeconds: Math.max(Number(lSess.elapsedSeconds) || 0, Number(cSess.elapsedSeconds) || 0),
          currentStep: Math.max(Number(lSess.currentStep) || 1, Number(cSess.currentStep) || 1),
          unlockedStep: Math.max(Number(lSess.unlockedStep) || 1, Number(cSess.unlockedStep) || 1),
          status: (lSess.status === 'completed' || cSess.status === 'completed') ? 'completed' : (lSess.status || cSess.status || 'idle'),
          steps: mergedSteps,
          updatedAt: Math.max(Number(lSess.updatedAt) || 0, Number(cSess.updatedAt) || 0)
        };
      }
    }

    const pickedDesk = pickNewerPartitionValue(
      'deskCustomization',
      localStore.deskCustomization,
      cloudPayload.deskCustomization,
      localMeta,
      cloudMeta
    );
    const mergedDesk = pickedDesk && typeof pickedDesk === 'object'
      ? {
          ...pickedDesk,
          unsplashApiKey: localStore.deskCustomization?.unsplashApiKey || ''
        }
      : localStore.deskCustomization;

    const localTimer = localStore.smartTimerState;
    const pickedTimer = localTimer?.running
      ? localTimer
      : pickNewerPartitionValue('smartTimerState', localTimer, cloudPayload.smartTimerState, localMeta, cloudMeta);

    const mergedStore = {
      vocabList: mergedVocab,
      vocabClearedIntentionally: mergedClearedFlag,
      vocabDecks: mergedDecks,
      savedVideos: mergedVideos,
      savedStructures: mergedStructures,
      studyActivityDays: mergedDays,
      userLearningProfile: mergedProfile,
      dailyStudySession: mergedSession,
      studyTimeStats: (() => {
        const ensureFn = root.TeleCore?.Schema?.ensureValidStudyTimeStats;
        const lS = ensureFn ? ensureFn(localStore.studyTimeStats, mergedProfile?.totalStudyMinutes) : (localStore.studyTimeStats || { dailyStudySeconds: {}, totalStudySeconds: 0 });
        const cS = ensureFn ? ensureFn(cloudPayload.studyTimeStats, cloudPayload.userLearningProfile?.totalStudyMinutes) : (cloudPayload.studyTimeStats || { dailyStudySeconds: {}, totalStudySeconds: 0 });
        const mergedDaily = {};
        let sumSec = 0;
        for (const dk of new Set([...Object.keys(lS.dailyStudySeconds || {}), ...Object.keys(cS.dailyStudySeconds || {})])) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(dk)) continue;
          const best = Math.max(Number(lS.dailyStudySeconds?.[dk]) || 0, Number(cS.dailyStudySeconds?.[dk]) || 0);
          if (best > 0) {
            mergedDaily[dk] = best;
            sumSec += best;
          }
        }
        const totalStudySeconds = Math.max(sumSec, Number(lS.totalStudySeconds) || 0, Number(cS.totalStudySeconds) || 0, Number(mergedProfile?.totalStudySeconds) || 0);
        if (mergedProfile && typeof mergedProfile === 'object') {
          mergedProfile.totalStudySeconds = totalStudySeconds;
          mergedProfile.totalStudyMinutes = Math.max(Number(mergedProfile.totalStudyMinutes) || 0, Math.floor(totalStudySeconds / 60));
          mergedProfile.currentStreak = computeStreakFromDays(mergedDays);
        }
        return {
          schemaVersion: root.TeleCore?.Schema?.SCHEMA_VERSION_V54 || 10,
          dailyStudySeconds: mergedDaily,
          totalStudySeconds,
          updatedAt: Math.max(Number(lS.updatedAt) || 0, Number(cS.updatedAt) || 0, Date.now())
        };
      })(),
      deskCustomization: mergedDesk,
      subtitleStyleConfig: pickNewerPartitionValue('subtitleStyleConfig', localStore.subtitleStyleConfig, cloudPayload.subtitleStyleConfig, localMeta, cloudMeta),
      smartTimerState: pickedTimer,
      manualLookupHistory: mergedHistory,
      teleWritingStudioV4: pickNewerPartitionValue('teleWritingStudioV4', localStore.teleWritingStudioV4, cloudPayload.teleWritingStudioV4, localMeta, cloudMeta),
      teleIpaProgressV52: pickNewerPartitionValue('teleIpaProgressV52', localStore.teleIpaProgressV52, cloudPayload.teleIpaProgressV52, localMeta, cloudMeta),
      teleVoiceStudioPrefsV1: pickNewerPartitionValue('teleVoiceStudioPrefsV1', localStore.teleVoiceStudioPrefsV1, cloudPayload.teleVoiceStudioPrefsV1, localMeta, cloudMeta),
      teleGrammarExamsV1: (() => {
        const lG = localStore.teleGrammarExamsV1 && typeof localStore.teleGrammarExamsV1 === 'object' ? localStore.teleGrammarExamsV1 : {};
        const cG = cloudPayload.teleGrammarExamsV1 && typeof cloudPayload.teleGrammarExamsV1 === 'object' ? cloudPayload.teleGrammarExamsV1 : {};
        const lAtt = lG.attempts || {};
        const cAtt = cG.attempts || {};
        const mergedAttempts = {};
        for (const ek of new Set([...Object.keys(lAtt), ...Object.keys(cAtt)])) {
          const a = lAtt[ek];
          const b = cAtt[ek];
          if (!a) { mergedAttempts[ek] = b; continue; }
          if (!b) { mergedAttempts[ek] = a; continue; }
          const bestPct = Math.max(Number(a.bestPct) || 0, Number(b.bestPct) || 0);
          const pickA = (Number(a.bestScore) || 0) >= (Number(b.bestScore) || 0);
          mergedAttempts[ek] = {
            ...(pickA ? b : a),
            ...(pickA ? a : b),
            bestScore: Math.max(Number(a.bestScore) || 0, Number(b.bestScore) || 0),
            bestPct,
            completedCount: Math.max(Number(a.completedCount) || 0, Number(b.completedCount) || 0),
            updatedAt: Math.max(Number(a.updatedAt) || 0, Number(b.updatedAt) || 0)
          };
        }
        const lDr = lG.drafts || {};
        const cDr = cG.drafts || {};
        const mergedDrafts = {};
        for (const dk of new Set([...Object.keys(lDr), ...Object.keys(cDr)])) {
          const a = lDr[dk];
          const b = cDr[dk];
          if (!a) mergedDrafts[dk] = b;
          else if (!b) mergedDrafts[dk] = a;
          else mergedDrafts[dk] = (Number(b.updatedAt) || 0) > (Number(a.updatedAt) || 0) ? b : a;
        }
        const lGen = lG.generatedExams || {};
        const cGen = cG.generatedExams || {};
        const mergedGen = {};
        for (const tk of new Set([...Object.keys(lGen), ...Object.keys(cGen)])) {
          mergedGen[tk] = mergeArrayByKeyAndUpdatedAt(lGen[tk], cGen[tk], (x) => String(x?.id || ''));
        }
        return {
          schemaVersion: 9,
          attempts: mergedAttempts,
          drafts: mergedDrafts,
          generatedExams: mergedGen,
          updatedAt: Math.max(Number(lG.updatedAt) || 0, Number(cG.updatedAt) || 0, Date.now())
        };
      })(),

      teleGrammarMasteryV1: (() => {
        const ensureMastery = root.TeleCore?.Schema?.ensureValidGrammarMasteryStore || ((x) => x || { languages: {} });
        const lM = ensureMastery(localStore.teleGrammarMasteryV1);
        const cM = ensureMastery(cloudPayload.teleGrammarMasteryV1);
        const langIds = root.TeleCore?.Schema?.SUPPORTED_STUDY_LANGS || ['en', 'zh', 'ko', 'de', 'ja'];
        const mergedLangs = {};
        for (const lid of langIds) {
          const a = lM.languages?.[lid] || {};
          const b = cM.languages?.[lid] || {};
          const mergedCertTiers = { ...(b.certifiedTiers || {}), ...(a.certifiedTiers || {}) };
          for (const tk of new Set([...Object.keys(a.certifiedTiers || {}), ...Object.keys(b.certifiedTiers || {})])) {
            const ta = a.certifiedTiers?.[tk];
            const tb = b.certifiedTiers?.[tk];
            if (ta && tb) {
              mergedCertTiers[tk] = (Number(tb.bestScore10) || 0) > (Number(ta.bestScore10) || 0) ? tb : ta;
            }
          }
          const mergedPassedTopics = { ...(b.passedTopics || {}), ...(a.passedTopics || {}) };
          for (const pk of new Set([...Object.keys(a.passedTopics || {}), ...Object.keys(b.passedTopics || {})])) {
            const pa = a.passedTopics?.[pk];
            const pb = b.passedTopics?.[pk];
            if (pa && pb) {
              mergedPassedTopics[pk] = {
                ...(Number(pb.updatedAt || 0) > Number(pa.updatedAt || 0) ? { ...pa, ...pb } : { ...pb, ...pa }),
                passed: Boolean(pa.passed || pb.passed),
                bestScore10: Math.max(Number(pa.bestScore10) || 0, Number(pb.bestScore10) || 0),
                bestCorrect: Math.max(Number(pa.bestCorrect) || 0, Number(pb.bestCorrect) || 0),
                attempts: Math.max(Number(pa.attempts) || 0, Number(pb.attempts) || 0),
                disciplinedBonus: Boolean(pa.disciplinedBonus || pb.disciplinedBonus)
              };
            }
          }
          const pickNewerSlot = (Number(b.updatedAt) || 0) > (Number(a.updatedAt) || 0);
          mergedLangs[lid] = {
            ...(pickNewerSlot ? { ...a, ...b } : { ...b, ...a }),
            lang: lid,
            placementCompleted: Boolean(a.placementCompleted || b.placementCompleted),
            placementSkipped: Boolean(a.placementSkipped || b.placementSkipped),
            placementScore: Math.max(Number(a.placementScore) || 0, Number(b.placementScore) || 0),
            placementTierIndex: Math.max(Number(a.placementTierIndex) || 0, Number(b.placementTierIndex) || 0),
            unlockedTierIndex: Math.max(Number(a.unlockedTierIndex) || 0, Number(b.unlockedTierIndex) || 0),
            certifiedTiers: mergedCertTiers,
            unlockedTopicIds: Array.from(new Set([...(a.unlockedTopicIds || []), ...(b.unlockedTopicIds || [])])),
            passedTopics: mergedPassedTopics,
            topicDeadlines: { ...(b.topicDeadlines || {}), ...(a.topicDeadlines || {}) },
            tierDeadlines: { ...(b.tierDeadlines || {}), ...(a.tierDeadlines || {}) },
            disciplineBadges: Array.from(new Set([...(a.disciplineBadges || []), ...(b.disciplineBadges || [])])),
            overdueResets: { ...(b.overdueResets || {}), ...(a.overdueResets || {}) },
            lastPeriodicRecallAt: Math.max(Number(a.lastPeriodicRecallAt) || 0, Number(b.lastPeriodicRecallAt) || 0),
            nextPeriodicRecallAt: Math.max(Number(a.nextPeriodicRecallAt) || 0, Number(b.nextPeriodicRecallAt) || 0),
            periodicRecallHistory: mergeArrayByKeyAndUpdatedAt(a.periodicRecallHistory, b.periodicRecallHistory, (x) => String(x?.id || x?.completedAt || '')).slice(-30),
            certificates: mergeArrayByKeyAndUpdatedAt(a.certificates, b.certificates, (x) => String(x?.id || x?.tierId || '')).slice(-25),
            updatedAt: Math.max(Number(a.updatedAt) || 0, Number(b.updatedAt) || 0, Date.now())
          };
        }
        return {
          schemaVersion: 10,
          languages: mergedLangs,
          updatedAt: Math.max(Number(lM.updatedAt) || 0, Number(cM.updatedAt) || 0, Date.now())
        };
      })(),
      knownSubtitleTerms: (() => {
        const ensureKnown = root.TeleCore?.Schema?.ensureValidKnownSubtitleTerms || ((x) => x || {});
        const lK = ensureKnown(localStore.knownSubtitleTerms);
        const cK = ensureKnown(cloudPayload.knownSubtitleTerms);
        const langIds = root.TeleCore?.Schema?.SUPPORTED_STUDY_LANGS || ['en', 'zh', 'ko', 'de', 'ja'];
        const out = { updatedAt: Date.now() };
        for (const lid of langIds) {
          const mergedBucket = { ...(cK[lid] || {}) };
          for (const [term, ts] of Object.entries(lK[lid] || {})) {
            mergedBucket[term] = Math.max(Number(mergedBucket[term]) || 0, Number(ts) || 0);
          }
          out[lid] = mergedBucket;
        }
        return out;
      })(),
      teleAtlasQuizCooldownsV1: (() => {
        const lC = localStore.teleAtlasQuizCooldownsV1 && typeof localStore.teleAtlasQuizCooldownsV1 === 'object' ? localStore.teleAtlasQuizCooldownsV1 : {};
        const cC = cloudPayload.teleAtlasQuizCooldownsV1 && typeof cloudPayload.teleAtlasQuizCooldownsV1 === 'object' ? cloudPayload.teleAtlasQuizCooldownsV1 : {};
        const mergedCd = {};
        for (const sk of new Set([...Object.keys(lC), ...Object.keys(cC)])) {
          const a = lC[sk] || {};
          const b = cC[sk] || {};
          mergedCd[sk] = {
            nextAvailableAt: Math.max(Number(a.nextAvailableAt) || 0, Number(b.nextAvailableAt) || 0),
            cycleCount: Math.max(Number(a.cycleCount) || 0, Number(b.cycleCount) || 0),
            lastCompletedAt: Math.max(Number(a.lastCompletedAt) || 0, Number(b.lastCompletedAt) || 0),
            updatedAt: Math.max(Number(a.updatedAt) || 0, Number(b.updatedAt) || 0)
          };
        }
        return mergedCd;
      })(),
      customShortcuts: pickNewerPartitionValue('customShortcuts', localStore.customShortcuts, cloudPayload.customShortcuts, localMeta, cloudMeta),
      siteAllowlist: pickNewerPartitionValue('siteAllowlist', localStore.siteAllowlist, cloudPayload.siteAllowlist, localMeta, cloudMeta),
      siteBlocklist: pickNewerPartitionValue('siteBlocklist', localStore.siteBlocklist, cloudPayload.siteBlocklist, localMeta, cloudMeta),
      theme: pickNewerPartitionValue('theme', localStore.theme, cloudPayload.theme, localMeta, cloudMeta),
      targetLang: pickNewerPartitionValue('targetLang', localStore.targetLang, cloudPayload.targetLang, localMeta, cloudMeta),
      [TOMBSTONE_STORAGE_KEY]: mergedTombstones
    };

    for (const k of Object.keys(mergedStore)) {
      if (mergedStore[k] === undefined) delete mergedStore[k];
    }

    const mergedMeta = { ...localMeta };
    for (const [k, cEntry] of Object.entries(cloudMeta)) {
      const lEntry = mergedMeta[k] || {};
      if ((Number(cEntry?.updatedAt) || 0) > (Number(lEntry?.updatedAt) || 0)) {
        mergedMeta[k] = {
          ...lEntry,
          updatedAt: Number(cEntry.updatedAt) || Date.now(),
          revision: Math.max(Number(lEntry.revision) || 0, Number(cEntry.revision) || 1)
        };
      }
    }

    const localHadChangesForCloud =
      mergedVocab.length !== cloudVocab.length ||
      Boolean(mergedClearedFlag) !== Boolean(cloudPayload.vocabClearedIntentionally) ||
      Object.keys(mergedDays).length !== Object.keys(cDays).length ||
      Number(mergedProfile?.totalXpEarned || 0) > Number(cProf?.totalXpEarned || 0);

    return {
      mergedStore,
      mergedMeta,
      addedFromCloud,
      updatedFromCloud,
      localHadChangesForCloud
    };
  }

  async function authenticatedRestFetch(path, options = {}) {
    let session = await getValidSession(false);
    if (!session?.accessToken) {
      return { ok: false, status: 401, error: 'Chưa đăng nhập tài khoản đám mây.', session: null };
    }

    let res = await supabaseJsonFetch(path, {
      ...options,
      accessToken: session.accessToken
    });

    if (!res.ok && res.status === 401) {
      session = await getValidSession(true);
      if (session?.accessToken) {
        res = await supabaseJsonFetch(path, {
          ...options,
          accessToken: session.accessToken
        });
      }
    }

    return { ...res, session };
  }

  async function pushToCloudNow({ reason = 'manual' } = {}) {
    const cfg = getCfg();
    if (!cfg.isCloudConfigured()) {
      return { ok: false, skipped: true, error: 'Chưa cấu hình máy chủ đám mây.' };
    }

    const session = await getValidSession(false);
    if (!session?.userId) {
      return { ok: false, skipped: true, error: 'Chưa đăng nhập tài khoản đám mây.' };
    }

    await setSyncStatusBadge({ state: 'syncing', message: 'Đang lưu lên đám mây...' });

    const localAll = await readRawLocal([...CLOUD_SYNC_KEYS, META_STORAGE_KEY]);
    const metaMap = localAll?.[META_STORAGE_KEY] || {};
    const payload = sanitizePayloadForCloud(localAll, metaMap);

    const vocabCount = Array.isArray(payload.vocabList) ? payload.vocabList.length : 0;
    const xpTotal = Number(payload.userLearningProfile?.totalXpEarned || 0);
    const streakDays = computeStreakFromDays(payload.studyActivityDays || {});
    const nowMs = Date.now();

    const table = cfg.STUDY_DATA_TABLE || 'user_study_data';
    const rowBody = {
      user_id: session.userId,
      username: session.username || session.email,
      study_payload: payload,
      vocab_count: vocabCount,
      xp_total: xpTotal,
      streak_days: streakDays,
      client_updated_at: nowMs
    };

    const upsertRes = await authenticatedRestFetch(`/rest/v1/${table}?on_conflict=user_id`, {
      method: 'POST',
      headers: {
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: rowBody
    });

    if (!upsertRes.ok) {
      await setSyncStatusBadge({
        state: 'error',
        message: upsertRes.error || 'Chưa thể đồng bộ lên đám mây.'
      });
      return { ok: false, error: upsertRes.error };
    }

    if (isSigningOut || (await isExplicitlyLoggedOutInStorage())) {
      return { ok: false, skipped: true, error: 'Phiên đã đăng xuất.' };
    }
    const liveCheck = (await readRawLocal([AUTH_STORAGE_KEY]))?.[AUTH_STORAGE_KEY];
    if (!liveCheck || liveCheck.userId !== session.userId) {
      return { ok: false, skipped: true, error: 'Phiên đăng nhập đã thay đổi.' };
    }
    const updatedAuth = { ...(upsertRes.session || session), lastSyncAtMs: nowMs, lastActiveAtMs: nowMs, needsReauth: false };
    applyingRemoteDepth += 1;
    try {
      await writeRawLocal({ [AUTH_STORAGE_KEY]: updatedAuth, [LAST_CACHED_USER_KEY]: updatedAuth.userId });
      await writeSessionMirror(updatedAuth);
      await setSyncStatusBadge({
        state: 'synced',
        lastSyncAtMs: nowMs,
        vocabCount,
        xpTotal,
        streakDays,
        reason,
        message: `Đã đồng bộ tự động (${vocabCount} từ • Streak ${streakDays} ngày)`
      });
    } finally {
      applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
    }

    return {
      ok: true,
      syncedAtMs: nowMs,
      vocabCount,
      xpTotal,
      streakDays
    };
  }

  /**
   * Cô lập dữ liệu tuyệt đối khi Đăng nhập mới / Chuyển tài khoản:
   * Xóa sạch 100% dữ liệu cục bộ cũ, chỉ nạp đúng dòng `user_id` của tài khoản vừa xác thực từ Supabase,
   * hoặc khởi tạo không gian mới tinh nếu tài khoản vừa đăng ký mới!
   */
  const MASCOT_LOGIN_WORLD_MAP = {
    puff: 'pastel-sky',
    lumi: 'sunny-amber',
    blaze: 'warm-sunset',
    pomo: 'coral-terracotta',
    tako: 'sakura-cloud',
    boo: 'lavender-dream'
  };

  function applyInheritedLoginMascotToDesk(deskObj, preferredMascot = '', userPickedMascot = false) {
    if (!deskObj || typeof deskObj !== 'object') return deskObj;
    const cleanMascot = String(preferredMascot || '').trim().toLowerCase();
    if (!VALID_LOGIN_MASCOTS.has(cleanMascot)) return deskObj;
    const next = { ...deskObj };
    if (next.themeFollowsMascot !== false) {
      next.mascotOverride = cleanMascot;
      next.themeFollowsMascot = true;
      next.worldTheme = MASCOT_LOGIN_WORLD_MAP[cleanMascot] || next.worldTheme || 'pastel-sky';
      next.customWallpaperSource = 'none';
      next.bgPresetId = '';
      next.customAccentHex = '';
      next.updatedAt = Date.now();
    } else if (userPickedMascot) {
      // Người dùng đã khóa chủ đề thủ công: chỉ kế thừa nhân vật linh thú, giữ nguyên chủ đề thủ công!
      next.mascotOverride = cleanMascot;
      next.updatedAt = Date.now();
    }
    return next;
  }

  async function hydrateAccountFromCloudStrict(session, { isNewSignup = false, preserveIfSameOwner = true, preferredMascot = '', userPickedMascot = false } = {}) {
    const Schema = root.TeleCore?.Schema;
    const cfg = getCfg();

    const preRaw = await readRawLocal([LAST_CACHED_USER_KEY, AUTH_STORAGE_KEY, REMEMBER_LOGIN_STORAGE_KEY, LOGIN_MASCOT_PREF_KEY, 'deskCustomization', 'vocabList']);
    const prevCachedUid = String(preRaw?.[LAST_CACHED_USER_KEY] || preRaw?.[AUTH_STORAGE_KEY]?.userId || '');
    const savedRememberBeforeWipe = preRaw?.[REMEMBER_LOGIN_STORAGE_KEY] || null;
    let chosenLoginMascot = String(preferredMascot || preRaw?.[LOGIN_MASCOT_PREF_KEY] || '').trim().toLowerCase();
    if (!VALID_LOGIN_MASCOTS.has(chosenLoginMascot)) {
      try {
        if (typeof localStorage !== 'undefined') {
          const lsM = String(localStorage.getItem(LOGIN_MASCOT_PREF_KEY) || '').trim().toLowerCase();
          if (VALID_LOGIN_MASCOTS.has(lsM)) chosenLoginMascot = lsM;
        }
      } catch {}
    }
    const isSameOwnerReauth = Boolean(!isNewSignup && preserveIfSameOwner && prevCachedUid && prevCachedUid === String(session.userId));

    isSigningOut = false;
    authGeneration += 1;
    setWindowExplicitLogoutFlagSync(false);
    await removeRawLocal([EXPLICIT_LOGOUT_PROP_KEY, EXPLICIT_LOGOUT_STORAGE_KEY]);

    if (isSameOwnerReauth) {
      // Cùng chủ tài khoản đăng nhập lại sau khi hết hạn token / 7 ngày: GIỮ NGUYÊN dữ liệu trên máy & đồng bộ gộp 2 chiều tức thì!
      const activeSess = { ...session, lastActiveAtMs: Date.now(), needsReauth: false };
      const reauthPatch = {
        [AUTH_STORAGE_KEY]: activeSess,
        [LAST_CACHED_USER_KEY]: activeSess.userId,
        [EXPLICIT_LOGOUT_PROP_KEY]: false,
        [EXPLICIT_LOGOUT_STORAGE_KEY]: false
      };
      if (VALID_LOGIN_MASCOTS.has(chosenLoginMascot) && preRaw?.deskCustomization) {
        const baseDesk = Schema?.ensureValidDesk ? Schema.ensureValidDesk(preRaw.deskCustomization) : preRaw.deskCustomization;
        reauthPatch.deskCustomization = applyInheritedLoginMascotToDesk(baseDesk, chosenLoginMascot, userPickedMascot);
      }
      applyingRemoteDepth += 1;
      lastRemoteApplyMs = Date.now();
      try {
        await writeRawLocal(reauthPatch);
        await writeSessionMirror(activeSess);
      } finally {
        applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
        lastRemoteApplyMs = Date.now();
      }
      if (!cfg.isCloudConfigured()) {
        const localCount = Array.isArray(preRaw?.vocabList) ? preRaw.vocabList.length : 0;
        return { ok: true, vocabCount: localCount, addedFromCloud: 0, restoredExisting: true };
      }
      const syncRes = await syncTwoWayNow({ reason: 'same_owner_reauth' });
      return {
        ...syncRes,
        vocabCount: syncRes?.vocabCount ?? (Array.isArray(preRaw?.vocabList) ? preRaw.vocabList.length : 0),
        addedFromCloud: syncRes?.addedFromCloud ?? 0,
        restoredExisting: true
      };
    }

    // Tài khoản KHÁC hoặc đăng ký mới -> Xóa sạch 100% dữ liệu cục bộ của tài khoản cũ để cô lập tuyệt đối
    await wipeAllAccountDataLocal();

    const cleanWorkspace = buildCleanIsolatedWorkspace(session.displayUsername || session.username);
    if (VALID_LOGIN_MASCOTS.has(chosenLoginMascot)) {
      cleanWorkspace.deskCustomization = applyInheritedLoginMascotToDesk(cleanWorkspace.deskCustomization, chosenLoginMascot, true);
    }
    const activeSession = { ...session, lastActiveAtMs: Date.now(), needsReauth: false };

    // Ghi phiên đăng nhập + không gian sạch ban đầu
    applyingRemoteDepth += 1;
    lastRemoteApplyMs = Date.now();
    try {
      const initPatch = {
        ...cleanWorkspace,
        [AUTH_STORAGE_KEY]: activeSession,
        [LAST_CACHED_USER_KEY]: activeSession.userId,
        [EXPLICIT_LOGOUT_PROP_KEY]: false,
        [EXPLICIT_LOGOUT_STORAGE_KEY]: false
      };
      if (VALID_LOGIN_MASCOTS.has(chosenLoginMascot)) {
        initPatch[LOGIN_MASCOT_PREF_KEY] = chosenLoginMascot;
      }
      if (savedRememberBeforeWipe && savedRememberBeforeWipe.enabled) {
        initPatch[REMEMBER_LOGIN_STORAGE_KEY] = savedRememberBeforeWipe;
      }
      await writeRawLocal(initPatch);
      await writeSessionMirror(activeSession);
    } finally {
      applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
      lastRemoteApplyMs = Date.now();
    }

    if (!cfg.isCloudConfigured()) {
      return { ok: true, vocabCount: 0, addedFromCloud: 0, restoredExisting: false };
    }

    await setSyncStatusBadge({ state: 'syncing', message: 'Đang nạp dữ liệu riêng của tài khoản từ đám mây...' });

    const table = cfg.STUDY_DATA_TABLE || 'user_study_data';
    const queryPath = `/rest/v1/${table}?user_id=eq.${encodeURIComponent(session.userId)}&select=user_id,username,study_payload,vocab_count,xp_total,streak_days,client_updated_at,updated_at&limit=1`;
    const pullRes = await authenticatedRestFetch(queryPath, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });

    if (!pullRes.ok) {
      await setSyncStatusBadge({ state: 'error', message: pullRes.error });
      return { ok: false, error: pullRes.error, vocabCount: 0, addedFromCloud: 0 };
    }

    const cloudRow = Array.isArray(pullRes.data) && pullRes.data.length > 0 ? pullRes.data[0] : null;
    const cloudPayload = cloudRow?.study_payload && typeof cloudRow.study_payload === 'object'
      ? cloudRow.study_payload
      : null;

    if (!cloudRow || !cloudPayload || Object.keys(cloudPayload).length === 0) {
      // Tài khoản hoàn toàn mới -> khởi tạo bản ghi đám mây sạch sẽ, tách biệt 100% với tài khoản trước
      const initPush = await pushToCloudNow({ reason: isNewSignup ? 'signup_clean_init' : 'login_clean_init' });
      return {
        ...initPush,
        vocabCount: 0,
        addedFromCloud: 0,
        restoredExisting: false
      };
    }

    // Nạp đúng dữ liệu theo `user_id` từ Supabase (không gộp với bất kỳ dữ liệu cục bộ cũ nào)
    const cloudVocabRaw = Array.isArray(cloudPayload.vocabList) ? cloudPayload.vocabList : [];
    const mergeFn = root.TeleCore?.StorageManager?.mergeVocabListsByUpdatedAt;
    const hydratedVocab = cloudPayload.vocabClearedIntentionally && cloudVocabRaw.length === 0
      ? []
      : (typeof mergeFn === 'function' ? mergeFn([], cloudVocabRaw).merged : cloudVocabRaw);

    const rawHydratedDesk = Schema?.ensureValidDesk
      ? Schema.ensureValidDesk(cloudPayload.deskCustomization || cleanWorkspace.deskCustomization)
      : (cloudPayload.deskCustomization || cleanWorkspace.deskCustomization);
    const hydratedDesk = VALID_LOGIN_MASCOTS.has(chosenLoginMascot)
      ? applyInheritedLoginMascotToDesk(rawHydratedDesk, chosenLoginMascot, userPickedMascot)
      : rawHydratedDesk;
    const hydratedProfile = Schema?.ensureValidProfile
      ? Schema.ensureValidProfile(cloudPayload.userLearningProfile || cleanWorkspace.userLearningProfile)
      : (cloudPayload.userLearningProfile || cleanWorkspace.userLearningProfile);
    const hydratedSession = Schema?.ensureTodaySession
      ? Schema.ensureTodaySession(cloudPayload.dailyStudySession, hydratedDesk.sessionGoalMins || 15)
      : (cloudPayload.dailyStudySession || cleanWorkspace.dailyStudySession);
    const hydratedSub = Schema?.ensureValidSubtitleConfig
      ? Schema.ensureValidSubtitleConfig(cloudPayload.subtitleStyleConfig)
      : (cloudPayload.subtitleStyleConfig || cleanWorkspace.subtitleStyleConfig);
    const hydratedTimer = Schema?.ensureValidSmartTimerState
      ? Schema.ensureValidSmartTimerState(cloudPayload.smartTimerState, hydratedDesk.sessionGoalMins || 15)
      : (cloudPayload.smartTimerState || cleanWorkspace.smartTimerState);

    const nextStore = {
      ...cleanWorkspace,
      vocabList: hydratedVocab,
      vocabClearedIntentionally: Boolean(cloudPayload.vocabClearedIntentionally),
      vocabDecks: Schema?.normalizeLangTaggedArray ? Schema.normalizeLangTaggedArray(cloudPayload.vocabDecks, 'en') : (Array.isArray(cloudPayload.vocabDecks) ? cloudPayload.vocabDecks : []),
      savedVideos: Schema?.normalizeLangTaggedArray ? Schema.normalizeLangTaggedArray(cloudPayload.savedVideos, 'en') : (Array.isArray(cloudPayload.savedVideos) ? cloudPayload.savedVideos : []),
      savedStructures: Schema?.normalizeLangTaggedArray ? Schema.normalizeLangTaggedArray(cloudPayload.savedStructures, 'en') : (Array.isArray(cloudPayload.savedStructures) ? cloudPayload.savedStructures : []),
      studyActivityDays: cloudPayload.studyActivityDays && typeof cloudPayload.studyActivityDays === 'object'
        ? cloudPayload.studyActivityDays
        : {},
      userLearningProfile: hydratedProfile,
      dailyStudySession: hydratedSession,
      studyTimeStats: Schema?.ensureValidStudyTimeStats
        ? Schema.ensureValidStudyTimeStats(cloudPayload.studyTimeStats, hydratedProfile?.totalStudyMinutes)
        : (cloudPayload.studyTimeStats || cleanWorkspace.studyTimeStats),
      deskCustomization: hydratedDesk,
      subtitleStyleConfig: hydratedSub,
      smartTimerState: { ...hydratedTimer, running: false, endTimeMs: 0 },
      manualLookupHistory: Array.isArray(cloudPayload.manualLookupHistory) ? cloudPayload.manualLookupHistory.slice(0, 60) : [],
      teleWritingStudioV4: cloudPayload.teleWritingStudioV4 || null,
      teleIpaProgressV52: cloudPayload.teleIpaProgressV52 || null,
      teleVoiceStudioPrefsV1: Schema?.ensureValidVoiceStudioPrefs
        ? Schema.ensureValidVoiceStudioPrefs(cloudPayload.teleVoiceStudioPrefsV1)
        : (cloudPayload.teleVoiceStudioPrefsV1 || cleanWorkspace.teleVoiceStudioPrefsV1),
      teleGrammarExamsV1: Schema?.ensureValidGrammarExamStore
        ? Schema.ensureValidGrammarExamStore(cloudPayload.teleGrammarExamsV1)
        : (cloudPayload.teleGrammarExamsV1 || cleanWorkspace.teleGrammarExamsV1),
      teleGrammarMasteryV1: Schema?.ensureValidGrammarMasteryStore
        ? Schema.ensureValidGrammarMasteryStore(cloudPayload.teleGrammarMasteryV1)
        : (cloudPayload.teleGrammarMasteryV1 || cleanWorkspace.teleGrammarMasteryV1),
      knownSubtitleTerms: Schema?.ensureValidKnownSubtitleTerms
        ? Schema.ensureValidKnownSubtitleTerms(cloudPayload.knownSubtitleTerms)
        : (cloudPayload.knownSubtitleTerms || cleanWorkspace.knownSubtitleTerms),
      teleAtlasQuizCooldownsV1: Schema?.ensureValidAtlasQuizCooldowns
        ? Schema.ensureValidAtlasQuizCooldowns(cloudPayload.teleAtlasQuizCooldownsV1)
        : (cloudPayload.teleAtlasQuizCooldownsV1 || {}),
      customShortcuts: cloudPayload.customShortcuts || undefined,
      siteAllowlist: Array.isArray(cloudPayload.siteAllowlist) ? cloudPayload.siteAllowlist : [],
      siteBlocklist: Array.isArray(cloudPayload.siteBlocklist) ? cloudPayload.siteBlocklist : [],
      theme: cloudPayload.theme === 'dark' ? 'dark' : 'light',
      targetLang: cloudPayload.targetLang || 'vi',
      [TOMBSTONE_STORAGE_KEY]: pruneTombstones(cloudPayload[TOMBSTONE_STORAGE_KEY]),
      [META_STORAGE_KEY]: cloudPayload.__partitionMeta && typeof cloudPayload.__partitionMeta === 'object'
        ? cloudPayload.__partitionMeta
        : {},
      [EXPLICIT_LOGOUT_PROP_KEY]: false,
      [EXPLICIT_LOGOUT_STORAGE_KEY]: false,
      [LAST_CACHED_USER_KEY]: session.userId,
      [AUTH_STORAGE_KEY]: { ...(pullRes.session || session), lastSyncAtMs: Date.now(), lastActiveAtMs: Date.now(), needsReauth: false }
    };

    for (const k of Object.keys(nextStore)) {
      if (nextStore[k] === undefined) delete nextStore[k];
    }

    const streakDays = computeStreakFromDays(nextStore.studyActivityDays);
    const xpTotal = Number(hydratedProfile.totalXpEarned || 0);
    const nowMs = Date.now();

    applyingRemoteDepth += 1;
    lastRemoteApplyMs = nowMs;
    try {
      await writeRawLocal(nextStore);
      await writeSessionMirror(nextStore[AUTH_STORAGE_KEY]);
      await setSyncStatusBadge({
        state: 'synced',
        lastSyncAtMs: nowMs,
        vocabCount: hydratedVocab.length,
        xpTotal,
        streakDays,
        reason: 'strict_account_hydrate',
        message: `Đã khôi phục tài khoản (${hydratedVocab.length} từ • Streak ${streakDays} ngày)`
      });
    } finally {
      applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
      lastRemoteApplyMs = Date.now();
    }

    return {
      ok: true,
      vocabCount: hydratedVocab.length,
      addedFromCloud: hydratedVocab.length,
      streakDays,
      xpTotal,
      restoredExisting: true
    };
  }

  async function syncTwoWayNow({ reason = 'manual' } = {}) {
    if (inFlightSyncPromise) return inFlightSyncPromise;

    inFlightSyncPromise = (async () => {
      try {
        const cfg = getCfg();
        if (!cfg.isCloudConfigured()) {
          return { ok: false, error: 'Chưa cấu hình SUPABASE_URL và SUPABASE_ANON_KEY trong core/cloud_config.js.' };
        }

        const session = await getValidSession(false);
        if (!session?.userId) {
          return { ok: false, error: 'Bạn chưa đăng nhập tài khoản đám mây.' };
        }

        await setSyncStatusBadge({ state: 'syncing', message: 'Đang đồng bộ & gộp dữ liệu 2 chiều...' });

        const table = cfg.STUDY_DATA_TABLE || 'user_study_data';
        const queryPath = `/rest/v1/${table}?user_id=eq.${encodeURIComponent(session.userId)}&select=user_id,username,study_payload,vocab_count,xp_total,streak_days,client_updated_at,updated_at&limit=1`;
        const pullRes = await authenticatedRestFetch(queryPath, {
          method: 'GET',
          headers: { Accept: 'application/json' }
        });

        if (!pullRes.ok) {
          await setSyncStatusBadge({ state: 'error', message: pullRes.error });
          return { ok: false, error: pullRes.error };
        }

        const cloudRow = Array.isArray(pullRes.data) && pullRes.data.length > 0 ? pullRes.data[0] : null;
        const cloudPayload = cloudRow?.study_payload && typeof cloudRow.study_payload === 'object'
          ? cloudRow.study_payload
          : null;

        const localAll = await readRawLocal([...CLOUD_SYNC_KEYS, META_STORAGE_KEY, 'deskCustomization']);
        const localMeta = localAll?.[META_STORAGE_KEY] && typeof localAll[META_STORAGE_KEY] === 'object'
          ? localAll[META_STORAGE_KEY]
          : {};

        if (!cloudRow || !cloudPayload) {
          const firstPush = await pushToCloudNow({ reason: `${reason}_init_push` });
          return {
            ...firstPush,
            addedFromCloud: 0,
            updatedFromCloud: 0
          };
        }

        const merged = smartMergeStudyPayloads(localAll, localMeta, cloudPayload);

        applyingRemoteDepth += 1;
        lastRemoteApplyMs = Date.now();
        try {
          await writeRawLocal({
            ...merged.mergedStore,
            [META_STORAGE_KEY]: merged.mergedMeta
          });
        } finally {
          applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
          lastRemoteApplyMs = Date.now();
        }

        const pushRes = await pushToCloudNow({ reason: `${reason}_merged` });
        if (!pushRes.ok) {
          return pushRes;
        }

        const totalVocab = Array.isArray(merged.mergedStore.vocabList) ? merged.mergedStore.vocabList.length : 0;
        const summaryMsg = merged.addedFromCloud > 0
          ? `Đã khôi phục +${merged.addedFromCloud} từ từ đám mây (Tổng: ${totalVocab} từ)`
          : `Đã đồng bộ 2 chiều thành công (${totalVocab} từ)`;

        await setSyncStatusBadge({
          state: 'synced',
          lastSyncAtMs: Date.now(),
          vocabCount: totalVocab,
          message: summaryMsg
        });

        return {
          ok: true,
          vocabCount: totalVocab,
          addedFromCloud: merged.addedFromCloud,
          updatedFromCloud: merged.updatedFromCloud,
          message: summaryMsg
        };
      } finally {
        inFlightSyncPromise = null;
      }
    })();

    return inFlightSyncPromise;
  }

  async function signUp(rawIdentifier, rawPassword, authOpts = {}) {
    const cfg = getCfg();
    if (!cfg.isCloudConfigured()) {
      return {
        ok: false,
        error: 'Chủ tiện ích chưa điền SUPABASE_URL & SUPABASE_ANON_KEY trong tệp core/cloud_config.js.'
      };
    }

    const ident = normalizeIdentifier(rawIdentifier);
    if (!ident.ok) return ident;

    const pwdCheck = validatePassword(rawPassword);
    if (!pwdCheck.ok) return pwdCheck;

    const res = await supabaseJsonFetch('/auth/v1/signup', {
      method: 'POST',
      body: {
        email: ident.email,
        password: pwdCheck.password,
        data: {
          username: ident.username,
          display_name: ident.displayUsername
        }
      }
    });

    if (!res.ok) {
      return { ok: false, error: res.error };
    }

    const accessToken = res.data?.access_token || res.data?.session?.access_token || '';
    const refreshToken = res.data?.refresh_token || res.data?.session?.refresh_token || '';
    const userObj = res.data?.user || (res.data?.id ? res.data : null);

    if (userObj && Array.isArray(userObj.identities) && userObj.identities.length === 0) {
      return {
        ok: false,
        error: 'Tên tài khoản này đã tồn tại. Nếu là của bạn, hãy chuyển sang tab «Đăng nhập»!'
      };
    }

    let session = null;
    if (!accessToken || !refreshToken) {
      const autoLogin = await supabaseJsonFetch('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: { email: ident.email, password: pwdCheck.password }
      });
      if (!autoLogin.ok || !autoLogin.data?.access_token) {
        return {
          ok: false,
          error: 'Tài khoản đã tạo nhưng máy chủ Supabase đang bật xác nhận Email. Chủ tiện ích cần tắt mục «Confirm email» trong Supabase → Authentication → Providers → Email.'
        };
      }
      session = buildStoredSessionFromAuthResponse(autoLogin.data, ident);
    } else {
      const authPayload = res.data?.session
        ? { ...res.data.session, user: userObj }
        : { ...res.data, user: userObj };
      session = buildStoredSessionFromAuthResponse(authPayload, ident);
    }

    const hydrateRes = await hydrateAccountFromCloudStrict(session, {
      isNewSignup: true,
      preferredMascot: authOpts?.preferredMascot || '',
      userPickedMascot: Boolean(authOpts?.userPickedMascot)
    });
    return {
      ok: true,
      userId: session.userId,
      username: session.username,
      displayUsername: session.displayUsername,
      email: session.email,
      vocabCount: hydrateRes?.vocabCount ?? 0,
      message: `Tạo tài khoản «${session.displayUsername}» thành công! Không gian học tập riêng của bạn đã sẵn sàng.`
    };
  }

  async function signIn(rawIdentifier, rawPassword, authOpts = {}) {
    const cfg = getCfg();
    if (!cfg.isCloudConfigured()) {
      return {
        ok: false,
        error: 'Chủ tiện ích chưa điền SUPABASE_URL & SUPABASE_ANON_KEY trong tệp core/cloud_config.js.'
      };
    }

    const ident = normalizeIdentifier(rawIdentifier);
    if (!ident.ok) return ident;

    const pwdCheck = validatePassword(rawPassword);
    if (!pwdCheck.ok) return pwdCheck;

    const res = await supabaseJsonFetch('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: {
        email: ident.email,
        password: pwdCheck.password
      }
    });

    if (!res.ok || !res.data?.access_token) {
      return { ok: false, error: res.error || 'Không thể đăng nhập.' };
    }

    const session = buildStoredSessionFromAuthResponse(res.data, ident);
    const hydrateRes = await hydrateAccountFromCloudStrict(session, {
      isNewSignup: false,
      preferredMascot: authOpts?.preferredMascot || '',
      userPickedMascot: Boolean(authOpts?.userPickedMascot)
    });

    return {
      ok: true,
      userId: session.userId,
      username: session.username,
      displayUsername: session.displayUsername,
      email: session.email,
      vocabCount: hydrateRes?.vocabCount ?? 0,
      addedFromCloud: hydrateRes?.addedFromCloud ?? 0,
      syncWarning: hydrateRes?.ok ? '' : (hydrateRes?.error || ''),
      message: hydrateRes?.ok
        ? (hydrateRes.restoredExisting
            ? `Chào mừng trở lại «${session.displayUsername}»! Đã nạp ${hydrateRes.vocabCount} từ vựng & toàn bộ tiến độ học tập.`
            : `Đăng nhập thành công «${session.displayUsername}»! Đã khởi tạo không gian học tập sạch sẽ.`)
        : `Đã đăng nhập «${session.displayUsername}» (${hydrateRes?.error || ''})`
    };
  }

  /**
   * Đăng xuất an toàn tuyệt đối (3 bước):
   * 1. Bảo toàn đám mây: Đẩy toàn bộ tiến độ vừa học lên Supabase.
   * 2. Xóa trắng cục bộ (100% Local Wipe): Gọi Supabase logout & xóa sạch chrome.storage, IndexedDB, localStorage, sessionStorage.
   * 3. Khóa ngay lập tức: Ghi cờ logged_out để toàn bộ các tab tiện ích quay về màn hình Đăng nhập/Đăng ký.
   */
  async function signOut(options = {}) {
    const sessionOnly = Boolean(options && options.sessionOnly);
    if (debouncePushTimer) {
      clearTimeout(debouncePushTimer);
      debouncePushTimer = null;
    }
    inFlightRefreshPromise = null;
    inFlightSyncPromise = null;
    authGeneration += 1;

    try {
      if (typeof chrome !== 'undefined' && chrome.alarms?.clear) {
        await chrome.alarms.clear(CLOUD_SYNC_ALARM);
        await chrome.alarms.clear(SMART_TIMER_ALARM);
      }
    } catch {}

    const snapshotAll = await readRawLocal([
      AUTH_STORAGE_KEY,
      REMEMBER_LOGIN_STORAGE_KEY,
      LOGIN_MASCOT_PREF_KEY,
      ...CLOUD_SYNC_KEYS,
      META_STORAGE_KEY
    ]);
    const session = snapshotAll?.[AUTH_STORAGE_KEY];
    const savedRemember = snapshotAll?.[REMEMBER_LOGIN_STORAGE_KEY];
    const savedLoginMascot = snapshotAll?.[LOGIN_MASCOT_PREF_KEY] || snapshotAll?.deskCustomization?.mascotOverride || '';
    if (sessionOnly) {
      purgeWindowSessionMirrorsSync();
      await expireSessionKeepLocalAndCloudData(session, 'Đã đăng xuất phiên làm việc (dữ liệu học tập trên máy & đám mây được giữ nguyên).');
      return {
        ok: true,
        wipedLocal: false,
        message: 'Đã đăng xuất phiên làm việc và giữ nguyên dữ liệu học tập.'
      };
    }

    isSigningOut = true;
    setWindowExplicitLogoutFlagSync(true);
    purgeWindowSessionMirrorsSync();
    try {
      // Khóa chốt chặn explicitlyLoggedOut NGAY LẬP TỨC trước khi xóa để không tab nào tự hồi sinh phiên
      applyingRemoteDepth += 1;
      try {
        await clearSessionMirror();
        await writeRawLocal({
          [EXPLICIT_LOGOUT_PROP_KEY]: true,
          [EXPLICIT_LOGOUT_STORAGE_KEY]: true,
          [SYNC_STATUS_STORAGE_KEY]: {
            state: 'logged_out',
            explicitlyLoggedOut: true,
            vocabCount: 0,
            xpTotal: 0,
            streakDays: 0,
            updatedAtMs: Date.now(),
            message: 'Đang sao lưu & đăng xuất...'
          }
        });
      } finally {
        applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
      }

      // Bước 1: Đẩy snapshot dữ liệu mới nhất lên đám mây (tối đa 3.5 giây)
      if (session?.userId && !session?.needsReauth && getCfg().isCloudConfigured() && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
        const preLogoutTask = (async () => {
          try {
            const metaMap = snapshotAll?.[META_STORAGE_KEY] || {};
            const payload = sanitizePayloadForCloud(snapshotAll, metaMap);
            const vocabCount = Array.isArray(payload.vocabList) ? payload.vocabList.length : 0;
            const xpTotal = Number(payload.userLearningProfile?.totalXpEarned || 0);
            const streakDays = computeStreakFromDays(payload.studyActivityDays || {});
            const table = getCfg().STUDY_DATA_TABLE || 'user_study_data';
            if (session.accessToken) {
              await supabaseJsonFetch(`/rest/v1/${table}?on_conflict=user_id`, {
                method: 'POST',
                accessToken: session.accessToken,
                headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
                body: {
                  user_id: session.userId,
                  username: session.username || session.email,
                  study_payload: payload,
                  vocab_count: vocabCount,
                  xp_total: xpTotal,
                  streak_days: streakDays,
                  client_updated_at: Date.now()
                }
              }).catch(() => {});
              await supabaseJsonFetch('/auth/v1/logout', {
                method: 'POST',
                accessToken: session.accessToken
              }).catch(() => {});
            }
          } catch {}
        })();
        await Promise.race([
          preLogoutTask,
          new Promise((resolve) => setTimeout(resolve, 3500))
        ]);
      }

      // Bước 2: Xóa gương phiên đồng bộ & xóa sạch 100% dữ liệu cá nhân (giữ nguyên cờ khóa đăng xuất)
      await clearSessionMirror();
      await wipeAllAccountDataLocal({ preserveLogoutBarrier: true });
      purgeWindowSessionMirrorsSync();
      setWindowExplicitLogoutFlagSync(true);

      // Bước 3: Ghi chốt chặn explicitlyLoggedOut: true vĩnh viễn cho đến khi người dùng chủ động đăng nhập lại
      applyingRemoteDepth += 1;
      try {
        const postLogoutPatch = {
          [EXPLICIT_LOGOUT_PROP_KEY]: true,
          [EXPLICIT_LOGOUT_STORAGE_KEY]: true,
          [SYNC_STATUS_STORAGE_KEY]: {
            state: 'logged_out',
            explicitlyLoggedOut: true,
            vocabCount: 0,
            xpTotal: 0,
            streakDays: 0,
            updatedAtMs: Date.now(),
            message: 'Đã đăng xuất & xóa sạch dữ liệu tài khoản khỏi thiết bị.'
          }
        };
        if (VALID_LOGIN_MASCOTS.has(String(savedLoginMascot).toLowerCase())) {
          postLogoutPatch[LOGIN_MASCOT_PREF_KEY] = String(savedLoginMascot).toLowerCase();
        }
        if (savedRemember && typeof savedRemember === 'object' && savedRemember.enabled && savedRemember.identifier) {
          postLogoutPatch[REMEMBER_LOGIN_STORAGE_KEY] = savedRemember;
          try {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem(REMEMBER_LOGIN_STORAGE_KEY, JSON.stringify(savedRemember));
            }
          } catch {}
        }
        await writeRawLocal(postLogoutPatch);
        await removeRawLocal([AUTH_STORAGE_KEY, LAST_CACHED_USER_KEY]);
      } finally {
        applyingRemoteDepth = Math.max(0, applyingRemoteDepth - 1);
      }
    } finally {
      isSigningOut = false;
      purgeWindowSessionMirrorsSync();
      setWindowExplicitLogoutFlagSync(true);
    }

    return {
      ok: true,
      wipedLocal: true,
      message: 'Đã sao lưu tiến độ lên đám mây, đăng xuất và xóa sạch 100% dữ liệu cá nhân khỏi thiết bị.'
    };
  }

  function isApplyingRemoteSync() {
    return applyingRemoteDepth > 0 || (Date.now() - lastRemoteApplyMs < 1200);
  }

  function hasWatchedStorageChange(changes) {
    if (!changes || typeof changes !== 'object') return false;
    if (AUTH_STORAGE_KEY in changes || SYNC_STATUS_STORAGE_KEY in changes) return false;
    return Object.keys(changes).some((k) => CLOUD_WATCH_SET.has(k));
  }

  function scheduleDebouncedPush(reason = 'auto_3s') {
    const cfg = getCfg();
    if (!cfg.isCloudConfigured() || isApplyingRemoteSync()) return;
    touchSessionActivity(false).catch(() => {});

    const delayMs = Math.max(1000, Number(cfg.AUTO_SYNC_DEBOUNCE_MS) || 3000);
    if (debouncePushTimer) {
      clearTimeout(debouncePushTimer);
    }
    debouncePushTimer = setTimeout(async () => {
      debouncePushTimer = null;
      const raw = await readRawLocal([AUTH_STORAGE_KEY]);
      if (!isSessionObjectAuthenticated(raw?.[AUTH_STORAGE_KEY])) return;
      await pushToCloudNow({ reason }).catch(() => {});
    }, delayMs);

    try {
      if (typeof chrome !== 'undefined' && chrome.alarms?.create) {
        chrome.alarms.create(CLOUD_SYNC_ALARM, { when: Date.now() + delayMs + 800 });
      }
    } catch {}
  }

  // =========================================================================
  // HARD AUTH GATE FULL-FRAME OVERLAY (POPUP / SIDEPANEL / DASHBOARD / PWA)
  // =========================================================================
  function injectHardAuthGateStyles() {
    if (typeof document === 'undefined' || document.getElementById('teleHardAuthGateStyles')) return;
    const st = document.createElement('style');
    st.id = 'teleHardAuthGateStyles';
    st.textContent = `
      :root {
        --ag-bg: #F2F6FF;
        --ag-accent: #5B7CFA;
        --ag-accent-deep: #8B5CF6;
        --ag-glow: rgba(91, 124, 250, 0.22);
        --ag-ring-1: #7C9BFF;
        --ag-ring-2: #8B5CF6;
        --ag-brush-soft: #B8CAFF;
        --ag-cloud-tint: #DCE6FF;
        --ag-pill-text: #3730A3;
        --ag-pill-bg: rgba(91, 124, 250, 0.12);
        --ag-btn-grad: linear-gradient(90deg, #5B7CFA 0%, #8B5CF6 100%);
      }
      body.tele-auth-locked {
        overflow: hidden !important;
        background: var(--ag-bg, #F2F6FF) !important;
        transition: background-color 350ms ease;
      }
      body.tele-auth-locked:not(.tele-is-extension-popup) {
        min-height: 100vh;
        min-height: 100dvh;
      }
      body.tele-auth-locked > *:not(#teleHardAuthGateOverlay):not(script):not(style) {
        display: none !important;
        pointer-events: none !important;
      }
      #teleHardAuthGateOverlay,
      #teleHardAuthGateOverlay *,
      #teleHardAuthGateOverlay *::before,
      #teleHardAuthGateOverlay *::after {
        box-sizing: border-box;
      }
      #teleHardAuthGateOverlay {
        position: fixed;
        inset: 0;
        z-index: 2147483600;
        width: 100%;
        height: 100%;
        max-width: 100%;
        max-height: 100dvh;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--ag-bg, #F2F6FF);
        background-image:
          radial-gradient(circle at 26% 50%, var(--ag-glow, rgba(91, 124, 250, 0.18)) 0%, transparent 48%),
          radial-gradient(circle at 74% 50%, var(--ag-glow, rgba(91, 124, 250, 0.15)) 0%, transparent 50%);
        color: #1B1926;
        font-family: 'Plus Jakarta Sans', 'Public Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        user-select: none;
        -webkit-font-smoothing: antialiased;
        transition: background-color 350ms ease, background 350ms ease;
      }
      #teleHardAuthGateOverlay.hidden {
        display: none !important;
      }

      /* Dynamic SVG Stop & Fill Transitions (350ms ease) */
      #teleHardAuthGateOverlay svg stop {
        transition: stop-color 350ms ease;
      }
      #teleHardAuthGateOverlay .tele-ag-dyn-fill {
        transition: fill 350ms ease;
      }
      #teleHardAuthGateOverlay .tele-ag-dyn-stroke {
        transition: stroke 350ms ease;
      }

      /* Decorative Background Layer: Dynamic Mascot Brush-Stroke Corners & Soft Clouds */
      .tele-ag-decor {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 0;
      }
      .tele-ag-corner {
        position: absolute;
        width: min(31%, 520px);
        min-width: 220px;
        height: auto;
        pointer-events: none;
      }
      .tele-ag-corner-tl { top: -4px; left: -4px; }
      .tele-ag-corner-bl { bottom: -4px; left: -4px; }
      .tele-ag-corner-tr { top: -4px; right: -4px; }
      .tele-ag-corner-br { bottom: -4px; right: -4px; }

      .tele-ag-cloud {
        position: absolute;
        pointer-events: none;
        filter: drop-shadow(0 14px 26px var(--ag-glow, rgba(91, 124, 250, 0.14)));
        transition: filter 350ms ease;
      }
      .tele-ag-cloud-1 { top: 8%; left: 8%; width: min(14%, 250px); min-width: 130px; animation: teleAgCloudFloat 14s ease-in-out infinite alternate; }
      .tele-ag-cloud-2 { top: 13%; left: 38%; width: min(10.5%, 190px); min-width: 105px; animation: teleAgCloudFloat 17s ease-in-out 1.5s infinite alternate-reverse; }
      .tele-ag-cloud-3 { bottom: 9%; left: 9%; width: min(14.5%, 260px); min-width: 135px; animation: teleAgCloudFloat 16s ease-in-out 0.8s infinite alternate; }
      .tele-ag-cloud-4 { bottom: 14%; left: 39%; width: min(9.5%, 175px); min-width: 98px; animation: teleAgCloudFloat 13s ease-in-out 2.2s infinite alternate-reverse; }
      .tele-ag-cloud-5 { top: 9%; right: 10%; width: min(13.5%, 240px); min-width: 130px; animation: teleAgCloudFloat 18s ease-in-out 1.1s infinite alternate; }
      .tele-ag-cloud-6 { bottom: 10%; right: 9%; width: min(13%, 230px); min-width: 125px; animation: teleAgCloudFloat 15s ease-in-out 2.6s infinite alternate-reverse; }

      @keyframes teleAgCloudFloat {
        0% { transform: translate3d(0, 0, 0); }
        100% { transform: translate3d(10px, -7px, 0); }
      }

      /* Balanced 50/50 Horizontal Widescreen Split Layout */
      .tele-ag-split {
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 1720px;
        height: 100%;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        align-items: center;
        padding: 32px 5%;
        gap: 32px;
      }

      /* Left Half (50%): 6 Official Tele Language Mascots over Painted Dynamic Circle */
      .tele-ag-left {
        width: 100%;
        height: 100%;
        min-height: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .tele-ag-mascot-stage {
        position: relative;
        width: min(84%, 536px, 75vh);
        aspect-ratio: 1 / 1;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tele-ag-orange-circle-svg {
        position: absolute;
        inset: 3%;
        width: 94%;
        height: 94%;
        pointer-events: none;
        filter: drop-shadow(0 22px 44px var(--ag-glow, rgba(91, 124, 250, 0.24)));
        transition: filter 350ms ease;
      }

      /* Center Hero Mascot Spotlight inside the Painted Circle */
      .tele-ag-hero-center {
        position: relative;
        z-index: 3;
        width: 44%;
        height: 44%;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.78) 64%, rgba(255, 255, 255, 0) 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), background 350ms ease;
      }
      .tele-ag-hero-center:hover {
        transform: scale(1.04);
      }
      .tele-ag-hero-mount {
        width: 88%;
        height: 88%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tele-ag-hero-mount svg {
        width: 100% !important;
        height: 100% !important;
      }
      .tele-ag-hero-pill {
        position: absolute;
        bottom: -10px;
        padding: 5px 14px;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.96);
        border: 1.5px solid var(--ag-ring-1, #7C9BFF);
        box-shadow: 0 8px 20px var(--ag-glow, rgba(91, 124, 250, 0.20));
        font-size: 13.5px;
        font-weight: 800;
        color: var(--ag-pill-text, #3730A3);
        white-space: nowrap;
        letter-spacing: -0.01em;
        pointer-events: none;
        transition: color 350ms ease, border-color 350ms ease, box-shadow 350ms ease;
      }

      /* 5 Orbiting Companion Mascots around the Painted Circle (60fps GPU Orbit + Upright Counter-Rotation) */
      @keyframes teleAgOrbitSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes teleAgOrbitCounterSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(-360deg); }
      }
      .tele-ag-orbit-ring {
        position: absolute;
        inset: 0;
        z-index: 4;
        pointer-events: none;
        will-change: transform;
        animation: teleAgOrbitSpin 32s linear infinite;
      }
      .tele-ag-orbit-ring:hover,
      .tele-ag-orbit-ring.is-touch-paused {
        animation-play-state: paused;
      }
      .tele-ag-orbit-ring:hover .tele-ag-orbit-counter,
      .tele-ag-orbit-ring.is-touch-paused .tele-ag-orbit-counter {
        animation-play-state: paused;
      }
      .tele-ag-orbit-counter {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
        animation: teleAgOrbitCounterSpin 32s linear infinite;
      }
      .tele-ag-orbit-item {
        position: absolute;
        z-index: 4;
        pointer-events: auto;
        width: 20.5%;
        height: 20.5%;
        min-width: 44px;
        min-height: 44px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.96);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.88) 100%);
        box-shadow:
          0 14px 28px var(--ag-glow, rgba(91, 124, 250, 0.20)),
          0 4px 10px rgba(15, 23, 42, 0.06),
          inset 0 1px 0 #FFFFFF;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 6px;
        cursor: pointer;
        touch-action: manipulation;
        transform: translate(-50%, -50%);
        transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease, border-color 350ms ease;
      }
      .tele-ag-orbit-item:hover {
        transform: translate(-50%, -54%) scale(1.09);
        border-color: var(--ag-accent, #5B7CFA);
        box-shadow:
          0 18px 34px var(--ag-glow, rgba(91, 124, 250, 0.30)),
          0 0 0 4px var(--ag-pill-bg, rgba(91, 124, 250, 0.16));
      }
      .tele-ag-orbit-item:focus-visible {
        outline: 3px solid var(--ag-accent, #5B7CFA);
        outline-offset: 2px;
      }
      .tele-ag-orbit-item svg {
        width: 100% !important;
        height: 100% !important;
      }
      /* Pentagon 5-point symmetric coordinates around center (50%, 50%) at R = 38.5% */
      .tele-ag-orbit-0 { left: 50.0%; top: 11.5%; }
      .tele-ag-orbit-1 { left: 86.6%; top: 38.1%; }
      .tele-ag-orbit-2 { left: 72.6%; top: 81.1%; }
      .tele-ag-orbit-3 { left: 27.4%; top: 81.1%; }
      .tele-ag-orbit-4 { left: 13.4%; top: 38.1%; }

      /* Compact horizontal mascot dock shown ONLY on narrow mobile/popup screens */
      .tele-ag-mobile-strip {
        display: none;
      }

      /* Right Half (50%): Vertically Centered Frosted Off-White Rounded Card */
      .tele-ag-right {
        width: 100%;
        height: 100%;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tele-ag-card {
        width: 100%;
        max-width: 456px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.93) 0%, rgba(255, 255, 255, 0.87) 100%);
        border: 1.5px solid rgba(255, 255, 255, 0.96);
        border-radius: 28px;
        padding: 32px 38px 30px;
        box-shadow:
          0 28px 64px var(--ag-glow, rgba(91, 124, 250, 0.16)),
          0 8px 22px rgba(15, 23, 42, 0.05),
          inset 0 1px 0 #FFFFFF;
        backdrop-filter: blur(22px);
        -webkit-backdrop-filter: blur(22px);
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 15px;
        user-select: text;
        transition: box-shadow 350ms ease, border-color 350ms ease;
      }

      .tele-ag-card-header {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 6px;
        margin-bottom: 2px;
      }
      .tele-ag-brand-logo {
        width: 56px;
        height: 56px;
        border-radius: 18px;
        background: var(--ag-pill-bg, rgba(91, 124, 250, 0.14));
        border: 1.5px solid var(--ag-ring-1, rgba(91, 124, 250, 0.34));
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 5px;
        margin-bottom: 2px;
        box-shadow: 0 8px 20px var(--ag-glow, rgba(91, 124, 250, 0.16));
        transition: background-color 350ms ease, border-color 350ms ease, box-shadow 350ms ease;
      }
      .tele-ag-brand-logo svg {
        width: 100% !important;
        height: 100% !important;
      }
      .tele-ag-brand-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 3.5px 12px;
        border-radius: 9999px;
        background: var(--ag-pill-bg, rgba(91, 124, 250, 0.12));
        border: 1.5px solid var(--ag-ring-1, rgba(91, 124, 250, 0.32));
        color: var(--ag-pill-text, #3730A3);
        font-size: 12.2px;
        font-weight: 800;
        letter-spacing: -0.01em;
        line-height: 1.2;
        transition: background-color 350ms ease, border-color 350ms ease, color 350ms ease;
      }
      .tele-ag-brand-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--ag-accent, #5B7CFA);
        box-shadow: 0 0 0 3px var(--ag-pill-bg, rgba(91, 124, 250, 0.2));
        transition: background-color 350ms ease, box-shadow 350ms ease;
      }
      .tele-ag-brand-ver {
        opacity: 0.82;
        font-weight: 700;
      }
      .tele-ag-title {
        margin: 0;
        font-size: 28px;
        font-weight: 800;
        line-height: 1.18;
        letter-spacing: -0.025em;
        color: #18181B;
      }
      .tele-ag-sub {
        margin: 0;
        font-size: 14.2px;
        font-weight: 500;
        line-height: 1.42;
        color: #646072;
      }

      .tele-ag-form {
        display: flex;
        flex-direction: column;
        gap: 13px;
        margin: 0;
      }
      .tele-ag-input-pill {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
      }
      .tele-ag-lead-icon {
        position: absolute;
        left: 18px;
        width: 19px;
        height: 19px;
        color: #8A8498;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        transition: color 350ms ease;
      }
      .tele-ag-input {
        width: 100%;
        height: 49px;
        padding: 0 18px 0 48px;
        border-radius: 9999px;
        border: 1.5px solid rgba(203, 213, 225, 0.92);
        background: rgba(255, 255, 255, 0.96);
        color: #18181B;
        font-family: inherit;
        font-size: 14.5px;
        font-weight: 500;
        outline: none;
        box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.04);
        transition: border-color 350ms ease, box-shadow 350ms ease, background-color 0.2s ease;
      }
      .tele-ag-input-has-trail {
        padding-right: 48px;
      }
      .tele-ag-input::placeholder {
        color: #94A3B8;
        font-weight: 500;
      }
      .tele-ag-input:hover {
        border-color: var(--ag-ring-1, #7C9BFF);
      }
      .tele-ag-input:focus {
        background: #FFFFFF;
        border-color: var(--ag-accent, #5B7CFA);
        box-shadow: 0 0 0 4px var(--ag-pill-bg, rgba(91, 124, 250, 0.16));
      }
      .tele-ag-input-pill:focus-within .tele-ag-lead-icon {
        color: var(--ag-accent-deep, #4F46E5);
      }

      .tele-ag-eye-btn {
        position: absolute;
        right: 11px;
        width: 34px;
        height: 34px;
        border: none;
        border-radius: 9999px;
        background: transparent;
        color: #7D788C;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        transition: color 250ms ease, background-color 250ms ease;
      }
      .tele-ag-eye-btn:hover {
        color: var(--ag-accent-deep, #4F46E5);
        background: var(--ag-pill-bg, rgba(91, 124, 250, 0.12));
      }
      .tele-ag-eye-btn:focus-visible {
        outline: 2px solid var(--ag-accent, #5B7CFA);
        outline-offset: 1px;
      }

      .tele-ag-row-meta {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        padding: 0 4px;
        margin-top: 1px;
      }
      .tele-ag-remember {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        cursor: pointer;
        font-size: 14px;
        font-weight: 600;
        color: #4B4859;
        user-select: none;
      }
      .tele-ag-checkbox {
        appearance: none;
        -webkit-appearance: none;
        width: 18px;
        height: 18px;
        margin: 0;
        border-radius: 5px;
        border: 1.6px solid #CBD5E1;
        background: #FFFFFF;
        cursor: pointer;
        display: inline-grid;
        place-content: center;
        transition: background 350ms ease, border-color 350ms ease, box-shadow 350ms ease;
        flex-shrink: 0;
      }
      .tele-ag-checkbox::before {
        content: "";
        width: 10px;
        height: 10px;
        transform: scale(0);
        transition: transform 0.14s ease-in-out;
        background-color: #FFFFFF;
        clip-path: polygon(14% 44%, 0 60%, 40% 100%, 100% 18%, 84% 4%, 39% 68%);
      }
      .tele-ag-checkbox:checked {
        background: var(--ag-btn-grad, linear-gradient(135deg, #5B7CFA 0%, #8B5CF6 100%));
        border-color: var(--ag-accent-deep, #8B5CF6);
        box-shadow: 0 3px 8px var(--ag-glow, rgba(91, 124, 250, 0.28));
      }
      .tele-ag-checkbox:checked::before {
        transform: scale(1);
      }
      .tele-ag-checkbox:focus-visible {
        outline: 2px solid var(--ag-accent, #5B7CFA);
        outline-offset: 2px;
      }

      .tele-ag-msg {
        font-size: 13.2px;
        font-weight: 600;
        line-height: 1.44;
        padding: 9px 13px;
        border-radius: 14px;
        display: none;
      }
      .tele-ag-msg.error {
        display: block;
        background: rgba(239, 68, 68, 0.10);
        border: 1px solid rgba(220, 38, 38, 0.28);
        color: #B91C1C;
      }
      .tele-ag-msg.ok {
        display: block;
        background: rgba(16, 185, 129, 0.12);
        border: 1px solid rgba(5, 150, 105, 0.28);
        color: #065F46;
      }

      .tele-ag-submit {
        width: 100%;
        height: 51px;
        margin-top: 2px;
        border: none;
        border-radius: 9999px;
        font-family: inherit;
        font-size: 15.6px;
        font-weight: 800;
        letter-spacing: 0.01em;
        cursor: pointer;
        color: #FFFFFF;
        background: var(--ag-btn-grad, linear-gradient(90deg, #5B7CFA 0%, #8B5CF6 100%));
        box-shadow:
          0 12px 28px var(--ag-glow, rgba(91, 124, 250, 0.34)),
          inset 0 1px 0 rgba(255, 255, 255, 0.36);
        transition: background 350ms ease, box-shadow 350ms ease, transform 0.16s ease, filter 0.16s ease, opacity 0.16s ease;
      }
      .tele-ag-submit:hover:not(:disabled) {
        transform: translateY(-1.5px);
        filter: brightness(1.04);
      }
      .tele-ag-submit:active:not(:disabled) {
        transform: translateY(0);
      }
      .tele-ag-submit:focus-visible {
        outline: 3px solid var(--ag-ring-1, rgba(91, 124, 250, 0.45));
        outline-offset: 2px;
      }
      .tele-ag-submit:disabled {
        opacity: 0.68;
        cursor: wait;
      }

      .tele-ag-footer {
        text-align: center;
        font-size: 14px;
        font-weight: 500;
        color: #646072;
        margin-top: 1px;
      }
      .tele-ag-switch-btn {
        border: none;
        background: transparent;
        padding: 0 2px;
        margin-left: 3px;
        font-family: inherit;
        font-size: 14px;
        font-weight: 800;
        color: var(--ag-accent-deep, #6D28D9);
        cursor: pointer;
        transition: color 350ms ease, text-decoration-color 0.15s ease;
      }
      .tele-ag-switch-btn:hover {
        color: var(--ag-accent, #5B7CFA);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
      .tele-ag-switch-btn:focus-visible {
        outline: 2px solid var(--ag-accent, #5B7CFA);
        border-radius: 4px;
      }

      /* Compact height safeguard for short laptop viewports (e.g. 1366x768) */
      @media (min-width: 821px) and (max-height: 760px) {
        .tele-ag-split {
          padding: 18px 4%;
        }
        .tele-ag-mascot-stage {
          width: min(76%, 410px, 74vh);
        }
        .tele-ag-card {
          padding: 22px 28px 20px;
          gap: 11px;
        }
        .tele-ag-brand-logo {
          width: 46px;
          height: 46px;
        }
        .tele-ag-title {
          font-size: 24px;
        }
        .tele-ag-input {
          height: 44px;
        }
        .tele-ag-submit {
          height: 46px;
        }
      }

      /* Responsive Layout for Narrow Viewports (Extension Popup 392x585, Sidepanel, Mobile Phones <= 820px) */
      @media (max-width: 820px) {
        #teleHardAuthGateOverlay {
          overflow-x: hidden !important;
          overflow-y: auto;
          align-items: center;
        }
        .tele-ag-split {
          grid-template-columns: minmax(0, 1fr);
          grid-template-rows: auto auto;
          align-content: center;
          justify-items: center;
          padding: 12px 14px 14px;
          gap: 10px;
          width: 100%;
          max-width: 100%;
          height: auto;
          max-height: none;
        }
        .tele-ag-left {
          height: auto;
          width: 100%;
          max-width: 100%;
        }
        .tele-ag-mascot-stage {
          display: flex;
          width: min(204px, 52vw);
          height: min(204px, 52vw);
          margin: 0 auto 4px;
        }
        body.tele-is-extension-popup .tele-ag-mascot-stage {
          display: none;
        }
        .tele-ag-hero-pill {
          font-size: 11px;
          padding: 3px 10px;
          bottom: -6px;
        }
        .tele-ag-mobile-strip {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          max-width: 100%;
          padding: 6px 10px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.90);
          border: 1.5px solid rgba(255, 255, 255, 0.96);
          box-shadow: 0 10px 24px var(--ag-glow, rgba(91, 124, 250, 0.14));
          transition: box-shadow 350ms ease;
        }
        .tele-ag-mobile-chip {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1.5px solid transparent;
          background: var(--ag-pill-bg, rgba(91, 124, 250, 0.10));
          padding: 3px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.18s ease, border-color 350ms ease, background-color 350ms ease, box-shadow 350ms ease;
        }
        .tele-ag-mobile-chip.active {
          border-color: var(--ag-accent, #5B7CFA);
          background: #FFFFFF;
          transform: scale(1.1);
          box-shadow: 0 4px 12px var(--ag-glow, rgba(91, 124, 250, 0.26));
        }
        .tele-ag-mobile-chip svg {
          width: 100% !important;
          height: 100% !important;
        }
        .tele-ag-right {
          height: auto;
          width: 100%;
          max-width: 100%;
        }
        .tele-ag-card {
          width: 100%;
          max-width: 368px;
          border-radius: 22px;
          padding: 16px 16px 14px;
          gap: 9px;
        }
        .tele-ag-brand-logo {
          width: 42px;
          height: 42px;
          border-radius: 13px;
          margin-bottom: 0;
        }
        .tele-ag-brand-pill {
          font-size: 11.4px;
          padding: 2.5px 10px;
        }
        .tele-ag-title {
          font-size: 19.5px;
        }
        .tele-ag-sub {
          font-size: 12.8px;
        }
        .tele-ag-form {
          gap: 8px;
        }
        .tele-ag-input {
          height: 42px;
          font-size: 15px;
        }
        .tele-ag-submit {
          height: 42px;
          font-size: 14.2px;
        }
        .tele-ag-remember,
        .tele-ag-footer,
        .tele-ag-switch-btn {
          font-size: 13px;
        }
        .tele-ag-corner {
          width: 124px;
          min-width: 100px;
          opacity: 0.84;
        }
        .tele-ag-cloud-2,
        .tele-ag-cloud-4 {
          display: none;
        }
      }

      /* Exact fit inside Desktop Extension Popup (392x585) and ultra-compact <= 480px viewports */
      @media (max-width: 480px) {
        #teleHardAuthGateOverlay {
          width: 100% !important;
          height: 100% !important;
          max-width: 100% !important;
          overflow-x: hidden !important;
        }
        .tele-ag-split {
          padding: 8px 11px 10px;
          gap: 8px;
          min-height: 100%;
        }
        .tele-ag-mobile-strip {
          gap: 6px;
          padding: 5px 8px;
        }
        .tele-ag-mobile-chip {
          width: 37px;
          height: 37px;
        }
        .tele-ag-card {
          max-width: 100%;
          padding: 14px 15px 13px;
          gap: 8px;
          border-radius: 20px;
        }
        .tele-ag-card-header {
          gap: 4px;
        }
        .tele-ag-cloud {
          min-width: 84px;
          width: 96px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .tele-ag-cloud,
        .tele-ag-orbit-ring,
        .tele-ag-orbit-counter {
          animation: none !important;
        }
      }
      html.tele-power-save .tele-ag-cloud,
      html.tele-power-save .tele-ag-orbit-ring,
      html.tele-power-save .tele-ag-orbit-counter,
      html.tele-app-backgrounded .tele-ag-cloud,
      html.tele-app-backgrounded .tele-ag-orbit-ring,
      html.tele-app-backgrounded .tele-ag-orbit-counter {
        animation-play-state: paused !important;
      }
`;
    document.head.appendChild(st);
  }

  const LOGIN_MASCOT_ROSTER = [
    {
      id: 'puff',
      label: 'Puff · Mây Mơ Màng',
      outfit: 'crown',
      expr: 'wave',
      palette: {
        '--ag-bg': '#F2F6FF',
        '--ag-accent': '#5B7CFA',
        '--ag-accent-deep': '#8B5CF6',
        '--ag-glow': 'rgba(91, 124, 250, 0.22)',
        '--ag-ring-1': '#7C9BFF',
        '--ag-ring-2': '#8B5CF6',
        '--ag-brush-soft': '#B8CAFF',
        '--ag-cloud-tint': '#DCE6FF',
        '--ag-pill-text': '#3730A3',
        '--ag-pill-bg': 'rgba(91, 124, 250, 0.13)',
        '--ag-btn-grad': 'linear-gradient(90deg, #5B7CFA 0%, #8B5CF6 100%)'
      }
    },
    {
      id: 'lumi',
      label: 'Lumi · Sao Tỏa Sáng',
      outfit: 'halo',
      expr: 'wave',
      palette: {
        '--ag-bg': '#FFFBEB',
        '--ag-accent': '#F59E0B',
        '--ag-accent-deep': '#D97706',
        '--ag-glow': 'rgba(245, 158, 11, 0.23)',
        '--ag-ring-1': '#FBBF24',
        '--ag-ring-2': '#D97706',
        '--ag-brush-soft': '#FDE68A',
        '--ag-cloud-tint': '#FEF0C7',
        '--ag-pill-text': '#92400E',
        '--ag-pill-bg': 'rgba(245, 158, 11, 0.15)',
        '--ag-btn-grad': 'linear-gradient(90deg, #F59E0B 0%, #D97706 100%)'
      }
    },
    {
      id: 'blaze',
      label: 'Blaze · Lửa Phong Độ',
      outfit: 'none',
      expr: 'idle',
      palette: {
        '--ag-bg': '#FFF6EC',
        '--ag-accent': '#FF8C00',
        '--ag-accent-deep': '#E64A00',
        '--ag-glow': 'rgba(255, 140, 0, 0.22)',
        '--ag-ring-1': '#FFA138',
        '--ag-ring-2': '#E64A00',
        '--ag-brush-soft': '#FFBE6B',
        '--ag-cloud-tint': '#FFE4C2',
        '--ag-pill-text': '#9A3412',
        '--ag-pill-bg': 'rgba(255, 140, 0, 0.14)',
        '--ag-btn-grad': 'linear-gradient(90deg, #FF8C00 0%, #E64A00 100%)'
      }
    },
    {
      id: 'pomo',
      label: 'Pomo · Đậu Năng Lượng',
      outfit: 'sprout',
      expr: 'wave',
      palette: {
        '--ag-bg': '#FFF3F0',
        '--ag-accent': '#FF5A36',
        '--ag-accent-deep': '#D9381E',
        '--ag-glow': 'rgba(255, 90, 54, 0.22)',
        '--ag-ring-1': '#FF7D61',
        '--ag-ring-2': '#D9381E',
        '--ag-brush-soft': '#FFB4A2',
        '--ag-cloud-tint': '#FFDAD1',
        '--ag-pill-text': '#991B1B',
        '--ag-pill-bg': 'rgba(255, 90, 54, 0.13)',
        '--ag-btn-grad': 'linear-gradient(90deg, #FF5A36 0%, #D9381E 100%)'
      }
    },
    {
      id: 'tako',
      label: 'Tako · Bạch Tuộc Hồng',
      outfit: 'flower_crown',
      expr: 'wave',
      palette: {
        '--ag-bg': '#FFF2F7',
        '--ag-accent': '#F47296',
        '--ag-accent-deep': '#DB2777',
        '--ag-glow': 'rgba(244, 114, 150, 0.22)',
        '--ag-ring-1': '#F99BB6',
        '--ag-ring-2': '#DB2777',
        '--ag-brush-soft': '#FBCFE8',
        '--ag-cloud-tint': '#FCE2EE',
        '--ag-pill-text': '#9D174D',
        '--ag-pill-bg': 'rgba(244, 114, 150, 0.14)',
        '--ag-btn-grad': 'linear-gradient(90deg, #F47296 0%, #DB2777 100%)'
      }
    },
    {
      id: 'boo',
      label: 'Boo · Tinh Linh Tím',
      outfit: 'wizard_hat',
      expr: 'wave',
      palette: {
        '--ag-bg': '#F6F3FF',
        '--ag-accent': '#8B5CF6',
        '--ag-accent-deep': '#6D28D9',
        '--ag-glow': 'rgba(139, 92, 246, 0.22)',
        '--ag-ring-1': '#A78BFA',
        '--ag-ring-2': '#6D28D9',
        '--ag-brush-soft': '#DDD6FE',
        '--ag-cloud-tint': '#E9E2FF',
        '--ag-pill-text': '#5B21B6',
        '--ag-pill-bg': 'rgba(139, 92, 246, 0.13)',
        '--ag-btn-grad': 'linear-gradient(90deg, #8B5CF6 0%, #6D28D9 100%)'
      }
    }
  ];

  function buildLoginDecorSvgMarkup() {
    const cloudSvg = (cls) => `
      <svg class="tele-ag-cloud ${cls}" viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M48 94H208C228.4 94 245 77.4 245 57C245 38.6 231.5 23.3 213.8 20.6C206.1 7.4 191.6 0 174.8 0C156.8 0 141.3 10.4 134.1 25.5C127.2 21.1 119 18.5 110.2 18.5C87.9 18.5 69.5 35.3 67 56.9C63.6 55.7 60 55 56.2 55C38.4 55 24 69.4 24 87.2C24 89.5 24.3 91.8 24.8 94H48Z" fill="#FFFFFF" fill-opacity="0.96"/>
        <path class="tele-ag-dyn-fill" d="M36 94H208C223.8 94 237.3 84.1 242.6 70.1C234.3 79.4 222.1 85.2 208.4 85.2H46C35.4 85.2 27.4 81.8 25.1 89.2C24.8 90.8 24.8 92.4 24.8 94H36Z" style="fill: var(--ag-cloud-tint, #DCE6FF);" fill-opacity="0.68"/>
      </svg>`;

    return `
      <div class="tele-ag-decor" aria-hidden="true">
        <!-- Top-Left Dynamic Painted Brush Strokes -->
        <svg class="tele-ag-corner tele-ag-corner-tl" viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="teleAgBrushTL1" x1="0" y1="0" x2="430" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" style="stop-color: var(--ag-accent-deep, #8B5CF6);"/>
              <stop offset="56%" style="stop-color: var(--ag-accent, #5B7CFA);"/>
              <stop offset="100%" style="stop-color: var(--ag-brush-soft, #B8CAFF);"/>
            </linearGradient>
            <linearGradient id="teleAgBrushTL2" x1="0" y1="0" x2="320" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" style="stop-color: var(--ag-ring-2, #8B5CF6);"/>
              <stop offset="100%" style="stop-color: var(--ag-accent, #5B7CFA);"/>
            </linearGradient>
          </defs>
          <path d="M-20 -20H436C398 46 318 86 232 118C142 152 68 216 18 322L-20 344V-20Z" fill="url(#teleAgBrushTL1)" opacity="0.93"/>
          <path d="M-20 -20H322C278 36 206 66 138 102C76 135 32 192 -8 274L-20 282V-20Z" fill="url(#teleAgBrushTL2)" opacity="0.88"/>
          <path class="tele-ag-dyn-fill" d="M46 238C112 170 206 122 332 84C354 77 364 90 342 100C230 144 142 192 68 264C51 280 32 252 46 238Z" style="fill: var(--ag-ring-1, #7C9BFF);" opacity="0.78"/>
          <path class="tele-ag-dyn-fill" d="M188 156C256 122 328 98 404 80C418 77 422 87 408 92C338 114 270 138 200 172C186 179 177 162 188 156Z" style="fill: var(--ag-accent, #5B7CFA);" opacity="0.62"/>
        </svg>

        <!-- Bottom-Left Dynamic Painted Brush Strokes -->
        <svg class="tele-ag-corner tele-ag-corner-bl" viewBox="0 0 480 340" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="teleAgBrushBL1" x1="0" y1="340" x2="420" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" style="stop-color: var(--ag-accent-deep, #8B5CF6);"/>
              <stop offset="55%" style="stop-color: var(--ag-accent, #5B7CFA);"/>
              <stop offset="100%" style="stop-color: var(--ag-brush-soft, #B8CAFF);"/>
            </linearGradient>
          </defs>
          <path d="M-20 360V46C34 128 108 192 204 230C286 263 368 288 438 360H-20Z" fill="url(#teleAgBrushBL1)" opacity="0.91"/>
          <path class="tele-ag-dyn-fill" d="M-20 360V144C28 204 92 248 172 280C234 305 292 326 334 360H-20Z" style="fill: var(--ag-accent, #5B7CFA);" opacity="0.85"/>
          <path class="tele-ag-dyn-fill" d="M42 118C100 180 180 224 296 262C316 269 308 283 288 277C168 238 86 192 26 130C14 117 31 106 42 118Z" style="fill: var(--ag-ring-1, #7C9BFF);" opacity="0.74"/>
        </svg>

        <!-- Top-Right Dynamic Painted Brush Strokes -->
        <svg class="tele-ag-corner tele-ag-corner-tr" viewBox="0 0 480 340" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="teleAgBrushTR1" x1="480" y1="0" x2="50" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" style="stop-color: var(--ag-accent, #5B7CFA);"/>
              <stop offset="60%" style="stop-color: var(--ag-ring-1, #7C9BFF);"/>
              <stop offset="100%" style="stop-color: var(--ag-brush-soft, #B8CAFF);"/>
            </linearGradient>
          </defs>
          <path d="M500 -20H68C112 44 190 84 274 120C362 158 428 220 500 318V-20Z" fill="url(#teleAgBrushTR1)" opacity="0.91"/>
          <path class="tele-ag-dyn-fill" d="M500 -20H184C228 32 294 66 360 106C416 140 460 186 500 248V-20Z" style="fill: var(--ag-accent-deep, #8B5CF6);" opacity="0.85"/>
          <path class="tele-ag-dyn-fill" d="M432 232C372 172 286 128 172 90C152 84 160 69 180 75C298 114 386 160 448 220C460 232 443 244 432 232Z" style="fill: var(--ag-ring-1, #7C9BFF);" opacity="0.72"/>
        </svg>

        <!-- Bottom-Right Dynamic Painted Brush Strokes -->
        <svg class="tele-ag-corner tele-ag-corner-br" viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="teleAgBrushBR1" x1="480" y1="360" x2="40" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" style="stop-color: var(--ag-accent-deep, #8B5CF6);"/>
              <stop offset="55%" style="stop-color: var(--ag-accent, #5B7CFA);"/>
              <stop offset="100%" style="stop-color: var(--ag-brush-soft, #B8CAFF);"/>
            </linearGradient>
          </defs>
          <path d="M500 380H44C84 310 162 266 250 230C344 192 418 130 500 28V380Z" fill="url(#teleAgBrushBR1)" opacity="0.93"/>
          <path class="tele-ag-dyn-fill" d="M500 380H174C216 326 282 290 352 254C414 222 458 170 500 94V380Z" style="fill: var(--ag-accent, #5B7CFA);" opacity="0.86"/>
          <path class="tele-ag-dyn-fill" d="M426 138C362 200 270 246 150 284C128 291 120 277 140 269C256 226 342 180 410 118C424 105 440 124 426 138Z" style="fill: var(--ag-ring-1, #7C9BFF);" opacity="0.76"/>
        </svg>

        <!-- Soft Clouds -->
        ${cloudSvg('tele-ag-cloud-1')}
        ${cloudSvg('tele-ag-cloud-2')}
        ${cloudSvg('tele-ag-cloud-3')}
        ${cloudSvg('tele-ag-cloud-4')}
        ${cloudSvg('tele-ag-cloud-5')}
        ${cloudSvg('tele-ag-cloud-6')}
      </div>
    `;
  }

  function buildPaintedOrangeCircleSvg() {
    return `
      <svg class="tele-ag-orange-circle-svg" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="teleAgSunCore" cx="46%" cy="42%" r="58%">
            <stop offset="0%" style="stop-color: var(--ag-brush-soft, #B8CAFF);"/>
            <stop offset="56%" style="stop-color: var(--ag-accent, #5B7CFA);"/>
            <stop offset="100%" style="stop-color: var(--ag-accent-deep, #8B5CF6);"/>
          </radialGradient>
          <linearGradient id="teleAgSunRim" x1="60" y1="40" x2="440" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style="stop-color: var(--ag-ring-1, #7C9BFF);"/>
            <stop offset="50%" style="stop-color: var(--ag-accent, #5B7CFA);"/>
            <stop offset="100%" style="stop-color: var(--ag-ring-2, #8B5CF6);"/>
          </linearGradient>
        </defs>
        <circle class="tele-ag-dyn-stroke" cx="250" cy="250" r="226" style="stroke: var(--ag-ring-1, #7C9BFF);" stroke-width="5" stroke-linecap="round" stroke-dasharray="92 18 38 14 126 22" opacity="0.74"/>
        <circle cx="250" cy="250" r="218" stroke="url(#teleAgSunRim)" stroke-width="11" stroke-linecap="round" stroke-dasharray="168 14 64 12 195 16" opacity="0.88"/>
        <circle class="tele-ag-dyn-stroke" cx="250" cy="250" r="233" style="stroke: var(--ag-accent, #5B7CFA);" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="48 28 84 22 36 30" opacity="0.58"/>
        <circle cx="250" cy="250" r="208" fill="url(#teleAgSunCore)"/>
        <circle class="tele-ag-dyn-stroke" cx="250" cy="250" r="168" style="stroke: var(--ag-cloud-tint, #DCE6FF);" stroke-width="2" stroke-dasharray="44 18 22 14" opacity="0.52"/>
      </svg>
    `;
  }

  function buildPuffFallbackSvg() {
    return `
      <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="teleAgPuffFb" x1="14" y1="18" x2="114" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#6EC8FF"/>
            <stop offset="52%" stop-color="#A9A4FF"/>
            <stop offset="100%" stop-color="#FF9EC4"/>
          </linearGradient>
        </defs>
        <path d="M38 96H90C104.4 96 115 85.8 115 72.5C115 60.8 106.8 51.1 95.6 49.2C92.4 33.4 79.4 22 64 22C48.6 22 35.6 33.4 32.4 49.2C21.2 51.1 13 60.8 13 72.5C13 85.8 23.6 96 38 96Z" fill="url(#teleAgPuffFb)"/>
        <ellipse cx="39" cy="74" rx="7.5" ry="4.6" fill="#FF6FA5" opacity="0.48"/>
        <ellipse cx="89" cy="74" rx="7.5" ry="4.6" fill="#FF6FA5" opacity="0.48"/>
        <ellipse cx="51" cy="63" rx="6.8" ry="10.2" fill="#FFFFFF"/>
        <ellipse cx="52" cy="62.5" rx="4.5" ry="6.8" fill="#191D32"/>
        <circle cx="50.2" cy="58.8" r="2.1" fill="#FFFFFF"/>
        <ellipse cx="77" cy="63" rx="6.8" ry="10.2" fill="#FFFFFF"/>
        <ellipse cx="78" cy="62.5" rx="4.5" ry="6.8" fill="#191D32"/>
        <circle cx="76.2" cy="58.8" r="2.1" fill="#FFFFFF"/>
        <path d="M59.5 74.5Q64 78.8 68.5 74.5" stroke="#2D2A54" stroke-width="2.6" stroke-linecap="round"/>
      </svg>
    `;
  }

  function mountTeleMascotInto(container, { variant = 'puff', expression = 'wave', outfit = 'none', size = 128, interactive = false } = {}) {
    if (!container) return;
    if (root.TeleCore?.Mascot?.mountMascot) {
      root.TeleCore.Mascot.mountMascot(container, {
        variant,
        expression,
        outfit,
        size,
        eyeFollow: true,
        bounceOnClick: interactive,
        soundOnClick: interactive,
        cycleExpressionOnClick: interactive
      });
    } else {
      container.innerHTML = buildPuffFallbackSvg();
    }
  }

  function applyLoginMascotCssPalette(mascotEntry, overlayEl = null) {
    if (!mascotEntry?.palette || typeof document === 'undefined') return;
    const targets = [document.documentElement, overlayEl].filter(Boolean);
    for (const [varName, val] of Object.entries(mascotEntry.palette)) {
      for (const t of targets) {
        try { t.style.setProperty(varName, val); } catch {}
      }
    }
  }

  function readSavedLoginMascotIndexSync() {
    try {
      if (typeof localStorage !== 'undefined' && localStorage?.getItem) {
        const saved = String(localStorage.getItem(LOGIN_MASCOT_PREF_KEY) || '').trim().toLowerCase();
        const idx = LOGIN_MASCOT_ROSTER.findIndex((m) => m.id === saved);
        if (idx >= 0) return idx;
      }
    } catch {}
    return 0;
  }

  function persistSelectedLoginMascot(mascotId) {
    const clean = String(mascotId || '').trim().toLowerCase();
    if (!VALID_LOGIN_MASCOTS.has(clean)) return;
    try {
      if (typeof localStorage !== 'undefined' && localStorage?.setItem) {
        localStorage.setItem(LOGIN_MASCOT_PREF_KEY, clean);
      }
    } catch {}
    writeRawLocal({ [LOGIN_MASCOT_PREF_KEY]: clean }).catch(() => {});
  }

  async function readRememberedLogin() {
    const raw = await readRawLocal([REMEMBER_LOGIN_STORAGE_KEY]);
    const item = raw?.[REMEMBER_LOGIN_STORAGE_KEY];
    if (item && typeof item === 'object') {
      return {
        enabled: Boolean(item.enabled),
        identifier: String(item.identifier || '').trim()
      };
    }
    try {
      if (typeof localStorage !== 'undefined') {
        const parsed = JSON.parse(localStorage.getItem(REMEMBER_LOGIN_STORAGE_KEY) || 'null');
        if (parsed && typeof parsed === 'object') {
          return {
            enabled: Boolean(parsed.enabled),
            identifier: String(parsed.identifier || '').trim()
          };
        }
      }
    } catch {}
    return { enabled: true, identifier: '' };
  }

  async function saveRememberedLogin(enabled, identifier) {
    const payload = {
      enabled: Boolean(enabled),
      identifier: enabled ? String(identifier || '').trim() : '',
      updatedAtMs: Date.now()
    };
    await writeRawLocal({ [REMEMBER_LOGIN_STORAGE_KEY]: payload });
    try {
      if (typeof localStorage !== 'undefined') {
        if (enabled) {
          localStorage.setItem(REMEMBER_LOGIN_STORAGE_KEY, JSON.stringify(payload));
        } else {
          localStorage.removeItem(REMEMBER_LOGIN_STORAGE_KEY);
        }
      }
    } catch {}
  }

  function stripSkipGateUrlParamSync() {
    try {
      if (typeof window !== 'undefined' && window.location?.search && window.history?.replaceState) {
        const u = new URL(window.location.href);
        if (u.searchParams.has('skipGate')) {
          u.searchParams.delete('skipGate');
          window.history.replaceState(window.history.state, '', u.toString());
        }
      }
    } catch {}
  }

  async function forceLockAuthGateNow(reasonMsg = '') {
    authGeneration += 1;
    purgeWindowSessionMirrorsSync();
    setWindowExplicitLogoutFlagSync(true);
    stripSkipGateUrlParamSync();
    if (typeof document === 'undefined' || !document.body) {
      return { locked: false };
    }
    if (!activeAuthGateController) {
      await mountAuthGate({});
    }
    if (activeAuthGateController && typeof activeAuthGateController.forceLock === 'function') {
      activeAuthGateController.forceLock(reasonMsg);
      return { locked: true };
    }
    document.body.classList.add('tele-auth-locked');
    document.getElementById('teleHardAuthGateOverlay')?.classList.remove('hidden');
    return { locked: true };
  }

  async function mountAuthGate({ onAuthenticated = null, onLoggedOut = null } = {}) {
    if (typeof document === 'undefined' || !document.body) {
      return { loggedIn: false };
    }
    injectHardAuthGateStyles();

    const isPopupView = Boolean(
      (typeof location !== 'undefined' && String(location.pathname || '').endsWith('/popup.html')) ||
      document.querySelector('.popup-shell')
    );
    if (isPopupView) {
      document.body.classList.add('tele-is-extension-popup');
    }

    let overlay = document.getElementById('teleHardAuthGateOverlay');
    let currentMode = 'login';
    let lastKnownUserId = '';
    let heroIndex = readSavedLoginMascotIndexSync();
    let userPickedMascotOnGate = false;

    const eyeOpenSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`;
    const eyeOffSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>`;

    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'teleHardAuthGateOverlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-labelledby', 'teleAgHeading');

      overlay.innerHTML = `
        ${buildLoginDecorSvgMarkup()}
        <div class="tele-ag-split">
          <div class="tele-ag-left">
            <div class="tele-ag-mascot-stage" id="teleAgMascotStage">
              ${buildPaintedOrangeCircleSvg()}
              <div class="tele-ag-hero-center">
                <div class="tele-ag-hero-mount" id="teleAgHeroMascotMount"></div>
                <div class="tele-ag-hero-pill" id="teleAgHeroLabel">Puff · Mây Mơ Màng</div>
              </div>
              <div class="tele-ag-orbit-ring" id="teleAgOrbitRing">
                <button type="button" class="tele-ag-orbit-item tele-ag-orbit-0" data-orbit-slot="0" aria-label="Chọn linh thú 1"><span class="tele-ag-orbit-counter"></span></button>
                <button type="button" class="tele-ag-orbit-item tele-ag-orbit-1" data-orbit-slot="1" aria-label="Chọn linh thú 2"><span class="tele-ag-orbit-counter"></span></button>
                <button type="button" class="tele-ag-orbit-item tele-ag-orbit-2" data-orbit-slot="2" aria-label="Chọn linh thú 3"><span class="tele-ag-orbit-counter"></span></button>
                <button type="button" class="tele-ag-orbit-item tele-ag-orbit-3" data-orbit-slot="3" aria-label="Chọn linh thú 4"><span class="tele-ag-orbit-counter"></span></button>
                <button type="button" class="tele-ag-orbit-item tele-ag-orbit-4" data-orbit-slot="4" aria-label="Chọn linh thú 5"><span class="tele-ag-orbit-counter"></span></button>
              </div>
            </div>

            <div class="tele-ag-mobile-strip" id="teleAgMobileStrip">
              ${LOGIN_MASCOT_ROSTER.map((m, idx) => `<button type="button" class="tele-ag-mobile-chip${idx === heroIndex ? ' active' : ''}" data-mobile-mascot-idx="${idx}" title="${m.label}" aria-label="${m.label}"></button>`).join('')}
            </div>
          </div>

          <div class="tele-ag-right">
            <div class="tele-ag-card">
              <div class="tele-ag-card-header">
                <div class="tele-ag-brand-logo" id="teleAgCardMascotMount"></div>
                <div class="tele-ag-brand-pill" id="teleAgBrandPill">
                  <span class="tele-ag-brand-dot" aria-hidden="true"></span>
                  <span class="tele-ag-brand-name">Tele Language</span>
                  <span class="tele-ag-brand-ver">&middot; v1.2</span>
                </div>
                <h2 class="tele-ag-title" id="teleAgHeading">Welcome Back</h2>
                <p class="tele-ag-sub" id="teleAgSubtitle">Log in to continue your journey</p>
              </div>

              <form id="teleAgForm" class="tele-ag-form" autocomplete="on">
                <div class="tele-ag-input-pill">
                  <span class="tele-ag-lead-icon">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect width="20" height="16" x="2" y="4" rx="3"/>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                  </span>
                  <input id="teleAgIdentInput" class="tele-ag-input" type="text" autocomplete="username" placeholder="Email or Username" aria-label="Email or Username" required />
                </div>

                <div class="tele-ag-input-pill">
                  <span class="tele-ag-lead-icon">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </span>
                  <input id="teleAgPassInput" class="tele-ag-input tele-ag-input-has-trail" type="password" autocomplete="current-password" placeholder="Password" aria-label="Password" required />
                  <button type="button" class="tele-ag-eye-btn" id="teleAgTogglePassBtn" title="Show or hide password" aria-label="Show password">${eyeOpenSvg}</button>
                </div>

                <div class="tele-ag-row-meta">
                  <label class="tele-ag-remember" for="teleAgRememberChk">
                    <input type="checkbox" id="teleAgRememberChk" class="tele-ag-checkbox" />
                    <span>Remember me</span>
                  </label>
                </div>

                <div id="teleAgFeedback" class="tele-ag-msg" role="status" aria-live="polite"></div>

                <button type="submit" class="tele-ag-submit" id="teleAgSubmitBtn">Log In &rarr;</button>
              </form>

              <div class="tele-ag-footer">
                <span id="teleAgFooterPrompt">Don't have an account?</span>
                <button type="button" class="tele-ag-switch-btn" id="teleAgSwitchModeBtn">Sign Up</button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      const heroMount = overlay.querySelector('#teleAgHeroMascotMount');
      const heroLabelEl = overlay.querySelector('#teleAgHeroLabel');
      const cardMascotMount = overlay.querySelector('#teleAgCardMascotMount');
      const orbitBtns = Array.from(overlay.querySelectorAll('[data-orbit-slot]'));
      const mobileChips = Array.from(overlay.querySelectorAll('[data-mobile-mascot-idx]'));

      const headingEl = overlay.querySelector('#teleAgHeading');
      const subtitleEl = overlay.querySelector('#teleAgSubtitle');
      const submitBtn = overlay.querySelector('#teleAgSubmitBtn');
      const identInp = overlay.querySelector('#teleAgIdentInput');
      const passInp = overlay.querySelector('#teleAgPassInput');
      const eyeBtn = overlay.querySelector('#teleAgTogglePassBtn');
      const rememberChk = overlay.querySelector('#teleAgRememberChk');
      const feedbackEl = overlay.querySelector('#teleAgFeedback');
      const formEl = overlay.querySelector('#teleAgForm');
      const footerPromptEl = overlay.querySelector('#teleAgFooterPrompt');
      const switchModeBtn = overlay.querySelector('#teleAgSwitchModeBtn');

      let isTypingSecretPassword = false;

      const renderCardHeaderMascot = () => {
        const heroItem = LOGIN_MASCOT_ROSTER[heroIndex] || LOGIN_MASCOT_ROSTER[0];
        const cardExpr = isTypingSecretPassword ? 'sleeping' : 'wave';
        mountTeleMascotInto(cardMascotMount, {
          variant: heroItem.id,
          expression: cardExpr,
          outfit: 'none',
          size: 46,
          interactive: true
        });
      };

      const renderAllMascots = (withChime = false) => {
        const heroItem = LOGIN_MASCOT_ROSTER[heroIndex] || LOGIN_MASCOT_ROSTER[0];
        applyLoginMascotCssPalette(heroItem, overlay);
        overlay.setAttribute('data-ag-mascot', heroItem.id);
        mountTeleMascotInto(heroMount, {
          variant: heroItem.id,
          expression: heroItem.expr,
          outfit: heroItem.outfit,
          size: 210,
          interactive: true
        });
        if (heroLabelEl) {
          heroLabelEl.textContent = heroItem.label;
        }
        if (withChime && root.TeleCore?.Mascot?.triggerSquishBounce) {
          root.TeleCore.Mascot.triggerSquishBounce(heroMount, heroItem.id, true);
        }

        const others = LOGIN_MASCOT_ROSTER
          .map((item, idx) => ({ item, idx }))
          .filter((entry) => entry.idx !== heroIndex);

        orbitBtns.forEach((btn, slotIdx) => {
          const target = others[slotIdx];
          if (!target) return;
          btn.dataset.rosterIdx = String(target.idx);
          btn.title = `${target.item.label} — Nhấn để đưa vào tâm điểm & đổi màu giao diện`;
          btn.setAttribute('aria-label', target.item.label);
          const counterSlot = btn.querySelector('.tele-ag-orbit-counter') || btn;
          mountTeleMascotInto(counterSlot, {
            variant: target.item.id,
            expression: target.item.expr,
            outfit: target.item.outfit,
            size: 86,
            interactive: false
          });
        });

        mobileChips.forEach((chip, idx) => {
          chip.classList.toggle('active', idx === heroIndex);
          if (!chip.__mountedOnce) {
            chip.__mountedOnce = true;
            const m = LOGIN_MASCOT_ROSTER[idx];
            mountTeleMascotInto(chip, {
              variant: m.id,
              expression: m.expr,
              outfit: 'none',
              size: 34,
              interactive: false
            });
          }
        });

        renderCardHeaderMascot();
      };

      overlay.__syncGateMascotById = (mId) => {
        const foundIdx = LOGIN_MASCOT_ROSTER.findIndex((m) => m.id === mId);
        if (foundIdx >= 0 && foundIdx !== heroIndex) {
          heroIndex = foundIdx;
          renderAllMascots(false);
        } else {
          applyLoginMascotCssPalette(LOGIN_MASCOT_ROSTER[heroIndex] || LOGIN_MASCOT_ROSTER[0], overlay);
        }
      };

      renderAllMascots(false);

      readRawLocal([LOGIN_MASCOT_PREF_KEY, 'deskCustomization']).then((st) => {
        if (userPickedMascotOnGate) return;
        const candidate = String(
          st?.[LOGIN_MASCOT_PREF_KEY] || st?.deskCustomization?.mascotOverride || ''
        ).trim().toLowerCase();
        if (VALID_LOGIN_MASCOTS.has(candidate)) {
          overlay.__syncGateMascotById?.(candidate);
        }
      }).catch(() => {});

      orbitBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextIdx = Number(btn.dataset.rosterIdx);
          if (Number.isFinite(nextIdx) && nextIdx >= 0 && nextIdx < LOGIN_MASCOT_ROSTER.length) {
            heroIndex = nextIdx;
            userPickedMascotOnGate = true;
            persistSelectedLoginMascot(LOGIN_MASCOT_ROSTER[heroIndex].id);
            renderAllMascots(true);
          }
        });
      });

      mobileChips.forEach((chip) => {
        chip.addEventListener('click', () => {
          const nextIdx = Number(chip.dataset.mobileMascotIdx);
          if (Number.isFinite(nextIdx) && nextIdx >= 0 && nextIdx < LOGIN_MASCOT_ROSTER.length) {
            heroIndex = nextIdx;
            userPickedMascotOnGate = true;
            persistSelectedLoginMascot(LOGIN_MASCOT_ROSTER[heroIndex].id);
            renderAllMascots(true);
          }
        });
      });

      // Shy closed-eyes reaction when typing hidden password!
      passInp?.addEventListener('focus', () => {
        if (passInp.type === 'password') {
          isTypingSecretPassword = true;
          renderCardHeaderMascot();
        }
      });
      passInp?.addEventListener('blur', () => {
        if (isTypingSecretPassword) {
          isTypingSecretPassword = false;
          renderCardHeaderMascot();
        }
      });

      if (rememberChk) {
        rememberChk.checked = true;
      }

      const setDisabledSafe = (btnEl, isDisabled) => {
        if (!btnEl) return;
        const flag = Boolean(isDisabled);
        btnEl.disabled = flag;
        if (!flag) btnEl.removeAttribute('disabled');
      };

      const showFeedback = (text, isOk = false) => {
        if (!feedbackEl) return;
        if (!text) {
          feedbackEl.className = 'tele-ag-msg';
          feedbackEl.textContent = '';
          return;
        }
        feedbackEl.className = `tele-ag-msg ${isOk ? 'ok' : 'error'}`;
        feedbackEl.textContent = text;
      };

      const setMode = (mode) => {
        currentMode = mode === 'signup' ? 'signup' : 'login';
        if (headingEl) {
          headingEl.textContent = currentMode === 'signup' ? 'Create Account' : 'Welcome Back';
        }
        if (subtitleEl) {
          subtitleEl.textContent = currentMode === 'signup'
            ? 'Sign up to start your journey'
            : 'Log in to continue your journey';
        }
        if (passInp) {
          passInp.setAttribute('autocomplete', currentMode === 'signup' ? 'new-password' : 'current-password');
          passInp.setAttribute('placeholder', currentMode === 'signup' ? 'Password (min. 6 characters)' : 'Password');
        }
        if (submitBtn) {
          submitBtn.textContent = currentMode === 'signup' ? 'Sign Up →' : 'Log In →';
        }
        if (footerPromptEl) {
          footerPromptEl.textContent = currentMode === 'signup'
            ? 'Already have an account?'
            : "Don't have an account?";
        }
        if (switchModeBtn) {
          switchModeBtn.textContent = currentMode === 'signup' ? 'Log In' : 'Sign Up';
        }
        showFeedback('');
      };

      switchModeBtn?.addEventListener('click', () => {
        setMode(currentMode === 'login' ? 'signup' : 'login');
        identInp?.focus?.();
      });

      eyeBtn?.addEventListener('click', () => {
        const isPwd = passInp.type === 'password';
        passInp.type = isPwd ? 'text' : 'password';
        eyeBtn.innerHTML = isPwd ? eyeOffSvg : eyeOpenSvg;
        eyeBtn.setAttribute('aria-label', isPwd ? 'Hide password' : 'Show password');
        isTypingSecretPassword = !isPwd && document.activeElement === passInp;
        renderCardHeaderMascot();
      });

      formEl?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const identifier = identInp.value.trim();
        const password = passInp.value;
        const rememberEnabled = Boolean(rememberChk?.checked);
        const selectedMascotId = (LOGIN_MASCOT_ROSTER[heroIndex] || LOGIN_MASCOT_ROSTER[0]).id;
        persistSelectedLoginMascot(selectedMascotId);
        isSigningOut = false;
        setWindowExplicitLogoutFlagSync(false);

        showFeedback('');
        setDisabledSafe(submitBtn, true);
        submitBtn.textContent = currentMode === 'signup'
          ? 'Creating account...'
          : 'Logging in...';

        try {
          let res = null;
          if (root.TeleCore?.Storage?.safeSendMessage) {
            res = await root.TeleCore.Storage.safeSendMessage({
              type: currentMode === 'signup' ? 'CLOUD_AUTH_SIGNUP' : 'CLOUD_AUTH_LOGIN',
              identifier,
              password,
              preferredMascot: selectedMascotId,
              userPickedMascot: userPickedMascotOnGate
            }, 25000);
          }
          if (!res || res.errorCategory === 'NetworkError') {
            res = currentMode === 'signup'
              ? await signUp(identifier, password, { preferredMascot: selectedMascotId, userPickedMascot: userPickedMascotOnGate })
              : await signIn(identifier, password, { preferredMascot: selectedMascotId, userPickedMascot: userPickedMascotOnGate });
          }

          if (!res?.ok) {
            showFeedback(res?.error || 'Unable to authenticate. Please verify your credentials.', false);
            return;
          }

          setWindowExplicitLogoutFlagSync(false);
          await saveRememberedLogin(rememberEnabled, identifier);
          showFeedback(res.message || 'Signed in!', true);
          passInp.value = '';
          const freshStatus = await getAccountStatus();
          if (freshStatus.loggedIn) {
            lastKnownUserId = freshStatus.userId;
            unlockUi(freshStatus);
          }
        } finally {
          setDisabledSafe(submitBtn, false);
          submitBtn.textContent = currentMode === 'signup'
            ? 'Sign Up →'
            : 'Log In →';
        }
      });
    }

    async function hydrateRememberedField() {
      const rem = await readRememberedLogin();
      const identInp = overlay.querySelector('#teleAgIdentInput');
      const rememberChk = overlay.querySelector('#teleAgRememberChk');
      if (rememberChk) {
        rememberChk.checked = Boolean(rem.enabled);
        if (!rem.enabled) rememberChk.removeAttribute('checked');
      }
      if (identInp && rem.enabled && rem.identifier && !identInp.value) {
        identInp.value = rem.identifier;
      }
    }

    function lockUi(reasonMsg = '') {
      stripSkipGateUrlParamSync();
      const activeHero = LOGIN_MASCOT_ROSTER[heroIndex] || LOGIN_MASCOT_ROSTER[0];
      applyLoginMascotCssPalette(activeHero, overlay);
      document.body.classList.add('tele-auth-locked');
      overlay.classList.remove('hidden');
      const passInp = overlay.querySelector('#teleAgPassInput');
      if (passInp) passInp.value = '';
      const feedbackEl = overlay.querySelector('#teleAgFeedback');
      if (feedbackEl) {
        if (reasonMsg) {
          feedbackEl.className = 'tele-ag-msg error';
          feedbackEl.textContent = reasonMsg;
        } else {
          feedbackEl.className = 'tele-ag-msg';
          feedbackEl.textContent = '';
        }
      }
      hydrateRememberedField().finally(() => {
        setTimeout(() => {
          const identInp = overlay.querySelector('#teleAgIdentInput');
          const pInp = overlay.querySelector('#teleAgPassInput');
          if (identInp?.value) {
            pInp?.focus?.();
          } else {
            identInp?.focus?.();
          }
        }, 60);
      });
    }

    function unlockUi(statusObj) {
      setWindowExplicitLogoutFlagSync(false);
      document.body.classList.remove('tele-auth-locked');
      overlay.classList.add('hidden');
      if (typeof onAuthenticated === 'function') {
        try { onAuthenticated(statusObj); } catch {}
      }
    }

    activeAuthGateController = {
      forceLock: (reasonMsg = '') => {
        const hadUser = Boolean(lastKnownUserId);
        lastKnownUserId = '';
        lockUi(reasonMsg);
        if (hadUser && typeof onLoggedOut === 'function') {
          try { onLoggedOut(); } catch {}
        }
      },
      unlock: (statusObj) => unlockUi(statusObj)
    };

    bindSlidingActivityTracker();
    const status = await getAccountStatus();
    if (status.loggedIn) {
      setWindowExplicitLogoutFlagSync(false);
      touchSessionActivity(false).catch(() => {});
      lastKnownUserId = status.userId;
      document.body.classList.remove('tele-auth-locked');
      overlay.classList.add('hidden');
    } else {
      lockUi(status.needsReauth ? 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' : '');
    }

    if (typeof chrome !== 'undefined' && chrome.storage?.onChanged && !overlay.__teleAuthWatcherBound) {
      overlay.__teleAuthWatcherBound = true;
      chrome.storage.onChanged.addListener(async (changes, area) => {
        if (area !== 'local') return;
        if (
          !(AUTH_STORAGE_KEY in changes) &&
          !(SYNC_STATUS_STORAGE_KEY in changes) &&
          !(EXPLICIT_LOGOUT_STORAGE_KEY in changes) &&
          !(EXPLICIT_LOGOUT_PROP_KEY in changes)
        ) {
          return;
        }

        if (
          changes[EXPLICIT_LOGOUT_PROP_KEY]?.newValue === true ||
          changes[EXPLICIT_LOGOUT_STORAGE_KEY]?.newValue === true ||
          changes[SYNC_STATUS_STORAGE_KEY]?.newValue?.explicitlyLoggedOut === true ||
          changes[SYNC_STATUS_STORAGE_KEY]?.newValue?.state === 'logged_out'
        ) {
          authGeneration += 1;
          purgeWindowSessionMirrorsSync();
          setWindowExplicitLogoutFlagSync(true);
          const hadUser = Boolean(lastKnownUserId);
          lastKnownUserId = '';
          lockUi('');
          if (hadUser && typeof onLoggedOut === 'function') {
            try { onLoggedOut(); } catch {}
          }
          return;
        }

        const nextStatus = await getAccountStatus();
        if (!nextStatus.loggedIn) {
          purgeWindowSessionMirrorsSync();
          const hadUser = Boolean(lastKnownUserId);
          lastKnownUserId = '';
          lockUi(nextStatus.needsReauth ? 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' : '');
          if (hadUser && typeof onLoggedOut === 'function') {
            try { onLoggedOut(); } catch {}
          }
        } else if (nextStatus.userId !== lastKnownUserId) {
          lastKnownUserId = nextStatus.userId;
          unlockUi(nextStatus);
        }
      });

      if (chrome.runtime?.onMessage) {
        chrome.runtime.onMessage.addListener((msg) => {
          if (msg?.type !== 'AUTH_STATE_CHANGED') return false;
          void (async () => {
            if (msg.loggedIn === false) {
              authGeneration += 1;
              purgeWindowSessionMirrorsSync();
              setWindowExplicitLogoutFlagSync(true);
              const hadUser = Boolean(lastKnownUserId);
              lastKnownUserId = '';
              lockUi('');
              if (hadUser && typeof onLoggedOut === 'function') {
                try { onLoggedOut(); } catch {}
              }
            } else if (msg.loggedIn === true) {
              setWindowExplicitLogoutFlagSync(false);
              const stNow = await getAccountStatus();
              if (stNow.loggedIn && stNow.userId !== lastKnownUserId) {
                lastKnownUserId = stNow.userId;
                unlockUi(stNow);
              }
            }
          })();
          return false;
        });
      }
    }

    return status;
  }


  root.TeleCore.AccountSync = {
    AUTH_STORAGE_KEY,
    SESSION_MIRROR_SYNC_KEY,
    LAST_CACHED_USER_KEY,
    EXPLICIT_LOGOUT_STORAGE_KEY,
    EXPLICIT_LOGOUT_PROP_KEY,
    LOGIN_MASCOT_PREF_KEY,
    LOGIN_MASCOT_ROSTER,
    INACTIVITY_LIMIT_MS,
    SYNC_STATUS_STORAGE_KEY,
    TOMBSTONE_STORAGE_KEY,
    CLOUD_SYNC_ALARM,
    CLOUD_SYNC_KEYS,
    isSessionObjectAuthenticated,
    normalizeIdentifier,
    validatePassword,
    getAccountStatus,
    getValidSession,
    ensureValidSessionMutexLocal,
    touchSessionActivity,
    restoreSessionFromMirrorIfMissing,
    expireSessionKeepLocalAndCloudData,
    wipeAllAccountDataLocal,
    buildCleanIsolatedWorkspace,
    hydrateAccountFromCloudStrict,
    signUp,
    signIn,
    signOut,
    pushToCloudNow,
    syncTwoWayNow,
    smartMergeStudyPayloads,
    isApplyingRemoteSync,
    hasWatchedStorageChange,
    scheduleDebouncedPush,
    purgeWindowSessionMirrorsSync,
    prepareUiForLogout,
    forceLockAuthGateNow,
    mountAuthGate
  };

  if (typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
    try {
      chrome.runtime.onMessage.addListener((msg) => {
        if (msg?.type === 'AUTH_STATE_CHANGED' && msg.loggedIn === false) {
          authGeneration += 1;
          purgeWindowSessionMirrorsSync();
          setWindowExplicitLogoutFlagSync(true);
        }
      });
    } catch {}
  }
})();
