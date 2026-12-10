/*! Tele Language v5.7.1 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__LEARNING_TRACKS_LOADED__) return;
  root.TeleCore.__LEARNING_TRACKS_LOADED__ = true;
  if (root.TeleCore.LearningTracks) return;

  const SUPPORTED_LANG_IDS = Object.freeze(['en', 'zh', 'ko', 'de', 'ja']);

  // Crisp Inline SVG Flag Icons (Windows 11 safe — zero Unicode regional flag emojis)
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const FLAG_SVG_SPECS = Object.freeze({
    en: {
      label: 'Tiếng Anh (UK–US)',
      draw(svg, clipId) {
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('clip-path', `url(#${clipId})`);
        const mk = (tag, attrs) => {
          const n = document.createElementNS(SVG_NS, tag);
          for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
          return n;
        };
        // Base UK Navy
        g.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#012169' }));
        // UK white diagonals
        g.appendChild(mk('path', { d: 'M0,0 L36,24 M36,0 L0,24', stroke: '#FFFFFF', 'stroke-width': '4.4' }));
        // UK red diagonals
        g.appendChild(mk('path', { d: 'M0,0 L36,24 M36,0 L0,24', stroke: '#C8102E', 'stroke-width': '2.2' }));
        // UK white cross
        g.appendChild(mk('path', { d: 'M18,0 V24 M0,12 H36', stroke: '#FFFFFF', 'stroke-width': '6.8' }));
        // UK red cross
        g.appendChild(mk('path', { d: 'M18,0 V24 M0,12 H36', stroke: '#C8102E', 'stroke-width': '4' }));
        // Diagonal split right half: US Stripes & Canton accent
        const usClipId = `${clipId}_us`;
        const defs = svg.querySelector('defs');
        const usClip = mk('clipPath', { id: usClipId });
        usClip.appendChild(mk('polygon', { points: '20,0 36,0 36,24 14,24' }));
        defs.appendChild(usClip);
        const usG = mk('g', { 'clip-path': `url(#${usClipId})` });
        usG.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#FFFFFF' }));
        for (let i = 0; i < 7; i++) {
          usG.appendChild(mk('rect', { x: 0, y: (i * 24) / 6.5, width: 36, height: 1.95, fill: '#B22234' }));
        }
        usG.appendChild(mk('rect', { x: 19, y: 0, width: 17, height: 12.6, fill: '#3C3B6E' }));
        const starPts = [[23, 3.3], [27.5, 3.3], [32, 3.3], [25.2, 6.3], [29.8, 6.3], [23, 9.3], [27.5, 9.3], [32, 9.3]];
        for (const [cx, cy] of starPts) {
          usG.appendChild(mk('circle', { cx, cy, r: '1.05', fill: '#FFFFFF' }));
        }
        g.appendChild(usG);
        g.appendChild(mk('line', { x1: 20, y1: 0, x2: 14, y2: 24, stroke: 'rgba(255,255,255,0.85)', 'stroke-width': '0.9' }));
        svg.appendChild(g);
      }
    },
    zh: {
      label: 'Tiếng Trung (中文)',
      draw(svg, clipId) {
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('clip-path', `url(#${clipId})`);
        const mk = (tag, attrs) => {
          const n = document.createElementNS(SVG_NS, tag);
          for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
          return n;
        };
        const starPath = (cx, cy, r, deg = 0) => {
          const pts = [];
          for (let i = 0; i < 10; i++) {
            const rad = ((i * 36 - 90 + deg) * Math.PI) / 180;
            const len = i % 2 === 0 ? r : r * 0.382;
            pts.push(`${(cx + Math.cos(rad) * len).toFixed(2)},${(cy + Math.sin(rad) * len).toFixed(2)}`);
          }
          return pts.join(' ');
        };
        g.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#DE2910' }));
        g.appendChild(mk('polygon', { points: starPath(6.4, 6.4, 3.9, 0), fill: '#FFDE00' }));
        g.appendChild(mk('polygon', { points: starPath(12.3, 2.7, 1.35, 23), fill: '#FFDE00' }));
        g.appendChild(mk('polygon', { points: starPath(14.5, 5.1, 1.35, 45), fill: '#FFDE00' }));
        g.appendChild(mk('polygon', { points: starPath(14.4, 8.6, 1.35, 0), fill: '#FFDE00' }));
        g.appendChild(mk('polygon', { points: starPath(12.2, 11.1, 1.35, -22), fill: '#FFDE00' }));
        svg.appendChild(g);
      }
    },
    ko: {
      label: 'Tiếng Hàn (한국어)',
      draw(svg, clipId) {
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('clip-path', `url(#${clipId})`);
        const mk = (tag, attrs) => {
          const n = document.createElementNS(SVG_NS, tag);
          for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
          return n;
        };
        g.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#FFFFFF' }));
        // Taegeuk center rotated -33.7 deg
        const tg = mk('g', { transform: 'translate(18 12) rotate(-33.7)' });
        tg.appendChild(mk('path', { d: 'M -6,0 A 6,6 0 0,1 6,0 A 3,3 0 0,1 0,0 A 3,3 0 0,0 -6,0 Z', fill: '#CD2E3A' }));
        tg.appendChild(mk('path', { d: 'M 6,0 A 6,6 0 0,1 -6,0 A 3,3 0 0,0 0,0 A 3,3 0 0,1 6,0 Z', fill: '#0047A0' }));
        g.appendChild(tg);
        // 4 Trigrams (Geon, Gon, Gam, Ri)
        const bar = (parent, y, broken = false) => {
          if (!broken) {
            parent.appendChild(mk('rect', { x: -2.5, y, width: 5, height: 0.78, rx: 0.2, fill: '#111827' }));
          } else {
            parent.appendChild(mk('rect', { x: -2.5, y, width: 2.15, height: 0.78, rx: 0.2, fill: '#111827' }));
            parent.appendChild(mk('rect', { x: 0.35, y, width: 2.15, height: 0.78, rx: 0.2, fill: '#111827' }));
          }
        };
        const t1 = mk('g', { transform: 'translate(9.3 6.2) rotate(-56.3)' });
        bar(t1, -1.5, false); bar(t1, -0.35, false); bar(t1, 0.8, false);
        g.appendChild(t1);
        const t2 = mk('g', { transform: 'translate(26.7 17.8) rotate(-56.3)' });
        bar(t2, -1.5, true); bar(t2, -0.35, true); bar(t2, 0.8, true);
        g.appendChild(t2);
        const t3 = mk('g', { transform: 'translate(26.7 6.2) rotate(56.3)' });
        bar(t3, -1.5, true); bar(t3, -0.35, false); bar(t3, 0.8, true);
        g.appendChild(t3);
        const t4 = mk('g', { transform: 'translate(9.3 17.8) rotate(56.3)' });
        bar(t4, -1.5, false); bar(t4, -0.35, true); bar(t4, 0.8, false);
        g.appendChild(t4);
        svg.appendChild(g);
      }
    },
    de: {
      label: 'Tiếng Đức (Deutsch)',
      draw(svg, clipId) {
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('clip-path', `url(#${clipId})`);
        const mk = (tag, attrs) => {
          const n = document.createElementNS(SVG_NS, tag);
          for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
          return n;
        };
        g.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 8, fill: '#111111' }));
        g.appendChild(mk('rect', { x: 0, y: 8, width: 36, height: 8, fill: '#DD0000' }));
        g.appendChild(mk('rect', { x: 0, y: 16, width: 36, height: 8, fill: '#FFCE00' }));
        svg.appendChild(g);
      }
    },
    ja: {
      label: 'Tiếng Nhật (日本語)',
      draw(svg, clipId) {
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('clip-path', `url(#${clipId})`);
        const mk = (tag, attrs) => {
          const n = document.createElementNS(SVG_NS, tag);
          for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
          return n;
        };
        g.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#FFFFFF' }));
        g.appendChild(mk('circle', { cx: 18, cy: 12, r: 6.8, fill: '#BC002D' }));
        svg.appendChild(g);
      }
    },
    vi: {
      label: 'Tiếng Việt',
      draw(svg, clipId) {
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('clip-path', `url(#${clipId})`);
        const mk = (tag, attrs) => {
          const n = document.createElementNS(SVG_NS, tag);
          for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
          return n;
        };
        const starPts = [];
        for (let i = 0; i < 10; i++) {
          const rad = ((i * 36 - 90) * Math.PI) / 180;
          const len = i % 2 === 0 ? 6.6 : 2.55;
          starPts.push(`${(18 + Math.cos(rad) * len).toFixed(2)},${(12 + Math.sin(rad) * len).toFixed(2)}`);
        }
        g.appendChild(mk('rect', { x: 0, y: 0, width: 36, height: 24, fill: '#DA251D' }));
        g.appendChild(mk('polygon', { points: starPts.join(' '), fill: '#FFFF00' }));
        svg.appendChild(g);
      }
    }
  });

  let __flagClipSeq = 0;
  function createFlagSvgElement(langId, { width = 24, height = 16, className = 'tele-svg-flag' } = {}) {
    if (typeof document === 'undefined') return null;
    const raw = String(langId || 'en').toLowerCase();
    let key = 'en';
    if (raw.startsWith('zh')) key = 'zh';
    else if (raw.startsWith('ko')) key = 'ko';
    else if (raw.startsWith('de')) key = 'de';
    else if (raw.startsWith('ja')) key = 'ja';
    else if (raw.startsWith('vi')) key = 'vi';
    const spec = FLAG_SVG_SPECS[key] || FLAG_SVG_SPECS.en;

    __flagClipSeq = (__flagClipSeq + 1) % 999999;
    const clipId = `teleFlagClip_${key}_${__flagClipSeq}`;

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 36 24');
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));
    svg.setAttribute('class', className);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', spec.label);
    svg.style.display = 'inline-block';
    svg.style.verticalAlign = 'middle';
    svg.style.flexShrink = '0';

    const defs = document.createElementNS(SVG_NS, 'defs');
    const clip = document.createElementNS(SVG_NS, 'clipPath');
    clip.setAttribute('id', clipId);
    const clipRect = document.createElementNS(SVG_NS, 'rect');
    clipRect.setAttribute('x', '0');
    clipRect.setAttribute('y', '0');
    clipRect.setAttribute('width', '36');
    clipRect.setAttribute('height', '24');
    clipRect.setAttribute('rx', '4.2');
    clip.appendChild(clipRect);
    defs.appendChild(clip);
    svg.appendChild(defs);

    spec.draw(svg, clipId);

    const frame = document.createElementNS(SVG_NS, 'rect');
    frame.setAttribute('x', '0.5');
    frame.setAttribute('y', '0.5');
    frame.setAttribute('width', '35');
    frame.setAttribute('height', '23');
    frame.setAttribute('rx', '3.8');
    frame.setAttribute('fill', 'none');
    frame.setAttribute('stroke', 'rgba(15, 23, 42, 0.16)');
    frame.setAttribute('stroke-width', '1');
    svg.appendChild(frame);

    return svg;
  }

  const STUDY_LANGUAGES = {
    en: {
      id: 'en',
      code: 'EN',
      nameVi: 'Tiếng Anh',
      shortNameVi: 'Anh',
      nativeName: 'English',
      ttsLang: 'en-US',
      voiceAccent: 'en-US',
      translateCode: 'en',
      standardName: 'Chuẩn CEFR / IELTS / TOEIC',
      phoneticsNavLabel: 'Từ vựng & Phát âm',
      phoneticsStudioTitle: 'Bảng 44 Âm IPA & Khẩu hình Tiếng Anh',
      phoneticsBadge: '44 IPA',
      pairLabelViToTarget: 'Việt → Anh',
      pairLabelTargetToVi: 'Anh → Việt',
      analyzerPlaceholder: 'Dán 1 câu Tiếng Anh bất kỳ để phân tích thành phần S – V – O, mệnh đề và Collocations...',
      heroPhoto: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1280&q=82',
      heroLocation: 'London & Oxford, UK',
      posFilters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'Noun', label: 'Danh từ' },
        { id: 'Verb', label: 'Động từ' },
        { id: 'Adjective', label: 'Tính từ' },
        { id: 'Phrasal Verb', label: 'Phrasal Verbs' },
        { id: 'Collocation', label: 'Collocations' },
        { id: 'Idiom', label: 'Idioms' }
      ],
      levelMap: {
        A1_A2: { badge: 'A1–A2', label: 'Mất gốc & Sơ cấp (A1–A2)', sub: '600–1.200 từ cốt lõi, ngữ pháp câu đơn & nghe hội thoại chậm' },
        B1: { badge: 'B1', label: 'Trung cấp (CEFR B1)', sub: 'Giao tiếp đời sống, nắm Phrasal Verbs & viết đoạn mạch lạc' },
        B2: { badge: 'B2', label: 'Trung cao cấp (B2 / IELTS 6.5)', sub: 'Collocations học thuật, thảo luận chuyên môn & nghe tự nhiên' },
        C1: { badge: 'C1–C2', label: 'Nâng cao (C1–C2 / IELTS 7.5+)', sub: 'Phản biện sâu, diễn đạt bản xứ & đọc hiểu học thuật' }
      },
      goals: [
        { id: 'communicative', shortLabel: 'Giao tiếp', title: 'Giao Tiếp & Phản Xạ Hàng Ngày', subtitle: 'Nghe hiểu tự nhiên, dùng Phrasal Verbs, Idioms và phản xạ nói viết.' },
        { id: 'ielts', shortLabel: 'IELTS', title: 'Luyện Thi IELTS (5.0 → 8.0+)', subtitle: 'Mở rộng từ học thuật, Paraphrasing và cấu trúc Writing & Speaking.' },
        { id: 'toeic', shortLabel: 'TOEIC', title: 'Luyện Thi TOEIC & Thương Mại', subtitle: 'Hội thoại công sở, email đối tác và trọn bộ 600 từ vựng TOEIC.' },
        { id: 'thpt', shortLabel: 'THPT QG', title: 'Ôn Thi THPT Quốc Gia (8.5+)', subtitle: 'Hệ thống chắc ngữ pháp trọng tâm, Collocations & Cụm động từ.' },
        { id: 'work_tech', shortLabel: 'Công sở & IT', title: 'Tiếng Anh Công Sở & Công Nghệ', subtitle: 'Họp dự án, đọc tài liệu chuyên ngành và làm việc quốc tế.' }
      ],
      starterVocab: [
        { lang: 'en', word: 'stay up late', phonetic: '/steɪ ʌp leɪt/', grammarTag: 'Phrasal Verb', cefrLevel: 'A2', translation: 'thức khuya', context: 'During my university years, I used to stay up late until 2 AM.', imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=720&q=80' },
        { lang: 'en', word: 'more productive', phonetic: '/mɔːr prəˈdʌktɪv/', grammarTag: 'Collocation', cefrLevel: 'B1', translation: 'làm việc hiệu quả, năng suất hơn', context: 'Waking up early with a clear mind makes me much more productive.', imageUrl: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=720&q=80' },
        { lang: 'en', word: 'figure out', phonetic: '/ˈfɪɡjər aʊt/', grammarTag: 'Phrasal Verb', cefrLevel: 'B1', translation: 'tìm ra lời giải, hiểu ra', context: 'We can figure out what works best in the long run.', imageUrl: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=720&q=80' },
        { lang: 'en', word: 'get used to', phonetic: '/ɡet juːzd tuː/', grammarTag: 'Structure', cefrLevel: 'A2', translation: 'dần quen với việc gì', context: 'Gradually, my body got used to sleeping before 11 PM.', imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=720&q=80' },
        { lang: 'en', word: 'in the long run', phonetic: '/ɪn ðə lɒŋ rʌn/', grammarTag: 'Idiom', cefrLevel: 'B2', translation: 'về lâu dài', context: 'Consistent daily habits always pay off in the long run.', imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=720&q=80' }
      ]
    },
    zh: {
      id: 'zh',
      code: 'ZH',
      nameVi: 'Tiếng Trung',
      shortNameVi: 'Trung',
      nativeName: '中文 (普通话)',
      ttsLang: 'zh-CN',
      voiceAccent: 'zh-CN',
      translateCode: 'zh-CN',
      standardName: 'Chuẩn HSK 1 → HSK 6 (Hán ngữ Giản thể + Pinyin)',
      phoneticsNavLabel: 'Từ vựng & Phát âm',
      phoneticsStudioTitle: 'Bảng Pinyin: Thanh mẫu, Vận mẫu & 4 Thanh điệu Hán ngữ',
      phoneticsBadge: 'Pinyin & Thanh điệu',
      pairLabelViToTarget: 'Việt → Trung',
      pairLabelTargetToVi: 'Trung → Việt',
      analyzerPlaceholder: 'Dán 1 câu Tiếng Trung (VD: 虽然今天工作很忙，但是我还是坚持学习汉语。) để phân tích cấu trúc & Pinyin...',
      heroPhoto: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1280&q=82',
      heroLocation: 'Bắc Kinh & Thượng Hải, Trung Quốc',
      posFilters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'Noun', label: 'Danh từ (名词)' },
        { id: 'Verb', label: 'Động từ (动词)' },
        { id: 'Adjective', label: 'Tính từ (形容词)' },
        { id: 'Measure Word', label: 'Lượng từ (量词)' },
        { id: 'Structure', label: 'Cấu trúc (句型)' },
        { id: 'Idiom', label: 'Thành ngữ (成语)' }
      ],
      levelMap: {
        A1_A2: { badge: 'HSK 1–2', label: 'Mất gốc & Sơ cấp (HSK 1–2)', sub: 'Pinyin 4 thanh, 300–500 chữ Hán nền tảng, lượng từ & hội thoại hàng ngày' },
        B1: { badge: 'HSK 3', label: 'Trung cấp (HSK 3)', sub: '600–900 từ giao tiếp trôi chảy, bổ ngữ kết quả/xu hướng & câu chữ 把' },
        B2: { badge: 'HSK 4', label: 'Trung cao cấp (HSK 4)', sub: '1.200+ từ thảo luận xã hội, liên từ phức hợp & đọc hiểu báo chí/công sở' },
        C1: { badge: 'HSK 5–6', label: 'Nâng cao (HSK 5–6)', sub: '2.500–5.000 từ, thành ngữ bốn chữ (成语), hư từ học thuật & thương mại' }
      },
      goals: [
        { id: 'communicative', shortLabel: 'Giao tiếp', title: 'Giao Tiếp Đời Sống & Phản Xạ Phổ Thông', subtitle: 'Phát âm chuẩn Pinyin, biến điệu tự nhiên và phản xạ hội thoại thực tế.' },
        { id: 'exam_cert', shortLabel: 'Thi HSK', title: 'Luyện Thi Chứng Chỉ HSK 1 → HSK 6', subtitle: 'Bám sát từ vựng, ngữ pháp trọng tâm và đề luyện chuẩn cấu trúc HSK/HSKK.' },
        { id: 'study_culture', shortLabel: 'Du học & Văn hóa', title: 'Du Học Trung Quốc & Văn Hóa Đương Đại', subtitle: 'Ngôn ngữ giảng đường, đời sống sinh viên, ẩm thực và văn hóa bản địa.' },
        { id: 'work_tech', shortLabel: 'Thương mại', title: 'Tiếng Trung Công Sở, Xuất Nhập Khẩu & IT', subtitle: 'Đàm phán nguồn hàng, làm việc với đối tác, email và thuật ngữ công nghệ.' }
      ],
      starterVocab: [
        { lang: 'zh', word: '坚持', phonetic: 'jiān chí', grammarTag: 'Verb', cefrLevel: 'HSK 4', translation: 'kiên trì, bền bỉ theo đuổi', context: '每天坚持学习二十分钟汉语，半年后你会看到明显的变化。', imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=720&q=80' },
        { lang: 'zh', word: '习惯', phonetic: 'xí guàn', grammarTag: 'Noun', cefrLevel: 'HSK 3', translation: 'thói quen; quen với', context: '我已经习惯每天早上喝一杯热茶了。', imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=720&q=80' },
        { lang: 'zh', word: '方便', phonetic: 'fāng biàn', grammarTag: 'Adjective', cefrLevel: 'HSK 3', translation: 'thuận tiện, tiện lợi', context: '坐地铁去市中心又快又方便。', imageUrl: 'https://images.unsplash.com/photo-1517732306149-e8f829eb588a?auto=format&fit=crop&w=720&q=80' },
        { lang: 'zh', word: '不但…而且…', phonetic: 'bú dàn … ér qiě …', grammarTag: 'Structure', cefrLevel: 'HSK 3', translation: 'không những... mà còn...', context: '这家餐厅的菜不但好吃，而且价格也很合理。', imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=720&q=80' },
        { lang: 'zh', word: '举一反三', phonetic: 'jǔ yī fǎn sān', grammarTag: 'Idiom', cefrLevel: 'HSK 5', translation: 'học một hiểu mười, suy rộng ra', context: '掌握核心语法结构之后，就能在写作中举一反三。', imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=720&q=80' }
      ]
    },
    ko: {
      id: 'ko',
      code: 'KO',
      nameVi: 'Tiếng Hàn',
      shortNameVi: 'Hàn',
      nativeName: '한국어',
      ttsLang: 'ko-KR',
      voiceAccent: 'ko-KR',
      translateCode: 'ko',
      standardName: 'Chuẩn TOPIK I (Cấp 1–2) → TOPIK II (Cấp 3–6)',
      phoneticsNavLabel: 'Từ vựng & Phát âm',
      phoneticsStudioTitle: 'Bảng Chữ Cái Hangul, Phụ Âm Căng/Bật Hơi & Quy Tắc Batchim',
      phoneticsBadge: 'Hangul & Batchim',
      pairLabelViToTarget: 'Việt → Hàn',
      pairLabelTargetToVi: 'Hàn → Việt',
      analyzerPlaceholder: 'Dán 1 câu Tiếng Hàn (VD: 한국어를 꾸준히 공부하면 자막 없이 드라마를 볼 수 있어요.) để phân tích tiểu từ & đuôi câu...',
      heroPhoto: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1280&q=82',
      heroLocation: 'Seoul & Busan, Hàn Quốc',
      posFilters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'Noun', label: 'Danh từ (명사)' },
        { id: 'Verb', label: 'Động từ (동사)' },
        { id: 'Adjective', label: 'Tính từ (형용사)' },
        { id: 'Structure', label: 'Ngữ pháp / Đuôi câu' },
        { id: 'Collocation', label: 'Cụm cố định (연어)' },
        { id: 'Idiom', label: 'Quán dụng ngữ (관용표현)' }
      ],
      levelMap: {
        A1_A2: { badge: 'TOPIK I (1–2)', label: 'Mất gốc & Sơ cấp (TOPIK I Cấp 1–2)', sub: 'Làm chủ Hangul, nối âm Batchim, 800–1.500 từ & đuôi câu lịch sự -아/어요' },
        B1: { badge: 'TOPIK II (Cấp 3)', label: 'Trung cấp (TOPIK II Cấp 3)', sub: 'Giao tiếp xã hội tự nhiên, bất quy tắc, định ngữ & liên kết nguyên nhân' },
        B2: { badge: 'TOPIK II (Cấp 4)', label: 'Trung cao cấp (TOPIK II Cấp 4)', sub: 'Đọc tin tức, câu gián tiếp, kính ngữ công sở & viết đoạn nghị luận TOPIK 53–54' },
        C1: { badge: 'TOPIK II (5–6)', label: 'Nâng cao (TOPIK II Cấp 5–6)', sub: 'Từ Hán-Hàn học thuật, quán dụng ngữ sâu & diễn đạt chuyên môn chuẩn bản xứ' }
      },
      goals: [
        { id: 'communicative', shortLabel: 'Giao tiếp', title: 'Giao Tiếp Đời Sống & Phản Xạ K-Culture', subtitle: 'Nghe hiểu hội thoại thực tế, nối âm tự nhiên và dùng kính ngữ đúng ngữ cảnh.' },
        { id: 'exam_cert', shortLabel: 'Thi TOPIK', title: 'Luyện Thi TOPIK I & TOPIK II (Cấp 1 → 6)', subtitle: 'Hệ thống ngữ pháp đối chiếu, từ vựng tần suất cao và kỹ năng viết câu 51–54.' },
        { id: 'study_culture', shortLabel: 'Du học Hàn', title: 'Du Học Hàn Quốc & Sinh Hoạt Giảng Đường', subtitle: 'Phỏng vấn visa, thuyết trình đại học, thuê nhà và văn hóa ứng xử Hàn Quốc.' },
        { id: 'work_tech', shortLabel: 'Công sở FDI', title: 'Tiếng Hàn Doanh Nghiệp, Biên Phiên Dịch & IT', subtitle: 'Làm việc tại doanh nghiệp Hàn Quốc, viết email báo cáo và họp dự án.' }
      ],
      starterVocab: [
        { lang: 'ko', word: '꾸준히', phonetic: 'kku-jun-hi', grammarTag: 'Adverb', cefrLevel: 'TOPIK 2', translation: 'đều đặn, bền bỉ không ngừng', context: '매일 15분씩 꾸준히 한국어를 연습하고 있어요.', imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=720&q=80' },
        { lang: 'ko', word: '익숙해지다', phonetic: 'ik-su-kae-ji-da', grammarTag: 'Verb', cefrLevel: 'TOPIK 3', translation: 'trở nên quen thuộc với', context: '처음에는 발음이 어려웠지만 이제 많이 익숙해졌어요.', imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=720&q=80' },
        { lang: 'ko', word: '약속을 지키다', phonetic: 'yak-so-geul ji-ki-da', grammarTag: 'Collocation', cefrLevel: 'TOPIK 2', translation: 'giữ lời hứa, đúng hẹn', context: '바쁘더라도 친구와의 약속을 꼭 지키려고 합니다.', imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=720&q=80' },
        { lang: 'ko', word: '-기 때문에', phonetic: '-gi ttae-mu-ne', grammarTag: 'Structure', cefrLevel: 'TOPIK 2', translation: 'vì / bởi vì (nêu lý do rõ ràng)', context: '교통이 편리하기 때문에 지하철로 출근해요.', imageUrl: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=720&q=80' },
        { lang: 'ko', word: '마음에 들다', phonetic: 'ma-eu-me deul-da', grammarTag: 'Idiom', cefrLevel: 'TOPIK 3', translation: 'ưng ý, vừa lòng, hợp gu', context: '새로 찾은 조용한 카페가 정말 마음에 들어요.', imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=720&q=80' }
      ]
    },
    de: {
      id: 'de',
      code: 'DE',
      nameVi: 'Tiếng Đức',
      shortNameVi: 'Đức',
      nativeName: 'Deutsch',
      ttsLang: 'de-DE',
      voiceAccent: 'de-DE',
      translateCode: 'de',
      standardName: 'Chuẩn Goethe / Telc CEFR A1 → C1 (kèm giống der/die/das)',
      phoneticsNavLabel: 'Từ vựng & Phát âm',
      phoneticsStudioTitle: 'Phát Âm Tiếng Đức: Umlaut (ä, ö, ü), ß, Âm ch/r & Nguyên Âm Đôi',
      phoneticsBadge: 'Phonetik & Umlaut',
      pairLabelViToTarget: 'Việt → Đức',
      pairLabelTargetToVi: 'Đức → Việt',
      analyzerPlaceholder: 'Dán 1 câu Tiếng Đức (VD: Obwohl das Wetter heute kalt ist, gehe ich im Park spazieren.) để phân tích vị trí động từ V2/Nebensatz & cách...',
      heroPhoto: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1280&q=82',
      heroLocation: 'Berlin, München & Heidelberg, Đức',
      posFilters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'Noun', label: 'Danh từ (der/die/das)' },
        { id: 'Verb', label: 'Động từ & Tách ghép' },
        { id: 'Adjective', label: 'Tính từ & Trạng từ' },
        { id: 'Structure', label: 'Cấu trúc & Giới từ' },
        { id: 'Collocation', label: 'Cụm Nomen-Verb' },
        { id: 'Idiom', label: 'Thành ngữ (Redewendung)' }
      ],
      levelMap: {
        A1_A2: { badge: 'Goethe A1–A2', label: 'Mất gốc & Sơ cấp (Goethe A1–A2)', sub: 'Giống der/die/das, trật tự V2, Akkusativ/Dativ, động từ tách & Perfekt' },
        B1: { badge: 'Goethe B1', label: 'Trung cấp (Goethe / Telc B1)', sub: 'Câu phụ Nebensatz (weil, dass, obwohl), bị động Vorgangspassiv & giao tiếp độc lập' },
        B2: { badge: 'Goethe B2', label: 'Trung cao cấp (Goethe B2)', sub: 'Konjunktiv II, Genitiv, cụm Nomen-Verb-Verbindungen & thảo luận nghề nghiệp/du học' },
        C1: { badge: 'Goethe C1–C2', label: 'Nâng cao (Goethe C1 / TestDaF)', sub: 'Định ngữ mở rộng Partizipialattribute, Konjunktiv I & văn phong học thuật đại học' }
      },
      goals: [
        { id: 'communicative', shortLabel: 'Giao tiếp', title: 'Giao Tiếp Đời Sống Tại Đức – Áo – Thụy Sĩ', subtitle: 'Phản xạ nói tự nhiên, nhớ chắc mạo từ der/die/das và hội thoại thực tế.' },
        { id: 'exam_cert', shortLabel: 'Goethe / Telc', title: 'Luyện Thi Chứng Chỉ Goethe / Telc (A1 → C1)', subtitle: 'Ôn trọn 4 kỹ năng Lesen, Hören, Schreiben, Sprechen theo chuẩn đề Goethe.' },
        { id: 'study_culture', shortLabel: 'Du học & Nghề', title: 'Du Học Đại Học & Du Học Nghề Đức (Ausbildung)', subtitle: 'Từ vựng phỏng vấn lãnh sự, đời sống tại Đức, y tế, kỹ thuật và hành chính.' },
        { id: 'work_tech', shortLabel: 'Công sở & Kỹ thuật', title: 'Tiếng Đức Công Sở, Kỹ Thuật & Y Điều Dưỡng', subtitle: 'Viết email trang trọng (Sie), họp chuyên môn và cụm Nomen-Verb chuẩn mực.' }
      ],
      starterVocab: [
        { lang: 'de', word: 'die Gewohnheit', phonetic: '/diː ɡəˈvoːnhaɪ̯t/', grammarTag: 'Noun', cefrLevel: 'B1', translation: 'thói quen (số nhiều: die Gewohnheiten)', context: 'Eine gute Gewohnheit am Morgen verändert den ganzen Tag.', imageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=720&q=80' },
        { lang: 'de', word: 'sich gewöhnen an', phonetic: '/zɪç ɡəˈvøːnən an/', grammarTag: 'Verb', cefrLevel: 'B1', translation: 'làm quen với (+ Akkusativ)', context: 'Ich habe mich schnell an das kühle Wetter in Berlin gewöhnt.', imageUrl: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=720&q=80' },
        { lang: 'de', word: 'der Fortschritt', phonetic: '/deːɐ̯ ˈfɔʁtʃʁɪt/', grammarTag: 'Noun', cefrLevel: 'B1', translation: 'sự tiến bộ (số nhiều: die Fortschritte)', context: 'Mit täglicher Übung macht man beim Sprechen große Fortschritte.', imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=720&q=80' },
        { lang: 'de', word: 'eine Entscheidung treffen', phonetic: '/ˈaɪ̯nə ɛntˈʃaɪ̯dʊŋ ˈtʁɛfn̩/', grammarTag: 'Collocation', cefrLevel: 'B2', translation: 'đưa ra quyết định (Nomen-Verb)', context: 'Nach langem Überlegen hat sie eine wichtige Entscheidung getroffen.', imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=720&q=80' },
        { lang: 'de', word: 'Übung macht den Meister', phonetic: '/ˈyːbʊŋ maxt deːn ˈmaɪ̯stɐ/', grammarTag: 'Idiom', cefrLevel: 'A2', translation: 'có công mài sắt có ngày nên kim (luyện tập tạo nên bậc thầy)', context: 'Hab keine Angst vor Fehlern – Übung macht den Meister!', imageUrl: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=720&q=80' }
      ]
    },
    ja: {
      id: 'ja',
      code: 'JA',
      nameVi: 'Tiếng Nhật',
      shortNameVi: 'Nhật',
      nativeName: '日本語',
      ttsLang: 'ja-JP',
      voiceAccent: 'ja-JP',
      translateCode: 'ja',
      standardName: 'Chuẩn JLPT N5 → N1 (Kanji + Kana / Romaji)',
      phoneticsNavLabel: 'Từ vựng & Phát âm',
      phoneticsStudioTitle: 'Bảng 50 Âm Hiragana & Katakana, Biến Âm, Ghép Âm & Trường/Xúc Âm',
      phoneticsBadge: '50 Âm Kana',
      pairLabelViToTarget: 'Việt → Nhật',
      pairLabelTargetToVi: 'Nhật → Việt',
      analyzerPlaceholder: 'Dán 1 câu Tiếng Nhật (VD: 毎日少しずつ練習すれば、自然な日本語が話せるようになります。) để phân tích trợ từ & chia thể động từ...',
      heroPhoto: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1280&q=82',
      heroLocation: 'Tokyo & Kyoto, Nhật Bản',
      posFilters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'Noun', label: 'Danh từ (名詞)' },
        { id: 'Verb', label: 'Động từ (動詞)' },
        { id: 'Adjective', label: 'Tính từ (-い / -な)' },
        { id: 'Structure', label: 'Mẫu ngữ pháp (文型)' },
        { id: 'Collocation', label: 'Cụm từ & Kính ngữ' },
        { id: 'Idiom', label: 'Quán dụng ngữ (慣用句)' }
      ],
      levelMap: {
        A1_A2: { badge: 'JLPT N5', label: 'Mất gốc & Sơ cấp (JLPT N5)', sub: 'Hiragana/Katakana, 100 Kanji đầu tiên, trợ từ cơ bản & lịch sự です/ます' },
        B1: { badge: 'JLPT N4', label: 'Sơ trung cấp (JLPT N4)', sub: '300 Kanji, thành thạo thể て/ない/た, khả năng, điều kiện, cho–nhận & hội thoại' },
        B2: { badge: 'JLPT N3', label: 'Trung cấp (JLPT N3)', sub: '650 Kanji, bị động/sai khiến, kính ngữ cơ bản & đọc hiểu văn bản thực tế' },
        C1: { badge: 'JLPT N2–N1', label: 'Nâng cao (JLPT N2–N1)', sub: '1.000–2.000 Kanji, Keigo thương mại, cấu trúc học thuật & báo chí chuyên sâu' }
      },
      goals: [
        { id: 'communicative', shortLabel: 'Giao tiếp Kaiwa', title: 'Giao Tiếp Kaiwa Tự Nhiên & Đời Sống Nhật Bản', subtitle: 'Phản xạ nghe nói tự nhiên, nắm chắc thể thường/lịch sự và ngữ điệu chuẩn Tokyo.' },
        { id: 'exam_cert', shortLabel: 'Thi JLPT', title: 'Luyện Thi Chứng Chỉ JLPT (N5 → N1)', subtitle: 'Tổng hợp từ vựng, Kanji, mẫu ngữ pháp phân hóa và đề luyện 45 phút sát chuẩn.' },
        { id: 'study_culture', shortLabel: 'Du học & Văn hóa', title: 'Du Học Nhật Bản & Khám Phá Văn Hóa Bản Địa', subtitle: 'Ngôn ngữ trường học, giao tiếp lịch thiệp, du lịch và văn hóa ứng xử tại Nhật.' },
        { id: 'work_tech', shortLabel: 'Công sở & IT Nhật', title: 'Tiếng Nhật Doanh Nghiệp (Keigo) & Kỹ Sư BrSE/IT', subtitle: 'Kính ngữ Hou-Ren-Sou, viết email thương mại và họp dự án với khách hàng Nhật.' }
      ],
      starterVocab: [
        { lang: 'ja', word: '習慣 (しゅうかん)', phonetic: 'shuukan', grammarTag: 'Noun', cefrLevel: 'N4', translation: 'thói quen, tập quán', context: '毎朝十五分読書する習慣をつけています。', imageUrl: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=720&q=80' },
        { lang: 'ja', word: '慣れる (なれる)', phonetic: 'nareru', grammarTag: 'Verb', cefrLevel: 'N4', translation: 'quen với, thích nghi với (đi với trợ từ に)', context: '日本の生活にも少しずつ慣れてきました。', imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=720&q=80' },
        { lang: 'ja', word: '役に立つ (やくにたつ)', phonetic: 'yaku ni tatsu', grammarTag: 'Collocation', cefrLevel: 'N4', translation: 'hữu ích, có ích cho', context: 'この表現は仕事でも旅行でもとても役に立ちます。', imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=720&q=80' },
        { lang: 'ja', word: '〜ようになる', phonetic: '~you ni naru', grammarTag: 'Structure', cefrLevel: 'N4', translation: 'trở nên có thể làm gì (sự thay đổi năng lực/thói quen)', context: '毎日練習して、日本語のニュースが聞けるようになりました。', imageUrl: 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=720&q=80' },
        { lang: 'ja', word: '継続は力なり (けいぞくはちからなり)', phonetic: 'keizoku wa chikara nari', grammarTag: 'Idiom', cefrLevel: 'N2', translation: 'kiên trì bền bỉ tạo nên sức mạnh', context: '語学の勉強はまさに「継続は力なり」だと思います。', imageUrl: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=720&q=80' }
      ]
    }
  };

  const LEARNING_TRACKS = {
    communicative: {
      id: 'communicative',
      icon: '',
      shortLabel: 'Giao tiếp',
      title: 'Giao Tiếp & Phản Xạ Đời Sống',
      badgeColor: 'emerald',
      subtitle: 'Nghe hiểu tự nhiên, nắm vững cụm từ thực tế và phản xạ nói viết hàng ngày.',
      examMapping: { A1_A2: 'Giao tiếp Cơ bản', B1: 'Phản xạ Tự nhiên', B2: 'Giao tiếp Trôi chảy', C1: 'Tự nhiên như Bản xứ' },
      defaultGoalTitle: 'Giao tiếp trôi chảy mỗi ngày',
      aiRubricHint: 'Ưu tiên cách diễn đạt tự nhiên, gần gũi của người bản xứ trong hội thoại hàng ngày.',
      recommendedPacks: ['home_daily', 'travel_hospitality', 'food_shopping', 'health_fitness', 'core_3000'],
      stepCustomizations: {
        1: { title: 'Khám phá', desc: 'Chọn video thực tế đúng ngôn ngữ & trình độ' },
        2: { title: 'Hiểu ngữ cảnh', desc: 'Xem phụ đề song ngữ & tách cụm tự nhiên' },
        3: { title: 'Luyện nghe', desc: 'Nghe phản xạ & chép chính tả 3 câu' },
        4: { title: 'Chọn lọc từ', desc: 'Lưu 5–7 cụm từ đắt giá kèm ảnh' },
        5: { title: 'Vận dụng', desc: 'Đặt câu chủ động theo ngữ cảnh' },
        6: { title: 'Ôn tập SM-2', desc: 'Kiểm tra nhanh & lên lịch nhắc nhớ' }
      }
    },
    exam_cert: {
      id: 'exam_cert',
      icon: '',
      shortLabel: 'Luyện thi',
      title: 'Luyện Thi Chứng Chỉ Quốc Tế',
      badgeColor: 'indigo',
      subtitle: 'Hệ thống từ vựng cốt lõi, cấu trúc ngữ pháp trọng tâm và đề thi tiêu chuẩn.',
      examMapping: { A1_A2: 'Nền tảng Sơ cấp', B1: 'Chứng chỉ Trung cấp', B2: 'Chứng chỉ Trung cao', C1: 'Chứng chỉ Cao cấp' },
      defaultGoalTitle: 'Đạt chứng chỉ mục tiêu đúng hạn',
      aiRubricHint: 'Chấm kỹ độ chính xác ngữ pháp, vốn từ học thuật/chứng chỉ và tính mạch lạc.',
      recommendedPacks: ['core_3000', 'school_education'],
      stepCustomizations: {
        1: { title: 'Nghe chuẩn thi', desc: 'Chọn bài nghe sát thang cấp độ chứng chỉ' },
        3: { title: 'Bắt từ khóa', desc: 'Luyện nghe chi tiết & chép chính tả' },
        4: { title: 'Lọc từ trọng tâm', desc: 'Chọn 5–7 từ vựng & cấu trúc ăn điểm' },
        5: { title: 'Viết chuẩn cấu trúc', desc: 'Thực hành đặt câu chuẩn ngữ pháp bài thi' }
      }
    },
    study_culture: {
      id: 'study_culture',
      icon: '',
      shortLabel: 'Du học & Văn hóa',
      title: 'Du Học & Văn Hóa Bản Địa',
      badgeColor: 'amber',
      subtitle: 'Ngôn ngữ trường học, đời sống du học sinh, du lịch và văn hóa ứng xử bản xứ.',
      examMapping: { A1_A2: 'Nhập môn Đời sống', B1: 'Hòa nhập Bản địa', B2: 'Giảng đường Đại học', C1: 'Nghiên cứu Học thuật' },
      defaultGoalTitle: 'Sẵn sàng du học & khám phá văn hóa bản xứ',
      aiRubricHint: 'Chú trọng sự lịch thiệp, phù hợp văn hóa bản địa và bối cảnh học tập/sinh hoạt.',
      recommendedPacks: ['school_education', 'travel_hospitality', 'food_shopping'],
      stepCustomizations: {
        1: { title: 'Khám phá văn hóa', desc: 'Chọn video đời sống & văn hóa bản địa' },
        4: { title: 'Lưu mẫu câu', desc: 'Chọn 5–7 từ vựng sinh hoạt & học đường' },
        5: { title: 'Ứng dụng thực tế', desc: 'Viết câu giao tiếp lịch sự đúng tình huống' }
      }
    },
    ielts: {
      id: 'ielts',
      icon: '',
      shortLabel: 'IELTS',
      title: 'Luyện Thi IELTS (5.0 → 8.0+)',
      badgeColor: 'indigo',
      subtitle: 'Tăng vốn từ học thuật, Paraphrasing và cấu trúc câu ăn điểm Writing & Speaking.',
      examMapping: { A1_A2: 'IELTS 4.0–5.0', B1: 'IELTS 5.5–6.0', B2: 'IELTS 6.5–7.0', C1: 'IELTS 7.5–8.5+' },
      defaultGoalTitle: 'Chinh phục IELTS mục tiêu đúng hạn',
      aiRubricHint: 'Chấm câu theo tiêu chí IELTS Writing & Speaking: Lexical Resource và Grammatical Range.',
      recommendedPacks: ['ielts_academic', 'environment_society', 'school_education', 'tech_science', 'core_3000'],
      stepCustomizations: {
        1: { title: 'Nghe học thuật', desc: 'Chọn bài nghe sát chủ đề IELTS' },
        3: { title: 'Bắt từ khóa', desc: 'Luyện nghe chi tiết & chép chính tả' },
        4: { title: 'Lọc Collocations', desc: 'Chọn 5–7 từ học thuật ăn điểm' },
        5: { title: 'Viết câu Band 7+', desc: 'Thực hành Paraphrasing chuẩn ngữ pháp' }
      }
    },
    toeic: {
      id: 'toeic',
      icon: '',
      shortLabel: 'TOEIC',
      title: 'Luyện Thi TOEIC & Tiếng Anh Thương Mại',
      badgeColor: 'teal',
      subtitle: 'Làm chủ hội thoại công sở, email đối tác và trọn bộ 600 từ vựng TOEIC cốt lõi.',
      examMapping: { A1_A2: 'TOEIC 350–450', B1: 'TOEIC 500–650', B2: 'TOEIC 700–850', C1: 'TOEIC 900+' },
      defaultGoalTitle: 'Đạt chứng chỉ TOEIC mục tiêu',
      aiRubricHint: 'Chấm câu theo văn phong công sở & thương mại: lịch sự, ngắn gọn, chuyên nghiệp.',
      recommendedPacks: ['toeic_600', 'office_business', 'travel_hospitality', 'food_shopping', 'core_3000'],
      stepCustomizations: {
        1: { title: 'Nghe công sở', desc: 'Chọn tình huống họp hành & giao dịch' },
        4: { title: 'Lọc từ TOEIC', desc: 'Lưu 5–7 từ thương mại trọng tâm' },
        5: { title: 'Viết câu Email', desc: 'Đặt câu chuyên nghiệp nơi làm việc' }
      }
    },
    thpt: {
      id: 'thpt',
      icon: '',
      shortLabel: 'THPT QG',
      title: 'Ôn Thi THPT Quốc Gia (8.5 – 9.5+)',
      badgeColor: 'amber',
      subtitle: 'Bám sát chương trình mới, hệ thống chắc ngữ pháp phân hóa và cụm động từ.',
      examMapping: { A1_A2: 'THPT 5.5–6.5', B1: 'THPT 7.0–8.0', B2: 'THPT 8.5–9.2', C1: 'THPT 9.5+' },
      defaultGoalTitle: 'Bứt phá 9+ Tiếng Anh THPT Quốc gia',
      aiRubricHint: 'Chấm kỹ ngữ pháp đề thi THPT Quốc gia (thì, mệnh đề quan hệ, giới từ, Collocations).',
      recommendedPacks: ['thpt_exam_collocations', 'school_education', 'family_full', 'environment_society', 'core_3000'],
      stepCustomizations: {
        1: { title: 'Nghe chủ điểm', desc: 'Chọn bài nghe sát chủ đề đọc hiểu THPT' },
        4: { title: 'Lọc cụm tủ', desc: 'Thu thập 5–7 Collocations & Phrasal Verbs' },
        5: { title: 'Chắc ngữ pháp', desc: 'Đặt câu tránh bẫy ngữ pháp thường gặp' }
      }
    },
    work_tech: {
      id: 'work_tech',
      icon: '',
      shortLabel: 'Công sở & IT',
      title: 'Ngôn Ngữ Công Sở, Thương Mại & Công Nghệ',
      badgeColor: 'blue',
      subtitle: 'Tự tin họp dự án, viết email đối tác, thuyết trình và làm việc quốc tế.',
      examMapping: { A1_A2: 'Đọc hiểu Cơ bản', B1: 'Trao đổi Dự án', B2: 'Thuyết trình & Họp', C1: 'Làm việc Quốc tế' },
      defaultGoalTitle: 'Sử dụng ngoại ngữ thành thạo trong công việc',
      aiRubricHint: 'Chấm câu theo phong cách công việc quốc tế: rõ ý, lịch sự, chuẩn thuật ngữ.',
      recommendedPacks: ['tech_science', 'office_business', 'core_3000'],
      stepCustomizations: {
        1: { title: 'Nghe thực tế', desc: 'Chọn video công nghệ & công việc' },
        4: { title: 'Lọc thuật ngữ', desc: 'Chọn 5–7 cụm từ ứng dụng cao' },
        5: { title: 'Diễn đạt rõ ý', desc: 'Viết câu trình bày giải pháp mạch lạc' }
      }
    }
  };

  const LEVEL_TIERS = {
    A1_A2: {
      id: 'A1_A2',
      shortLabel: 'Mất gốc & Sơ cấp',
      title: 'Mất Gốc & Sơ Cấp',
      cefr: 'A2',
      targetBand: 'A1–A2',
      proficiencyScore: 30,
      dictationMaskRatio: 0.22,
      desc: 'Xây nền phát âm, từ vựng cốt lõi có ảnh và mẫu câu đơn thông dụng.'
    },
    B1: {
      id: 'B1',
      shortLabel: 'Trung cấp',
      title: 'Trung Cấp Vững Vàng',
      cefr: 'B1',
      targetBand: 'B1',
      proficiencyScore: 52,
      dictationMaskRatio: 0.32,
      desc: 'Nghe hội thoại tự nhiên, mở rộng cấu trúc nối câu và viết đoạn mạch lạc.'
    },
    B2: {
      id: 'B2',
      shortLabel: 'Trung cao cấp',
      title: 'Trung Cao Cấp',
      cefr: 'B2',
      targetBand: 'B2',
      proficiencyScore: 72,
      dictationMaskRatio: 0.42,
      desc: 'Làm chủ cụm từ học thuật, câu phức và thảo luận chuyên sâu.'
    },
    C1: {
      id: 'C1',
      shortLabel: 'Nâng cao',
      title: 'Nâng Cao & Học Thuật',
      cefr: 'C1',
      targetBand: 'C1',
      proficiencyScore: 88,
      dictationMaskRatio: 0.5,
      desc: 'Đọc tài liệu nguyên bản, nghe tốc độ bản xứ và viết lập luận sắc bén.'
    }
  };

  function normalizeLanguageId(rawId) {
    const s = String(rawId || '').trim().toLowerCase();
    if (s === 'zh' || s.startsWith('zh-') || s === 'cn') return 'zh';
    if (s === 'ko' || s.startsWith('ko-') || s === 'kr') return 'ko';
    if (s === 'de' || s.startsWith('de-')) return 'de';
    if (s === 'ja' || s.startsWith('ja-') || s === 'jp') return 'ja';
    return 'en';
  }

  function matchesItemLang(item, activeLang = 'en') {
    const itemLang = normalizeLanguageId(item?.lang || 'en');
    const target = normalizeLanguageId(activeLang || 'en');
    return itemLang === target;
  }

  function getLanguageMeta(langId = 'en') {
    const norm = normalizeLanguageId(langId);
    return STUDY_LANGUAGES[norm] || STUDY_LANGUAGES.en;
  }

  function detectSpeechLang(text, explicitCode = '') {
    const code = String(explicitCode || '').toLowerCase();
    if (code.startsWith('vi')) return 'vi-VN';
    if (code.startsWith('zh')) return 'zh-CN';
    if (code.startsWith('ja')) return 'ja-JP';
    if (code.startsWith('ko')) return 'ko-KR';
    if (code.startsWith('fr')) return 'fr-FR';
    if (code.startsWith('de')) return 'de-DE';
    if (code.startsWith('es')) return 'es-ES';
    if (code.startsWith('ru')) return 'ru-RU';
    if (code.startsWith('th')) return 'th-TH';
    if (code.startsWith('en-gb') || code === 'uk') return 'en-GB';
    if (code.startsWith('en')) return 'en-US';
    const s = String(text || '');
    if (/[\u3040-\u30ff]/.test(s)) return 'ja-JP';
    if (/[\uac00-\ud7af\u1100-\u11ff]/.test(s)) return 'ko-KR';
    if (/[\u4e00-\u9fff]/.test(s)) return 'zh-CN';
    if (/[\u0400-\u04ff]/.test(s)) return 'ru-RU';
    if (/[\u0e00-\u0e7f]/.test(s)) return 'th-TH';
    if (/[äöüßÄÖÜ]/.test(s) && !/[ăâđêôơư]/i.test(s)) return 'de-DE';
    if (/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(s)) return 'vi-VN';
    return 'en-US';
  }

  function normalizeTrackId(id, langId = 'en') {
    const lang = getLanguageMeta(langId);
    const validGoalIds = new Set(lang.goals.map((g) => g.id));
    if (validGoalIds.has(id)) return id;
    if (lang.id !== 'en' && ['ielts', 'toeic', 'thpt'].includes(String(id || ''))) {
      return 'exam_cert';
    }
    if (lang.id === 'en' && id === 'exam_cert') {
      return 'ielts';
    }
    if (LEARNING_TRACKS[id] && validGoalIds.has(id)) return id;
    return lang.goals[0]?.id || 'communicative';
  }

  function normalizeLevelTier(tier, fallbackCefr = 'A2') {
    if (LEVEL_TIERS[tier]) return tier;
    const up = String(fallbackCefr || '').toUpperCase();
    if (up.includes('HSK 5') || up.includes('HSK 6') || up.includes('HSK5') || up.includes('HSK6')) return 'C1';
    if (up.includes('HSK 4') || up.includes('HSK4')) return 'B2';
    if (up.includes('HSK 3') || up.includes('HSK3')) return 'B1';
    if (up.includes('HSK 1') || up.includes('HSK 2') || up.includes('HSK1') || up.includes('HSK2')) return 'A1_A2';

    if (up.includes('TOPIK 5') || up.includes('TOPIK 6') || up.includes('CẤP 5') || up.includes('5–6')) return 'C1';
    if (up.includes('TOPIK 4') || up.includes('CẤP 4')) return 'B2';
    if (up.includes('TOPIK 3') || up.includes('CẤP 3')) return 'B1';
    if (up.includes('TOPIK 1') || up.includes('TOPIK 2') || up.includes('TOPIK I')) return 'A1_A2';

    if (up.includes('N1') || up.includes('N2')) return 'C1';
    if (up.includes('N3')) return 'B2';
    if (up.includes('N4')) return 'B1';
    if (up.includes('N5')) return 'A1_A2';

    if (up.includes('C1') || up.includes('C2')) return 'C1';
    if (up.includes('B2')) return 'B2';
    if (up.includes('B1') && !up.includes('A2')) return 'B1';
    return 'A1_A2';
  }

  function getTrackMeta(trackId, langId = 'en') {
    const lang = getLanguageMeta(langId);
    const normTrack = normalizeTrackId(trackId, lang.id);
    const base = LEARNING_TRACKS[normTrack] || LEARNING_TRACKS.communicative;
    const langGoal = lang.goals.find((g) => g.id === normTrack) || lang.goals[0];
    return {
      ...base,
      id: langGoal?.id || base.id,
      shortLabel: langGoal?.shortLabel || base.shortLabel,
      title: langGoal?.title || base.title,
      subtitle: langGoal?.subtitle || base.subtitle
    };
  }

  function getLevelMeta(levelTier, fallbackCefr, langId = 'en') {
    const lang = getLanguageMeta(langId);
    const norm = normalizeLevelTier(levelTier, fallbackCefr);
    const base = LEVEL_TIERS[norm] || LEVEL_TIERS.A1_A2;
    const langLv = lang.levelMap[norm] || lang.levelMap.A1_A2;
    return {
      ...base,
      badge: langLv.badge,
      shortLabel: `${langLv.badge} · ${base.shortLabel}`,
      title: langLv.label,
      desc: langLv.sub
    };
  }

  function getActiveLearnerSummary(profile = {}) {
    const lang = getLanguageMeta(profile?.studyLanguage || 'en');
    const slot = profile?.languageProfiles?.[lang.id] || null;
    const rawTrack = slot?.learningTrack || profile?.learningTrack;
    const track = getTrackMeta(rawTrack, lang.id);
    const checkValidBand = root.TeleCore?.Schema?.isBandValidForLang;
    const rawBand = slot?.targetBand || profile?.targetBand || slot?.currentCefr || profile?.currentCefr || '';
    const safeBand = typeof checkValidBand === 'function'
      ? (checkValidBand(rawBand, lang.id) ? rawBand : (slot?.currentCefr || ''))
      : rawBand;
    const safeTier = slot?.levelTier || (typeof checkValidBand === 'function' && !checkValidBand(profile?.targetBand || '', lang.id) ? 'A1_A2' : profile?.levelTier);
    const level = getLevelMeta(safeTier, safeBand, lang.id);
    const customGoal = String(profile?.customGoalNote || '').trim();
    return {
      lang,
      track,
      level,
      examLabel: level.title,
      customGoal,
      pillText: `${level.badge} · ${track.shortLabel}`,
      bannerHeadline: `Phiên học ${lang.nameVi} hôm nay (${level.badge}) · ${track.shortLabel}`
    };
  }

  function applyRoadmapToState(
    { studyLanguage, trackId = 'communicative', levelTier = 'A1_A2', dailyMins = 15, nickname = '', customGoalNote = '', targetDate = '' },
    { userProfile, dailySession, deskConfig }
  ) {
    const lang = getLanguageMeta(studyLanguage || userProfile?.studyLanguage || 'en');
    const track = getTrackMeta(trackId, lang.id);
    const level = getLevelMeta(levelTier, null, lang.id);
    const mins = [10, 12, 15, 25, 45].includes(Number(dailyMins)) ? Number(dailyMins) : 15;
    const goalTitleText = customGoalNote && customGoalNote.trim()
      ? customGoalNote.trim()
      : `${lang.nameVi} ${level.badge} — ${track.shortLabel}`;

    const prevLangProfiles = (userProfile?.languageProfiles && typeof userProfile.languageProfiles === 'object')
      ? { ...userProfile.languageProfiles }
      : {};

    const updatedSlot = {
      ...(prevLangProfiles[lang.id] || {}),
      learningTrack: track.id,
      levelTier: level.id,
      customGoalNote: goalTitleText,
      roadmapConfigured: true,
      currentCefr: level.cefr,
      targetBand: level.badge,
      proficiencyScore: level.proficiencyScore,
      dictationMaskRatio: level.dictationMaskRatio,
      updatedAt: Date.now()
    };
    prevLangProfiles[lang.id] = updatedSlot;

    const nextProfile = {
      ...(userProfile || {}),
      studyLanguage: lang.id,
      learningTrack: track.id,
      levelTier: level.id,
      customGoalNote: goalTitleText,
      roadmapConfigured: true,
      currentCefr: level.cefr,
      targetBand: level.badge,
      proficiencyScore: level.proficiencyScore,
      dictationMaskRatio: level.dictationMaskRatio,
      languageProfiles: prevLangProfiles,
      updatedAt: Date.now()
    };

    const nextDesk = {
      ...(deskConfig || {}),
      sessionGoalMins: mins
    };
    if (nickname && nickname.trim()) {
      nextDesk.nickname = nickname.trim();
    }
    nextDesk.goalCountdown = {
      title: goalTitleText,
      targetDate: targetDate || nextDesk.goalCountdown?.targetDate || '2027-06-30'
    };
    nextDesk._autoTrackGoal = true;

    const nextSession = {
      ...(dailySession || {}),
      targetMinutes: mins,
      explorePrefs: {
        ...(dailySession?.explorePrefs || {}),
        levelDeck: level.id,
        trackFilter: track.id,
        category: 'all',
        cefrFilter: '',
        strictDuration5to10: false
      }
    };

    if (nextSession.steps) {
      const baseSteps = {
        1: { title: 'Khám phá', desc: `Chọn video ${lang.nameVi} cấp độ ${level.badge}` },
        2: { title: 'Hiểu nội dung', desc: 'Xem phụ đề song ngữ & chạm tra từ' },
        3: { title: 'Luyện nghe', desc: 'Nghe phản xạ & chép chính tả 3 câu' },
        4: { title: 'Chọn lọc', desc: 'Chốt 5–7 từ đắt giá kèm ảnh' },
        5: { title: 'Vận dụng', desc: 'Nghe đoán từ & đặt câu chủ động' },
        6: { title: 'Đánh giá', desc: 'Mini-quiz & lên lịch ôn SM-2' }
      };
      for (let i = 1; i <= 6; i++) {
        if (nextSession.steps[i]) {
          const custom = track.stepCustomizations?.[i] || baseSteps[i];
          nextSession.steps[i].title = custom.title || baseSteps[i].title;
          nextSession.steps[i].desc = i === 1
            ? `Chọn video ${lang.nameVi} cấp độ ${level.badge}`
            : (custom.desc || baseSteps[i].desc);
        }
      }
    }

    return {
      userProfile: nextProfile,
      deskConfig: nextDesk,
      dailySession: nextSession,
      nextProfile,
      nextDesk,
      nextSession
    };
  }

  const __TELE_BOOL_PROPS = {
    disabled: 'disabled',
    checked: 'checked',
    selected: 'selected',
    readonly: 'readOnly',
    readOnly: 'readOnly',
    multiple: 'multiple',
    required: 'required',
    hidden: 'hidden',
    autofocus: 'autofocus',
    open: 'open',
    novalidate: 'noValidate',
    noValidate: 'noValidate'
  };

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

  /**
   * Renders the SVG Language Flag Switcher inside Dashboard Topbar, Sidepanel Header, or Popup Header.
   * Modes:
   * - 'studio': Full flag bar with 5 crisp SVG flags + active language name + current level badge
   * - 'compact': Compact 5 SVG flag buttons + active badge pill for Side Panel / Popup headers
   */
  function renderLanguageFlagSwitcher(container, {
    activeLang = 'en',
    profile = null,
    variant = 'studio',
    onSelectLanguage
  } = {}) {
    if (!container || typeof document === 'undefined') return;
    const normActive = normalizeLanguageId(activeLang || profile?.studyLanguage || 'en');
    const summary = getActiveLearnerSummary({ ...(profile || {}), studyLanguage: normActive });

    const wrap = el('div', {
      className: `tele-lang-flag-switcher tele-lang-flag-switcher--${variant}`,
      role: 'group',
      'aria-label': 'Chọn ngôn ngữ học tập độc lập'
    });

    const flagsTrack = el('div', { className: 'tele-lang-flags-track' });

    for (const langId of SUPPORTED_LANG_IDS) {
      const meta = STUDY_LANGUAGES[langId];
      const isActive = langId === normActive;
      const slot = profile?.languageProfiles?.[langId];
      const lvMeta = getLevelMeta(
        isActive ? profile?.levelTier : slot?.levelTier,
        isActive ? (profile?.targetBand || profile?.currentCefr) : (slot?.targetBand || slot?.currentCefr),
        langId
      );

      const flagSvg = createFlagSvgElement(langId, {
        width: variant === 'compact' ? 22 : 24,
        height: variant === 'compact' ? 15 : 16,
        className: 'tele-lang-flag-svg'
      });

      const btnChildren = [flagSvg];
      if (variant === 'studio') {
        btnChildren.push(
          el('span', { className: 'tele-lang-flag-label', text: isActive ? meta.nameVi : meta.code })
        );
        if (isActive) {
          btnChildren.push(
            el('span', { className: 'tele-lang-flag-tier', text: lvMeta.badge })
          );
        }
      } else if (variant === 'sidebar') {
        btnChildren.push(
          el('span', { className: 'tele-lang-flag-code-sb', text: meta.code })
        );
      } else if (isActive) {
        btnChildren.push(
          el('span', { className: 'tele-lang-flag-code-active', text: meta.code })
        );
      }

      const btn = el('button', {
        type: 'button',
        className: `tele-lang-flag-btn ${isActive ? 'is-active' : ''}`,
        'data-lang-id': langId,
        'aria-pressed': isActive ? 'true' : 'false',
        title: `${meta.nameVi} (${meta.nativeName}) • ${lvMeta.badge}`,
        onClick: (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (langId === normActive) return;
          if (typeof onSelectLanguage === 'function') {
            onSelectLanguage(langId, meta);
          }
        }
      }, btnChildren);

      flagsTrack.appendChild(btn);
    }

    wrap.appendChild(flagsTrack);

    if (variant === 'compact') {
      wrap.appendChild(
        el('span', {
          className: 'tele-lang-compact-summary',
          text: `${summary.lang.nameVi} · ${summary.level.badge}`
        })
      );
    }

    container.replaceChildren(wrap);
  }

  function renderRoadmapPickerUI(container, { currentProfile, currentDesk, onApply, onImportStarterLangVocab }) {
    if (!container) return;
    let selectedLang = normalizeLanguageId(currentProfile?.studyLanguage || 'en');
    let selectedTrack = normalizeTrackId(currentProfile?.learningTrack, selectedLang);
    let selectedLevel = normalizeLevelTier(currentProfile?.levelTier, currentProfile?.targetBand || currentProfile?.currentCefr);
    let selectedMins = Number(currentDesk?.sessionGoalMins) || 15;
    let nameVal = currentDesk?.nickname && currentDesk.nickname !== 'Bạn học' ? currentDesk.nickname : '';
    let goalNoteVal = currentProfile?.customGoalNote || '';
    let targetDateVal = currentDesk?.goalCountdown?.targetDate || '2027-06-30';
    let addStarterCards = false;

    const loadSlotForLang = (nextLang) => {
      selectedLang = normalizeLanguageId(nextLang);
      const slot = currentProfile?.languageProfiles?.[selectedLang];
      if (slot) {
        selectedTrack = normalizeTrackId(slot.learningTrack, selectedLang);
        selectedLevel = normalizeLevelTier(slot.levelTier, slot.targetBand || slot.currentCefr);
        goalNoteVal = slot.customGoalNote || '';
      } else {
        selectedTrack = normalizeTrackId('communicative', selectedLang);
        selectedLevel = 'A1_A2';
        goalNoteVal = '';
      }
    };

    const draw = () => {
      const langObj = getLanguageMeta(selectedLang);
      const levelObj = getLevelMeta(selectedLevel, null, selectedLang);
      const trackObj = getTrackMeta(selectedTrack, selectedLang);

      const langCards = SUPPORTED_LANG_IDS.map((lid) => {
        const lMeta = STUDY_LANGUAGES[lid];
        const isAct = selectedLang === lid;
        return el('button', {
          type: 'button',
          className: `tele-lang-roadmap-pill ${isAct ? 'active' : ''}`,
          onClick: () => {
            if (lid === selectedLang) return;
            loadSlotForLang(lid);
            draw();
          }
        }, [
          createFlagSvgElement(lid, { width: 22, height: 15, className: 'tele-svg-flag' }),
          el('span', { text: lMeta.nameVi })
        ]);
      });

      const levelCards = Object.entries(langObj.levelMap).map(([tierKey, lv]) =>
        el(
          'button',
          {
            type: 'button',
            className: `tele-level-option-card ${selectedLevel === tierKey ? 'active' : ''}`,
            onClick: () => {
              selectedLevel = tierKey;
              draw();
            }
          },
          [
            el('div', { className: 'tele-loc-top' }, [
              el('strong', { text: lv.badge }),
              el('span', { className: 'tele-loc-cefr', text: `· ${LEVEL_TIERS[tierKey]?.shortLabel || ''}` })
            ]),
            el('p', { text: lv.sub })
          ]
        )
      );

      const goalCards = langObj.goals.map((g) =>
        el(
          'button',
          {
            type: 'button',
            className: `tele-track-option-card ${selectedTrack === g.id ? 'active' : ''}`,
            onClick: () => {
              selectedTrack = g.id;
              draw();
            }
          },
          [
            el('div', { className: 'tele-toc-head' }, [
              el('strong', { text: g.shortLabel })
            ]),
            el('div', { className: 'tele-toc-sub', text: g.subtitle })
          ]
        )
      );

      const minBtns = [10, 15, 25, 45].map((m) =>
        el('button', {
          type: 'button',
          className: `tele-filter-pill ${selectedMins === m ? 'active' : ''}`,
          text: `${m} phút/ngày`,
          onClick: () => {
            selectedMins = m;
            draw();
          }
        })
      );

      const goalInp = el('input', {
        type: 'text',
        className: 'form-control',
        placeholder: `Mục tiêu cụ thể (VD: Đạt ${levelObj.badge} ${langObj.nameVi} sau 3 tháng)...`,
        value: goalNoteVal
      });
      goalInp.addEventListener('input', () => { goalNoteVal = goalInp.value; });

      const nameInp = el('input', {
        type: 'text',
        className: 'form-control',
        placeholder: 'Tên hiển thị (VD: Quang Thắng)...',
        value: nameVal
      });
      nameInp.addEventListener('input', () => { nameVal = nameInp.value; });

      const dateInp = el('input', {
        type: 'date',
        className: 'form-control',
        value: targetDateVal
      });
      dateInp.addEventListener('change', () => { targetDateVal = dateInp.value; });

      const starterChk = el('input', { type: 'checkbox' });
      starterChk.checked = addStarterCards;
      starterChk.addEventListener('change', () => { addStarterCards = starterChk.checked; });

      const summaryBanner = el('div', { className: 'tele-roadmap-preview-box' }, [
        el('div', { style: 'font-weight:750;color:var(--emerald);font-size:13.5px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;' }, [
          createFlagSvgElement(selectedLang, { width: 20, height: 14 }),
          el('span', { text: `Lộ trình đã chọn: ${langObj.nameVi} (${levelObj.badge}) • Mục tiêu ${trackObj.shortLabel} • ${selectedMins} phút/ngày` })
        ])
      ]);

      const saveBtn = el('button', {
        type: 'button',
        className: 'emerald-action-btn',
        style: 'width:100%;height:42px;font-size:13.5px;margin-top:4px;',
        text: `Lưu lộ trình ${langObj.nameVi} (${levelObj.badge})`,
        onClick: async () => {
          if (addStarterCards && typeof onImportStarterLangVocab === 'function') {
            await onImportStarterLangVocab(langObj);
          }
          onApply?.({
            studyLanguage: selectedLang,
            trackId: selectedTrack,
            levelTier: selectedLevel,
            dailyMins: selectedMins,
            nickname: nameVal,
            customGoalNote: goalNoteVal,
            targetDate: targetDateVal
          });
        }
      });

      container.replaceChildren(
        el('div', { className: 'tele-roadmap-builder-wrap' }, [
          el('div', { className: 'form-label', style: 'margin-top:0;', text: '0. Chọn không gian ngôn ngữ học tập (Cô lập tiến độ 100%)' }),
          el('div', { className: 'tele-roadmap-lang-row', style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;' }, langCards),
          el('div', { className: 'form-label', text: `1. Cấp độ ${langObj.nameVi} hiện tại (${langObj.standardName})` }),
          el('div', { className: 'tele-level-grid' }, levelCards),
          el('div', { className: 'form-label', text: '2. Định hướng trọng tâm' }),
          el('div', { className: 'tele-track-grid' }, goalCards),
          el('div', { className: 'form-label', text: '3. Mục tiêu cá nhân & thời lượng mỗi ngày' }),
          goalInp,
          el('div', { className: 'tele-track-goal-pair-grid' }, [nameInp, dateInp]),
          el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:2px;' }, [
            el('div', { className: 'tele-pill-group' }, minBtns),
            el('label', { style: 'display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--text-soft);cursor:pointer;' }, [
              starterChk,
              el('span', { text: `Thêm 5 thẻ từ mẫu ${langObj.nameVi} có ảnh` })
            ])
          ]),
          summaryBanner,
          saveBtn
        ])
      );
    };

    draw();
  }

  root.TeleCore.LearningTracks = {
    SUPPORTED_LANG_IDS,
    STUDY_LANGUAGES,
    LEARNING_TRACKS,
    LEVEL_TIERS,
    createFlagSvgElement,
    renderLanguageFlagSwitcher,
    normalizeLanguageId,
    matchesItemLang,
    getLanguageMeta,
    detectSpeechLang,
    normalizeTrackId,
    normalizeLevelTier,
    getTrackMeta,
    getLevelMeta,
    getActiveLearnerSummary,
    applyRoadmapToState,
    renderRoadmapPickerUI
  };
})();
