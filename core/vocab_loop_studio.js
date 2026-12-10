/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__VOCAB_LOOP_LOADED__) return;
  root.TeleCore.__VOCAB_LOOP_LOADED__ = true;
  if (root.TeleCore.VocabLoop) return;

  const CORE_COMMON_VI_MEANINGS = {
    building: { vi: 'tòa nhà; việc xây dựng', pos: 'Danh từ', cefr: 'A2' },
    resilient: { vi: 'kiên cường, có sức bật tốt', pos: 'Tính từ', cefr: 'B2' },
    habit: { vi: 'thói quen', pos: 'Danh từ', cefr: 'A2' },
    rapidly: { vi: 'nhanh chóng', pos: 'Trạng từ', cefr: 'B1' },
    change: { vi: 'thay đổi; sự chuyển đổi', pos: 'Động từ / Danh từ', cefr: 'A2' },
    digital: { vi: 'kỹ thuật số', pos: 'Tính từ', cefr: 'A2' },
    workplace: { vi: 'nơi làm việc, môi trường công sở', pos: 'Danh từ', cefr: 'B1' },
    require: { vi: 'đòi hỏi, yêu cầu', pos: 'Động từ', cefr: 'B1' },
    consistent: { vi: 'nhất quán, kiên trì đều đặn', pos: 'Tính từ', cefr: 'B2' },
    effort: { vi: 'nỗ lực, sự cố gắng', pos: 'Danh từ', cefr: 'B1' },
    clear: { vi: 'rõ ràng, minh bạch', pos: 'Tính từ', cefr: 'A2' },
    priority: { vi: 'sự ưu tiên, việc trọng tâm', pos: 'Danh từ', cefr: 'B1' },
    instead: { vi: 'thay vì, thay vào đó', pos: 'Trạng từ', cefr: 'A2' },
    feeling: { vi: 'cảm giác, cảm xúc', pos: 'Danh từ', cefr: 'A2' },
    overwhelm: { vi: 'làm quá tải, choáng ngợp', pos: 'Động từ', cefr: 'B2' },
    complex: { vi: 'phức tạp', pos: 'Tính từ', cefr: 'B1' },
    assignment: { vi: 'bài tập, nhiệm vụ được giao', pos: 'Danh từ', cefr: 'B1' },
    proactive: { vi: 'chủ động', pos: 'Tính từ', cefr: 'B2' },
    learner: { vi: 'người học', pos: 'Danh từ', cefr: 'A2' },
    break: { vi: 'chia nhỏ; giờ nghỉ giải lao', pos: 'Động từ / Danh từ', cefr: 'A2' },
    challenge: { vi: 'thử thách, bài toán khó', pos: 'Danh từ', cefr: 'B1' },
    collaborate: { vi: 'hợp tác, phối hợp', pos: 'Động từ', cefr: 'B2' },
    colleague: { vi: 'đồng nghiệp', pos: 'Danh từ', cefr: 'A2' },
    allocate: { vi: 'phân bổ', pos: 'Động từ', cefr: 'C1' },
    focus: { vi: 'tập trung', pos: 'Động từ', cefr: 'A2' },
    focused: { vi: 'tập trung cao độ', pos: 'Tính từ', cefr: 'B1' },
    deliberate: { vi: 'có chủ đích, kỹ lưỡng', pos: 'Tính từ', cefr: 'B2' },
    practice: { vi: 'sự luyện tập, thực hành', pos: 'Danh từ', cefr: 'A2' }
  };

  const STOPWORDS_EN = new Set([
    'the','be','is','am','are','was','were','been','being','to','of','and','a','an','in',
    'that','have','has','had','having','i','you','he','she','it','we','they','me','him',
    'her','us','them','my','your','his','its','our','their','this','these','those','for',
    'not','on','with','as','do','does','did','done','at','but','by','from','or','will',
    'would','can','could','should','may','might','must','if','what','all','so','about',
    'who','into','just','now','very','here','there','how','when','where','why','than',
    'then','also','more','most','some','any','no','yes','one','two','out','up','down'
  ]);
  const STOPWORDS_DE = new Set([
    'der','die','das','den','dem','des','ein','eine','einen','einem','einer','und','oder',
    'aber','nicht','auch','sich','mit','auf','für','von','aus','bei','nach','über','unter',
    'ich','du','er','sie','es','wir','ihr','mein','dein','sein','unser','ist','sind','war',
    'waren','haben','hat','wird','werden','kann','können','wie','was','wenn','weil','dass'
  ]);
  const STOPWORDS_ZH = new Set(['我们','你们','他们','这个','那个','一个','已经','可以','因为','所以','但是','如果','什么','怎么','没有','就是','自己']);
  const STOPWORDS_JA = new Set(['わたし','私','あなた','これ','それ','あれ','こと','もの','ため','よう','ます','です','する','いる','ある','から','まで','そして','しかし']);
  const STOPWORDS_KO = new Set(['그리고','그러나','그래서','하지만','저는','나는','우리','이것','그것','있다','없다','하다','되다','수','더','잘']);

  const SAMPLE_BULK_TEXT_BY_LANG = {
    en: `Building resilient habits in a rapidly changing digital workplace requires consistent effort and clear priorities. Instead of feeling overwhelmed by complex assignments, proactive learners break challenges down, collaborate with colleagues, and allocate twenty focused minutes each morning to deliberate practice.`,
    zh: `习惯 - thói quen\n坚持 - kiên trì\n效率 - hiệu suất\n目标 - mục tiêu\n交流 - giao tiếp\n环境 - môi trường\n经验 - kinh nghiệm\n进步 - tiến bộ`,
    ko: `습관 - thói quen\n꾸준히 - một cách đều đặn\n목표 - mục tiêu\n소통 - sự giao tiếp\n경험 - kinh nghiệm\n집중하다 - tập trung\n발전 - sự phát triển\n자신감 - sự tự tin`,
    de: `die Gewohnheit - thói quen\nder Fortschritt - sự tiến bộ\nkonsequent - kiên định, nhất quán\nzusammenarbeiten - hợp tác\ndie Erfahrung - kinh nghiệm\ndie Priorität - sự ưu tiên\nselbstbewusst - tự tin\nnachhaltig - bền vững`,
    ja: `習慣 - thói quen\n継続 - sự duy trì đều đặn\n目標 - mục tiêu\n効率 - hiệu suất\n経験 - kinh nghiệm\n工夫 - sự tìm tòi khéo léo\n成長 - sự trưởng thành\n自信 - sự tự tin`
  };

  const FALLBACK_DUE_WORDS_BY_LANG = {
    en: [
      { word: 'resilient', translation: 'kiên cường, bền bỉ', phonetic: '/rɪˈzɪliənt/', grammarTag: 'Adjective', cefrLevel: 'C1', lang: 'en', context: 'Engineers designed a resilient network that stays online during storms.' },
      { word: 'figure out', translation: 'tìm ra lời giải', phonetic: '/ˈfɪɡjər aʊt/', grammarTag: 'Phrasal Verb', cefrLevel: 'B1', lang: 'en', context: 'We can figure out what works best in the long run.' },
      { word: 'prioritize', translation: 'ưu tiên', phonetic: '/praɪˈɒrətaɪz/', grammarTag: 'Verb', cefrLevel: 'B2', lang: 'en', context: 'Successful learners prioritize daily active recall over passive reading.' },
      { word: 'collaborate', translation: 'hợp tác', phonetic: '/kəˈlæbəreɪt/', grammarTag: 'Verb', cefrLevel: 'B2', lang: 'en', context: 'Remote teams collaborate effectively when communication stays transparent.' },
      { word: 'sustainable', translation: 'bền vững', phonetic: '/səˈsteɪnəbəl/', grammarTag: 'Adjective', cefrLevel: 'B2', lang: 'en', context: 'Building a sustainable study routine prevents burnout before exams.' },
      { word: 'allocate', translation: 'phân bổ', phonetic: '/ˈæləkeɪt/', grammarTag: 'Verb', cefrLevel: 'C1', lang: 'en', context: 'Try to allocate fifteen minutes each evening to review SM-2 cards.' }
    ],
    zh: [
      { word: '坚持', translation: 'kiên trì, bền bỉ', phonetic: 'jiānchí', grammarTag: 'Động từ', cefrLevel: 'HSK 4', lang: 'zh', context: '每天坚持复习十五分钟生词，口语就会越来越流利。' },
      { word: '习惯', translation: 'thói quen', phonetic: 'xíguàn', grammarTag: 'Danh từ', cefrLevel: 'HSK 3', lang: 'zh', context: '养成良好的阅读习惯对学习中文非常有帮助。' },
      { word: '效率', translation: 'hiệu suất', phonetic: 'xiàolǜ', grammarTag: 'Danh từ', cefrLevel: 'HSK 4', lang: 'zh', context: '提前制定计划能够明显提高我们的工作效率。' },
      { word: '交流', translation: 'giao tiếp, trao đổi', phonetic: 'jiāoliú', grammarTag: 'Động từ', cefrLevel: 'HSK 4', lang: 'zh', context: '多跟母语者交流可以让你掌握更自然的表达。' },
      { word: '经验', translation: 'kinh nghiệm', phonetic: 'jīngyàn', grammarTag: 'Danh từ', cefrLevel: 'HSK 4', lang: 'zh', context: '在实践中积累经验比死记硬背更有效。' },
      { word: '目标', translation: 'mục tiêu', phonetic: 'mùbiāo', grammarTag: 'Danh từ', cefrLevel: 'HSK 4', lang: 'zh', context: '只要目标明确，每一步努力都会带来进步。' }
    ],
    ko: [
      { word: '습관', translation: 'thói quen', phonetic: 'seup-gwan', grammarTag: 'Danh từ', cefrLevel: 'TOPIK 2', lang: 'ko', context: '매일 아침 한국어 문장을 소리 내어 읽는 습관을 기르고 있어요.' },
      { word: '꾸준히', translation: 'một cách đều đặn, kiên trì', phonetic: 'kku-jun-hi', grammarTag: 'Phó từ', cefrLevel: 'TOPIK 3', lang: 'ko', context: '조금씩이라도 꾸준히 복습하면 실력이 눈에 띄게 늘어요.' },
      { word: '소통하다', translation: 'giao tiếp, thấu hiểu', phonetic: 'so-tong-ha-da', grammarTag: 'Động từ', cefrLevel: 'TOPIK 3', lang: 'ko', context: '동료들과 열린 마음으로 소통하면 문제를 빨리 해결할 수 있습니다.' },
      { word: '목표', translation: 'mục tiêu', phonetic: 'mok-pyo', grammarTag: 'Danh từ', cefrLevel: 'TOPIK 3', lang: 'ko', context: '올해 목표는 토픽 4급에 합격하는 것입니다.' },
      { word: '자신감', translation: 'sự tự tin', phonetic: 'ja-sin-gam', grammarTag: 'Danh từ', cefrLevel: 'TOPIK 3', lang: 'ko', context: '반복해서 말하기를 연습하면 자연스럽게 자신감이 생깁니다.' },
      { word: '경험', translation: 'kinh nghiệm, trải nghiệm', phonetic: 'gyeong-heom', grammarTag: 'Danh từ', cefrLevel: 'TOPIK 2', lang: 'ko', context: '다양한 문화 경험은 시야를 넓혀 줍니다.' }
    ],
    de: [
      { word: 'die Gewohnheit', translation: 'thói quen', phonetic: '/ɡəˈvoːnhaɪ̯t/', grammarTag: 'Danh từ (die)', cefrLevel: 'B1', lang: 'de', context: 'Eine tägliche Lerngewohnheit führt langfristig zu sicherem Deutsch.' },
      { word: 'der Fortschritt', translation: 'sự tiến bộ', phonetic: '/ˈfɔʁtʃʁɪt/', grammarTag: 'Danh từ (der)', cefrLevel: 'B1', lang: 'de', context: 'Schon nach zwei Wochen merkt man deutliche Fortschritte beim Sprechen.' },
      { word: 'zusammenarbeiten', translation: 'hợp tác làm việc', phonetic: '/t͡suˈzamənˌaʁbaɪ̯tn̩/', grammarTag: 'Động từ tách', cefrLevel: 'B1', lang: 'de', context: 'In unserem Team arbeiten wir eng und vertrauensvoll zusammen.' },
      { word: 'nachhaltig', translation: 'bền vững, lâu dài', phonetic: '/ˈnaːxˌhaltɪç/', grammarTag: 'Tính từ', cefrLevel: 'B2', lang: 'de', context: 'Aktives Wiederholen sorgt für nachhaltigen Lernerfolg.' },
      { word: 'die Erfahrung', translation: 'kinh nghiệm', phonetic: '/ɛɐ̯ˈfaːʁʊŋ/', grammarTag: 'Danh từ (die)', cefrLevel: 'A2', lang: 'de', context: 'Praktische Erfahrungen im Alltag stärken das Sprachgefühl.' },
      { word: 'konsequent', translation: 'nhất quán, kiên định', phonetic: '/kɔnzəˈkvɛnt/', grammarTag: 'Tính từ', cefrLevel: 'B2', lang: 'de', context: 'Wer konsequent jeden Tag zwanzig Minuten übt, erreicht sein Ziel.' }
    ],
    ja: [
      { word: '習慣', translation: 'thói quen', phonetic: 'しゅうかん · shuukan', grammarTag: 'Danh từ', cefrLevel: 'JLPT N4', lang: 'ja', context: '毎朝十五分だけ日本語を音読する習慣を続けています。' },
      { word: '継続', translation: 'sự tiếp tục, duy trì', phonetic: 'けいぞく · keizoku', grammarTag: 'Danh từ / する', cefrLevel: 'JLPT N3', lang: 'ja', context: '語学の上達には日々の小さな継続が欠かせません。' },
      { word: '目標', translation: 'mục tiêu', phonetic: 'もくひょう · mokuhyou', grammarTag: 'Danh từ', cefrLevel: 'JLPT N3', lang: 'ja', context: '具体的な目標を立てると、毎日の勉強に集中しやすくなります。' },
      { word: '効率', translation: 'hiệu suất', phonetic: 'こうりつ · kouritsu', grammarTag: 'Danh từ', cefrLevel: 'JLPT N3', lang: 'ja', context: '復習の間隔を工夫することで、記憶の効率が大きく高まります。' },
      { word: '経験', translation: 'kinh nghiệm', phonetic: 'けいけん · keiken', grammarTag: 'Danh từ / する', cefrLevel: 'JLPT N4', lang: 'ja', context: '実際に日本語で会話した経験が大きな自信につながります。' },
      { word: '自信', translation: 'sự tự tin', phonetic: 'じしん · jishin', grammarTag: 'Danh từ', cefrLevel: 'JLPT N3', lang: 'ja', context: '毎日少しずつ話す練習をすれば、自然な自信が身につきます。' }
    ]
  };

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

  function speakWithAccent(text, accent = 'en-US', rate = 0.95, onEnd = null) {
    if (!text) {
      onEnd?.();
      return;
    }
    const clean = String(text).replace(/\s*\([^)]*\)/g, '').trim() || String(text);
    if (root.TeleCore?.VoiceStudio?.speak) {
      root.TeleCore.VoiceStudio.speak(clean, { lang: accent, rate, onEnd });
      return;
    }
    onEnd?.();
  }

  function approxIpaFallback(word, lang = 'en') {
    if (lang !== 'en') return '';
    const w = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
    if (!w) return '';
    const s = w
      .replace(/tion$/g, 'ʃən')
      .replace(/sion$/g, 'ʒən')
      .replace(/ment$/g, 'mənt')
      .replace(/ness$/g, 'nəs')
      .replace(/ity$/g, 'əti')
      .replace(/ive$/g, 'ɪv')
      .replace(/ous$/g, 'əs')
      .replace(/able$/g, 'əbəl')
      .replace(/ight/g, 'aɪt')
      .replace(/ee|ea/g, 'iː')
      .replace(/oo/g, 'uː')
      .replace(/sh/g, 'ʃ')
      .replace(/ch/g, 'tʃ')
      .replace(/th/g, 'θ')
      .replace(/ph/g, 'f')
      .replace(/ing$/g, 'ɪŋ');
    return `/${s}/`;
  }

  function splitIntoSentences(rawText) {
    return String(rawText || '')
      .replace(/\r/g, ' ')
      .split(/(?<=[.!?。！？])\s*|\n+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 3);
  }

  function buildDefaultContextForLang(word, lang = 'en') {
    if (lang === 'zh') return `我们在日常交流中经常使用“${word}”来表达清楚的想法。`;
    if (lang === 'ko') return `일상 대화에서 '${word}' 표현을 자연스럽게 활용해 보세요.`;
    if (lang === 'de') return `Im Alltag verwenden wir „${word}“, um Gedanken klar auszudrücken.`;
    if (lang === 'ja') return `日常の会話で「${word}」を自然に使ってみましょう。`;
    return `Learning how to use "${word}" naturally in daily English communication.`;
  }

  function extractBulkCandidates(rawText, existingWordsSet = new Set(), lang = 'en') {
    const cleanInput = String(rawText || '').trim();
    if (!cleanInput) return [];
    const lines = cleanInput.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const isListMode = lines.length >= 2 && lines.every((l) => /\s[-–—:=|\t]\s/.test(l) || l.split(/\s+/).length <= 5);
    const sentences = splitIntoSentences(cleanInput);
    const candidates = [];
    const seenLemmas = new Set();
    const resolveLemma = lang === 'en'
      ? (root.TeleCore?.LemmaQuiz?.resolveEnglishLemma || ((w) => ({ lemma: w.toLowerCase(), isInflected: false })))
      : ((w) => ({ lemma: w.trim(), isInflected: false }));

    if (isListMode) {
      for (const line of lines) {
        const parts = line.split(/\s*[-–—:=|\t]\s*/);
        const termRaw = parts[0].replace(/^[\d.)•*]+\s*/, '').trim();
        const manualVi = parts[1] || '';
        if (!termRaw || termRaw.length < 1) continue;
        const lemInfo = resolveLemma(termRaw);
        const lemma = lang === 'en' ? (lemInfo.lemma || termRaw.toLowerCase()) : (lemInfo.lemma || termRaw);
        const key = lemma.toLowerCase();
        if (seenLemmas.has(key)) continue;
        seenLemmas.add(key);
        candidates.push({
          raw: termRaw,
          word: lemma,
          isInflected: Boolean(lemInfo.isInflected),
          manualMeaning: manualVi,
          context: buildDefaultContextForLang(lemma, lang),
          alreadyInDeck: existingWordsSet.has(key)
        });
        if (candidates.length >= 24) break;
      }
      return candidates;
    }

    if (lang === 'zh' || lang === 'ja') {
      const stop = lang === 'zh' ? STOPWORDS_ZH : STOPWORDS_JA;
      let rawTokens = [];
      if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
        try {
          const seg = new Intl.Segmenter(lang, { granularity: 'word' });
          for (const part of seg.segment(cleanInput)) {
            if (part.isWordLike && part.segment.trim().length >= 2) rawTokens.push(part.segment.trim());
          }
        } catch {}
      }
      if (!rawTokens.length) {
        rawTokens = cleanInput.match(/[\u4e00-\u9fff]{2,4}|[\u3040-\u30ff\u4e00-\u9fff]{2,6}/g) || [];
      }
      for (const tok of rawTokens) {
        if (stop.has(tok) || seenLemmas.has(tok)) continue;
        seenLemmas.add(tok);
        const matchedSent = sentences.find((s) => s.includes(tok)) || buildDefaultContextForLang(tok, lang);
        candidates.push({
          raw: tok,
          word: tok,
          isInflected: false,
          manualMeaning: '',
          context: matchedSent.slice(0, 200),
          alreadyInDeck: existingWordsSet.has(tok.toLowerCase())
        });
        if (candidates.length >= 20) break;
      }
      return candidates;
    }

    if (lang === 'ko') {
      const rawTokens = cleanInput.match(/[가-힣]{2,}/g) || [];
      for (const tok of rawTokens) {
        const stem = tok.replace(/(은|는|이|가|을|를|에서|에게|으로|로|과|와|도|만)$/, '');
        const cleanWord = stem.length >= 2 ? stem : tok;
        if (STOPWORDS_KO.has(cleanWord) || seenLemmas.has(cleanWord)) continue;
        seenLemmas.add(cleanWord);
        const matchedSent = sentences.find((s) => s.includes(tok)) || buildDefaultContextForLang(cleanWord, 'ko');
        candidates.push({
          raw: tok,
          word: cleanWord,
          isInflected: cleanWord !== tok,
          manualMeaning: '',
          context: matchedSent.slice(0, 200),
          alreadyInDeck: existingWordsSet.has(cleanWord.toLowerCase())
        });
        if (candidates.length >= 20) break;
      }
      return candidates;
    }

    if (lang === 'de') {
      const tokens = cleanInput.match(/[A-Za-zÄÖÜäöüß]{4,}/g) || [];
      for (const tok of tokens) {
        const lower = tok.toLowerCase();
        if (STOPWORDS_DE.has(lower) || seenLemmas.has(lower)) continue;
        seenLemmas.add(lower);
        const matchedSent = sentences.find((s) => s.toLowerCase().includes(lower)) || buildDefaultContextForLang(tok, 'de');
        candidates.push({
          raw: tok,
          word: tok,
          isInflected: false,
          manualMeaning: '',
          context: matchedSent.slice(0, 200),
          alreadyInDeck: existingWordsSet.has(lower)
        });
        if (candidates.length >= 20) break;
      }
      return candidates;
    }

    const tokens = cleanInput.match(/[A-Za-z][A-Za-z'-]{2,}/g) || [];
    for (const tok of tokens) {
      const lower = tok.toLowerCase();
      if (STOPWORDS_EN.has(lower)) continue;
      const lemInfo = resolveLemma(tok);
      const lemma = (lemInfo.lemma || lower).split('/')[0].trim();
      if (!lemma || lemma.length < 4 || STOPWORDS_EN.has(lemma) || seenLemmas.has(lemma)) continue;
      seenLemmas.add(lemma);
      const matchedSent = sentences.find((s) => s.toLowerCase().includes(lower)) || `We often apply "${lemma}" in practical situations.`;
      candidates.push({
        raw: tok,
        word: lemma,
        isInflected: lemInfo.isInflected && lemma !== lower,
        inflectionNote: lemInfo.inflectionTypeVi || '',
        manualMeaning: '',
        context: matchedSent.slice(0, 200),
        alreadyInDeck: existingWordsSet.has(lemma)
      });
      if (candidates.length >= 20) break;
    }
    return candidates;
  }

  function buildLocalContextualStory(words, lang = 'en') {
    const picked = (words || []).slice(0, 12);
    if (!picked.length) return { title: 'Truyện từ vựng SM-2', sentences: [] };
    const connectorsByLang = {
      en: [
        'In modern study and work routines,',
        'At first, many learners worry when they encounter unfamiliar challenges, yet',
        'Whenever a project gets demanding,',
        'By practicing consistently every morning,',
        'Even during busy weeks,',
        'Ultimately, real fluency happens the moment'
      ],
      zh: [
        '在日常学习和工作中，',
        '刚开始遇到挑战的时候，',
        '每天早上坚持练习十五分钟，',
        '此外，和朋友主动沟通能让我们体会到，',
        '即使在忙碌的一周里，',
        '总而言之，真正流利的表达离不开'
      ],
      ko: [
        '일상적인 공부와 업무 습관에서',
        '처음에는 낯선 표현이 어렵게 느껴지지만,',
        '매일 아침 조금씩 소리 내어 연습하면',
        '또한 동료들과 적극적으로 의견을 나누면서',
        '바쁜 한 주를 보내는 동안에도',
        '결국 자연스러운 유창함은'
      ],
      de: [
        'Im modernen Lern- und Arbeitsalltag zeigt sich:',
        'Am Anfang wirken neue Strukturen oft anspruchsvoll, doch',
        'Wenn man jeden Morgen zwanzig Minuten konzentriert übt,',
        'Darüber hinaus merken wir im Gespräch mit Kollegen, wie wichtig',
        'Selbst in besonders arbeitsreichen Wochen',
        'Letztendlich entsteht echte Sprachsicherheit durch'
      ],
      ja: [
        '毎日の学習や仕事の習慣において、',
        '最初は新しい表現に戸惑うこともありますが、',
        '毎朝十五分ずつ声に出して練習を続けると、',
        'また、周りの人と積極的に言葉を交わす中で、',
        '忙しい一週間であっても、',
        '最終的に、自然な語学力を支えてくれるのは'
      ]
    };
    const connectors = connectorsByLang[lang] || connectorsByLang.en;
    const sentences = picked.map((item, idx) => {
      const w = String(item.word || '').replace(/\s*\([^)]*\)/g, '').trim() || String(item.word || '').trim();
      const rawCtx = String(item.context || '').trim();
      const opener = connectors[idx % connectors.length];
      let targetLine = '';
      const hasValidCtx = rawCtx && rawCtx.length >= (lang === 'zh' || lang === 'ja' ? 8 : 16) && rawCtx.toLowerCase().includes(w.toLowerCase());
      if (hasValidCtx) {
        targetLine = /[.!?。！？]$/.test(rawCtx) ? rawCtx : `${rawCtx}${lang === 'zh' || lang === 'ja' ? '。' : '.'}`;
      } else if (lang === 'zh') {
        targetLine = `${opener}掌握“${w}”能帮助我们更清楚地表达想法。`;
      } else if (lang === 'ko') {
        targetLine = `${opener} '${w}' 표현을 활용하면 생각을 훨씬 명확하게 전달할 수 있습니다.`;
      } else if (lang === 'de') {
        targetLine = `${opener} der sichere Gebrauch von „${w}“ hilft uns, Ideen klar zu formulieren.`;
      } else if (lang === 'ja') {
        targetLine = `${opener}「${w}」を身につけることで考えをより明確に伝えられます。`;
      } else {
        targetLine = `${opener} mastering "${w}" helps us express ideas with clarity and confidence.`;
      }
      return {
        targetWord: w,
        meaningVi: item.translation || '',
        phonetic: item.phonetic || approxIpaFallback(w, lang),
        en: targetLine,
        vi: item.contextTranslation || `Từ mục tiêu «${w}» (${item.translation || 'từ trọng tâm'}) trong ngữ cảnh thực tế.`
      };
    });
    const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(lang);
    return {
      title: `Câu chuyện Ngữ cảnh ${langMeta?.nameVi || ''} Hôm nay (${picked.length} từ SM-2)`.trim(),
      sentences
    };
  }

  function buildSpeakingPromptForWord(item, lang = 'en') {
    const w = String(item?.word || 'resilient').replace(/\s*\([^)]*\)/g, '').trim();
    const vi = String(item?.translation || 'từ trọng tâm').trim();
    if (lang === 'zh') {
      return {
        questionEn: `请用“${w}”说一两句话，谈谈你的日常习惯或学习目标。`,
        questionVi: `Hãy trả lời to bằng 1–2 câu Tiếng Trung có chứa từ «${w}» (${vi}) để nói về thói quen hoặc mục tiêu của bạn.`,
        starterHint: `Gợi ý mở câu: “在我的日常生活中，${w}……” hoặc “我觉得${w}非常重要，因为……”`,
        b2Upgrade: `Câu mẫu nâng cấp HSK 4–5: “在日常学习与工作中，坚持运用${w}能够让我们稳步实现长期目标。”`
      };
    }
    if (lang === 'ko') {
      return {
        questionEn: `'${w}' 단어를 사용해서 여러분의 일상 습관이나 목표를 한두 문장으로 말해 보세요.`,
        questionVi: `Hãy trả lời to bằng 1–2 câu Tiếng Hàn có chứa từ «${w}» (${vi}) về thói quen hoặc mục tiêu của bạn.`,
        starterHint: `Gợi ý mở câu: "제 일상생활에서 ${w}..." hoặc "저는 ${w}이/가 중요하다고 생각해요. 왜냐하면..."`,
        b2Upgrade: `Câu mẫu nâng cấp TOPIK 4–5: "꾸준한 성장을 위해서는 일상 속에서 ${w}을/를 실천하는 자세가 무엇보다 중요합니다."`
      };
    }
    if (lang === 'de') {
      return {
        questionEn: `Wie spielt „${w}“ eine wichtige Rolle in Ihrem Alltag oder bei Ihren persönlichen Zielen?`,
        questionVi: `Hãy trả lời to bằng 1–2 câu Tiếng Đức có chứa từ «${w}» (${vi}) về công việc hoặc mục tiêu của bạn.`,
        starterHint: `Gợi ý mở câu: „In meinem Alltag ist ${w} wichtig, weil ...“`,
        b2Upgrade: `Câu mẫu nâng cấp Goethe B2: „Meines Erachtens trägt ${w} maßgeblich dazu bei, langfristige Ziele erfolgreich zu erreichen.“`
      };
    }
    if (lang === 'ja') {
      return {
        questionEn: `「${w}」という言葉を使って、あなたの毎日の習慣や目標について一、二文で話してみてください。`,
        questionVi: `Hãy trả lời to bằng 1–2 câu Tiếng Nhật có chứa từ «${w}» (${vi}) về thói quen hoặc mục tiêu của bạn.`,
        starterHint: `Gợi ý mở câu: 「私の毎日の生活では、${w}を大切にしています……」`,
        b2Upgrade: `Câu mẫu nâng cấp JLPT N3–N2: 「長期的な目標を達成する上で、日々の生活における${w}は極めて重要な役割を果たします。」`
      };
    }
    const tag = String(item?.grammarTag || '').toLowerCase();
    if (tag.includes('phrasal') || w.includes(' ')) {
      return {
        questionEn: `Can you share a real situation at work, school, or in daily life where you had to "${w}"?`,
        questionVi: `Hãy kể 1 câu ngắn về tình huống thực tế trong công việc/đời sống mà bạn áp dụng cụm «${w}» (${vi}).`,
        starterHint: `Gợi ý mở câu: "Last week, I managed to ${w}..." hoặc "Whenever I face a problem, I always try to ${w}..."`,
        b2Upgrade: `Gợi ý nâng cấp B2–C1: "From my perspective, learning how to ${w} proactively plays a pivotal role in long-term success."`
      };
    }
    return {
      questionEn: `How does "${w}" play an important role in your personal goals or daily routine?`,
      questionVi: `Hãy trả lời to bằng 1–2 câu tiếng Anh có chứa đúng từ «${w}» (${vi}) để nói về mục tiêu hoặc thói quen của bạn.`,
      starterHint: `Gợi ý mở câu: "In my daily life, ${w}..." hoặc "I strongly believe that ${w} is essential because..."`,
      b2Upgrade: `Gợi ý nâng cấp B2–C1: "Cultivating ${w} in our daily workflow enables us to overcome unexpected obstacles effectively."`
    };
  }

  function evaluateSpokenTargetResponseLocally(transcript, targetWord, lang = 'en') {
    const cleanSpoken = String(transcript || '').trim();
    if (!cleanSpoken) {
      return {
        usedTarget: false,
        score: 0,
        feedbackVi: 'Chưa nhận diện được câu nói. Hãy bấm nút Micro và nói to 1 câu hoàn chỉnh chứa từ mục tiêu.',
        grammarTipVi: ''
      };
    }
    const cleanTargetRaw = String(targetWord || '').replace(/\s*\([^)]*\)/g, '').replace(/^(der|die|das)\s+/i, '').trim();
    const targetLower = cleanTargetRaw.toLowerCase();
    let usedTarget = cleanSpoken.toLowerCase().includes(targetLower);
    let wordCount = 0;

    if (lang === 'zh' || lang === 'ja') {
      wordCount = cleanSpoken.replace(/[\s.,!?;:。！？，、]/g, '').length;
    } else {
      const spokenWords = cleanSpoken.toLowerCase().match(/[\p{L}\p{N}'-]+/gu) || [];
      wordCount = spokenWords.length;
      if (!usedTarget && lang === 'en') {
        const resolveLemma = root.TeleCore?.LemmaQuiz?.resolveEnglishLemma || ((x) => ({ lemma: x.toLowerCase() }));
        const targetLemma = (resolveLemma(targetLower).lemma || targetLower).split('/')[0].trim();
        const spokenLemmas = new Set(spokenWords.map((sw) => (resolveLemma(sw).lemma || sw).split('/')[0].trim()));
        usedTarget = spokenLemmas.has(targetLemma) || (targetLower.length >= 5 && spokenWords.some((sw) => sw.startsWith(targetLower.slice(0, 5))));
      } else if (!usedTarget && targetLower.length >= 3) {
        usedTarget = spokenWords.some((sw) => sw.startsWith(targetLower.slice(0, Math.min(4, targetLower.length))));
      }
    }

    const grammarWarnings = [];
    if (lang === 'en') {
      if (/\b(i|we|you|they)\s+(is|was|has|does)\b/i.test(cleanSpoken)) {
        grammarWarnings.push('Lưu ý sự hòa hợp chủ ngữ - động từ (I/We/You/They đi với are/were/have/do).');
      }
      if (/\b(he|she|it)\s+(are|were|have|do)\b/i.test(cleanSpoken)) {
        grammarWarnings.push('Lưu ý ngôi thứ 3 số ít (He/She/It đi với is/was/has/does + V-s/es).');
      }
    }
    const minLenThreshold = (lang === 'zh' || lang === 'ja') ? 8 : 5;
    if (wordCount < minLenThreshold) {
      grammarWarnings.push('Câu còn hơi ngắn — hãy mở rộng thêm lý do hoặc trạng ngữ thời gian để đạt chuẩn phản xạ tự nhiên.');
    }
    let score = usedTarget ? 80 : 42;
    if (wordCount >= minLenThreshold + 3) score += 12;
    if (wordCount >= minLenThreshold + 8) score += 6;
    if (grammarWarnings.length > 0) score -= 8;
    score = Math.max(25, Math.min(98, score));
    const unitLbl = (lang === 'zh' || lang === 'ja') ? 'ký tự' : 'từ';
    return {
      usedTarget,
      score,
      wordCount,
      feedbackVi: usedTarget
        ? `Tuyệt vời! Bạn đã phản xạ tự nhiên và đưa đúng từ mục tiêu «${targetWord}» vào câu (${wordCount} ${unitLbl}).`
        : `Bạn đã nói/viết ${wordCount} ${unitLbl} nhưng CHƯA có từ bắt buộc «${targetWord}». Hãy thử lại có chứa «${targetWord}» nhé!`,
      grammarTipVi: grammarWarnings.join(' ') || 'Cấu trúc câu rõ ràng, trôi chảy!'
    };
  }

  function createVocabLoopController({
    getVocabList,
    getUserProfile,
    onImportBatch,
    onAwardXp,
    getActiveCefr = () => 'ALL',
    initialSubMode = 'import'
  }) {
    let rootMount = null;
    let activeMode = initialSubMode === 'speaking' ? 'import' : initialSubMode;
    let rawPasteText = '';
    let deckTitle = 'Bộ từ nhập thông minh';
    let analyzingBulk = false;
    let bulkPreviewItems = [];
    let storyData = null;
    let storyLoading = false;
    let showStoryVi = true;
    let readingStoryIdx = -1;
    let storySeed = 0;
    let speakWordIdx = 0;
    let isRecordingSpeak = false;
    let speakDraftText = '';
    let speakEvalResult = null;
    let speakAudioUrl = '';
    let recognition = null;
    let mediaRecorder = null;
    let lastBoundLang = '';

    function getActiveLang() {
      const pLang = typeof getUserProfile === 'function' ? getUserProfile()?.studyLanguage : '';
      return root.TeleCore?.LearningTracks?.normalizeLanguageId?.(pLang || 'en') || 'en';
    }
    function getLangMeta() {
      const lang = getActiveLang();
      return root.TeleCore?.LearningTracks?.getLanguageMeta?.(lang) || {
        id: lang,
        nameVi: 'Tiếng Anh',
        ttsLang: 'en-US',
        defaultTierBadge: 'B1'
      };
    }
    function syncLanguageStateIfNeeded() {
      const lang = getActiveLang();
      if (lastBoundLang && lastBoundLang !== lang) {
        stopAudioAndMic();
        rawPasteText = '';
        bulkPreviewItems = [];
        storyData = null;
        storyLoading = false;
        speakWordIdx = 0;
        speakDraftText = '';
        speakEvalResult = null;
      }
      lastBoundLang = lang;
    }

    function stopAudioAndMic() {
      root.TeleCore?.VoiceStudio?.stopSpeaking?.();
      readingStoryIdx = -1;
      isRecordingSpeak = false;
      if (recognition) {
        try { recognition.stop(); } catch {}
        recognition = null;
      }
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        try { mediaRecorder.stop(); } catch {}
      }
    }

    function getDueOrActiveWords(limit = 10) {
      const lang = getActiveLang();
      const rawAll = typeof getVocabList === 'function' ? getVocabList() : [];
      const all = rawAll.filter((v) => (v.lang || 'en') === lang);
      const now = Date.now();
      const due = all.filter((v) => !v.mastered && (!v.nextReviewAt || v.nextReviewAt <= now));
      const pool = due.length >= 4 ? due : all;
      if (!pool.length) {
        return FALLBACK_DUE_WORDS_BY_LANG[lang] || FALLBACK_DUE_WORDS_BY_LANG.en;
      }
      const rotated = [...pool.slice(storySeed % pool.length), ...pool.slice(0, storySeed % pool.length)];
      return rotated.slice(0, limit);
    }

    async function analyzeBulkTextNow() {
      const lang = getActiveLang();
      const langMeta = getLangMeta();
      if (!rawPasteText.trim()) rawPasteText = SAMPLE_BULK_TEXT_BY_LANG[lang] || SAMPLE_BULK_TEXT_BY_LANG.en;
      analyzingBulk = true;
      render();
      const scopedList = (getVocabList?.() || []).filter((v) => (v.lang || 'en') === lang);
      const existing = new Set(scopedList.map((v) => String(v.word || '').toLowerCase()));
      const rawCands = extractBulkCandidates(rawPasteText, existing, lang);
      const sendMsg = root.TeleCore?.Storage?.safeSendMessage;
      const enriched = await Promise.all(
        rawCands.map(async (c) => {
          const curated = (lang === 'en' ? CORE_COMMON_VI_MEANINGS[c.word.toLowerCase()] : null)
            || root.TeleCore?.VocabPacks?.lookupCuratedWord?.(c.word, lang);
          let translation = c.manualMeaning || curated?.vi || curated?.translation || '';
          let phonetic = curated?.phonetic || '';
          let grammarTag = curated?.pos || curated?.grammarTag || (c.word.includes(' ') && lang === 'en' ? 'Collocation' : 'Từ vựng');
          let cefrLevel = curated?.cefr || curated?.cefrLevel || langMeta.defaultTierBadge || 'B1';
          if (sendMsg) {
            const tr = await sendMsg({ type: 'TRANSLATE_TEXT', text: c.word, context: c.context, sourceLang: lang, targetLang: 'vi' });
            if (tr?.ok) {
              if (!translation) translation = tr.translatedText || c.word;
              if (!phonetic) {
                phonetic = tr.phonetic
                  ? (lang === 'en' && !tr.phonetic.startsWith('/') ? `/${tr.phonetic}/` : tr.phonetic)
                  : approxIpaFallback(c.word, lang);
              }
              if (!curated) {
                grammarTag = tr.grammarTag || tr.pos || grammarTag;
                cefrLevel = tr.cefrLevel || cefrLevel;
              }
            }
          }
          const fallbackPhoto = root.TeleCore?.VocabVisuals?.resolveInstantCardImage?.({ word: c.word, translation, grammarTag }) || '';
          return {
            selected: !c.alreadyInDeck,
            rawToken: c.raw,
            word: c.word,
            lang,
            isInflected: c.isInflected,
            phonetic: phonetic || approxIpaFallback(c.word, lang),
            grammarTag,
            cefrLevel,
            translation: translation || c.word,
            context: c.context,
            imageUrl: fallbackPhoto,
            alreadyInDeck: c.alreadyInDeck
          };
        })
      );
      bulkPreviewItems = enriched;
      analyzingBulk = false;
      render();
    }

    async function generateStoryNow(useAI = false) {
      const lang = getActiveLang();
      const langMeta = getLangMeta();
      storyLoading = true;
      render();
      const dueWords = getDueOrActiveWords(10);
      const localStory = buildLocalContextualStory(dueWords, lang);
      const sendMsg = root.TeleCore?.Storage?.safeSendMessage;
      if (sendMsg) {
        if (useAI) {
          const aiRes = await sendMsg({
            type: 'GENERATE_SM2_STORY',
            studyLanguage: lang,
            targetLanguageName: langMeta.nameVi,
            words: dueWords.map((w) => ({ word: w.word, translation: w.translation, cefrLevel: w.cefrLevel }))
          });
          if (aiRes?.ok && Array.isArray(aiRes.sentences) && aiRes.sentences.length > 0) {
            storyData = { title: aiRes.title || localStory.title, sentences: aiRes.sentences, targetWords: dueWords };
            storyLoading = false;
            render();
            return;
          }
        }
        const batchRes = await sendMsg({
          type: 'TRANSLATE_BATCH',
          texts: localStory.sentences.map((s) => s.en),
          sourceLang: lang,
          targetLang: 'vi'
        });
        if (batchRes?.ok && Array.isArray(batchRes.translations)) {
          localStory.sentences.forEach((s, idx) => {
            if (batchRes.translations[idx]) s.vi = batchRes.translations[idx];
          });
        }
      }
      storyData = { ...localStory, targetWords: dueWords };
      storyLoading = false;
      render();
    }

    function playFullStoryAudio(accent) {
      const ttsAccent = accent || getLangMeta().ttsLang || 'en-US';
      if (!storyData?.sentences?.length) return;
      if (readingStoryIdx >= 0) {
        stopAudioAndMic();
        render();
        return;
      }
      const playStep = (idx) => {
        if (!storyData || idx >= storyData.sentences.length) {
          readingStoryIdx = -1;
          render();
          return;
        }
        readingStoryIdx = idx;
        render();
        speakWithAccent(storyData.sentences[idx].en, ttsAccent, 0.92, () => {
          if (readingStoryIdx === idx) playStep(idx + 1);
        });
      };
      playStep(0);
    }

    async function toggleTargetSpeakingMic(targetItem) {
      const lang = getActiveLang();
      const langMeta = getLangMeta();
      if (isRecordingSpeak) {
        stopAudioAndMic();
        render();
        return;
      }
      isRecordingSpeak = true;
      speakEvalResult = null;
      render();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (e) => { if (e.data?.size > 0) chunks.push(e.data); };
        mediaRecorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          if (chunks.length > 0) {
            if (speakAudioUrl) URL.revokeObjectURL(speakAudioUrl);
            speakAudioUrl = URL.createObjectURL(new Blob(chunks, { type: 'audio/webm' }));
            render();
          }
        };
        mediaRecorder.start();
      } catch {}
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        stopAudioAndMic();
        speakEvalResult = {
          usedTarget: false,
          score: 0,
          feedbackVi: 'Trình duyệt chưa cấp quyền nhận diện giọng nói. Bạn có thể gõ câu trả lời vào ô bên dưới để kiểm tra ngay!'
        };
        render();
        return;
      }
      const rec = new SR();
      rec.lang = langMeta.ttsLang || 'en-US';
      rec.interimResults = false;
      recognition = rec;
      rec.onresult = async (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || '';
        speakDraftText = transcript;
        stopAudioAndMic();
        speakEvalResult = evaluateSpokenTargetResponseLocally(transcript, targetItem.word, lang);
        if (speakEvalResult.usedTarget) {
          await onAwardXp?.(18);
        }
        render();
      };
      rec.onerror = () => {
        stopAudioAndMic();
        render();
      };
      rec.onend = () => {
        if (isRecordingSpeak) {
          stopAudioAndMic();
          render();
        }
      };
      try { rec.start(); } catch { stopAudioAndMic(); render(); }
    }

    function renderBulkImportView() {
      const lang = getActiveLang();
      const langMeta = getLangMeta();
      const textarea = el('textarea', {
        className: 'form-control',
        rows: '5',
        placeholder: `Dán bất kỳ đoạn văn bản ${langMeta.nameVi}, phụ đề video hoặc danh sách từ thô vào đây...\nHệ thống tự động tách từ vựng ${langMeta.nameVi} trọng tâm, điền phiên âm, từ loại, nghĩa tiếng Việt & câu ví dụ!`,
        value: rawPasteText
      });
      textarea.addEventListener('input', () => { rawPasteText = textarea.value; });
      const deckInp = el('input', {
        type: 'text',
        className: 'form-control',
        style: 'max-width:260px;',
        placeholder: 'Tên bộ thẻ...',
        value: deckTitle
      });
      deckInp.addEventListener('input', () => { deckTitle = deckInp.value; });
      const activeCefr = typeof getActiveCefr === 'function' ? (getActiveCefr() || 'ALL') : 'ALL';
      const visibleBulkItems = bulkPreviewItems.filter((it) => {
        if (!activeCefr || activeCefr === 'ALL') return true;
        const lv = String(it.cefrLevel || '').toUpperCase();
        const f = String(activeCefr).toUpperCase();
        if (f === 'A2') return lv.includes('A1') || lv.includes('A2') || lv.includes('HSK 1') || lv.includes('HSK 2') || lv.includes('TOPIK 1') || lv.includes('TOPIK 2') || lv.includes('N5');
        if (f === 'C1') return lv.includes('C1') || lv.includes('C2') || lv.includes('HSK 5') || lv.includes('HSK 6') || lv.includes('TOPIK 5') || lv.includes('TOPIK 6') || lv.includes('N2') || lv.includes('N1');
        return lv.includes(f);
      });
      const selectedCount = visibleBulkItems.filter((i) => i.selected).length;
      return el('div', { className: 'tele-panel-card', style: 'padding:22px;display:flex;flex-direction:column;gap:16px;' }, [
        el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
          el('div', {}, [
            el('div', { className: 'tele-card-kicker', text: `BULK SMART IMPORT · ${langMeta.nameVi.toUpperCase()}` }),
            el('h3', { style: 'font-size:18.5px;margin-top:2px;', text: `Nhập Bộ Từ ${langMeta.nameVi} Thông Minh Từ Văn Bản Thô` })
          ]),
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            text: `Dán đoạn mẫu ${langMeta.nameVi}`,
            onClick: () => {
              rawPasteText = SAMPLE_BULK_TEXT_BY_LANG[lang] || SAMPLE_BULK_TEXT_BY_LANG.en;
              analyzeBulkTextNow();
            }
          })
        ]),
        textarea,
        el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
          el('div', { style: 'display:flex;gap:10px;align-items:center;flex-wrap:wrap;' }, [
            el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              disabled: analyzingBulk,
              text: analyzingBulk ? '⏳ Đang tách từ, phiên âm & dịch nghĩa...' : '⚡ Tách từ & Điền tự động Phiên âm / Nghĩa / Ảnh',
              onClick: analyzeBulkTextNow
            }),
            deckInp
          ]),
          bulkPreviewItems.length > 0
            ? el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                disabled: selectedCount === 0,
                text: `+ Lưu ${selectedCount} thẻ đã chọn vào Kho SM-2`,
                onClick: async (ev) => {
                  const chosen = visibleBulkItems.filter((x) => x.selected).map((x) => ({ ...x, lang }));
                  if (!chosen.length) return;
                  await onImportBatch?.(chosen, deckTitle || `Nhập thông minh (${langMeta.nameVi})`);
                  await onAwardXp?.(chosen.length * 4);
                  ev.currentTarget.textContent = `✓ Đã nhập ${chosen.length} thẻ thành công!`;
                }
              })
            : null
        ]),
        bulkPreviewItems.length > 0
          ? (visibleBulkItems.length === 0
              ? el('div', { className: 'empty-state-box', text: `Không có từ nào khớp bộ lọc cấp độ ${activeCefr} trong đoạn văn này. Hãy chọn "All" ở thanh lọc cấp độ để xem toàn bộ ${bulkPreviewItems.length} từ.` })
              : el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;margin-top:4px;' },
                  visibleBulkItems.map((it) => {
                    const chk = el('input', { type: 'checkbox', checked: it.selected });
                    chk.addEventListener('change', () => { it.selected = chk.checked; render(); });
                    const thumbWrap = el('div', { className: it.imageUrl ? '' : 'hidden', style: 'width:52px;height:52px;border-radius:9px;overflow:hidden;flex-shrink:0;' });
                    const thumbImg = el('img', {
                      src: it.imageUrl || '',
                      alt: it.word,
                      style: 'width:100%;height:100%;object-fit:cover;display:block;'
                    });
                    thumbImg.addEventListener('error', () => { it.imageUrl = ''; thumbWrap.classList.add('hidden'); });
                    thumbWrap.appendChild(thumbImg);
                    if (!it.imageUrl && root.TeleCore?.VocabVisuals?.hydrateLiveVocabPhoto) {
                      root.TeleCore.VocabVisuals.hydrateLiveVocabPhoto(it, thumbImg, (resolved) => {
                        if (resolved) { it.imageUrl = resolved; thumbWrap.classList.remove('hidden'); }
                      });
                    }
                    return el('div', {
                      style: 'padding:13px 15px;border-radius:12px;background:var(--bg-elevated);border:1px solid var(--border);display:flex;gap:12px;align-items:flex-start;'
                    }, [
                      chk,
                      thumbWrap,
                      el('div', { style: 'flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;' }, [
                        el('div', { style: 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;' }, [
                          el('strong', { style: 'font-size:15px;color:var(--text);', text: it.word }),
                          it.isInflected
                            ? el('span', { className: 'pill-badge teal', style: 'font-size:10.5px;', text: `từ: ${it.rawToken}` })
                            : null,
                          it.phonetic ? el('span', { style: 'font-size:12px;color:var(--muted);', text: it.phonetic }) : null,
                          el('span', { className: 'pill-badge emerald', style: 'font-size:10.5px;', text: `${it.cefrLevel} · ${it.grammarTag}` })
                        ]),
                        el('div', { style: 'font-size:13.5px;font-weight:700;color:var(--emerald);', text: it.translation }),
                        el('div', { style: 'font-size:12px;color:var(--muted);line-height:1.42;', text: `“${it.context}”` })
                      ])
                    ]);
                  })
                ))
          : null
      ]);
    }

    function renderSm2StoryView() {
      const langMeta = getLangMeta();
      const ttsAccent = langMeta.ttsLang || 'en-US';
      if (!storyData && !storyLoading) {
        generateStoryNow(false);
      }
      const words = storyData?.targetWords || getDueOrActiveWords(10);
      const renderHighlightedSentence = (sObj) => {
        const p = el('span', { style: 'font-size:15.5px;line-height:1.72;color:var(--text);' });
        const target = String(sObj.targetWord || '').trim();
        const idxPos = sObj.en.toLowerCase().indexOf(target.toLowerCase());
        if (target && idxPos >= 0) {
          p.append(
            document.createTextNode(sObj.en.slice(0, idxPos)),
            el('button', {
              type: 'button',
              style: 'border:none;background:rgba(75,107,251,0.16);color:var(--emerald);font-weight:800;font-size:15px;padding:1px 8px;border-radius:6px;cursor:pointer;',
              title: `${sObj.phonetic ? sObj.phonetic + ' → ' : ''}${sObj.meaningVi} (Bấm để nghe phát âm)`,
              text: sObj.en.slice(idxPos, idxPos + target.length),
              onClick: () => speakWithAccent(target, ttsAccent, 0.9)
            }),
            document.createTextNode(sObj.en.slice(idxPos + target.length))
          );
        } else {
          p.textContent = sObj.en;
        }
        return p;
      };
      return el('div', { className: 'tele-panel-card', style: 'padding:22px;display:flex;flex-direction:column;gap:16px;' }, [
        el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
          el('div', {}, [
            el('div', { className: 'tele-card-kicker', text: `TRUYỆN TỪ VỰNG ĐẾN HẠN SM-2 · ${langMeta.nameVi.toUpperCase()}` }),
            el('h3', { style: 'font-size:18.5px;margin-top:2px;', text: storyData?.title || 'Đang dệt truyện ngữ cảnh...' })
          ]),
          el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
            el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              text: readingStoryIdx >= 0 ? '⏹ Dừng đọc mẫu' : '🔊 Nghe đọc mẫu cả bài',
              onClick: () => playFullStoryAudio(ttsAccent)
            }),
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: showStoryVi ? 'Ẩn dịch tiếng Việt' : 'Hiện dịch tiếng Việt',
              onClick: () => { showStoryVi = !showStoryVi; render(); }
            }),
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: '✨ Đổi đoạn mới / AI dệt truyện',
              onClick: () => { storySeed += 3; generateStoryNow(true); }
            })
          ])
        ]),
        el('div', { style: 'display:flex;gap:7px;flex-wrap:wrap;' },
          words.map((w) =>
            el('button', {
              type: 'button',
              className: 'pill-badge emerald',
              style: 'cursor:pointer;border:none;padding:5px 10px;font-size:12px;',
              text: `${w.word} (${w.translation})`,
              onClick: () => speakWithAccent(w.word, ttsAccent, 0.9)
            })
          )
        ),
        storyLoading
          ? el('div', { style: 'padding:24px;text-align:center;color:var(--muted);', text: '⏳ Đang ghép các từ SM-2 thành bài đọc mạch lạc...' })
          : el('div', { style: 'display:flex;flex-direction:column;gap:12px;' },
              (storyData?.sentences || []).map((s, idx) =>
                el('div', {
                  style: `padding:12px 16px;border-radius:12px;background:var(--bg-elevated);border:1.5px solid ${readingStoryIdx === idx ? 'var(--emerald)' : 'var(--border)'};display:flex;flex-direction:column;gap:5px;`
                }, [
                  el('div', { style: 'display:flex;justify-content:space-between;align-items:flex-start;gap:10px;' }, [
                    renderHighlightedSentence(s),
                    el('button', {
                      type: 'button',
                      className: 'outline-action-btn',
                      style: 'height:28px;padding:0 9px;font-size:11.5px;flex-shrink:0;',
                      text: '▶ Câu này',
                      onClick: () => speakWithAccent(s.en, ttsAccent, 0.92)
                    })
                  ]),
                  showStoryVi ? el('div', { style: 'font-size:13px;color:var(--muted);', text: s.vi }) : null
                ])
              )
            )
      ]);
    }

    function render() {
      if (!rootMount) return;
      syncLanguageStateIfNeeded();
      const langMeta = getLangMeta();
      const modeBar = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;' }, [
        ['import', `📥 Tách từ ${langMeta.nameVi} thông minh từ văn bản`],
        ['story', `📖 Truyện từ vựng ${langMeta.nameVi} đến hạn SM-2`]
      ].map(([m, label]) =>
        el('button', {
          type: 'button',
          className: `tele-filter-pill ${activeMode === m ? 'active' : ''}`,
          text: label,
          onClick: () => {
            stopAudioAndMic();
            activeMode = m;
            render();
          }
        })
      ));
      const content = activeMode === 'story' ? renderSm2StoryView() : renderBulkImportView();
      rootMount.replaceChildren(modeBar, content);
    }

    return {
      mount: (container, subMode = '') => {
        rootMount = container;
        if (subMode) activeMode = subMode === 'speaking' ? 'import' : subMode;
        render();
      },
      setSubMode: (subMode) => {
        stopAudioAndMic();
        activeMode = subMode === 'speaking' ? 'import' : subMode;
        render();
      },
      stop: stopAudioAndMic,
      render
    };
  }

  root.TeleCore.VocabLoop = {
    extractBulkCandidates,
    buildLocalContextualStory,
    buildSpeakingPromptForWord,
    evaluateSpokenTargetResponseLocally,
    createVocabLoopController
  };
})();
