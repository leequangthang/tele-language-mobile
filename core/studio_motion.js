/*! Tele Language v1.2 (Build 6.0.5) Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__STUDIO_MOTION_LOADED__) return;
  root.TeleCore.__STUDIO_MOTION_LOADED__ = true;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const SFX_STORAGE_KEY = 'teleStudioSfxPrefs';

  const isReducedMotion = () =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);

  // =========================================================================
  // 1. REAL-TIME WEB AUDIO UI SOUND SYNTHESIZER (TeleCore.StudioSfx — 0 KB)
  // =========================================================================
  let sfxAudioCtx = null;
  let noiseBufferCache = null;
  let userHasInteracted = false;
  let sfxPrefs = { enabled: true, volume: 0.25 };

  function loadSfxPrefs() {
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(SFX_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            sfxPrefs = {
              enabled: parsed.enabled !== false,
              volume: Math.max(0, Math.min(1, Number(parsed.volume ?? 0.25) || 0.25))
            };
          }
        }
      }
    } catch {}
    return { ...sfxPrefs };
  }

  function saveSfxPrefs(patch = {}) {
    if (typeof patch.enabled === 'boolean') sfxPrefs.enabled = patch.enabled;
    if (typeof patch.volume === 'number' && !Number.isNaN(patch.volume)) {
      sfxPrefs.volume = Math.max(0, Math.min(1, patch.volume));
    }
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(SFX_STORAGE_KEY, JSON.stringify(sfxPrefs));
      }
    } catch {}
    return { ...sfxPrefs };
  }

  loadSfxPrefs();

  function hasUserActivation() {
    if (userHasInteracted) return true;
    if (typeof navigator !== 'undefined' && navigator.userActivation) {
      return Boolean(navigator.userActivation.hasBeenActive);
    }
    return false;
  }

  function getSfxCtx() {
    if (!sfxPrefs.enabled || sfxPrefs.volume <= 0.001 || !hasUserActivation()) return null;
    const AudioCtx = root.AudioContext || root.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sfxAudioCtx) {
      try {
        sfxAudioCtx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (sfxAudioCtx.state === 'suspended') {
      sfxAudioCtx.resume().catch(() => {});
    }
    return sfxAudioCtx;
  }

  function getWhiteNoiseBuffer(ctx) {
    if (noiseBufferCache && noiseBufferCache.sampleRate === ctx.sampleRate) {
      return noiseBufferCache;
    }
    const frameCount = Math.max(1, Math.floor(ctx.sampleRate * 0.035));
    const buf = ctx.createBuffer(1, frameCount, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (frameCount * 0.42));
    }
    noiseBufferCache = buf;
    return buf;
  }

  function playWoodTick() {
    try {
      const ctx = getSfxCtx();
      if (!ctx) return false;
      const now = ctx.currentTime;
      const vol = sfxPrefs.volume;

      // 25ms filtered white-noise mechanical wood click (bandpass 2800Hz, Q=4)
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = getWhiteNoiseBuffer(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2800, now);
      bp.Q.setValueAtTime(4.0, now);
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.001, now);
      noiseGain.gain.linearRampToValueAtTime(0.32 * vol, now + 0.003);
      noiseGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.025);
      noiseSrc.connect(bp);
      bp.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noiseSrc.start(now);
      noiseSrc.stop(now + 0.028);

      // Warm tactile wood knock sine body
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(128, now + 0.026);
      oscGain.gain.setValueAtTime(0.001, now);
      oscGain.gain.linearRampToValueAtTime(0.22 * vol, now + 0.003);
      oscGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.028);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.03);
      return true;
    } catch {
      return false;
    }
  }

  function playPopBubble() {
    try {
      const ctx = getSfxCtx();
      if (!ctx) return false;
      const now = ctx.currentTime;
      const vol = sfxPrefs.volume;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.065);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24 * vol, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.072);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.076);
      return true;
    } catch {
      return false;
    }
  }

  function playXpSparkle() {
    try {
      const ctx = getSfxCtx();
      if (!ctx) return false;
      const now = ctx.currentTime;
      const vol = sfxPrefs.volume;
      const chord = [783.99, 1046.5, 1318.51]; // G5 -> C6 -> E6 crisp triad
      chord.forEach((freq, idx) => {
        const start = now + idx * 0.055;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 2 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0008, start);
        gain.gain.linearRampToValueAtTime(0.22 * vol, start + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.3);
      });
      return true;
    } catch {
      return false;
    }
  }

  root.TeleCore.StudioSfx = {
    getPrefs: () => ({ ...sfxPrefs }),
    setPrefs: saveSfxPrefs,
    playWoodTick,
    playPopBubble,
    playXpSparkle
  };

  // =========================================================================
  // 2. POINTER ORIGIN TRACKING & SVG TACTILE STORYBOOK HELPERS
  // =========================================================================
  let lastPointerOrigin = { x: 0, y: 0, ts: 0 };

  function getLastPointerOrigin() {
    return { ...lastPointerOrigin };
  }

  function svgNode(tag, attrs = {}, children = []) {
    const n = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) n.setAttribute(k, String(v));
    }
    for (const c of children) {
      if (c) n.appendChild(c);
    }
    return n;
  }

  function createScallopBadgeNode(labelText = '', tone = '') {
    if (typeof document === 'undefined') return null;
    const span = document.createElement('span');
    span.className = `tele-scallop-badge ${tone || ''}`.trim();
    const sealSvg = svgNode('svg', {
      viewBox: '0 0 16 16',
      width: '12',
      height: '12',
      fill: 'currentColor',
      'aria-hidden': 'true'
    }, [
      svgNode('path', {
        d: 'M8 1.1L9.8 3.1L12.5 2.7L12.8 5.4L15 7L13.7 9.4L14.5 12L11.9 12.7L10.8 15.1L8.3 14.1L5.8 15.1L4.7 12.7L2.1 12L2.9 9.4L1.6 7L3.8 5.4L4.1 2.7L6.8 3.1Z'
      })
    ]);
    const txt = document.createElement('span');
    txt.textContent = String(labelText || '');
    span.append(sealSvg, txt);
    return span;
  }

  function createHeroBezierWaveSvg() {
    if (typeof document === 'undefined') return null;
    return svgNode('svg', {
      class: 'tele-hero-bezier-wave',
      viewBox: '0 0 1200 18',
      preserveAspectRatio: 'none',
      fill: 'none',
      'aria-hidden': 'true'
    }, [
      svgNode('path', {
        d: 'M0 9 C 150 2, 300 16, 450 9 C 600 2, 750 16, 900 9 C 1050 2, 1140 14, 1200 9',
        stroke: 'currentColor',
        'stroke-width': '1.8',
        'stroke-linecap': 'round'
      }),
      svgNode('path', {
        d: 'M0 14 C 150 8, 300 18, 450 13 C 600 7, 750 18, 900 13 C 1050 8, 1140 17, 1200 13',
        stroke: 'currentColor',
        'stroke-width': '1.1',
        'stroke-dasharray': '5 5',
        'stroke-opacity': '0.55',
        'stroke-linecap': 'round'
      })
    ]);
  }

  // =========================================================================
  // 3. KINETIC STAGGERED TYPOGRAPHY, SLIDING PILL & GRACEFUL MODAL EXIT
  // =========================================================================
  function applyKineticHeadline(headingEl, { highlightLastWords = 2 } = {}) {
    if (!headingEl || typeof document === 'undefined') return;
    const rawText = String(headingEl.dataset.kineticRaw || headingEl.textContent || '').trim();
    if (!rawText) return;
    headingEl.dataset.kineticRaw = rawText;
    if (isReducedMotion()) {
      headingEl.textContent = rawText;
      return;
    }
    const words = rawText.split(/\s+/).filter(Boolean);
    if (!words.length) return;
    const hlStart = Math.max(0, words.length - Math.max(1, highlightLastWords));
    const frag = document.createDocumentFragment();
    let tokenIdx = 0;

    const createWordTokens = (wordStr) => {
      // Split short words into grapheme-safe segments or keep Vietnamese syllables intact for crisp readability
      const wrap = document.createElement('span');
      wrap.className = 'tele-kinetic-token';
      wrap.style.setProperty('--ch-i', String(Math.min(tokenIdx, 14)));
      wrap.textContent = wordStr;
      tokenIdx += 1;
      return wrap;
    };

    for (let i = 0; i < hlStart; i++) {
      frag.appendChild(createWordTokens(words[i]));
      frag.appendChild(document.createTextNode(' '));
    }

    const hlSpan = document.createElement('span');
    hlSpan.className = 'tele-kinetic-highlight';
    for (let i = hlStart; i < words.length; i++) {
      hlSpan.appendChild(createWordTokens(words[i]));
      if (i < words.length - 1) hlSpan.appendChild(document.createTextNode(' '));
    }
    frag.appendChild(hlSpan);
    headingEl.replaceChildren(frag);
  }

  function syncSlidingPill(containerEl, btnSelector) {
    if (!containerEl || typeof document === 'undefined') return;
    if (containerEl.classList.contains('hidden')) return;
    let pill = containerEl.querySelector(':scope > .tele-sliding-pill-indicator');
    const activeBtn = containerEl.querySelector(`${btnSelector}.active`);
    if (!activeBtn) {
      containerEl.classList.remove('has-sliding-pill');
      if (pill) pill.classList.remove('is-ready');
      return;
    }
    if (!pill) {
      pill = document.createElement('span');
      pill.className = 'tele-sliding-pill-indicator';
      pill.setAttribute('aria-hidden', 'true');
      containerEl.prepend(pill);
    }
    requestAnimationFrame(() => {
      if (!activeBtn.isConnected || containerEl.classList.contains('hidden')) return;
      const w = activeBtn.offsetWidth;
      const h = activeBtn.offsetHeight;
      if (w <= 0 || h <= 0) {
        containerEl.classList.remove('has-sliding-pill');
        pill.classList.remove('is-ready');
        return;
      }
      const x = activeBtn.offsetLeft;
      const y = activeBtn.offsetTop;
      const br = window.getComputedStyle(activeBtn).borderRadius;
      if (br) pill.style.borderRadius = br;
      pill.style.setProperty('--pill-x', `${x}px`);
      pill.style.setProperty('--pill-y', `${y}px`);
      pill.style.setProperty('--pill-w', `${w}px`);
      pill.style.setProperty('--pill-h', `${h}px`);
      pill.classList.add('is-ready');
      containerEl.classList.add('has-sliding-pill');
    });
  }

  function syncAllSlidingPills() {
    if (typeof document === 'undefined') return;
    syncSlidingPill(document.getElementById('pillarSubtabBar'), '.tele-subtab-btn');
    syncSlidingPill(document.getElementById('sidebarCefrPills'), '.sb-cefr-btn');
  }

  function bindSlidingPillObservers() {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    const configs = [
      ['pillarSubtabBar', '.tele-subtab-btn'],
      ['sidebarCefrPills', '.sb-cefr-btn']
    ];
    configs.forEach(([id, sel]) => {
      const bar = document.getElementById(id);
      if (!bar || bar.__telePillObserved) return;
      bar.__telePillObserved = true;
      let syncing = false;
      const triggerSync = () => {
        if (syncing) return;
        syncing = true;
        requestAnimationFrame(() => {
          syncing = false;
          syncSlidingPill(bar, sel);
        });
      };
      new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.target?.classList?.contains('tele-sliding-pill-indicator')) continue;
          triggerSync();
          break;
        }
      }).observe(bar, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
      });
      if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(triggerSync).observe(bar);
      }
      triggerSync();
    });
  }

  const closingTimers = new WeakMap();

  function cancelGracefulHide(el) {
    if (!el) return;
    const prev = closingTimers.get(el);
    if (prev) {
      clearTimeout(prev.timer);
      if (prev.handler) el.removeEventListener('animationend', prev.handler);
      closingTimers.delete(el);
    }
    el.classList.remove('is-closing');
  }

  function gracefulHide(el, onAfterHide = null) {
    if (!el) return;
    if (el.classList.contains('hidden')) {
      el.classList.remove('is-closing');
      if (typeof onAfterHide === 'function') onAfterHide();
      return;
    }
    if (isReducedMotion()) {
      cancelGracefulHide(el);
      el.classList.add('hidden');
      if (typeof onAfterHide === 'function') onAfterHide();
      return;
    }
    if (el.classList.contains('is-closing')) return;
    cancelGracefulHide(el);
    el.classList.add('is-closing');

    let finished = false;
    const finalize = () => {
      if (finished) return;
      finished = true;
      cancelGracefulHide(el);
      el.classList.add('hidden');
      if (typeof onAfterHide === 'function') onAfterHide();
    };
    const onEnd = (ev) => {
      if (ev.target !== el && !el.classList.contains('modal-backdrop')) return;
      finalize();
    };
    el.addEventListener('animationend', onEnd);
    const timer = setTimeout(finalize, 220);
    closingTimers.set(el, { timer, handler: onEnd });
  }

  function gracefulShow(el) {
    if (!el) return;
    cancelGracefulHide(el);
    el.classList.remove('hidden');
  }

  function animateElementReveal(sectionEl) {
    if (!sectionEl || isReducedMotion()) return;
    sectionEl.classList.remove('tele-motion-reveal');
    void sectionEl.offsetWidth;
    sectionEl.classList.add('tele-motion-reveal');

    const children = sectionEl.querySelectorAll?.(
      '.pastel-feature-card, .kpi-card, .vocab-card, .tele-panel-card, .tele-desk-widget, .sp-card, .bento-stat-card'
    );
    if (children && children.length) {
      const limit = Math.min(children.length, 14);
      for (let i = 0; i < limit; i++) {
        const card = children[i];
        card.style.setProperty('--tele-stagger-i', String(i));
        card.classList.remove('tele-stagger-item');
        void card.offsetWidth;
        card.classList.add('tele-stagger-item');
      }
    }

    const bannerHd = sectionEl.querySelector?.('#sessionBannerHeadline');
    if (bannerHd) {
      delete bannerHd.dataset.kineticRaw;
      applyKineticHeadline(bannerHd, { highlightLastWords: 2 });
    }
  }

  function animateActiveSection() {
    if (typeof document === 'undefined') return;
    requestAnimationFrame(() => {
      syncAllSlidingPills();
      if (isReducedMotion()) return;
      const visibleSections = document.querySelectorAll('.hub-section:not(.hidden)');
      visibleSections.forEach((sec) => animateElementReveal(sec));
      const homeRow = document.getElementById('homeQuickFeaturesRow');
      if (homeRow && !homeRow.classList.contains('hidden')) {
        const cards = homeRow.querySelectorAll('.pastel-feature-card');
        cards.forEach((c, idx) => {
          c.style.setProperty('--tele-stagger-i', String(idx));
          c.classList.remove('tele-stagger-item');
          void c.offsetWidth;
          c.classList.add('tele-stagger-item');
        });
      }
    });
  }

  // =========================================================================
  // 4. LIVING AMBIENT BACKDROP 2.0 (PARALLAX + ATMOSPHERIC + AUDIO + FREEZE)
  // =========================================================================
  let lastAtmoKey = '';
  let heroInViewport = true;
  let activeAudioCount = 0;
  let speechPollTimer = 0;

  function resolveAtmosphericProfile(worldId, category, isDark) {
    if (worldId === 'studychill-storybook') {
      return isDark ? 'storybook-night' : 'storybook-day';
    }
    if (category === 'nature') return isDark ? 'cyber-night' : 'storybook-day';
    if (category === 'cyber' || (worldId === 'studio-indigo' && isDark)) return 'cyber-night';
    if (category === 'paper' || worldId === 'aio-stationery') return 'warm-sunbeams';
    return isDark ? 'cyber-night' : 'storybook-day';
  }

  function buildCloudSvg(w = 88) {
    return svgNode('svg', { viewBox: '0 0 96 44', width: String(w), height: String(Math.round(w * 0.46)), fill: 'currentColor' }, [
      svgNode('path', {
        d: 'M24 37h49c9.4 0 17-6.8 17-15.4 0-7.9-6.5-14.5-14.9-15.3C72.2 2.4 66.8 0 60.6 0c-7.8 0-14.5 4.3-17.2 10.6-2.2-1.1-4.7-1.7-7.4-1.7-8.7 0-15.8 6.4-16.4 14.5C12.5 24.4 7 29.8 7 36.2 7 36.7 14.6 37 24 37z'
      })
    ]);
  }

  function buildBirdSvg(w = 24) {
    return svgNode('svg', { viewBox: '0 0 32 16', width: String(w), height: String(Math.round(w * 0.5)), fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' }, [
      svgNode('path', { d: 'M2 11 C 7 4, 13 5, 16 11 C 19 5, 25 4, 30 11' })
    ]);
  }

  function buildStar4Svg(w = 16) {
    return svgNode('svg', { viewBox: '0 0 24 24', width: String(w), height: String(w), fill: 'currentColor' }, [
      svgNode('path', { d: 'M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z' })
    ]);
  }

  function buildLeafSvg(w = 15) {
    return svgNode('svg', { viewBox: '0 0 24 24', width: String(w), height: String(w), fill: 'currentColor' }, [
      svgNode('path', { d: 'M19.5 4.5 C 12 4.5, 5.5 9.2, 4.5 17.5 C 11.8 18.2, 18.5 13.4, 19.5 4.5 Z' })
    ]);
  }

  function syncAtmosphericBackdrop(force = false) {
    if (typeof document === 'undefined') return;
    const outer = document.getElementById('outerAmbientBackdrop');
    const appLayout = document.getElementById('appLayout');
    if (!outer || !appLayout) return; // Skip inside compact popup / sidepanel
    if (isReducedMotion()) return;

    const docEl = document.documentElement;
    const worldId = docEl.getAttribute('data-world') || 'studio-indigo';
    const category = docEl.getAttribute('data-world-cat') || 'studio';
    const isDark = docEl.getAttribute('data-theme') === 'dark';
    const profile = resolveAtmosphericProfile(worldId, category, isDark);

    if (!force && profile === lastAtmoKey && document.getElementById('teleAmbientStageV2')) return;
    lastAtmoKey = profile;

    let stage = document.getElementById('teleAmbientStageV2');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'teleAmbientStageV2';
      stage.className = 'tele-ambient-stage-v2';
      stage.setAttribute('aria-hidden', 'true');
      outer.appendChild(stage);
    }

    const farLayer = document.createElement('div');
    farLayer.className = 'tele-ambient-layer-far';
    const midLayer = document.createElement('div');
    midLayer.className = 'tele-ambient-layer-mid';

    const spawnItem = (layer, cls, styleObj, childNode = null) => {
      const d = document.createElement('div');
      d.className = `tele-atmo-item ${cls}`;
      Object.assign(d.style, styleObj);
      if (childNode) d.appendChild(childNode);
      layer.appendChild(d);
    };

    if (profile === 'storybook-day') {
      // 3 clouds + 2 birds + 5 4-point stars + 4 leaves = 14 elements with negative delays
      [
        { left: '14%', top: '7%', dur: '9.5s', delay: '-2.1s', w: 94 },
        { left: '62%', top: '11%', dur: '10.2s', delay: '-5.8s', w: 78 },
        { left: '82%', top: '24%', dur: '8.4s', delay: '-3.6s', w: 68 }
      ].forEach((c) => {
        spawnItem(farLayer, 'tele-atmo-cloud', { left: c.left, top: c.top, '--atmo-dur': c.dur, animationDelay: c.delay }, buildCloudSvg(c.w));
      });
      [
        { left: '34%', top: '9%', dur: '8.8s', delay: '-1.5s', w: 22 },
        { left: '74%', top: '16%', dur: '9.6s', delay: '-4.9s', w: 18 }
      ].forEach((b) => {
        spawnItem(farLayer, 'tele-atmo-bird', { left: b.left, top: b.top, '--atmo-dur': b.dur, animationDelay: b.delay }, buildBirdSvg(b.w));
      });
      [
        { left: '22%', top: '18%', dur: '4.6s', delay: '-0.9s', w: 14 },
        { left: '48%', top: '8%', dur: '5.4s', delay: '-2.7s', w: 16 },
        { left: '79%', top: '9%', dur: '4.2s', delay: '-1.8s', w: 13 },
        { left: '91%', top: '34%', dur: '5.8s', delay: '-3.4s', w: 15 },
        { left: '18%', top: '42%', dur: '5.1s', delay: '-4.1s', w: 12 }
      ].forEach((s) => {
        spawnItem(midLayer, 'tele-atmo-star', { left: s.left, top: s.top, '--atmo-dur': s.dur, animationDelay: s.delay }, buildStar4Svg(s.w));
      });
      [
        { left: '28%', top: '14%', dur: '7.4s', delay: '-1.2s', w: 14 },
        { left: '56%', top: '22%', dur: '8.2s', delay: '-3.8s', w: 13 },
        { left: '86%', top: '18%', dur: '7.8s', delay: '-5.4s', w: 15 },
        { left: '41%', top: '36%', dur: '8.6s', delay: '-2.5s', w: 12 }
      ].forEach((l) => {
        spawnItem(midLayer, 'tele-atmo-leaf', { left: l.left, top: l.top, '--atmo-dur': l.dur, animationDelay: l.delay }, buildLeafSvg(l.w));
      });
    } else if (profile === 'storybook-night' || profile === 'cyber-night') {
      // 2 slow concentric orbital rings + 6 firefly glow orbs + 6 twinkling stardust = 14 elements
      spawnItem(farLayer, 'tele-atmo-orbit', {
        left: '64%', top: '-12%', width: '420px', height: '420px', '--atmo-dur': '68s', animationDelay: '-14s'
      });
      spawnItem(farLayer, 'tele-atmo-orbit', {
        left: '14%', top: '28%', width: '320px', height: '320px', '--atmo-dur': '82s', animationDelay: '-31s'
      });
      [
        { left: '18%', top: '14%', size: '96px', dur: '6.5s', delay: '-1.1s' },
        { left: '52%', top: '10%', size: '120px', dur: '7.2s', delay: '-3.4s' },
        { left: '81%', top: '19%', size: '88px', dur: '6.5s', delay: '-4.8s' },
        { left: '32%', top: '44%', size: '76px', dur: '6.8s', delay: '-2.2s' },
        { left: '72%', top: '48%', size: '104px', dur: '7.4s', delay: '-5.6s' },
        { left: '89%', top: '62%', size: '82px', dur: '6.5s', delay: '-0.7s' }
      ].forEach((o) => {
        spawnItem(farLayer, 'tele-atmo-orb', {
          left: o.left, top: o.top, width: o.size, height: o.size, '--atmo-dur': o.dur, animationDelay: o.delay
        });
      });
      [
        { left: '24%', top: '12%', dur: '5.2s', delay: '-0.8s', w: 14 },
        { left: '44%', top: '18%', dur: '6.5s', delay: '-2.9s', w: 12 },
        { left: '67%', top: '9%', dur: '4.9s', delay: '-1.6s', w: 16 },
        { left: '86%', top: '14%', dur: '6.1s', delay: '-4.2s', w: 13 },
        { left: '37%', top: '32%', dur: '5.8s', delay: '-3.5s', w: 11 },
        { left: '76%', top: '36%', dur: '6.5s', delay: '-5.1s', w: 14 }
      ].forEach((s) => {
        spawnItem(midLayer, 'tele-atmo-star', { left: s.left, top: s.top, '--atmo-dur': s.dur, animationDelay: s.delay }, buildStar4Svg(s.w));
      });
    } else {
      // warm-sunbeams: 3 diagonal sunbeams from top-left + 10 warm dust motes = 13 elements
      [
        { left: '6%', dur: '7.8s', delay: '-1.2s' },
        { left: '24%', dur: '9.2s', delay: '-4.4s' },
        { left: '44%', dur: '8.5s', delay: '-2.8s' }
      ].forEach((b) => {
        spawnItem(farLayer, 'tele-atmo-sunbeam', { left: b.left, '--atmo-dur': b.dur, animationDelay: b.delay });
      });
      [
        ['16%', '15%', '6.2s', '-1.1s'],
        ['29%', '24%', '7.1s', '-3.2s'],
        ['42%', '12%', '5.8s', '-2.4s'],
        ['55%', '28%', '6.9s', '-4.7s'],
        ['68%', '16%', '6.4s', '-0.8s'],
        ['81%', '22%', '7.5s', '-5.3s'],
        ['23%', '42%', '6.7s', '-3.9s'],
        ['49%', '38%', '5.9s', '-1.8s'],
        ['74%', '44%', '7.2s', '-2.7s'],
        ['88%', '35%', '6.5s', '-4.1s']
      ].forEach(([l, t, dur, delay], idx) => {
        const size = `${14 + (idx % 3) * 6}px`;
        spawnItem(midLayer, 'tele-atmo-orb', {
          left: l, top: t, width: size, height: size, '--atmo-dur': dur, animationDelay: delay
        });
      });
    }

    stage.replaceChildren(farLayer, midLayer);
  }

  function syncAmbientFreezeState() {
    if (typeof document === 'undefined') return;
    const paused = Boolean(document.hidden || !heroInViewport);
    document.documentElement.classList.toggle('is-ambient-paused', paused);
  }

  function initHeroIntersectionFreeze() {
    if (typeof document === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const heroRow = document.getElementById('topHeroBentoRow');
    if (!heroRow) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const ent of entries) {
          if (ent.target === heroRow) {
            // If heroRow is display:none on another tab, keep ambient active or lightly paused?
            // Master prompt: "ngay khi cuộn khuất Hero hoặc chuyển sang tab Chrome khác, lập tức gắn .is-ambient-paused"
            heroInViewport = ent.isIntersecting && ent.intersectionRatio >= 0.02;
            syncAmbientFreezeState();
          }
        }
      },
      { threshold: [0, 0.02, 0.1] }
    );
    io.observe(heroRow);
    document.addEventListener('visibilitychange', syncAmbientFreezeState);
  }

  // Audio-Reactive Equalizer Aura & tele:audio-state broadcaster
  function createMiniEqNode() {
    const eq = document.createElement('span');
    eq.className = 'tele-mini-eq';
    eq.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 3; i++) {
      eq.appendChild(document.createElement('i'));
    }
    return eq;
  }

  function emitAudioState(playing, source = 'tts') {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const isNowPlaying = Boolean(playing);
    document.documentElement.classList.toggle('is-tele-audio-playing', isNowPlaying);
    try {
      window.dispatchEvent(new CustomEvent('tele:audio-state', {
        detail: { playing: isNowPlaying, source }
      }));
    } catch {}
  }

  function initAudioReactiveBridge() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    // Mount 3-bar mini Equalizer inside #topVoiceStudioQuickBtn on Topbar
    const voiceBtn = document.getElementById('topVoiceStudioQuickBtn');
    if (voiceBtn && !voiceBtn.querySelector('.tele-mini-eq')) {
      voiceBtn.appendChild(createMiniEqNode());
    }

    // Non-intrusive HTMLMediaElement.prototype.play hook (catches detached new Audio() in VoiceStudio, TTS Multilang, Dictation, YouTube)
    if (typeof HTMLMediaElement !== 'undefined' && !HTMLMediaElement.prototype.__teleAudioHooked) {
      HTMLMediaElement.prototype.__teleAudioHooked = true;
      const origPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function (...args) {
        if (!this.__teleBoundEvents) {
          this.__teleBoundEvents = true;
          const onStart = () => {
            if (!this.__teleCounted) {
              this.__teleCounted = true;
              activeAudioCount += 1;
              emitAudioState(true, this.tagName?.toLowerCase() || 'audio');
            }
          };
          const onStop = () => {
            if (this.__teleCounted) {
              this.__teleCounted = false;
              activeAudioCount = Math.max(0, activeAudioCount - 1);
              const speechBusy = Boolean(window.speechSynthesis?.speaking);
              if (activeAudioCount === 0 && !speechBusy) {
                emitAudioState(false, 'audio');
              }
            }
          };
          this.addEventListener('playing', onStart);
          this.addEventListener('pause', onStop);
          this.addEventListener('ended', onStop);
          this.addEventListener('emptied', onStop);
          this.addEventListener('error', onStop);
        }
        return origPlay.apply(this, args);
      };
    }

    // Hook window.speechSynthesis.speak / cancel safely
    if (window.speechSynthesis && !window.speechSynthesis.__teleSpeechHooked) {
      try {
        window.speechSynthesis.__teleSpeechHooked = true;
        const origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
        const origCancel = window.speechSynthesis.cancel.bind(window.speechSynthesis);
        window.speechSynthesis.speak = (utter) => {
          if (utter && typeof utter.addEventListener === 'function') {
            utter.addEventListener('start', () => emitAudioState(true, 'speechSynthesis'));
            const handleUtterStop = () => {
              setTimeout(() => {
                if (!window.speechSynthesis.speaking && activeAudioCount === 0) {
                  emitAudioState(false, 'speechSynthesis');
                }
              }, 60);
            };
            utter.addEventListener('end', handleUtterStop);
            utter.addEventListener('error', handleUtterStop);
          }
          clearInterval(speechPollTimer);
          speechPollTimer = window.setInterval(() => {
            if (!window.speechSynthesis.speaking) {
              clearInterval(speechPollTimer);
              speechPollTimer = 0;
              if (activeAudioCount === 0) emitAudioState(false, 'speechSynthesis');
            }
          }, 380);
          return origSpeak(utter);
        };
        window.speechSynthesis.cancel = () => {
          const r = origCancel();
          if (activeAudioCount === 0) emitAudioState(false, 'speechSynthesis');
          return r;
        };
      } catch {}
    }
  }

  // =========================================================================
  // 5. UNIFIED 60FPS POINTER PARALLAX (--mx, --my), SPOTLIGHT, TILT & SFX
  // =========================================================================
  function initPointerSpotlightAndParallax() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    let rafPending = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let activeTiltCard = null;
    const appLayout = document.getElementById('appLayout');

    const resetTilt = (card) => {
      if (!card) return;
      card.style.setProperty('--tele-tilt-x', '0deg');
      card.style.setProperty('--tele-tilt-y', '0deg');
    };

    window.addEventListener(
      'pointermove',
      (ev) => {
        if (isReducedMotion() || document.hidden) return;
        lastClientX = ev.clientX;
        lastClientY = ev.clientY;
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          const winW = Math.max(1, window.innerWidth || 1280);
          const winH = Math.max(1, window.innerHeight || 800);

          // 3-Layer Mouse Parallax (--mx, --my normalized [-1, 1]) when ambient is active
          if (appLayout && !document.documentElement.classList.contains('is-ambient-paused')) {
            const mx = ((lastClientX / winW) * 2 - 1).toFixed(3);
            const my = ((lastClientY / winH) * 2 - 1).toFixed(3);
            appLayout.style.setProperty('--mx', mx);
            appLayout.style.setProperty('--my', my);
          }

          const target = document.elementFromPoint?.(lastClientX, lastClientY);
          const spotCard = target?.closest?.('.pastel-feature-card, .kpi-card, .vocab-card');
          if (spotCard) {
            const rect = spotCard.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
              const rx = Math.round(lastClientX - rect.left);
              const ry = Math.round(lastClientY - rect.top);
              spotCard.style.setProperty('--tele-spot-x', `${rx}px`);
              spotCard.style.setProperty('--tele-spot-y', `${ry}px`);
              if (spotCard.classList.contains('pastel-feature-card')) {
                if (activeTiltCard && activeTiltCard !== spotCard) resetTilt(activeTiltCard);
                activeTiltCard = spotCard;
                const nx = (lastClientX - rect.left) / rect.width - 0.5;
                const ny = (lastClientY - rect.top) / rect.height - 0.5;
                spotCard.style.setProperty('--tele-tilt-x', `${(-ny * 4.2).toFixed(2)}deg`);
                spotCard.style.setProperty('--tele-tilt-y', `${(nx * 4.2).toFixed(2)}deg`);
                return;
              }
            }
          }
          if (activeTiltCard) {
            resetTilt(activeTiltCard);
            activeTiltCard = null;
          }
        });
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerdown',
      (ev) => {
        userHasInteracted = true;
        lastPointerOrigin = { x: ev.clientX, y: ev.clientY, ts: Date.now() };

        // Subtle Wood Tick on tab switches & switches
        const tabOrToggle = ev.target?.closest?.(
          '.sb-nav-item, .tele-subtab-btn, .sb-cefr-btn, .sp-tab, .dock-btn, .power-switch, .smart-preset-chip'
        );
        if (tabOrToggle && !tabOrToggle.disabled) {
          playWoodTick();
        }

        if (isReducedMotion()) return;
        const btn = ev.target?.closest?.('.emerald-action-btn, .hero-launch-btn, .emerald-btn, .sp-btn.primary');
        if (!btn || btn.disabled) return;
        const rect = btn.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const ripple = document.createElement('span');
        ripple.className = 'tele-click-ripple';
        ripple.style.left = `${Math.round(ev.clientX - rect.left)}px`;
        ripple.style.top = `${Math.round(ev.clientY - rect.top)}px`;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 500);
      },
      { passive: true }
    );

    document.addEventListener(
      'keydown',
      () => {
        userHasInteracted = true;
      },
      { passive: true, once: true }
    );

    window.addEventListener('tele:world-theme-changed', () => {
      syncAtmosphericBackdrop(true);
      syncAllSlidingPills();
    });

    window.addEventListener(
      'resize',
      () => {
        syncAllSlidingPills();
      },
      { passive: true }
    );
  }

  function bootStudioMotion() {
    initPointerSpotlightAndParallax();
    bindSlidingPillObservers();
    syncAtmosphericBackdrop(true);
    initHeroIntersectionFreeze();
    initAudioReactiveBridge();
    animateActiveSection();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootStudioMotion);
    } else {
      bootStudioMotion();
    }
  }

  root.TeleCore.StudioMotion = {
    isReducedMotion,
    getLastPointerOrigin,
    createScallopBadgeNode,
    createHeroBezierWaveSvg,
    createMiniEqNode,
    applyKineticHeadline,
    syncSlidingPill,
    syncAllSlidingPills,
    gracefulHide,
    gracefulShow,
    cancelGracefulHide,
    syncAtmosphericBackdrop,
    emitAudioState,
    animateElementReveal,
    animateActiveSection
  };
})();
