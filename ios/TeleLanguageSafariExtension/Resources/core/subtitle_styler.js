/*! Tele Language v5.7.1 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__SUBTITLE_STYLER_LOADED__) return;
  root.TeleCore.__SUBTITLE_STYLER_LOADED__ = true;

  const CINEMA_PRESETS = [
    {
      id: 'retro-cinema',
      label: '🎬 Retro Cinema Yellow',
      shortLabel: '🎬 Cinema Vàng',
      config: {
        enColor: '#FFD84D',
        enOpacity: 100,
        viColor: '#FFF4C2',
        viOpacity: 95,
        highlightColor: '#FF9F43',
        highlightBgOpacity: 28,
        dictationBlankColor: '#FFD84D',
        boxBgColor: '#0A0A0A',
        boxBgOpacity: 22,
        edgeMode: 'stroke',
        fontFamily: 'humanist'
      }
    },
    {
      id: 'netflix-crisp',
      label: '📺 Netflix Crisp',
      shortLabel: '📺 Netflix',
      config: {
        enColor: '#FFFFFF',
        enOpacity: 100,
        viColor: '#E2E8F0',
        viOpacity: 94,
        highlightColor: '#38BDF8',
        highlightBgOpacity: 28,
        dictationBlankColor: '#F43F5E',
        boxBgColor: '#000000',
        boxBgOpacity: 0,
        edgeMode: 'stroke',
        fontFamily: 'humanist'
      }
    },
    {
      id: 'late-night-mint',
      label: '🌿 Studio Indigo Mint',
      shortLabel: '🌿 Mint Dịu',
      config: {
        enColor: '#F1F5FF',
        enOpacity: 100,
        viColor: '#A5B4FC',
        viOpacity: 95,
        highlightColor: '#6374FF',
        highlightBgOpacity: 26,
        dictationBlankColor: '#FBBF24',
        boxBgColor: '#0D1021',
        boxBgOpacity: 84,
        edgeMode: 'shadow',
        fontFamily: 'humanist'
      }
    },
    {
      id: 'warm-paper',
      label: '📖 Warm Paper Sans',
      shortLabel: '📖 Giấy Ấm',
      config: {
        enColor: '#FFF9ED',
        enOpacity: 100,
        viColor: '#FDE68A',
        viOpacity: 95,
        highlightColor: '#FB923C',
        highlightBgOpacity: 28,
        dictationBlankColor: '#F59E0B',
        boxBgColor: '#1E1813',
        boxBgOpacity: 88,
        edgeMode: 'shadow',
        fontFamily: 'humanist'
      }
    },
    {
      id: 'match-theme',
      label: '✨ Đồng bộ Chủ đề',
      shortLabel: '✨ Theo Theme',
      config: {
        enColor: '#F1F5FF',
        enOpacity: 100,
        viColor: '#93C5FD',
        viOpacity: 96,
        highlightColor: '#6374FF',
        highlightBgOpacity: 28,
        dictationBlankColor: '#FBBF24',
        boxBgColor: '#121629',
        boxBgOpacity: 84,
        edgeMode: 'shadow',
        fontFamily: 'humanist'
      }
    }
  ];


  const QUICK_COLOR_SWATCHES = Object.freeze([
    { hex: '#FFFFFF', label: 'Trắng Rạp' },
    { hex: '#FFD84D', label: 'Vàng Cinema' },
    { hex: '#99F6E4', label: 'Ngọc Mint' },
    { hex: '#A5B4FC', label: 'Lam Indigo' },
    { hex: '#38BDF8', label: 'Xanh Sky' },
    { hex: '#FB923C', label: 'Cam Hổ Phách' },
    { hex: '#F472B6', label: 'Hồng Đào' },
    { hex: '#4ADE80', label: 'Lục Lá' }
  ]);

  const AUTO_PAUSE_COOLDOWN_OPTIONS = Object.freeze([
    { sec: 25, label: '25 giây / lần' },
    { sec: 45, label: '45 giây / lần (Khuyên dùng)' },
    { sec: 90, label: '90 giây / lần' }
  ]);

  const FONT_STACKS = {
    humanist: '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    serif: '"Public Sans", "Plus Jakarta Sans", -apple-system, "Segoe UI", sans-serif',
    rounded: '"Plus Jakarta Sans", "Public Sans", -apple-system, "Segoe UI", sans-serif',
    mono: 'ui-monospace, "JetBrains Mono", "SFMono-Regular", Consolas, monospace'
  };

  const EDGE_MODES = [
    { id: 'shadow', label: 'Đổ bóng rạp (Drop Shadow)' },
    { id: 'stroke', label: 'Viền nét 2px (Hard Stroke)' },
    { id: 'glow', label: 'Hào quang dịu (Soft Glow)' },
    { id: 'flat', label: 'Phẳng tối giản (Flat)' }
  ];

  const WORLD_THEME_SUBTITLE_PALETTES = {
    'studio-indigo': { enColor: '#F1F5FF', viColor: '#A5B4FC', highlightColor: '#6374FF', boxBgColor: '#0D1021' },
    'aio-stationery': { enColor: '#FFFDF8', viColor: '#FDE68A', highlightColor: '#E27A53', boxBgColor: '#1F1A14' },
    'pastel-bento': { enColor: '#FFFFFF', viColor: '#C7D2FE', highlightColor: '#818CF8', boxBgColor: '#191F36' },
    'sakura-cloud': { enColor: '#FFF5F9', viColor: '#FBCFE8', highlightColor: '#F472B6', boxBgColor: '#23131D' },
    'matcha-milk': { enColor: '#F4FBF6', viColor: '#BBF7D0', highlightColor: '#4ADE80', boxBgColor: '#122017' },
    'amoled-cyber': { enColor: '#F8FAFC', viColor: '#67E8F9', highlightColor: '#22D3EE', boxBgColor: '#040711' },
    'midnight-obsidian': { enColor: '#F9FAFB', viColor: '#A7F3D0', highlightColor: '#34D399', boxBgColor: '#080B10' },
    'deep-ocean': { enColor: '#F4F1E8', viColor: '#A8F0E8', highlightColor: '#2DD4BF', boxBgColor: '#072C33' },
    'organic-sage': { enColor: '#F7F4E9', viColor: '#C5E1A5', highlightColor: '#34D399', boxBgColor: '#17261B' },
    'sherwood-forest': { enColor: '#F7F4E9', viColor: '#C5E1A5', highlightColor: '#FFB74D', boxBgColor: '#1E2D1E' },
    'lofi-rainy-cafe': { enColor: '#FAF5EC', viColor: '#FDE68A', highlightColor: '#F59E0B', boxBgColor: '#171E1B' },
    'cozy-bookstore': { enColor: '#FAF8F4', viColor: '#FCD34D', highlightColor: '#E86F5C', boxBgColor: '#241B16' },
    'sepia-editorial': { enColor: '#FAF6EE', viColor: '#FED7AA', highlightColor: '#FB923C', boxBgColor: '#1E1915' },
    'nordic-slate': { enColor: '#F8FAFC', viColor: '#BAE6FD', highlightColor: '#60A5FA', boxBgColor: '#141C29' },
    'aurora-glass': { enColor: '#F8FAFC', viColor: '#99F6E4', highlightColor: '#38BDF8', boxBgColor: '#0B1326' },
    'sunset-prism': { enColor: '#FFF7ED', viColor: '#FBCFE8', highlightColor: '#FB923C', boxBgColor: '#1F1326' },
    'crystal-frost': { enColor: '#F0F9FF', viColor: '#BAE6FD', highlightColor: '#38BDF8', boxBgColor: '#0C1929' }
  };

  const INLINE_SOUND_TAG_RE = /(?:\[(?:music|applause|laughter|laughing|cheering|cheers|sighs?|gasps?|groans?|coughs?|clears\s+throat|sniffs?|crying|sobbing|screaming|shouting|inaudible|indistinct|silence|silent|no\s+audio|no\s+speech|instrumental|beat|beats|intro|outro|interlude|chuckles?|grunts?|beeps?|buzzing|ringing|âm\s*nhạc|nhạc(?:\s+[^\]]+)?|không\s*lời|dạo\s*nhạc|im\s*lặng|vỗ\s*tay|cười|tiếng\s+[^\]]+)\]|\((?:music|applause|laughter|laughing|cheering|cheers|sighs?|gasps?|groans?|coughs?|clears\s+throat|sniffs?|crying|sobbing|screaming|shouting|inaudible|indistinct|silence|silent|no\s+audio|no\s+speech|instrumental|beat|beats|intro|outro|interlude|chuckles?|grunts?|beeps?|buzzing|ringing|âm\s*nhạc|nhạc(?:\s+[^)]+)?|không\s*lời|dạo\s*nhạc|im\s*lặng|vỗ\s*tay|cười|tiếng\s+[^)]+)\)|[♪♫♬♩]+)/giu;
  const PURE_NON_SPEECH_LINE_RE = /^(?:[\s♪♫♬♩#*~>–—_.,!?;:'"\-/|\\]|\[[^\]\n]{1,80}\]|\([^)\n]{1,80}\))+$/u;

  function stripSoundEffectTags(rawText) {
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

  function isSoundEffectOnlyCue(rawText) {
    return stripSoundEffectTags(rawText) === '';
  }

  function hexToRgba(hex, alpha = 1) {
    const clean = String(hex || '#FFFFFF').replace('#', '').trim();
    let r = 255;
    let g = 255;
    let b = 255;
    if (clean.length === 3) {
      r = parseInt(clean[0] + clean[0], 16);
      g = parseInt(clean[1] + clean[1], 16);
      b = parseInt(clean[2] + clean[2], 16);
    } else if (clean.length >= 6) {
      r = parseInt(clean.slice(0, 2), 16);
      g = parseInt(clean.slice(2, 4), 16);
      b = parseInt(clean.slice(4, 6), 16);
    }
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
      return `rgba(255, 255, 255, ${alpha})`;
    }
    const clampedAlpha = Math.max(0, Math.min(1, Number(alpha) || 0));
    return `rgba(${r}, ${g}, ${b}, ${clampedAlpha.toFixed(2)})`;
  }

  function computeEdgeCss(edgeMode, glowHex = '#6374FF') {
    if (edgeMode === 'stroke') {
      return {
        textShadow: '-1.6px -1.6px 0 #000, 1.6px -1.6px 0 #000, -1.6px 1.6px 0 #000, 1.6px 1.6px 0 #000, 0 2px 6px rgba(0,0,0,0.9)',
        webkitStroke: '0.8px rgba(0, 0, 0, 0.92)'
      };
    }
    if (edgeMode === 'glow') {
      return {
        textShadow: `0 0 12px ${hexToRgba(glowHex, 0.68)}, 0 2px 6px rgba(0, 0, 0, 0.88)`,
        webkitStroke: '0px transparent'
      };
    }
    if (edgeMode === 'flat') {
      return {
        textShadow: 'none',
        webkitStroke: '0px transparent'
      };
    }
    return {
      textShadow: '0 2px 6px rgba(0, 0, 0, 0.92), 0 1px 2px rgba(0, 0, 0, 0.85)',
      webkitStroke: '0px transparent'
    };
  }

  function resolveEffectiveStyle(rawCfg, worldTheme = 'studio-indigo') {
    const Schema = root.TeleCore?.Schema;
    const s = Schema?.ensureValidSubtitleConfig ? Schema.ensureValidSubtitleConfig(rawCfg) : { ...(rawCfg || {}) };
    const out = { ...s };
    if (out.presetId === 'match-theme' && WORLD_THEME_SUBTITLE_PALETTES[worldTheme]) {
      const wp = WORLD_THEME_SUBTITLE_PALETTES[worldTheme];
      out.enColor = wp.enColor;
      out.viColor = wp.viColor;
      out.highlightColor = wp.highlightColor;
      out.boxBgColor = wp.boxBgColor;
    }
    const enRgba = hexToRgba(out.enColor || '#FFFFFF', (out.enOpacity ?? 100) / 100);
    const viRgba = hexToRgba(out.viColor || '#A5B4FC', (out.viOpacity ?? 95) / 100);
    const boxAlpha = Math.max(0, Math.min(0.95, (out.boxBgOpacity ?? 82) / 100));
    const boxRgba = hexToRgba(out.boxBgColor || '#0D1021', boxAlpha);
    const hlAlpha = Math.max(0.08, Math.min(0.75, (out.highlightBgOpacity ?? 26) / 100));
    const hlBg = hexToRgba(out.highlightColor || '#6374FF', hlAlpha);
    const hlBorder = hexToRgba(out.highlightColor || '#6374FF', Math.min(0.92, hlAlpha + 0.36));
    const hlText = out.highlightColor || '#6374FF';
    const dictColor = out.dictationBlankColor || '#FBBF24';
    const edge = computeEdgeCss(out.edgeMode || 'shadow', out.highlightColor || '#6374FF');
    const fontStack = FONT_STACKS[out.fontFamily] || FONT_STACKS.humanist;
    const fontSizePx = Math.min(38, Math.max(14, Number(out.enFontSize) || 22));
    const viScale = Math.min(1.1, Math.max(0.55, (Number(out.viScalePct) || 80) / 100));
    const offsetPx = Math.min(200, Math.max(20, Number(out.verticalOffsetPx) || 66));

    return {
      raw: out,
      vars: {
        '--tele-sub-en-color': enRgba,
        '--tele-sub-vi-color': viRgba,
        '--tele-sub-box-bg': boxRgba,
        '--tele-sub-box-border': boxAlpha < 0.06 ? 'transparent' : hexToRgba(out.highlightColor || '#6374FF', 0.24),
        '--tele-sub-box-blur': boxAlpha < 0.06 ? '0px' : '10px',
        '--tele-sub-box-shadow': boxAlpha < 0.06 ? 'none' : '0 12px 32px rgba(0, 0, 0, 0.52)',
        '--tele-sub-hl-bg': hlBg,
        '--tele-sub-hl-border': hlBorder,
        '--tele-sub-hl-text': hlText,
        '--tele-sub-dict-color': dictColor,
        '--tele-sub-dict-border': hexToRgba(dictColor, 0.72),
        '--tele-sub-edge-shadow': edge.textShadow,
        '--tele-sub-edge-stroke': edge.webkitStroke,
        '--tele-sub-font-family': fontStack,
        '--tele-sub-font-size': `${fontSizePx}px`,
        '--tele-sub-vi-size': `${Math.round(fontSizePx * viScale)}px`,
        '--tele-sub-bottom-offset': `${offsetPx}px`,
        '--sub-size': `${fontSizePx}px`,
        '--sub-bg-alpha': boxAlpha.toFixed(2),
        '--hl-bg': hlBg,
        '--hl-border': hlBorder,
        '--hl-text': hlText
      }
    };
  }

  function applyVarsToElement(targetEl, rawCfg, worldTheme = 'studio-indigo') {
    if (!targetEl || !targetEl.style) return null;
    const resolved = resolveEffectiveStyle(rawCfg, worldTheme);
    for (const [k, v] of Object.entries(resolved.vars)) {
      targetEl.style.setProperty(k, v);
    }
    return resolved;
  }

  function getPresetById(id) {
    return CINEMA_PRESETS.find((p) => p.id === id) || null;
  }

  // O(log N) Millisecond-Precision Binary Search with Backward Overlap Recovery
  function binarySearchCueIndex(cues, timeSec, leadToleranceSec = 0.06, tailToleranceSec = 0.18) {
    if (!Array.isArray(cues) || cues.length === 0 || !Number.isFinite(timeSec)) return -1;
    let low = 0;
    let high = cues.length - 1;
    let candidate = -1;

    while (low <= high) {
      const mid = (low + high) >>> 1;
      const cue = cues[mid];
      if (cue.start - leadToleranceSec <= timeSec) {
        candidate = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    if (candidate !== -1) {
      const hit = cues[candidate];
      if (timeSec <= hit.end + tailToleranceSec) {
        return candidate;
      }
      const minIdx = Math.max(0, candidate - 4);
      for (let idx = candidate - 1; idx >= minIdx; idx--) {
        const prevCue = cues[idx];
        if (
          prevCue &&
          prevCue.start - leadToleranceSec <= timeSec &&
          timeSec <= prevCue.end + tailToleranceSec
        ) {
          return idx;
        }
      }
    }
    return -1;
  }

  root.TeleCore.SubtitleStyler = {
    CINEMA_PRESETS,
    QUICK_COLOR_SWATCHES,
    AUTO_PAUSE_COOLDOWN_OPTIONS,
    FONT_STACKS,
    EDGE_MODES,
    WORLD_THEME_SUBTITLE_PALETTES,
    hexToRgba,
    resolveEffectiveStyle,
    applyVarsToElement,
    getPresetById,
    binarySearchCueIndex,
    stripSoundEffectTags,
    isSoundEffectOnlyCue
  };
})();
