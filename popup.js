/*! Tele Language v5.6.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
document.addEventListener('DOMContentLoaded', async () => {
  if (!TeleCore?.CopyrightGuard?.enforceRuntimeSeal || !(await TeleCore.CopyrightGuard.enforceRuntimeSeal())) return;

  const DEFAULT_SHORTCUTS = {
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

  const SWATCH_HEX_MAP = {
    emerald: '#6EE7B7',
    teal: '#26C6B9',
    amber: '#FBBF24',
    purple: '#FB7185',
    sky: '#38BDF8'
  };

  const popupMascotMount = document.getElementById('popupMascotMount');
  const popupBrandHomeBtn = document.getElementById('popupBrandHomeBtn');
  const popupOpenSidePanelBtn = document.getElementById('popupOpenSidePanelBtn');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const extensionEnabledToggle = document.getElementById('extensionEnabledToggle');
  const masterSwitchLabel = document.getElementById('masterSwitchLabel');
  const mainBodyWrap = document.getElementById('mainBodyWrap');
  const pageModePill = document.getElementById('pageModePill');
  const adaptiveBandPill = document.getElementById('adaptiveBandPill');
  const popupLevelVal = document.getElementById('popupLevelVal');
  const popupXpVal = document.getElementById('popupXpVal');
  const miniStreakPill = document.getElementById('miniStreakPill');
  const dueTodayCount = document.getElementById('dueTodayCount');
  const dueTodayCard = document.getElementById('dueTodayCard');
  const startDailySessionBtn = document.getElementById('startDailySessionBtn');
  const primaryCtaLabel = document.getElementById('primaryCtaLabel');
  const sessionStepCounter = document.getElementById('sessionStepCounter');
  const stepDots = document.querySelectorAll('#popupStepBar .step-dot');
  const sancJumpPills = document.querySelectorAll('.sanc-jump-pill');
  const dockBtns = document.querySelectorAll('.dock-btn');
  const tabViews = document.querySelectorAll('.tab-view');
  const cefrBtns = document.querySelectorAll('#popupCefrGroup .cefr-pill');
  const featureInputs = document.querySelectorAll('input[data-feature]');
  const kbdChunking = document.getElementById('kbdChunking');
  const subStatusChip = document.getElementById('subStatusChip');
  const popupSubTrackSelect = document.getElementById('popupSubTrackSelect');
  const popupSubExportModeSelect = document.getElementById('popupSubExportModeSelect');
  const dualSubExportCheck = document.getElementById('dualSubExportCheck');
  const dlBtns = document.querySelectorAll('.dl-btn[data-fmt]');
  const popupQuickSubDlBtn = document.getElementById('popupQuickSubDlBtn');
  const popupBilingualWebBtn = document.getElementById('popupBilingualWebBtn');
  const popupAiDigestBtn = document.getElementById('popupAiDigestBtn');
  const subDlStatusMsg = document.getElementById('subDlStatusMsg');
  const stylerSubDlFeedback = document.getElementById('stylerSubDlFeedback');
  const popupTargetLangSelect = document.getElementById('popupTargetLangSelect');

  const popupPreviewStage = document.getElementById('popupPreviewStage');
  const togglePreviewSceneBtn = document.getElementById('togglePreviewSceneBtn');
  const liveSubPreviewBox = document.getElementById('liveSubPreviewBox');
  const cinemaPresetBtns = document.querySelectorAll('.cinema-preset-btn');
  const popEnColorPicker = document.getElementById('popEnColorPicker');
  const popViColorPicker = document.getElementById('popViColorPicker');
  const popHlColorPicker = document.getElementById('popHlColorPicker');
  const popDictColorPicker = document.getElementById('popDictColorPicker');
  const popBoxBgPicker = document.getElementById('popBoxBgPicker');
  const popEdgeModeSelect = document.getElementById('popEdgeModeSelect');
  const popFontFamilySelect = document.getElementById('popFontFamilySelect');
  const popOffsetRange = document.getElementById('popOffsetRange');
  const popOffsetVal = document.getElementById('popOffsetVal');
  const subFontSizeRange = document.getElementById('subFontSizeRange');
  const subFontSizeVal = document.getElementById('subFontSizeVal');
  const subBgOpacityRange = document.getElementById('subBgOpacityRange');
  const subBgOpacityVal = document.getElementById('subBgOpacityVal');
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const videoSpeedSelect = document.getElementById('videoSpeedSelect');
  const resetStylerBtn = document.getElementById('resetStylerBtn');
  const popupAutoPauseSuggestToggle = document.getElementById('popupAutoPauseSuggestToggle');

  // Cloud Account & Sync Controls in Popup
  const healthCloudPill = document.getElementById('healthCloudPill');
  const popupCloudStateBadge = document.getElementById('popupCloudStateBadge');
  const popupCloudUnconfiguredNote = document.getElementById('popupCloudUnconfiguredNote');
  const popupCloudAuthFormWrap = document.getElementById('popupCloudAuthFormWrap');
  const popupCloudLoggedWrap = document.getElementById('popupCloudLoggedWrap');
  const popupCloudIdInput = document.getElementById('popupCloudIdInput');
  const popupCloudPwdInput = document.getElementById('popupCloudPwdInput');
  const popupCloudTogglePwdBtn = document.getElementById('popupCloudTogglePwdBtn');
  const popupCloudLoginBtn = document.getElementById('popupCloudLoginBtn');
  const popupCloudSignupBtn = document.getElementById('popupCloudSignupBtn');
  const popupCloudAvatar = document.getElementById('popupCloudAvatar');
  const popupCloudUserName = document.getElementById('popupCloudUserName');
  const popupCloudSyncMeta = document.getElementById('popupCloudSyncMeta');
  const popupCloudSyncNowBtn = document.getElementById('popupCloudSyncNowBtn');
  const popupCloudLogoutBtn = document.getElementById('popupCloudLogoutBtn');
  const popupCloudFeedback = document.getElementById('popupCloudFeedback');

  // Theme & Backdrop Controls in Popup Settings
  const popupWorldThemeSelect = document.getElementById('popupWorldThemeSelect');
  const popupBgPresetSelect = document.getElementById('popupBgPresetSelect');
  const popupBackdropBlurRange = document.getElementById('popupBackdropBlurRange');
  const popupBackdropBlurVal = document.getElementById('popupBackdropBlurVal');
  const popupBackdropDimRange = document.getElementById('popupBackdropDimRange');
  const popupBackdropDimVal = document.getElementById('popupBackdropDimVal');
  const popupOpenDeskStudioBtn = document.getElementById('popupOpenDeskStudioBtn');

  const aiProviderSelect = document.getElementById('aiProviderSelect');
  const aiModelInput = document.getElementById('aiModelInput');
  const openaiBaseGroup = document.getElementById('openaiBaseGroup');
  const aiBaseUrlInput = document.getElementById('aiBaseUrlInput');
  const aiApiKeyInput = document.getElementById('aiApiKeyInput');
  const toggleKeyBtn = document.getElementById('toggleKeyBtn');
  const saveAiBtn = document.getElementById('saveAiBtn');
  const testAiBtn = document.getElementById('testAiBtn');
  const aiConnStatus = document.getElementById('aiConnStatus');
  const scBindBtns = document.querySelectorAll('.sc-bind-btn');
  const resetShortcutsBtn = document.getElementById('resetShortcutsBtn');
  const cacheStatsText = document.getElementById('cacheStatsText');
  const clearCacheBtn = document.getElementById('clearCacheBtn');
  const popupExportJsonBtn = document.getElementById('popupExportJsonBtn');
  const popupExportCsvBtn = document.getElementById('popupExportCsvBtn');
  const popupImportBtn = document.getElementById('popupImportBtn');
  const popupImportInput = document.getElementById('popupImportInput');
  const copyDevEmailBtn = document.getElementById('copyDevEmailBtn');

  let recordingScBtn = null;
  let customShortcuts = { ...DEFAULT_SHORTCUTS };
  let currentThemeMode = 'light';
  let vocabList = [];
  let studyActivityDays = {};
  let studyTimeStatsCache = null;
  let userProfile = TeleCore.Schema.createDefaultLearningProfile();
  let dailySession = TeleCore.Schema.createDailyStudySession();
  let deskConfig = TeleCore.Schema.createDefaultDeskCustomization();
  let subConfig = TeleCore.Schema.createDefaultSubtitleStyleConfig();
  let smartTimer = TeleCore.Schema.createDefaultSmartTimerState();
  let popupTimerTickId = null;
  let transientMascotExpression = '';

  const popupTimerPhasePill = document.getElementById('popupTimerPhasePill');
  const popupTimerClockVal = document.getElementById('popupTimerClockVal');
  const popupStudyMinsInput = document.getElementById('popupStudyMinsInput');
  const popupRestMinsInput = document.getElementById('popupRestMinsInput');
  const popupTimerToggleBtn = document.getElementById('popupTimerToggleBtn');
  const popupTimerResetBtn = document.getElementById('popupTimerResetBtn');
  const popupTimerMuteBtn = document.getElementById('popupTimerMuteBtn');
  const popupTimerTestChimeBtn = document.getElementById('popupTimerTestChimeBtn');
  const popupTimerNoticeText = document.getElementById('popupTimerNoticeText');

  function computeLiveTimerRemainingSec(st = smartTimer) {
    if (!st) return 900;
    if (st.running && Number(st.endTimeMs) > 0) {
      return Math.max(0, Math.ceil((Number(st.endTimeMs) - Date.now()) / 1000));
    }
    return Math.max(0, Math.round(Number(st.remainingSeconds) || (st.phase === 'rest' ? (st.restMinutes || 5) * 60 : (st.studyMinutes || 15) * 60)));
  }

  function formatTimerMMSS(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  }

  function renderPopupSmartTimerUI() {
    if (!popupTimerClockVal) return;
    const remSec = computeLiveTimerRemainingSec(smartTimer);
    popupTimerClockVal.textContent = formatTimerMMSS(remSec);
    const isRest = smartTimer.phase === 'rest';
    if (popupTimerPhasePill) {
      popupTimerPhasePill.textContent = isRest ? '🌙 Nghỉ ngơi' : '📚 Phiên học';
      popupTimerPhasePill.style.color = isRest ? '#F59E0B' : 'var(--teal)';
    }
    if (popupStudyMinsInput && document.activeElement !== popupStudyMinsInput) {
      popupStudyMinsInput.value = String(smartTimer.studyMinutes || 15);
    }
    if (popupRestMinsInput && document.activeElement !== popupRestMinsInput) {
      popupRestMinsInput.value = String(smartTimer.restMinutes || 5);
    }
    if (popupTimerToggleBtn) {
      popupTimerToggleBtn.textContent = smartTimer.running ? '⏸ Tạm dừng' : '▶ Bắt đầu';
    }
    if (popupTimerMuteBtn) {
      popupTimerMuteBtn.textContent = smartTimer.muted ? '🔇' : '🔔';
      popupTimerMuteBtn.title = smartTimer.muted ? 'Đang tắt chuông (Bấm để bật)' : 'Đang bật chuông (Bấm để tắt)';
    }
  }

  function syncPopupTimerInterval() {
    if (popupTimerTickId) {
      clearInterval(popupTimerTickId);
      popupTimerTickId = null;
    }
    if (smartTimer?.running) {
      popupTimerTickId = setInterval(() => {
        renderPopupSmartTimerUI();
      }, 500);
    }
  }

  function getIsoDateStr(d = new Date()) {
    return TeleCore.Schema.getTodayIsoKey(d);
  }

  function formatRelativeSyncTime(tsMs) {
    const ms = Number(tsMs) || 0;
    if (!ms) return 'Chưa đồng bộ lần nào';
    const diffSec = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (diffSec < 10) return 'Vừa xong';
    if (diffSec < 60) return `${diffSec} giây trước`;
    const diffMin = Math.round(diffSec / 60);
    if (diffMin < 60) return `${diffMin} phút trước`;
    const d = new Date(ms);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} ${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  async function refreshCloudAccountUI() {
    const status = await TeleCore.AccountSync?.getAccountStatus?.();
    if (!status) return;

    if (!status.configured) {
      popupCloudUnconfiguredNote?.classList.remove('hidden');
      popupCloudAuthFormWrap?.classList.remove('hidden');
      popupCloudLoggedWrap?.classList.add('hidden');
      if (popupCloudStateBadge) {
        popupCloudStateBadge.textContent = 'Lưu cục bộ / .JSON';
        popupCloudStateBadge.className = 'cloud-state-pill warn';
      }
      if (healthCloudPill) {
        healthCloudPill.textContent = '💾 Sao lưu .JSON';
        healthCloudPill.className = 'health-chip subtle';
      }
      return;
    }

    popupCloudUnconfiguredNote?.classList.add('hidden');

    if (status.loggedIn) {
      popupCloudAuthFormWrap?.classList.add('hidden');
      popupCloudLoggedWrap?.classList.remove('hidden');
      const handleText = status.isVirtualEmail
        ? `@${status.displayUsername || status.username}`
        : (status.email || status.displayUsername);
      if (popupCloudUserName) popupCloudUserName.textContent = handleText;
      if (popupCloudAvatar) {
        const ch = String(status.displayUsername || status.username || 'U').replace(/^@+/, '').charAt(0).toUpperCase();
        popupCloudAvatar.textContent = ch || 'U';
      }
      const syncLbl = status.lastSyncStatus === 'syncing'
        ? '⏳ Đang đồng bộ...'
        : status.lastSyncStatus === 'error'
          ? '⚠ Đang chờ mạng'
          : '✓ Tự động lưu mây';
      if (popupCloudStateBadge) {
        popupCloudStateBadge.textContent = syncLbl;
        popupCloudStateBadge.className = `cloud-state-pill ${status.lastSyncStatus === 'syncing' ? 'syncing' : status.lastSyncStatus === 'error' ? 'warn' : 'ok'}`;
      }
      if (popupCloudSyncMeta) {
        popupCloudSyncMeta.textContent = `${getScopedPopupVocab().length} thẻ (${(userProfile?.studyLanguage || 'en').toUpperCase()}) • Tổng ${vocabList.length} • ${formatRelativeSyncTime(status.lastSyncAtMs)}`;
      }
      if (healthCloudPill) {
        healthCloudPill.textContent = `☁ @${String(status.username || 'user').slice(0, 11)}`;
        healthCloudPill.className = 'health-chip ok';
      }
    } else {
      popupCloudAuthFormWrap?.classList.remove('hidden');
      popupCloudLoggedWrap?.classList.add('hidden');
      if (popupCloudStateBadge) {
        popupCloudStateBadge.textContent = status.needsReauth ? 'Cần đăng nhập lại' : 'Chưa đăng nhập';
        popupCloudStateBadge.className = `cloud-state-pill ${status.needsReauth ? 'warn' : ''}`;
      }
      if (healthCloudPill) {
        healthCloudPill.textContent = '☁ Đăng nhập lưu mây';
        healthCloudPill.className = 'health-chip subtle';
      }
      if (status.needsReauth && popupCloudIdInput && !popupCloudIdInput.value && status.username) {
        popupCloudIdInput.value = status.isVirtualEmail ? status.username : (status.email || status.username);
      }
    }
  }

  function isWordDueSM2(item, now = Date.now()) {
    if (!item) return false;
    if (typeof item.nextReviewAt === 'number' && !Number.isNaN(item.nextReviewAt)) {
      return item.nextReviewAt <= 0 || now >= item.nextReviewAt;
    }
    return !item.mastered;
  }

  function computeStreakDays(daysMap) {
    const evalFn = TeleCore.StreakEngine?.evaluateStrictDailyStreak || TeleCore.StreakEngine?.evaluateStrictStreak;
    if (evalFn) {
      return evalFn(daysMap || {}, new Date(), {
        studyTimeStats: studyTimeStatsCache,
        dailyStudySession: dailySession
      }).currentStreak;
    }
    return 0;
  }

  async function renderPopupStudyTimeAnalytics() {
    const weekEl = document.getElementById('popupStudyWeekVal');
    const totalEl = document.getElementById('popupStudyTotalVal');
    const avgEl = document.getElementById('popupStudyAvgBadge');
    const chartEl = document.getElementById('popupStudy7DayChart');
    if (!weekEl || !totalEl || !chartEl || !TeleCore.StudyTimeEngine?.buildWeeklyStudyTimeReport) return;

    const stored = await TeleCore.Storage.safeStorageGet(['studyTimeStats', 'studyActivityDays', 'userLearningProfile', 'dailyStudySession']);
    const report = TeleCore.StudyTimeEngine.buildWeeklyStudyTimeReport(
      stored?.studyTimeStats,
      stored?.studyActivityDays || {},
      new Date()
    );
    weekEl.textContent = report.weekFormatted;
    totalEl.textContent = report.totalFormatted;
    if (avgEl) avgEl.textContent = `TB: ${report.dailyAvgMinutes} phút/ngày`;

    const maxSec = Math.max(600, ...report.days.map((d) => d.seconds));
    chartEl.replaceChildren(
      ...report.days.map((d) => {
        const pct = d.seconds > 0 ? Math.max(10, Math.min(100, Math.round((d.seconds / maxSec) * 100))) : 0;
        const mins = Math.round(d.seconds / 60);
        const col = document.createElement('div');
        col.className = `popup-st-bar-col ${d.isToday ? 'is-today' : ''}`;
        col.title = `${d.label} (${d.dateKey}): ${d.formatted} (${mins} phút)`;
        const track = document.createElement('div');
        track.className = 'popup-st-bar-track';
        const fill = document.createElement('div');
        fill.className = 'popup-st-bar-fill';
        fill.style.height = `${pct}%`;
        track.appendChild(fill);
        const lbl = document.createElement('span');
        lbl.className = 'popup-st-bar-lbl';
        lbl.textContent = d.label;
        col.append(track, lbl);
        return col;
      })
    );
  }

  function renderPopupThemeToggleIcon(mode) {
    if (!themeToggleBtn) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '15');
    svg.setAttribute('height', '15');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    if (mode === 'dark') {
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z');
      svg.appendChild(path);
    } else {
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', '12');
      c.setAttribute('cy', '12');
      c.setAttribute('r', '4.5');
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', 'M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41');
      svg.append(c, p);
    }
    themeToggleBtn.replaceChildren(svg);
  }

  const popupThemeFollowsMascotBtn = document.getElementById('popupThemeFollowsMascotBtn');
  const popupMascotQuickStrip = document.getElementById('popupMascotQuickStrip');

  function isPopupDailyGoalMet() {
    const sess = TeleCore.Schema.ensureTodaySession(dailySession, deskConfig?.sessionGoalMins || 15);
    const doneSteps = Object.values(sess.steps || {}).filter((s) => s?.done).length;
    const streak = computeStreakDays(studyActivityDays);
    return sess.status === 'completed' || doneSteps >= 6 || streak >= 7;
  }

  function resolvePopupActiveMascot() {
    const goalMet = isPopupDailyGoalMet();
    return TeleCore.Mascot?.resolveActiveMascotVariant
      ? TeleCore.Mascot.resolveActiveMascotVariant(deskConfig, goalMet)
      : (deskConfig?.mascotOverride && deskConfig.mascotOverride !== 'auto' ? deskConfig.mascotOverride : (goalMet ? 'blaze' : 'puff'));
  }

  async function applyThemeAndWorkspaceBackdrop(theme, withTransition = false) {
    currentThemeMode = theme === 'dark' ? 'dark' : 'light';
    const docEl = document.documentElement;
    if (!withTransition) docEl.setAttribute('data-theme', currentThemeMode);
    const activeMascot = resolvePopupActiveMascot();
    await TeleCore.ThemeWorlds?.applyWorkspaceTheme?.(deskConfig, currentThemeMode, {
      withTransition,
      skipWeather: true,
      surface: 'popup',
      activeMascot,
      goalMet: isPopupDailyGoalMet(),
      onInsideTransition: () => {
        docEl.setAttribute('data-theme', currentThemeMode);
        docEl.setAttribute('data-has-wallpaper', 'false');
        renderPopupThemeToggleIcon(currentThemeMode);
      }
    });
    docEl.setAttribute('data-has-wallpaper', 'false');
    renderPopupThemeToggleIcon(currentThemeMode);
    renderHeaderMascot();
    syncPopupMascotThemeControls();
  }

  function populateThemeSelectors() {
    if (popupWorldThemeSelect && TeleCore.ThemeWorlds) {
      popupWorldThemeSelect.replaceChildren();
      const categories = (TeleCore.ThemeWorlds.THEME_CATEGORIES || []).filter((c) => c.id !== 'all');
      const themesMap = TeleCore.ThemeWorlds.WORLD_THEMES || {};
      const entries = Object.entries(themesMap).filter(([id, meta]) => !meta.aliasOf && id === (meta.id || id));

      if (categories.length > 0) {
        categories.forEach((cat) => {
          const group = document.createElement('optgroup');
          group.label = cat.labelVi || cat.label || cat.id;
          entries
            .filter(([, meta]) => (cat.id === 'mascot' ? Boolean(meta.mascotId) : meta.category === cat.id))
            .forEach(([id, meta]) => {
              const opt = document.createElement('option');
              opt.value = id;
              opt.textContent = `${meta.emoji || meta.icon || '🎨'} ${meta.nameVi || meta.name}`;
              group.appendChild(opt);
            });
          if (group.children.length > 0) popupWorldThemeSelect.appendChild(group);
        });
      } else {
        entries.forEach(([id, meta]) => {
          const opt = document.createElement('option');
          opt.value = id;
          opt.textContent = meta.nameVi || meta.name || id;
          popupWorldThemeSelect.appendChild(opt);
        });
      }
    }

    if (popupBgPresetSelect && TeleCore.ThemeWorlds) {
      popupBgPresetSelect.replaceChildren();
      const defaultOpt = document.createElement('option');
      defaultOpt.value = '';
      defaultOpt.textContent = '🖼 Theo Chủ đề / Hình nền ảnh';
      popupBgPresetSelect.appendChild(defaultOpt);

      const presets = TeleCore.ThemeWorlds.BACKGROUND_PRESETS || [];
      const meshGroup = document.createElement('optgroup');
      meshGroup.label = '✨ CSS Mesh Gradient (0ms nhẹ GPU)';
      const solidGroup = document.createElement('optgroup');
      solidGroup.label = '🎨 Màu nền thuần tối giản';

      presets.forEach((p) => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.labelVi || p.name || p.id;
        if (p.kind === 'mesh') meshGroup.appendChild(opt);
        else solidGroup.appendChild(opt);
      });
      if (meshGroup.children.length > 0) popupBgPresetSelect.appendChild(meshGroup);
      if (solidGroup.children.length > 0) popupBgPresetSelect.appendChild(solidGroup);
    }

    if (popupMascotQuickStrip && TeleCore.Mascot?.MASCOT_CATALOG && !popupMascotQuickStrip.__mountedOnce) {
      popupMascotQuickStrip.__mountedOnce = true;
      popupMascotQuickStrip.replaceChildren();
      TeleCore.Mascot.MASCOT_CATALOG.forEach((mc) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'popup-mascot-quick-chip';
        btn.dataset.mascotId = mc.id;
        btn.title = `${mc.nameVi} — Đổi linh thú & màu giao diện`;
        const iconSlot = document.createElement('span');
        iconSlot.className = 'popup-mascot-chip-svg';
        TeleCore.Mascot.mountMascot(iconSlot, {
          variant: mc.id,
          expression: 'idle',
          outfit: 'none',
          size: 24,
          eyeFollow: false,
          bounceOnClick: false
        });
        const lbl = document.createElement('span');
        lbl.textContent = mc.shortVi;
        btn.append(iconSlot, lbl);
        btn.addEventListener('click', async () => {
          deskConfig = TeleCore.Mascot.applyMascotSelectionToDesk
            ? TeleCore.Mascot.applyMascotSelectionToDesk(deskConfig, mc.id, { forceThemeSync: true, isGoalDone: isPopupDailyGoalMet() })
            : { ...deskConfig, mascotOverride: mc.id, themeFollowsMascot: true };
          try { localStorage.setItem('teleLoginMascotChoiceV1', mc.id); } catch {}
          TeleCore.Mascot?.playClayBounceSound?.(mc.id);
          await TeleCore.Storage.safeStorageSet({ deskCustomization: deskConfig, teleLoginMascotChoiceV1: mc.id });
          TeleCore.Storage.safeSendMessage?.({ type: 'SET_TOOLBAR_MASCOT', variant: mc.id });
          syncThemeControlsUI();
          await applyThemeAndWorkspaceBackdrop(currentThemeMode);
          syncStylerControlsAndPreview();
        });
        popupMascotQuickStrip.appendChild(btn);
      });
    }
  }

  function syncPopupMascotThemeControls() {
    const follows = deskConfig?.themeFollowsMascot !== false;
    const activeMascot = resolvePopupActiveMascot();
    if (popupThemeFollowsMascotBtn) {
      popupThemeFollowsMascotBtn.textContent = follows
        ? '🎨 Tự đổi màu theo Linh thú: BẬT'
        : '🎨 Tự đổi màu theo Linh thú';
      popupThemeFollowsMascotBtn.classList.toggle('is-active', follows);
    }
    if (popupMascotQuickStrip) {
      popupMascotQuickStrip.querySelectorAll('.popup-mascot-quick-chip').forEach((chip) => {
        chip.classList.toggle('active', chip.dataset.mascotId === activeMascot);
      });
    }
  }

  function syncThemeControlsUI() {
    const activeMascot = resolvePopupActiveMascot();
    const effWorld = TeleCore.ThemeWorlds?.resolveEffectiveWorldThemeId
      ? TeleCore.ThemeWorlds.resolveEffectiveWorldThemeId(deskConfig, { activeMascot, goalMet: isPopupDailyGoalMet() })
      : (deskConfig.worldTheme || 'studio-indigo');
    if (popupWorldThemeSelect) {
      popupWorldThemeSelect.value = effWorld;
    }
    if (popupBgPresetSelect) {
      const activePreset = (deskConfig.themeFollowsMascot === false && (deskConfig.customWallpaperSource === 'mesh' || deskConfig.customWallpaperSource === 'solid'))
        ? (deskConfig.bgPresetId || '')
        : '';
      popupBgPresetSelect.value = activePreset;
    }
    const blurPx = Number(deskConfig.backdropBlurPx) || 0;
    const dimPct = deskConfig.backdropDimPct ?? 18;
    if (popupBackdropBlurRange) popupBackdropBlurRange.value = String(blurPx);
    if (popupBackdropBlurVal) popupBackdropBlurVal.textContent = `${blurPx}px`;
    if (popupBackdropDimRange) popupBackdropDimRange.value = String(dimPct);
    if (popupBackdropDimVal) popupBackdropDimVal.textContent = `${dimPct}%`;
    syncPopupMascotThemeControls();
  }

  async function sendTabMessageResilient(tab, payload) {
    if (!tab?.id) return { ok: false, error: 'Không tìm thấy tab.' };
    const trySend = () =>
      new Promise((resolve) => {
        chrome.tabs.sendMessage(tab.id, payload, (res) => {
          if (chrome.runtime.lastError) {
            resolve({ __missingReceiver: true, error: chrome.runtime.lastError.message });
          } else {
            resolve(res || { ok: false });
          }
        });
      });
    let res = await trySend();
    if (res?.__missingReceiver && /^(?:https?|file):\/\//i.test(tab.url || '')) {
      await new Promise((r) =>
        chrome.runtime.sendMessage({ type: 'ENSURE_TAB_SCRIPTS', tabId: tab.id, url: tab.url }, r)
      );
      res = await trySend();
    }
    return res;
  }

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

  async function triggerOneClickSubtitleExport(fmt = 'srt', exportMode = 'bilingual', trackIndex = -1, statusNode = subDlStatusMsg) {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return;
    if (statusNode) statusNode.textContent = `⏳ Đang trích xuất trọn bộ phụ đề .${fmt.toUpperCase()}...`;

    const resp = await sendTabMessageResilient(tab, {
      type: 'DOWNLOAD_VIDEO_SUB',
      format: fmt,
      trackIndex,
      withTimeTxt: true,
      exportMode,
      dualSub: exportMode === 'bilingual'
    });
    if (resp?.ok) {
      if (statusNode) statusNode.textContent = `✓ Đã tải ${resp.count} câu (.${fmt.toUpperCase()})!`;
      return;
    }

    const exportTabUrl = tab.url || tab.pendingUrl || '';
    if (/youtube\.com\/(watch|shorts)/i.test(exportTabUrl)) {
      const cap = await TeleCore.Storage.safeSendMessage({
        type: 'EXTRACT_FULL_VIDEO_CAPTIONS',
        tabId: tab.id,
        url: exportTabUrl,
        trackIndex,
        preferredLang: getActivePopupLang()
      });
      if (cap?.ok && Array.isArray(cap.cues) && cap.cues.length > 0) {
        let finalCues = cap.cues;
        const tl = popupTargetLangSelect?.value || 'vi';
        const srcBase = String(cap.language || '').toLowerCase().split('-')[0];
        const tlBase = String(tl || 'vi').toLowerCase().split('-')[0];
        if ((exportMode === 'bilingual' || exportMode === 'translated') && (!srcBase || srcBase !== tlBase)) {
          const allTrans = [];
          for (let i = 0; i < cap.cues.length; i += 85) {
            const trRes = await TeleCore.Storage.safeSendMessage({
              type: 'TRANSLATE_BATCH',
              texts: cap.cues.slice(i, i + 85).map((c) => c.text),
              sourceLang: cap.language || 'auto',
              targetLang: tl
            });
            allTrans.push(...(trRes?.translations || []));
          }
          finalCues = cap.cues.map((c, idx) => ({ ...c, translatedText: allTrans[idx] || '' }));
        }
        const cueBody = (c) => {
          if (exportMode === 'translated') return c.translatedText || c.text;
          if (exportMode === 'bilingual' && c.translatedText) return `${c.text}\n${c.translatedText}`;
          return c.text;
        };
        let content = '';
        if (fmt === 'srt') {
          content = finalCues.map((c, i) => `${i + 1}\n${formatSubTime(c.start, ',')} --> ${formatSubTime(c.end, ',')}\n${cueBody(c)}`).join('\n\n');
        } else if (fmt === 'vtt') {
          content = `WEBVTT\n\n${finalCues.map((c) => `${formatSubTime(c.start, '.')} --> ${formatSubTime(c.end, '.')}\n${cueBody(c)}`).join('\n\n')}`;
        } else if (fmt === 'csv') {
          const esc = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
          content = '\uFEFF' + [
            'Start,End,Original,Translation',
            ...finalCues.map((c) => [formatSubTime(c.start, '.'), formatSubTime(c.end, '.'), c.text, c.translatedText || ''].map(esc).join(','))
          ].join('\n');
        } else {
          content = finalCues.map((c) => cueBody(c)).join(exportMode === 'bilingual' ? '\n\n' : '\n');
        }
        const safeTitle = String(cap.videoTitle || 'youtube_subtitles').replace(/[\\/:*?"<>|]+/g, '_').replace(/\s+/g, '_').slice(0, 75);
        const mimeType = fmt === 'csv' ? 'text/csv;charset=utf-8' : fmt === 'vtt' ? 'text/vtt;charset=utf-8' : 'text/plain;charset=utf-8';
        downloadFile(`${safeTitle}.${exportMode}.${fmt}`, content, mimeType);
        if (statusNode) statusNode.textContent = `✓ Đã tải ${finalCues.length} câu (.${fmt.toUpperCase()})!`;
        return;
      }
    }

    if (statusNode) {
      statusNode.textContent = resp?.error || '⚠️ Hãy mở một Video có phụ đề (YouTube / Web Video) trước.';
    }
  }

  function renderHeaderMascot() {
    if (!popupMascotMount || !TeleCore.Mascot) return;
    const sess = TeleCore.Schema.ensureTodaySession(dailySession, deskConfig.sessionGoalMins);
    const doneSteps = Object.values(sess.steps || {}).filter((s) => s?.done).length;
    const streak = computeStreakDays(studyActivityDays);
    const goalMet = sess.status === 'completed' || doneSteps >= 6 || streak >= 7;
    const variant = TeleCore.Mascot.resolveActiveMascotVariant
      ? TeleCore.Mascot.resolveActiveMascotVariant({ mascotOverride: deskConfig.mascotOverride, goalMet })
      : (deskConfig.mascotOverride && deskConfig.mascotOverride !== 'auto' ? deskConfig.mascotOverride : (goalMet ? 'blaze' : 'puff'));

    let expression = 'idle';
    if (transientMascotExpression) {
      expression = transientMascotExpression;
    } else if (smartTimer?.running && smartTimer.phase === 'rest') {
      expression = 'sleeping';
    } else if (smartTimer?.running && smartTimer.phase === 'study') {
      expression = 'thinking';
    } else if (goalMet) {
      expression = 'wave';
    }

    TeleCore.Mascot.mountMascot(popupMascotMount, {
      variant,
      expression,
      outfit: deskConfig.mascotOutfit || 'none',
      size: 36,
      eyeFollow: expression !== 'sleeping',
      bounceOnClick: true
    });
  }

  const popupLanguageFlagMount = document.getElementById('popupLanguageFlagMount');
  const popupSessionKicker = document.getElementById('popupSessionKicker');
  const popupCefrFieldLabel = document.getElementById('popupCefrFieldLabel');
  const previewEnLine = document.getElementById('previewEnLine');
  const previewViLine = document.getElementById('previewViLine');

  function getActivePopupLang() {
    return TeleCore.LearningTracks?.normalizeLanguageId?.(userProfile?.studyLanguage || 'en') || 'en';
  }
  function getScopedPopupVocab() {
    const lang = getActivePopupLang();
    return vocabList.filter((v) => (v?.lang || v?.studyLanguage || 'en') === lang);
  }
  async function handlePopupLanguageSwitch(nextLangId) {
    const nextLang = TeleCore.LearningTracks?.normalizeLanguageId?.(nextLangId) || 'en';
    if (nextLang === getActivePopupLang()) return;
    if (TeleCore.Schema?.switchProfileLanguage) {
      userProfile = TeleCore.Schema.switchProfileLanguage(userProfile, nextLang, dailySession?.explorePrefs);
    } else {
      userProfile.studyLanguage = nextLang;
    }
    const langMeta = TeleCore.LearningTracks?.getLanguageMeta?.(nextLang);
    if (TeleCore.VoiceStudio?.updateVoicePrefs && langMeta?.voiceAccent) {
      await TeleCore.VoiceStudio.updateVoicePrefs({ accent: langMeta.voiceAccent });
    }
    const lvStore = await TeleCore.Storage.safeStorageGet(['cefrFilterByLang']);
    const byLang = lvStore.cefrFilterByLang && typeof lvStore.cefrFilterByLang === 'object' ? lvStore.cefrFilterByLang : {};
    const nextCefr = byLang[nextLang] || (TeleCore.Schema?.tierToVideoFilterKey ? TeleCore.Schema.tierToVideoFilterKey(userProfile.levelTier) : 'A2');
    cefrBtns.forEach((b) => b.classList.toggle('active', b.dataset.cefr === nextCefr));
    await TeleCore.Storage.safeStorageSet({ userLearningProfile: userProfile, cefrFilter: nextCefr });
    TeleCore.Storage.safeSendMessage?.({ type: 'REFRESH_BADGE' });
    renderProfileAndSessionUI();
    await refreshCloudAccountUI();
  }

  function renderProfileAndSessionUI() {
    const now = Date.now();
    const p = TeleCore.Schema.ensureValidProfile(userProfile);
    const activeLang = TeleCore.LearningTracks?.normalizeLanguageId?.(p.studyLanguage || 'en') || 'en';
    const langMeta = TeleCore.LearningTracks?.getLanguageMeta?.(activeLang) || { nameVi: 'Tiếng Anh', shortNameVi: 'Anh', code: 'EN' };
    const summary = TeleCore.LearningTracks?.getActiveLearnerSummary?.(p);
    const levelBadge = summary?.level?.badge || p.targetBand || p.currentCefr || 'A1–A2';

    if (popupLanguageFlagMount && TeleCore.LearningTracks?.renderLanguageFlagSwitcher) {
      TeleCore.LearningTracks.renderLanguageFlagSwitcher(popupLanguageFlagMount, {
        activeLang,
        profile: p,
        variant: 'compact',
        onSelectLanguage: handlePopupLanguageSwitch
      });
    }

    const scopedVocab = getScopedPopupVocab();
    const dueToday = scopedVocab.filter((v) => isWordDueSM2(v, now)).length;
    dueTodayCount.textContent = String(dueToday);
    const streak = computeStreakDays(studyActivityDays);
    miniStreakPill.textContent = `${streak} ngày`;
    popupLevelVal.textContent = String(p.level || 1);
    popupXpVal.textContent = `${p.xp || 0}/${p.xpToNextLevel || 100}`;
    renderPopupStudyTimeAnalytics().catch(() => {});

    if (adaptiveBandPill) {
      const flagSvg = TeleCore.LearningTracks?.createFlagSvgElement?.(activeLang, { width: 15, height: 10, className: 'tele-svg-flag' });
      adaptiveBandPill.replaceChildren(...[flagSvg, document.createTextNode(` ${levelBadge}`)].filter(Boolean));
      adaptiveBandPill.title = `Không gian ${langMeta.nameVi} • Cấp độ ${levelBadge}`;
    }
    if (popupSessionKicker) {
      popupSessionKicker.textContent = `LỘ TRÌNH ${langMeta.nameVi.toUpperCase()} HÀNG NGÀY`;
    }
    if (popupCefrFieldLabel) {
      const scaleName = activeLang === 'zh' ? 'HSK' : activeLang === 'ko' ? 'TOPIK' : activeLang === 'ja' ? 'JLPT' : 'CEFR';
      popupCefrFieldLabel.textContent = `Bộ lọc ${scaleName}`;
    }
    const tierShortByLang = {
      en: { A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1', ALL: 'All' },
      zh: { A2: 'HSK1-2', B1: 'HSK3', B2: 'HSK4', C1: 'HSK5-6', ALL: 'All' },
      ko: { A2: 'TPK1-2', B1: 'TPK3', B2: 'TPK4', C1: 'TPK5-6', ALL: 'All' },
      de: { A2: 'A1-A2', B1: 'B1', B2: 'B2', C1: 'C1', ALL: 'All' },
      ja: { A2: 'N5', B1: 'N4', B2: 'N3', C1: 'N2-N1', ALL: 'All' }
    };
    const pMap = tierShortByLang[activeLang] || tierShortByLang.en;
    cefrBtns.forEach((btn) => {
      const k = btn.dataset.cefr || 'A2';
      if (pMap[k]) btn.textContent = pMap[k];
    });
    if (previewEnLine && previewViLine) {
      const subSamples = {
        en: ['We can ', 'figure out', 'PV', ' what works ', 'b__t', '.', 'Chúng ta có thể tìm ra điều gì hiệu quả nhất.'],
        zh: ['每天', '坚持练习', 'HSK', '会让中文越来越', '流＿', '。', 'Mỗi ngày kiên trì luyện tập sẽ giúp tiếng Trung ngày càng trôi chảy.'],
        ko: ['매일 ', '꾸준히 연습하면', 'TPK', ' 자연스럽게 ', '말＿', ' 수 있어요.', 'Mỗi ngày luyện tập đều đặn bạn sẽ nói được tự nhiên.'],
        de: ['Wir können ', 'herausfinden', 'V', ', was am ', 'b__ten', ' funktioniert.', 'Chúng ta có thể tìm ra điều gì vận hành hiệu quả nhất.'],
        ja: ['毎日少しずつ', '続けること', 'N4', 'が一番', '大＿', 'です。', 'Việc duy trì từng chút một mỗi ngày là điều quan trọng nhất.']
      };
      const smp = subSamples[activeLang] || subSamples.en;
      const pillSpan = document.createElement('span');
      pillSpan.className = 'preview-pill';
      pillSpan.append(document.createTextNode(`${smp[1]} `));
      const sm = document.createElement('small');
      sm.textContent = smp[2];
      pillSpan.appendChild(sm);
      const slotSpan = document.createElement('span');
      slotSpan.className = 'preview-dict-slot';
      slotSpan.textContent = smp[4];
      previewEnLine.replaceChildren(
        document.createTextNode(smp[0]),
        pillSpan,
        document.createTextNode(smp[3]),
        slotSpan,
        document.createTextNode(smp[5])
      );
      previewViLine.textContent = smp[6];
    }
    const targetMins = deskConfig.sessionGoalMins || 12;
    const sess = TeleCore.Schema.ensureTodaySession(dailySession, targetMins);
    const activeStep = sess.currentStep || 1;
    let doneCount = 0;
    stepDots.forEach((dot) => {
      const sNum = Number(dot.dataset.step);
      const isDone = Boolean(sess.steps?.[sNum]?.done);
      if (isDone) doneCount++;
      dot.classList.toggle('done', isDone);
      dot.classList.toggle('active', !isDone && sNum === activeStep);
    });
    const trulyCompletedAllSix = doneCount >= 6;
    sessionStepCounter.textContent = trulyCompletedAllSix ? '✓ Hoàn tất 6/6' : `Bước ${activeStep} / 6`;
    if (trulyCompletedAllSix) {
      primaryCtaLabel.textContent = '🔥 Xem tổng kết phiên học hôm nay';
    } else if (doneCount > 0 || sess.status === 'in_progress') {
      const stTitle = sess.steps?.[activeStep]?.title || 'Khám phá';
      primaryCtaLabel.textContent = `⚡ Tiếp tục Bước ${activeStep}/6: ${stTitle}`;
    } else {
      primaryCtaLabel.textContent = `▶ Bắt đầu phiên học hôm nay (${targetMins}p)`;
    }
    renderHeaderMascot();
  }

  function syncStylerControlsAndPreview() {
    const worldTheme = deskConfig.worldTheme || 'studio-indigo';
    TeleCore.SubtitleStyler.applyVarsToElement(popupPreviewStage, subConfig, worldTheme);
    const scaledPreviewFont = Math.round(11.5 + (Number(subConfig.enFontSize || 22) - 14) * 0.38);
    liveSubPreviewBox.style.fontSize = `${scaledPreviewFont}px`;
    const isBright = subConfig.previewScene === 'bright';
    popupPreviewStage.classList.toggle('scene-bright', isBright);
    popupPreviewStage.classList.toggle('scene-dark', !isBright);
    togglePreviewSceneBtn.textContent = isBright ? '☀️ Cảnh Sáng' : '🌙 Cảnh Tối';
    cinemaPresetBtns.forEach((b) => b.classList.toggle('active', b.dataset.cpreset === subConfig.presetId));
    popEnColorPicker.value = subConfig.enColor || '#FFFFFF';
    popViColorPicker.value = subConfig.viColor || '#99F6E4';
    popHlColorPicker.value = subConfig.highlightColor || '#6EE7B7';
    popDictColorPicker.value = subConfig.dictationBlankColor || '#FBBF24';
    popBoxBgPicker.value = subConfig.boxBgColor || '#0B1310';
    popEdgeModeSelect.value = subConfig.edgeMode || 'shadow';
    popFontFamilySelect.value = subConfig.fontFamily || 'humanist';
    popOffsetRange.value = String(subConfig.verticalOffsetPx ?? 66);
    popOffsetVal.textContent = `${subConfig.verticalOffsetPx ?? 66}px`;
    subFontSizeRange.value = String(subConfig.enFontSize ?? 22);
    subFontSizeVal.textContent = `${subConfig.enFontSize ?? 22}px`;
    subBgOpacityRange.value = String(subConfig.boxBgOpacity ?? 82);
    subBgOpacityVal.textContent = `${subConfig.boxBgOpacity ?? 82}%`;
    if (popupAutoPauseSuggestToggle) popupAutoPauseSuggestToggle.checked = Boolean(subConfig.autoPauseSuggestEnabled);
  }

  async function persistSubtitleStyler() {
    syncStylerControlsAndPreview();
    await TeleCore.Storage.safeStorageSet({
      subtitleStyleConfig: subConfig,
      subFontSize: subConfig.enFontSize,
      subBgOpacity: subConfig.boxBgOpacity
    });
  }

  function syncShortcutLabels() {
    masterSwitchLabel.title = `Bật / Tắt tiện ích (${customShortcuts.toggleMasterPower})`;
    if (kbdChunking) kbdChunking.textContent = customShortcuts.togglePhraseChunking;
    scBindBtns.forEach((btn) => {
      const act = btn.dataset.scAction;
      if (act && customShortcuts[act]) btn.textContent = customShortcuts[act];
    });
  }

  function refreshCacheStatsUI() {
    chrome.runtime.sendMessage({ type: 'GET_CACHE_STATS' }, (res) => {
      if (!chrome.runtime.lastError && res?.ok) {
        cacheStatsText.textContent = `${res.entryCount}/${res.maxEntries} mục • ${res.kbSize} KB (${res.hits} hits)`;
      }
    });
  }

  populateThemeSelectors();

  async function reloadAllPopupAccountState() {
    const fresh = await TeleCore.Storage.safeStorageGet([
      'extensionEnabled', 'phraseChunkingEnabled', 'blindListeningMode', 'dictationEnabled',
      'pauseOnSubLookup', 'doubleClickTranslate', 'targetLang', 'cefrFilter', 'dualSubExport', 'subExportMode',
      'subFontSize', 'subBgOpacity', 'subHighlightColor', 'videoSpeed', 'theme',
      'customShortcuts', 'vocabList', 'studyActivityDays', 'studyTimeStats',
      'userLearningProfile', 'dailyStudySession', 'deskCustomization', 'subtitleStyleConfig', 'smartTimerState'
    ]);
    deskConfig = TeleCore.Schema.ensureValidDesk(fresh.deskCustomization);
    subConfig = TeleCore.Schema.ensureValidSubtitleConfig(fresh.subtitleStyleConfig, fresh);
    smartTimer = TeleCore.Schema.ensureValidSmartTimerState
      ? TeleCore.Schema.ensureValidSmartTimerState(fresh.smartTimerState, deskConfig.sessionGoalMins)
      : TeleCore.Schema.createDefaultSmartTimerState(deskConfig.sessionGoalMins);
    vocabList = Array.isArray(fresh.vocabList) ? fresh.vocabList : [];
    studyTimeStatsCache = fresh.studyTimeStats || null;
    studyActivityDays = TeleCore.StreakEngine?.reconcileStudyActivityDays
      ? TeleCore.StreakEngine.reconcileStudyActivityDays(fresh.studyActivityDays || {}, studyTimeStatsCache, fresh.dailyStudySession).daysMap
      : (fresh.studyActivityDays || {});
    userProfile = TeleCore.Schema.ensureValidProfile(fresh.userLearningProfile);
    dailySession = TeleCore.Schema.ensureTodaySession(fresh.dailyStudySession, deskConfig.sessionGoalMins);
    customShortcuts = { ...DEFAULT_SHORTCUTS, ...(fresh.customShortcuts || {}) };
    if (popupTargetLangSelect) popupTargetLangSelect.value = fresh.targetLang || 'vi';
    await applyThemeAndWorkspaceBackdrop(fresh.theme === 'dark' ? 'dark' : 'light');
    syncThemeControlsUI();
    syncStylerControlsAndPreview();
    syncShortcutLabels();
    renderPopupSmartTimerUI();
    syncPopupTimerInterval();
    renderProfileAndSessionUI();
    await refreshCloudAccountUI();
  }

  function wipePopupRamStateOnLogout() {
    vocabList = [];
    studyActivityDays = {};
    userProfile = TeleCore.Schema.createDefaultLearningProfile();
    deskConfig = TeleCore.Schema.createDefaultDeskCustomization();
    subConfig = TeleCore.Schema.createDefaultSubtitleStyleConfig();
    dailySession = TeleCore.Schema.createDailyStudySession(15);
    smartTimer = TeleCore.Schema.createDefaultSmartTimerState(15);
    syncPopupTimerInterval();
    renderPopupSmartTimerUI();
    renderProfileAndSessionUI();
  }

  if (TeleCore.AccountSync?.mountAuthGate) {
    await TeleCore.AccountSync.mountAuthGate({
      onAuthenticated: async () => {
        await reloadAllPopupAccountState();
      },
      onLoggedOut: () => {
        wipePopupRamStateOnLogout();
      }
    });
  }

  const stored = await TeleCore.Storage.safeStorageGet([
    'extensionEnabled', 'phraseChunkingEnabled', 'blindListeningMode', 'dictationEnabled',
    'pauseOnSubLookup', 'doubleClickTranslate', 'targetLang', 'cefrFilter', 'dualSubExport', 'subExportMode',
    'subFontSize', 'subBgOpacity', 'subHighlightColor', 'videoSpeed', 'theme', 'aiProvider', 'aiModel', 'aiBaseUrl',
    'aiApiKey', 'customShortcuts', 'vocabList', 'studyActivityDays', 'studyTimeStats',
    'userLearningProfile', 'dailyStudySession', 'deskCustomization', 'subtitleStyleConfig', 'smartTimerState',
    'siteAllowlist', 'siteBlocklist', 'excludedDomains'
  ]);

  deskConfig = TeleCore.Schema.ensureValidDesk(stored.deskCustomization);
  subConfig = TeleCore.Schema.ensureValidSubtitleConfig(stored.subtitleStyleConfig, stored);
  await applyThemeAndWorkspaceBackdrop(stored.theme === 'dark' ? 'dark' : 'light');
  syncThemeControlsUI();

  extensionEnabledToggle.checked = stored.extensionEnabled !== false;
  mainBodyWrap.classList.toggle('power-off', !extensionEnabledToggle.checked);
  featureInputs.forEach((inp) => {
    const k = inp.dataset.feature;
    if (k === 'phraseChunkingEnabled' || k === 'doubleClickTranslate') inp.checked = stored[k] !== false;
    else inp.checked = Boolean(stored[k]);
  });

  if (popupTargetLangSelect) {
    popupTargetLangSelect.value = stored.targetLang || 'vi';
    popupTargetLangSelect.addEventListener('change', async () => {
      await TeleCore.Storage.safeStorageSet({ targetLang: popupTargetLangSelect.value });
      subDlStatusMsg.textContent = `✓ Đã chọn dịch sang ${popupTargetLangSelect.options[popupTargetLangSelect.selectedIndex]?.text || ''}`;
    });
  }

  const activeCefr = stored.cefrFilter || 'A2';
  cefrBtns.forEach((b) => b.classList.toggle('active', b.dataset.cefr === activeCefr));

  const initExportMode = stored.subExportMode || (stored.dualSubExport ? 'bilingual' : 'bilingual');
  if (popupSubExportModeSelect) popupSubExportModeSelect.value = initExportMode;
  if (dualSubExportCheck) dualSubExportCheck.checked = initExportMode === 'bilingual';

  videoSpeedSelect.value = String(stored.videoSpeed || 1);
  syncStylerControlsAndPreview();

  aiProviderSelect.value = stored.aiProvider || 'gemini';
  aiModelInput.value = stored.aiModel || 'gemini-2.5-flash';
  aiBaseUrlInput.value = stored.aiBaseUrl || 'https://api.openai.com/v1';
  aiApiKeyInput.value = stored.aiApiKey || '';
  openaiBaseGroup.classList.toggle('hidden', aiProviderSelect.value !== 'openai');

  customShortcuts = { ...DEFAULT_SHORTCUTS, ...(stored.customShortcuts || {}) };
  vocabList = Array.isArray(stored.vocabList) ? stored.vocabList : [];
  studyTimeStatsCache = stored.studyTimeStats || null;
  studyActivityDays = TeleCore.StreakEngine?.reconcileStudyActivityDays
    ? TeleCore.StreakEngine.reconcileStudyActivityDays(stored.studyActivityDays || {}, studyTimeStatsCache, stored.dailyStudySession).daysMap
    : (stored.studyActivityDays || {});
  if (TeleCore.Env?.isMobileDevice?.()) {
    document.getElementById('popupOpenSidePanelBtn')?.classList.add('hidden');
    const wrJump = document.querySelector('.sanc-jump-pill[data-jump="writing"]');
    if (wrJump) wrJump.textContent = '✍️ Luyện viết & Dịch câu';
  }
  userProfile = TeleCore.Schema.ensureValidProfile(stored.userLearningProfile);
  dailySession = TeleCore.Schema.ensureTodaySession(stored.dailyStudySession, deskConfig.sessionGoalMins);
  smartTimer = TeleCore.Schema.ensureValidSmartTimerState
    ? TeleCore.Schema.ensureValidSmartTimerState(stored.smartTimerState, deskConfig.sessionGoalMins)
    : TeleCore.Schema.createDefaultSmartTimerState(deskConfig.sessionGoalMins);
  syncShortcutLabels();
  renderPopupSmartTimerUI();
  syncPopupTimerInterval();
  renderProfileAndSessionUI();
  dockBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      dockBtns.forEach((b) => b.classList.remove('active'));
      tabViews.forEach((v) => v.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add('active');
      if (btn.dataset.tab === 'settings') {
        refreshCacheStatsUI();
        refreshCloudAccountUI();
      }
    });
  });

  refreshCacheStatsUI();
  await refreshCloudAccountUI();

  // Wire Smart Study & Rest Timer Controls in Popup
  async function sendPopupTimerCmd(payload) {
    const res = await TeleCore.Storage.safeSendMessage({ type: 'TIMER_CONTROL', ...payload });
    if (res?.ok && res.timer) {
      smartTimer = res.timer;
      renderPopupSmartTimerUI();
      syncPopupTimerInterval();
      renderHeaderMascot();
    }
    return res;
  }

  popupTimerToggleBtn?.addEventListener('click', async () => {
    if (smartTimer.running) {
      await sendPopupTimerCmd({ action: 'pause' });
    } else {
      await sendPopupTimerCmd({
        action: 'configure',
        studyMinutes: Number(popupStudyMinsInput?.value) || 15,
        restMinutes: Number(popupRestMinsInput?.value) || 5
      });
      await sendPopupTimerCmd({ action: 'start' });
    }
  });

  popupTimerResetBtn?.addEventListener('click', async () => {
    await sendPopupTimerCmd({ action: 'reset', phase: 'study' });
    if (popupTimerNoticeText) popupTimerNoticeText.textContent = '↺ Đã đặt lại đồng hồ về đầu phiên học.';
  });

  popupTimerMuteBtn?.addEventListener('click', async () => {
    await sendPopupTimerCmd({ action: 'configure', muted: !smartTimer.muted });
  });

  popupTimerTestChimeBtn?.addEventListener('click', () => {
    if (smartTimer.phase === 'rest') {
      TeleCore.Mascot?.playRestCompleteChime?.();
    } else {
      TeleCore.Mascot?.playStudyCompleteChime?.();
    }
    transientMascotExpression = 'wave';
    renderHeaderMascot();
    if (popupTimerNoticeText) popupTimerNoticeText.textContent = '🔔 Đã phát thử giai điệu chuông báo!';
    setTimeout(() => {
      transientMascotExpression = '';
      renderHeaderMascot();
    }, 2400);
  });

  const handleMinsInputCommit = async () => {
    const sMins = Math.max(1, Math.min(180, Math.round(Number(popupStudyMinsInput?.value) || 15)));
    const rMins = Math.max(1, Math.min(60, Math.round(Number(popupRestMinsInput?.value) || 5)));
    if (popupStudyMinsInput) popupStudyMinsInput.value = String(sMins);
    if (popupRestMinsInput) popupRestMinsInput.value = String(rMins);
    await sendPopupTimerCmd({ action: 'configure', studyMinutes: sMins, restMinutes: rMins });
    deskConfig.sessionGoalMins = sMins;
    renderProfileAndSessionUI();
  };
  popupStudyMinsInput?.addEventListener('change', handleMinsInputCommit);
  popupRestMinsInput?.addEventListener('change', handleMinsInputCommit);

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg?.type === 'SMART_TIMER_UPDATED' && msg.timer) {
      smartTimer = msg.timer;
      renderPopupSmartTimerUI();
      syncPopupTimerInterval();
      renderHeaderMascot();
    } else if (msg?.type === 'SMART_TIMER_PHASE_TRANSITION' && msg.event) {
      if (msg.timer) smartTimer = msg.timer;
      if (!msg.event.muted) {
        if (msg.event.fromPhase === 'study') TeleCore.Mascot?.playStudyCompleteChime?.();
        else TeleCore.Mascot?.playRestCompleteChime?.();
      }
      if (popupTimerNoticeText) popupTimerNoticeText.textContent = msg.event.title || '';
      transientMascotExpression = msg.event.mascotExpression || '';
      renderPopupSmartTimerUI();
      syncPopupTimerInterval();
      renderHeaderMascot();
      setTimeout(() => {
        transientMascotExpression = '';
        renderHeaderMascot();
      }, 4000);
    }
  });

  // Wire Cloud Account Controls in Popup
  function setPopupCloudFeedback(text, isError = false) {
    if (!popupCloudFeedback) return;
    popupCloudFeedback.style.color = isError ? '#DC2626' : 'var(--emerald)';
    popupCloudFeedback.textContent = text || '';
  }

  healthCloudPill?.addEventListener('click', () => {
    dockBtns.forEach((b) => b.classList.toggle('active', b.dataset.tab === 'settings'));
    tabViews.forEach((v) => v.classList.toggle('active', v.id === 'tab-settings'));
    if (!popupCloudAuthFormWrap?.classList.contains('hidden')) {
      popupCloudIdInput?.focus?.();
    }
  });

  popupCloudTogglePwdBtn?.addEventListener('click', () => {
    if (!popupCloudPwdInput) return;
    const isHidden = popupCloudPwdInput.type === 'password';
    popupCloudPwdInput.type = isHidden ? 'text' : 'password';
    popupCloudTogglePwdBtn.textContent = isHidden ? 'Ẩn' : 'Hiện';
  });

  async function handlePopupCloudAuth(mode) {
    const identifier = String(popupCloudIdInput?.value || '').trim();
    const password = String(popupCloudPwdInput?.value || '');
    if (!identifier || !password) {
      setPopupCloudFeedback('⚠ Hãy nhập Tên tài khoản (hoặc Email) và Mật khẩu.', true);
      return;
    }

    setPopupCloudFeedback(mode === 'signup' ? '⏳ Đang tạo tài khoản & sao lưu dữ liệu...' : '⏳ Đang đăng nhập & khôi phục dữ liệu...');
    if (popupCloudLoginBtn) popupCloudLoginBtn.disabled = true;
    if (popupCloudSignupBtn) popupCloudSignupBtn.disabled = true;

    const msgType = mode === 'signup' ? 'CLOUD_AUTH_SIGNUP' : 'CLOUD_AUTH_LOGIN';
    const res = await TeleCore.Storage.safeSendMessage({
      type: msgType,
      identifier,
      password
    });

    if (popupCloudLoginBtn) popupCloudLoginBtn.disabled = false;
    if (popupCloudSignupBtn) popupCloudSignupBtn.disabled = false;

    if (!res?.ok) {
      setPopupCloudFeedback(`⚠ ${res?.error || 'Thao tác không thành công.'}`, true);
      return;
    }

    if (popupCloudPwdInput) popupCloudPwdInput.value = '';
    const latest = await TeleCore.Storage.safeStorageGet([
      'vocabList', 'studyActivityDays', 'userLearningProfile', 'dailyStudySession', 'deskCustomization', 'subtitleStyleConfig', 'theme'
    ]);
    vocabList = Array.isArray(latest.vocabList) ? latest.vocabList : vocabList;
    studyActivityDays = latest.studyActivityDays || studyActivityDays;
    userProfile = TeleCore.Schema.ensureValidProfile(latest.userLearningProfile);
    deskConfig = TeleCore.Schema.ensureValidDesk(latest.deskCustomization);
    subConfig = TeleCore.Schema.ensureValidSubtitleConfig(latest.subtitleStyleConfig);
    dailySession = TeleCore.Schema.ensureTodaySession(latest.dailyStudySession, deskConfig.sessionGoalMins);

    await applyThemeAndWorkspaceBackdrop(latest.theme === 'dark' ? 'dark' : 'light');
    syncThemeControlsUI();
    syncStylerControlsAndPreview();
    renderProfileAndSessionUI();
    await refreshCloudAccountUI();
    setPopupCloudFeedback(`✓ ${res.message || 'Đồng bộ tài khoản thành công!'}`);
  }

  popupCloudLoginBtn?.addEventListener('click', () => handlePopupCloudAuth('login'));
  popupCloudSignupBtn?.addEventListener('click', () => handlePopupCloudAuth('signup'));
  popupCloudPwdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handlePopupCloudAuth('login');
    }
  });

  popupCloudSyncNowBtn?.addEventListener('click', async () => {
    setPopupCloudFeedback('⏳ Đang đồng bộ 2 chiều với đám mây...');
    popupCloudSyncNowBtn.disabled = true;
    const res = await TeleCore.Storage.safeSendMessage({ type: 'CLOUD_SYNC_NOW', reason: 'popup_manual' });
    popupCloudSyncNowBtn.disabled = false;
    if (!res?.ok) {
      setPopupCloudFeedback(`⚠ ${res?.error || 'Chưa thể đồng bộ lúc này.'}`, true);
      await refreshCloudAccountUI();
      return;
    }
    await refreshCloudAccountUI();
    setPopupCloudFeedback(`✓ ${res.message || 'Đã đồng bộ dữ liệu học tập!'}`);
  });

  if (!chrome?.sidePanel) {
    popupOpenSidePanelBtn?.classList.add('hidden');
  }

  popupCloudLogoutBtn?.addEventListener('click', async () => {
    popupCloudLogoutBtn.disabled = true;
    setPopupCloudFeedback('⏳ Đang sao lưu & đăng xuất...');
    try { localStorage.removeItem('teleCloudSessionMirrorV1'); } catch {}
    TeleCore.AccountSync?.prepareUiForLogout?.();
    TeleCore.AccountSync?.purgeWindowSessionMirrorsSync?.();
    let res = await TeleCore.Storage.safeSendMessage({ type: 'CLOUD_AUTH_LOGOUT' }, 8500);
    if (!res?.ok && TeleCore.AccountSync?.signOut) {
      res = await TeleCore.AccountSync.signOut();
    }
    try { localStorage.removeItem('teleCloudSessionMirrorV1'); } catch {}
    TeleCore.AccountSync?.purgeWindowSessionMirrorsSync?.();
    wipePopupRamStateOnLogout();
    popupCloudLogoutBtn.disabled = false;
    await refreshCloudAccountUI();
    setPopupCloudFeedback(`✓ ${res?.message || 'Đã đăng xuất.'}`);
    await TeleCore.AccountSync?.forceLockAuthGateNow?.();
  });

  // Wire Mascot Auto-Theme Toggle, Manual Theme, Solid/Mesh Preset, Blur & Overlay Sliders
  popupThemeFollowsMascotBtn?.addEventListener('click', async () => {
    const followsNow = deskConfig.themeFollowsMascot !== false;
    if (!followsNow) {
      deskConfig = TeleCore.Mascot?.applyMascotSelectionToDesk
        ? TeleCore.Mascot.applyMascotSelectionToDesk(deskConfig, deskConfig.mascotOverride || 'auto', {
            forceThemeSync: true,
            isGoalDone: isPopupDailyGoalMet()
          })
        : { ...deskConfig, themeFollowsMascot: true, customWallpaperSource: 'none', bgPresetId: '', customAccentHex: '' };
    } else {
      const effId = TeleCore.ThemeWorlds?.resolveEffectiveWorldThemeId
        ? TeleCore.ThemeWorlds.resolveEffectiveWorldThemeId(deskConfig, { activeMascot: resolvePopupActiveMascot(), goalMet: isPopupDailyGoalMet() })
        : (deskConfig.worldTheme || 'studio-indigo');
      deskConfig.themeFollowsMascot = false;
      deskConfig.worldTheme = effId;
    }
    await TeleCore.Storage.safeStorageSet({ deskCustomization: deskConfig });
    syncThemeControlsUI();
    await applyThemeAndWorkspaceBackdrop(currentThemeMode);
    syncStylerControlsAndPreview();
  });

  popupWorldThemeSelect?.addEventListener('change', async () => {
    const chosenId = popupWorldThemeSelect.value;
    deskConfig.worldTheme = chosenId;
    deskConfig.themeFollowsMascot = false;
    if (deskConfig.customWallpaperSource === 'mesh' || deskConfig.customWallpaperSource === 'solid') {
      deskConfig.customWallpaperSource = 'none';
      deskConfig.bgPresetId = '';
    }
    await TeleCore.Storage.safeStorageSet({ deskCustomization: deskConfig });
    syncThemeControlsUI();
    await applyThemeAndWorkspaceBackdrop(currentThemeMode);
    syncStylerControlsAndPreview();
  });

  popupBgPresetSelect?.addEventListener('change', async () => {
    const presetId = popupBgPresetSelect.value;
    deskConfig.themeFollowsMascot = false;
    if (!presetId) {
      deskConfig.bgPresetId = '';
      if (deskConfig.customWallpaperSource === 'mesh' || deskConfig.customWallpaperSource === 'solid') {
        deskConfig.customWallpaperSource = 'none';
      }
    } else {
      const pr = TeleCore.ThemeWorlds?.getPresetById?.(presetId);
      deskConfig.bgPresetId = presetId;
      deskConfig.customWallpaperSource = pr?.kind === 'solid' ? 'solid' : 'mesh';
    }
    await TeleCore.Storage.safeStorageSet({ deskCustomization: deskConfig });
    syncThemeControlsUI();
    await applyThemeAndWorkspaceBackdrop(currentThemeMode);
  });

  popupBackdropBlurRange?.addEventListener('input', async () => {
    const px = Number(popupBackdropBlurRange.value) || 0;
    popupBackdropBlurVal.textContent = `${px}px`;
    deskConfig.backdropBlurPx = px;
    document.documentElement.style.setProperty('--backdrop-blur', `${px}px`);
    await TeleCore.Storage.safeStorageSet({ deskCustomization: deskConfig });
  });

  popupBackdropDimRange?.addEventListener('input', async () => {
    const pct = Number(popupBackdropDimRange.value) || 0;
    popupBackdropDimVal.textContent = `${pct}%`;
    deskConfig.backdropDimPct = pct;
    document.documentElement.style.setProperty('--backdrop-dim', (pct / 100).toFixed(2));
    await TeleCore.Storage.safeStorageSet({ deskCustomization: deskConfig });
  });

  popupOpenDeskStudioBtn?.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('flashcards.html?nav=myspace&skipGate=1') });
  });

  const popupSiteDot = document.getElementById('popupSiteDot');
  const popupSiteStatusText = document.getElementById('popupSiteStatusText');
  const popupGrantSiteBtn = document.getElementById('popupGrantSiteBtn');
  const healthNetPill = document.getElementById('healthNetPill');
  const healthAiPill = document.getElementById('healthAiPill');

  async function refreshSmartPopupStatus() {
    if (healthNetPill) {
      const online = navigator.onLine !== false;
      healthNetPill.textContent = online ? '🌐 Online' : '📴 Offline';
      healthNetPill.className = `health-chip ${online ? 'ok' : 'warn'}`;
    }
    const aiCfg = await TeleCore.Storage.safeStorageGet(['aiProvider', 'aiApiKey']);
    if (healthAiPill) {
      const hasKey = Boolean(String(aiCfg.aiApiKey || '').trim());
      const provLbl = (aiCfg.aiProvider || 'gemini') === 'gemini' ? 'Gemini' : 'OpenAI';
      healthAiPill.textContent = hasKey ? `🧠 ${provLbl}: Sẵn sàng` : '🧠 AI: Chưa nhập Key';
      healthAiPill.className = `health-chip ${hasKey ? 'ok' : 'subtle'}`;
    }
    const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true }).catch(() => []);
    let tabUrl = activeTab?.url || activeTab?.pendingUrl || '';
    if (!tabUrl && activeTab?.id) {
      const probe = await sendTabMessageResilient(activeTab, { type: 'GET_ACTIVE_SELECTION_AND_URL' }).catch(() => null);
      if (probe?.url) tabUrl = probe.url;
    }
    if (!popupSiteStatusText || !popupSiteDot) return;
    let access = await TeleCore.Storage.safeSendMessage({
      type: 'CHECK_SITE_ACCESS',
      tabId: activeTab?.id || null,
      url: tabUrl
    });
    if (!access?.ok && tabUrl && TeleCore.SitePolicy?.evaluateUrlPolicy) {
      const siteCfg = await TeleCore.Storage.safeStorageGet(['siteAllowlist', 'siteBlocklist', 'excludedDomains']).catch(() => ({}));
      const mergedBlocks = [
        ...(Array.isArray(siteCfg.siteBlocklist) ? siteCfg.siteBlocklist : (Array.isArray(stored.siteBlocklist) ? stored.siteBlocklist : [])),
        ...(Array.isArray(siteCfg.excludedDomains) ? siteCfg.excludedDomains : (Array.isArray(stored.excludedDomains) ? stored.excludedDomains : []))
      ];
      const allowRules = Array.isArray(siteCfg.siteAllowlist) ? siteCfg.siteAllowlist : (Array.isArray(stored.siteAllowlist) ? stored.siteAllowlist : []);
      const localPolicy = TeleCore.SitePolicy.evaluateUrlPolicy(tabUrl, allowRules, mergedBlocks);
      const localPerm = localPolicy.allowed
        ? await TeleCore.SitePolicy.hasOriginPermission(tabUrl).catch(() => Boolean(localPolicy.isCoreMedia))
        : false;
      access = {
        ok: true,
        eligible: Boolean(localPolicy.allowed),
        hasPermission: Boolean(localPerm),
        policy: localPolicy
      };
    }
    if (!access?.ok || !access.eligible) {
      popupSiteDot.className = 'site-dot blocked';
      popupSiteStatusText.textContent = '🔒 Trang hệ thống / bảo mật không can thiệp';
      popupGrantSiteBtn?.classList.add('hidden');
      return;
    }
    const host = access.policy?.hostname || 'trang này';
    if (access.hasPermission) {
      popupSiteDot.className = 'site-dot ok';
      popupSiteStatusText.textContent = `Hỗ trợ đầy đủ trên ${host}`;
      popupGrantSiteBtn?.classList.add('hidden');
    } else {
      popupSiteDot.className = 'site-dot warn';
      popupSiteStatusText.textContent = `Chưa cấp quyền trên ${host}`;
      popupGrantSiteBtn?.classList.remove('hidden');
      popupGrantSiteBtn.onclick = async () => {
        const req = await TeleCore.SitePolicy.requestOriginPermission(tabUrl);
        if (req.granted && activeTab?.id) {
          await TeleCore.Storage.safeSendMessage({
            type: 'LAZY_LOAD_FEATURE_BUNDLE',
            tabId: activeTab.id,
            url: tabUrl,
            bundle: 'bootstrap'
          });
          await TeleCore.Storage.safeSendMessage({
            type: 'LAZY_LOAD_FEATURE_BUNDLE',
            tabId: activeTab.id,
            url: tabUrl,
            bundle: 'translate_core'
          });
          await refreshSmartPopupStatus();
        }
      };
    }
  }

  healthAiPill?.addEventListener('click', () => {
    dockBtns.forEach((b) => b.classList.toggle('active', b.dataset.tab === 'settings'));
    tabViews.forEach((v) => v.classList.toggle('active', v.id === 'tab-settings'));
    aiApiKeyInput?.focus?.();
  });

  await refreshSmartPopupStatus();

  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (activeTab?.id) {
    sendTabMessageResilient(activeTab, { type: 'GET_PAGE_STATUS' }).then((res) => {
      if (!res?.ok) return;
      if (res.pageType === 'youtube') {
        pageModePill.textContent = 'YouTube Live';
        pageModePill.classList.add('yt');
      } else if (res.pageType === 'netflix') {
        pageModePill.textContent = 'Netflix Live';
        pageModePill.classList.add('yt');
      } else {
        pageModePill.textContent = res.pageTranslated ? 'Web (Song ngữ)' : 'Web Sanctuary';
      }
    });

    sendTabMessageResilient(activeTab, { type: 'GET_MEDIA_SUB_META' }).then((meta) => {
      if (!meta?.isVideoPage) {
        subStatusChip.textContent = 'Trang Web';
        return;
      }
      if (popupSubTrackSelect && Array.isArray(meta.tracks) && meta.tracks.length > 0) {
        popupSubTrackSelect.replaceChildren();
        meta.tracks.forEach((t) => {
          const opt = document.createElement('option');
          opt.value = String(t.index);
          opt.textContent = `${t.name}${t.isAuto ? ' (Auto)' : ''}`;
          popupSubTrackSelect.appendChild(opt);
        });
        subStatusChip.textContent = `${meta.cueCount || meta.tracks.length} câu thoại`;
      } else {
        subStatusChip.textContent = meta.cueCount > 0 ? `${meta.cueCount} câu thoại` : 'Phụ đề sẵn sàng';
      }
    });
  }



  popupOpenSidePanelBtn?.addEventListener('click', async () => {
    try {
      const win = await chrome.windows.getCurrent();
      if (chrome.sidePanel?.open && win?.id) {
        await chrome.sidePanel.open({ windowId: win.id });
        window.close();
        return;
      }
    } catch {}
    chrome.runtime.sendMessage({ type: 'OPEN_SIDE_PANEL' }, () => window.close());
  });

  themeToggleBtn.addEventListener('click', async () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    await applyThemeAndWorkspaceBackdrop(next, true);
    await TeleCore.Storage.safeStorageSet({ theme: next });
  });

  extensionEnabledToggle.addEventListener('change', async () => {
    const on = extensionEnabledToggle.checked;
    mainBodyWrap.classList.toggle('power-off', !on);
    await TeleCore.Storage.safeStorageSet({ extensionEnabled: on });
  });

  startDailySessionBtn.addEventListener('click', async () => {
    const sess = TeleCore.Schema.ensureTodaySession(dailySession, deskConfig.sessionGoalMins);
    if (sess.status === 'idle') {
      sess.status = 'in_progress';
      sess.startedAt = new Date().toISOString();
      await TeleCore.Storage.safeStorageSet({ dailyStudySession: sess });
    }
    chrome.tabs.create({ url: chrome.runtime.getURL('flashcards.html?mode=session') });
  });

  popupBrandHomeBtn?.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('flashcards.html?nav=session&skipGate=1') });
  });

  sancJumpPills.forEach((pill) => {
    pill.addEventListener('click', async () => {
      const target = pill.dataset.jump || 'session';
      if (target === 'youtube_studio' || target === 'videostudio') {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab?.id && /youtube\.com\/watch/i.test(tab.url || '')) {
          await sendTabMessageResilient(tab, { type: 'OPEN_YOUTUBE_VIDEO_STUDIO' });
          window.close();
          return;
        }
        chrome.tabs.create({ url: 'https://www.youtube.com/watch?v=sJ7sRSK2in4&tele_studio=1' });
        return;
      }
      chrome.tabs.create({ url: chrome.runtime.getURL(`flashcards.html?nav=${encodeURIComponent(target)}&skipGate=1`) });
    });
  });

  dueTodayCard.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('flashcards.html?mode=recall') });
  });



  popupAiDigestBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return;
    const res = await sendTabMessageResilient(tab, { type: 'OPEN_AI_VIDEO_DIGEST' });
    if (!res?.ok) {
      subDlStatusMsg.textContent = '💡 Mở Video YouTube/Netflix để AI chọn 5–7 từ trọng tâm.';
      return;
    }
    window.close();
  });


  const popupUnivVideoSubBtn = document.getElementById('popupUnivVideoSubBtn');
  popupUnivVideoSubBtn?.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true }).catch(() => []);
    if (!tab?.id || !tab.url) return;
    if (/youtube\.com\/watch/i.test(tab.url)) {
      subDlStatusMsg.textContent = '💡 Trên YouTube đã có sẵn bộ Phụ đề Song Ngữ chuyên biệt của Tele Language.';
      return;
    }
    popupUnivVideoSubBtn.disabled = true;
    subDlStatusMsg.textContent = '⏳ Đang bật Phụ đề AI Song Ngữ trên Video...';
    try {
      await TeleCore.Storage.safeSendMessage({ type: 'ENSURE_TAB_SCRIPTS', tabId: tab.id, url: tab.url });
      await TeleCore.Storage.safeSendMessage({ type: 'LAZY_LOAD_FEATURE_BUNDLE', tabId: tab.id, url: tab.url, bundle: 'universal_video_sub' });
      const curState = await sendTabMessageResilient(tab, { type: 'UNIV_VIDEO_SUB_QUERY_STATE' });
      if (curState?.active) {
        await sendTabMessageResilient(tab, { type: 'UNIV_VIDEO_SUB_TOGGLE_FROM_POPUP' });
        await TeleCore.Storage.safeSendMessage({ type: 'UNIV_VIDEO_SUB_STOP', tabId: tab.id });
        subDlStatusMsg.textContent = '↩ Đã tắt Phụ đề AI Video.';
      } else {
        const capRes = /^https?:\/\//i.test(tab.url)
          ? await TeleCore.Storage.safeSendMessage({ type: 'UNIV_VIDEO_SUB_START', tabId: tab.id })
          : { ok: false };
        await sendTabMessageResilient(tab, {
          type: 'UNIV_VIDEO_SUB_TOGGLE_FROM_POPUP',
          preCapturedMode: capRes?.ok ? 'offscreen_tab' : ''
        });
        subDlStatusMsg.textContent = '✓ Đã bật Phụ đề AI Song Ngữ trên trang!';
        setTimeout(() => window.close(), 350);
      }
    } finally {
      popupUnivVideoSubBtn.disabled = false;
    }
  });

  popupBilingualWebBtn.addEventListener('click', async () => {
    if (popupBilingualWebBtn.disabled) return;
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return;
    popupBilingualWebBtn.disabled = true;
    subDlStatusMsg.textContent = '⏳ Đang quét & dịch song ngữ toàn bộ trang...';
    try {
      const res = await sendTabMessageResilient(tab, { type: 'TOGGLE_FULL_PAGE_TRANSLATE', mode: 'bilingual' });
      if (!res?.ok) {
        subDlStatusMsg.textContent = res?.error || '⚠️ Trang hệ thống không thể dịch.';
        return;
      }
      if (pageModePill && !/youtube|netflix/i.test(pageModePill.textContent || '')) {
        pageModePill.textContent = res.translated ? 'Web (Song ngữ)' : 'Web Sanctuary';
      }
      subDlStatusMsg.textContent = res.translated
        ? `✓ Đang dịch phủ kín ${res.totalBlocks ? `${res.totalBlocks} đoạn` : 'toàn trang'}!`
        : '↩ Đã khôi phục bản gốc.';
    } finally {
      popupBilingualWebBtn.disabled = false;
    }
  });

  cefrBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      cefrBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const curLang = getActivePopupLang();
      const lvStore = await TeleCore.Storage.safeStorageGet(['cefrFilterByLang']);
      const nextMap = {
        ...(lvStore.cefrFilterByLang && typeof lvStore.cefrFilterByLang === 'object' ? lvStore.cefrFilterByLang : {}),
        [curLang]: btn.dataset.cefr
      };
      await TeleCore.Storage.safeStorageSet({ cefrFilter: btn.dataset.cefr, cefrFilterByLang: nextMap });
    });
  });

  featureInputs.forEach((inp) => {
    inp.addEventListener('change', async () => {
      await TeleCore.Storage.safeStorageSet({ [inp.dataset.feature]: inp.checked });
    });
  });



  togglePreviewSceneBtn.addEventListener('click', () => {
    subConfig.previewScene = subConfig.previewScene === 'bright' ? 'dark' : 'bright';
    persistSubtitleStyler();
  });

  cinemaPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pr = TeleCore.SubtitleStyler.getPresetById(btn.dataset.cpreset);
      if (!pr) return;
      Object.assign(subConfig, pr.config, { presetId: pr.id });
      persistSubtitleStyler();
    });
  });

  popEnColorPicker.addEventListener('input', () => {
    subConfig.presetId = 'custom';
    subConfig.enColor = popEnColorPicker.value;
    persistSubtitleStyler();
  });
  popViColorPicker.addEventListener('input', () => {
    subConfig.presetId = 'custom';
    subConfig.viColor = popViColorPicker.value;
    persistSubtitleStyler();
  });
  popHlColorPicker.addEventListener('input', () => {
    subConfig.presetId = 'custom';
    subConfig.highlightColor = popHlColorPicker.value;
    persistSubtitleStyler();
  });
  popDictColorPicker.addEventListener('input', () => {
    subConfig.presetId = 'custom';
    subConfig.dictationBlankColor = popDictColorPicker.value;
    persistSubtitleStyler();
  });
  popBoxBgPicker.addEventListener('input', () => {
    subConfig.presetId = 'custom';
    subConfig.boxBgColor = popBoxBgPicker.value;
    persistSubtitleStyler();
  });
  popEdgeModeSelect.addEventListener('change', () => {
    subConfig.presetId = 'custom';
    subConfig.edgeMode = popEdgeModeSelect.value;
    persistSubtitleStyler();
  });
  popFontFamilySelect.addEventListener('change', () => {
    subConfig.presetId = 'custom';
    subConfig.fontFamily = popFontFamilySelect.value;
    persistSubtitleStyler();
  });
  popOffsetRange.addEventListener('input', () => {
    subConfig.verticalOffsetPx = Number(popOffsetRange.value);
    persistSubtitleStyler();
  });
  subFontSizeRange.addEventListener('input', () => {
    subConfig.enFontSize = Number(subFontSizeRange.value);
    persistSubtitleStyler();
  });
  subBgOpacityRange.addEventListener('input', () => {
    subConfig.presetId = 'custom';
    subConfig.boxBgOpacity = Number(subBgOpacityRange.value);
    persistSubtitleStyler();
  });

  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cKey = btn.dataset.color;
      swatchBtns.forEach((b) => b.classList.toggle('active', b === btn));
      subConfig.highlightColor = SWATCH_HEX_MAP[cKey] || '#6EE7B7';
      TeleCore.Storage.safeStorageSet({ subHighlightColor: cKey });
      persistSubtitleStyler();
    });
  });

  videoSpeedSelect.addEventListener('change', () => {
    TeleCore.Storage.safeStorageSet({ videoSpeed: Number(videoSpeedSelect.value) || 1.0 });
  });

  popupAutoPauseSuggestToggle?.addEventListener('change', async () => {
    subConfig = TeleCore.Schema.ensureValidSubtitleConfig({
      ...(subConfig || {}),
      autoPauseSuggestEnabled: Boolean(popupAutoPauseSuggestToggle.checked)
    });
    await TeleCore.Storage.safeStorageSet({ subtitleStyleConfig: subConfig });
  });

  resetStylerBtn.addEventListener('click', async () => {
    subConfig = TeleCore.Schema.createDefaultSubtitleStyleConfig();
    videoSpeedSelect.value = '1';
    await TeleCore.Storage.safeStorageSet({ videoSpeed: 1.0, subHighlightColor: 'emerald' });
    await persistSubtitleStyler();
  });

  aiProviderSelect.addEventListener('change', () => {
    const isOpenAI = aiProviderSelect.value === 'openai';
    openaiBaseGroup.classList.toggle('hidden', !isOpenAI);
    if (isOpenAI && aiModelInput.value.startsWith('gemini')) aiModelInput.value = 'gpt-4o-mini';
    if (!isOpenAI && aiModelInput.value.startsWith('gpt')) aiModelInput.value = 'gemini-2.5-flash';
  });

  toggleKeyBtn.addEventListener('click', () => {
    const hidden = aiApiKeyInput.type === 'password';
    aiApiKeyInput.type = hidden ? 'text' : 'password';
    toggleKeyBtn.textContent = hidden ? 'Ẩn' : 'Hiện';
  });

  saveAiBtn.addEventListener('click', async () => {
    setTimeout(refreshSmartPopupStatus, 80);
    await TeleCore.Storage.safeStorageSet({
      aiProvider: aiProviderSelect.value,
      aiModel: aiModelInput.value.trim() || (aiProviderSelect.value === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini'),
      aiBaseUrl: aiBaseUrlInput.value.trim() || 'https://api.openai.com/v1',
      aiApiKey: aiApiKeyInput.value.trim()
    });
    aiConnStatus.textContent = '✓ Đã lưu cấu hình AI!';
  });

  testAiBtn.addEventListener('click', () => {
    aiConnStatus.textContent = '⏳ Đang kiểm tra kết nối API...';
    testAiBtn.disabled = true;
    chrome.runtime.sendMessage(
      {
        type: 'TEST_AI_CONNECTION',
        config: {
          aiProvider: aiProviderSelect.value,
          aiModel: aiModelInput.value.trim() || (aiProviderSelect.value === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini'),
          aiBaseUrl: aiBaseUrlInput.value.trim() || 'https://api.openai.com/v1',
          aiApiKey: aiApiKeyInput.value.trim()
        }
      },
      (res) => {
        testAiBtn.disabled = false;
        if (chrome.runtime.lastError || !res?.ok) {
          aiConnStatus.textContent = `⚠️ ${res?.error || 'Kết nối thất bại.'}`;
          return;
        }
        aiConnStatus.textContent = `✓ Kết nối thành công (${res.latencyMs}ms)!`;
      }
    );
  });

  scBindBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (recordingScBtn && recordingScBtn !== btn) {
        recordingScBtn.classList.remove('recording');
        recordingScBtn.textContent = customShortcuts[recordingScBtn.dataset.scAction];
      }
      recordingScBtn = btn;
      btn.classList.add('recording');
      btn.textContent = 'Nhấn tổ hợp...';
    });
  });

  document.addEventListener('keydown', async (e) => {
    if (!recordingScBtn) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.key === 'Escape') {
      const act = recordingScBtn.dataset.scAction;
      recordingScBtn.classList.remove('recording');
      recordingScBtn.textContent = customShortcuts[act];
      recordingScBtn = null;
      return;
    }
    if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return;
    const mods = [];
    if (e.ctrlKey || e.metaKey) mods.push('Ctrl');
    if (e.altKey) mods.push('Alt');
    if (e.shiftKey) mods.push('Shift');
    if (mods.length === 0) return;
    const k = e.code?.startsWith('Key')
      ? e.code.slice(3).toUpperCase()
      : e.code?.startsWith('Digit')
        ? e.code.slice(5)
        : e.key.toUpperCase();
    const combo = [...mods, k].join('+');
    customShortcuts[recordingScBtn.dataset.scAction] = combo;
    recordingScBtn.classList.remove('recording');
    recordingScBtn = null;
    syncShortcutLabels();
    await TeleCore.Storage.safeStorageSet({ customShortcuts });
  });

  resetShortcutsBtn.addEventListener('click', async () => {
    customShortcuts = { ...DEFAULT_SHORTCUTS };
    syncShortcutLabels();
    await TeleCore.Storage.safeStorageSet({ customShortcuts });
  });

  clearCacheBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ type: 'CLEAR_LRU_CACHE' }, () => refreshCacheStatsUI());
  });

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(u);
  }

  popupExportJsonBtn.addEventListener('click', async () => {
    const jsonStr = await TeleCore.Portability.buildFullBackupJsonString();
    downloadFile(`tele-language-v5.6-backup-${getIsoDateStr()}.json`, jsonStr, 'application/json;charset=utf-8');
    setPopupCloudFeedback('✓ Đã xuất tệp sao lưu toàn diện (.JSON)!');
  });

  popupExportCsvBtn.addEventListener('click', () => {
    const scoped = getScopedPopupVocab();
    const arr = scoped.length ? scoped : vocabList;
    if (!arr.length) {
      setPopupCloudFeedback('ℹ Kho từ vựng đang trống, chưa có thẻ để xuất .CSV.', true);
      return;
    }
    const csvStr = TeleCore.Portability.buildAnkiQuizletCsvString(arr);
    downloadFile(`tele-language-anki-${getActivePopupLang()}-${getIsoDateStr()}.csv`, csvStr, 'text/csv;charset=utf-8');
    setPopupCloudFeedback(`✓ Đã xuất ${arr.length} thẻ (${getActivePopupLang().toUpperCase()}) ra chuẩn Anki (.CSV)!`);
  });

  popupImportBtn.addEventListener('click', () => popupImportInput.click());
  popupImportInput.addEventListener('change', async () => {
    const file = popupImportInput.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = TeleCore.Portability.parseImportedDataPayload(text, file.name);
    if (!parsed?.ok) {
      setPopupCloudFeedback(`⚠ ${parsed?.error || 'Tệp sao lưu không hợp lệ.'}`, true);
      popupImportInput.value = '';
      return;
    }
    const res = await TeleCore.Portability.applyImportedDataPayload(parsed);
    if (res?.ok) {
      const latest = await TeleCore.Storage.safeStorageGet(['vocabList', 'studyActivityDays', 'userLearningProfile']);
      vocabList = Array.isArray(latest.vocabList) ? latest.vocabList : [];
      studyActivityDays = latest.studyActivityDays || studyActivityDays;
      userProfile = TeleCore.Schema.ensureValidProfile(latest.userLearningProfile);
      setPopupCloudFeedback(`✓ Đã nhập dữ liệu thành công (+${res.addedWords} từ mới • Tổng: ${res.totalWords} từ)!`);
      renderProfileAndSessionUI();
      await refreshCloudAccountUI();
    }
    popupImportInput.value = '';
  });

  copyDevEmailBtn?.addEventListener('click', () => {
    try {
      navigator.clipboard?.writeText?.('thang13108@gmail.com')?.catch?.(() => {});
    } catch {}
    copyDevEmailBtn.textContent = '✓ Đã chép Email!';
    setTimeout(() => { copyDevEmailBtn.textContent = '📋 Copy Email'; }, 1800);
  });

  const popupSendFeedbackBtn = document.getElementById('popupSendFeedbackBtn');
  popupSendFeedbackBtn?.addEventListener('click', () => {
    // Synchronous user-gesture handler on native <a href="mailto:..."> (never call mailto: after await/setTimeout or via chrome.tabs.create)
    try {
      navigator.clipboard?.writeText?.('thang13108@gmail.com')?.catch?.(() => {});
    } catch {}
    popupSendFeedbackBtn.textContent = '✓ Đã chép & Mở Mail!';
    setTimeout(() => {
      if (popupSendFeedbackBtn) popupSendFeedbackBtn.textContent = '✉ Góp ý';
    }, 2000);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    if (changes.vocabList) vocabList = Array.isArray(changes.vocabList.newValue) ? changes.vocabList.newValue : [];
    if (changes.studyActivityDays) studyActivityDays = changes.studyActivityDays.newValue || {};
    if (changes.userLearningProfile) userProfile = changes.userLearningProfile.newValue;
    if (changes.dailyStudySession) dailySession = changes.dailyStudySession.newValue;
    if (changes.deskCustomization) {
      deskConfig = TeleCore.Schema.ensureValidDesk(changes.deskCustomization.newValue);
      syncThemeControlsUI();
      applyThemeAndWorkspaceBackdrop(currentThemeMode);
      syncStylerControlsAndPreview();
    }
    if (changes.subtitleStyleConfig) {
      subConfig = TeleCore.Schema.ensureValidSubtitleConfig(changes.subtitleStyleConfig.newValue);
      syncStylerControlsAndPreview();
    }
    if (changes.smartTimerState) {
      smartTimer = TeleCore.Schema.ensureValidSmartTimerState
        ? TeleCore.Schema.ensureValidSmartTimerState(changes.smartTimerState.newValue, deskConfig.sessionGoalMins)
        : (changes.smartTimerState.newValue || smartTimer);
      renderPopupSmartTimerUI();
      syncPopupTimerInterval();
    }
    if (changes.theme) applyThemeAndWorkspaceBackdrop(changes.theme.newValue || 'light');
    if (changes.teleCloudAuthV1 || changes.teleCloudSyncStatusV1 || changes.vocabList) {
      refreshCloudAccountUI();
    }
    if (changes.studyTimeStats) {
      studyTimeStatsCache = changes.studyTimeStats.newValue || null;
      renderProfileAndSessionUI();
      renderPopupStudyTimeAnalytics().catch(() => {});
    }
    if (changes.studyActivityDays || changes.userLearningProfile || changes.dailyStudySession) {
      renderProfileAndSessionUI();
    }
    renderProfileAndSessionUI();
  });

  TeleCore.StudyTimeEngine?.startActiveStudyTimeTracker?.('popup');
  renderPopupStudyTimeAnalytics().catch(() => {});
});
