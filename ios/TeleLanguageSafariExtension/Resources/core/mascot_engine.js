/*! Tele Language v5.6.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__MASCOT_ENGINE_LOADED__) return;
  root.TeleCore.__MASCOT_ENGINE_LOADED__ = true;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  let uidCounter = 0;

  const MASCOT_CATALOG = [
    {
      id: 'puff',
      nameVi: 'Puff (Mây Mơ Màng)',
      shortVi: 'Puff',
      icon: '☁️',
      accent: '#7C9BFF',
      descVi: 'Đám mây bông xốp dịu dàng đồng hành lúc khởi động'
    },
    {
      id: 'blaze',
      nameVi: 'Blaze (Lửa Phong Độ)',
      shortVi: 'Blaze',
      icon: '🔥',
      accent: '#FF6B35',
      descVi: 'Ngọn lửa nhiệt huyết bùng cháy chuỗi ngày Streak'
    },
    {
      id: 'lumi',
      nameVi: 'Lumi (Sao Vàng Tỏa Sáng)',
      shortVi: 'Lumi',
      icon: '⭐',
      accent: '#FFB830',
      descVi: 'Ngôi sao 5 cánh mũm mĩm rạng rỡ truyền cảm hứng'
    },
    {
      id: 'tako',
      nameVi: 'Tako (Bạch Tuộc Hồng)',
      shortVi: 'Tako',
      icon: '🐙',
      accent: '#F47296',
      descVi: 'Bé bạch tuộc hồng pastel tròn trịa siêu đáng yêu'
    },
    {
      id: 'pomo',
      nameVi: 'Pomo (Đậu Đỏ Năng Lượng)',
      shortVi: 'Pomo',
      icon: '❤️‍🔥',
      accent: '#FF5A36',
      descVi: 'Hạt đậu đỏ san hô chỏm xoắn tràn đầy năng lượng tập trung'
    },
    {
      id: 'boo',
      nameVi: 'Boo (Tinh Linh Tím Mộng Mơ)',
      shortVi: 'Boo',
      icon: '👻',
      accent: '#A58BFF',
      descVi: 'Tinh linh tím lavender lơ lửng dịu êm cho giờ học khuya'
    }
  ];

  const VALID_VARIANTS = new Set(MASCOT_CATALOG.map((m) => m.id));

  // Mở khóa miễn phí 100% toàn bộ Tủ đồ ngay từ đầu (xpRequired: 0, không khóa XP)
  const WARDROBE_OUTFITS = [
    { id: 'none', nameVi: 'Mặc định (Nguyên bản)', icon: '✨', xpRequired: 0, descVi: 'Vẻ đẹp đất sét 3D mềm mịn nguyên bản' },
    { id: 'sprout', nameVi: 'Mầm Lá Non', icon: '🌱', xpRequired: 0, descVi: 'Chồi non xanh mướt trên đỉnh đầu' },
    { id: 'crown', nameVi: 'Vương Miện Hoàng Gia', icon: '👑', xpRequired: 0, descVi: 'Vương miện vàng đính ngọc quý' },
    { id: 'grad_cap', nameVi: 'Mũ Tân Thủ Khoa', icon: '🎓', xpRequired: 0, descVi: 'Mũ cử nhân tua rua vàng chinh phục kỳ thi' },
    { id: 'wizard_hat', nameVi: 'Mũ Phù Thủy Sao Đêm', icon: '🧙', xpRequired: 0, descVi: 'Mũ chóp tím đính sao phép thuật' },
    { id: 'beret', nameVi: 'Mũ Nồi Họa Sĩ Paris', icon: '🎨', xpRequired: 0, descVi: 'Phong cách nghệ sĩ thanh lịch' },
    { id: 'cat_ears', nameVi: 'Tai Mèo Pastel', icon: '🐱', xpRequired: 0, descVi: 'Đôi tai mèo hồng phấn siêu cưng' },
    { id: 'halo', nameVi: 'Vòng Thiên Thần', icon: '😇', xpRequired: 0, descVi: 'Vòng ánh sáng vàng lơ lửng tỏa rạng' },
    { id: 'santa_hat', nameVi: 'Mũ Đỏ Giáng Sinh', icon: '🎅', xpRequired: 0, descVi: 'Mũ nhung đỏ viền bông tuyết trắng' },
    { id: 'explorer_hat', nameVi: 'Mũ Nhà Thám Hiểm', icon: '🤠', xpRequired: 0, descVi: 'Sẵn sàng chu du khắp Bản Đồ Thế Giới' },
    { id: 'straw_hat', nameVi: 'Mũ Rơm Mùa Hè', icon: '👒', xpRequired: 0, descVi: 'Mũ cói ruy băng đỏ nắng vàng biển xanh' },
    { id: 'party_hat', nameVi: 'Mũ Tiệc Chúc Mừng', icon: '🥳', xpRequired: 0, descVi: 'Mũ chóp sắc màu mừng hoàn thành mục tiêu' },
    { id: 'flower_crown', nameVi: 'Vòng Hoa Cúc Xuân', icon: '🌸', xpRequired: 0, descVi: 'Vòng hoa anh đào và cúc trắng dịu dàng' },
    { id: 'headphones', nameVi: 'Tai Nghe Studio Lo-fi', icon: '🎧', xpRequired: 0, descVi: 'Chuẩn chill Lo-fi & luyện nghe Shadowing' },
    { id: 'glasses', nameVi: 'Kính Tròn Tri Thức', icon: '👓', xpRequired: 0, descVi: 'Gọng tròn học giả cho giờ đọc sâu' },
    { id: 'star_shades', nameVi: 'Kính Râm Ngôi Sao', icon: '🕶️', xpRequired: 0, descVi: 'Kính ngôi sao cực ngầu tỏa sáng' },
    { id: 'monocle', nameVi: 'Kính Đơn Quý Tộc', icon: '🧐', xpRequired: 0, descVi: 'Kính một mắt dây vàng tinh anh' },
    { id: 'scarf', nameVi: 'Khăn Choàng Đỏ Ấm', icon: '🧣', xpRequired: 0, descVi: 'Khăn len đỏ sọc vàng ấm áp' },
    { id: 'bowtie', nameVi: 'Nơ Đỏ Lịch Lãm', icon: '🎀', xpRequired: 0, descVi: 'Nơ lụa cổ thanh lịch dự tiệc' },
    { id: 'medal', nameVi: 'Huy Chương Quán Quân', icon: '🏅', xpRequired: 0, descVi: 'Huy chương vàng ngôi sao chiến thắng' },
    { id: 'astronaut', nameVi: 'Mũ Phi Hành Gia', icon: '🧑‍🚀', xpRequired: 0, descVi: 'Kính vòm không gian khám phá ngân hà' }
  ];

  // Tọa độ neo chuẩn xác cho cả 6 Linh thú trên khung 128x128
  const MASCOT_ANCHORS = {
    puff:  { headTopY: 22, hatScale: 0.96, eyeY: 63, leftEyeX: 50.5, rightEyeX: 77.5, earLeftX: 16, earRightX: 112, earY: 60, neckY: 91, neckHalfW: 28 },
    blaze: { headTopY: 15, hatScale: 0.90, eyeY: 61, leftEyeX: 45.0, rightEyeX: 83.0, earLeftX: 21, earRightX: 107, earY: 62, neckY: 96, neckHalfW: 27 },
    lumi:  { headTopY: 14, hatScale: 0.86, eyeY: 57, leftEyeX: 50.0, rightEyeX: 78.0, earLeftX: 23, earRightX: 105, earY: 56, neckY: 88, neckHalfW: 25 },
    tako:  { headTopY: 19, hatScale: 0.98, eyeY: 57, leftEyeX: 49.5, rightEyeX: 78.5, earLeftX: 22, earRightX: 106, earY: 56, neckY: 84, neckHalfW: 29 },
    pomo:  { headTopY: 15, hatScale: 0.88, eyeY: 57, leftEyeX: 50.0, rightEyeX: 78.0, earLeftX: 26, earRightX: 102, earY: 57, neckY: 88, neckHalfW: 26 },
    boo:   { headTopY: 19, hatScale: 0.96, eyeY: 56, leftEyeX: 49.0, rightEyeX: 79.0, earLeftX: 22, earRightX: 106, earY: 56, neckY: 87, neckHalfW: 28 }
  };

  let sharedAudioCtx = null;
  function getAudioCtx() {
    const AudioCtx = root.AudioContext || root.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  function playClayBounceSound(variant = 'puff') {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const pitchMap = {
        puff: [290, 540],
        blaze: [360, 680],
        lumi: [420, 780],
        tako: [330, 620],
        pomo: [350, 650],
        boo: [310, 580]
      };
      const [startFreq, peakFreq] = pitchMap[variant] || pitchMap.puff;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.085);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 1.15, now + 0.16);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.17);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    } catch {}
  }

  /**
   * Chuông êm dịu báo kết thúc phiên Học -> chuyển sang Nghỉ ngơi (Web Audio API).
   */
  function playStudyCompleteChime() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return false;
      const now = ctx.currentTime;
      // Hợp âm chuông gió ấm áp: C5 -> E5 -> G5 -> B5 -> C6
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((freq, idx) => {
        const start = now + idx * 0.14;
        const osc = ctx.createOscillator();
        const sub = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        sub.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        sub.frequency.setValueAtTime(freq * 0.5, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.14, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.95);
        osc.connect(gain);
        sub.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        sub.start(start);
        osc.stop(start + 1.0);
        sub.stop(start + 1.0);
      });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Chuông tươi vui giàu năng lượng báo hết giờ Nghỉ -> mời quay lại Học tiếp.
   */
  function playRestCompleteChime() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return false;
      const now = ctx.currentTime;
      // Giai điệu rộn ràng: G4 -> C5 -> E5 -> G5 -> E5 -> C6
      const seq = [
        { f: 392.0, t: 0.0, d: 0.22 },
        { f: 523.25, t: 0.11, d: 0.22 },
        { f: 659.25, t: 0.22, d: 0.24 },
        { f: 783.99, t: 0.34, d: 0.28 },
        { f: 659.25, t: 0.50, d: 0.20 },
        { f: 1046.5, t: 0.64, d: 0.75 }
      ];
      seq.forEach((n) => {
        const start = now + n.t;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.f, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.16, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + n.d);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + n.d + 0.04);
      });
      return true;
    } catch {
      return false;
    }
  }

  function svgEl(tag, attrs = {}, children = []) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    for (const ch of children) {
      if (ch) node.appendChild(ch);
    }
    return node;
  }

  function normalizeVariant(v) {
    const key = String(v || 'puff').trim().toLowerCase();
    return VALID_VARIANTS.has(key) ? key : 'puff';
  }

  function normalizeExpression(expr) {
    const key = String(expr || 'idle').trim().toLowerCase();
    if (key === 'cheer' || key === 'happy' || key === 'celebrate' || key === 'evolve') return 'wave';
    return ['idle', 'wave', 'thinking', 'sleeping'].includes(key) ? key : 'idle';
  }

  const MASCOT_THEME_MAP = {
    puff: {
      mascotId: 'puff',
      worldTheme: 'pastel-sky',
      labelVi: 'Xanh Thiên Thanh – Tím Pastel',
      shortThemeVi: 'Pastel Sky',
      accentLight: '#4F6EF7',
      accentDark: '#7A96FF'
    },
    lumi: {
      mascotId: 'lumi',
      worldTheme: 'sunny-amber',
      labelVi: 'Vàng Nắng Ấm – Hổ Phách',
      shortThemeVi: 'Nắng Hổ Phách',
      accentLight: '#D97706',
      accentDark: '#FBBF24'
    },
    blaze: {
      mascotId: 'blaze',
      worldTheme: 'warm-sunset',
      labelVi: 'Cam Hoàng Hôn Rực Rỡ',
      shortThemeVi: 'Hoàng Hôn Cam',
      accentLight: '#EA580C',
      accentDark: '#FB923C'
    },
    pomo: {
      mascotId: 'pomo',
      worldTheme: 'coral-terracotta',
      labelVi: 'Đỏ San Hô – Terracotta',
      shortThemeVi: 'San Hô Ấm',
      accentLight: '#DC3B24',
      accentDark: '#FF6B4E'
    },
    tako: {
      mascotId: 'tako',
      worldTheme: 'sakura-cloud',
      labelVi: 'Hồng Đào Sakura Pastel',
      shortThemeVi: 'Mây Hồng Sakura',
      accentLight: '#DB2777',
      accentDark: '#F472B6'
    },
    boo: {
      mascotId: 'boo',
      worldTheme: 'lavender-dream',
      labelVi: 'Tím Lavender Mộng Mơ',
      shortThemeVi: 'Lavender Mộng Mơ',
      accentLight: '#7C3AED',
      accentDark: '#A78BFA'
    }
  };

  function getMascotThemeInfo(variant) {
    const v = normalizeVariant(variant);
    return MASCOT_THEME_MAP[v] || MASCOT_THEME_MAP.puff;
  }

  function resolveActiveMascotVariant(deskConfig, isGoalDone = false) {
    const override = String(deskConfig?.mascotOverride || 'auto').trim().toLowerCase();
    if (VALID_VARIANTS.has(override)) return override;
    const goalDone = typeof isGoalDone === 'boolean'
      ? isGoalDone
      : Boolean(deskConfig?.goalMet);
    return goalDone ? 'blaze' : 'puff';
  }

  function applyMascotSelectionToDesk(deskRaw, mascotOrMode, { forceThemeSync = true, isGoalDone = false } = {}) {
    const desk = { ...(deskRaw || {}) };
    const cleanMode = String(mascotOrMode || 'auto').trim().toLowerCase();
    const isExplicitMascot = VALID_VARIANTS.has(cleanMode);
    desk.mascotOverride = isExplicitMascot ? cleanMode : 'auto';
    if (forceThemeSync || desk.themeFollowsMascot !== false) {
      desk.themeFollowsMascot = true;
      const effVariant = isExplicitMascot ? cleanMode : (isGoalDone ? 'blaze' : 'puff');
      const mapped = getMascotThemeInfo(effVariant);
      desk.worldTheme = mapped.worldTheme;
      desk.customWallpaperSource = 'none';
      desk.bgPresetId = '';
      desk.customAccentHex = '';
    }
    desk.updatedAt = Date.now();
    return desk;
  }

  // Tạo đường cong ngôi sao 5 cánh mũm mĩm bo tròn mượt như đất sét 3D (Lumi)
  function buildRoundedStarPath(cx, cy, outerR, innerR, yStretchBottom = 1.05) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? outerR : innerR;
      const sinVal = Math.sin(angle);
      const yScale = sinVal > 0 ? yStretchBottom : 1;
      pts.push({
        x: cx + Math.cos(angle) * r,
        y: cy + sinVal * r * yScale
      });
    }
    const n = pts.length;
    const roundFactor = 0.36;
    let d = '';
    for (let i = 0; i < n; i++) {
      const prev = pts[(i - 1 + n) % n];
      const cur = pts[i];
      const next = pts[(i + 1) % n];
      const p1x = cur.x + (prev.x - cur.x) * roundFactor;
      const p1y = cur.y + (prev.y - cur.y) * roundFactor;
      const p2x = cur.x + (next.x - cur.x) * roundFactor;
      const p2y = cur.y + (next.y - cur.y) * roundFactor;
      if (i === 0) {
        d += `M ${p1x.toFixed(2)} ${p1y.toFixed(2)} `;
      } else {
        d += `L ${p1x.toFixed(2)} ${p1y.toFixed(2)} `;
      }
      d += `Q ${cur.x.toFixed(2)} ${cur.y.toFixed(2)} ${p2x.toFixed(2)} ${p2y.toFixed(2)} `;
    }
    return `${d}Z`;
  }

  const LUMI_STAR_PATH = buildRoundedStarPath(64, 62, 50, 32.5, 1.04);

  /**
   * Dựng khuôn mặt biểu cảm 4 trạng thái (idle / wave / thinking / sleeping)
   * cho các nhân vật mắt tròn lòng trắng (Puff, Lumi, Tako, Pomo) hoặc mắt ngọc đen (Boo).
   */
  const MASCOT_LID_COLORS = {
    puff: '#9A9EFD',
    blaze: '#FF7A2F',
    lumi: '#FFC43D',
    tako: '#FFA2BE',
    pomo: '#FF5E3D',
    boo: '#C6B3FF'
  };

  function buildExpressiveFace({
    variant,
    expression,
    leftX = 50,
    rightX = 78,
    eyeY = 57,
    mouthY = 71,
    hasWhiteSclera = true,
    hasBrows = true,
    browColor = '#4A2416',
    pupilColor = '#2A1610',
    mouthStroke = '#3E1C14',
    blushColor = '',
    lidColor = ''
  }) {
    const g = svgEl('g', { class: `tele-mascot-face tm-rig-face expr-${expression}` });
    const cheeksMouthGroup = svgEl('g', { class: 'tm-rig-cheeks-mouth' });

    if (blushColor) {
      cheeksMouthGroup.append(
        svgEl('ellipse', { class: 'tm-rig-cheek', cx: leftX - 12, cy: mouthY - 1, rx: 7.4, ry: 4.4, fill: blushColor, opacity: '0.46' }),
        svgEl('ellipse', { class: 'tm-rig-cheek', cx: rightX + 12, cy: mouthY - 1, rx: 7.4, ry: 4.4, fill: blushColor, opacity: '0.46' })
      );
    }

    if (expression === 'sleeping') {
      if (hasBrows) {
        g.append(
          svgEl('path', { d: `M${leftX - 6} ${eyeY - 11} Q${leftX} ${eyeY - 13.5} ${leftX + 5} ${eyeY - 11}`, stroke: browColor, 'stroke-width': '2.4', 'stroke-linecap': 'round', fill: 'none', opacity: '0.85' }),
          svgEl('path', { d: `M${rightX - 5} ${eyeY - 11} Q${rightX} ${eyeY - 13.5} ${rightX + 6} ${eyeY - 11}`, stroke: browColor, 'stroke-width': '2.4', 'stroke-linecap': 'round', fill: 'none', opacity: '0.85' })
        );
      }
      cheeksMouthGroup.append(
        svgEl('path', { d: `M${leftX - 8} ${eyeY + 1} Q${leftX} ${eyeY + 8.5} ${leftX + 8} ${eyeY + 1}`, stroke: mouthStroke, 'stroke-width': '3.4', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('path', { d: `M${rightX - 8} ${eyeY + 1} Q${rightX} ${eyeY + 8.5} ${rightX + 8} ${eyeY + 1}`, stroke: mouthStroke, 'stroke-width': '3.4', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('path', { d: `M59.5 ${mouthY - 1} Q64 ${mouthY + 3.2} 68.5 ${mouthY - 1}`, stroke: mouthStroke, 'stroke-width': '2.8', 'stroke-linecap': 'round', fill: 'none' })
      );
      g.appendChild(cheeksMouthGroup);
      return g;
    }

    const pupilShiftX = expression === 'thinking' ? -2.2 : (expression === 'wave' ? 1.1 : 0.6);
    const pupilShiftY = expression === 'thinking' ? -2.4 : -0.5;

    if (hasBrows) {
      const leftLift = expression === 'thinking' ? -2.5 : (expression === 'wave' ? -2 : 0);
      const rightLift = expression === 'wave' ? -2 : 0;
      g.append(
        svgEl('path', {
          class: 'tm-rig-brow',
          d: `M${leftX - 7.5} ${eyeY - 12.5 + leftLift} Q${leftX - 1} ${eyeY - 16.5 + leftLift} ${leftX + 5.5} ${eyeY - 13 + leftLift}`,
          stroke: browColor,
          'stroke-width': '2.9',
          'stroke-linecap': 'round',
          fill: 'none'
        }),
        svgEl('path', {
          class: 'tm-rig-brow',
          d: `M${rightX - 5.5} ${eyeY - 13 + rightLift} Q${rightX + 1} ${eyeY - 16.5 + rightLift} ${rightX + 7.5} ${eyeY - 12.5 + rightLift}`,
          stroke: browColor,
          'stroke-width': '2.9',
          'stroke-linecap': 'round',
          fill: 'none'
        })
      );
    }

    const eyesGroup = svgEl('g', { class: 'tele-mascot-eyes tm-rig-eyes' });
    const resolvedLid = lidColor || MASCOT_LID_COLORS[variant] || '#A9A4FF';
    const rxLid = hasWhiteSclera ? (variant === 'puff' ? 8.6 : 10.4) : 8.4;
    const ryLid = hasWhiteSclera ? (variant === 'puff' ? 11.6 : 12.2) : 9.8;

    if (hasWhiteSclera) {
      const rxS = variant === 'puff' ? 7.6 : 9.4;
      const ryS = variant === 'puff' ? 10.6 : 11.2;
      const rxP = variant === 'puff' ? 4.8 : 6.1;
      const ryP = variant === 'puff' ? 7.0 : 7.4;

      const makeEye = (cx) => {
        const pupil = svgEl('g', { class: 'tele-mascot-pupil' }, [
          svgEl('ellipse', { cx: cx + pupilShiftX, cy: eyeY + pupilShiftY, rx: rxP, ry: ryP, fill: pupilColor }),
          svgEl('circle', { cx: cx + pupilShiftX - 2.1, cy: eyeY + pupilShiftY - 2.8, r: '2.3', fill: '#FFFFFF' }),
          svgEl('circle', { cx: cx + pupilShiftX + 1.9, cy: eyeY + pupilShiftY + 2.6, r: '1.1', fill: '#FFFFFF', opacity: '0.75' })
        ]);
        const eyelid = svgEl('g', {
          class: 'tm-rig-eyelid',
          style: `transform-origin: ${cx}px ${eyeY - ryLid}px;`
        }, [
          svgEl('ellipse', { cx, cy: eyeY, rx: rxLid, ry: ryLid, fill: resolvedLid }),
          svgEl('path', {
            d: `M${cx - rxS + 1} ${eyeY + 1} Q${cx} ${eyeY + 4.5} ${cx + rxS - 1} ${eyeY + 1}`,
            stroke: mouthStroke,
            'stroke-width': '2.3',
            'stroke-linecap': 'round',
            fill: 'none'
          })
        ]);
        return [
          svgEl('ellipse', { cx, cy: eyeY + 1, rx: rxS + 0.6, ry: ryS + 0.6, fill: '#000000', opacity: '0.10' }),
          svgEl('ellipse', { cx, cy: eyeY, rx: rxS, ry: ryS, fill: '#FFFFFF' }),
          pupil,
          eyelid
        ];
      };
      eyesGroup.append(...makeEye(leftX), ...makeEye(rightX));
    } else {
      const makeDarkEye = (cx) => {
        const pupil = svgEl('g', { class: 'tele-mascot-pupil' }, [
          svgEl('ellipse', { cx: cx + pupilShiftX * 0.7, cy: eyeY + pupilShiftY * 0.7, rx: '7.4', ry: '8.8', fill: pupilColor }),
          svgEl('circle', { cx: cx + pupilShiftX * 0.7 - 2.3, cy: eyeY + pupilShiftY * 0.7 - 3.1, r: '2.5', fill: '#FFFFFF' }),
          svgEl('circle', { cx: cx + pupilShiftX * 0.7 + 2.1, cy: eyeY + pupilShiftY * 0.7 + 2.8, r: '1.1', fill: '#FFFFFF', opacity: '0.65' })
        ]);
        const eyelid = svgEl('g', {
          class: 'tm-rig-eyelid',
          style: `transform-origin: ${cx}px ${eyeY - ryLid}px;`
        }, [
          svgEl('ellipse', { cx, cy: eyeY, rx: rxLid, ry: ryLid, fill: resolvedLid }),
          svgEl('path', {
            d: `M${cx - 6.5} ${eyeY + 1} Q${cx} ${eyeY + 4.2} ${cx + 6.5} ${eyeY + 1}`,
            stroke: mouthStroke,
            'stroke-width': '2.4',
            'stroke-linecap': 'round',
            fill: 'none'
          })
        ]);
        return [pupil, eyelid];
      };
      eyesGroup.append(...makeDarkEye(leftX), ...makeDarkEye(rightX));
    }
    g.appendChild(eyesGroup);

    const openJoyMouth = expression === 'wave' || (variant === 'lumi' && expression === 'idle');
    if (openJoyMouth) {
      const mClipId = `mc_${uidCounter}_${variant}_${expression}`;
      cheeksMouthGroup.append(
        svgEl('defs', {}, [
          svgEl('clipPath', { id: mClipId }, [
            svgEl('path', { d: `M55.5 ${mouthY - 2} Q64 ${mouthY - 0.5} 72.5 ${mouthY - 2} Q72 ${mouthY + 9.5} 64 ${mouthY + 9.5} Q56 ${mouthY + 9.5} 55.5 ${mouthY - 2} Z` })
          ])
        ]),
        svgEl('g', { class: 'tm-rig-mouth', 'clip-path': `url(#${mClipId})` }, [
          svgEl('rect', { x: '53', y: mouthY - 4, width: '22', height: '16', fill: '#4E1D16' }),
          svgEl('ellipse', { cx: '64', cy: mouthY + 7.2, rx: '6.8', ry: '4.6', fill: '#FF7582' })
        ])
      );
    } else if (expression === 'thinking') {
      cheeksMouthGroup.append(
        svgEl('path', {
          class: 'tm-rig-mouth',
          d: `M59.5 ${mouthY - 0.5} Q63.5 ${mouthY + 3.2} 67.8 ${mouthY - 1.4}`,
          stroke: mouthStroke,
          'stroke-width': '3.0',
          'stroke-linecap': 'round',
          fill: 'none'
        })
      );
    } else {
      cheeksMouthGroup.append(
        svgEl('path', {
          class: 'tm-rig-mouth',
          d: `M57.5 ${mouthY - 1} Q64 ${mouthY + 5.2} 70.5 ${mouthY - 1}`,
          stroke: mouthStroke,
          'stroke-width': '3.2',
          'stroke-linecap': 'round',
          fill: 'none'
        })
      );
    }

    g.appendChild(cheeksMouthGroup);
    return g;
  }

  function buildCheerRays(x, y, colorHex) {
    return svgEl('g', { class: 'tele-mascot-rays' }, [
      svgEl('line', { x1: x, y1: y, x2: x + 4, y2: y - 9, stroke: colorHex, 'stroke-width': '3.6', 'stroke-linecap': 'round' }),
      svgEl('line', { x1: x + 7, y1: y + 4, x2: x + 15, y2: y - 1, stroke: colorHex, 'stroke-width': '3.6', 'stroke-linecap': 'round' })
    ]);
  }

  function buildSleepZzz(x, y, colorHex = '#94A3B8') {
    return svgEl('g', { class: 'tele-mascot-zzz', opacity: '0.88' }, [
      svgEl('text', { x, y, fill: colorHex, 'font-size': '11', 'font-weight': '800', 'font-family': 'sans-serif' }, [document.createTextNode('z')]),
      svgEl('text', { x: x + 8, y: y - 9, fill: colorHex, 'font-size': '14', 'font-weight': '800', 'font-family': 'sans-serif' }, [document.createTextNode('Z')])
    ]);
  }

  // =========================================================================
  // TỦ ĐỒ 20 PHỤ KIỆN / TRANG PHỤC CĂN CHỈNH CHUẨN XÁC CHO CẢ 6 LINH THÚ
  // =========================================================================
  function buildOutfitLayer(outfitId, variant = 'puff', uid = 'u1') {
    if (!outfitId || outfitId === 'none') return null;
    const a = MASCOT_ANCHORS[variant] || MASCOT_ANCHORS.puff;
    const g = svgEl('g', { class: `tele-mascot-outfit outfit-${outfitId}` });

    if (outfitId === 'sprout') {
      const ty = a.headTopY;
      g.append(
        svgEl('path', { d: `M64 ${ty + 4} Q64 ${ty - 9} 66 ${ty - 12}`, stroke: '#2E7D32', 'stroke-width': '3.2', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('path', { d: `M65 ${ty - 9} C54 ${ty - 16} 48 ${ty - 7} 58 ${ty - 3} C61 ${ty - 2} 64 ${ty - 5} 65 ${ty - 9} Z`, fill: '#66BB6A', stroke: '#2E7D32', 'stroke-width': '1.4' }),
        svgEl('path', { d: `M66 ${ty - 10} C76 ${ty - 18} 82 ${ty - 8} 72 ${ty - 4} C69 ${ty - 3} 67 ${ty - 6} 66 ${ty - 10} Z`, fill: '#81C784', stroke: '#2E7D32', 'stroke-width': '1.4' })
      );
      return g;
    }

    if (outfitId === 'crown') {
      const ty = a.headTopY + 3;
      g.append(
        svgEl('path', {
          d: `M43 ${ty} L40 ${ty - 16} L53 ${ty - 7} L64 ${ty - 20} L75 ${ty - 7} L88 ${ty - 16} L85 ${ty} Z`,
          fill: '#FFD43B',
          stroke: '#B7791F',
          'stroke-width': '2.2',
          'stroke-linejoin': 'round'
        }),
        svgEl('rect', { x: '42', y: ty - 3, width: '44', height: '5.5', rx: '2.6', fill: '#F59E0B', stroke: '#B7791F', 'stroke-width': '1.6' }),
        svgEl('circle', { cx: '64', cy: ty - 9, r: '3.1', fill: '#EF4444' }),
        svgEl('circle', { cx: '51', cy: ty - 5.5, r: '2.2', fill: '#3B82F6' }),
        svgEl('circle', { cx: '77', cy: ty - 5.5, r: '2.2', fill: '#10B981' })
      );
      return g;
    }

    if (outfitId === 'grad_cap') {
      const ty = a.headTopY + 2;
      g.append(
        svgEl('path', { d: `M45 ${ty} Q64 ${ty + 7} 83 ${ty} L80 ${ty - 8} L48 ${ty - 8} Z`, fill: '#1E293B', stroke: '#0F172A', 'stroke-width': '1.8' }),
        svgEl('polygon', { points: `64,${ty - 18} 96,${ty - 8} 64,${ty + 1} 32,${ty - 8}`, fill: '#334155', stroke: '#0F172A', 'stroke-width': '2' }),
        svgEl('circle', { cx: '64', cy: ty - 8.5, r: '2.6', fill: '#FBBF24' }),
        svgEl('path', { d: `M64 ${ty - 8.5} Q80 ${ty - 5} 88 ${ty + 6}`, stroke: '#FBBF24', 'stroke-width': '2.4', fill: 'none', 'stroke-linecap': 'round' }),
        svgEl('circle', { cx: '88', cy: ty + 7, r: '3.2', fill: '#F59E0B' })
      );
      return g;
    }

    if (outfitId === 'wizard_hat') {
      const ty = a.headTopY + 5;
      g.append(
        svgEl('ellipse', { cx: '64', cy: ty, rx: '35', ry: '7.5', fill: '#4C1D95', stroke: '#2E1065', 'stroke-width': '2' }),
        svgEl('path', { d: `M43 ${ty - 1} C47 ${ty - 18} 58 ${ty - 27} 74 ${ty - 30} C70 ${ty - 21} 76 ${ty - 14} 85 ${ty - 1} Z`, fill: '#6D28D9', stroke: '#2E1065', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('path', { d: `M44 ${ty - 3} Q64 ${ty + 2} 84 ${ty - 3}`, stroke: '#FBBF24', 'stroke-width': '4', fill: 'none', 'stroke-linecap': 'round' }),
        svgEl('circle', { cx: '63', cy: ty - 13, r: '2.5', fill: '#FDE047' }),
        svgEl('circle', { cx: '71', cy: ty - 8, r: '1.6', fill: '#FDE047' })
      );
      return g;
    }

    if (outfitId === 'beret') {
      const ty = a.headTopY + 4;
      g.append(
        svgEl('path', { d: `M37 ${ty + 2} C34 ${ty - 11} 55 ${ty - 17} 78 ${ty - 12} C92 ${ty - 9} 94 ${ty + 1} 84 ${ty + 3} Q62 ${ty + 6} 37 ${ty + 2} Z`, fill: '#E11D48', stroke: '#881337', 'stroke-width': '2' }),
        svgEl('path', { d: `M63 ${ty - 14} Q65 ${ty - 19} 68 ${ty - 18}`, stroke: '#881337', 'stroke-width': '2.6', 'stroke-linecap': 'round', fill: 'none' })
      );
      return g;
    }

    if (outfitId === 'cat_ears') {
      const isNarrowTop = variant === 'pomo' || variant === 'lumi' || variant === 'blaze';
      const ty = a.headTopY + (isNarrowTop ? 13 : 7);
      const inX = isNarrowTop ? 6 : 0;
      g.append(
        svgEl('path', { d: `M${35 + inX} ${ty + 6} L${29 + inX} ${ty - 13} L${50 + inX * 0.5} ${ty - 2} Z`, fill: '#FDA4AF', stroke: '#BE123C', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('path', { d: `M${37 + inX} ${ty + 3} L${33 + inX} ${ty - 8} L${46 + inX * 0.5} ${ty - 1} Z`, fill: '#FFE4E6' }),
        svgEl('path', { d: `M${93 - inX} ${ty + 6} L${99 - inX} ${ty - 13} L${78 - inX * 0.5} ${ty - 2} Z`, fill: '#FDA4AF', stroke: '#BE123C', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('path', { d: `M${91 - inX} ${ty + 3} L${95 - inX} ${ty - 8} L${82 - inX * 0.5} ${ty - 1} Z`, fill: '#FFE4E6' })
      );
      return g;
    }

    if (outfitId === 'halo') {
      const ty = Math.max(8, a.headTopY - 8);
      g.append(
        svgEl('ellipse', { cx: '64', cy: ty, rx: '24', ry: '5.6', fill: 'none', stroke: '#FDE047', 'stroke-width': '5.5', opacity: '0.45' }),
        svgEl('ellipse', { cx: '64', cy: ty, rx: '24', ry: '5.6', fill: 'none', stroke: '#FACC15', 'stroke-width': '3' })
      );
      return g;
    }

    if (outfitId === 'santa_hat') {
      const ty = a.headTopY + 5;
      g.append(
        svgEl('path', { d: `M40 ${ty} C44 ${ty - 20} 68 ${ty - 24} 90 ${ty - 8} L84 ${ty} Z`, fill: '#EF4444', stroke: '#991B1B', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('rect', { x: '37', y: ty - 4, width: '52', height: '9', rx: '4.5', fill: '#FFFFFF', stroke: '#CBD5E1', 'stroke-width': '1.6' }),
        svgEl('circle', { cx: '92', cy: ty - 7, r: '6.2', fill: '#FFFFFF', stroke: '#CBD5E1', 'stroke-width': '1.6' })
      );
      return g;
    }

    if (outfitId === 'explorer_hat') {
      const ty = a.headTopY + 5;
      g.append(
        svgEl('ellipse', { cx: '64', cy: ty, rx: '35', ry: '8', fill: '#C89B62', stroke: '#7A542E', 'stroke-width': '2.1' }),
        svgEl('path', { d: `M41 ${ty - 1} C43 ${ty - 17} 53 ${ty - 19} 64 ${ty - 17} C75 ${ty - 19} 85 ${ty - 17} 87 ${ty - 1} Z`, fill: '#D9AE73', stroke: '#7A542E', 'stroke-width': '2.1' }),
        svgEl('path', { d: `M41.5 ${ty - 3.5} Q64 ${ty + 0.5} 86.5 ${ty - 3.5}`, stroke: '#B8432E', 'stroke-width': '4.2', 'stroke-linecap': 'round', fill: 'none' })
      );
      return g;
    }

    if (outfitId === 'straw_hat') {
      const ty = a.headTopY + 5;
      g.append(
        svgEl('ellipse', { cx: '64', cy: ty, rx: '38', ry: '7.5', fill: '#FDE68A', stroke: '#B45309', 'stroke-width': '2' }),
        svgEl('path', { d: `M43 ${ty - 1} C45 ${ty - 15} 83 ${ty - 15} 85 ${ty - 1} Z`, fill: '#FCD34D', stroke: '#B45309', 'stroke-width': '2' }),
        svgEl('path', { d: `M43.5 ${ty - 3} Q64 ${ty + 1} 84.5 ${ty - 3}`, stroke: '#EF4444', 'stroke-width': '4.2', 'stroke-linecap': 'round', fill: 'none' })
      );
      return g;
    }

    if (outfitId === 'party_hat') {
      const ty = a.headTopY + 4;
      g.append(
        svgEl('polygon', { points: `50,${ty} 64,${ty - 24} 78,${ty}`, fill: '#EC4899', stroke: '#9D174D', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('line', { x1: '55', y1: ty - 8, x2: '73', y2: ty - 8, stroke: '#FDE047', 'stroke-width': '2.6' }),
        svgEl('line', { x1: '59', y1: ty - 16, x2: '69', y2: ty - 16, stroke: '#38BDF8', 'stroke-width': '2.6' }),
        svgEl('circle', { cx: '64', cy: ty - 25, r: '4.2', fill: '#FDE047', stroke: '#CA8A04', 'stroke-width': '1.4' })
      );
      return g;
    }

    if (outfitId === 'flower_crown') {
      const ty = a.headTopY + 6;
      g.append(
        svgEl('path', { d: `M38 ${ty + 1} Q64 ${ty - 6} 90 ${ty + 1}`, stroke: '#15803D', 'stroke-width': '3.5', 'stroke-linecap': 'round', fill: 'none' }),
        ...[44, 57, 71, 84].map((fx, idx) =>
          svgEl('g', { transform: `translate(${fx}, ${ty - (idx === 1 || idx === 2 ? 2.5 : 0)})` }, [
            svgEl('circle', { cx: '0', cy: '0', r: '5.4', fill: idx % 2 === 0 ? '#F9A8D4' : '#FFFFFF', stroke: '#DB2777', 'stroke-width': '1.2' }),
            svgEl('circle', { cx: '0', cy: '0', r: '2.2', fill: '#FACC15' })
          ])
        )
      );
      return g;
    }

    if (outfitId === 'headphones') {
      const lx = a.earLeftX;
      const rx = a.earRightX;
      const ey = a.earY;
      const ty = Math.max(10, a.headTopY - 4);
      g.append(
        svgEl('path', { d: `M${lx + 5} ${ey} C${lx + 5} ${ty + 8} 42 ${ty} 64 ${ty} C86 ${ty} ${rx - 5} ${ty + 8} ${rx - 5} ${ey}`, stroke: '#2B3040', 'stroke-width': '6', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('path', { d: `M46 ${ty + 2} Q64 ${ty - 2} 82 ${ty + 2}`, stroke: '#FF7A59', 'stroke-width': '4.2', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('rect', { x: lx - 2, y: ey - 11, width: '13', height: '24', rx: '6.5', fill: '#FF7A59', stroke: '#2B3040', 'stroke-width': '2.2' }),
        svgEl('rect', { x: rx - 11, y: ey - 11, width: '13', height: '24', rx: '6.5', fill: '#FF7A59', stroke: '#2B3040', 'stroke-width': '2.2' })
      );
      return g;
    }

    if (outfitId === 'glasses') {
      const ey = a.eyeY;
      const lx = a.leftEyeX;
      const rx = a.rightEyeX;
      g.append(
        svgEl('circle', { cx: lx, cy: ey, r: '12.2', fill: 'rgba(255,255,255,0.16)', stroke: '#3B2F2F', 'stroke-width': '3' }),
        svgEl('circle', { cx: rx, cy: ey, r: '12.2', fill: 'rgba(255,255,255,0.16)', stroke: '#3B2F2F', 'stroke-width': '3' }),
        svgEl('path', { d: `M${lx + 12} ${ey} Q64 ${ey - 3} ${rx - 12} ${ey}`, stroke: '#3B2F2F', 'stroke-width': '3', fill: 'none' }),
        svgEl('circle', { cx: lx - 4.5, cy: ey - 4.5, r: '2', fill: '#FFFFFF', opacity: '0.75' }),
        svgEl('circle', { cx: rx - 4.5, cy: ey - 4.5, r: '2', fill: '#FFFFFF', opacity: '0.75' })
      );
      return g;
    }

    if (outfitId === 'star_shades') {
      const ey = a.eyeY;
      const lx = a.leftEyeX;
      const rx = a.rightEyeX;
      const miniStar = (cx, cy) => buildRoundedStarPath(cx, cy, 14, 7.5, 1.0);
      g.append(
        svgEl('path', { d: miniStar(lx, ey), fill: '#EC4899', fillOpacity: '0.82', stroke: '#FDE047', 'stroke-width': '2.4' }),
        svgEl('path', { d: miniStar(rx, ey), fill: '#EC4899', fillOpacity: '0.82', stroke: '#FDE047', 'stroke-width': '2.4' }),
        svgEl('line', { x1: lx + 9, y1: ey, x2: rx - 9, y2: ey, stroke: '#FDE047', 'stroke-width': '3' })
      );
      return g;
    }

    if (outfitId === 'monocle') {
      const ey = a.eyeY;
      const rx = a.rightEyeX;
      g.append(
        svgEl('circle', { cx: rx, cy: ey, r: '12.5', fill: 'rgba(254, 240, 138, 0.18)', stroke: '#D97706', 'stroke-width': '3' }),
        svgEl('path', { d: `M${rx + 10} ${ey + 7} Q${rx + 14} ${ey + 22} ${rx + 6} ${ey + 30}`, stroke: '#F59E0B', 'stroke-width': '2', 'stroke-dasharray': '2.5 2.5', fill: 'none' })
      );
      return g;
    }

    if (outfitId === 'scarf') {
      const ny = a.neckY;
      const hw = a.neckHalfW;
      g.append(
        svgEl('path', {
          d: `M${64 - hw} ${ny - 3} Q64 ${ny + 7} ${64 + hw} ${ny - 3} Q${64 + hw + 2} ${ny + 5} ${64 + hw - 5} ${ny + 7} Q64 ${ny + 14} ${64 - hw + 5} ${ny + 7} Q${64 - hw - 2} ${ny + 5} ${64 - hw} ${ny - 3} Z`,
          fill: '#E04F3E',
          stroke: '#8F291D',
          'stroke-width': '2'
        }),
        svgEl('path', {
          d: `M71 ${ny + 3} L78 ${ny + 20} Q72 ${ny + 23} 66 ${ny + 19} L64 ${ny + 4} Z`,
          fill: '#F26B5B',
          stroke: '#8F291D',
          'stroke-width': '2'
        }),
        svgEl('line', { x1: '50', y1: ny, x2: '50', y2: ny + 7, stroke: '#FFD166', 'stroke-width': '2.3' }),
        svgEl('line', { x1: '64', y1: ny + 2, x2: '64', y2: ny + 9, stroke: '#FFD166', 'stroke-width': '2.3' }),
        svgEl('line', { x1: '78', y1: ny, x2: '78', y2: ny + 7, stroke: '#FFD166', 'stroke-width': '2.3' })
      );
      return g;
    }

    if (outfitId === 'bowtie') {
      const ny = a.neckY - 2;
      g.append(
        svgEl('path', { d: `M64 ${ny} L49 ${ny - 8} Q46 ${ny} 49 ${ny + 8} Z`, fill: '#E11D48', stroke: '#881337', 'stroke-width': '1.8' }),
        svgEl('path', { d: `M64 ${ny} L79 ${ny - 8} Q82 ${ny} 79 ${ny + 8} Z`, fill: '#E11D48', stroke: '#881337', 'stroke-width': '1.8' }),
        svgEl('circle', { cx: '64', cy: ny, r: '4.2', fill: '#FB7185', stroke: '#881337', 'stroke-width': '1.8' })
      );
      return g;
    }

    if (outfitId === 'medal') {
      const ny = a.neckY - 3;
      g.append(
        svgEl('path', { d: `M48 ${ny - 4} L64 ${ny + 9} L80 ${ny - 4}`, stroke: '#2563EB', 'stroke-width': '4.2', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('circle', { cx: '64', cy: ny + 14, r: '8.5', fill: '#FBBF24', stroke: '#B45309', 'stroke-width': '2' }),
        svgEl('path', { d: buildRoundedStarPath(64, ny + 14, 5.2, 2.6, 1.0), fill: '#FEF08A' })
      );
      return g;
    }

    if (outfitId === 'astronaut') {
      g.append(
        svgEl('circle', { cx: '64', cy: '60', r: '49', fill: 'rgba(186, 230, 253, 0.14)', stroke: '#E2E8F0', 'stroke-width': '4.5' }),
        svgEl('circle', { cx: '64', cy: '60', r: '49', fill: 'none', stroke: '#64748B', 'stroke-width': '1.5' }),
        svgEl('path', { d: 'M31 36 Q44 22 63 21', stroke: '#FFFFFF', 'stroke-width': '3.5', 'stroke-linecap': 'round', fill: 'none', opacity: '0.78' }),
        svgEl('rect', { x: '44', y: '104', width: '40', height: '8', rx: '4', fill: '#CBD5E1', stroke: '#475569', 'stroke-width': '1.8' })
      );
      return g;
    }

    return null;
  }

  // =========================================================================
  // BỘ DỰNG HÌNH 3D SOFT-CLAY SVG CHO CẢ 6 LINH THÚ × 4 BIỂU CẢM
  // =========================================================================
  // Self-contained GPU 60fps Rigging Stylesheet embedded inside every Mascot SVG (works in Shadow DOM + Pages!)
  const EMBEDDED_RIG_CSS = `
    .tm-rig-shadow {
      transform-origin: 64px 112px;
      animation: tmShadowPulse var(--tm-idle-dur, 3.4s) ease-in-out infinite;
    }
    .tm-rig-actor {
      transform-origin: 64px 96px;
      animation: tmActorFloat var(--tm-idle-dur, 3.4s) ease-in-out infinite;
    }
    .tele-mascot-blaze .tm-rig-actor {
      --tm-idle-dur: 2.35s;
      animation-name: tmBlazePulse;
    }
    .tele-mascot-lumi .tm-rig-actor {
      --tm-idle-dur: 3.1s;
      animation-name: tmLumiFloat;
    }
    .tele-mascot-pomo .tm-rig-actor {
      --tm-idle-dur: 2.65s;
      animation-name: tmPomoBounce;
    }
    .tele-mascot-tako .tm-rig-actor {
      --tm-idle-dur: 3.5s;
      animation-name: tmTakoSway;
    }
    .tele-mascot-boo .tm-rig-actor {
      --tm-idle-dur: 3.8s;
      animation-name: tmBooDrift;
    }
    .tele-expr-sleeping .tm-rig-actor {
      --tm-idle-dur: 4.6s;
      animation-name: tmSleepBreath;
    }
    .tm-rig-eyelid {
      opacity: 0;
      transform: scaleY(0.05);
      transition: transform 68ms ease-out, opacity 45ms linear;
      pointer-events: none;
    }
    svg.is-blinking .tm-rig-eyelid {
      opacity: 1;
      transform: scaleY(1);
    }
    .tm-rig-wave-hand {
      transform-origin: 96px 56px;
      animation: tmWaveHand 0.95s ease-in-out infinite alternate;
    }
    .tm-particle {
      transform-origin: center;
      animation: tmParticleFloat 2.8s ease-in-out infinite;
    }
    .tm-particle.p2 { animation-delay: -0.95s; animation-duration: 3.2s; }
    .tm-particle.p3 { animation-delay: -1.85s; animation-duration: 2.5s; }
    .tm-particle.p4 { animation-delay: -1.35s; animation-duration: 3.0s; }
    .tele-mascot-zzz {
      animation: tmZzzDrift 2.8s ease-in-out infinite;
    }
    svg.is-paused *, svg.is-paused .tm-rig-actor, svg.is-paused .tm-rig-shadow, svg.is-paused .tm-particle {
      animation-play-state: paused !important;
    }
    @keyframes tmActorFloat {
      0%, 100% { transform: translate3d(0, 0px, 0) scale3d(1.015, 0.985, 1); }
      50% { transform: translate3d(0, -4.5px, 0) scale3d(0.988, 1.018, 1); }
    }
    @keyframes tmBlazePulse {
      0%, 100% { transform: translate3d(0, 0px, 0) scale3d(1.02, 0.98, 1); }
      50% { transform: translate3d(0, -4.8px, 0) scale3d(0.975, 1.032, 1); }
    }
    @keyframes tmLumiFloat {
      0%, 100% { transform: translate3d(0, 0.5px, 0) rotate(-1.6deg) scale3d(1.01, 0.99, 1); }
      50% { transform: translate3d(0, -5.2px, 0) rotate(1.8deg) scale3d(0.99, 1.015, 1); }
    }
    @keyframes tmPomoBounce {
      0%, 100% { transform: translate3d(0, 0.5px, 0) scale3d(1.03, 0.97, 1); }
      48% { transform: translate3d(0, -4.4px, 0) scale3d(0.975, 1.028, 1); }
    }
    @keyframes tmTakoSway {
      0%, 100% { transform: translate3d(-1px, 0px, 0) rotate(-1.5deg) scale3d(1.018, 0.984, 1); }
      50% { transform: translate3d(1px, -3.8px, 0) rotate(1.5deg) scale3d(0.985, 1.016, 1); }
    }
    @keyframes tmBooDrift {
      0%, 100% { transform: translate3d(-1.4px, 0.5px, 0) rotate(-2deg); }
      50% { transform: translate3d(1.4px, -5.8px, 0) rotate(2deg); }
    }
    @keyframes tmSleepBreath {
      0%, 100% { transform: translate3d(0, 1px, 0) scale3d(1.025, 0.975, 1); }
      50% { transform: translate3d(0, -1.2px, 0) scale3d(0.985, 1.015, 1); }
    }
    @keyframes tmShadowPulse {
      0%, 100% { transform: scale3d(1.04, 1, 1); opacity: 0.22; }
      50% { transform: scale3d(0.82, 0.86, 1); opacity: 0.11; }
    }
    @keyframes tmWaveHand {
      0% { transform: rotate(-10deg) translate3d(0, 0, 0); }
      100% { transform: rotate(16deg) translate3d(1px, -2px, 0); }
    }
    @keyframes tmParticleFloat {
      0%, 100% { transform: translate3d(0, 2px, 0) scale(0.85); opacity: 0.35; }
      50% { transform: translate3d(0, -6px, 0) scale(1.18); opacity: 0.95; }
    }
    @keyframes tmZzzDrift {
      0%, 100% { transform: translate3d(0, 1px, 0); opacity: 0.55; }
      50% { transform: translate3d(2px, -4px, 0); opacity: 0.98; }
    }
  `;

  function buildAmbientAuraParticles(variant) {
    const g = svgEl('g', { class: `tm-rig-aura tm-aura-${variant}` });
    if (variant === 'blaze') {
      g.append(
        svgEl('circle', { class: 'tm-particle p1', cx: '22', cy: '36', r: '3.2', fill: '#FFE066' }),
        svgEl('circle', { class: 'tm-particle p2', cx: '106', cy: '32', r: '3.6', fill: '#FF922B' }),
        svgEl('circle', { class: 'tm-particle p3', cx: '18', cy: '66', r: '2.4', fill: '#FF6B6B' }),
        svgEl('path', { class: 'tm-particle p4', d: 'M108 62 C110 57 114 58 112 63 C111 66 107 65 108 62 Z', fill: '#FFD43B' })
      );
    } else if (variant === 'lumi') {
      const starMini = (cx, cy, r, cls, col) =>
        svgEl('path', {
          class: `tm-particle ${cls}`,
          d: `M${cx} ${cy - r} L${cx + r * 0.35} ${cy - r * 0.35} L${cx + r} ${cy} L${cx + r * 0.35} ${cy + r * 0.35} L${cx} ${cy + r} L${cx - r * 0.35} ${cy + r * 0.35} L${cx - r} ${cy} L${cx - r * 0.35} ${cy - r * 0.35} Z`,
          fill: col
        });
      g.append(
        starMini(20, 30, 4.6, 'p1', '#FEF08A'),
        starMini(108, 26, 5.2, 'p2', '#FBBF24'),
        starMini(16, 86, 3.8, 'p3', '#FDE047')
      );
    } else if (variant === 'puff') {
      g.append(
        svgEl('circle', { class: 'tm-particle p1', cx: '18', cy: '36', r: '3.4', fill: '#BAE6FD', opacity: '0.85' }),
        svgEl('circle', { class: 'tm-particle p2', cx: '109', cy: '34', r: '2.9', fill: '#FBCFE8', opacity: '0.85' }),
        svgEl('circle', { class: 'tm-particle p3', cx: '98', cy: '20', r: '2.3', fill: '#DDD6FE', opacity: '0.8' })
      );
    } else if (variant === 'pomo') {
      g.append(
        svgEl('circle', { class: 'tm-particle p1', cx: '22', cy: '38', r: '2.9', fill: '#FDBA74' }),
        svgEl('circle', { class: 'tm-particle p2', cx: '104', cy: '34', r: '3.2', fill: '#FCA5A5' }),
        svgEl('circle', { class: 'tm-particle p3', cx: '84', cy: '17', r: '2.3', fill: '#FDE047' })
      );
    } else if (variant === 'tako') {
      g.append(
        svgEl('circle', { class: 'tm-particle p1', cx: '20', cy: '34', r: '3.2', stroke: '#F9A8D4', 'stroke-width': '1.4', fill: 'rgba(255,255,255,0.35)' }),
        svgEl('circle', { class: 'tm-particle p2', cx: '107', cy: '32', r: '2.7', stroke: '#F472B6', 'stroke-width': '1.3', fill: 'rgba(255,255,255,0.3)' }),
        svgEl('circle', { class: 'tm-particle p3', cx: '100', cy: '18', r: '2.0', fill: '#FBCFE8' })
      );
    } else if (variant === 'boo') {
      g.append(
        svgEl('circle', { class: 'tm-particle p1', cx: '20', cy: '40', r: '3.2', fill: '#E9D5FF' }),
        svgEl('circle', { class: 'tm-particle p2', cx: '107', cy: '36', r: '2.8', fill: '#C4B5FD' }),
        svgEl('circle', { class: 'tm-particle p3', cx: '92', cy: '19', r: '2.3', fill: '#F5D0FE' })
      );
    }
    return g;
  }

  function createMascotSvg({ variant = 'puff', expression = 'idle', outfit = 'none', outfitId = '', size = 48, interactive = true } = {}) {
    uidCounter += 1;
    const uid = `tm_${uidCounter}`;
    const v = normalizeVariant(variant);
    const expr = normalizeExpression(expression);
    const effOutfit = (outfit && outfit !== 'none') ? outfit : (outfitId || 'none');
    const meta = MASCOT_CATALOG.find((m) => m.id === v) || MASCOT_CATALOG[0];

    const svg = svgEl('svg', {
      viewBox: '0 0 128 128',
      width: size,
      height: size,
      fill: 'none',
      class: `tele-clay-mascot tele-mascot-${v} tele-expr-${expr}${interactive ? ' is-interactive' : ''}`,
      'data-variant': v,
      'data-expression': expr,
      role: 'img',
      'aria-label': meta.nameVi
    });

    const styleNode = svgEl('style');
    styleNode.textContent = EMBEDDED_RIG_CSS;
    svg.appendChild(styleNode);

    const auraGroup = buildAmbientAuraParticles(v);
    const actorGroup = svgEl('g', { class: 'tm-rig-actor' });

    if (v === 'puff') {
      const defs = svgEl('defs', {}, [
        svgEl('linearGradient', { id: `puffGrad_${uid}`, x1: '14', y1: '18', x2: '114', y2: '106', gradientUnits: 'userSpaceOnUse' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#7ED0FF' }),
          svgEl('stop', { offset: '52%', 'stop-color': '#A9A4FF' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#FF9EC4' })
        ]),
        svgEl('radialGradient', { id: `puffClayHi_${uid}`, cx: '34%', cy: '24%', r: '65%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFFFFF', 'stop-opacity': '0.68' }),
          svgEl('stop', { offset: '58%', 'stop-color': '#FFFFFF', 'stop-opacity': '0.08' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#2B255A', 'stop-opacity': '0.20' })
        ]),
        svgEl('filter', { id: `puffDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.5', 'flood-color': '#1B2246', 'flood-opacity': '0.24' })
        ])
      ]);
      const floorShadow = svgEl('ellipse', { class: 'tm-rig-shadow', cx: '64', cy: '111', rx: '36', ry: '4.8', fill: '#3B346E', opacity: '0.18' });
      const cloudPath = 'M36 96H92C105.8 96 116 86.2 116 73.2C116 61.8 108.1 52.3 97.2 50.1C95.4 37.6 86.2 28.4 74.6 28.4C70.8 28.4 67.3 29.5 64.2 31.4C59.8 24.8 52.4 20.8 44.2 22.2C33.8 24 26.2 33.4 26.2 44.6C26.2 46.5 26.5 48.3 27 50C17.8 52.8 12 61.4 12 71.8C12 85.4 22.6 96 36 96Z';
      const bodyGroup = svgEl('g', { class: 'tm-rig-body', filter: `url(#puffDrop_${uid})` }, [
        svgEl('path', { d: cloudPath, fill: `url(#puffGrad_${uid})` }),
        svgEl('path', { d: cloudPath, fill: `url(#puffClayHi_${uid})` })
      ]);
      const face = buildExpressiveFace({
        variant: 'puff',
        expression: expr,
        leftX: 50.5,
        rightX: 77.5,
        eyeY: 62,
        mouthY: 75,
        hasWhiteSclera: true,
        hasBrows: expr !== 'idle',
        browColor: '#3B346E',
        pupilColor: '#191D33',
        mouthStroke: '#2C2852',
        blushColor: '#FF6EA3',
        lidColor: '#9E9CFF'
      });
      actorGroup.append(bodyGroup, face);
      if (expr === 'wave') {
        actorGroup.append(
          svgEl('g', { class: 'tm-rig-wave-hand' }, [
            svgEl('ellipse', { cx: '108', cy: '48', rx: '9', ry: '7', transform: 'rotate(-28 108 48)', fill: '#C8B8FF', stroke: '#8E84E8', 'stroke-width': '1.5' }),
            buildCheerRays(106, 33, '#818CF8')
          ])
        );
      } else if (expr === 'thinking') {
        actorGroup.append(svgEl('ellipse', { cx: '78', cy: '80', rx: '8.5', ry: '6.5', transform: 'rotate(-16 78 80)', fill: '#D8CCFF', stroke: '#8E84E8', 'stroke-width': '1.4' }));
      } else if (expr === 'sleeping') {
        actorGroup.append(buildSleepZzz(94, 34, '#818CF8'));
      }
      svg.append(defs, floorShadow, auraGroup, actorGroup);
    } else if (v === 'blaze') {
      const defs = svgEl('defs', {}, [
        svgEl('linearGradient', { id: `blazeGrad_${uid}`, x1: '64', y1: '10', x2: '64', y2: '112', gradientUnits: 'userSpaceOnUse' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFB62E' }),
          svgEl('stop', { offset: '52%', 'stop-color': '#FF6F2C' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#EA3838' })
        ]),
        svgEl('radialGradient', { id: `blazeCore_${uid}`, cx: '46%', cy: '62%', r: '48%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFE678', 'stop-opacity': '0.72' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#FF4B4B', 'stop-opacity': '0' })
        ]),
        svgEl('filter', { id: `blazeDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.5', 'flood-color': '#52150C', 'flood-opacity': '0.28' })
        ])
      ]);
      const floorShadow = svgEl('ellipse', { class: 'tm-rig-shadow', cx: '64', cy: '114', rx: '32', ry: '4.6', fill: '#9A2B15', opacity: '0.20' });
      const flamePath = 'M65 12C69.5 26.5 83.5 34.5 86.5 49.5C91.5 44.5 95.2 38.5 95.2 32.5C104.5 42.5 108.5 56.8 106.5 72C104.2 94.2 86.2 110 64 110C41.8 110 22.8 94.2 21.5 71C20.5 54.8 27.8 40.8 36.8 32.8C35.8 39.8 38.8 45.8 43.8 48.8C44.8 32.8 56.8 21.5 65 12Z';
      const bodyGroup = svgEl('g', { class: 'tm-rig-body', filter: `url(#blazeDrop_${uid})` }, [
        svgEl('path', { d: flamePath, fill: `url(#blazeGrad_${uid})` }),
        svgEl('path', { d: flamePath, fill: `url(#blazeCore_${uid})` })
      ]);
      actorGroup.appendChild(bodyGroup);

      if (expr === 'sleeping') {
        const faceSleep = buildExpressiveFace({
          variant: 'blaze',
          expression: 'sleeping',
          leftX: 48,
          rightX: 80,
          eyeY: 64,
          mouthY: 80,
          hasWhiteSclera: false,
          hasBrows: true,
          browColor: '#5C190E',
          mouthStroke: '#4A120D'
        });
        actorGroup.append(faceSleep, buildSleepZzz(94, 34, '#FB923C'));
      } else {
        const shadesY = expr === 'thinking' ? 49 : 52;
        const shadesGroup = svgEl('g', { class: 'tele-mascot-pupil tm-rig-eyes' }, [
          svgEl('rect', { x: '27', y: shadesY, width: '32', height: '20', rx: '6.5', fill: '#161821' }),
          svgEl('rect', { x: '69', y: shadesY, width: '32', height: '20', rx: '6.5', fill: '#161821' }),
          svgEl('rect', { x: '56', y: shadesY + 4.5, width: '16', height: '5.5', rx: '2.5', fill: '#161821' }),
          svgEl('rect', { x: '31', y: shadesY + 3.5, width: '24', height: '13', rx: '4', fill: '#282D3E' }),
          svgEl('rect', { x: '73', y: shadesY + 3.5, width: '24', height: '13', rx: '4', fill: '#282D3E' }),
          svgEl('path', { d: `M34 ${shadesY + 4}H40L36 ${shadesY + 16}H31.5L34 ${shadesY + 4}Z`, fill: '#FFFFFF', opacity: '0.82' }),
          svgEl('path', { d: `M76 ${shadesY + 4}H82L78 ${shadesY + 16}H73.5L76 ${shadesY + 4}Z`, fill: '#FFFFFF', opacity: '0.82' }),
          // Eyelid glint blink on Blaze visor
          svgEl('rect', { class: 'tm-rig-eyelid', x: '30', y: shadesY + 3, width: '26', height: '14', rx: '4', fill: '#FF8A2B', style: `transform-origin: 43px ${shadesY + 3}px;` }),
          svgEl('rect', { class: 'tm-rig-eyelid', x: '72', y: shadesY + 3, width: '26', height: '14', rx: '4', fill: '#FF8A2B', style: `transform-origin: 85px ${shadesY + 3}px;` })
        ]);
        const mouth = expr === 'thinking'
          ? svgEl('path', { class: 'tm-rig-cheeks-mouth', d: 'M58 82 Q64 85 69 80.5', stroke: '#4A120D', 'stroke-width': '3.2', 'stroke-linecap': 'round', fill: 'none' })
          : svgEl('g', { class: 'tm-rig-cheeks-mouth' }, [
              svgEl('ellipse', { cx: '34', cy: '77', rx: '5.5', ry: '3.2', fill: '#FFE066', opacity: '0.36' }),
              svgEl('ellipse', { cx: '94', cy: '77', rx: '5.5', ry: '3.2', fill: '#FFE066', opacity: '0.36' }),
              svgEl('ellipse', { cx: '64', cy: '83', rx: expr === 'wave' ? '6.2' : '4.6', ry: expr === 'wave' ? '6.6' : '5.5', fill: '#4A120D' }),
              svgEl('ellipse', { cx: '64', cy: '85.5', rx: '3.2', ry: '2.5', fill: '#FF7B72' })
            ]);
        actorGroup.append(shadesGroup, mouth);
        if (expr === 'wave') {
          actorGroup.append(
            svgEl('g', { class: 'tm-rig-wave-hand' }, [
              svgEl('ellipse', { cx: '104', cy: '48', rx: '9', ry: '7', transform: 'rotate(-35 104 48)', fill: '#FFB338', stroke: '#C4451C', 'stroke-width': '1.8' }),
              buildCheerRays(105, 32, '#FF8A2B')
            ])
          );
        } else if (expr === 'thinking') {
          actorGroup.append(svgEl('circle', { cx: '77', cy: '86', r: '7.5', fill: '#FFB338', stroke: '#C4451C', 'stroke-width': '1.8' }));
        } else {
          const okHand = svgEl('g', { transform: 'translate(88, 76)', class: 'tele-blaze-ok-hand' }, [
            svgEl('rect', { x: '3.5', y: '-4', width: '4.5', height: '10', rx: '2.2', fill: '#FFC24B', stroke: '#C4451C', 'stroke-width': '1.3' }),
            svgEl('rect', { x: '8.8', y: '-6', width: '4.5', height: '11', rx: '2.2', fill: '#FFC24B', stroke: '#C4451C', 'stroke-width': '1.3' }),
            svgEl('rect', { x: '14', y: '-3.5', width: '4.5', height: '9.5', rx: '2.2', fill: '#FFC24B', stroke: '#C4451C', 'stroke-width': '1.3' }),
            svgEl('circle', { cx: '10.5', cy: '11.5', r: '9.5', fill: '#FFB338', stroke: '#C4451C', 'stroke-width': '2' }),
            svgEl('circle', { cx: '9.5', cy: '11.5', r: '3.6', fill: '#FF6030', stroke: '#8F260F', 'stroke-width': '1.8' })
          ]);
          actorGroup.appendChild(okHand);
        }
      }
      svg.append(defs, floorShadow, auraGroup, actorGroup);
    } else if (v === 'lumi') {
      const defs = svgEl('defs', {}, [
        svgEl('radialGradient', { id: `lumiGrad_${uid}`, cx: '36%', cy: '28%', r: '72%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFE26A' }),
          svgEl('stop', { offset: '52%', 'stop-color': '#FFB830' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#F28C0F' })
        ]),
        svgEl('radialGradient', { id: `lumiRim_${uid}`, cx: '65%', cy: '78%', r: '62%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#D96B00', 'stop-opacity': '0.24' }),
          svgEl('stop', { offset: '70%', 'stop-color': '#D96B00', 'stop-opacity': '0' })
        ]),
        svgEl('radialGradient', { id: `lumiHand_${uid}`, cx: '35%', cy: '30%', r: '70%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFD95A' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#EE8E12' })
        ]),
        svgEl('filter', { id: `lumiDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.2', 'flood-color': '#8A4800', 'flood-opacity': '0.24' })
        ])
      ]);
      const floorShadow = svgEl('ellipse', { class: 'tm-rig-shadow', cx: '64', cy: '112', rx: '31', ry: '4.8', fill: '#B4690E', opacity: '0.18' });
      const bodyGroup = svgEl('g', { class: 'tm-rig-body', filter: `url(#lumiDrop_${uid})` }, [
        svgEl('path', { d: LUMI_STAR_PATH, fill: `url(#lumiGrad_${uid})` }),
        svgEl('path', { d: LUMI_STAR_PATH, fill: `url(#lumiRim_${uid})` })
      ]);
      const face = buildExpressiveFace({
        variant: 'lumi',
        expression: expr,
        leftX: 50,
        rightX: 78,
        eyeY: 57,
        mouthY: 69,
        hasWhiteSclera: true,
        hasBrows: true,
        browColor: '#592814',
        pupilColor: '#2E160B',
        mouthStroke: '#4D2010',
        blushColor: '#FF8A4C',
        lidColor: '#FFC33B'
      });
      const handsGroup = svgEl('g', { filter: `url(#lumiDrop_${uid})` });
      if (expr === 'wave') {
        handsGroup.append(
          svgEl('ellipse', { cx: '27', cy: '76', rx: '9.5', ry: '12', transform: 'rotate(24 27 76)', fill: `url(#lumiHand_${uid})` }),
          svgEl('g', { class: 'tm-rig-wave-hand' }, [
            svgEl('ellipse', { cx: '102', cy: '49', rx: '9.5', ry: '13', transform: 'rotate(-32 102 49)', fill: `url(#lumiHand_${uid})` }),
            buildCheerRays(101, 29, '#FFA41B')
          ])
        );
      } else if (expr === 'thinking') {
        handsGroup.append(
          svgEl('ellipse', { cx: '28', cy: '76', rx: '9', ry: '11.5', transform: 'rotate(20 28 76)', fill: `url(#lumiHand_${uid})` }),
          svgEl('ellipse', { cx: '83', cy: '73', rx: '9', ry: '11.5', transform: 'rotate(-26 83 73)', fill: `url(#lumiHand_${uid})` })
        );
      } else if (expr === 'sleeping') {
        handsGroup.append(
          svgEl('ellipse', { cx: '46', cy: '95', rx: '10.5', ry: '9.5', fill: `url(#lumiHand_${uid})` }),
          svgEl('ellipse', { cx: '82', cy: '95', rx: '10.5', ry: '9.5', fill: `url(#lumiHand_${uid})` }),
          buildSleepZzz(96, 32, '#F59E0B')
        );
      } else {
        handsGroup.append(
          svgEl('ellipse', { cx: '28', cy: '74', rx: '9.5', ry: '12.5', transform: 'rotate(22 28 74)', fill: `url(#lumiHand_${uid})` }),
          svgEl('ellipse', { cx: '99', cy: '71', rx: '9.5', ry: '12.5', transform: 'rotate(-18 99 71)', fill: `url(#lumiHand_${uid})` })
        );
      }
      actorGroup.append(bodyGroup, face, handsGroup);
      svg.append(defs, floorShadow, auraGroup, actorGroup);
    } else if (v === 'tako') {
      const defs = svgEl('defs', {}, [
        svgEl('radialGradient', { id: `takoGrad_${uid}`, cx: '36%', cy: '25%', r: '72%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFC8DC' }),
          svgEl('stop', { offset: '55%', 'stop-color': '#FF9BB8' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#EA638C' })
        ]),
        svgEl('radialGradient', { id: `takoTent_${uid}`, cx: '40%', cy: '30%', r: '72%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFB4CB' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#DF5680' })
        ]),
        svgEl('filter', { id: `takoDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.2', 'flood-color': '#7A2042', 'flood-opacity': '0.23' })
        ])
      ]);
      const floorShadow = svgEl('ellipse', { class: 'tm-rig-shadow', cx: '64', cy: '111', rx: '39', ry: '5.2', fill: '#882448', opacity: '0.17' });
      const headOffsetY = expr === 'sleeping' ? 4 : 0;
      const backTentacles = svgEl('g', { filter: `url(#takoDrop_${uid})` }, [
        svgEl('ellipse', { cx: '26', cy: 93 + headOffsetY * 0.5, rx: '13', ry: '9.5', transform: `rotate(-22 26 ${93 + headOffsetY * 0.5})`, fill: `url(#takoTent_${uid})` }),
        expr === 'wave'
          ? svgEl('g', { class: 'tm-rig-wave-hand' }, [
              svgEl('ellipse', { cx: '103', cy: '63', rx: '9.5', ry: '15.5', transform: 'rotate(28 103 63)', fill: `url(#takoTent_${uid})` }),
              buildCheerRays(103, 41, '#F47296')
            ])
          : svgEl('ellipse', { cx: '102', cy: 93 + headOffsetY * 0.5, rx: '13', ry: '9.5', transform: `rotate(22 102 ${93 + headOffsetY * 0.5})`, fill: `url(#takoTent_${uid})` })
      ]);
      const headGroup = svgEl('g', { class: 'tm-rig-body', filter: `url(#takoDrop_${uid})` }, [
        svgEl('path', {
          d: `M24 ${64 + headOffsetY} C24 ${35 + headOffsetY} 41 ${20 + headOffsetY} 64 ${20 + headOffsetY} C87 ${20 + headOffsetY} 104 ${35 + headOffsetY} 104 ${64 + headOffsetY} C104 ${85 + headOffsetY} 88 ${96 + headOffsetY} 64 ${96 + headOffsetY} C40 ${96 + headOffsetY} 24 ${85 + headOffsetY} 24 ${64 + headOffsetY} Z`,
          fill: `url(#takoGrad_${uid})`
        })
      ]);
      const frontTentacles = svgEl('g', { filter: `url(#takoDrop_${uid})` }, [
        svgEl('ellipse', { cx: '41', cy: 99 + headOffsetY * 0.4, rx: '11.5', ry: '10.5', transform: `rotate(-12 41 ${99 + headOffsetY * 0.4})`, fill: `url(#takoTent_${uid})` }),
        svgEl('ellipse', { cx: '64', cy: 101 + headOffsetY * 0.4, rx: '11', ry: '10.5', fill: `url(#takoTent_${uid})` }),
        svgEl('ellipse', { cx: '87', cy: 99 + headOffsetY * 0.4, rx: '11.5', ry: '10.5', transform: `rotate(12 87 ${99 + headOffsetY * 0.4})`, fill: `url(#takoTent_${uid})` })
      ]);
      const face = buildExpressiveFace({
        variant: 'tako',
        expression: expr,
        leftX: 49.5,
        rightX: 78.5,
        eyeY: 57 + headOffsetY,
        mouthY: 71 + headOffsetY,
        hasWhiteSclera: true,
        hasBrows: true,
        browColor: '#4A1F28',
        pupilColor: '#2E1419',
        mouthStroke: '#4A1F28',
        blushColor: '#FF5C8D',
        lidColor: '#FFA3BF'
      });
      actorGroup.append(backTentacles, headGroup, frontTentacles, face);
      if (expr === 'sleeping') actorGroup.appendChild(buildSleepZzz(95, 32, '#F472B6'));
      svg.append(defs, floorShadow, auraGroup, actorGroup);
    } else if (v === 'pomo') {
      const defs = svgEl('defs', {}, [
        svgEl('radialGradient', { id: `pomoGrad_${uid}`, cx: '35%', cy: '26%', r: '72%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FF8566' }),
          svgEl('stop', { offset: '52%', 'stop-color': '#FF5533' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#D62F1D' })
        ]),
        svgEl('radialGradient', { id: `pomoLimb_${uid}`, cx: '35%', cy: '30%', r: '70%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FF7757' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#CC2B19' })
        ]),
        svgEl('filter', { id: `pomoDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.2', 'flood-color': '#6E1409', 'flood-opacity': '0.25' })
        ])
      ]);
      const floorShadow = svgEl('ellipse', { class: 'tm-rig-shadow', cx: '64', cy: '113', rx: '30', ry: '4.6', fill: '#7A1A0E', opacity: '0.18' });
      const feetGroup = expr === 'sleeping'
        ? svgEl('g', { filter: `url(#pomoDrop_${uid})` }, [
            svgEl('ellipse', { cx: '48', cy: '104', rx: '10', ry: '8', fill: `url(#pomoLimb_${uid})` }),
            svgEl('ellipse', { cx: '82', cy: '103', rx: '10', ry: '8', fill: `url(#pomoLimb_${uid})` })
          ])
        : svgEl('g', { filter: `url(#pomoDrop_${uid})` }, [
            svgEl('ellipse', { cx: '48', cy: '105', rx: '11', ry: '6.8', fill: `url(#pomoLimb_${uid})` }),
            svgEl('ellipse', { cx: '80', cy: '105', rx: '11', ry: '6.8', fill: `url(#pomoLimb_${uid})` })
          ]);
      const beanBodyPath = 'M64 16 C75 16 79 23 73 28 C89 33 100 51 100 72 C100 92 85 103 64 103 C43 103 28 92 28 72 C28 49 43 22 64 16 Z';
      const bodyGroup = svgEl('g', { class: 'tm-rig-body', filter: `url(#pomoDrop_${uid})` }, [
        svgEl('path', { d: beanBodyPath, fill: `url(#pomoGrad_${uid})` }),
        svgEl('path', {
          d: 'M57 22 C59 13 73 12 75 20 C76 25 69 28 64 26',
          fill: `url(#pomoGrad_${uid})`,
          stroke: '#C82B19',
          'stroke-width': '1.4',
          'stroke-linecap': 'round'
        })
      ]);
      const face = buildExpressiveFace({
        variant: 'pomo',
        expression: expr,
        leftX: 50,
        rightX: 78,
        eyeY: 57,
        mouthY: 71,
        hasWhiteSclera: true,
        hasBrows: true,
        browColor: '#4A1810',
        pupilColor: '#2B100B',
        mouthStroke: '#4A1810',
        blushColor: '#FF9776',
        lidColor: '#FF6242'
      });
      const armsGroup = svgEl('g', { filter: `url(#pomoDrop_${uid})` });
      if (expr === 'wave') {
        armsGroup.append(
          svgEl('ellipse', { cx: '26', cy: '77', rx: '7.5', ry: '12', transform: 'rotate(26 26 77)', fill: `url(#pomoLimb_${uid})` }),
          svgEl('g', { class: 'tm-rig-wave-hand' }, [
            svgEl('ellipse', { cx: '101', cy: '53', rx: '8', ry: '13.5', transform: 'rotate(30 101 53)', fill: `url(#pomoLimb_${uid})` }),
            buildCheerRays(102, 33, '#FF5533')
          ])
        );
      } else if (expr === 'thinking') {
        armsGroup.append(
          svgEl('ellipse', { cx: '27', cy: '78', rx: '7.2', ry: '11.5', transform: 'rotate(18 27 78)', fill: `url(#pomoLimb_${uid})` }),
          svgEl('ellipse', { cx: '83', cy: '73', rx: '8.2', ry: '11.5', transform: 'rotate(-25 83 73)', fill: `url(#pomoLimb_${uid})` })
        );
      } else if (expr === 'sleeping') {
        armsGroup.append(
          svgEl('ellipse', { cx: '46', cy: '86', rx: '11', ry: '7.5', transform: 'rotate(24 46 86)', fill: `url(#pomoLimb_${uid})` }),
          svgEl('ellipse', { cx: '80', cy: '86', rx: '11', ry: '7.5', transform: 'rotate(-24 80 86)', fill: `url(#pomoLimb_${uid})` }),
          buildSleepZzz(95, 32, '#FB7185')
        );
      } else {
        armsGroup.append(
          svgEl('ellipse', { cx: '36', cy: '75', rx: '11.5', ry: '8.5', transform: 'rotate(-20 36 75)', fill: `url(#pomoLimb_${uid})` }),
          svgEl('ellipse', { cx: '99', cy: '78', rx: '7.2', ry: '12', transform: 'rotate(-12 99 78)', fill: `url(#pomoLimb_${uid})` })
        );
      }
      actorGroup.append(feetGroup, bodyGroup, face, armsGroup);
      svg.append(defs, floorShadow, auraGroup, actorGroup);
    } else if (v === 'boo') {
      const defs = svgEl('defs', {}, [
        svgEl('radialGradient', { id: `booGrad_${uid}`, cx: '35%', cy: '24%', r: '74%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#E5DAFF' }),
          svgEl('stop', { offset: '54%', 'stop-color': '#C5B1FF' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#987EF2' })
        ]),
        svgEl('radialGradient', { id: `booHand_${uid}`, cx: '35%', cy: '30%', r: '70%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#DFD2FF' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#9E84F5' })
        ]),
        svgEl('filter', { id: `booDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '6', stdDeviation: '4.5', 'flood-color': '#3B2678', 'flood-opacity': '0.22' })
        ])
      ]);
      const hoverShadow = svgEl('ellipse', { class: 'tm-rig-shadow', cx: '64', cy: '113', rx: '28', ry: '4.2', fill: '#5B429E', opacity: '0.18' });
      const ghostPath = 'M25 63 C25 35 41 19 64 19 C87 19 103 35 103 63 C103 77 105 88 101 94 C97 99 90 94 85 98 C80 102 74 106 68 102 C64 99 60 105 53 105 C46 105 43 98 37 97 C30 96 24 94 23 87 C22 80 25 72 25 63 Z';
      const bodyGroup = svgEl('g', { class: 'tm-rig-body', filter: `url(#booDrop_${uid})` }, [
        svgEl('path', { d: ghostPath, fill: `url(#booGrad_${uid})` })
      ]);
      const face = buildExpressiveFace({
        variant: 'boo',
        expression: expr,
        leftX: 49,
        rightX: 79,
        eyeY: 56,
        mouthY: 66,
        hasWhiteSclera: false,
        hasBrows: false,
        pupilColor: '#321E29',
        mouthStroke: '#321E29',
        blushColor: '#E8A8FF',
        lidColor: '#C5B1FF'
      });
      const handsGroup = svgEl('g', { filter: `url(#booDrop_${uid})` });
      if (expr === 'wave') {
        handsGroup.append(
          svgEl('ellipse', { cx: '26', cy: '74', rx: '9', ry: '11.5', transform: 'rotate(28 26 74)', fill: `url(#booHand_${uid})` }),
          svgEl('g', { class: 'tm-rig-wave-hand' }, [
            svgEl('ellipse', { cx: '102', cy: '52', rx: '9', ry: '12.5', transform: 'rotate(-26 102 52)', fill: `url(#booHand_${uid})` }),
            buildCheerRays(101, 32, '#B399FF')
          ])
        );
      } else if (expr === 'thinking') {
        handsGroup.append(
          svgEl('ellipse', { cx: '28', cy: '78', rx: '8.8', ry: '11', transform: 'rotate(24 28 78)', fill: `url(#booHand_${uid})` }),
          svgEl('ellipse', { cx: '89', cy: '73', rx: '8.8', ry: '11', transform: 'rotate(-24 89 73)', fill: `url(#booHand_${uid})` })
        );
      } else if (expr === 'sleeping') {
        handsGroup.append(
          svgEl('ellipse', { cx: '35', cy: '75', rx: '9.5', ry: '10.5', transform: 'rotate(-18 35 75)', fill: `url(#booHand_${uid})` }),
          svgEl('ellipse', { cx: '86', cy: '77', rx: '9.5', ry: '10.5', transform: 'rotate(18 86 77)', fill: `url(#booHand_${uid})` }),
          buildSleepZzz(95, 31, '#A78BFA')
        );
      } else {
        handsGroup.append(
          svgEl('ellipse', { cx: '35', cy: '76', rx: '9.5', ry: '11.5', transform: 'rotate(-22 35 76)', fill: `url(#booHand_${uid})` }),
          svgEl('ellipse', { cx: '89', cy: '73', rx: '9.5', ry: '11.5', transform: 'rotate(22 89 73)', fill: `url(#booHand_${uid})` })
        );
      }
      actorGroup.append(bodyGroup, face, handsGroup);
      svg.append(defs, hoverShadow, auraGroup, actorGroup);
    }

    const outfitNode = buildOutfitLayer(effOutfit, v, uid);
    if (outfitNode) actorGroup.appendChild(outfitNode);

    return svg;
  }

  // =========================================================================
  // 3-TIER 60FPS SPRING PHYSICS EYE-TRACKING, BLINKING, SPARKLES & CONTEXT FX
  // =========================================================================
  const trackedMounts = new Set();
  let pointerTarget = { x: 0.5, y: 0.5 };
  let pointerCurrent = { x: 0.5, y: 0.5 };
  let pointerVel = { x: 0, y: 0 };
  let rafId = 0;
  let blinkIntervalId = 0;
  let listenersAttached = false;

  function prefersReducedMotion() {
    try {
      return Boolean(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch {
      return false;
    }
  }

  function stepEyeTracking() {
    rafId = 0;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (trackedMounts.size === 0 || prefersReducedMotion()) return;

    // Damped spring physics for smooth pupil gaze tracking
    const stiffness = 0.14;
    const damping = 0.72;
    pointerVel.x = (pointerVel.x + (pointerTarget.x - pointerCurrent.x) * stiffness) * damping;
    pointerVel.y = (pointerVel.y + (pointerTarget.y - pointerCurrent.y) * stiffness) * damping;
    pointerCurrent.x += pointerVel.x;
    pointerCurrent.y += pointerVel.y;

    const winW = Math.max(1, root.innerWidth || 1280);
    const winH = Math.max(1, root.innerHeight || 800);

    for (const entry of Array.from(trackedMounts)) {
      if (!entry.el || !entry.el.isConnected) {
        trackedMounts.delete(entry);
        continue;
      }
      if (entry.expression === 'sleeping') continue;
      const rect = entry.el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const cx = (rect.left + rect.width * 0.5) / winW;
      const cy = (rect.top + rect.height * 0.5) / winH;
      const dist = Math.hypot((pointerCurrent.x - cx) * winW, (pointerCurrent.y - cy) * winH);
      const proximityBoost = dist < 260 ? 1.18 : 0.9;
      const maxShiftX = entry.variant === 'blaze' ? 2.6 : 4.2;
      const maxShiftY = entry.variant === 'blaze' ? 2.0 : 3.5;
      const ox = Math.max(-maxShiftX, Math.min(maxShiftX, (pointerCurrent.x - cx) * 12 * proximityBoost));
      const oy = Math.max(-maxShiftY, Math.min(maxShiftY, (pointerCurrent.y - cy) * 11 * proximityBoost));
      const pupils = entry.el.querySelectorAll('.tele-mascot-pupil');
      pupils.forEach((p) => {
        p.style.transform = `translate3d(${ox.toFixed(2)}px, ${oy.toFixed(2)}px, 0)`;
      });
    }

    if (Math.abs(pointerTarget.x - pointerCurrent.x) > 0.001 || Math.abs(pointerTarget.y - pointerCurrent.y) > 0.001 || Math.abs(pointerVel.x) > 0.0006 || Math.abs(pointerVel.y) > 0.0006) {
      rafId = root.requestAnimationFrame(stepEyeTracking);
    }
  }

  function runNaturalBlinkCycle() {
    if (typeof document !== 'undefined' && document.hidden) return;
    if (prefersReducedMotion() || trackedMounts.size === 0) return;
    const now = Date.now();
    for (const entry of Array.from(trackedMounts)) {
      if (!entry.el || !entry.el.isConnected) {
        trackedMounts.delete(entry);
        continue;
      }
      if (entry.expression === 'sleeping') continue;
      if (now >= (entry.nextBlinkAt || 0)) {
        entry.nextBlinkAt = now + 3000 + Math.random() * 3200;
        entry.el.classList.add('is-blinking');
        setTimeout(() => {
          entry.el?.classList?.remove('is-blinking');
          // 18% chance of cute natural double-blink
          if (Math.random() < 0.18) {
            setTimeout(() => {
              entry.el?.classList?.add('is-blinking');
              setTimeout(() => entry.el?.classList?.remove('is-blinking'), 105);
            }, 125);
          }
        }, 115);
      }
    }
  }

  function ensurePointerListeners() {
    if (listenersAttached || typeof window === 'undefined') return;
    listenersAttached = true;
    window.addEventListener(
      'pointermove',
      (e) => {
        if (trackedMounts.size === 0 || prefersReducedMotion() || (typeof document !== 'undefined' && document.hidden)) return;
        pointerTarget.x = e.clientX / Math.max(1, window.innerWidth || 1);
        pointerTarget.y = e.clientY / Math.max(1, window.innerHeight || 1);
        if (!rafId) rafId = window.requestAnimationFrame(stepEyeTracking);
      },
      { passive: true }
    );

    if (!blinkIntervalId) {
      blinkIntervalId = window.setInterval(runNaturalBlinkCycle, 420);
    }

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        const hidden = document.hidden;
        for (const entry of trackedMounts) {
          if (entry.el) entry.el.classList.toggle('is-paused', hidden);
        }
        if (hidden && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      });
    }
  }

  function spawnMascotSparkleBurst(targetEl, variant = 'puff') {
    if (!targetEl || prefersReducedMotion() || typeof document === 'undefined') return;
    const svg = targetEl.tagName?.toLowerCase() === 'svg' ? targetEl : targetEl.querySelector?.('svg');
    if (!svg) return;
    const colorsByVar = {
      puff: ['#7ED0FF', '#C4B5FD', '#F9A8D4', '#FDE047'],
      blaze: ['#FFE066', '#FF922B', '#FF6B6B', '#FBBF24'],
      lumi: ['#FEF08A', '#FBBF24', '#38BDF8', '#F472B6'],
      pomo: ['#FCA5A5', '#FB923C', '#FDE047', '#4ADE80'],
      tako: ['#F9A8D4', '#F472B6', '#BAE6FD', '#FDE047'],
      boo: ['#E9D5FF', '#C084FC', '#F472B6', '#FDE047']
    };
    const palette = colorsByVar[normalizeVariant(variant)] || colorsByVar.puff;
    const burstGroup = svgEl('g', { class: 'tm-click-burst', 'pointer-events': 'none' });
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.3);
      const dist = 34 + Math.random() * 18;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 6;
      const dot = svgEl('circle', {
        cx: '64',
        cy: '62',
        r: String((2.4 + Math.random() * 2.0).toFixed(1)),
        fill: palette[i % palette.length]
      });
      burstGroup.appendChild(dot);
      try {
        dot.animate(
          [
            { transform: 'translate3d(0, 0, 0) scale(0.4)', opacity: 1 },
            { transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(1.25)`, opacity: 0.9, offset: 0.55 },
            { transform: `translate3d(${(tx * 1.25).toFixed(1)}px, ${(ty * 1.25 + 6).toFixed(1)}px, 0) scale(0.1)`, opacity: 0 }
          ],
          { duration: 540, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
        );
      } catch {}
    }
    svg.appendChild(burstGroup);
    setTimeout(() => burstGroup.remove(), 580);
  }

  function triggerSquishBounce(containerEl, variant = 'puff', withSound = true) {
    if (!containerEl) return;
    const v = typeof variant === 'boolean' ? (variant ? 'blaze' : 'puff') : normalizeVariant(variant);
    if (withSound) playClayBounceSound(v);
    spawnMascotSparkleBurst(containerEl, v);
    if (prefersReducedMotion()) return;
    try {
      containerEl.animate(
        [
          { transform: 'scale3d(1, 1, 1) translate3d(0, 0, 0) rotate(0deg)' },
          { transform: 'scale3d(1.17, 0.83, 1) translate3d(0, 3px, 0) rotate(-4deg)', offset: 0.22 },
          { transform: 'scale3d(0.91, 1.13, 1) translate3d(0, -8px, 0) rotate(7deg)', offset: 0.50 },
          { transform: 'scale3d(1.04, 0.97, 1) translate3d(0, 1px, 0) rotate(-2deg)', offset: 0.78 },
          { transform: 'scale3d(1, 1, 1) translate3d(0, 0, 0) rotate(0deg)' }
        ],
        {
          duration: 500,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
        }
      );
    } catch {}
  }

  function setDragVelocityTilt(containerEl, velocityX = 0, velocityY = 0) {
    if (!containerEl || prefersReducedMotion()) return;
    const svg = containerEl.tagName?.toLowerCase() === 'svg' ? containerEl : containerEl.querySelector?.('svg');
    const target = svg || containerEl;
    const angle = Math.max(-22, Math.min(22, velocityX * 1.15));
    const lift = Math.max(-6, Math.min(6, velocityY * 0.35));
    target.style.transition = (velocityX === 0 && velocityY === 0)
      ? 'transform 340ms cubic-bezier(0.22, 1.25, 0.36, 1)'
      : 'transform 45ms linear';
    target.style.transform = (velocityX === 0 && velocityY === 0)
      ? ''
      : `rotate(${angle.toFixed(1)}deg) translate3d(0, ${lift.toFixed(1)}px, 0) scale(1.06)`;
  }

  function setComboTempo(containerEl, { wpm = 0, combo = 0 } = {}) {
    if (!containerEl) return;
    const svg = containerEl.tagName?.toLowerCase() === 'svg' ? containerEl : containerEl.querySelector?.('svg');
    if (!svg) return;
    const actor = svg.querySelector('.tm-rig-actor');
    if (!actor) return;
    const intensity = Math.min(1, Math.max((Number(wpm) || 0) / 85, (Number(combo) || 0) / 45));
    const durSec = Math.max(0.75, 2.8 - intensity * 1.95);
    actor.style.setProperty('--tm-idle-dur', `${durSec.toFixed(2)}s`);
  }

  function triggerEvolutionBurst(containerEl) {
    if (!containerEl || prefersReducedMotion()) return;
    spawnMascotSparkleBurst(containerEl, 'blaze');
    try {
      containerEl.animate(
        [
          { transform: 'scale(0.75) rotate(-14deg)', filter: 'brightness(1.9) drop-shadow(0 0 18px #FF922B)' },
          { transform: 'scale(1.25) rotate(10deg)', filter: 'brightness(1.5) drop-shadow(0 0 24px #FFD43B)', offset: 0.45 },
          { transform: 'scale(1) rotate(0deg)', filter: 'brightness(1) drop-shadow(0 0 0px transparent)' }
        ],
        { duration: 680, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    } catch {}
  }

  const EXPRESSION_ORDER = ['idle', 'wave', 'thinking', 'sleeping'];

  function mountMascot(
    container,
    {
      variant = 'puff',
      expression = 'idle',
      outfit = 'none',
      outfitId = '',
      size = 44,
      eyeFollow = true,
      bounceOnClick = true,
      soundOnClick = true,
      cycleExpressionOnClick = true
    } = {}
  ) {
    if (!container) return null;
    ensurePointerListeners();
    const v = normalizeVariant(variant);
    const effOutfit = (outfit && outfit !== 'none') ? outfit : (outfitId || 'none');
    let curExpr = normalizeExpression(expression);

    const renderInto = (exprToRender) => {
      const svg = createMascotSvg({ variant: v, expression: exprToRender, outfit: effOutfit, size, interactive: true });
      svg.style.display = 'block';
      svg.style.willChange = 'transform';
      svg.style.cursor = bounceOnClick ? 'pointer' : 'grab';
      svg.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';

      for (const item of Array.from(trackedMounts)) {
        if (item.container === container) trackedMounts.delete(item);
      }
      container.replaceChildren(svg);
      trackedMounts.add({
        container,
        el: svg,
        variant: v,
        expression: exprToRender,
        eyeFollow: Boolean(eyeFollow),
        nextBlinkAt: Date.now() + 1400 + Math.random() * 3400
      });

      // Tier 2 Hover welcoming tilt
      svg.addEventListener('pointerenter', () => {
        if (prefersReducedMotion()) return;
        svg.style.transform = 'translate3d(0, -2px, 0) rotate(-5deg) scale(1.05)';
      });
      svg.addEventListener('pointerleave', () => {
        svg.style.transform = '';
      });

      if (bounceOnClick) {
        svg.addEventListener('click', (e) => {
          e.stopPropagation();
          if (cycleExpressionOnClick) {
            const nextIdx = (EXPRESSION_ORDER.indexOf(curExpr) + 1) % EXPRESSION_ORDER.length;
            curExpr = EXPRESSION_ORDER[nextIdx];
            const nextSvg = renderInto(curExpr);
            triggerSquishBounce(nextSvg, v, soundOnClick);
          } else {
            triggerSquishBounce(svg, v, soundOnClick);
          }
        });
      }
      return svg;
    };

    return renderInto(curExpr);
  }

  function getUnlockedOutfits() {
    return WARDROBE_OUTFITS.map((item) => ({
      ...item,
      xpRequired: 0,
      unlocked: true
    }));
  }


  // =========================================================================
  // LIVING COMPANION 2.0 — 24/7 CURSOR PET LERP, CLICK SPARKS & ROAMING STAGE
  // =========================================================================
  const COMPANION_POS_KEY = 'teleCompanionStagePosV1';
  const IDLE_SLEEP_MS = 90000;

  const MASCOT_ACCENT_HEX = {
    puff: '#7C9BFF',
    blaze: '#FF6B35',
    lumi: '#FFB830',
    tako: '#F47296',
    pomo: '#FF5A36',
    boo: '#A58BFF'
  };

  const TIME_OF_DAY_QUOTES_VI = {
    morning: [
      'Chào buổi sáng! Khởi động 10 thẻ từ vựng đầu ngày cho não bừng sáng nhé ☀️',
      'Buổi sáng trí nhớ sắc bén nhất đó — nghe 1 bài Shadowing ngắn thôi nào!',
      'Một ngụm nước ấm rồi mình cùng chinh phục mục tiêu hôm nay nhé!'
    ],
    afternoon: [
      'Buổi chiều dịu nắng rồi, làm vài câu Nghe chép để giữ nhịp tập trung nào 🎧',
      'Đừng quên chớp mắt thư giãn 20 giây rồi mình lướt tiếp bộ thẻ nhé!',
      'Mỗi ngày tích lũy 15 phút đều đặn còn mạnh hơn học dồn cả tuần đó!'
    ],
    evening: [
      'Giờ vàng tập trung buổi tối! Ôn nhẹ Sổ lỗi 3 phút là nhớ sâu cực kỳ ✨',
      'Không gian tối yên tĩnh thế này luyện phát âm IPA hay đọc truyện song ngữ là hết ý!',
      'Bạn đang giữ nhịp học rất tuyệt — cố thêm vài thẻ nữa để trọn vẹn hôm nay nhé!'
    ],
    lateNight: [
      'Khuya rồi đó cú đêm ơi 🌙 Học nốt câu này rồi nghỉ ngơi giữ sức khỏe nhé!',
      'Boo & các linh thú nhắc nhẹ: ngủ đủ giấc giúp não bộ ghi nhớ từ vựng gấp đôi đó 💜',
      'Sau 23h rồi, đừng thức quá khuya nha — ngày mai mình lại đồng hành tiếp!'
    ]
  };

  const LANG_CHEER_QUOTES = {
    en: [
      'Keep going! Small daily steps build fluent English 💬',
      'Mẹo nhỏ: Đọc to cả cụm Collocation giúp phản xạ tiếng Anh tự nhiên hơn hẳn!',
      'You’re doing awesome! Chuỗi phản xạ tiếng Anh hôm nay rất mượt!'
    ],
    zh: [
      '加油！(Jiāyóu!) Chú ý thanh điệu Pinyin khi nhại theo giọng đọc nhé 🏮',
      'Mẹo HSK: Học chữ Hán qua cụm từ ghép 2 chữ giúp nhớ mặt chữ nhanh gấp đôi!',
      '太棒了！Nhịp nghe tiếng Trung của bạn ngày càng chuẩn rồi đó!'
    ],
    ko: [
      '화이팅! (Hwaiting!) Chú ý quy tắc nối âm tiếng Hàn khi luyện Shadowing nhé 🌸',
      'Mẹo TOPIK: Ghi nhớ đuôi câu theo ngữ cảnh hội thoại giúp nói tự nhiên hơn!',
      '잘했어요! Phản xạ từ vựng tiếng Hàn của bạn tiến bộ rõ rệt!'
    ],
    de: [
      'Super gemacht! Nhớ học danh từ tiếng Đức kèm luôn mạo từ der / die / das nhé 🇩🇪',
      'Mẹo Goethe: Chú ý vị trí động từ ở cuối mệnh đề phụ khi đặt câu!',
      'Weiter so! Phát âm tiếng Đức của bạn ngày càng chắc chắn!'
    ],
    ja: [
      '頑張って！(Ganbatte!) Nghe kỹ trường âm và âm ngắt tiếng Nhật nhé ⛩️',
      'Mẹo JLPT: Đọc song ngữ kèm Furigana giúp nhớ Kanji tự nhiên không bị ngợp!',
      'すごい！(Sugoi!) Chuỗi ghi nhớ từ vựng tiếng Nhật quá ấn tượng!'
    ]
  };

  const REACTION_QUOTES = {
    correct_streak: [
      '🔥 Chuỗi đúng liên tiếp! Phản xạ của bạn đang vào guồng cực đỉnh!',
      '✨ Xuất sắc! Não bộ đang kết nối từ vựng siêu nhanh!',
      '🌟 Tuyệt vời! Cứ giữ nhịp độ tập trung này nhé!'
    ],
    xp_level: [
      '🎉 Tăng điểm XP rực rỡ! Thêm một cột mốc mới trên hành trình đa ngôn ngữ!',
      '🏆 Cấp độ tiến bộ vượt bậc! Linh thú tự hào về bạn lắm!'
    ],
    mistake: [
      'Không sao đâu! Nhầm một lần rồi lưu vào Sổ lỗi chính là cách nhớ lâu nhất 💡',
      'Bình tĩnh nhé, mình nghe chậm lại 0.75x một lượt là bắt được âm ngay!',
      'Sai ở đây thì vào phòng thi sẽ không bao giờ sai lại nữa — cố lên nào!'
    ],
    pomo_study: [
      '👓 Bắt đầu phiên Tập trung! Mình đeo kính học bài cùng bạn đây!',
      '📚 Vào hiệp học mới rồi — tắt xao nhãng và bứt tốc nhẹ nhàng nhé!'
    ],
    pomo_rest: [
      '☕ Hết hiệp học rồi! Vươn vai, uống ngụm nước và nhìn xa thư giãn mắt 20 giây nhé!',
      '🌿 Nghỉ giải lao thôi! Đôi mắt và trí não xứng đáng được nạp lại năng lượng!'
    ],
    wake_up: [
      'Á! Mình dậy rồi đây 👋 Sẵn sàng học tiếp cùng bạn ngay!',
      'Chào mừng quay lại bàn học! Mình vừa chợp mắt chút xíu thôi hihi ✨'
    ]
  };

  function pickRandom(arr) {
    if (!Array.isArray(arr) || !arr.length) return '';
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function getDaypartKey() {
    const hr = new Date().getHours();
    if (hr >= 23 || hr < 5) return 'lateNight';
    if (hr < 12) return 'morning';
    if (hr < 18) return 'afternoon';
    return 'evening';
  }

  function createDom(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null) continue;
      if (k === 'className') node.className = String(v);
      else if (k === 'text') node.textContent = String(v);
      else if (k.startsWith('on') && typeof v === 'function') {
        node.addEventListener(k.slice(2).toLowerCase(), v);
      } else {
        node.setAttribute(k, String(v));
      }
    }
    const list = Array.isArray(children) ? children : [children];
    list.filter(Boolean).forEach((ch) => {
      if (typeof ch === 'string') node.appendChild(document.createTextNode(ch));
      else if (ch && ch.nodeType) node.appendChild(ch);
    });
    return node;
  }

  const Companion = (() => {
    let initialized = false;
    let state = {
      variant: 'puff',
      outfit: 'none',
      tempOutfit: '',
      expression: 'idle',
      companionMode: 'full', // 'full' | 'docked' | 'minimal'
      cursorPetEnabled: true,
      studyLang: 'en',
      minimized: false,
      audioPlaying: false,
      isSleeping: false,
      menuOpen: false,
      correctStreak: 0
    };

    let callbacks = {
      onDeskPatch: null,
      getStudyLang: null
    };

    // Tier 1: Cursor Pet LERP state
    let cursorPetEl = null;
    let cursorPetInner = null;
    let cursorRenderedSig = '';
    let cursorHoverInteractive = false;
    let cursorRafId = 0;
    let cursorPos = { x: -120, y: -120, targetX: -120, targetY: -120, tilt: 0, initialized: false };

    // Tier 2: Companion Stage state
    let stageEl = null;
    let roamTrackEl = null;
    let pedestalEl = null;
    let actorSlotEl = null;
    let bubbleEl = null;
    let popoverEl = null;
    let stageRenderedSig = '';
    let bubbleHideTimer = 0;
    let lastAutoBubbleTs = 0;
    let lastActivityTs = Date.now();
    let idleCheckTimer = 0;
    let roamTimer = 0;
    let typingKeyTimestamps = [];

    function loadStagePos() {
      try {
        const raw = localStorage.getItem(COMPANION_POS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') return parsed;
        }
      } catch {}
      return null;
    }

    function saveStagePos(posObj) {
      try {
        localStorage.setItem(COMPANION_POS_KEY, JSON.stringify(posObj));
      } catch {}
    }

    function isFinePointerDesktop() {
      if (typeof window === 'undefined' || prefersReducedMotion()) return false;
      if ((window.innerWidth || 1280) <= 900) return false;
      return Boolean(window.matchMedia?.('(pointer: fine)')?.matches);
    }

    function shouldShowCursorPet() {
      return (
        state.companionMode === 'full' &&
        state.cursorPetEnabled !== false &&
        isFinePointerDesktop()
      );
    }

    function shouldShowStage() {
      return state.companionMode !== 'minimal';
    }

    // ---- TIER 1: CURSOR PET LERP & CLICK FIREWORKS ----
    function ensureCursorPetDom() {
      if (typeof document === 'undefined' || !document.body) return null;
      if (!cursorPetEl) {
        cursorPetEl = document.getElementById('teleCursorPet');
        if (!cursorPetEl) {
          cursorPetInner = createDom('div', { className: 'tele-cursor-pet-inner' });
          cursorPetEl = createDom('div', {
            id: 'teleCursorPet',
            'aria-hidden': 'true'
          }, [cursorPetInner]);
          document.body.appendChild(cursorPetEl);
        } else {
          cursorPetInner = cursorPetEl.querySelector('.tele-cursor-pet-inner') || cursorPetEl;
        }
      }
      return cursorPetEl;
    }

    function renderCursorPetSvg() {
      if (!shouldShowCursorPet()) {
        if (cursorPetEl) cursorPetEl.classList.remove('is-active');
        if (cursorRafId) {
          cancelAnimationFrame(cursorRafId);
          cursorRafId = 0;
        }
        return;
      }
      ensureCursorPetDom();
      if (!cursorPetInner) return;
      const expr = cursorHoverInteractive ? 'wave' : (state.audioPlaying ? 'wave' : 'idle');
      const effOutfit = state.tempOutfit || state.outfit || 'none';
      const sig = `${state.variant}|${effOutfit}|${expr}`;
      if (cursorRenderedSig !== sig) {
        cursorRenderedSig = sig;
        const svg = createMascotSvg({
          variant: state.variant,
          expression: expr,
          outfit: effOutfit,
          size: 34,
          interactive: false
        });
        svg.style.display = 'block';
        cursorPetInner.replaceChildren(svg);
      }
      if (cursorPos.initialized) {
        cursorPetEl.classList.add('is-active');
      }
    }

    function stepCursorPetLerp() {
      cursorRafId = 0;
      if (!shouldShowCursorPet() || !cursorPetEl || (typeof document !== 'undefined' && document.hidden)) {
        return;
      }
      const dx = cursorPos.targetX - cursorPos.x;
      const dy = cursorPos.targetY - cursorPos.y;
      cursorPos.x += dx * 0.12;
      cursorPos.y += dy * 0.12;

      const targetTilt = Math.max(-16, Math.min(16, dx * 0.45));
      cursorPos.tilt += (targetTilt - cursorPos.tilt) * 0.16;

      cursorPetEl.style.transform = `translate3d(${cursorPos.x.toFixed(1)}px, ${cursorPos.y.toFixed(1)}px, 0) rotate(${cursorPos.tilt.toFixed(2)}deg)`;

      if (Math.abs(dx) >= 0.35 || Math.abs(dy) >= 0.35 || Math.abs(cursorPos.tilt) >= 0.25) {
        cursorRafId = root.requestAnimationFrame(stepCursorPetLerp);
      } else {
        cursorPos.tilt = 0;
        cursorPetEl.style.transform = `translate3d(${cursorPos.targetX.toFixed(1)}px, ${cursorPos.targetY.toFixed(1)}px, 0) rotate(0deg)`;
      }
    }

    function spawnCursorClickSparks(clientX, clientY) {
      if (prefersReducedMotion() || typeof document === 'undefined' || !document.body) return;
      if (state.companionMode === 'minimal') return;
      const accent = MASCOT_ACCENT_HEX[state.variant] || '#7C9BFF';
      const secondary = '#FACC15';
      const count = 6;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.42 - 0.21);
        const dist = 24 + Math.random() * 18;
        const dx = (Math.cos(angle) * dist).toFixed(1);
        const dy = (Math.sin(angle) * dist).toFixed(1);
        const spark = document.createElement('span');
        spark.className = `tele-cursor-spark ${i % 2 === 1 ? 'is-star' : ''}`.trim();
        spark.style.left = `${Math.round(clientX)}px`;
        spark.style.top = `${Math.round(clientY)}px`;
        spark.style.setProperty('--dx', `${dx}px`);
        spark.style.setProperty('--dy', `${dy}px`);
        spark.style.setProperty('--spark-color', i % 3 === 0 ? secondary : accent);
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 460);
      }
    }

    // ---- TIER 2: 24/7 SANCTUARY ROAMING & DOCKED COMPANION ----
    function updateStageAlignmentClasses() {
      if (!stageEl || typeof window === 'undefined') return;
      const r = stageEl.getBoundingClientRect();
      const winW = Math.max(1, window.innerWidth || 1280);
      const winH = Math.max(1, window.innerHeight || 800);
      stageEl.classList.toggle('align-left', r.left + r.width * 0.5 < winW * 0.45);
      stageEl.classList.toggle('open-down', r.top < Math.min(280, winH * 0.36));
    }

    function applySavedStagePosition() {
      if (!stageEl || typeof window === 'undefined') return;
      const saved = loadStagePos();
      if (saved && typeof saved.minimized === 'boolean') {
        state.minimized = saved.minimized;
        stageEl.classList.toggle('is-minimized', state.minimized);
      }
      if (!saved || typeof saved.topRatio !== 'number') return;
      const winW = Math.max(320, window.innerWidth || 1280);
      const winH = Math.max(320, window.innerHeight || 800);
      const boxSize = state.minimized ? 44 : 72;
      const margin = 16;
      const topPx = Math.max(66, Math.min(winH - boxSize - 24, Math.round(saved.topRatio * winH)));
      stageEl.classList.add('is-user-placed');
      stageEl.style.top = `${topPx}px`;
      stageEl.style.bottom = 'auto';
      if (saved.side === 'left') {
        stageEl.style.left = `${margin}px`;
        stageEl.style.right = 'auto';
      } else {
        stageEl.style.right = `${margin}px`;
        stageEl.style.left = 'auto';
      }
      requestAnimationFrame(updateStageAlignmentClasses);
    }

    function ensureStageDom() {
      if (typeof document === 'undefined' || !document.body) return null;
      // Only mount the 24/7 floating stage on main Studio / PWA workspace (where #appLayout exists)
      if (!document.getElementById('appLayout')) return null;

      stageEl = document.getElementById('teleCompanionStage');
      if (!stageEl) {
        stageEl = createDom('aside', {
          id: 'teleCompanionStage',
          className: 'tele-companion-stage',
          'aria-label': 'Linh thú đồng hành sống 24/24'
        });
        const appLayout = document.getElementById('appLayout');
        appLayout.appendChild(stageEl);
      }
      if (!stageEl.querySelector('.tele-companion-pedestal')) {
        actorSlotEl = createDom('div', { className: 'tele-companion-actor-slot' });
        const miniEq = root.TeleCore?.StudioMotion?.createMiniEqNode
          ? root.TeleCore.StudioMotion.createMiniEqNode()
          : null;
        const audioBadge = createDom('div', { className: 'tele-companion-audio-badge', 'aria-hidden': 'true' }, [miniEq]);
        const musicNote = createDom('span', { className: 'tele-companion-music-note', 'aria-hidden': 'true', text: '♪' });
        const gearBtn = createDom('button', {
          type: 'button',
          className: 'tele-companion-gear-btn',
          title: 'Đổi nhanh 6 Linh thú, 21 Phụ kiện & Chế độ đồng hành',
          'aria-label': 'Mở menu tùy chỉnh nhanh linh thú',
          text: '⚙',
          onClick: (ev) => {
            ev.stopPropagation();
            toggleQuickPopover();
          }
        });
        pedestalEl = createDom('div', {
          className: 'tele-companion-pedestal',
          role: 'button',
          tabindex: '0',
          title: 'Bấm để tương tác • Kéo để di chuyển • Chuột phải để thay đồ nhanh'
        }, [audioBadge, musicNote, actorSlotEl, gearBtn]);
        roamTrackEl = createDom('div', { className: 'tele-companion-roam-track' }, [pedestalEl]);
        stageEl.replaceChildren(roamTrackEl);
        bindStageInteractions();
        applySavedStagePosition();
      } else {
        roamTrackEl = stageEl.querySelector('.tele-companion-roam-track');
        pedestalEl = stageEl.querySelector('.tele-companion-pedestal');
        actorSlotEl = stageEl.querySelector('.tele-companion-actor-slot');
      }
      return stageEl;
    }

    function renderStageMascot(force = false) {
      if (!ensureStageDom()) return;
      stageEl.classList.toggle('is-hidden-mode', !shouldShowStage());
      stageEl.classList.toggle('is-minimized', Boolean(state.minimized));
      if (!shouldShowStage() || !actorSlotEl) return;

      const expr = state.isSleeping ? 'sleeping' : state.expression;
      const effOutfit = state.tempOutfit || state.outfit || 'none';
      const sz = state.minimized ? 34 : 58;
      const sig = `${state.variant}|${effOutfit}|${expr}|${sz}`;
      if (!force && stageRenderedSig === sig) return;
      stageRenderedSig = sig;

      mountMascot(actorSlotEl, {
        variant: state.variant,
        expression: expr,
        outfit: effOutfit,
        size: sz,
        eyeFollow: expr !== 'sleeping',
        bounceOnClick: false,
        soundOnClick: false,
        cycleExpressionOnClick: false
      });
    }

    function hideBubble() {
      clearTimeout(bubbleHideTimer);
      if (!bubbleEl) return;
      const target = bubbleEl;
      bubbleEl = null;
      if (prefersReducedMotion()) {
        target.remove();
        return;
      }
      target.classList.add('is-hiding');
      setTimeout(() => target.remove(), 190);
    }

    function showSpeechBubble(textStr, { force = false, kicker = '', durationMs = 5500, withPopSfx = true } = {}) {
      if (!stageEl || !shouldShowStage() || state.minimized || state.menuOpen) return;
      if (!textStr) return;
      const now = Date.now();
      if (!force && now - lastAutoBubbleTs < 18000) return;
      if (!force) lastAutoBubbleTs = now;

      hideBubble();
      updateStageAlignmentClasses();

      const catItem = MASCOT_CATALOG.find((m) => m.id === state.variant) || MASCOT_CATALOG[0];
      const kickerText = kicker || `${catItem.icon} ${catItem.shortVi}`;

      bubbleEl = createDom('div', {
        className: 'tele-mascot-bubble',
        role: 'status',
        'aria-live': 'polite',
        onClick: (ev) => {
          ev.stopPropagation();
          hideBubble();
        }
      }, [
        createDom('div', { className: 'tele-mascot-bubble-kicker' }, [
          createDom('span', { text: kickerText }),
          createDom('span', { style: 'opacity:0.55;font-size:10px;', text: '✕' })
        ]),
        createDom('div', { text: textStr })
      ]);

      stageEl.appendChild(bubbleEl);
      if (withPopSfx) {
        root.TeleCore?.StudioSfx?.playPopBubble?.();
      }
      bubbleHideTimer = setTimeout(() => {
        hideBubble();
      }, durationMs);
    }

    function pickContextualGreeting() {
      const lang = (callbacks.getStudyLang?.() || state.studyLang || 'en').toLowerCase();
      const daypart = getDaypartKey();
      if (daypart === 'lateNight' && Math.random() < 0.65) {
        return pickRandom(TIME_OF_DAY_QUOTES_VI.lateNight);
      }
      if (Math.random() < 0.52 && LANG_CHEER_QUOTES[lang]) {
        return pickRandom(LANG_CHEER_QUOTES[lang]);
      }
      return pickRandom(TIME_OF_DAY_QUOTES_VI[daypart] || TIME_OF_DAY_QUOTES_VI.morning);
    }

    function closeQuickPopover() {
      state.menuOpen = false;
      stageEl?.classList.remove('is-menu-open');
      if (!popoverEl) return;
      const elToRemove = popoverEl;
      popoverEl = null;
      elToRemove.remove();
    }

    function emitDeskPatch(patch, reApplyTheme = false) {
      if (typeof callbacks.onDeskPatch === 'function') {
        callbacks.onDeskPatch(patch, reApplyTheme);
      }
    }

    function toggleQuickPopover() {
      if (!stageEl) return;
      if (popoverEl) {
        closeQuickPopover();
        return;
      }
      hideBubble();
      updateStageAlignmentClasses();
      state.menuOpen = true;
      stageEl.classList.add('is-menu-open');
      root.TeleCore?.StudioSfx?.playPopBubble?.();

      const buildPopoverContents = () => {
        if (!popoverEl) return;
        const curWorld = document.documentElement.getAttribute('data-world') || '';
        const sfxOn = root.TeleCore?.StudioSfx?.getPrefs?.()?.enabled !== false;

        const head = createDom('div', { className: 'tele-cp-head' }, [
          createDom('strong', { text: '🐾 Bạn Đồng Hành Sống 24/24' }),
          createDom('button', {
            type: 'button',
            className: 'tele-cp-chip-btn',
            style: 'padding:2px 8px;',
            text: '✕',
            onClick: (ev) => {
              ev.stopPropagation();
              closeQuickPopover();
            }
          })
        ]);

        const storybookQuickBtn = createDom('button', {
          type: 'button',
          className: `tele-cp-chip-btn ${curWorld === 'studychill-storybook' ? 'active' : ''}`,
          style: 'width:100%;justify-content:center;padding:7px 10px;',
          text: curWorld === 'studychill-storybook'
            ? '📖 Đang bật Sách Truyện StudyChill ★'
            : '📖 Bật Giao diện Sách Truyện StudyChill',
          onClick: (ev) => {
            ev.stopPropagation();
            root.TeleCore?.StudioSfx?.playWoodTick?.();
            emitDeskPatch({
              worldTheme: 'studychill-storybook',
              themeFollowsMascot: false,
              customWallpaperSource: 'none',
              bgPresetId: ''
            }, true);
            setTimeout(buildPopoverContents, 60);
          }
        });

        const mascotGrid = createDom('div', { className: 'tele-cp-mascot-grid' },
          MASCOT_CATALOG.map((mc) =>
            createDom('button', {
              type: 'button',
              className: `tele-cp-chip-btn ${state.variant === mc.id ? 'active' : ''}`,
              text: `${mc.icon} ${mc.shortVi}`,
              onClick: (ev) => {
                ev.stopPropagation();
                state.variant = mc.id;
                playClayBounceSound(mc.id);
                renderStageMascot(true);
                renderCursorPetSvg();
                emitDeskPatch({ mascotOverride: mc.id }, true);
                buildPopoverContents();
              }
            })
          )
        );

        const wardrobeGrid = createDom('div', { className: 'tele-cp-wardrobe-strip' },
          WARDROBE_OUTFITS.map((item) =>
            createDom('button', {
              type: 'button',
              className: `tele-cp-outfit-btn ${(state.outfit || 'none') === item.id ? 'active' : ''}`,
              title: item.nameVi,
              text: item.icon,
              onClick: (ev) => {
                ev.stopPropagation();
                state.outfit = item.id;
                state.tempOutfit = '';
                root.TeleCore?.StudioSfx?.playWoodTick?.();
                renderStageMascot(true);
                renderCursorPetSvg();
                if (actorSlotEl) triggerSquishBounce(actorSlotEl, state.variant, false);
                emitDeskPatch({ mascotOutfit: item.id }, false);
                buildPopoverContents();
              }
            })
          )
        );

        const modeRow = createDom('div', { style: 'display:grid;grid-template-columns:repeat(3,1fr);gap:5px;' },
          [
            ['full', '✨ 24/24 Đủ'],
            ['docked', '🐾 Góc bàn'],
            ['minimal', '🌙 Tối giản']
          ].map(([mKey, mLbl]) =>
            createDom('button', {
              type: 'button',
              className: `tele-cp-chip-btn ${state.companionMode === mKey ? 'active' : ''}`,
              text: mLbl,
              onClick: (ev) => {
                ev.stopPropagation();
                state.companionMode = mKey;
                root.TeleCore?.StudioSfx?.playWoodTick?.();
                renderStageMascot(true);
                renderCursorPetSvg();
                emitDeskPatch({ companionMode: mKey }, false);
                if (mKey === 'minimal') closeQuickPopover();
                else buildPopoverContents();
              }
            })
          )
        );

        const togglesBox = createDom('div', { className: 'tele-cp-toggles' }, [
          createDom('div', { className: 'tele-cp-toggle-row' }, [
            createDom('span', { text: '🖱️ Thú cưng mini bám chuột' }),
            createDom('button', {
              type: 'button',
              className: `tele-cp-chip-btn ${state.cursorPetEnabled !== false ? 'active' : ''}`,
              style: 'padding:3px 9px;',
              text: state.cursorPetEnabled !== false ? 'Bật' : 'Tắt',
              onClick: (ev) => {
                ev.stopPropagation();
                state.cursorPetEnabled = !state.cursorPetEnabled;
                root.TeleCore?.StudioSfx?.playWoodTick?.();
                renderCursorPetSvg();
                emitDeskPatch({ cursorPetEnabled: state.cursorPetEnabled }, false);
                buildPopoverContents();
              }
            })
          ]),
          createDom('div', { className: 'tele-cp-toggle-row' }, [
            createDom('span', { text: '🔊 Âm thanh phím gỗ & XP' }),
            createDom('button', {
              type: 'button',
              className: `tele-cp-chip-btn ${sfxOn ? 'active' : ''}`,
              style: 'padding:3px 9px;',
              text: sfxOn ? 'Bật' : 'Tắt',
              onClick: (ev) => {
                ev.stopPropagation();
                const nextSfx = !sfxOn;
                root.TeleCore?.StudioSfx?.setPrefs?.({ enabled: nextSfx });
                if (nextSfx) root.TeleCore?.StudioSfx?.playWoodTick?.();
                emitDeskPatch({ uiSfxEnabled: nextSfx }, false);
                buildPopoverContents();
              }
            })
          ]),
          createDom('div', { className: 'tele-cp-toggle-row' }, [
            createDom('span', { text: '🫧 Kích thước bệ đứng' }),
            createDom('button', {
              type: 'button',
              className: 'tele-cp-chip-btn',
              style: 'padding:3px 9px;',
              text: state.minimized ? 'Mở rộng 68px' : 'Thu gọn 42px',
              onClick: (ev) => {
                ev.stopPropagation();
                state.minimized = !state.minimized;
                const prev = loadStagePos() || {};
                saveStagePos({ ...prev, minimized: state.minimized });
                renderStageMascot(true);
                closeQuickPopover();
              }
            })
          ])
        ]);

        popoverEl.replaceChildren(
          head,
          storybookQuickBtn,
          createDom('div', { className: 'tele-cp-sec-lbl', text: 'Chọn 6 Linh Thú Đất Sét' }),
          mascotGrid,
          createDom('div', { className: 'tele-cp-sec-lbl', text: 'Tủ Đồ 21 Phụ Kiện (1 Chạm)' }),
          wardrobeGrid,
          createDom('div', { className: 'tele-cp-sec-lbl', text: 'Chế Độ Hiện Diện 3 Mức' }),
          modeRow,
          togglesBox
        );
      };

      popoverEl = createDom('div', {
        className: 'tele-companion-popover',
        onClick: (ev) => ev.stopPropagation()
      });
      stageEl.appendChild(popoverEl);
      buildPopoverContents();
    }

    function bindStageInteractions() {
      if (!pedestalEl || !stageEl) return;
      let dragState = null;

      pedestalEl.addEventListener('contextmenu', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        toggleQuickPopover();
      });

      pedestalEl.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          handleDirectCompanionTap();
        }
      });

      pedestalEl.addEventListener('pointerdown', (ev) => {
        if (ev.button !== 0) return;
        if (ev.target?.closest?.('.tele-companion-gear-btn')) return;
        const rect = stageEl.getBoundingClientRect();
        dragState = {
          pointerId: ev.pointerId,
          startX: ev.clientX,
          startY: ev.clientY,
          lastX: ev.clientX,
          lastY: ev.clientY,
          origLeft: rect.left,
          origTop: rect.top,
          width: rect.width,
          height: rect.height,
          moved: false
        };
        try { pedestalEl.setPointerCapture(ev.pointerId); } catch {}
      });

      pedestalEl.addEventListener('pointermove', (ev) => {
        if (!dragState || ev.pointerId !== dragState.pointerId) return;
        const dxTotal = ev.clientX - dragState.startX;
        const dyTotal = ev.clientY - dragState.startY;
        if (!dragState.moved && Math.hypot(dxTotal, dyTotal) > 6) {
          dragState.moved = true;
          hideBubble();
          closeQuickPopover();
          stageEl.classList.add('is-dragging', 'is-user-placed');
        }
        if (!dragState.moved) return;

        const vx = ev.clientX - dragState.lastX;
        const vy = ev.clientY - dragState.lastY;
        dragState.lastX = ev.clientX;
        dragState.lastY = ev.clientY;

        const winW = Math.max(320, window.innerWidth || 1280);
        const winH = Math.max(320, window.innerHeight || 800);
        const nextLeft = Math.max(8, Math.min(winW - dragState.width - 8, dragState.origLeft + dxTotal));
        const nextTop = Math.max(58, Math.min(winH - dragState.height - 16, dragState.origTop + dyTotal));

        stageEl.style.left = `${Math.round(nextLeft)}px`;
        stageEl.style.top = `${Math.round(nextTop)}px`;
        stageEl.style.right = 'auto';
        stageEl.style.bottom = 'auto';
        if (actorSlotEl) setDragVelocityTilt(actorSlotEl, vx, vy);
      });

      const finishPointer = (ev) => {
        if (!dragState || ev.pointerId !== dragState.pointerId) return;
        const wasMoved = dragState.moved;
        try { pedestalEl.releasePointerCapture(ev.pointerId); } catch {}
        dragState = null;

        if (!wasMoved) {
          handleDirectCompanionTap();
          return;
        }

        stageEl.classList.remove('is-dragging');
        if (actorSlotEl) setDragVelocityTilt(actorSlotEl, 0, 0);

        // Magnetic snap to nearest safe left or right edge
        const rect = stageEl.getBoundingClientRect();
        const winW = Math.max(320, window.innerWidth || 1280);
        const winH = Math.max(320, window.innerHeight || 800);
        const snapLeft = rect.left + rect.width * 0.5 < winW * 0.5;
        const margin = 16;
        const clampedTop = Math.max(66, Math.min(winH - rect.height - 20, Math.round(rect.top)));

        stageEl.style.transition = 'left 280ms var(--tele-ease-overshoot), right 280ms var(--tele-ease-overshoot), top 240ms var(--tele-ease-expo), opacity 220ms ease';
        stageEl.style.top = `${clampedTop}px`;
        stageEl.style.bottom = 'auto';
        if (snapLeft) {
          stageEl.style.left = `${margin}px`;
          stageEl.style.right = 'auto';
        } else {
          stageEl.style.right = `${margin}px`;
          stageEl.style.left = 'auto';
        }
        setTimeout(() => {
          if (stageEl) stageEl.style.transition = '';
          updateStageAlignmentClasses();
        }, 310);

        saveStagePos({
          side: snapLeft ? 'left' : 'right',
          topRatio: Number((clampedTop / winH).toFixed(4)),
          minimized: state.minimized
        });
      };

      pedestalEl.addEventListener('pointerup', finishPointer);
      pedestalEl.addEventListener('pointercancel', finishPointer);
    }

    function handleDirectCompanionTap() {
      wakeUpIfNeeded(false);
      if (state.minimized) {
        state.minimized = false;
        const prev = loadStagePos() || {};
        saveStagePos({ ...prev, minimized: false });
        renderStageMascot(true);
      }
      const cycle = ['wave', 'idle', 'thinking'];
      const nextExpr = cycle[(cycle.indexOf(state.expression) + 1) % cycle.length];
      state.expression = nextExpr;
      renderStageMascot(true);
      if (actorSlotEl) {
        triggerSquishBounce(actorSlotEl, state.variant, true);
      }
      showSpeechBubble(pickContextualGreeting(), { force: true, withPopSfx: false });
    }

    // ---- AUTONOMOUS ROAMING, 90S IDLE SLEEP & LEARNING EVENT REACTIONS ----
    function wakeUpIfNeeded(withGreeting = true) {
      lastActivityTs = Date.now();
      if (!state.isSleeping) return;
      state.isSleeping = false;
      state.expression = 'wave';
      renderStageMascot(true);
      if (actorSlotEl) {
        triggerSquishBounce(actorSlotEl, state.variant, false);
      }
      if (withGreeting) {
        showSpeechBubble(pickRandom(REACTION_QUOTES.wake_up), { force: true });
      }
      setTimeout(() => {
        if (!state.isSleeping && state.expression === 'wave') {
          state.expression = 'idle';
          renderStageMascot();
        }
      }, 2600);
    }

    function startAutonomousLoops() {
      if (idleCheckTimer || typeof window === 'undefined') return;

      // Check 90s idle sleep every 5s
      idleCheckTimer = window.setInterval(() => {
        if (typeof document !== 'undefined' && document.hidden) return;
        if (!shouldShowStage() || state.audioPlaying || state.menuOpen) return;
        if (!state.isSleeping && Date.now() - lastActivityTs >= IDLE_SLEEP_MS) {
          state.isSleeping = true;
          if (roamTrackEl) {
            roamTrackEl.style.setProperty('--roam-x', '0px');
            roamTrackEl.style.setProperty('--roam-y', '0px');
          }
          renderStageMascot(true);
        }
      }, 5000);

      // Gentle autonomous micro-stroll (24px-38px) around pedestal every 16s
      roamTimer = window.setInterval(() => {
        if (typeof document !== 'undefined' && document.hidden) return;
        if (prefersReducedMotion() || !shouldShowStage() || !roamTrackEl) return;
        if (state.isSleeping || state.menuOpen || state.minimized || stageEl?.classList.contains('is-dragging')) return;

        const isLeft = stageEl?.classList.contains('align-left');
        const dir = isLeft ? 1 : -1;
        const stepPx = Math.round((24 + Math.random() * 14) * dir);
        roamTrackEl.style.setProperty('--roam-x', `${stepPx}px`);
        roamTrackEl.style.setProperty('--roam-y', '-2px');
        setTimeout(() => {
          if (roamTrackEl) {
            roamTrackEl.style.setProperty('--roam-x', '0px');
            roamTrackEl.style.setProperty('--roam-y', '0px');
          }
        }, 3200);
      }, 17000);
    }

    function bindGlobalCompanionListeners() {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;

      window.addEventListener(
        'pointermove',
        (ev) => {
          wakeUpIfNeeded(true);
          if (!shouldShowCursorPet()) return;
          cursorPos.targetX = ev.clientX + 22;
          cursorPos.targetY = ev.clientY + 18;
          if (!cursorPos.initialized) {
            cursorPos.initialized = true;
            cursorPos.x = cursorPos.targetX;
            cursorPos.y = cursorPos.targetY;
            renderCursorPetSvg();
          } else if (cursorPetEl && !cursorPetEl.classList.contains('is-active')) {
            cursorPetEl.classList.add('is-active');
          }

          const hit = ev.target?.closest?.(
            'button, a, input, textarea, select, .vocab-card, .pastel-feature-card, .sb-nav-item, [role="button"]'
          );
          const nextHover = Boolean(hit);
          if (nextHover !== cursorHoverInteractive) {
            cursorHoverInteractive = nextHover;
            cursorPetEl?.classList.toggle('is-hover-interactive', nextHover);
            renderCursorPetSvg();
          }

          if (!cursorRafId) {
            cursorRafId = window.requestAnimationFrame(stepCursorPetLerp);
          }
        },
        { passive: true }
      );

      document.addEventListener(
        'pointerdown',
        (ev) => {
          wakeUpIfNeeded(true);
          if (popoverEl && stageEl && !stageEl.contains(ev.target)) {
            closeQuickPopover();
          }
          if (ev.button === 0 && !ev.target?.closest?.('#teleCompanionStage')) {
            spawnCursorClickSparks(ev.clientX, ev.clientY);
          }
        },
        { passive: true }
      );

      document.addEventListener(
        'keydown',
        (ev) => {
          wakeUpIfNeeded(false);
          if (ev.key === 'Escape' && popoverEl) {
            closeQuickPopover();
            return;
          }
          // Live typing tempo boost when user types inside study inputs
          const tag = ev.target?.tagName;
          if ((tag === 'INPUT' || tag === 'TEXTAREA') && ev.key.length === 1) {
            const now = Date.now();
            typingKeyTimestamps.push(now);
            typingKeyTimestamps = typingKeyTimestamps.filter((t) => now - t < 5000);
            const estWpm = Math.min(115, Math.round((typingKeyTimestamps.length / 5) * 12));
            if (actorSlotEl) setComboTempo(actorSlotEl, { wpm: estWpm, combo: state.correctStreak });
          }
        },
        { passive: true }
      );

      window.addEventListener('tele:audio-state', (ev) => {
        const playing = Boolean(ev?.detail?.playing);
        state.audioPlaying = playing;
        if (playing) {
          wakeUpIfNeeded(false);
          state.expression = 'wave';
        } else if (!state.isSleeping) {
          state.expression = 'idle';
        }
        renderStageMascot();
        renderCursorPetSvg();
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden && cursorRafId) {
          cancelAnimationFrame(cursorRafId);
          cursorRafId = 0;
        }
      });
    }

    function notifyLearningEvent(type, payload = {}) {
      wakeUpIfNeeded(false);
      if (type === 'correct') {
        state.correctStreak = (Number(state.correctStreak) || 0) + 1;
        if (actorSlotEl) {
          setComboTempo(actorSlotEl, { wpm: payload.wpm || 55, combo: state.correctStreak * 5 });
        }
        if (state.correctStreak === 5 || state.correctStreak % 10 === 0) {
          state.expression = 'wave';
          renderStageMascot(true);
          if (actorSlotEl) triggerEvolutionBurst(actorSlotEl);
          root.TeleCore?.StudioSfx?.playXpSparkle?.();
          showSpeechBubble(pickRandom(REACTION_QUOTES.correct_streak), { force: true, kicker: `🔥 Chuỗi ${state.correctStreak} câu đúng` });
        } else {
          root.TeleCore?.StudioSfx?.playXpSparkle?.();
        }
      } else if (type === 'xp_milestone') {
        state.expression = 'wave';
        renderStageMascot(true);
        if (actorSlotEl) triggerEvolutionBurst(actorSlotEl);
        root.TeleCore?.StudioSfx?.playXpSparkle?.();
        showSpeechBubble(payload.message || pickRandom(REACTION_QUOTES.xp_level), { force: true, kicker: '🏆 Thăng cấp XP' });
      } else if (type === 'mistake') {
        state.correctStreak = 0;
        state.expression = 'thinking';
        renderStageMascot(true);
        showSpeechBubble(payload.message || pickRandom(REACTION_QUOTES.mistake), { force: false, kicker: '💡 Gợi ý nhẹ nhàng' });
        setTimeout(() => {
          if (!state.isSleeping && state.expression === 'thinking') {
            state.expression = 'idle';
            renderStageMascot();
          }
        }, 4200);
      } else if (type === 'pomodoro_phase') {
        const phase = payload.phase || 'study';
        const running = Boolean(payload.running);
        if (phase === 'study' && running) {
          if (!state.outfit || state.outfit === 'none') {
            state.tempOutfit = 'glasses';
          }
          state.expression = 'idle';
          renderStageMascot(true);
          renderCursorPetSvg();
          if (payload.justSwitched) {
            showSpeechBubble(pickRandom(REACTION_QUOTES.pomo_study), { force: true, kicker: '⏱ Pomodoro Tập trung' });
          }
        } else if (phase === 'rest') {
          state.tempOutfit = '';
          state.expression = 'wave';
          renderStageMascot(true);
          renderCursorPetSvg();
          if (payload.justSwitched) {
            showSpeechBubble(pickRandom(REACTION_QUOTES.pomo_rest), { force: true, kicker: '☕ Nghỉ giải lao' });
          }
        } else {
          state.tempOutfit = '';
          renderStageMascot();
          renderCursorPetSvg();
        }
      }
    }

    function syncFromDesk({
      desk = {},
      variant = '',
      studyLang = 'en',
      onDeskPatch = null,
      getStudyLang = null
    } = {}) {
      if (typeof onDeskPatch === 'function') callbacks.onDeskPatch = onDeskPatch;
      if (typeof getStudyLang === 'function') callbacks.getStudyLang = getStudyLang;

      state.variant = normalizeVariant(variant || resolveActiveMascotVariant(desk, false));
      state.outfit = desk.mascotOutfit || 'none';
      state.companionMode = ['full', 'docked', 'minimal'].includes(desk.companionMode) ? desk.companionMode : 'full';
      state.cursorPetEnabled = desk.cursorPetEnabled !== false;
      state.studyLang = studyLang || state.studyLang || 'en';
      if (typeof desk.uiSfxEnabled === 'boolean') {
        root.TeleCore?.StudioSfx?.setPrefs?.({ enabled: desk.uiSfxEnabled });
      }

      if (!initialized && typeof document !== 'undefined') {
        initialized = true;
        ensureStageDom();
        ensureCursorPetDom();
        bindGlobalCompanionListeners();
        startAutonomousLoops();
        // Gentle welcome speech bubble 2.2s after opening Studio
        setTimeout(() => {
          if (!state.isSleeping && shouldShowStage() && !state.minimized) {
            showSpeechBubble(pickContextualGreeting(), { force: false, withPopSfx: false });
          }
        }, 2200);
      }

      renderStageMascot();
      renderCursorPetSvg();
    }

    return {
      syncFromDesk,
      notifyLearningEvent,
      showSpeechBubble,
      hideBubble,
      toggleQuickPopover,
      closeQuickPopover,
      getState: () => ({ ...state })
    };
  })();

  root.TeleCore.Mascot = {
    MASCOT_CATALOG,
    MASCOT_THEME_MAP,
    WARDROBE_OUTFITS,
    MASCOT_ANCHORS,
    normalizeVariant,
    normalizeExpression,
    getMascotThemeInfo,
    resolveActiveMascotVariant,
    applyMascotSelectionToDesk,
    createMascotSvg,
    mountMascot,
    triggerSquishBounce,
    spawnMascotSparkleBurst,
    setDragVelocityTilt,
    setComboTempo,
    triggerEvolutionBurst,
    playClayBounceSound,
    playStudyCompleteChime,
    playRestCompleteChime,
    getUnlockedOutfits,
    Companion
  };
})();
