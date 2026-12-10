/*! Tele Language v5.6.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  if (window.__TELE_GLOBAL_V2__) {
    window.__TELE_TRANSLATE_CORE_READY__ = true;
    return;
  }
  window.__TELE_GLOBAL_V2__ = true;
  window.__TELE_TRANSLATE_CORE_READY__ = true;

  const { safeStorageGet, safeStorageSet, safeSendMessage, isExtensionContextValid } =
    globalThis.TeleCore?.Storage || {};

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

  let settings = {
    extensionEnabled: true,
    selectionTooltip: true,
    doubleClickTranslate: true,
    aiFeatureEnabled: true,
    pageTranslateEnabled: true,
    pageTranslateMode: 'bilingual',
    highlightSavedWords: true,
    directSubTranslate: true,
    targetLang: 'vi',
    theme: 'light',
    customShortcuts: { ...DEFAULT_SHORTCUTS },
    excludedDomains: []
  };

  let isUserLoggedIn = false;
  let deskOutfit = 'none';
  let deskMascotOverride = 'auto';
  let activeAuthPromptCard = null;
  let shadowHost = null;

  function isAuthSessionValid(auth, explicitOut = false, syncStatus = null) {
    if (explicitOut === true || syncStatus?.explicitlyLoggedOut === true || syncStatus?.state === 'logged_out') {
      return false;
    }
    return Boolean(
      auth &&
      typeof auth === 'object' &&
      (auth.userId || auth.user?.id) &&
      (auth.refreshToken || auth.accessToken) &&
      !auth.needsReauth
    );
  }

  function resolveNonEchoLookupMeaning(candidates, rawTerm, targetLang = 'vi', studyLang = 'en') {
    const cleanRaw = String(rawTerm || '').trim();
    const tlBase = String(targetLang || 'vi').toLowerCase().split('-')[0];
    for (const c of candidates) {
      const val = String(c || '').trim();
      if (!val) continue;
      if (tlBase === 'vi' && val.toLowerCase() === cleanRaw.toLowerCase() && /^[a-zA-Z'\s-]+$/.test(cleanRaw)) {
        continue;
      }
      return val;
    }
    const localHit = globalThis.TeleCore?.DeepDict?.lookupLocalInstantLexicon?.(cleanRaw, studyLang);
    if (localHit?.meaning) return localHit.meaning;
    return '';
  }

  async function sendLookupMessageWithWakeRetry(payload) {
    let resp = await safeSendMessage(payload);
    if (!resp?.ok && !resp?.authRequired) {
      await new Promise((r) => setTimeout(r, 160));
      resp = await safeSendMessage(payload);
    }
    return resp;
  }

  let resolveSettingsReady = null;
  const settingsReadyPromise = new Promise((resolve) => {
    resolveSettingsReady = resolve;
  });
  let lastToggleAt = 0;
  let toggleInFlightPromise = null;
  let shadowRoot = null;
  let uiWrap = null;
  let floatingBadgeEl = null;
  let activeSelectionPill = null;
  let activeTooltipCard = null;
  let activeToastEl = null;
  let toastTimer = null;

  let isTooltipPinned = false;
  let isPositionLocked = false;
  let pinnedCardPosition = null; // { left, top }
  let tooltipOpenedAt = 0;
  let pillOpenedAt = 0;
  let activeTooltipSession = null;
  let hoveredCandidate = null;
  let lastSelectedSnippet = '';
  let mouseCoords = { x: 200, y: 200 };

  let pageTranslated = false;
  let activePageTranslateMode = null;
  let bilingualEngine = null;
  const originalTextMap = new Map();

  let savedVocabMap = new Map();
  let savedWordsRegex = null;
  let webHighlightObserver = null;
  let highlightDebounceTimer = null;

  // Safe DOM helpers — NEVER insert literal "null", "undefined", or boolean text nodes!
  function appendSafeChild(parent, child) {
    if (child === null || child === undefined || typeof child === 'boolean' || child === '') return;
    if (Array.isArray(child)) {
      for (const item of child) appendSafeChild(parent, item);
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
    for (const c of children) {
      appendSafeChild(target, c);
    }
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

  function getTodayIsoKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function formatTodayDeckName() {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  }

  function escapeRegex(str) {
    return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function isYouTubeWatch() {
    return location.hostname.includes('youtube.com') && location.pathname === '/watch';
  }

  function isNetflixWatch() {
    return location.hostname.includes('netflix.com') && location.pathname.startsWith('/watch');
  }

  function isDedicatedBuiltinSubHost() {
    return (
      isYouTubeWatch() ||
      isNetflixWatch() ||
      location.hostname.includes('ted.com') ||
      location.hostname.includes('coursera.org')
    );
  }

  function isMediaWatchPage() {
    return isDedicatedBuiltinSubHost() || Boolean(document.querySelector('video'));
  }

  // Extract ONLY the single sentence containing `selectedText` (never whole paragraphs/descriptions)
  function extractContextSentenceAroundSelection(sel, selectedText) {
    const cleanSel = String(selectedText || '').replace(/\s+/g, ' ').trim();
    if (!cleanSel) return '';
    // If user already selected a long passage or multi-sentence text, keep it as-is
    if (cleanSel.length >= 160 || cleanSel.split(/\s+/).length >= 22) {
      return cleanSel.slice(0, 360);
    }
    try {
      const anchorEl = sel?.anchorNode?.nodeType === Node.ELEMENT_NODE
        ? sel.anchorNode
        : sel?.anchorNode?.parentElement;
      const block = anchorEl?.closest?.('p, li, blockquote, td, th, h1, h2, h3, h4, figcaption, dd, span, div');
      const rawBlock = String(block?.innerText || sel?.anchorNode?.textContent || '').replace(/\s+/g, ' ').trim();
      if (!rawBlock || rawBlock.length <= cleanSel.length) return cleanSel;

      // Split into natural sentences
      const sentences = rawBlock.match(/[^.!?;\n]+[.!?;]?/g) || [rawBlock];
      const lowerSel = cleanSel.toLowerCase();
      for (const s of sentences) {
        const trimmed = s.trim();
        if (trimmed.toLowerCase().includes(lowerSel)) {
          if (trimmed.length <= 240) return trimmed;
          const idx = trimmed.toLowerCase().indexOf(lowerSel);
          const start = Math.max(0, idx - 90);
          const end = Math.min(trimmed.length, idx + cleanSel.length + 110);
          return trimmed.slice(start, end).trim();
        }
      }
      const pos = rawBlock.toLowerCase().indexOf(lowerSel);
      if (pos >= 0) {
        const start = Math.max(0, pos - 90);
        const end = Math.min(rawBlock.length, pos + cleanSel.length + 110);
        return rawBlock.slice(start, end).trim();
      }
    } catch {}
    return cleanSel;
  }

  const SHADOW_CSS = `
    :host {
      all: initial;
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 2147483646;
      font-family: "Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button, input, select, textarea { font-family: inherit; }
    button:focus, input:focus, select:focus, textarea:focus { outline: none; }
    button:focus-visible { box-shadow: 0 0 0 2px var(--emerald); }

    .halow-root {
      --bg-canvas: #101528;
      --bg-card: rgba(22, 28, 49, 0.97);
      --bg-elevated: #202946;
      --bg-subtle: rgba(99, 116, 255, 0.10);
      --border: #2E3A61;
      --border-strong: rgba(99, 116, 255, 0.56);
      --text: #F1F5FF;
      --text-soft: #CBD5F0;
      --muted: #8B9AC0;
      --emerald: #6374FF;
      --coral: #4B6BFB;
      --ok: #10B981;
      --shadow: 0 20px 48px rgba(4, 8, 22, 0.56), 0 4px 14px rgba(4, 8, 22, 0.28);
      color: var(--text);
      font-size: 13px;
      line-height: 1.48;
    }
    .halow-root[data-theme="light"] {
      --bg-canvas: #EEF2F7;
      --bg-card: rgba(255, 255, 255, 0.98);
      --bg-elevated: #F4F7FB;
      --bg-subtle: rgba(75, 107, 251, 0.08);
      --border: #E2E8F0;
      --border-strong: rgba(75, 107, 251, 0.42);
      --text: #0F172A;
      --text-soft: #334155;
      --muted: #64748B;
      --emerald: #4B6BFB;
      --coral: #3B82F6;
      --ok: #059669;
      --shadow: 0 18px 44px rgba(15, 23, 42, 0.16), 0 3px 10px rgba(15, 23, 42, 0.06);
    }

    @keyframes halowFadeUp {
      from { opacity: 0; transform: translate3d(0, 7px, 0) scale3d(0.97, 0.97, 1); }
      to { opacity: 1; transform: translate3d(0, 0, 0) scale3d(1, 1, 1); }
    }
    .halow-phonetic {
      font-family: "Noto Sans", "Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    }

    /* Corner Floating Quick Dock (Compact Edition — ~24% smaller footprint) */
    .tele-puff-float-dock {
      position: fixed;
      right: 14px;
      bottom: 74px;
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: var(--bg-card);
      border: 1.25px solid var(--border);
      border-radius: 999px;
      padding: 2.5px 6px 2.5px 3.5px;
      box-shadow: var(--shadow);
      backdrop-filter: blur(18px) saturate(160%);
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      cursor: grab;
      transition: border-color 200ms ease, box-shadow 220ms ease;
      z-index: 2147483644;
      will-change: left, top;
    }
    .tele-puff-float-dock.is-free-pos {
      right: auto;
      bottom: auto;
    }
    .tele-puff-float-dock.is-dragging {
      cursor: grabbing !important;
      border-color: var(--emerald) !important;
      box-shadow: 0 18px 38px rgba(15, 23, 42, 0.34) !important;
    }
    .tele-puff-float-dock.expand-left {
      flex-direction: row-reverse;
      padding: 2.5px 3.5px 2.5px 6px;
    }
    .tele-puff-float-dock:hover {
      transform: translate3d(-1.5px, -1.5px, 0);
      border-color: var(--emerald);
    }
    .tele-puff-float-dock.minimized {
      padding: 2.5px;
      opacity: 0.88;
    }
    .tele-puff-float-dock.minimized .tele-puff-float-actions { display: none; }
    .tele-puff-float-orb {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: var(--bg-elevated);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .tele-puff-float-actions {
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }
    .tele-float-act-btn {
      border: 1px solid var(--border);
      background: var(--bg-elevated);
      color: var(--text);
      border-radius: 999px;
      padding: 2.5px 7px;
      font-size: 10.3px;
      line-height: 1.25;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
    }
    .tele-float-act-btn.active, .tele-float-act-btn:hover {
      background: var(--emerald);
      border-color: var(--emerald);
      color: #ffffff;
    }
    .tele-float-hide-btn {
      border: 1px solid transparent;
      background: transparent;
      color: var(--muted);
      cursor: pointer;
      width: 21px;
      height: 21px;
      min-width: 21px;
      min-height: 21px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
      padding: 0;
      flex-shrink: 0;
      transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    }
    .tele-float-hide-btn:hover {
      background: var(--bg-elevated);
      border-color: var(--border);
      color: var(--text);
    }
    @media (max-width: 900px), (hover: none) and (pointer: coarse) {
      .tele-float-sidepanel-only,
      .halow-sidepanel-only-btn {
        display: none !important;
      }
      .halow-glass-card,
      .halow-glass-card.tier-2 {
        max-width: calc(100vw - 20px) !important;
        max-height: calc(100dvh - 24px) !important;
      }
    }

    /* Selection Pill */
    .halow-sel-pill {
      position: fixed;
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 6px;
      background: var(--bg-card);
      border: 1.5px solid var(--border-strong);
      border-radius: 999px;
      box-shadow: var(--shadow);
      backdrop-filter: blur(14px);
      animation: halowFadeUp 0.14s ease;
      z-index: 2147483646;
    }
    .halow-pill-btn {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--text);
      padding: 6px 11px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 750;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
    }
    .halow-pill-btn:hover {
      background: var(--bg-elevated);
      color: var(--emerald);
    }
    .halow-pill-btn.primary {
      background: var(--emerald);
      color: #ffffff;
    }
    .halow-pill-btn.quiz-accent {
      background: #10B981;
      color: #ffffff;
    }
    .halow-pill-sep { width: 1px; height: 15px; background: var(--border); }

    /* =================================================================
       MODERN DRAGGABLE 2-TIER DICTIONARY & QUIZ POPUP
       ================================================================= */
    .halow-glass-card {
      position: fixed;
      pointer-events: auto;
      background: var(--bg-card);
      border: 1.5px solid var(--border-strong);
      box-shadow: var(--shadow);
      backdrop-filter: blur(18px) saturate(160%);
      -webkit-backdrop-filter: blur(18px) saturate(160%);
      animation: halowFadeUp 0.14s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 2147483647;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .halow-glass-card.is-dragging {
      transition: none !important;
      user-select: none !important;
      box-shadow: 0 26px 60px rgba(4, 8, 22, 0.42), 0 0 0 2px var(--emerald);
    }

    /* Dedicated Drag Handle Header */
    .halow-drag-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 7px 11px;
      background: var(--bg-elevated);
      border-bottom: 1px solid var(--border);
      cursor: grab;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
    }
    .halow-drag-header:active {
      cursor: grabbing;
    }
    .halow-drag-grip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: var(--muted);
      font-size: 11px;
      font-weight: 750;
      letter-spacing: 0.02em;
      white-space: nowrap;
      pointer-events: none;
    }
    .halow-grip-dots {
      font-size: 13px;
      line-height: 1;
      opacity: 0.78;
      letter-spacing: -1px;
    }

    .halow-glass-card.tier-1 {
      width: min(436px, calc(100vw - 16px));
      border-radius: 15px;
    }
    .halow-t1-body {
      padding: 9px 13px 11px;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .halow-t1-row1, .halow-t1-row2 {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      min-width: 0;
    }
    .halow-t1-left {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      flex-wrap: wrap;
    }
    .halow-t1-word {
      font-size: 16.5px;
      font-weight: 800;
      color: var(--text);
      max-width: 185px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .halow-lemma-chip {
      border: 1px solid var(--border-strong);
      background: var(--bg-subtle);
      color: var(--emerald);
      border-radius: 999px;
      padding: 1.5px 8px;
      font-size: 11px;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .halow-lemma-chip:hover {
      background: var(--emerald);
      color: #ffffff;
    }
    .halow-typo-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 5px 10px;
      border-radius: 9px;
      background: rgba(245, 158, 11, 0.13);
      border: 1px solid rgba(245, 158, 11, 0.42);
      color: var(--text);
      font-size: 11.8px;
      margin-bottom: 6px;
    }
    .halow-typo-fix-btn {
      border: none;
      background: #F59E0B;
      color: #ffffff;
      border-radius: 999px;
      padding: 2px 9px;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }
    .halow-t1-ipa {
      font-size: 12px;
      color: var(--muted);
      white-space: nowrap;
      flex-shrink: 0;
      font-family: "Noto Sans", "Public Sans", sans-serif;
    }
    .halow-t1-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .halow-audio-mini {
      border: 1px solid var(--border);
      background: var(--bg-elevated);
      color: var(--text);
      border-radius: 7px;
      height: 24px;
      padding: 0 7px;
      font-size: 10.8px;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
    }
    .halow-audio-mini:hover {
      border-color: var(--emerald);
      color: var(--emerald);
    }
    .halow-t1-save {
      border: none;
      background: var(--emerald);
      color: #ffffff;
      border-radius: 7px;
      height: 25px;
      padding: 0 9px;
      font-size: 11.2px;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
    }
    .halow-t1-save.saved {
      background: var(--ok);
    }

    .halow-t1-meaning {
      font-size: 14.5px;
      font-weight: 800;
      color: var(--emerald);
      line-height: 1.38;
      flex: 1;
      min-width: 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .halow-t1-expand {
      border: 1px solid var(--border);
      background: var(--bg-elevated);
      color: var(--text-soft);
      border-radius: 7px;
      height: 24px;
      padding: 0 9px;
      font-size: 11px;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .halow-t1-expand:hover {
      border-color: var(--emerald);
      color: var(--emerald);
    }

    /* Tier 2 Full Studio Card (2-Row Spacious Header + Windows-Safe Lang Pill) */
    .halow-glass-card.tier-2 {
      width: min(488px, calc(100vw - 16px));
      max-height: calc(100vh - 20px);
      border-radius: 17px;
      border-top: 3px solid var(--emerald);
    }
    .halow-glass-card.tier-2.quiz-wide {
      width: min(532px, calc(100vw - 16px));
    }
    .halow-t2-body-wrap {
      padding: 11px 14px 12px;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      max-height: calc(100vh - 108px);
    }
    .halow-lang-pill {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 25px;
      padding: 0 8px;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: var(--bg-card);
      color: var(--text);
      font-size: 11.2px;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      transition: border-color 0.15s ease, color 0.15s ease;
    }
    .halow-lang-pill:hover,
    .halow-lang-pill:focus-within {
      border-color: var(--emerald);
      color: var(--emerald);
    }
    .halow-lang-pill-label,
    .halow-lang-pill-caret {
      pointer-events: none;
      line-height: 1;
    }
    .halow-lang-pill-caret {
      font-size: 9.5px;
      opacity: 0.78;
    }
    .halow-lang-select {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      border: none;
      margin: 0;
      padding: 0;
      font-size: 12px;
      cursor: pointer;
    }
    .halow-lang-select option {
      background: #182038;
      color: #F1F5FF;
      font-weight: 600;
    }
    .halow-root[data-theme="light"] .halow-lang-select option {
      background: #FFFFFF;
      color: #0F172A;
    }
    .halow-mode-tabs-bar {
      padding: 6px 11px;
      background: var(--bg-canvas);
      border-bottom: 1px solid var(--border);
      flex-shrink: 0;
    }
    .halow-mode-tabs {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      width: 100%;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 9.5px;
      padding: 2.5px;
      gap: 3px;
    }
    .halow-mode-tab {
      border: none;
      background: transparent;
      color: var(--muted);
      font-size: 11.2px;
      font-weight: 750;
      padding: 5.5px 6px;
      border-radius: 7px;
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      text-align: center;
      transition: background-color 0.14s ease, color 0.14s ease;
    }
    .halow-mode-tab:hover:not(.active) {
      background: var(--bg-elevated);
      color: var(--text);
    }
    .halow-mode-tab.active {
      background: var(--emerald);
      color: #ffffff;
      box-shadow: 0 2px 6px rgba(75, 107, 251, 0.28);
    }
    .halow-icon-actions {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
    }
    .halow-icon-btn {
      border: 1px solid transparent;
      background: transparent;
      color: var(--muted);
      min-width: 24px;
      height: 24px;
      padding: 0 5px;
      border-radius: 7px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 11.5px;
      font-weight: 750;
    }
    .halow-icon-btn:hover { background: var(--bg-card); color: var(--text); border-color: var(--border); }
    .halow-icon-btn.pinned {
      color: var(--emerald);
      background: var(--bg-subtle);
      border-color: var(--border-strong);
    }

    .halow-manual-search-bar {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 9px;
      padding: 4px;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: 10px;
    }
    .halow-manual-inp {
      flex: 1;
      min-width: 0;
      border: none;
      background: transparent;
      color: var(--text);
      font-size: 12.6px;
      padding: 4px 8px;
    }
    .halow-manual-go {
      border: none;
      background: var(--emerald);
      color: #ffffff;
      border-radius: 7px;
      padding: 5px 10px;
      font-size: 11.8px;
      font-weight: 700;
      cursor: pointer;
    }

    .halow-term-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }
    .halow-term-left {
      display: flex;
      align-items: baseline;
      gap: 7px;
      flex-wrap: wrap;
      min-width: 0;
    }
    .halow-term-word {
      font-size: 18.5px;
      font-weight: 800;
      color: var(--text);
      word-break: break-word;
    }
    .halow-tags-row {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }
    .halow-tag {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 10.8px;
      font-weight: 750;
      background: var(--bg-subtle);
      color: var(--emerald);
    }
    .halow-tag.neutral {
      background: var(--bg-elevated);
      color: var(--text-soft);
      border: 1px solid var(--border);
    }

    .halow-primary-meaning-card {
      padding: 8px 11px;
      border-radius: 10px;
      background: var(--bg-subtle);
      border: 1px solid var(--border-strong);
      margin-bottom: 8px;
    }
    .halow-meaning-kicker {
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--muted);
      margin-bottom: 2px;
    }
    .halow-meaning-main {
      font-size: 15.5px;
      font-weight: 800;
      color: var(--emerald);
      line-height: 1.38;
    }
    .halow-ranked-groups {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-bottom: 8px;
    }
    .halow-group-item {
      display: flex;
      align-items: baseline;
      gap: 7px;
      font-size: 12.4px;
      color: var(--text-soft);
      line-height: 1.45;
    }
    .halow-pos-mini {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      color: var(--emerald);
      font-size: 10.4px;
      font-weight: 750;
      padding: 1px 8px;
      border-radius: 999px;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .halow-nuance-box {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-left: 3px solid var(--emerald);
      border-radius: 9px;
      padding: 8px 10px;
      font-size: 12.1px;
      line-height: 1.52;
      color: var(--text-soft);
      white-space: pre-line;
      margin-bottom: 8px;
      max-height: 185px;
      overflow-y: auto;
    }
    .halow-struct-chunk-list {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin: 6px 0 8px;
    }
    .halow-struct-chunk {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 5px 9px;
      font-size: 12px;
    }
    .halow-scope-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
      margin-bottom: 7px;
    }

    /* Multi-Question Quiz Solver Box */
    .halow-quiz-box {
      display: flex;
      flex-direction: column;
      gap: 9px;
      max-height: 360px;
      overflow-y: auto;
      padding-right: 3px;
      margin-bottom: 9px;
    }
    .halow-quiz-qcard {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 9px 11px;
      border-radius: 11px;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
    }
    .halow-quiz-qhead {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 6px;
      font-size: 12px;
      color: var(--text-soft);
    }
    .halow-quiz-qnum {
      display: inline-flex;
      align-items: center;
      padding: 1.5px 8px;
      border-radius: 999px;
      background: var(--emerald);
      color: #ffffff;
      font-size: 11px;
      font-weight: 800;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .halow-quiz-ans {
      padding: 8px 10px;
      border-radius: 9px;
      background: rgba(16, 185, 129, 0.14);
      border: 1.5px solid #10B981;
      color: var(--text);
      font-size: 13px;
      font-weight: 800;
    }
    .halow-quiz-ans.needs-ai {
      background: rgba(245, 158, 11, 0.14);
      border-color: #F59E0B;
      color: var(--text);
    }
    .halow-auth-gate-card {
      position: fixed;
      pointer-events: auto;
      width: 328px;
      max-width: calc(100vw - 20px);
      background: var(--bg-card);
      border: 1.5px solid var(--border-strong);
      border-radius: 15px;
      padding: 13px 14px;
      box-shadow: var(--shadow);
      backdrop-filter: blur(18px) saturate(165%);
      display: flex;
      flex-direction: column;
      gap: 9px;
      animation: halowFadeUp 0.16s ease;
      z-index: 2147483647;
    }
    .halow-auth-cta-btn {
      width: 100%;
      border: none;
      border-radius: 10px;
      padding: 9px 12px;
      background: linear-gradient(135deg, #4B6BFB 0%, #6374FF 100%);
      color: #FFFFFF;
      font-size: 12.2px;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      box-shadow: 0 6px 18px rgba(75, 107, 251, 0.34);
    }
    .halow-auth-cta-btn:hover {
      filter: brightness(1.06);
    }
    .halow-quiz-elim {
      padding: 5px 9px;
      border-radius: 8px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      font-size: 11.6px;
      color: var(--text-soft);
    }

    /* Deep Dict Embedded Styles */
    .tele-deep-dict-panel {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 225px;
      overflow-y: auto;
      padding-right: 4px;
      margin-bottom: 9px;
      border-top: 1px solid var(--border);
      padding-top: 8px;
    }
    .tele-dd-section { display: flex; flex-direction: column; gap: 4px; }
    .tele-dd-sec-title { font-size: 10.8px; font-weight: 800; text-transform: uppercase; color: var(--emerald); }
    .tele-dd-meta-box, .tele-dd-ex-card, .tele-dd-syn-row, .tele-dd-mistake-box {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: 9px;
      padding: 7px 10px;
      font-size: 11.8px;
      color: var(--text-soft);
    }
    .tele-dd-pattern {
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 11.2px;
      color: var(--emerald);
      background: var(--bg-subtle);
      padding: 1px 6px;
      border-radius: 5px;
    }
    .tele-dd-list, .tele-dd-colloc-list { display: flex; flex-direction: column; gap: 4px; }
    .tele-dd-ex-en { display: flex; justify-content: space-between; gap: 6px; color: var(--text); font-weight: 650; }
    .tele-dd-ex-vi { color: var(--muted); margin-top: 2px; font-size: 11.5px; }
    .tele-dd-mini-btn {
      border: 1px solid var(--border);
      background: var(--bg-card);
      color: var(--emerald);
      border-radius: 6px;
      padding: 1px 6px;
      font-size: 10.8px;
      cursor: pointer;
      flex-shrink: 0;
    }
    .tele-dd-colloc-item {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 6px;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 5px 8px;
      font-size: 11.8px;
    }
    .tele-dd-colloc-term, .tele-dd-syn-chip {
      border: none;
      background: var(--bg-subtle);
      color: var(--emerald);
      border-radius: 6px;
      padding: 2px 7px;
      font-size: 11.5px;
      font-weight: 750;
      cursor: pointer;
    }
    .tele-dd-mistake-box { border-left: 3px solid #f59e0b; }
    .tele-dd-wrong { color: #ef4444; font-weight: 700; }
    .tele-dd-right { color: #10b981; font-weight: 700; }

    .halow-card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid var(--border);
    }
    .halow-ai-btn {
      background: var(--bg-elevated);
      color: var(--emerald);
      border: 1px solid var(--border-strong);
      border-radius: 9px;
      padding: 6px 10px;
      font-size: 11.6px;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
    }
    .halow-ai-btn:hover {
      background: var(--emerald);
      color: #ffffff;
    }
    .halow-save-btn {
      flex: 1;
      background: var(--emerald);
      color: #ffffff;
      border: none;
      border-radius: 9px;
      padding: 7px 12px;
      font-size: 12.2px;
      font-weight: 750;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    .halow-save-btn.saved { background: var(--ok); }

    .halow-toast {
      position: fixed;
      right: 20px;
      bottom: 22px;
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 250px;
      max-width: 390px;
      background: var(--bg-card);
      border: 1.5px solid var(--border-strong);
      border-radius: 12px;
      padding: 10px 14px;
      box-shadow: var(--shadow);
      animation: halowFadeUp 0.16s ease;
      z-index: 2147483647;
    }
    .halow-toast-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--emerald); flex-shrink: 0; }
    .halow-toast-dot.slate { background: #64748b; }
    .halow-toast-dot.amber { background: #f59e0b; }
    .halow-toast-body { flex: 1; min-width: 0; }
    .halow-toast-title { font-size: 12.5px; font-weight: 800; color: var(--text); }
    .halow-toast-msg { font-size: 11.5px; color: var(--muted); margin-top: 1px; }
    .halow-toast-badge {
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 800;
      background: var(--bg-subtle);
      color: var(--emerald);
    }
  `;

  function ensureShadowUI() {
    const mountTarget = document.fullscreenElement || document.body || document.documentElement;
    if (!mountTarget) return null;
    if (!shadowHost) {
      shadowHost = document.createElement('div');
      shadowHost.id = 'halow-global-shadow-host';
      shadowRoot = shadowHost.attachShadow({ mode: 'open' });
      const styleEl = document.createElement('style');
      styleEl.textContent = SHADOW_CSS;
      uiWrap = document.createElement('div');
      uiWrap.className = 'halow-root';
      uiWrap.setAttribute('data-theme', settings.theme || 'light');
      shadowRoot.append(styleEl, uiWrap);
    }
    if (shadowHost.parentElement !== mountTarget) {
      mountTarget.appendChild(shadowHost);
    }
    uiWrap.setAttribute('data-theme', settings.theme || 'light');
    return uiWrap;
  }

  function clampCoordinatesToViewport(left, top, width, height, margin = 8) {
    const maxW = Math.max(margin, window.innerWidth - width - margin);
    const maxH = Math.max(margin, window.innerHeight - height - margin);
    return {
      left: Math.round(Math.min(Math.max(margin, left), maxW)),
      top: Math.round(Math.min(Math.max(margin, top), maxH))
    };
  }

  function clampExistingNodeToViewport(node) {
    if (!node || !node.isConnected) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const clamped = clampCoordinatesToViewport(rect.left, rect.top, rect.width, rect.height, 8);
    node.style.left = `${clamped.left}px`;
    node.style.top = `${clamped.top}px`;
  }

  window.addEventListener('resize', () => {
    clampExistingNodeToViewport(activeTooltipCard);
    clampExistingNodeToViewport(activeSelectionPill);
  }, { passive: true });

  // Attach smooth pointerdown / pointermove / pointerup dragging with viewport clamping (never swallowing control clicks)
  function bindDragHandle(handleNode, cardNode, onUserDragged) {
    if (!handleNode || !cardNode) return;
    const DRAG_EXCLUDE_SELECTOR = 'button, select, option, input, textarea, a, .halow-mode-tabs, .halow-mode-tabs-bar, .halow-lang-pill, .halow-icon-actions';
    const isInteractiveControl = (ev) => {
      const path = typeof ev.composedPath === 'function' ? ev.composedPath() : [];
      for (const n of path) {
        if (n === handleNode || n === cardNode) break;
        if (n && n.nodeType === 1 && typeof n.matches === 'function' && n.matches(DRAG_EXCLUDE_SELECTOR)) {
          return true;
        }
      }
      return Boolean(ev.target?.closest?.(DRAG_EXCLUDE_SELECTOR));
    };

    let pointerActive = false;
    let dragging = false;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    handleNode.addEventListener('mousedown', (e) => {
      if (isInteractiveControl(e)) return;
      e.stopPropagation();
    });

    handleNode.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      if (isInteractiveControl(e)) return;
      e.preventDefault();
      e.stopPropagation();
      const rect = cardNode.getBoundingClientRect();
      pointerActive = true;
      dragging = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      try {
        handleNode.setPointerCapture(pointerId);
      } catch {}
    });

    handleNode.addEventListener('pointermove', (e) => {
      if (!pointerActive || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!dragging && Math.abs(dx) <= 2 && Math.abs(dy) <= 2) return;
      if (!dragging) {
        dragging = true;
        cardNode.classList.add('is-dragging');
      }
      e.preventDefault();
      e.stopPropagation();
      const rect = cardNode.getBoundingClientRect();
      const next = clampCoordinatesToViewport(
        origLeft + dx,
        origTop + dy,
        rect.width || 440,
        rect.height || 120,
        8
      );
      cardNode.style.left = `${next.left}px`;
      cardNode.style.top = `${next.top}px`;
      onUserDragged?.(next);
    });

    const finishDrag = (e) => {
      if (!pointerActive || (pointerId !== null && e.pointerId !== pointerId)) return;
      pointerActive = false;
      const wasDragging = dragging;
      dragging = false;
      cardNode.classList.remove('is-dragging');
      try {
        if (pointerId !== null) handleNode.releasePointerCapture(pointerId);
      } catch {}
      pointerId = null;
      if (wasDragging) clampExistingNodeToViewport(cardNode);
    };

    handleNode.addEventListener('pointerup', finishDrag);
    handleNode.addEventListener('pointercancel', finishDrag);
  }

  let floatMinimized = false;
  let floatDismissedForPage = false;

  function removeAuthPromptCard() {
    if (activeAuthPromptCard) {
      activeAuthPromptCard.remove();
      activeAuthPromptCard = null;
    }
  }

  function showContentAuthRequiredPrompt({ x = window.innerWidth - 200, y = window.innerHeight - 120, preferAbove = true } = {}) {
    if (!settings.extensionEnabled) return;
    removeSelectionPill();
    removeGlassTooltip(true);
    removeAuthPromptCard();
    const root = ensureShadowUI();
    if (!root) return;

    const card = el('div', { className: 'halow-auth-gate-card' }, [
      el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:8px;' }, [
        el('strong', { style: 'font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;', text: '🔒 Yêu cầu đăng nhập Tele Language' }),
        el('button', {
          type: 'button',
          className: 'tele-float-hide-btn',
          text: '✕',
          title: 'Đóng',
          onClick: (ev) => {
            ev.stopPropagation();
            removeAuthPromptCard();
          }
        })
      ]),
      el('div', {
        style: 'font-size:11.8px;color:var(--text-soft);line-height:1.45;',
        text: 'Đăng nhập hoặc đăng ký tài khoản miễn phí để tra từ, dịch song ngữ, giải đề trắc nghiệm & đồng bộ kho thẻ SM-2 riêng biệt.'
      }),
      el('button', {
        type: 'button',
        className: 'halow-auth-cta-btn',
        text: '🔑 Đăng nhập để mở khóa toàn bộ tính năng',
        onClick: (ev) => {
          ev.stopPropagation();
          removeAuthPromptCard();
          safeSendMessage({ type: 'OPEN_AUTH_LOGIN_PAGE' });
        }
      })
    ]);
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click'].forEach((evName) => {
      card.addEventListener(evName, (ev) => ev.stopPropagation());
    });
    root.appendChild(card);
    activeAuthPromptCard = card;
    positionFloatingElement(card, x, y, preferAbove, 328, 128);
  }

  let webFloatSavedPos = null; // { xPct, yPct }
  let webFloatSuppressClickUntil = 0;

  safeStorageGet(['teleWebFloatingMascotPosV1']).then((st) => {
    if (st?.teleWebFloatingMascotPosV1 && typeof st.teleWebFloatingMascotPosV1 === 'object') {
      webFloatSavedPos = st.teleWebFloatingMascotPosV1;
      if (floatingBadgeEl) applyWebFloatSavedPosition(floatingBadgeEl);
    }
  }).catch(() => {});

  function isMobileOrTouchWebEnv() {
    const vw = window.innerWidth || 1280;
    const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const uaMob = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
    return vw <= 900 || coarse || uaMob;
  }

  function reclampDockInsideViewport(dockNode, prevAnchor = null) {
    if (!dockNode || !dockNode.isConnected) return;
    const vw = Math.max(320, window.innerWidth || 1280);
    const vh = Math.max(240, window.innerHeight || 800);
    const rect = dockNode.getBoundingClientRect();
    const w = Math.max(42, rect.width || 46);
    const h = Math.max(40, rect.height || 44);
    if (!dockNode.classList.contains('is-free-pos') && !webFloatSavedPos) {
      dockNode.classList.toggle('expand-left', rect.left + w / 2 > vw * 0.55);
      return;
    }
    dockNode.classList.add('is-free-pos');
    let targetLeft = rect.left;
    let targetTop = rect.top;
    if (prevAnchor && typeof prevAnchor.right === 'number' && prevAnchor.preferRight) {
      targetLeft = prevAnchor.right - w;
    } else if (webFloatSavedPos && !prevAnchor) {
      const anchorRight = Number(webFloatSavedPos.xPct ?? 92) > 50;
      if (anchorRight && typeof webFloatSavedPos.rightGapPx === 'number') {
        targetLeft = vw - w - webFloatSavedPos.rightGapPx;
      } else {
        targetLeft = (Number(webFloatSavedPos.xPct ?? 92) / 100) * vw - w / 2;
      }
      targetTop = (Number(webFloatSavedPos.yPct ?? 86) / 100) * vh - h / 2;
    }
    const clamped = clampCoordinatesToViewport(targetLeft, targetTop, w, h, 10);
    dockNode.style.left = `${Math.round(clamped.left)}px`;
    dockNode.style.top = `${Math.round(clamped.top)}px`;
    dockNode.classList.toggle('expand-left', clamped.left + w / 2 > vw * 0.55);
  }

  function applyWebFloatSavedPosition(dockNode) {
    if (!dockNode || !webFloatSavedPos) return;
    reclampDockInsideViewport(dockNode, null);
  }

  window.addEventListener('resize', () => {
    if (floatingBadgeEl) reclampDockInsideViewport(floatingBadgeEl, null);
  }, { passive: true });

  function toggleManualCornerLookupFromDock() {
    if (activeTooltipCard && activeTooltipCard.isConnected && activeTooltipSession?.manualSearchMode) {
      removeGlassTooltip(true);
      return;
    }
    if (!floatingBadgeEl) {
      openManualCornerLookup();
      return;
    }
    const rect = floatingBadgeEl.getBoundingClientRect();
    openManualCornerLookup(rect.left + rect.width / 2, rect.top);
  }

  function openManualCornerLookup(anchorX = window.innerWidth - 240, anchorY = window.innerHeight - 120) {
    if (!isUserLoggedIn) {
      const preferAbove = anchorY > window.innerHeight * 0.45;
      showContentAuthRequiredPrompt({ x: anchorX, y: anchorY, preferAbove });
      return;
    }
    const preferAbove = anchorY > window.innerHeight * 0.48;
    openGlassTooltip({
      text: lastSelectedSnippet || 'resilient',
      context: '',
      x: anchorX,
      y: preferAbove ? anchorY - 6 : anchorY + 18,
      preferAbove,
      tier: 2,
      initialMode: 'dict',
      pinnedByClick: true,
      manualSearchMode: true
    });
  }

  function bindWebFloatingMascotFreeDrag(dockNode, orbMount) {
    let activePtr = null;
    let dragging = false;
    let startedOnActionBtn = false;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;
    let lastMoveX = 0;
    let lastMoveY = 0;
    let rafMove = null;

    dockNode.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      const rect = dockNode.getBoundingClientRect();
      activePtr = e.pointerId;
      dragging = false;
      startedOnActionBtn = Boolean(e.target?.closest?.('button'));
      startX = e.clientX;
      startY = e.clientY;
      lastMoveX = e.clientX;
      lastMoveY = e.clientY;
      startLeft = rect.left;
      startTop = rect.top;
    }, true);

    dockNode.addEventListener('pointermove', (e) => {
      if (activePtr === null || e.pointerId !== activePtr) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const dist = Math.hypot(dx, dy);
      const dragThreshold = startedOnActionBtn ? 12 : 9;

      if (!dragging && dist >= dragThreshold) {
        dragging = true;
        dockNode.classList.add('is-dragging', 'is-free-pos');
        try { dockNode.setPointerCapture(e.pointerId); } catch {}
      }
      if (!dragging) return;

      e.preventDefault();
      e.stopPropagation();
      const vx = e.clientX - lastMoveX;
      const vy = e.clientY - lastMoveY;
      lastMoveX = e.clientX;
      lastMoveY = e.clientY;

      if (rafMove === null) {
        rafMove = requestAnimationFrame(() => {
          rafMove = null;
          if (!dragging) return;
          const rect = dockNode.getBoundingClientRect();
          const clamped = clampCoordinatesToViewport(
            startLeft + (lastMoveX - startX),
            startTop + (lastMoveY - startY),
            rect.width || 48,
            rect.height || 44,
            10
          );
          dockNode.style.left = `${Math.round(clamped.left)}px`;
          dockNode.style.top = `${Math.round(clamped.top)}px`;
          dockNode.classList.toggle('expand-left', clamped.left + (rect.width || 48) / 2 > window.innerWidth * 0.55);
          globalThis.TeleCore?.Mascot?.setDragVelocityTilt?.(orbMount, vx, vy);
        });
      }
    }, true);

    const endDrag = (e) => {
      if (activePtr === null || (e.pointerId !== undefined && e.pointerId !== activePtr)) return;
      if (rafMove !== null) {
        cancelAnimationFrame(rafMove);
        rafMove = null;
      }
      const wasDragging = dragging;
      activePtr = null;
      dragging = false;
      startedOnActionBtn = false;
      dockNode.classList.remove('is-dragging');
      globalThis.TeleCore?.Mascot?.setDragVelocityTilt?.(orbMount, 0, 0);

      if (wasDragging) {
        webFloatSuppressClickUntil = Date.now() + 260;
        e.preventDefault();
        e.stopPropagation();

        const rect = dockNode.getBoundingClientRect();
        const vw = Math.max(320, window.innerWidth || 1280);
        const vh = Math.max(240, window.innerHeight || 800);
        let finalLeft = rect.left;
        if (finalLeft <= 26) finalLeft = 10;
        else if (vw - (finalLeft + rect.width) <= 26) finalLeft = vw - rect.width - 10;
        const clamped = clampCoordinatesToViewport(finalLeft, rect.top, rect.width, rect.height, 10);
        dockNode.style.left = `${Math.round(clamped.left)}px`;
        dockNode.style.top = `${Math.round(clamped.top)}px`;
        const isRightHalf = clamped.left + rect.width / 2 > vw * 0.5;
        dockNode.classList.toggle('expand-left', clamped.left + rect.width / 2 > vw * 0.55);

        webFloatSavedPos = {
          xPct: Number((((clamped.left + rect.width / 2) / vw) * 100).toFixed(2)),
          yPct: Number((((clamped.top + rect.height / 2) / vh) * 100).toFixed(2)),
          rightGapPx: isRightHalf ? Math.max(10, Math.round(vw - (clamped.left + rect.width))) : null
        };
        safeStorageSet({ teleWebFloatingMascotPosV1: webFloatSavedPos });
      }
    };

    dockNode.addEventListener('pointerup', endDrag, true);
    dockNode.addEventListener('pointercancel', endDrag, true);

    dockNode.addEventListener('click', (e) => {
      if (Date.now() < webFloatSuppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation?.();
      }
    }, true);
  }

  function renderInPageFloatingBadge() {
    if (
      !settings.extensionEnabled ||
      floatDismissedForPage ||
      settings.excludedDomains.includes(location.hostname) ||
      isDedicatedBuiltinSubHost() ||
      document.fullscreenElement ||
      location.protocol.startsWith('chrome')
    ) {
      floatingBadgeEl?.remove();
      floatingBadgeEl = null;
      return;
    }
    const root = ensureShadowUI();
    if (!root) return;
    if (!floatingBadgeEl) {
      const orbMount = el('div', {
        className: 'tele-puff-float-orb',
        title: 'Tele Language — Click mở bảng tra từ / Kéo giữ để di chuyển 360°'
      });
      if (!globalThis.TeleCore?.Mascot?.mountMascot && window.__teleEnsureBundle) {
        window.__teleEnsureBundle('mascot').then((ok) => {
          if (ok && settings.extensionEnabled) {
            floatingBadgeEl?.remove();
            floatingBadgeEl = null;
            renderInPageFloatingBadge();
          }
        });
      }
      if (globalThis.TeleCore?.Mascot?.mountMascot) {
        const chosenVariant = (deskMascotOverride && deskMascotOverride !== 'auto') ? deskMascotOverride : 'puff';
        globalThis.TeleCore.Mascot.mountMascot(orbMount, {
          variant: chosenVariant,
          expression: 'idle',
          outfit: isUserLoggedIn ? (deskOutfit || 'none') : 'none',
          size: 22,
          eyeFollow: true,
          bounceOnClick: false,
          soundOnClick: false
        });
      } else if (globalThis.TeleCore?.Mascot?.createMascotSvg) {
        const chosenVariant = (deskMascotOverride && deskMascotOverride !== 'auto') ? deskMascotOverride : 'puff';
        const svg = globalThis.TeleCore.Mascot.createMascotSvg({
          variant: chosenVariant,
          outfit: isUserLoggedIn ? (deskOutfit || 'none') : 'none',
          size: 21,
          interactive: true
        });
        orbMount.appendChild(svg);
      } else {
        orbMount.textContent = isUserLoggedIn ? '🔍' : '🔒';
      }
      const setDockMinimizedState = (nextMin) => {
        if (!floatingBadgeEl) return;
        const prevRect = floatingBadgeEl.getBoundingClientRect();
        const vw = Math.max(320, window.innerWidth || 1280);
        const preferRight = (prevRect.left + prevRect.width / 2) > vw * 0.5;
        const prevAnchor = { right: prevRect.right, top: prevRect.top, preferRight };
        floatMinimized = Boolean(nextMin);
        floatingBadgeEl.classList.toggle('minimized', floatMinimized);
        requestAnimationFrame(() => reclampDockInsideViewport(floatingBadgeEl, prevAnchor));
      };

      orbMount.addEventListener('click', (e) => {
        e.stopPropagation();
        if (Date.now() < webFloatSuppressClickUntil) return;
        globalThis.TeleCore?.Mascot?.triggerSquishBounce?.(orbMount, deskMascotOverride || 'puff', false);
        // Clean toggle: expand dock if minimized; collapse dock if expanded (never force-open 488px card on orb toggle)
        setDockMinimizedState(!floatMinimized);
      });

      const manualBtn = el('button', {
        type: 'button',
        className: 'tele-float-act-btn',
        title: 'Đóng / Mở hộp Tra từ & Giải bài tập trắc nghiệm',
        text: '🔍 Tra từ',
        onClick: (e) => {
          e.stopPropagation();
          if (Date.now() < webFloatSuppressClickUntil) return;
          toggleManualCornerLookupFromDock();
        }
      });

      const isUnivSubOn = Boolean(globalThis.TeleCore?.UniversalVideoSub?.isActive?.());
      const univSubBtn = el('button', {
        type: 'button',
        className: `tele-float-act-btn tele-float-univ-sub-btn ${isUnivSubOn ? 'active' : ''}`,
        title: 'Bật / Tắt Phụ đề AI Song Ngữ cho mọi Video không có phụ đề (Google Drive, web phim, video tải sẵn)',
        text: isUnivSubOn ? '🎬 Phụ đề • Bật' : '🎬 Phụ đề',
        onClick: async (e) => {
          e.stopPropagation();
          if (Date.now() < webFloatSuppressClickUntil) return;
          if (!globalThis.TeleCore?.UniversalVideoSub) {
            if (typeof window.__teleEnsureBundle === 'function') {
              await window.__teleEnsureBundle('universal_video_sub');
            } else {
              await safeSendMessage({ type: 'LAZY_LOAD_FEATURE_BUNDLE', bundle: 'universal_video_sub', url: location.href });
            }
          }
          if (globalThis.TeleCore?.UniversalVideoSub?.toggle) {
            await globalThis.TeleCore.UniversalVideoSub.toggle({
              onStateChange: (activeNow) => {
                univSubBtn.classList.toggle('active', Boolean(activeNow));
                univSubBtn.textContent = activeNow ? '🎬 Phụ đề • Bật' : '🎬 Phụ đề';
              }
            });
          } else {
            showHalowToast({ title: 'Phụ đề AI Video', message: 'Không thể nạp mô-đun phụ đề trên trang này.', tone: 'warn' });
          }
        }
      });

      const transBtn = el('button', {
        type: 'button',
        className: `tele-float-act-btn tele-float-bilingual-btn ${pageTranslated ? 'active' : ''}`,
        text: pageTranslated ? '↩ Bản gốc' : '📖 Song ngữ',
        onClick: async (e) => {
          e.stopPropagation();
          if (Date.now() < webFloatSuppressClickUntil) return;
          await toggleFullPageTranslate(settings.targetLang || 'vi', 'bilingual');
          transBtn.textContent = pageTranslated ? '↩ Bản gốc' : '📖 Song ngữ';
          transBtn.classList.toggle('active', pageTranslated);
        }
      });

      const minToggleBtn = el('button', {
        type: 'button',
        className: 'tele-float-hide-btn',
        title: 'Thu gọn thành biểu tượng Linh vật tròn',
        'aria-label': 'Thu gọn thanh công cụ',
        text: '–',
        onClick: (e) => {
          e.stopPropagation();
          if (Date.now() < webFloatSuppressClickUntil) return;
          setDockMinimizedState(true);
        }
      });

      const hideBtn = el('button', {
        type: 'button',
        className: 'tele-float-hide-btn',
        title: 'Ẩn nút góc trên trang này',
        text: '✕',
        onClick: (e) => {
          e.stopPropagation();
          if (Date.now() < webFloatSuppressClickUntil) return;
          floatDismissedForPage = true;
          floatingBadgeEl?.remove();
          floatingBadgeEl = null;
        }
      });

      const loginUnlockBtn = el('button', {
        type: 'button',
        className: 'tele-float-act-btn active',
        title: 'Đăng nhập tài khoản Tele Language để sử dụng',
        text: '🔒 Đăng nhập để mở khóa toàn bộ tính năng',
        onClick: (e) => {
          e.stopPropagation();
          if (Date.now() < webFloatSuppressClickUntil) return;
          safeSendMessage({ type: 'OPEN_AUTH_LOGIN_PAGE' });
        }
      });

      const actionItems = (isUserLoggedIn
        ? [manualBtn, univSubBtn, transBtn, minToggleBtn, hideBtn]
        : [loginUnlockBtn, hideBtn]).filter(Boolean);

      floatingBadgeEl = el('div', { className: `tele-puff-float-dock ${floatMinimized ? 'minimized' : ''}` }, [
        orbMount,
        el('div', { className: 'tele-puff-float-actions' }, actionItems)
      ]);
      ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click'].forEach((evName) => {
        floatingBadgeEl.addEventListener(evName, (ev) => ev.stopPropagation());
      });
      bindWebFloatingMascotFreeDrag(floatingBadgeEl, orbMount);
      root.appendChild(floatingBadgeEl);
      if (webFloatSavedPos) {
        requestAnimationFrame(() => applyWebFloatSavedPosition(floatingBadgeEl));
      }
    } else {
      const transBtn = floatingBadgeEl.querySelector('.tele-float-bilingual-btn');
      if (transBtn) {
        transBtn.textContent = pageTranslated ? '↩ Bản gốc' : '📖 Song ngữ';
        transBtn.classList.toggle('active', pageTranslated);
      }
    }
  }

  document.addEventListener('fullscreenchange', () => {
    if (shadowHost) ensureShadowUI();
    renderInPageFloatingBadge();
  });

  function showHalowToast({ title = 'Tele Language', message = '', badge = '', tone = 'emerald', duration = 2600 }) {
    const root = ensureShadowUI();
    if (!root) return;
    if (activeToastEl) {
      activeToastEl.remove();
      activeToastEl = null;
    }
    clearTimeout(toastTimer);
    const badgeNode = badge
      ? el('span', { className: `halow-toast-badge ${tone === 'slate' ? 'slate' : ''}`, text: badge })
      : null;
    activeToastEl = el('div', { className: 'halow-toast' }, [
      el('span', { className: `halow-toast-dot ${tone}` }),
      el('div', { className: 'halow-toast-body' }, [
        el('div', { className: 'halow-toast-title', text: title }),
        message ? el('div', { className: 'halow-toast-msg', text: message }) : null
      ]),
      badgeNode
    ]);
    root.appendChild(activeToastEl);
    if (duration > 0) {
      toastTimer = setTimeout(() => {
        activeToastEl?.remove();
        activeToastEl = null;
      }, duration);
    }
  }

  window.addEventListener('halow:toast', (e) => {
    if (e?.detail) showHalowToast(e.detail);
  });

  function collectCurrentVideoMetadata(explicitTs, explicitUrl, explicitThumb, explicitTitle, explicitDuration) {
    if (!isMediaWatchPage() && typeof explicitTs !== 'number') {
      return {
        sourceType: 'web',
        videoTimestamp: null,
        url: explicitUrl || location.href,
        videoId: '',
        videoTitle: document.title || '',
        videoThumbnail: '',
        videoDuration: 0
      };
    }
    const videoEl = document.querySelector('video');
    const sec = typeof explicitTs === 'number' && !Number.isNaN(explicitTs)
      ? Math.max(0, Math.floor(explicitTs))
      : videoEl
        ? Math.max(0, Math.floor(videoEl.currentTime || 0))
        : 0;
    let finalUrl = explicitUrl || location.href;
    let videoId = '';
    try {
      const u = new URL(finalUrl);
      if (u.hostname.includes('youtube.com')) {
        videoId = u.searchParams.get('v') || '';
      }
      u.searchParams.set('t', `${sec}s`);
      finalUrl = u.toString();
    } catch {}
    const pageTitle = explicitTitle ||
      document.querySelector('h1.ytd-watch-metadata')?.textContent?.trim() ||
      document.title.replace(/\s*-\s*YouTube$/i, '').trim();
    const thumbnail = explicitThumb || (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : '');
    const duration = explicitDuration || (videoEl && Number.isFinite(videoEl.duration) ? Math.round(videoEl.duration) : 0);
    const sourceType = isNetflixWatch() ? 'netflix' : isYouTubeWatch() ? 'youtube' : 'web';
    return {
      sourceType,
      videoTimestamp: sec,
      url: finalUrl,
      videoId,
      videoTitle: pageTitle,
      videoThumbnail: thumbnail,
      videoDuration: duration
    };
  }

  async function saveVocabItemsBatch(rawItems) {
    if (!isUserLoggedIn) {
      showContentAuthRequiredPrompt({ x: mouseCoords.x, y: mouseCoords.y, preferAbove: true });
      return [];
    }
    if (!Array.isArray(rawItems) || rawItems.length === 0) return [];
    const store = await safeStorageGet([
      'vocabList',
      'vocabDecks',
      'activeDeckId',
      'savedVideos',
      'studyActivityDays',
      'dailyStudySession',
      'userLearningProfile'
    ]);
    const profLang = ['en', 'zh', 'ko', 'de', 'ja'].includes(store.userLearningProfile?.studyLanguage)
      ? store.userLearningProfile.studyLanguage
      : activeStudyLanguage;
    let vocabList = Array.isArray(store.vocabList) ? [...store.vocabList] : [];
    const vocabDecks = Array.isArray(store.vocabDecks) ? [...store.vocabDecks] : [];
    let savedVideos = Array.isArray(store.savedVideos) ? [...store.savedVideos] : [];
    const studyDays = store.studyActivityDays && typeof store.studyActivityDays === 'object'
      ? { ...store.studyActivityDays }
      : {};
    const firstWord = String(rawItems[0]?.word || '').trim();
    const batchLang = rawItems[0]?.lang || (firstWord ? detectLookupLangMeta(firstWord).id : profLang) || profLang;
    const todayName = `${formatTodayDeckName()} (${batchLang.toUpperCase()})`;
    let targetDeck =
      vocabDecks.find((d) => d.id === store.activeDeckId && (d.lang || 'en') === batchLang) ||
      vocabDecks.find((d) => d.name === todayName && (d.lang || 'en') === batchLang);
    if (!targetDeck) {
      targetDeck = {
        id: `deck_${batchLang}_${Date.now()}`,
        name: todayName,
        lang: batchLang,
        description: isMediaWatchPage() ? 'Từ & cụm từ lưu từ Video' : 'Từ & cụm từ lưu từ Web',
        badgeCode: String(new Date().getDate()).padStart(2, '0'),
        createdAt: new Date().toISOString()
      };
      vocabDecks.unshift(targetDeck);
    }

    const savedEntries = [];
    for (const item of rawItems) {
      const cleanWord = String(item.word || '').trim();
      if (!cleanWord) continue;
      const itemLang = ['en', 'zh', 'ko', 'de', 'ja'].includes(item.lang)
        ? item.lang
        : (detectLookupLangMeta(cleanWord).id || batchLang);
      const existing = vocabList.find((v) => (v.lang || 'en') === itemLang && v.word.toLowerCase() === cleanWord.toLowerCase());
      const media = collectCurrentVideoMetadata(
        item.videoTimestamp,
        item.videoUrl || item.url,
        item.videoThumbnail,
        item.videoTitle,
        item.videoDuration
      );
      const entry = {
        id: existing?.id || `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        deckId: existing?.deckId || targetDeck.id,
        deckName: existing?.deckName || targetDeck.name,
        word: cleanWord,
        lang: itemLang,
        translation: String(item.translation || existing?.translation || cleanWord).trim(),
        allMeanings: String(item.allMeanings || item.translation || existing?.allMeanings || cleanWord).trim(),
        phonetic: String(item.phonetic || existing?.phonetic || ''),
        pos: String(item.pos || item.grammarTag || existing?.pos || 'Vocabulary'),
        grammarTag: String(item.grammarTag || existing?.grammarTag || 'Vocabulary'),
        cefrLevel: globalThis.TeleCore?.Schema?.normalizeSavedLevelForLang
          ? globalThis.TeleCore.Schema.normalizeSavedLevelForLang(item.cefrLevel || existing?.cefrLevel, itemLang)
          : String(item.cefrLevel || existing?.cefrLevel || 'B1'),
        usageNote: String(item.nuanceNote || item.usageNote || existing?.usageNote || ''),
        nuanceNote: String(item.nuanceNote || item.usageNote || existing?.nuanceNote || ''),
        personalNote: String(item.personalNote ?? existing?.personalNote ?? ''),
        context: String(item.context || existing?.context || cleanWord).trim(),
        contextTranslation: String(item.contextTranslation || existing?.contextTranslation || ''),
        sourceType: media.sourceType,
        videoId: media.videoId || existing?.videoId || '',
        videoTitle: media.videoTitle || existing?.videoTitle || '',
        videoThumbnail: media.videoThumbnail || existing?.videoThumbnail || '',
        videoDuration: media.videoDuration || existing?.videoDuration || 0,
        videoTimestamp: media.videoTimestamp !== null ? media.videoTimestamp : (existing?.videoTimestamp ?? null),
        url: media.url || existing?.url || location.href,
        pageHostname: location.hostname || '',
        mastered: existing?.mastered ?? false,
        reviewCount: existing?.reviewCount ?? 0,
        repetitions: existing?.repetitions ?? 0,
        interval: existing?.interval ?? 0,
        easeFactor: existing?.easeFactor ?? 2.5,
        nextReviewAt: existing?.nextReviewAt ?? 0,
        createdAt: existing?.createdAt || new Date().toISOString()
      };
      vocabList = vocabList.filter((v) => !((v.lang || 'en') === itemLang && v.word.toLowerCase() === cleanWord.toLowerCase()));
      vocabList.unshift(entry);
      savedEntries.push(entry);

      if (entry.sourceType === 'youtube' || entry.sourceType === 'netflix') {
        const vidKey = entry.videoId || entry.url.split('&t=')[0];
        const existingVidIdx = savedVideos.findIndex((sv) => (sv.videoId && sv.videoId === entry.videoId) || sv.id === vidKey);
        const phraseCountForVid = vocabList.filter(
          (v) => (entry.videoId && v.videoId === entry.videoId) || (v.url && v.url.includes(vidKey))
        ).length;
        const videoRecord = {
          id: vidKey,
          videoId: entry.videoId,
          title: entry.videoTitle || 'Video bài học',
          url: entry.url,
          thumbnail: entry.videoThumbnail,
          duration: entry.videoDuration || (existingVidIdx >= 0 ? savedVideos[existingVidIdx]?.duration || 0 : 0),
          platform: entry.sourceType,
          lang: itemLang,
          cefrLevel: entry.cefrLevel || 'B1',
          savedCount: phraseCountForVid,
          lastTimestamp: entry.videoTimestamp || 0,
          updatedAt: new Date().toISOString(),
          createdAt: existingVidIdx >= 0 ? savedVideos[existingVidIdx].createdAt : new Date().toISOString()
        };
        if (existingVidIdx >= 0) savedVideos.splice(existingVidIdx, 1);
        savedVideos.unshift(videoRecord);
      }
    }

    const todayKey = getTodayIsoKey();
    studyDays[todayKey] = (Number(studyDays[todayKey]) || 0) + savedEntries.length;
    const session = globalThis.TeleCore?.Schema?.ensureTodaySession
      ? globalThis.TeleCore.Schema.ensureTodaySession(store.dailyStudySession)
      : null;
    if (session && isMediaWatchPage()) {
      session.steps[2].done = true;
      session.steps[4].curatedCount = Math.min(7, (session.steps[4].curatedCount || 0) + savedEntries.length);
      if (session.steps[4].curatedCount >= 5) {
        session.steps[4].done = true;
        session.unlockedStep = Math.max(session.unlockedStep || 1, 5);
      } else {
        session.unlockedStep = Math.max(session.unlockedStep || 1, 3);
      }
    }

    const patch = {
      vocabList,
      vocabClearedIntentionally: false,
      vocabDecks,
      savedVideos,
      studyActivityDays: studyDays
    };
    if (session) patch.dailyStudySession = session;
    await safeStorageSet(patch);
    return savedEntries;
  }

  window.addEventListener('halow:batch-save-vocab', async (e) => {
    const items = e?.detail?.items || [];
    const saved = await saveVocabItemsBatch(items);
    if (saved.length > 0) {
      showHalowToast({
        title: 'Đã thêm vào Kho SM-2',
        message: `Đã lưu ${saved.length} mục từ vựng kèm ngữ cảnh`,
        badge: `+${saved.length}`,
        tone: 'emerald'
      });
    }
  });

  let activeStudyLanguage = 'en';
  let cachedRawVocabList = [];

  function detectLookupLangMeta(text, explicitHint = '') {
    const s = String(text || '').trim();
    const hint = String(explicitHint || '').trim().toLowerCase().split('-')[0];
    if (/[가-힣]/.test(s) || hint === 'ko') return { id: 'ko', tts: 'ko-KR', short: 'KR', nameVi: 'Tiếng Hàn' };
    if (/[぀-ヿ]/.test(s) || hint === 'ja') return { id: 'ja', tts: 'ja-JP', short: 'JP', nameVi: 'Tiếng Nhật' };
    if (/[一-鿿]/.test(s)) {
      return (hint === 'ja' || activeStudyLanguage === 'ja')
        ? { id: 'ja', tts: 'ja-JP', short: 'JP', nameVi: 'Tiếng Nhật' }
        : { id: 'zh', tts: 'zh-CN', short: 'ZH', nameVi: 'Tiếng Trung' };
    }
    if (hint === 'de' || /[äöüßÄÖÜ]/.test(s) || /^(der|die|das)\s+[A-ZÄÖÜ]/.test(s) || (!hint && activeStudyLanguage === 'de')) {
      return { id: 'de', tts: 'de-DE', short: 'DE', nameVi: 'Tiếng Đức' };
    }
    if (hint === 'zh') return { id: 'zh', tts: 'zh-CN', short: 'ZH', nameVi: 'Tiếng Trung' };
    if (hint === 'fr') return { id: 'fr', tts: 'fr-FR', short: 'FR', nameVi: 'Tiếng Pháp' };
    if (hint === 'es') return { id: 'es', tts: 'es-ES', short: 'ES', nameVi: 'Tây Ban Nha' };
    if (hint === 'en') return { id: 'en', tts: 'en-US', short: 'EN', nameVi: 'Tiếng Anh' };
    if (activeStudyLanguage === 'zh') return { id: 'zh', tts: 'zh-CN', short: 'ZH', nameVi: 'Tiếng Trung' };
    if (activeStudyLanguage === 'ko') return { id: 'ko', tts: 'ko-KR', short: 'KR', nameVi: 'Tiếng Hàn' };
    if (activeStudyLanguage === 'ja') return { id: 'ja', tts: 'ja-JP', short: 'JP', nameVi: 'Tiếng Nhật' };
    return { id: 'en', tts: 'en-US', short: 'EN', nameVi: 'Tiếng Anh' };
  }

  function buildTooltipAudioButtons(wordToSpeak, explicitHint = '') {
    const meta = detectLookupLangMeta(wordToSpeak, explicitHint);
    if (meta.id === 'en') {
      return [
        el('button', { type: 'button', className: 'halow-audio-mini', title: 'Phát âm Anh-Anh (UK)', text: '🔊 UK', onClick: () => speakText(wordToSpeak, 'en-GB') }),
        el('button', { type: 'button', className: 'halow-audio-mini', title: 'Phát âm Anh-Mỹ (US)', text: '🔊 US', onClick: () => speakText(wordToSpeak, 'en-US') })
      ];
    }
    return [
      el('button', { type: 'button', className: 'halow-audio-mini', title: `Phát âm ${meta.nameVi} chuẩn`, text: `🔊 ${meta.short}`, onClick: () => speakText(wordToSpeak, meta.tts) })
    ];
  }

  function speakText(text, accentOrLang = '') {
    if (!text) return;
    const resolvedLang = accentOrLang === 'auto' ? '' : (accentOrLang || detectLookupLangMeta(text).tts || 'en-US');
    if (globalThis.TeleCore?.VoiceStudio?.speakUnified) {
      globalThis.TeleCore.VoiceStudio.speakUnified({
        text: String(text),
        lang: resolvedLang,
        allowHumanDictWord: false
      });
      return;
    }
    try {
      chrome.runtime.sendMessage({ type: 'NEURAL_TTS_SYNTHESIZE', text, locale: resolvedLang || 'en-US' }, (res) => {
        if (res?.ok && res.audioBase64) {
          const audio = new Audio('data:audio/mpeg;base64,' + res.audioBase64);
          audio.play().catch(() => {});
        }
      });
    } catch {}
  }

  function removeSelectionPill() {
    if (activeSelectionPill) {
      activeSelectionPill.remove();
      activeSelectionPill = null;
    }
  }

  function removeGlassTooltip(force = false, options = {}) {
    if ((isTooltipPinned || isPositionLocked) && !force) return;
    const hadCard = Boolean(activeTooltipCard);
    if (activeTooltipCard) {
      activeTooltipCard.remove();
      activeTooltipCard = null;
      activeTooltipSession = null;
      isTooltipPinned = false;
      if (!options.switching) {
        isPositionLocked = false;
        pinnedCardPosition = null;
      }
    }
    if (hadCard && !options.switching) {
      window.dispatchEvent(new CustomEvent('halow:tooltip-closed'));
    }
  }

  function positionFloatingElement(node, anchorX, anchorY, preferAbove = false, fallbackW = 428, fallbackH = 104, explicitPos = null) {
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const w = rect.width || fallbackW;
    const h = rect.height || fallbackH;

    if (explicitPos && typeof explicitPos.left === 'number' && typeof explicitPos.top === 'number') {
      const clamped = clampCoordinatesToViewport(explicitPos.left, explicitPos.top, w, h, 8);
      node.style.left = `${clamped.left}px`;
      node.style.top = `${clamped.top}px`;
      return;
    }

    const left = Math.min(Math.max(8, anchorX - w / 2), Math.max(8, window.innerWidth - w - 8));
    let top = preferAbove ? anchorY - h - 10 : anchorY + 14;
    if (top < 8) top = Math.min(window.innerHeight - h - 8, anchorY + 18);
    if (top + h > window.innerHeight - 8) top = Math.max(8, window.innerHeight - h - 10);
    const clamped = clampCoordinatesToViewport(left, top, w, h, 8);
    node.style.left = `${clamped.left}px`;
    node.style.top = `${clamped.top}px`;
  }

  async function ensureLookupSubmodulesLoaded() {
    if (!window.__teleEnsureBundle) return;
    const tasks = [];
    if (!globalThis.TeleCore?.DeepDict) tasks.push(window.__teleEnsureBundle('deep_dictionary'));
    if (!globalThis.TeleCore?.LemmaQuiz) tasks.push(window.__teleEnsureBundle('quiz_tracks'));
    if (tasks.length > 0) {
      await Promise.all(tasks).catch(() => {});
    }
  }

  async function openSelectionPill({ text, context, x, y, videoTimestamp, videoUrl, videoThumbnail, videoTitle, videoDuration }) {
    await settingsReadyPromise;
    if (!settings.extensionEnabled || !settings.selectionTooltip) return;
    if (!isUserLoggedIn) {
      showContentAuthRequiredPrompt({ x, y, preferAbove: true });
      return;
    }
    removeSelectionPill();
    await ensureLookupSubmodulesLoaded();
    const root = ensureShadowUI();
    if (!root) return;
    pillOpenedAt = Date.now();
    lastSelectedSnippet = text;
    hoveredCandidate = { word: text, context, videoTimestamp, videoUrl, videoThumbnail, videoTitle, videoDuration };

    const isQuiz = Boolean(globalThis.TeleCore?.LemmaQuiz?.detectQuizQuestion?.(text));
    const parsedMulti = isQuiz && globalThis.TeleCore?.LemmaQuiz?.parseMultiQuizPayload
      ? globalThis.TeleCore.LemmaQuiz.parseMultiQuizPayload(text)
      : null;
    const qCount = parsedMulti?.questions?.length || (isQuiz ? 1 : 0);
    const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
    const isLongSentence = wordCount >= 8;

    const quickBtn = el('button', {
      type: 'button',
      className: `halow-pill-btn ${isQuiz ? '' : 'primary'}`,
      text: isLongSentence ? '🌐 Dịch & Ngữ pháp' : '🔍 Tra nghĩa từ',
      onClick: (ev) => {
        ev.stopPropagation();
        removeSelectionPill();
        openGlassTooltip({
          text,
          context: context || text,
          x,
          y,
          preferAbove: true,
          tier: isLongSentence ? 2 : 1,
          initialMode: isLongSentence ? 'structure' : 'dict',
          pinnedByClick: true,
          videoTimestamp,
          videoUrl,
          videoThumbnail,
          videoTitle,
          videoDuration
        });
      }
    });

    const grammarBtn = !isQuiz && !isLongSentence
      ? el('button', {
          type: 'button',
          className: 'halow-pill-btn',
          text: '📐 Ngữ pháp',
          title: 'Giải thích ngữ pháp của đúng từ / cụm từ đang bôi đen',
          onClick: (ev) => {
            ev.stopPropagation();
            removeSelectionPill();
            openGlassTooltip({
              text,
              context: context || text,
              x,
              y,
              preferAbove: true,
              tier: 2,
              initialMode: 'structure',
              pinnedByClick: true,
              videoTimestamp,
              videoUrl,
              videoThumbnail,
              videoTitle,
              videoDuration
            });
          }
        })
      : null;

    const quizBtn = el('button', {
      type: 'button',
      className: `halow-pill-btn ${isQuiz ? 'quiz-accent' : ''}`,
      text: qCount >= 2 ? `🧠 Giải ${qCount} câu hỏi` : '🧠 Giải câu hỏi',
      title: 'Giải đầy đủ một hoặc nhiều câu hỏi liên tiếp (TOEIC / IELTS / THPT / Reading)',
      onClick: (ev) => {
        ev.stopPropagation();
        removeSelectionPill();
        openGlassTooltip({
          text,
          context: context || text,
          x,
          y,
          preferAbove: true,
          tier: 2,
          initialMode: 'quiz',
          pinnedByClick: true,
          videoTimestamp,
          videoUrl,
          videoThumbnail,
          videoTitle,
          videoDuration
        });
      }
    });

    const saveBtn = wordCount <= 16
      ? el('button', {
          type: 'button',
          className: 'halow-pill-btn',
          text: '+ Lưu SM-2',
          onClick: async (ev) => {
            ev.stopPropagation();
            saveBtn.textContent = '⏳...';
            const compactSel = text.replace(/\s+/g, ' ').trim();
            const lem = globalThis.TeleCore?.LemmaQuiz?.resolveEnglishLemma?.(compactSel);
            const wordToSave = lem?.isInflected && !compactSel.includes(' ') ? lem.lemma : compactSel;
            const resp = await safeSendMessage({
              type: 'TRANSLATE_TEXT',
              text: wordToSave,
              selectedRaw: compactSel,
              context,
              targetLang: settings.targetLang || 'vi'
            });
            removeSelectionPill();
            const saved = await saveVocabItemsBatch([
              {
                word: wordToSave,
                translation: resp?.translatedText || wordToSave,
                phonetic: resp?.phonetic || '',
                grammarTag: resp?.grammarTag || 'Vocabulary',
                cefrLevel: resp?.cefrLevel || 'B1',
                nuanceNote: resp?.nuanceNote || '',
                context: context || compactSel,
                contextTranslation: resp?.contextTranslated || '',
                videoTimestamp,
                videoUrl,
                videoThumbnail,
                videoTitle,
                videoDuration
              }
            ]);
            if (saved.length > 0) {
              showHalowToast({
                title: `Đã lưu «${saved[0].word}»`,
                message: `→ ${saved[0].translation}`,
                badge: saved[0].cefrLevel,
                tone: 'emerald'
              });
            }
          }
        })
      : null;

    const readAloudBtn = el('button', {
      type: 'button',
      className: 'halow-pill-btn',
      text: wordCount >= 22 ? '🎧 Mở TTS Studio' : '🔊 Đọc tự nhiên',
      title: wordCount >= 22
        ? 'Đưa đoạn văn dài vào Phòng thu TTS Đa ngôn ngữ không giới hạn từ'
        : 'Đọc đoạn bôi đen bằng giọng AI Neural tự nhiên như người thật',
      onClick: (ev) => {
        ev.stopPropagation();
        removeSelectionPill();
        if (wordCount >= 45) {
          safeSendMessage({ type: 'OPEN_TTS_STUDIO_WITH_TEXT', text });
        } else {
          speakText(text, 'auto');
          showHalowToast({
            title: '🔊 Đang đọc bằng Giọng Neural',
            message: wordCount >= 12 ? 'Bấm mở Studio nếu muốn tải file .MP3 trọn bài' : text.slice(0, 65),
            badge: 'HD',
            tone: 'emerald'
          });
        }
      }
    });

    const rawButtons = isQuiz
      ? [quizBtn, quickBtn, readAloudBtn, saveBtn].filter(Boolean)
      : [quickBtn, grammarBtn, readAloudBtn, quizBtn, saveBtn].filter(Boolean);

    const pillChildren = [];
    rawButtons.forEach((b, idx) => {
      if (idx > 0) pillChildren.push(el('span', { className: 'halow-pill-sep' }));
      pillChildren.push(b);
    });

    const pill = el('div', { className: 'halow-sel-pill' }, pillChildren);
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click'].forEach((evName) => {
      pill.addEventListener(evName, (ev) => ev.stopPropagation());
    });
    root.appendChild(pill);
    activeSelectionPill = pill;
    positionFloatingElement(pill, x, y, true, 390, 42);
  }

  async function openGlassTooltip({
    text,
    sourceLang = '',
    context = '',
    x = 180,
    y = 180,
    preferAbove = true,
    tier = null,
    initialMode = 'dict',
    pinnedByClick = false,
    manualSearchMode = false,
    autoExpandDeep = false,
    grammarTag = '',
    cefrLevel = '',
    preMeaning = '',
    preNuance = '',
    videoTimestamp = undefined,
    videoUrl = undefined,
    videoThumbnail = undefined,
    videoTitle = undefined,
    videoDuration = undefined
  }) {
    await settingsReadyPromise;
    if (!settings.extensionEnabled || !text) return;
    if (!isUserLoggedIn) {
      showContentAuthRequiredPrompt({ x, y, preferAbove });
      return;
    }
    removeAuthPromptCard();
    if ((isTooltipPinned || isPositionLocked) && !pinnedByClick && activeTooltipCard) return;

    removeSelectionPill();
    const keepLockedPos = isPositionLocked && pinnedCardPosition ? { ...pinnedCardPosition } : null;
    removeGlassTooltip(true, { switching: true });
    await ensureLookupSubmodulesLoaded();

    const root = ensureShadowUI();
    if (!root) return;

    tooltipOpenedAt = Date.now();
    isTooltipPinned = Boolean(pinnedByClick || keepLockedPos);
    if (keepLockedPos) {
      isPositionLocked = true;
      pinnedCardPosition = keepLockedPos;
    }

    const rawTrimmed = String(text).trim();
    const cleanTerm = rawTrimmed.length <= 240 ? rawTrimmed.replace(/\s+/g, ' ').trim() : rawTrimmed;
    const isQuizInput = Boolean(globalThis.TeleCore?.LemmaQuiz?.detectQuizQuestion?.(rawTrimmed));
    const wordsArr = cleanTerm.split(/\s+/).filter(Boolean);
    const wordCount = wordsArr.length;
    const isFullSentenceSelection = wordCount >= 8 || (wordCount >= 5 && /[.!?]$/.test(cleanTerm));

    let activeTier = tier || ((manualSearchMode || autoExpandDeep || isQuizInput || initialMode !== 'dict' || wordCount > 4) ? 2 : 1);
    let currentMode = isQuizInput && initialMode === 'dict' ? 'quiz' : initialMode;
    // Item 3: Default grammar scope to 'selection' for words/phrases, 'sentence' only when full sentence is highlighted
    let grammarScope = isFullSentenceSelection ? 'sentence' : 'selection';

    const lemmaInfo = globalThis.TeleCore?.LemmaQuiz?.resolveEnglishLemma
      ? globalThis.TeleCore.LemmaQuiz.resolveEnglishLemma(cleanTerm)
      : { raw: cleanTerm, lemma: cleanTerm.toLowerCase(), isInflected: false, inflectionTypeVi: '', correctedTypo: '' };

    const lookupHeadword = wordCount === 1 && (lemmaInfo.isInflected || lemmaInfo.correctedTypo)
      ? lemmaInfo.lemma
      : cleanTerm;

    const contextSentence = context && context.trim().length > cleanTerm.length
      ? context.replace(/\s+/g, ' ').trim().slice(0, 260)
      : '';

    const savedExisting = savedVocabMap.get(lookupHeadword.toLowerCase()) || savedVocabMap.get(cleanTerm.toLowerCase()) || null;
    let activeTargetLang = settings.targetLang || 'vi';
    let userCustomPos = keepLockedPos ? { ...keepLockedPos } : null;

    let dictState = {
      translatedText: preMeaning || savedExisting?.translation || '',
      phonetic: savedExisting?.phonetic || '',
      pos: savedExisting?.pos || '',
      grammarTag: (grammarTag && grammarTag !== 'Vocabulary' ? grammarTag : '') || (savedExisting?.grammarTag !== 'Vocabulary' ? savedExisting?.grammarTag : '') || 'Từ vựng',
      cefrLevel: cefrLevel || savedExisting?.cefrLevel || 'B1',
      rankedGroups: [],
      nuanceNote: preNuance || savedExisting?.nuanceNote || '',
      contextTranslated: '',
      didYouMean: lemmaInfo.correctedTypo || '',
      detectedLang: '',
      effectiveTargetLang: activeTargetLang
    };

    let cachedDeepProfile = null;
    let cachedQuizResult = null;

    const card = el('div', { className: `halow-glass-card tier-${activeTier}` });
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick'].forEach((evName) => {
      card.addEventListener(evName, (ev) => ev.stopPropagation());
    });
    card.addEventListener('mouseenter', () => window.dispatchEvent(new CustomEvent('halow:tooltip-hover-enter')));
    card.addEventListener('mouseleave', () => window.dispatchEvent(new CustomEvent('halow:tooltip-hover-leave')));

    const performSaveFromTooltip = async () => {
      const targetSaveWord = wordCount === 1 && (lemmaInfo.isInflected || dictState.didYouMean)
        ? (dictState.didYouMean || lemmaInfo.lemma)
        : cleanTerm;
      const summaryMeanings = (dictState.rankedGroups || [])
        .map((g) => `${g.pos ? `[${g.pos}] ` : ''}${(g.meanings || []).join(', ')}`)
        .join(' • ');
      const saved = await saveVocabItemsBatch([
        {
          word: targetSaveWord,
          translation: dictState.translatedText || targetSaveWord,
          allMeanings: summaryMeanings || dictState.translatedText || targetSaveWord,
          phonetic: dictState.phonetic,
          pos: dictState.pos || dictState.grammarTag,
          grammarTag: dictState.grammarTag,
          cefrLevel: dictState.cefrLevel,
          nuanceNote: dictState.nuanceNote,
          context: contextSentence || cleanTerm,
          contextTranslation: dictState.contextTranslated,
          videoTimestamp,
          videoUrl,
          videoThumbnail,
          videoTitle,
          videoDuration
        }
      ]);
      return saved[0] || null;
    };

    activeTooltipCard = card;
    activeTooltipSession = { word: lookupHeadword, triggerSave: performSaveFromTooltip, manualSearchMode: Boolean(manualSearchMode) };
    root.appendChild(card);

    const handleUserDragged = (nextCoords) => {
      userCustomPos = { ...nextCoords };
      isTooltipPinned = true;
      if (isPositionLocked) {
        pinnedCardPosition = { ...nextCoords };
      }
    };

    const createPinButton = () => {
      const btn = el('button', {
        type: 'button',
        className: `halow-icon-btn ${isPositionLocked ? 'pinned' : ''}`,
        title: isPositionLocked ? 'Đang ghim cố định vị trí bảng tra từ (Bấm để bỏ ghim)' : 'Ghim giữ cố định vị trí bảng tra từ',
        text: '📌',
        onClick: () => {
          isPositionLocked = !isPositionLocked;
          isTooltipPinned = true;
          const r = card.getBoundingClientRect();
          if (isPositionLocked) {
            pinnedCardPosition = { left: Math.round(r.left), top: Math.round(r.top) };
            userCustomPos = { ...pinnedCardPosition };
          } else {
            pinnedCardPosition = null;
          }
          btn.classList.toggle('pinned', isPositionLocked);
          btn.title = isPositionLocked
            ? 'Đang ghim cố định vị trí bảng tra từ (Bấm để bỏ ghim)'
            : 'Ghim giữ cố định vị trí bảng tra từ';
        }
      });
      return btn;
    };

    const ensureBaseDictLoaded = async () => {
      // Strictly query ONLY the selected word/phrase (`lookupHeadword` & `selectedRaw`), passing `contextSentence` solely as context
      const resp = await sendLookupMessageWithWakeRetry({
        type: 'TRANSLATE_TEXT',
        text: lookupHeadword,
        sourceLang: sourceLang || 'auto',
        selectedRaw: cleanTerm,
        context: contextSentence,
        targetLang: activeTargetLang || 'vi',
        grammarHint: grammarTag,
        cefrHint: cefrLevel
      });
      if (resp?.authRequired) {
        isUserLoggedIn = false;
        removeGlassTooltip(true);
        showContentAuthRequiredPrompt({ x, y, preferAbove });
        return resp;
      }
      if (!activeTooltipCard) return resp;
      if (!resp?.ok) {
        const localHit = globalThis.TeleCore?.DeepDict?.lookupLocalInstantLexicon?.(cleanTerm, activeStudyLanguage)
          || globalThis.TeleCore?.DeepDict?.lookupLocalInstantLexicon?.(lookupHeadword, activeStudyLanguage);
        if (localHit) {
          dictState = {
            ...dictState,
            translatedText: localHit.meaning,
            phonetic: localHit.phonetic ? (localHit.phonetic.startsWith('/') ? localHit.phonetic : `/${localHit.phonetic}/`) : dictState.phonetic,
            pos: localHit.pos || dictState.pos || 'Từ vựng',
            cefrLevel: localHit.cefrLevel || dictState.cefrLevel,
            rankedGroups: localHit.rankedGroups || [{ pos: localHit.pos || 'Từ vựng', meanings: [localHit.meaning] }]
          };
        }
        return resp;
      }
      dictState = {
        ...dictState,
        translatedText: resp.translatedText || dictState.translatedText,
        phonetic: resp.phonetic ? (resp.phonetic.startsWith('/') ? resp.phonetic : `/${resp.phonetic}/`) : dictState.phonetic,
        pos: resp.pos || dictState.pos,
        grammarTag: grammarTag || resp.grammarTag || dictState.grammarTag,
        cefrLevel: cefrLevel || resp.cefrLevel || dictState.cefrLevel,
        rankedGroups: Array.isArray(resp.rankedGroups) ? resp.rankedGroups : [],
        nuanceNote: resp.nuanceNote || dictState.nuanceNote,
        contextTranslated: resp.contextTranslated || '',
        didYouMean: resp.didYouMean || dictState.didYouMean || '',
        detectedLang: resp.detectedLang || '',
        effectiveTargetLang: resp.effectiveTargetLang || activeTargetLang
      };
      return resp;
    };

    const LANG_MENU_LABELS = {
      vi: 'Tiếng Việt (VI)',
      en: 'English (EN)',
      'zh-CN': '中文 — Tiếng Trung (ZH)',
      ja: '日本語 — Tiếng Nhật (JA)',
      ko: '한국어 — Tiếng Hàn (KO)',
      fr: 'Français — Tiếng Pháp (FR)',
      de: 'Deutsch — Tiếng Đức (DE)',
      es: 'Español — Tiếng Tây Ban Nha (ES)',
      ru: 'Русский — Tiếng Nga (RU)',
      th: 'ไทย — Tiếng Thái (TH)'
    };

    const supportedLangs = globalThis.TeleCore?.Schema?.SUPPORTED_TRANSLATE_LANGS || [
      { code: 'vi', short: 'VI', label: 'Tiếng Việt' },
      { code: 'en', short: 'EN', label: 'English' },
      { code: 'zh-CN', short: 'ZH', label: 'Tiếng Trung' },
      { code: 'ja', short: 'JA', label: 'Tiếng Nhật' },
      { code: 'ko', short: 'KO', label: 'Tiếng Hàn' },
      { code: 'fr', short: 'FR', label: 'Tiếng Pháp' },
      { code: 'de', short: 'DE', label: 'Tiếng Đức' },
      { code: 'es', short: 'ES', label: 'Tiếng Tây Ban Nha' },
      { code: 'ru', short: 'RU', label: 'Tiếng Nga' },
      { code: 'th', short: 'TH', label: 'Tiếng Thái' }
    ];

    const createCompactLangSelect = (onChangedCallback) => {
      const validCode = supportedLangs.some((l) => l.code === activeTargetLang) ? activeTargetLang : 'vi';
      const getShort = (code) => (supportedLangs.find((l) => l.code === code)?.short || String(code || 'VI').toUpperCase());
      const badgeLabel = el('span', { className: 'halow-lang-pill-label', text: `🌐 ${getShort(validCode)}` });
      const selectNode = el(
        'select',
        { className: 'halow-lang-select', title: 'Chọn ngôn ngữ dịch đích', 'aria-label': 'Ngôn ngữ dịch đích' },
        supportedLangs.map((l) =>
          el('option', {
            value: l.code,
            text: LANG_MENU_LABELS[l.code] || `${l.label || l.short} (${l.short})`
          })
        )
      );
      selectNode.value = validCode;
      selectNode.addEventListener('change', async () => {
        activeTargetLang = selectNode.value;
        badgeLabel.textContent = `🌐 ${getShort(activeTargetLang)}`;
        settings.targetLang = activeTargetLang;
        await safeStorageSet({ targetLang: activeTargetLang });
        await onChangedCallback?.(activeTargetLang);
      });
      return el('div', { className: 'halow-lang-pill', title: 'Chọn ngôn ngữ dịch đích' }, [
        badgeLabel,
        el('span', { className: 'halow-lang-pill-caret', text: '▾' }),
        selectNode
      ]);
    };

    const buildTypoSuggestionNode = () => {
      if (!dictState.didYouMean || dictState.didYouMean.toLowerCase() === cleanTerm.toLowerCase()) return null;
      return el('div', { className: 'halow-typo-banner' }, [
        el('span', {}, [
          '✨ Gợi ý chính tả: ',
          el('strong', { style: 'color:var(--emerald);', text: dictState.didYouMean })
        ]),
        el('button', {
          type: 'button',
          className: 'halow-typo-fix-btn',
          text: `Tra «${dictState.didYouMean}»`,
          onClick: () => {
            const r = card.getBoundingClientRect();
            userCustomPos = { left: r.left, top: r.top };
            openGlassTooltip({
              text: dictState.didYouMean,
              context: contextSentence,
              x: r.left + r.width / 2,
              y: r.top,
              preferAbove: false,
              tier: activeTier,
              initialMode: currentMode,
              pinnedByClick: true
            });
          }
        })
      ]);
    };

    const renderTier1 = async () => {
      card.className = 'halow-glass-card tier-1';

      const miniLangSel = createCompactLangSelect(() => {
        dictState.translatedText = '';
        renderTier1();
      });

      const dragHeader = el('div', { className: 'halow-drag-header', title: 'Nhấn giữ chuột để kéo di chuyển bảng tra từ' }, [
        el('span', { className: 'halow-drag-grip' }, [
          el('span', { className: 'halow-grip-dots', text: '⋮⋮' }),
          el('span', { text: 'Tele Lookup' })
        ]),
        el('div', { className: 'halow-icon-actions' }, [
          miniLangSel,
          createPinButton(),
          el('button', {
            type: 'button',
            className: 'halow-icon-btn',
            title: 'Đóng (Esc)',
            text: '✕',
            onClick: () => removeGlassTooltip(true)
          })
        ])
      ]);
      bindDragHandle(dragHeader, card, handleUserDragged);

      const ipaSpan = el('span', { className: 'halow-t1-ipa', text: dictState.phonetic || '' });
      const posChip = el('span', {
        className: 'halow-pos-mini',
        style: dictState.pos ? '' : 'display:none;',
        text: dictState.pos || ''
      });
      const meaningEl = el('div', {
        className: 'halow-t1-meaning',
        text: dictState.translatedText || '⏳ Đang tra nghĩa phổ biến nhất...'
      });
      const typoMount = el('div');
      const existingTypo = buildTypoSuggestionNode();
      if (existingTypo) typoMount.appendChild(existingTypo);

      const saveMiniBtn = el('button', {
        type: 'button',
        className: `halow-t1-save ${savedExisting ? 'saved' : ''}`,
        text: savedExisting ? '✓ Đã lưu' : '+ Lưu SM-2',
        onClick: async () => {
          const entry = await performSaveFromTooltip();
          if (entry) {
            saveMiniBtn.textContent = '✓ Đã lưu';
            saveMiniBtn.classList.add('saved');
            showHalowToast({
              title: `Đã lưu «${entry.word}»`,
              message: `→ ${entry.translation}`,
              badge: entry.cefrLevel,
              tone: 'emerald'
            });
          }
        }
      });

      const row1 = el('div', { className: 'halow-t1-row1' }, [
        el('div', { className: 'halow-t1-left' }, [
          el('span', { className: 'halow-t1-word', title: cleanTerm, text: cleanTerm }),
          lemmaInfo.isInflected && lemmaInfo.lemma !== cleanTerm.toLowerCase()
            ? el('button', {
                type: 'button',
                className: 'halow-lemma-chip',
                title: `${lemmaInfo.inflectionTypeVi} — Bấm để tra từ gốc «${lemmaInfo.lemma}»`,
                text: `gốc: ${lemmaInfo.lemma}`,
                onClick: () => {
                  const r = card.getBoundingClientRect();
                  userCustomPos = { left: r.left, top: r.top };
                  openGlassTooltip({
                    text: lemmaInfo.lemma,
                    context: contextSentence,
                    x: r.left + r.width / 2,
                    y: r.top,
                    preferAbove: false,
                    tier: 1,
                    pinnedByClick: true
                  });
                }
              })
            : null,
          ipaSpan,
          posChip
        ]),
        el('div', { className: 'halow-t1-actions' }, [
          ...buildTooltipAudioButtons(dictState.didYouMean || lookupHeadword),
          saveMiniBtn
        ])
      ]);

      const row2 = el('div', { className: 'halow-t1-row2' }, [
        meaningEl,
        el('button', {
          type: 'button',
          className: 'halow-t1-expand',
          text: '▾ Chi tiết & Ngữ pháp',
          onClick: () => {
            const r = card.getBoundingClientRect();
            userCustomPos = { left: r.left, top: r.top };
            activeTier = 2;
            isTooltipPinned = true;
            renderTier2();
          }
        })
      ]);

      const bodyWrap = el('div', { className: 'halow-t1-body' }, [typoMount, row1, row2]);
      safeReplaceChildren(card, dragHeader, bodyWrap);
      positionFloatingElement(card, x, y, preferAbove, 436, 110, userCustomPos);

      await ensureBaseDictLoaded();
      if (!activeTooltipCard || activeTier !== 1) return;
      if (dictState.phonetic) ipaSpan.textContent = dictState.phonetic;
      if (dictState.pos) {
        posChip.textContent = dictState.pos;
        posChip.style.display = '';
      }
      const resolvedT1 = resolveNonEchoLookupMeaning([dictState.translatedText], cleanTerm, activeTargetLang, activeStudyLanguage);
      meaningEl.textContent = resolvedT1 || '⚠️ Chưa kết nối được máy chủ dịch — bấm Chi tiết để thử lại';
      meaningEl.title = meaningEl.textContent;
      const nextTypo = buildTypoSuggestionNode();
      safeReplaceChildren(typoMount, nextTypo);
      clampExistingNodeToViewport(card);
    };

    const renderTier2 = () => {
      card.className = `halow-glass-card tier-2 ${currentMode === 'quiz' ? 'quiz-wide' : ''}`;

      const tabDictBtn = el('button', {
        type: 'button',
        className: `halow-mode-tab ${currentMode === 'dict' ? 'active' : ''}`,
        text: '📚 Từ điển & Họ từ',
        onClick: () => {
          const r = card.getBoundingClientRect();
          userCustomPos = { left: r.left, top: r.top };
          currentMode = 'dict';
          renderTier2();
        }
      });
      const tabStructBtn = el('button', {
        type: 'button',
        className: `halow-mode-tab ${currentMode === 'structure' ? 'active' : ''}`,
        text: isFullSentenceSelection ? '🧩 Ngữ pháp câu' : '🧩 Ngữ pháp từ/cụm',
        onClick: () => {
          const r = card.getBoundingClientRect();
          userCustomPos = { left: r.left, top: r.top };
          currentMode = 'structure';
          renderTier2();
        }
      });
      const tabQuizBtn = el('button', {
        type: 'button',
        className: `halow-mode-tab ${currentMode === 'quiz' ? 'active' : ''}`,
        text: '🧠 Giải câu hỏi',
        onClick: () => {
          const r = card.getBoundingClientRect();
          userCustomPos = { left: r.left, top: r.top };
          currentMode = 'quiz';
          renderTier2();
        }
      });

      const langSel = createCompactLangSelect(() => {
        cachedDeepProfile = null;
        dictState.translatedText = '';
        renderTier2();
      });

      const collapseT1Btn = wordCount <= 4 && !manualSearchMode && !isQuizInput
        ? el('button', {
            type: 'button',
            className: 'halow-icon-btn',
            title: 'Thu gọn về khung nhanh',
            text: '▴',
            onClick: () => {
              const r = card.getBoundingClientRect();
              userCustomPos = { left: r.left, top: r.top };
              activeTier = 1;
              renderTier1();
            }
          })
        : null;

      const closeBtn = el('button', {
        type: 'button',
        className: 'halow-icon-btn',
        title: 'Đóng (Esc)',
        text: '✕',
        onClick: () => removeGlassTooltip(true)
      });

      const dragHeader = el('div', { className: 'halow-drag-header', title: 'Nhấn giữ chuột vào thanh này để kéo di chuyển bảng tra từ' }, [
        el('span', { className: 'halow-drag-grip' }, [
          el('span', { className: 'halow-grip-dots', text: '⋮⋮' }),
          el('span', { text: 'Tele Lookup' })
        ]),
        el('div', { className: 'halow-icon-actions' }, [langSel, createPinButton(), collapseT1Btn, closeBtn])
      ]);
      bindDragHandle(dragHeader, card, handleUserDragged);

      const modeTabsBar = el('div', { className: 'halow-mode-tabs-bar' }, [
        el('div', { className: 'halow-mode-tabs', role: 'tablist', 'aria-label': 'Chế độ bảng tra từ' }, [
          tabDictBtn,
          tabStructBtn,
          tabQuizBtn
        ])
      ]);

      const manualInp = el('input', {
        type: 'text',
        className: 'halow-manual-inp',
        placeholder: 'Nhập từ, cụm từ hoặc dán đề trắc nghiệm A/B/C/D...',
        value: manualSearchMode ? '' : cleanTerm.slice(0, 240)
      });

      const runManual = () => {
        const q = manualInp.value.trim();
        if (!q) return;
        const rect = card.getBoundingClientRect();
        userCustomPos = { left: rect.left, top: rect.top };
        openGlassTooltip({
          text: q,
          context: q,
          x: rect.left + rect.width / 2,
          y: rect.top,
          preferAbove: false,
          tier: 2,
          pinnedByClick: true,
          manualSearchMode: true
        });
      };

      manualInp.addEventListener('keydown', (ev) => {
        ev.stopPropagation();
        if (ev.key === 'Enter') runManual();
        if (ev.key === 'Escape') removeGlassTooltip(true);
      });

      const manualBar = manualSearchMode
        ? el('div', { className: 'halow-manual-search-bar' }, [
            manualInp,
            el('button', { type: 'button', className: 'halow-manual-go', text: 'Thực hiện', onClick: runManual })
          ])
        : null;

      const displayHeadword = currentMode === 'quiz'
        ? (cleanTerm.length > 68 ? `${cleanTerm.slice(0, 65)}...` : cleanTerm)
        : (wordCount > 10 ? `${cleanTerm.slice(0, 56)}...` : cleanTerm);

      const resolveTooltipTermLang = () => {
        const meta = detectLookupLangMeta(cleanTerm, dictState.detectedLang || sourceLang);
        return ['en', 'zh', 'ko', 'de', 'ja'].includes(meta?.id) ? meta.id : activeStudyLanguage;
      };
      const formatTooltipLevelBadge = (rawLv) => {
        const lg = resolveTooltipTermLang();
        return globalThis.TeleCore?.Schema?.formatWordLevelTagDisplay
          ? globalThis.TeleCore.Schema.formatWordLevelTagDisplay(rawLv, lg)
          : (rawLv || 'B1');
      };
      const ipaMount = el('span', { className: 'halow-t1-ipa', text: dictState.phonetic || '' });
      const cefrTagEl = el('span', { className: 'halow-tag', text: formatTooltipLevelBadge(dictState.cefrLevel) });
      const posTagEl = el('span', {
        className: 'halow-tag neutral',
        text: dictState.pos || dictState.grammarTag || 'Từ vựng'
      });

      const termRow = currentMode === 'quiz' && cleanTerm.length > 90
        ? null
        : el('div', { className: 'halow-term-row' }, [
            el('div', { className: 'halow-term-left' }, [
              el('span', { className: 'halow-term-word', text: displayHeadword }),
              lemmaInfo.isInflected && wordCount <= 2 && lemmaInfo.lemma !== cleanTerm.toLowerCase()
                ? el('button', {
                    type: 'button',
                    className: 'halow-lemma-chip',
                    title: `${lemmaInfo.inflectionTypeVi} — Bấm để xem từ gốc «${lemmaInfo.lemma}»`,
                    text: `gốc: ${lemmaInfo.lemma}`,
                    onClick: () => {
                      const r = card.getBoundingClientRect();
                      userCustomPos = { left: r.left, top: r.top };
                      openGlassTooltip({
                        text: lemmaInfo.lemma,
                        context: contextSentence,
                        x: r.left + r.width / 2,
                        y: r.top,
                        preferAbove: false,
                        tier: 2,
                        pinnedByClick: true
                      });
                    }
                  })
                : null,
              ipaMount
            ]),
            wordCount <= 8
              ? el('div', { style: 'display:flex;gap:4px;flex-shrink:0;' }, buildTooltipAudioButtons(dictState.didYouMean || lookupHeadword))
              : null
          ]);

      const tagsRow = currentMode === 'quiz'
        ? null
        : el('div', { className: 'halow-tags-row' }, [cefrTagEl, posTagEl]);

      const typoMount = el('div');
      const bodyMount = el('div');

      const saveCardBtn = wordCount <= 16 && currentMode !== 'quiz'
        ? el('button', {
            type: 'button',
            className: `halow-save-btn ${savedExisting ? 'saved' : ''}`,
            text: savedExisting ? '✓ Đã lưu vào Kho SM-2' : '+ Lưu vào Kho SM-2',
            onClick: async () => {
              const entry = await performSaveFromTooltip();
              if (entry) {
                saveCardBtn.textContent = '✓ Đã lưu vào Kho SM-2';
                saveCardBtn.classList.add('saved');
                showHalowToast({
                  title: `Đã lưu «${entry.word}»`,
                  message: `→ ${entry.translation}`,
                  badge: entry.cefrLevel,
                  tone: 'emerald'
                });
              }
            }
          })
        : null;

      const openSidePanelBtn = isMobileOrTouchWebEnv()
        ? null
        : el('button', {
            type: 'button',
            className: 'halow-ai-btn halow-sidepanel-only-btn',
            style: saveCardBtn ? '' : 'width:100%;text-align:center;',
            text: '◫ Mở trong Thanh bên (Side Panel)',
            onClick: () => safeSendMessage({ type: 'OPEN_SIDE_PANEL' })
          });

      const footerRow = el('div', { className: 'halow-card-footer' }, [openSidePanelBtn, saveCardBtn]);
      const innerWrap = el('div', { className: 'halow-t2-body-wrap' }, [
        manualBar,
        typoMount,
        termRow,
        tagsRow,
        bodyMount,
        footerRow
      ]);

      safeReplaceChildren(card, dragHeader, modeTabsBar, innerWrap);
      positionFloatingElement(card, x, y, preferAbove, currentMode === 'quiz' ? 532 : 488, 352, userCustomPos);

      if (currentMode === 'dict') {
        safeReplaceChildren(
          bodyMount,
          el('div', { style: 'color:var(--muted);font-size:12px;padding:8px 0;', text: '⏳ Đang tra nghĩa thông dụng nhất, phiên âm IPA & Họ từ...' })
        );

        (async () => {
          await ensureBaseDictLoaded();
          if (!cachedDeepProfile && wordCount <= 6) {
            const deepResp = await sendLookupMessageWithWakeRetry({
              type: 'DEEP_WORD_LOOKUP',
              text: dictState.didYouMean || lookupHeadword,
              selectedRaw: cleanTerm,
              context: contextSentence,
              targetLang: activeTargetLang || 'vi'
            });
            if (deepResp?.authRequired) {
              isUserLoggedIn = false;
              removeGlassTooltip(true);
              showContentAuthRequiredPrompt({ x, y, preferAbove });
              return;
            }
            if (deepResp?.ok) {
              cachedDeepProfile = deepResp;
            } else if (globalThis.TeleCore?.DeepDict?.synthesizeLocalDeepProfile) {
              cachedDeepProfile = globalThis.TeleCore.DeepDict.synthesizeLocalDeepProfile({
                word: dictState.didYouMean || lookupHeadword,
                lang: resolveTooltipTermLang(),
                translatedText: dictState.translatedText,
                phonetic: dictState.phonetic,
                pos: dictState.pos,
                grammarTag: dictState.grammarTag,
                cefrLevel: dictState.cefrLevel,
                rankedGroups: dictState.rankedGroups,
                context: contextSentence
              });
            }
          }
          if (!activeTooltipCard || activeTier !== 2 || currentMode !== 'dict') return;

          if (cachedDeepProfile?.phonetic && !dictState.phonetic) {
            dictState.phonetic = cachedDeepProfile.phonetic.startsWith('/') ? cachedDeepProfile.phonetic : `/${cachedDeepProfile.phonetic}/`;
          }
          if (dictState.phonetic) ipaMount.textContent = dictState.phonetic;
          const resolvedLv = cachedDeepProfile?.cefrLevel || dictState.cefrLevel;
          dictState.cefrLevel = globalThis.TeleCore?.Schema?.normalizeSavedLevelForLang
            ? globalThis.TeleCore.Schema.normalizeSavedLevelForLang(resolvedLv, resolveTooltipTermLang())
            : (resolvedLv || 'B1');
          cefrTagEl.textContent = formatTooltipLevelBadge(dictState.cefrLevel);
          const rawPosLabel = dictState.pos || cachedDeepProfile?.posSummary || dictState.grammarTag || 'Từ vựng';
          posTagEl.textContent = rawPosLabel === 'Vocabulary' ? 'Từ vựng' : rawPosLabel;

          safeReplaceChildren(typoMount, buildTypoSuggestionNode());

          const finalMeaningText = resolveNonEchoLookupMeaning(
            [dictState.translatedText, cachedDeepProfile?.translatedText, dictState.rankedGroups?.[0]?.meanings?.[0]],
            cleanTerm,
            activeTargetLang,
            resolveTooltipTermLang()
          );

          const primaryBox = el('div', { className: 'halow-primary-meaning-card' }, [
            el('div', {
              className: 'halow-meaning-kicker',
              text: contextSentence ? 'Nghĩa thông dụng & sát ngữ cảnh nhất' : 'Nghĩa thông dụng nhất'
            }),
            finalMeaningText
              ? el('div', { className: 'halow-meaning-main', text: finalMeaningText })
              : el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;' }, [
                  el('span', { style: 'font-size:13px;color:var(--muted);', text: '⚠️ Máy chủ dịch đang bận — đang hiển thị phân tích từ cục bộ.' }),
                  el('button', {
                    type: 'button',
                    className: 'halow-lemma-chip',
                    text: '🔄 Thử tra lại',
                    onClick: () => {
                      cachedDeepProfile = null;
                      dictState.translatedText = '';
                      renderTier2();
                    }
                  })
                ])
          ]);

          const groupsWrap = el('div', { className: 'halow-ranked-groups' });
          (dictState.rankedGroups || []).slice(0, 4).forEach((g) => {
            const cleanMeanings = (g.meanings || []).filter(Boolean);
            if (!cleanMeanings.length) return;
            groupsWrap.appendChild(
              el('div', { className: 'halow-group-item' }, [
                el('span', { className: 'halow-pos-mini', text: g.pos || 'Nghĩa phụ' }),
                el('span', { text: cleanMeanings.join(', ') })
              ])
            );
          });

          const deepDom = cachedDeepProfile && globalThis.TeleCore?.DeepDict?.createDeepDetailDom
            ? globalThis.TeleCore.DeepDict.createDeepDetailDom(cachedDeepProfile, {
                onSpeak: (t) => speakText(t),
                onLookupWord: (nextW) => {
                  const r = card.getBoundingClientRect();
                  userCustomPos = { left: r.left, top: r.top };
                  openGlassTooltip({
                    text: nextW,
                    context: '',
                    x: r.left + r.width / 2,
                    y: r.top,
                    preferAbove: false,
                    tier: 2,
                    pinnedByClick: true
                  });
                }
              })
            : null;

          safeReplaceChildren(
            bodyMount,
            primaryBox,
            groupsWrap.childNodes.length > 0 ? groupsWrap : null,
            deepDom
          );
          clampExistingNodeToViewport(card);
        })();
      } else if (currentMode === 'structure') {
        const renderGrammarAnalysis = (forceAI = false) => {
          const isFocusedSelection = grammarScope === 'selection' && !isFullSentenceSelection;
          safeReplaceChildren(
            bodyMount,
            el('div', {
              style: 'color:var(--muted);font-size:12px;padding:8px 0;',
              text: isFocusedSelection
                ? `⏳ Đang phân tích ngữ pháp đúng phần bôi đen «${cleanTerm}»...`
                : '⏳ Đang phân tích cấu trúc ngữ pháp toàn bộ câu...'
            })
          );

          safeSendMessage({
            type: 'ANALYZE_GRAMMAR_STRUCTURE',
            text: isFocusedSelection ? cleanTerm : (contextSentence || cleanTerm),
            selectedText: cleanTerm,
            context: contextSentence || cleanTerm,
            scope: isFocusedSelection ? 'selection' : 'sentence',
            targetLang: activeTargetLang || 'vi',
            forceAI
          }).then((resp) => {
            if (!activeTooltipCard || activeTier !== 2 || currentMode !== 'structure') return;
            if (!resp?.ok) {
              safeReplaceChildren(bodyMount, el('div', { style: 'color:#ef4444;', text: resp?.error || 'Không thể phân tích ngữ pháp.' }));
              return;
            }

            posTagEl.textContent = resp.posInContext || (isFocusedSelection ? 'Ngữ pháp từ/cụm chọn' : 'Cấu trúc cả câu');

            const scopeBar = !isFullSentenceSelection && contextSentence && contextSentence.length > cleanTerm.length + 4
              ? el('div', { className: 'halow-scope-bar' }, [
                  el('span', {
                    style: 'font-size:11px;color:var(--muted);font-weight:700;',
                    text: isFocusedSelection
                      ? `🎯 Đang chỉ giải thích đúng cụm chọn: «${cleanTerm}»`
                      : '📐 Đang xem cấu trúc toàn bộ câu chứa từ'
                  }),
                  el('button', {
                    type: 'button',
                    className: 'halow-lemma-chip',
                    text: isFocusedSelection ? '📐 Phân tích cả câu' : '🎯 Chỉ xem từ bôi đen',
                    onClick: () => {
                      grammarScope = isFocusedSelection ? 'sentence' : 'selection';
                      renderGrammarAnalysis(false);
                    }
                  })
                ])
              : null;

            const chunkListEl = el('div', { className: 'halow-struct-chunk-list' });
            (resp.chunks || []).forEach((c) => {
              chunkListEl.appendChild(
                el('div', { className: 'halow-struct-chunk' }, [
                  el('div', {}, [
                    el('strong', { style: 'color:var(--emerald);', text: c.phrase }),
                    c.meaning ? el('span', { style: 'color:var(--text-soft);', text: ` → ${c.meaning}` }) : null
                  ]),
                  el('span', { className: 'halow-tag', text: `${c.tag}${c.cefr ? ` · ${c.cefr}` : ''}` })
                ])
              );
            });

            const notesLines = (resp.grammarNotes || []).filter(Boolean);
            const formulaLine = resp.structureFormula ? `\n🔹 Công thức / Cấu trúc: ${resp.structureFormula}` : '';

            safeReplaceChildren(
              bodyMount,
              scopeBar,
              resp.translated
                ? el('div', { className: 'halow-primary-meaning-card' }, [
                    el('div', {
                      className: 'halow-meaning-kicker',
                      text: isFocusedSelection ? `Nghĩa của «${cleanTerm}» trong câu này` : 'Nghĩa toàn câu'
                    }),
                    el('div', { className: 'halow-meaning-main', style: 'font-size:14.2px;', text: resp.translated })
                  ])
                : null,
              el('div', {
                className: 'halow-nuance-box',
                text: `📐 ${resp.sentenceType}${formulaLine}\n• ${notesLines.join('\n• ')}`
              }),
              resp.aiExplanation
                ? el('div', { className: 'halow-nuance-box', text: `✨ Phân tích chuyên sâu AI:\n${resp.aiExplanation}` })
                : null,
              chunkListEl.childNodes.length > 0 ? chunkListEl : null,
              !resp.usedAI
                ? el('button', {
                    type: 'button',
                    className: 'halow-ai-btn',
                    style: 'align-self:flex-start;margin-bottom:6px;',
                    text: '✨ Giải thích sâu bằng AI Coach',
                    onClick: () => renderGrammarAnalysis(true)
                  })
                : null
            );
            clampExistingNodeToViewport(card);
          });
        };

        renderGrammarAnalysis(false);
      } else if (currentMode === 'quiz') {
        const quizRaw = rawTrimmed.length >= 12
          ? rawTrimmed
          : (context && context.length > rawTrimmed.length && globalThis.TeleCore?.LemmaQuiz?.detectQuizQuestion?.(context) ? context : rawTrimmed);

        const renderQuizData = (res) => {
          const questionItems = Array.isArray(res.questions) && res.questions.length > 0
            ? res.questions
            : [
                {
                  number: 1,
                  questionLabel: 'Câu 1',
                  questionSnippet: res.stem || '',
                  bestOptionKey: res.bestOptionKey || '',
                  bestAnswerText: res.bestAnswerText || '',
                  grammarRuleTitle: res.grammarRuleTitle || '',
                  clueAnalysisVi: res.clueAnalysisVi || '',
                  explanationVi: res.explanationVi || '',
                  distractorReasons: res.distractorReasons || []
                }
              ];

          const summaryBanner = questionItems.length >= 2
            ? el('div', {
                style: 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:9px;background:var(--bg-subtle);border:1px solid var(--border-strong);font-size:12px;font-weight:750;'
              }, [
                el('span', { style: 'color:var(--emerald);', text: `📋 Đã giải đầy đủ ${questionItems.length} câu hỏi trong vùng chọn` }),
                res.usedAI ? el('span', { className: 'halow-tag', text: 'AI CoT Verified' }) : null
              ])
            : null;

          const qCards = questionItems.map((q, idx) => {
            const label = q.questionLabel || `Câu ${q.number || idx + 1}`;
            const requiresAi = Boolean(q.needsAI || !q.bestOptionKey);
            const ansPrefix = !requiresAi && q.bestOptionKey && q.bestOptionKey !== 'Đáp án' && q.bestOptionKey !== 'Gợi ý'
              ? `${q.bestOptionKey}. ${q.bestAnswerText || ''}`
              : (q.bestAnswerText || q.bestOptionKey || '');

            return el('div', { className: 'halow-quiz-qcard' }, [
              el('div', { className: 'halow-quiz-qhead' }, [
                el('span', { className: 'halow-quiz-qnum', text: label }),
                q.questionSnippet
                  ? el('span', {
                      style: 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:650;',
                      title: q.questionSnippet,
                      text: q.questionSnippet
                    })
                  : null
              ]),
              el('div', { className: `halow-quiz-ans ${requiresAi ? 'needs-ai' : ''}` }, [
                requiresAi
                  ? '⚠️ Cần kết nối AI (Gemini / OpenAI) để phân tích ngữ cảnh & chốt đáp án chính xác'
                  : `✅ Đáp án đúng: ${ansPrefix}`,
                !requiresAi && questionItems.length === 1 && res.usedAI
                  ? el('span', { className: 'halow-tag', style: 'margin-left:8px;', text: 'AI Verified' })
                  : null
              ]),
              el('div', { className: 'halow-nuance-box', style: 'margin-bottom:0;max-height:none;' }, [
                [
                  q.grammarRuleTitle ? `📌 Trọng tâm: ${q.grammarRuleTitle}` : '',
                  q.clueAnalysisVi ? `🔍 Dấu hiệu / Dẫn chứng: ${q.clueAnalysisVi}` : '',
                  q.explanationVi ? `💡 Giải thích: ${q.explanationVi}` : ''
                ].filter(Boolean).join('\n')
              ]),
              ...(q.distractorReasons || []).map((d) =>
                el('div', { className: 'halow-quiz-elim' }, [
                  el('strong', { style: 'color:#ef4444;', text: `✕ ${d.key}${d.text ? `. ${d.text}` : ''}: ` }),
                  el('span', { text: d.reasonVi })
                ])
              )
            ]);
          });

          const box = el('div', { className: 'halow-quiz-box' }, [
            summaryBanner,
            ...qCards,
            !res.usedAI
              ? el('button', {
                  type: 'button',
                  className: 'halow-ai-btn',
                  style: 'align-self:flex-start;',
                  text: questionItems.length >= 2
                    ? `✨ Giải suy luận chuyên sâu cả ${questionItems.length} câu bằng AI Coach`
                    : '✨ Giải suy luận chuyên sâu bằng AI Coach',
                  onClick: () => runQuizSolver(true)
                })
              : null
          ]);

          safeReplaceChildren(bodyMount, box);
          clampExistingNodeToViewport(card);
        };

        const runQuizSolver = async (forceAI = false) => {
          safeReplaceChildren(
            bodyMount,
            el('div', {
              style: 'color:var(--muted);font-size:12px;padding:10px 0;',
              text: forceAI
                ? '⏳ AI Coach đang suy luận từng bước (Chain-of-Thought) tất cả các câu hỏi...'
                : '⏳ Đang tách câu hỏi, đối chiếu ngữ pháp & loại trừ phương án bẫy...'
            })
          );
          const res = await safeSendMessage({ type: 'SOLVE_QUIZ_QUESTION', text: quizRaw, forceAI });
          if (!activeTooltipCard || activeTier !== 2 || currentMode !== 'quiz') return;
          if (!res?.ok) {
            safeReplaceChildren(
              bodyMount,
              el('div', { style: 'color:#ef4444;font-size:12px;', text: res?.error || 'Hãy bôi đen đầy đủ câu hỏi và các phương án A, B, C, D.' })
            );
            return;
          }
          cachedQuizResult = res;
          renderQuizData(res);
        };

        if (cachedQuizResult) {
          renderQuizData(cachedQuizResult);
        } else {
          runQuizSolver(false);
        }
      }

      if (manualSearchMode) {
        setTimeout(() => manualInp?.focus(), 30);
      }
    };

    if (activeTier === 1) renderTier1();
    else renderTier2();
  }

  window.addEventListener('halow:open-manual-lookup', (e) => {
    if (!settings.extensionEnabled) return;
    openManualCornerLookup(e?.detail?.x, e?.detail?.y);
  });
  window.addEventListener('halow:open-tooltip', (e) => {
    if (!settings.extensionEnabled || !e?.detail?.text) return;
    openGlassTooltip(e.detail);
  });
  window.addEventListener('halow:open-selection-pill', (e) => {
    if (!settings.extensionEnabled || !e?.detail?.text) return;
    openSelectionPill(e.detail);
  });
  window.addEventListener('halow:hover-candidate', (e) => {
    if (e?.detail?.word) hoveredCandidate = e.detail;
  });

  document.addEventListener('mousemove', (e) => {
    mouseCoords = { x: e.clientX, y: e.clientY };
  }, { passive: true });

  document.addEventListener('pointerdown', (e) => {
    const path = e.composedPath ? e.composedPath() : [];
    if (shadowHost && path.includes(shadowHost)) return;
    const insideMediaUI = path.some(
      (n) =>
        n?.id === 'tele-yt-studio-host' ||
        n?.classList?.contains?.('halow-sub-box') ||
        n?.classList?.contains?.('halow-ctrl-dock') ||
        n?.classList?.contains?.('tele-lab-drawer')
    );
    if (insideMediaUI) return;
    const now = Date.now();
    if (activeAuthPromptCard) {
      removeAuthPromptCard();
    }
    if (activeSelectionPill && now - pillOpenedAt > 260) {
      removeSelectionPill();
    }
    // Keep popup open if user clicked Pin (isPositionLocked)!
    if (activeTooltipCard && !isPositionLocked && now - tooltipOpenedAt > 280) {
      removeGlassTooltip(true);
    }
  });

  document.addEventListener('mouseup', (e) => {
    if (!settings.extensionEnabled || !settings.selectionTooltip) return;
    const path = e.composedPath ? e.composedPath() : [];
    if (shadowHost && path.includes(shadowHost)) return;
    if (path.some((n) => n?.id === 'halow-media-shadow-host' || n?.id === 'tele-yt-studio-host')) return;
    if (settings.excludedDomains.includes(location.hostname)) return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;

    setTimeout(() => {
      const sel = window.getSelection();
      const rawText = sel ? sel.toString().trim() : '';
      const compactText = rawText.replace(/\s+/g, ' ').trim();
      // Support up to 45,000 characters for multi-question reading & exam passages!
      if (compactText.length >= 2 && rawText.length <= 45000) {
        lastSelectedSnippet = rawText;
        const contextSentence = extractContextSentenceAroundSelection(sel, compactText);

        let ax = e.clientX;
        let ay = e.clientY;
        try {
          const r = sel.getRangeAt(0).getBoundingClientRect();
          if (r.width > 0) {
            ax = r.left + r.width / 2;
            ay = r.top;
          }
        } catch {}

        if (
          settings.doubleClickTranslate !== false &&
          e.detail >= 2 &&
          compactText.length <= 42 &&
          compactText.split(/\s+/).length <= 3
        ) {
          openGlassTooltip({
            text: compactText,
            context: contextSentence,
            x: ax,
            y: ay,
            preferAbove: true,
            tier: 1,
            initialMode: 'dict',
            pinnedByClick: true
          });
          return;
        }
        openSelectionPill({ text: rawText, context: contextSentence, x: ax, y: ay });
      }
    }, 20);
  });

  document.addEventListener(
    'click',
    (e) => {
      if (!e.altKey || !settings.extensionEnabled || !settings.selectionTooltip) return;
      const path = e.composedPath ? e.composedPath() : [];
      if (shadowHost && path.includes(shadowHost)) return;
      if (settings.excludedDomains.includes(location.hostname)) return;
      const hit = extractWordUnderCursor(e.clientX, e.clientY);
      if (!hit?.word) return;
      e.preventDefault();
      e.stopPropagation();
      openGlassTooltip({
        text: hit.word,
        context: hit.context,
        x: e.clientX,
        y: e.clientY,
        preferAbove: true,
        tier: 1,
        initialMode: 'dict',
        pinnedByClick: true
      });
    },
    true
  );

  const EXAM_AND_COMMON_HL_EXCLUSIONS = new Set([
    'question', 'questions', 'answer', 'answers', 'read', 'reading', 'following', 'mark', 'sheet',
    'choose', 'correct', 'passage', 'blank', 'blanks', 'complete', 'sentence', 'sentences', 'option',
    'options', 'section', 'part', 'test', 'exam', 'score', 'submit', 'next', 'previous', 'page',
    'university', 'information', 'including', 'include', 'example', 'number', 'letter', 'passage',
    'true', 'false', 'not', 'given', 'paragraph', 'paragraphs', 'statement', 'statements', 'word', 'words',
    'the', 'and', 'for', 'with', 'from', 'that', 'this', 'have', 'has', 'had', 'were', 'been', 'will', 'would'
  ]);

  function rebuildSavedVocabIndex(vocabList) {
    cachedRawVocabList = Array.isArray(vocabList) ? vocabList : [];
    savedVocabMap = new Map();
    const arr = cachedRawVocabList.filter((it) => (it?.lang || 'en') === activeStudyLanguage);
    const validWords = [];
    for (const item of arr) {
      if (!item || item.mastered === true) continue; // Only highlight unmastered target vocabulary!
      const key = String(item?.word || '').trim().toLowerCase();
      if (!key || key.length < 3) continue;
      const isPhrase = key.includes(' ');
      if (!isPhrase && (key.length < 5 || EXAM_AND_COMMON_HL_EXCLUSIONS.has(key))) continue;
      if (!savedVocabMap.has(key)) {
        savedVocabMap.set(key, item);
        validWords.push(key);
      }
    }
    if (validWords.length === 0) {
      savedWordsRegex = null;
      return;
    }
    validWords.sort((a, b) => b.length - a.length);
    const pattern = validWords.slice(0, 600).map(escapeRegex).join('|');
    try {
      savedWordsRegex = new RegExp(`(?<![\\p{L}\\p{N}])(${pattern})(?![\\p{L}\\p{N}])`, 'giu');
    } catch {
      savedWordsRegex = null;
    }
  }

  function clearSavedWordHighlights() {
    document.querySelectorAll('mark.halow-saved-word-hl').forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(mark.textContent || ''), mark);
      parent.normalize();
    });
  }

  const HL_SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA', 'INPUT',
    'SELECT', 'OPTION', 'BUTTON', 'SVG', 'CANVAS', 'VIDEO', 'AUDIO', 'MARK'
  ]);

  function shouldRunWebHighlighter() {
    if (!isUserLoggedIn) return false;
    if (!settings.extensionEnabled || !settings.highlightSavedWords) return false;
    if (settings.excludedDomains.includes(location.hostname)) return false;
    if (!savedWordsRegex || savedVocabMap.size === 0) return false;
    return true;
  }

  function applySavedWordHighlights(rootNode = document.body) {
    if (!rootNode || !shouldRunWebHighlighter()) return;
    const textNodes = [];
    const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || HL_SKIP_TAGS.has(parent.tagName) || parent.isContentEditable) return NodeFilter.FILTER_REJECT;
        if (
          parent.closest(
            '#halow-global-shadow-host, #halow-media-shadow-host, #tele-yt-studio-host, .halow-bilingual-block, .halow-saved-word-hl, #movie_player, .watch-video, [contenteditable="true"], nav, header, footer, label, .quiz, .question, .questions, .answer, .answers, .options, .choices, .mcq, [id*="question"], [class*="question"], [class*="quiz"], [class*="exam"]'
          )
        ) {
          return NodeFilter.FILTER_REJECT;
        }
        const val = node.nodeValue || '';
        if (val.trim().length < 2) return NodeFilter.FILTER_REJECT;
        savedWordsRegex.lastIndex = 0;
        return savedWordsRegex.test(val) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    let cur;
    while ((cur = walker.nextNode())) {
      textNodes.push(cur);
      if (textNodes.length >= 350) break;
    }

    for (const tNode of textNodes) {
      if (!tNode.isConnected) continue;
      const text = tNode.nodeValue || '';
      savedWordsRegex.lastIndex = 0;
      let lastIdx = 0;
      let match;
      let hasMatch = false;
      const frag = document.createDocumentFragment();
      while ((match = savedWordsRegex.exec(text)) !== null) {
        const matchedStr = match[0];
        const start = match.index;
        if (start > lastIdx) frag.appendChild(document.createTextNode(text.slice(lastIdx, start)));
        frag.appendChild(
          el('mark', {
            className: 'halow-saved-word-hl',
            'data-halow-word': matchedStr.toLowerCase(),
            title: 'Đã lưu trong Tele Language — Bấm để xem lại',
            text: matchedStr
          })
        );
        lastIdx = start + matchedStr.length;
        hasMatch = true;
      }
      if (hasMatch) {
        if (lastIdx < text.length) frag.appendChild(document.createTextNode(text.slice(lastIdx)));
        tNode.parentNode?.replaceChild(frag, tNode);
      }
    }
  }

  function syncWebHighlighterState() {
    if (!shouldRunWebHighlighter()) {
      if (webHighlightObserver) {
        webHighlightObserver.disconnect();
        webHighlightObserver = null;
      }
      clearSavedWordHighlights();
      return;
    }
    clearSavedWordHighlights();
    if (document.body) applySavedWordHighlights(document.body);
    if (!webHighlightObserver && document.body) {
      webHighlightObserver = new MutationObserver((mutations) => {
        if (!shouldRunWebHighlighter()) return;
        const hasRelevant = mutations.some((m) => {
          const targetEl = m.target instanceof Element ? m.target : m.target?.parentElement;
          if (!targetEl) return false;
          if (
            targetEl.closest(
              '#halow-global-shadow-host, #halow-media-shadow-host, #tele-yt-studio-host, .halow-bilingual-block, .halow-saved-word-hl, #movie_player, .watch-video'
            )
          ) {
            return false;
          }
          return m.addedNodes.length > 0;
        });
        if (!hasRelevant) return;
        clearTimeout(highlightDebounceTimer);
        highlightDebounceTimer = setTimeout(() => applySavedWordHighlights(document.body), 500);
      });
      webHighlightObserver.observe(document.body, { childList: true, subtree: true });
    }
  }

  document.addEventListener('click', (e) => {
    if (!settings.extensionEnabled || !settings.highlightSavedWords) return;
    const mark = e.target?.closest?.('mark.halow-saved-word-hl');
    if (!mark) return;
    e.preventDefault();
    e.stopPropagation();
    const rawWord = mark.textContent?.trim() || '';
    if (!rawWord) return;
    const parentBlock = mark.closest('p, li, blockquote, td, h1, h2, h3, div');
    const fullText = (parentBlock?.innerText || rawWord).replace(/\s+/g, ' ').trim();
    const sentences = fullText.match(/[^.!?]+[.!?]?/g) || [fullText];
    const matchedSentence = sentences.find((s) => s.toLowerCase().includes(rawWord.toLowerCase())) || fullText;
    const rect = mark.getBoundingClientRect();
    openGlassTooltip({
      text: rawWord,
      context: matchedSentence.trim().slice(0, 220),
      x: rect.left + rect.width / 2,
      y: rect.bottom,
      preferAbove: false,
      tier: 1,
      pinnedByClick: true
    });
  });

  // Item 6: Full-Page Bilingual Reader Engine (TreeWalker + IntersectionObserver + Background Queue + MutationObserver)
  function ensureBilingualEngine() {
    if (bilingualEngine) return bilingualEngine;
    if (globalThis.TeleCore?.BilingualReader?.createWebPageBilingualEngine) {
      bilingualEngine = globalThis.TeleCore.BilingualReader.createWebPageBilingualEngine({
        safeSendMessage,
        onProgressToast: showHalowToast
      });
      return bilingualEngine;
    }
    return null;
  }

  function restorePageTranslation(withToast = true) {
    if (bilingualEngine) {
      bilingualEngine.stop(withToast);
    } else {
      document.querySelectorAll('.halow-bilingual-block').forEach((n) => n.remove());
      document.querySelectorAll('[data-halow-bilingual-done], [data-halow-bilingual-state]').forEach((n) => {
        n.removeAttribute('data-halow-bilingual-done');
        n.removeAttribute('data-halow-bilingual-state');
      });
      if (withToast) {
        showHalowToast({ title: 'Dịch song ngữ Web', message: 'Đã khôi phục văn bản gốc', badge: 'OFF', tone: 'slate' });
      }
    }
    for (const [node, orig] of originalTextMap.entries()) {
      if (node.isConnected) node.nodeValue = orig;
    }
    originalTextMap.clear();
    pageTranslated = false;
    activePageTranslateMode = null;
    renderInPageFloatingBadge();
  }

  async function toggleFullPageTranslate(targetLang, requestedMode, options = {}) {
    await settingsReadyPromise;
    const explicitAction = options?.action === 'enable' || options?.action === 'disable' ? options.action : null;
    const now = Date.now();
    if (!explicitAction) {
      if (toggleInFlightPromise) return toggleInFlightPromise;
      if (now - lastToggleAt < 500) {
        return { ok: true, translated: pageTranslated, mode: activePageTranslateMode, debounced: true };
      }
    }
    lastToggleAt = now;

    toggleInFlightPromise = (async () => {
      if (!settings.extensionEnabled) {
        showHalowToast({ title: 'Tele Language đang tắt', message: 'Hãy bật nguồn tiện ích trước', badge: 'OFF', tone: 'amber' });
        return { ok: false, error: 'Tiện ích đang tắt.' };
      }
      if (explicitAction === 'disable') {
        if (pageTranslated) restorePageTranslation(true);
        return { ok: true, translated: false, mode: null };
      }
      if (!isUserLoggedIn) {
        try {
          const fresh = await safeStorageGet?.(['teleCloudAuthV1']);
          if (isAuthSessionValid(fresh?.teleCloudAuthV1)) {
            isUserLoggedIn = true;
          }
        } catch {}
      }
      if (!isUserLoggedIn) {
        showContentAuthRequiredPrompt({ x: window.innerWidth - 200, y: window.innerHeight - 130, preferAbove: true });
        return { ok: false, authRequired: true, error: 'Vui lòng đăng nhập để dịch song ngữ trang Web.' };
      }
      if (pageTranslated) {
        if (explicitAction === 'enable') {
          return { ok: true, translated: true, mode: activePageTranslateMode };
        }
        restorePageTranslation(true);
        return { ok: true, translated: false, mode: null };
      }
      const tl = targetLang || settings.targetLang || 'vi';
      const mode = requestedMode || settings.pageTranslateMode || 'bilingual';

      if (mode === 'bilingual') {
        const engine = ensureBilingualEngine();
        if (engine) {
          const res = await engine.start(tl);
          if (res?.ok) {
            pageTranslated = true;
            activePageTranslateMode = 'bilingual';
            renderInPageFloatingBadge();
            return { ok: true, translated: true, mode: 'bilingual', totalBlocks: res.count || res.totalBlocks || 0 };
          }
          return res || { ok: false, error: 'Không tìm thấy đoạn văn bản phù hợp.' };
        }
      }
      return { ok: false, error: 'Chế độ dịch không hợp lệ.' };
    })();

    try {
      return await toggleInFlightPromise;
    } finally {
      toggleInFlightPromise = null;
      lastToggleAt = Date.now();
    }
  }

  window.__teleToggleFullPageTranslate = toggleFullPageTranslate;
  window.__teleOpenQuickLookup = (opts = {}) =>
    openGlassTooltip({
      pinnedByClick: true,
      preferAbove: true,
      tier: 1,
      initialMode: 'dict',
      ...opts
    });
  window.addEventListener('tele:univ-sub-state', (ev) => {
    const activeNow = Boolean(ev?.detail?.active);
    const btn = floatingBadgeEl?.querySelector?.('.tele-float-univ-sub-btn');
    if (btn) {
      btn.classList.toggle('active', activeNow);
      btn.textContent = activeNow ? '🎬 Phụ đề • Bật' : '🎬 Phụ đề';
    }
  });

  function extractWordUnderCursor(x, y) {
    try {
      const range = document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null;
      if (!range || range.startContainer?.nodeType !== Node.TEXT_NODE) return null;
      const text = range.startContainer.nodeValue || '';
      const offset = range.startOffset;
      if (!text.trim()) return null;
      const chAt = text[offset] || text[offset - 1] || '';
      if (/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/.test(chAt) && typeof Intl !== 'undefined' && Intl.Segmenter) {
        const seg = new Intl.Segmenter(undefined, { granularity: 'word' });
        for (const part of seg.segment(text)) {
          if (part.isWordLike && offset >= part.index && offset <= part.index + part.segment.length) {
            return { word: part.segment.trim(), context: text.replace(/\s+/g, ' ').trim().slice(0, 220) };
          }
        }
      }
      let left = offset;
      let right = offset;
      while (left > 0 && /[\p{L}\p{M}\p{N}'-]/u.test(text[left - 1])) left--;
      while (right < text.length && /[\p{L}\p{M}\p{N}'-]/u.test(text[right])) right++;
      const word = text.slice(left, right).trim();
      if (word.length < 1) return null;
      if (word.length === 1 && !/[\u4e00-\u9fff]/.test(word)) return null;

      // Extract single sentence around `offset` rather than whole node
      const sentences = text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]?/g) || [text];
      const hitSentence = sentences.find((s) => s.includes(word)) || text;
      return { word, context: hitSentence.trim().slice(0, 220) };
    } catch {
      return null;
    }
  }

  async function handleSaveHoveredShortcut() {
    await settingsReadyPromise;
    if (!settings.extensionEnabled) return;
    if (!isUserLoggedIn) {
      showContentAuthRequiredPrompt({ x: mouseCoords.x, y: mouseCoords.y, preferAbove: true });
      return;
    }
    if (activeTooltipCard && activeTooltipSession) {
      const saved = await activeTooltipSession.triggerSave();
      if (saved) {
        showHalowToast({ title: `Đã lưu «${saved.word}»`, message: `→ ${saved.translation}`, badge: saved.cefrLevel, tone: 'emerald' });
      }
      return;
    }
    await ensureLookupSubmodulesLoaded();
    const sel = window.getSelection();
    const selText = sel ? sel.toString().replace(/\s+/g, ' ').trim() : '';
    let target = null;
    if (selText.length >= 2 && selText.length <= 240) {
      target = { word: selText, context: extractContextSentenceAroundSelection(sel, selText) };
    } else if (hoveredCandidate?.word) {
      target = hoveredCandidate;
    } else {
      target = extractWordUnderCursor(mouseCoords.x, mouseCoords.y);
    }
    if (!target?.word) {
      showHalowToast({
        title: 'Chưa chọn từ / cụm từ',
        message: 'Hãy trỏ chuột lên cụm từ phụ đề hoặc bôi đen văn bản để lưu nhanh',
        badge: 'TIP',
        tone: 'amber'
      });
      return;
    }
    const lem = globalThis.TeleCore?.LemmaQuiz?.resolveEnglishLemma?.(target.word);
    const wordToSave = lem?.isInflected && !target.word.includes(' ') ? lem.lemma : target.word;
    const resp = await safeSendMessage({
      type: 'TRANSLATE_TEXT',
      text: wordToSave,
      selectedRaw: target.word,
      context: target.context || target.word,
      targetLang: settings.targetLang || 'vi',
      grammarHint: target.grammarTag || '',
      cefrHint: target.cefrLevel || ''
    });
    const saved = await saveVocabItemsBatch([
      {
        word: wordToSave,
        translation: resp?.translatedText || target.preMeaning || wordToSave,
        phonetic: resp?.phonetic || '',
        grammarTag: target.grammarTag || resp?.grammarTag || 'Vocabulary',
        cefrLevel: target.cefrLevel || resp?.cefrLevel || 'B1',
        nuanceNote: target.preNuance || resp?.nuanceNote || '',
        context: target.context || target.word,
        contextTranslation: resp?.contextTranslated || '',
        videoTimestamp: target.videoTimestamp,
        videoUrl: target.videoUrl,
        videoThumbnail: target.videoThumbnail,
        videoTitle: target.videoTitle,
        videoDuration: target.videoDuration
      }
    ]);
    if (saved.length > 0) {
      showHalowToast({ title: `Đã lưu «${saved[0].word}»`, message: `→ ${saved[0].translation}`, badge: saved[0].cefrLevel, tone: 'emerald' });
    }
  }

  async function handleQuickTranslateShortcut() {
    await settingsReadyPromise;
    if (!isUserLoggedIn) {
      showContentAuthRequiredPrompt({ x: mouseCoords.x, y: mouseCoords.y, preferAbove: true });
      return;
    }
    if (isMediaWatchPage()) {
      const next = settings.directSubTranslate === false;
      await safeStorageSet({ directSubTranslate: next });
      showHalowToast({
        title: 'Dịch phụ đề trực tiếp',
        message: next ? 'Đã bật dòng phụ đề song ngữ trên Video' : 'Đã ẩn dòng dịch phụ đề',
        badge: next ? 'ON' : 'OFF',
        tone: next ? 'emerald' : 'slate'
      });
      return;
    }
    await toggleFullPageTranslate(settings.targetLang || 'vi', settings.pageTranslateMode || 'bilingual');
  }

  function formatKeyEventCombo(e) {
    if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return '';
    const parts = [];
    if (e.ctrlKey || e.metaKey) parts.push('Ctrl');
    if (e.altKey) parts.push('Alt');
    if (e.shiftKey) parts.push('Shift');
    if (parts.length === 0) return '';
    const keyName = e.code?.startsWith('Key')
      ? e.code.slice(3).toUpperCase()
      : e.code?.startsWith('Digit')
        ? e.code.slice(5)
        : e.key?.length === 1
          ? e.key.toUpperCase()
          : e.key;
    parts.push(keyName);
    return parts.join('+');
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      removeAuthPromptCard();
      removeSelectionPill();
      removeGlassTooltip(true);
      return;
    }
    const path = e.composedPath ? e.composedPath() : [];
    const inInput = path.some((n) => n?.tagName === 'INPUT' || n?.tagName === 'TEXTAREA' || n?.isContentEditable);
    if (inInput) return;
    const combo = formatKeyEventCombo(e);
    if (!combo) return;
    const map = settings.customShortcuts || DEFAULT_SHORTCUTS;
    for (const [action, boundCombo] of Object.entries(map)) {
      if (boundCombo && boundCombo.toLowerCase() === combo.toLowerCase()) {
        e.preventDefault();
        e.stopPropagation();
        safeSendMessage({ type: 'EXEC_SHORTCUT_ACTION', action });
        return;
      }
    }
  });

  (typeof safeStorageGet === 'function'
    ? safeStorageGet([
        'extensionEnabled', 'selectionTooltip', 'doubleClickTranslate', 'aiFeatureEnabled', 'pageTranslateEnabled',
        'pageTranslateMode', 'highlightSavedWords', 'directSubTranslate', 'targetLang',
        'theme', 'customShortcuts', 'excludedDomains', 'vocabList', 'deskCustomization', 'teleCloudAuthV1', 'teleExplicitLogoutV1', 'teleCloudSyncStatusV1', 'userLearningProfile'
      ])
    : Promise.resolve({})
  ).then((res = {}) => {
    isUserLoggedIn = isAuthSessionValid(res.teleCloudAuthV1, res.teleExplicitLogoutV1, res.teleCloudSyncStatusV1);
    settings = {
      ...settings,
      ...res,
      customShortcuts: { ...DEFAULT_SHORTCUTS, ...(res.customShortcuts || {}) },
      excludedDomains: Array.isArray(res.excludedDomains) ? res.excludedDomains : []
    };
    if (['en', 'zh', 'ko', 'de', 'ja'].includes(res.userLearningProfile?.studyLanguage)) {
      activeStudyLanguage = res.userLearningProfile.studyLanguage;
    }
    deskOutfit = res.deskCustomization?.mascotOutfit || 'none';
    deskMascotOverride = res.deskCustomization?.mascotOverride || 'auto';
    rebuildSavedVocabIndex(isUserLoggedIn ? (res.vocabList || []) : []);
    syncWebHighlighterState();
    renderInPageFloatingBadge();
  }).catch(() => {}).finally(() => {
    resolveSettingsReady?.();
  });

  if (isExtensionContextValid()) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      let resyncHl = false;
      for (const key of Object.keys(changes)) {
        if (key === 'excludedDomains') {
          settings.excludedDomains = Array.isArray(changes.excludedDomains.newValue) ? changes.excludedDomains.newValue : [];
          resyncHl = true;
        } else if (key === 'customShortcuts') {
          settings.customShortcuts = { ...DEFAULT_SHORTCUTS, ...(changes.customShortcuts.newValue || {}) };
        } else if (key === 'teleExplicitLogoutV1' && changes.teleExplicitLogoutV1.newValue === true) {
          isUserLoggedIn = false;
          floatingBadgeEl?.remove();
          floatingBadgeEl = null;
          removeSelectionPill();
          removeGlassTooltip(true);
          resyncHl = true;
        } else if (key === 'teleCloudAuthV1') {
          const newVal = changes.teleCloudAuthV1.newValue;
          const isExplicitLogout = !newVal?.userId && !newVal?.refreshToken;
          const nextLogged = isExplicitLogout ? false : (isAuthSessionValid(newVal) || isUserLoggedIn);
          if (nextLogged !== isUserLoggedIn) {
            isUserLoggedIn = nextLogged;
            floatingBadgeEl?.remove();
            floatingBadgeEl = null;
            if (isUserLoggedIn) {
              removeAuthPromptCard();
            } else if (isExplicitLogout) {
              removeSelectionPill();
              removeGlassTooltip(true);
              if (pageTranslated) restorePageTranslation(false);
              savedVocabMap = new Map();
              savedWordsRegex = null;
            }
            resyncHl = true;
          }
        } else if (key === 'vocabList') {
          rebuildSavedVocabIndex(isUserLoggedIn ? (changes.vocabList.newValue || []) : []);
          resyncHl = true;
        } else if (key === 'userLearningProfile') {
          const nextL = changes.userLearningProfile.newValue?.studyLanguage;
          if (['en', 'zh', 'ko', 'de', 'ja'].includes(nextL) && nextL !== activeStudyLanguage) {
            activeStudyLanguage = nextL;
            rebuildSavedVocabIndex(isUserLoggedIn ? cachedRawVocabList : []);
            resyncHl = true;
          }
        } else if (key === 'deskCustomization') {
          deskOutfit = changes.deskCustomization.newValue?.mascotOutfit || 'none';
          deskMascotOverride = changes.deskCustomization.newValue?.mascotOverride || 'auto';
          floatingBadgeEl?.remove();
          floatingBadgeEl = null;
        } else if (key in settings) {
          settings[key] = changes[key].newValue;
          if (key === 'highlightSavedWords' || key === 'extensionEnabled') resyncHl = true;
        }
      }
      if (changes.theme && uiWrap) uiWrap.setAttribute('data-theme', settings.theme || 'light');
      if (changes.extensionEnabled && changes.extensionEnabled.newValue === false) {
        removeSelectionPill();
        removeGlassTooltip(true);
        if (pageTranslated) restorePageTranslation(false);
        if (webHighlightObserver) {
          webHighlightObserver.disconnect();
          webHighlightObserver = null;
        }
        clearSavedWordHighlights();
        if (floatingBadgeEl) {
          floatingBadgeEl.remove();
          floatingBadgeEl = null;
        }
        if (shadowHost) {
          shadowHost.style.display = 'none';
        }
      } else if (changes.extensionEnabled && changes.extensionEnabled.newValue === true && shadowHost) {
        shadowHost.style.display = '';
      }
      if (resyncHl) syncWebHighlighterState();
      renderInPageFloatingBadge();
    });

    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (msg?.type === 'HALOW_TOAST') {
        showHalowToast(msg);
        sendResponse({ ok: true });
        return false;
      }
      if (msg?.type === 'SMART_TIMER_PHASE_TRANSITION' && msg.event) {
        const evt = msg.event;
        showHalowToast({
          title: evt.title || 'Đồng hồ học tập thông minh',
          message: evt.message || '',
          badge: evt.toPhase === 'rest' ? 'NGHỈ NGƠI' : 'VÀO HỌC',
          tone: evt.toPhase === 'rest' ? 'emerald' : 'amber',
          duration: 6500
        });
        if (!evt.muted && !document.hidden) {
          const playFn = async () => {
            if (!globalThis.TeleCore?.Mascot && window.__teleEnsureBundle) {
              await window.__teleEnsureBundle('mascot').catch(() => {});
            }
            if (evt.fromPhase === 'study') {
              globalThis.TeleCore?.Mascot?.playStudyCompleteChime?.();
            } else {
              globalThis.TeleCore?.Mascot?.playRestCompleteChime?.();
            }
          };
          playFn();
        }
        sendResponse({ ok: true });
        return false;
      }
      if (msg?.type === 'HALOW_SHORTCUT_SAVE_HOVERED') {
        handleSaveHoveredShortcut().then(() => sendResponse({ ok: true }));
        return true;
      }
      if (msg?.type === 'HALOW_SHORTCUT_QUICK_TRANSLATE') {
        handleQuickTranslateShortcut().then(() => sendResponse({ ok: true }));
        return true;
      }
      if (msg?.type === 'TOGGLE_FULL_PAGE_TRANSLATE') {
        toggleFullPageTranslate(msg.targetLang, msg.mode, { action: msg.action }).then(sendResponse);
        return true;
      }
      if (msg?.type === 'GET_ACTIVE_SELECTION_AND_URL') {
        const liveSel = window.getSelection()?.toString()?.trim() || lastSelectedSnippet || '';
        sendResponse({
          ok: true,
          selection: liveSel,
          url: location.href,
          hostname: location.hostname,
          title: document.title
        });
        return false;
      }
      if (msg?.type === 'GET_PAGE_STATUS') {
        const pageType = isYouTubeWatch() ? 'youtube' : isNetflixWatch() ? 'netflix' : 'web';
        sendResponse({ ok: true, pageType, pageTranslated, mode: activePageTranslateMode });
        return false;
      }
      return false;
    });
  }

  globalThis.TeleCore?.ErrorHandler?.registerContextCleanup?.(() => {
    try { webHighlightObserver?.disconnect?.(); } catch {}
    try { bilingualEngine?.stop?.(false); } catch {}
    try { removeSelectionPill(); } catch {}
    try { removeGlassTooltip(true); } catch {}
  });

  window.addEventListener('tele:retrigger-selection', (ev) => {
    const d = ev?.detail;
    if (!d?.text || !settings.extensionEnabled || !settings.selectionTooltip) return;
    const sel = window.getSelection();
    const ctx = extractContextSentenceAroundSelection(sel, d.text);
    openSelectionPill({ text: d.text, context: ctx, x: d.x || 240, y: d.y || 180 });
  });

  
  // Mobile / iOS Safari Web Extension & In-App Browser Touch-First Tap-to-Translate & Long-Press Quick Save SM-2
  (() => {
    let tStartX = 0;
    let tStartY = 0;
    let tStartTime = 0;
    let lpSaveTimer = null;
    let lpTriggered = false;

    const isInteractiveControl = (node) => {
      if (!node || !node.closest) return false;
      return Boolean(node.closest('a, button, input, textarea, select, label, video, audio, [role="button"], [contenteditable="true"]'));
    };

    document.addEventListener('touchstart', (e) => {
      if (!settings.extensionEnabled || !e.touches || e.touches.length !== 1) return;
      const path = e.composedPath ? e.composedPath() : [];
      if (shadowHost && path.includes(shadowHost)) return;
      if (path.some((n) => n?.id === 'halow-media-shadow-host' || n?.id === 'tele-yt-studio-host')) return;
      if (settings.excludedDomains.includes(location.hostname)) return;
      if (isInteractiveControl(e.target)) return;

      const t = e.touches[0];
      tStartX = t.clientX;
      tStartY = t.clientY;
      tStartTime = Date.now();
      lpTriggered = false;

      if (lpSaveTimer) clearTimeout(lpSaveTimer);
      lpSaveTimer = setTimeout(() => {
        const hit = extractWordUnderCursor(tStartX, tStartY);
        if (!hit?.word) return;
        lpTriggered = true;
        openGlassTooltip({
          text: hit.word,
          context: hit.context,
          x: tStartX,
          y: tStartY,
          preferAbove: true,
          tier: 1,
          initialMode: 'dict',
          pinnedByClick: true
        });
      }, 480);
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!lpSaveTimer || !e.touches || !e.touches[0]) return;
      const dx = Math.abs(e.touches[0].clientX - tStartX);
      const dy = Math.abs(e.touches[0].clientY - tStartY);
      if (dx > 12 || dy > 12) {
        clearTimeout(lpSaveTimer);
        lpSaveTimer = null;
      }
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      if (lpSaveTimer) {
        clearTimeout(lpSaveTimer);
        lpSaveTimer = null;
      }
      if (!settings.extensionEnabled || lpTriggered) return;
      const path = e.composedPath ? e.composedPath() : [];
      if (shadowHost && path.includes(shadowHost)) return;
      if (path.some((n) => n?.id === 'halow-media-shadow-host' || n?.id === 'tele-yt-studio-host')) return;
      if (settings.excludedDomains.includes(location.hostname)) return;
      if (isInteractiveControl(e.target)) return;

      const changed = e.changedTouches && e.changedTouches[0];
      if (!changed) return;
      const dt = Date.now() - tStartTime;
      const dx = Math.abs(changed.clientX - tStartX);
      const dy = Math.abs(changed.clientY - tStartY);
      if (dt <= 320 && dx <= 10 && dy <= 10) {
        const existingSel = window.getSelection?.()?.toString?.()?.trim() || '';
        if (existingSel.length >= 2) return;
        if (settings.mobileTapTranslate === false) return;
        const hit = extractWordUnderCursor(changed.clientX, changed.clientY);
        if (hit?.word && hit.word.length >= 2) {
          openGlassTooltip({
            text: hit.word,
            context: hit.context,
            x: changed.clientX,
            y: changed.clientY,
            preferAbove: true,
            tier: 1,
            initialMode: 'dict',
            pinnedByClick: true
          });
        }
      }
    }, { passive: true });
  })();

  window.addEventListener('tele:retrigger-dblclick', (ev) => {
    const d = ev?.detail;
    if (!d?.text || !settings.extensionEnabled || !settings.doubleClickTranslate) return;
    const sel = window.getSelection();
    const ctx = extractContextSentenceAroundSelection(sel, d.text);
    openGlassTooltip({ text: d.text, context: ctx, x: d.x || 240, y: d.y || 180, pinnedByClick: true });
  });
})();
