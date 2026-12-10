/*! Tele Language v5.6.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__LEMMA_QUIZ_LOADED__) return;
  root.TeleCore.__LEMMA_QUIZ_LOADED__ = true;
  if (root.TeleCore.LemmaQuiz) return;

  const IRREGULAR_LEMMAS = {
    children: ['child', 'Danh từ số nhiều bất quy tắc'],
    men: ['man', 'Danh từ số nhiều bất quy tắc'],
    women: ['woman', 'Danh từ số nhiều bất quy tắc'],
    people: ['person', 'Danh từ số nhiều'],
    mice: ['mouse', 'Danh từ số nhiều bất quy tắc'],
    teeth: ['tooth', 'Danh từ số nhiều bất quy tắc'],
    feet: ['foot', 'Danh từ số nhiều bất quy tắc'],
    geese: ['goose', 'Danh từ số nhiều bất quy tắc'],
    oxen: ['ox', 'Danh từ số nhiều bất quy tắc'],
    criteria: ['criterion', 'Danh từ số nhiều học thuật'],
    phenomena: ['phenomenon', 'Danh từ số nhiều học thuật'],
    analyses: ['analysis', 'Danh từ số nhiều học thuật'],
    crises: ['crisis', 'Danh từ số nhiều học thuật'],
    theses: ['thesis', 'Danh từ số nhiều học thuật'],
    hypotheses: ['hypothesis', 'Danh từ số nhiều học thuật'],
    diagnoses: ['diagnosis', 'Danh từ số nhiều học thuật'],
    data: ['datum', 'Danh từ số nhiều / tập hợp'],
    media: ['medium', 'Danh từ số nhiều'],
    curricula: ['curriculum', 'Danh từ số nhiều học thuật'],
    stimuli: ['stimulus', 'Danh từ số nhiều học thuật'],
    alumni: ['alumnus', 'Danh từ số nhiều'],
    fungi: ['fungus', 'Danh từ số nhiều'],
    lives: ['life', 'Danh từ số nhiều (-fe → -ves)'],
    wives: ['wife', 'Danh từ số nhiều (-fe → -ves)'],
    knives: ['knife', 'Danh từ số nhiều (-fe → -ves)'],
    leaves: ['leaf', 'Danh từ số nhiều (-f → -ves)'],
    wolves: ['wolf', 'Danh từ số nhiều (-f → -ves)'],
    halves: ['half', 'Danh từ số nhiều (-f → -ves)'],
    selves: ['self', 'Danh từ số nhiều (-f → -ves)'],
    shelves: ['shelf', 'Danh từ số nhiều (-f → -ves)'],
    thieves: ['thief', 'Danh từ số nhiều (-f → -ves)'],
    loaves: ['loaf', 'Danh từ số nhiều (-f → -ves)'],
    better: ['good', 'So sánh hơn bất quy tắc'],
    best: ['good', 'So sánh nhất bất quy tắc'],
    worse: ['bad', 'So sánh hơn bất quy tắc'],
    worst: ['bad', 'So sánh nhất bất quy tắc'],
    farther: ['far', 'So sánh hơn'],
    farthest: ['far', 'So sánh nhất'],
    further: ['far', 'So sánh hơn / mở rộng'],
    furthest: ['far', 'So sánh nhất'],
    less: ['little', 'So sánh hơn bất quy tắc'],
    least: ['little', 'So sánh nhất bất quy tắc'],
    more: ['many / much', 'So sánh hơn'],
    most: ['many / much', 'So sánh nhất'],
    am: ['be', 'Động từ to be hiện tại'],
    is: ['be', 'Động từ to be ngôi thứ 3'],
    are: ['be', 'Động từ to be số nhiều'],
    was: ['be', 'Quá khứ đơn (V2) của be'],
    were: ['be', 'Quá khứ đơn / Giả định của be'],
    been: ['be', 'Quá khứ phân từ (V3) của be'],
    being: ['be', 'Dạng V-ing của be'],
    has: ['have', 'Ngôi thứ 3 số ít của have'],
    had: ['have', 'Quá khứ / Phân từ (V2/V3) của have'],
    having: ['have', 'Dạng V-ing của have'],
    does: ['do', 'Ngôi thứ 3 số ít của do'],
    did: ['do', 'Quá khứ đơn (V2) của do'],
    done: ['do', 'Quá khứ phân từ (V3) của do'],
    went: ['go', 'Quá khứ đơn (V2) của go'],
    gone: ['go', 'Quá khứ phân từ (V3) của go'],
    ran: ['run', 'Quá khứ đơn (V2) của run'],
    running: ['run', 'Dạng V-ing của run'],
    began: ['begin', 'Quá khứ đơn (V2) của begin'],
    begun: ['begin', 'Quá khứ phân từ (V3) của begin'],
    beginning: ['begin', 'Dạng V-ing của begin'],
    ate: ['eat', 'Quá khứ đơn (V2) của eat'],
    eaten: ['eat', 'Quá khứ phân từ (V3) của eat'],
    saw: ['see', 'Quá khứ đơn (V2) của see'],
    seen: ['see', 'Quá khứ phân từ (V3) của see'],
    took: ['take', 'Quá khứ đơn (V2) của take'],
    taken: ['take', 'Quá khứ phân từ (V3) của take'],
    gave: ['give', 'Quá khứ đơn (V2) của give'],
    given: ['give', 'Quá khứ phân từ (V3) của give'],
    came: ['come', 'Quá khứ đơn (V2) của come'],
    became: ['become', 'Quá khứ đơn (V2) của become'],
    knew: ['know', 'Quá khứ đơn (V2) của know'],
    known: ['know', 'Quá khứ phân từ (V3) của know'],
    thought: ['think', 'Quá khứ / Phân từ (V2/V3) của think'],
    brought: ['bring', 'Quá khứ / Phân từ (V2/V3) của bring'],
    bought: ['buy', 'Quá khứ / Phân từ (V2/V3) của buy'],
    caught: ['catch', 'Quá khứ / Phân từ (V2/V3) của catch'],
    taught: ['teach', 'Quá khứ / Phân từ (V2/V3) của teach'],
    fought: ['fight', 'Quá khứ / Phân từ (V2/V3) của fight'],
    sought: ['seek', 'Quá khứ / Phân từ (V2/V3) của seek'],
    wrote: ['write', 'Quá khứ đơn (V2) của write'],
    written: ['write', 'Quá khứ phân từ (V3) của write'],
    writing: ['write', 'Dạng V-ing của write'],
    spoke: ['speak', 'Quá khứ đơn (V2) của speak'],
    spoken: ['speak', 'Quá khứ phân từ (V3) của speak'],
    broke: ['break', 'Quá khứ đơn (V2) của break'],
    broken: ['break', 'Quá khứ phân từ (V3) của break'],
    chose: ['choose', 'Quá khứ đơn (V2) của choose'],
    chosen: ['choose', 'Quá khứ phân từ (V3) của choose'],
    chooses: ['choose', 'Ngôi thứ 3 số ít của choose'],
    drove: ['drive', 'Quá khứ đơn (V2) của drive'],
    driven: ['drive', 'Quá khứ phân từ (V3) của drive'],
    flew: ['fly', 'Quá khứ đơn (V2) của fly'],
    flown: ['fly', 'Quá khứ phân từ (V3) của fly'],
    grew: ['grow', 'Quá khứ đơn (V2) của grow'],
    grown: ['grow', 'Quá khứ phân từ (V3) của grow'],
    threw: ['throw', 'Quá khứ đơn (V2) của throw'],
    thrown: ['throw', 'Quá khứ phân từ (V3) của throw'],
    drew: ['draw', 'Quá khứ đơn (V2) của draw'],
    drawn: ['draw', 'Quá khứ phân từ (V3) của draw'],
    fell: ['fall', 'Quá khứ đơn (V2) của fall'],
    fallen: ['fall', 'Quá khứ phân từ (V3) của fall'],
    felt: ['feel', 'Quá khứ / Phân từ (V2/V3) của feel'],
    kept: ['keep', 'Quá khứ / Phân từ (V2/V3) của keep'],
    slept: ['sleep', 'Quá khứ / Phân từ (V2/V3) của sleep'],
    left: ['leave', 'Quá khứ / Phân từ (V2/V3) của leave'],
    met: ['meet', 'Quá khứ / Phân từ (V2/V3) của meet'],
    meant: ['mean', 'Quá khứ / Phân từ (V2/V3) của mean'],
    sent: ['send', 'Quá khứ / Phân từ (V2/V3) của send'],
    spent: ['spend', 'Quá khứ / Phân từ (V2/V3) của spend'],
    lent: ['lend', 'Quá khứ / Phân từ (V2/V3) của lend'],
    built: ['build', 'Quá khứ / Phân từ (V2/V3) của build'],
    lost: ['lose', 'Quá khứ / Phân từ (V2/V3) của lose'],
    found: ['find', 'Quá khứ / Phân từ (V2/V3) của find'],
    held: ['hold', 'Quá khứ / Phân từ (V2/V3) của hold'],
    told: ['tell', 'Quá khứ / Phân từ (V2/V3) của tell'],
    sold: ['sell', 'Quá khứ / Phân từ (V2/V3) của sell'],
    stood: ['stand', 'Quá khứ / Phân từ (V2/V3) của stand'],
    understood: ['understand', 'Quá khứ / Phân từ (V2/V3) của understand'],
    paid: ['pay', 'Quá khứ / Phân từ (V2/V3) của pay'],
    said: ['say', 'Quá khứ / Phân từ (V2/V3) của say'],
    laid: ['lay', 'Quá khứ / Phân từ (V2/V3) của lay'],
    led: ['lead', 'Quá khứ / Phân từ (V2/V3) của lead'],
    fed: ['feed', 'Quá khứ / Phân từ (V2/V3) của feed'],
    made: ['make', 'Quá khứ / Phân từ (V2/V3) của make'],
    making: ['make', 'Dạng V-ing của make'],
    heard: ['hear', 'Quá khứ / Phân từ (V2/V3) của hear'],
    won: ['win', 'Quá khứ / Phân từ (V2/V3) của win'],
    winning: ['win', 'Dạng V-ing của win'],
    sat: ['sit', 'Quá khứ / Phân từ (V2/V3) của sit'],
    sitting: ['sit', 'Dạng V-ing của sit'],
    sang: ['sing', 'Quá khứ đơn (V2) của sing'],
    sung: ['sing', 'Quá khứ phân từ (V3) của sing'],
    swam: ['swim', 'Quá khứ đơn (V2) của swim'],
    swum: ['swim', 'Quá khứ phân từ (V3) của swim'],
    swimming: ['swim', 'Dạng V-ing của swim'],
    drank: ['drink', 'Quá khứ đơn (V2) của drink'],
    drunk: ['drink', 'Quá khứ phân từ (V3) của drink'],
    wore: ['wear', 'Quá khứ đơn (V2) của wear'],
    worn: ['wear', 'Quá khứ phân từ (V3) của wear'],
    tore: ['tear', 'Quá khứ đơn (V2) của tear'],
    torn: ['tear', 'Quá khứ phân từ (V3) của tear'],
    rose: ['rise', 'Quá khứ đơn (V2) của rise'],
    risen: ['rise', 'Quá khứ phân từ (V3) của rise'],
    arose: ['arise', 'Quá khứ đơn (V2) của arise'],
    arisen: ['arise', 'Quá khứ phân từ (V3) của arise'],
    hid: ['hide', 'Quá khứ đơn (V2) của hide'],
    hidden: ['hide', 'Quá khứ phân từ (V3) của hide'],
    forgot: ['forget', 'Quá khứ đơn (V2) của forget'],
    forgotten: ['forget', 'Quá khứ phân từ (V3) của forget'],
    forgave: ['forgive', 'Quá khứ đơn (V2) của forgive'],
    forgiven: ['forgive', 'Quá khứ phân từ (V3) của forgive'],
    shook: ['shake', 'Quá khứ đơn (V2) của shake'],
    shaken: ['shake', 'Quá khứ phân từ (V3) của shake'],
    stole: ['steal', 'Quá khứ đơn (V2) của steal'],
    stolen: ['steal', 'Quá khứ phân từ (V3) của steal'],
    froze: ['freeze', 'Quá khứ đơn (V2) của freeze'],
    frozen: ['freeze', 'Quá khứ phân từ (V3) của freeze']
  };

  const PAST_PARTICIPLE_SET = new Set([
    'been', 'done', 'gone', 'begun', 'eaten', 'seen', 'taken', 'given', 'known', 'thought', 'brought',
    'bought', 'caught', 'taught', 'fought', 'sought', 'written', 'spoken', 'broken', 'chosen', 'driven',
    'flown', 'grown', 'thrown', 'drawn', 'fallen', 'felt', 'kept', 'slept', 'left', 'met', 'meant',
    'sent', 'spent', 'lent', 'built', 'lost', 'found', 'held', 'told', 'sold', 'stood', 'understood',
    'paid', 'said', 'laid', 'led', 'fed', 'made', 'heard', 'won', 'sat', 'sung', 'swum', 'drunk',
    'worn', 'torn', 'risen', 'arisen', 'hidden', 'forgotten', 'forgiven', 'shaken', 'stolen', 'frozen',
    'put', 'cut', 'set', 'shut', 'hit', 'hurt', 'cost', 'read', 'broadcast', 'spread'
  ]);

  const PAST_SIMPLE_IRREG_SET = new Set([
    'was', 'were', 'did', 'went', 'ran', 'began', 'ate', 'saw', 'took', 'gave', 'came', 'became',
    'knew', 'thought', 'brought', 'bought', 'caught', 'taught', 'fought', 'sought', 'wrote', 'spoke',
    'broke', 'chose', 'drove', 'flew', 'grew', 'threw', 'drew', 'fell', 'felt', 'kept', 'slept',
    'left', 'met', 'meant', 'sent', 'spent', 'lent', 'built', 'lost', 'found', 'held', 'told',
    'sold', 'stood', 'understood', 'paid', 'said', 'laid', 'led', 'fed', 'made', 'heard', 'won',
    'sat', 'sang', 'swam', 'drank', 'wore', 'tore', 'rose', 'arose', 'hid', 'forgot', 'forgave',
    'shook', 'stole', 'froze', 'had'
  ]);

  const INVARIANT_BASE_WORDS = new Set([
    'news', 'series', 'species', 'means', 'always', 'sometimes', 'perhaps', 'towards', 'besides',
    'business', 'process', 'success', 'progress', 'access', 'address', 'express', 'stress', 'focus',
    'status', 'bonus', 'campus', 'virus', 'genius', 'consensus', 'analysis', 'crisis', 'basis', 'thesis',
    'hypothesis', 'emphasis', 'physics', 'economics', 'politics', 'mathematics', 'ethics', 'statistics',
    'athletics', 'linguistics', 'logistics', 'lens', 'chaos', 'bias', 'canvas',
    'morning', 'evening', 'nothing', 'something', 'anything', 'everything', 'ceiling', 'feeling', 'meaning',
    'building', 'wedding', 'meeting', 'training', 'marketing', 'engineering', 'spring', 'string', 'bring',
    'thing', 'ring', 'sing', 'king', 'wing', 'swing', 'cling', 'sting', 'during',
    'need', 'seed', 'feed', 'speed', 'weed', 'bleed', 'breed', 'greed', 'indeed', 'exceed', 'proceed', 'succeed',
    'bed', 'red', 'shed', 'sled', 'hundred', 'wicked', 'naked', 'sacred', 'beloved', 'hatred'
  ]);

  const SILENT_E_STEMS = new Set([
    'mak', 'tak', 'giv', 'com', 'becom', 'writ', 'driv', 'rid', 'ris', 'aris', 'smil', 'hop', 'lov', 'liv',
    'mov', 'prov', 'improv', 'achie', 'achiev', 'believ', 'receiv', 'perceiv', 'conceiv', 'creat', 'relat',
    'operat', 'generat', 'participat', 'communicat', 'collaborat', 'investigat', 'demonstrat', 'evaluat',
    'estimat', 'indicat', 'integrat', 'motivat', 'negoti', 'negotiat', 'appreciat', 'celebrat', 'educat',
    'graduat', 'locat', 'separat', 'translat', 'updat', 'upgrad', 'organiz', 'realis', 'realiz', 'recogniz',
    'analyz', 'apologiz', 'criticiz', 'emphasiz', 'memoriz', 'optimiz', 'prioritiz', 'summariz', 'utiliz',
    'chang', 'manag', 'encourag', 'engag', 'challeng', 'arrang', 'exchang', 'emerg', 'merg', 'charg',
    'larg', 'clos', 'us', 'caus', 'choos', 'los', 'pos', 'suppos', 'expos', 'propos', 'compos', 'impos',
    'decid', 'provid', 'divid', 'includ', 'conclud', 'exclud', 'redu', 'reduc', 'produc', 'introduc',
    'indu', 'induc', 'serv', 'preserv', 'observ', 'deserv', 'reserv', 'solv', 'involv', 'evolv', 'resolv',
    'shar', 'care', 'car', 'prepar', 'compar', 'declar', 'awar', 'rar', 'saf', 'wid', 'lat', 'fin', 'nic',
    'simpl', 'possibl', 'capabl', 'availabl', 'valuabl', 'comfortabl', 'reliabl', 'responsibl', 'visibl',
    'lik', 'bak', 'tast', 'wast', 'plac', 'fac', 'spac', 'rac', 'voic', 'notic', 'practic'
  ]);

  function resolveEnglishLemma(rawInput) {
    const raw = String(rawInput || '').trim();
    if (!raw) return { raw: '', clean: '', lemma: '', isInflected: false, inflectionTypeVi: '', didYouMean: '' };

    if (/\s/.test(raw)) {
      const parts = raw.split(/\s+/);
      if (parts.length >= 2 && parts.length <= 4 && /^[a-zA-Z'-]+$/.test(parts[0])) {
        const firstRes = resolveEnglishLemma(parts[0]);
        if (firstRes.isInflected && firstRes.lemma && !firstRes.lemma.includes('/')) {
          const rebuilt = [firstRes.lemma, ...parts.slice(1)].join(' ');
          return {
            raw,
            clean: raw.toLowerCase(),
            lemma: rebuilt.toLowerCase(),
            isInflected: true,
            inflectionTypeVi: firstRes.inflectionTypeVi || 'Cụm từ chia theo thì',
            didYouMean: ''
          };
        }
      }
      return { raw, clean: raw.toLowerCase(), lemma: raw.toLowerCase(), isInflected: false, inflectionTypeVi: '', didYouMean: '' };
    }

    let clean = raw.replace(/[’']/g, "'").replace(/^[^a-zA-Z]+|[^a-zA-Z']+$/g, '');
    let hadPossessive = false;
    if (/'s$/i.test(clean) && clean.length > 3) {
      clean = clean.slice(0, -2);
      hadPossessive = true;
    } else if (/'$/i.test(clean) && clean.length > 3) {
      clean = clean.slice(0, -1);
      hadPossessive = true;
    }

    const lower = clean.toLowerCase();
    if (!lower || !/^[a-z-]+$/.test(lower) || lower.length <= 2) {
      return { raw, clean: lower, lemma: lower, isInflected: false, inflectionTypeVi: '', didYouMean: '' };
    }

    const typoFix = root.TeleCore?.DeepDict?.suggestSpellingFix?.(lower) || '';
    if (typoFix && typoFix !== lower) {
      const fixedLem = resolveEnglishLemma(typoFix);
      return {
        raw,
        clean: lower,
        lemma: fixedLem.lemma || typoFix,
        isInflected: true,
        inflectionTypeVi: `Gợi ý sửa chính tả («${lower}» → «${typoFix}»)`,
        didYouMean: typoFix
      };
    }

    if (IRREGULAR_LEMMAS[lower]) {
      const [lem, note] = IRREGULAR_LEMMAS[lower];
      return { raw, clean: lower, lemma: lem, isInflected: lem !== lower, inflectionTypeVi: note, didYouMean: '' };
    }
    if (INVARIANT_BASE_WORDS.has(lower)) {
      return {
        raw,
        clean: lower,
        lemma: lower,
        isInflected: hadPossessive,
        inflectionTypeVi: hadPossessive ? 'Sở hữu cách' : '',
        didYouMean: ''
      };
    }
    if (lower.endsWith('ies') && lower.length > 4 && !/[aeiou]ies$/.test(lower)) {
      return { raw, clean: lower, lemma: `${lower.slice(0, -3)}y`, isInflected: true, inflectionTypeVi: 'Số nhiều / Ngôi thứ 3 (-ies → -y)', didYouMean: '' };
    }
    if (lower.endsWith('ied') && lower.length > 4 && !/[aeiou]ied$/.test(lower)) {
      return { raw, clean: lower, lemma: `${lower.slice(0, -3)}y`, isInflected: true, inflectionTypeVi: 'Quá khứ / V3 (-ied → -y)', didYouMean: '' };
    }
    if (lower.endsWith('iest') && lower.length > 5) {
      return { raw, clean: lower, lemma: `${lower.slice(0, -4)}y`, isInflected: true, inflectionTypeVi: 'So sánh nhất (-iest → -y)', didYouMean: '' };
    }
    if (lower.endsWith('ier') && lower.length > 4 && !/(carrier|barrier|supplier|premier|soldier|cashier|frontier|glacier)$/.test(lower)) {
      return { raw, clean: lower, lemma: `${lower.slice(0, -3)}y`, isInflected: true, inflectionTypeVi: 'So sánh hơn (-ier → -y)', didYouMean: '' };
    }
    if (lower.endsWith('ing') && lower.length > 5) {
      if (lower.endsWith('ying') && lower.length <= 6) {
        return { raw, clean: lower, lemma: `${lower.slice(0, -4)}ie`, isInflected: true, inflectionTypeVi: 'Dạng V-ing (-ying → -ie)', didYouMean: '' };
      }
      const stem = lower.slice(0, -3);
      if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2] && !/[lsz]$/.test(stem)) {
        return { raw, clean: lower, lemma: stem.slice(0, -1), isInflected: true, inflectionTypeVi: 'Dạng V-ing (gấp đôi phụ âm)', didYouMean: '' };
      }
      if (SILENT_E_STEMS.has(stem)) {
        return { raw, clean: lower, lemma: `${stem}e`, isInflected: true, inflectionTypeVi: 'Dạng V-ing (bỏ -e)', didYouMean: '' };
      }
      return { raw, clean: lower, lemma: stem, isInflected: true, inflectionTypeVi: 'Dạng V-ing', didYouMean: '' };
    }
    if (lower.endsWith('ed') && lower.length > 4 && !lower.endsWith('eed')) {
      const stem = lower.slice(0, -2);
      if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2] && !/[lsz]$/.test(stem)) {
        return { raw, clean: lower, lemma: stem.slice(0, -1), isInflected: true, inflectionTypeVi: 'Quá khứ / V3 (gấp đôi phụ âm)', didYouMean: '' };
      }
      if (SILENT_E_STEMS.has(stem)) {
        return { raw, clean: lower, lemma: `${stem}e`, isInflected: true, inflectionTypeVi: 'Quá khứ / V3', didYouMean: '' };
      }
      if (lower.endsWith('ted') || lower.endsWith('ded') || stem.length >= 3) {
        if (SILENT_E_STEMS.has(lower.slice(0, -1))) {
          return { raw, clean: lower, lemma: lower.slice(0, -1), isInflected: true, inflectionTypeVi: 'Quá khứ / V3', didYouMean: '' };
        }
        return { raw, clean: lower, lemma: stem, isInflected: true, inflectionTypeVi: 'Quá khứ / V3 (-ed)', didYouMean: '' };
      }
    }
    if (lower.endsWith('es') && lower.length > 4) {
      if (/(ches|shes|xes|zes|sses|oes)$/.test(lower)) {
        const sub = lower.slice(0, -2);
        return { raw, clean: lower, lemma: sub, isInflected: true, inflectionTypeVi: 'Số nhiều / Ngôi thứ 3 (-es)', didYouMean: '' };
      }
      if (SILENT_E_STEMS.has(lower.slice(0, -2))) {
        return { raw, clean: lower, lemma: lower.slice(0, -1), isInflected: true, inflectionTypeVi: 'Số nhiều / Ngôi thứ 3 (-s)', didYouMean: '' };
      }
    }
    if (lower.endsWith('s') && !lower.endsWith('ss') && !lower.endsWith('us') && !lower.endsWith('is') && !lower.endsWith('os') && lower.length > 3) {
      return { raw, clean: lower, lemma: lower.slice(0, -1), isInflected: true, inflectionTypeVi: 'Số nhiều / Ngôi thứ 3 (-s)', didYouMean: '' };
    }
    if (lower.endsWith('est') && lower.length >= 6 && !/(interest|forest|protest|harvest|modest|honest|invest|request|suggest|manifest|contest|digest|arrest)$/.test(lower)) {
      const stem = lower.slice(0, -3);
      const undoubled = stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2] ? stem.slice(0, -1) : stem;
      return { raw, clean: lower, lemma: SILENT_E_STEMS.has(undoubled) ? `${undoubled}e` : undoubled, isInflected: true, inflectionTypeVi: 'So sánh nhất (-est)', didYouMean: '' };
    }
    return {
      raw,
      clean: lower,
      lemma: lower,
      isInflected: hadPossessive,
      inflectionTypeVi: hadPossessive ? 'Sở hữu cách' : '',
      didYouMean: ''
    };
  }

  // =========================================================================
  // ROBUST MULTI-FORMAT QUIZ PARSER (WEB / PDF / WORD / LMS)
  // =========================================================================
  const BLANK_REGEX = /_{2,}|\.{3,}|\(\s*\d+\s*\)|\[\s*\d*\s*\]|—{2,}|-{3,}|…+/;
  const SCORE_META_REGEX = /(?:\(\s*(?:Điểm|Diem|Point|Points|Mark|Marks)?\s*[:=]?\s*\d+(?:[.,]\d+)?\s*(?:điểm|diem|đ|pts?|points?|marks?)?\s*\)|\[\s*(?:Điểm|Diem|Point|Points|Mark|Marks)?\s*[:=]?\s*\d+(?:[.,]\d+)?\s*(?:điểm|diem|đ|pts?|points?|marks?)?\s*\])/gi;
  const STANDALONE_SCORE_LINE_REGEX = /^\s*(?:Điểm|Diem|Point|Points|Mark|Marks)\s*[:=]?\s*\d+(?:[.,]\d+)?\s*(?:điểm|diem|đ|pts?|points?|marks?)?\s*$/i;

  /**
   * Tiền xử lý văn bản copy từ PDF/Word/LMS:
   * 1. Xóa dòng "(Điểm: 0.25)", "(0.25 điểm)", "[1 pt]" thừa để không làm gãy thân câu hỏi.
   * 2. Ghép ký tự đáp án "A." / "B." / "C." / "D." nằm riêng một dòng với nội dung đáp án ở dòng kế tiếp!
   * 3. Ghép tiêu đề "Question 1." / "Câu 1:" nằm riêng một dòng với thân câu hỏi phía dưới.
   */
  function normalizeRawQuizText(rawText) {
    const base = String(rawText || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\u00A0/g, ' ')
      .replace(SCORE_META_REGEX, ' ');

    const rawLines = base.split('\n');
    const cleanedLines = [];
    for (const ln of rawLines) {
      const trimmed = ln.trim();
      if (!trimmed) {
        cleanedLines.push('');
        continue;
      }
      if (STANDALONE_SCORE_LINE_REGEX.test(trimmed)) {
        continue;
      }
      cleanedLines.push(trimmed);
    }

    // Ghép dòng chỉ chứa nhãn đáp án "A." / "(A)" / "A)" / "A:" (hoặc chữ "A" đơn lẻ theo cụm A-B-C-D) với dòng nội dung kế tiếp
    const mergedLines = [];
    for (let i = 0; i < cleanedLines.length; i++) {
      const cur = cleanedLines[i];
      if (!cur) {
        if (mergedLines.length > 0 && mergedLines[mergedLines.length - 1] !== '') {
          mergedLines.push('');
        }
        continue;
      }

      // Trường hợp "Question 1." hoặc "Câu 1:" đứng một mình trên 1 dòng
      const loneQHeader = cur.match(/^(?:(?:Question|Câu(?:\s+hỏi)?|Q\.?)\s*(\d{1,3})\s*[.:)\-]?|(\d{1,3})[.:)])$/i);
      if (loneQHeader) {
        let j = i + 1;
        while (j < cleanedLines.length && !cleanedLines[j]) j++;
        if (j < cleanedLines.length) {
          const qNum = loneQHeader[1] || loneQHeader[2];
          mergedLines.push(`Question ${qNum}. ${cleanedLines[j]}`);
          i = j;
          continue;
        }
      }

      // Trường hợp nhãn đáp án "A." / "B)" / "(C)" / "D:" nằm riêng một dòng
      const loneOptPunct = cur.match(/^(?:[○●◉☐☑]\s*)?(?:\(([A-D])\)|([A-D])[.)\]:])$/i);
      if (loneOptPunct) {
        const letter = (loneOptPunct[1] || loneOptPunct[2]).toUpperCase();
        let j = i + 1;
        while (j < cleanedLines.length && !cleanedLines[j]) j++;
        if (j < cleanedLines.length && !/^(?:\(?[A-D]\)?[.)\]:]|(?:Question|Câu|Q\.?)\s*\d+)/i.test(cleanedLines[j])) {
          mergedLines.push(`${letter}. ${cleanedLines[j]}`);
          i = j;
          continue;
        }
      }

      // Trường hợp nhãn đáp án chỉ có đúng 1 chữ cái "A" / "B" / "C" / "D" không dấu chấm trên dòng riêng (copy từ form web trắc nghiệm)
      if (/^[A-D]$/.test(cur)) {
        let j = i + 1;
        while (j < cleanedLines.length && !cleanedLines[j]) j++;
        // Kiểm tra lân cận cũng có B / C / D đứng riêng dòng để tránh nhầm chữ A đầu đoạn
        const nearbyStandaloneLetters = cleanedLines
          .slice(Math.max(0, i - 6), Math.min(cleanedLines.length, i + 9))
          .filter((x) => /^[A-D]$/.test(x));
        if (nearbyStandaloneLetters.length >= 2 && j < cleanedLines.length) {
          mergedLines.push(`${cur}. ${cleanedLines[j]}`);
          i = j;
          continue;
        }
      }

      mergedLines.push(cur);
    }

    return mergedLines.join('\n').trim();
  }

  function detectQuizQuestion(rawText) {
    const txt = normalizeRawQuizText(rawText);
    if (txt.length < 12) return false;
    const hasBlank = BLANK_REGEX.test(txt);
    const optMatches = [...txt.matchAll(/(?:^|\s|\n)(?:[○●◉☐☑]\s*)?(?:\(([A-D])\)|([A-D])[.)\]:])\s+\S+/g)];
    if (optMatches.length >= 2) return true;
    if (hasBlank && txt.split(/\s+/).length >= 5) return true;
    const numberedQuestions = [...txt.matchAll(/(?:^|\n)\s*(?:Question|Câu(?:\s+hỏi)?|Q\.?)\s*\d+\s*[.:)\-]?/gi)];
    if (numberedQuestions.length >= 2) return true;
    const numberedItems = [...txt.matchAll(/(?:^|\n)\s*\d{1,2}[.)]\s+[A-Z"“'_(]/g)];
    if (numberedItems.length >= 2 && (hasBlank || /\?/.test(txt))) return true;
    return false;
  }

  /**
   * Trích xuất chuỗi đáp án A -> B -> C -> D theo đúng thứ tự tuần tự từ cuối câu hỏi,
   * tránh việc chữ viết tắt trong câu hỏi làm cắt nhầm thân câu.
   */
  function extractOrderedOptionsFromBlock(bodyText) {
    const markerRegex = /(?:^|[\s\n])(?:[○●◉☐☑]\s*)?(?:\(([A-D])\)|([A-D])[.)\]:])(?=\s+\S)/g;
    const allTokens = [];
    let m;
    while ((m = markerRegex.exec(bodyText)) !== null) {
      const letter = (m[1] || m[2]).toUpperCase();
      const leadOffset = /^\s/.test(m[0]) ? 1 : 0;
      const markerStart = m.index + leadOffset;
      const contentStart = m.index + m[0].length;
      allTokens.push({ key: letter, markerStart, contentStart });
    }
    if (allTokens.length < 2) return null;

    // Tìm chuỗi bắt đầu từ 'A' có đủ thứ tự tăng dần A -> B (-> C -> D)
    const orderMap = { A: 0, B: 1, C: 2, D: 3 };
    let bestChain = null;
    for (let s = 0; s < allTokens.length; s++) {
      if (allTokens[s].key !== 'A') continue;
      const chain = [allTokens[s]];
      for (let k = s + 1; k < allTokens.length; k++) {
        const prevOrd = orderMap[chain[chain.length - 1].key];
        const curOrd = orderMap[allTokens[k].key];
        if (curOrd === prevOrd + 1) {
          chain.push(allTokens[k]);
        }
      }
      if (chain.length >= 2 && (!bestChain || chain.length >= bestChain.length)) {
        bestChain = chain;
      }
    }

    const chosen = bestChain || allTokens.slice(0, 4);
    if (chosen.length < 2) return null;

    const stem = bodyText.slice(0, chosen[0].markerStart).replace(/\s+/g, ' ').trim();
    const options = [];
    for (let i = 0; i < chosen.length; i++) {
      const startContent = chosen[i].contentStart;
      const endContent = i + 1 < chosen.length ? chosen[i + 1].markerStart : bodyText.length;
      const optText = bodyText
        .slice(startContent, endContent)
        .replace(SCORE_META_REGEX, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (optText && !options.some((o) => o.key === chosen[i].key)) {
        options.push({ key: chosen[i].key, text: optText });
      }
    }
    return options.length >= 2 ? { stem, options } : null;
  }

  function parseSingleQuestionBlock(rawBlock, fallbackNumber = 1, passageClozeContextMap = null) {
    const raw = normalizeRawQuizText(rawBlock);
    let extractedNum = fallbackNumber;
    const leadNumMatch = raw.match(/^\s*(?:(?:Question|Câu(?:\s+hỏi)?|Q\.?)\s*\(?(\d{1,3})\)?\s*[.:)\-]?|\(?(\d{1,3})\)?[.:)])\s*/i);
    let bodyWithoutNum = raw;
    if (leadNumMatch) {
      extractedNum = Number(leadNumMatch[1] || leadNumMatch[2]) || fallbackNumber;
      bodyWithoutNum = raw.slice(leadNumMatch[0].length).replace(SCORE_META_REGEX, ' ').trim();
    }

    const extracted = extractOrderedOptionsFromBlock(bodyWithoutNum);
    if (extracted) {
      let stem = extracted.stem;
      if ((!stem || stem.length < 4) && passageClozeContextMap && passageClozeContextMap.has(extractedNum)) {
        stem = passageClozeContextMap.get(extractedNum);
      }
      return {
        number: extractedNum,
        questionLabel: `Câu ${extractedNum}`,
        rawBlock: raw,
        stem: stem || bodyWithoutNum,
        hasBlank: BLANK_REGEX.test(stem || ''),
        options: extracted.options
      };
    }

    const lines = bodyWithoutNum.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length >= 3 && (BLANK_REGEX.test(lines[0]) || /\?$/.test(lines[0]))) {
      const keys = ['A', 'B', 'C', 'D'];
      const optLines = lines.slice(1, 5).filter((l) => l.length <= 120);
      if (optLines.length >= 2) {
        return {
          number: extractedNum,
          questionLabel: `Câu ${extractedNum}`,
          rawBlock: raw,
          stem: lines[0],
          hasBlank: BLANK_REGEX.test(lines[0]),
          options: optLines.map((t, idx) => ({ key: keys[idx], text: t.replace(/^[○●◉☐☑•\-*]\s*/, '').trim() }))
        };
      }
    }

    let fallbackStem = bodyWithoutNum.replace(/\s+/g, ' ').trim();
    if ((!fallbackStem || fallbackStem.length < 4) && passageClozeContextMap && passageClozeContextMap.has(extractedNum)) {
      fallbackStem = passageClozeContextMap.get(extractedNum);
    }

    return {
      number: extractedNum,
      questionLabel: `Câu ${extractedNum}`,
      rawBlock: raw,
      stem: fallbackStem,
      hasBlank: BLANK_REGEX.test(fallbackStem),
      options: []
    };
  }

  function extractClozeContextSentences(passageText) {
    const map = new Map();
    if (!passageText) return map;
    const sentences = String(passageText).replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
    for (const s of sentences) {
      const matches = [...s.matchAll(/\(\s*(\d{1,3})\s*\)\s*_{0,6}|\[\s*(\d{1,3})\s*\]\s*_{0,6}|_{2,}\s*\(\s*(\d{1,3})\s*\)|\(\s*(\d{1,3})\s*\)\s*\.{2,}/g)];
      for (const m of matches) {
        const num = Number(m[1] || m[2] || m[3] || m[4]);
        if (num > 0) {
          const normS = s.replace(m[0], ' ___ ').replace(/\s+/g, ' ').trim();
          map.set(num, normS);
        }
      }
    }
    return map;
  }

  function parseMultiQuizPayload(rawText) {
    const normalized = normalizeRawQuizText(rawText);
    if (!normalized) {
      return { sharedPassage: '', questions: [] };
    }

    const qHeaderRegex = /(?:^|\n)\s*(?:(?:Question|Câu(?:\s+hỏi)?|Q\.?)\s*(\d{1,3})\s*[.:)\-]?|(?:\((\d{1,3})\)|(\d{1,3})[.)])\s+(?=[A-Z"“'_(]|A[.)\]:]\s))/gi;
    const rawHeaders = [];
    let match;
    while ((match = qHeaderRegex.exec(normalized)) !== null) {
      const qNum = Number(match[1] || match[2] || match[3]);
      const lineStartIdx = match.index + (normalized[match.index] === '\n' ? 1 : 0);
      rawHeaders.push({ index: lineStartIdx, number: qNum });
    }

    const validHeaders = [];
    for (const h of rawHeaders) {
      if (h.number <= 0 || h.number > 200) continue;
      if (validHeaders.length === 0) {
        validHeaders.push(h);
      } else {
        const prev = validHeaders[validHeaders.length - 1];
        if (h.number > prev.number && h.number - prev.number <= 15) {
          validHeaders.push(h);
        }
      }
    }

    if (validHeaders.length >= 2) {
      const sharedPassage = normalized.slice(0, validHeaders[0].index).trim();
      const clozeMap = extractClozeContextSentences(sharedPassage);
      const questions = [];
      for (let i = 0; i < validHeaders.length; i++) {
        const start = validHeaders[i].index;
        const end = i + 1 < validHeaders.length ? validHeaders[i + 1].index : normalized.length;
        const slice = normalized.slice(start, end).trim();
        if (slice) {
          questions.push(parseSingleQuestionBlock(slice, validHeaders[i].number || i + 1, clozeMap));
        }
      }
      return { sharedPassage, questions };
    }

    // Nhiều câu không đánh số nhưng có nhiều bộ A/B/C/D liên tiếp
    const allAs = [...normalized.matchAll(/(?:^|\s|\n)(?:\(A\)|A[.)\]:])\s+/g)];
    if (allAs.length >= 2) {
      const blocks = [];
      const lines = normalized.split('\n');
      let currentLines = [];
      let seenDInCurrent = false;
      for (const ln of lines) {
        const trimmedLn = ln.trim();
        if (!trimmedLn) continue;
        const hasD = /(?:^|\s)(?:\(D\)|D[.)\]:])\s+/.test(trimmedLn);
        const startsNewQuestionAfterD = seenDInCurrent && !/^(?:\([A-D]\)|[A-D][.)\]:])\s+/.test(trimmedLn);
        if (startsNewQuestionAfterD && currentLines.length > 0) {
          blocks.push(currentLines.join('\n'));
          currentLines = [trimmedLn];
          seenDInCurrent = hasD;
        } else {
          currentLines.push(trimmedLn);
          if (hasD) seenDInCurrent = true;
        }
      }
      if (currentLines.length > 0) blocks.push(currentLines.join('\n'));
      if (blocks.length >= 2) {
        return {
          sharedPassage: '',
          questions: blocks.map((b, idx) => parseSingleQuestionBlock(b, idx + 1, null))
        };
      }
    }

    let sharedPassage = '';
    let questionText = normalized;
    if (validHeaders.length === 1 && validHeaders[0].index > 80) {
      sharedPassage = normalized.slice(0, validHeaders[0].index).trim();
      questionText = normalized.slice(validHeaders[0].index).trim();
    }
    const clozeMap = extractClozeContextSentences(sharedPassage);
    return {
      sharedPassage,
      questions: [parseSingleQuestionBlock(questionText, validHeaders[0]?.number || 1, clozeMap)]
    };
  }

  function chunkQuestionsWithPassage(parsedPayload, maxQuestionsPerChunk = 10) {
    const questions = Array.isArray(parsedPayload?.questions) ? parsedPayload.questions : [];
    const sharedPassage = String(parsedPayload?.sharedPassage || '').trim();
    const chunks = [];
    const step = Math.max(1, Number(maxQuestionsPerChunk) || 10);
    for (let i = 0; i < questions.length; i += step) {
      const slice = questions.slice(i, i + step);
      chunks.push({
        sharedPassage,
        startNumber: slice[0]?.number || i + 1,
        expectedCount: slice.length,
        questions: slice,
        questionsBlock: slice.map((q) => {
          const optsStr = (q.options || []).map((o) => `  ${o.key}. ${o.text}`).join('\n');
          return `Câu ${q.number}: ${q.stem}${optsStr ? `\n${optsStr}` : ''}`;
        }).join('\n\n')
      });
    }
    return chunks;
  }

  function parseQuizQuestion(rawText) {
    const parsed = parseSingleQuestionBlock(rawText, 1, null);
    return {
      stem: parsed.stem,
      hasBlank: parsed.hasBlank,
      options: parsed.options
    };
  }

  // =========================================================================
  // DETERMINISTIC GRAMMAR / COLLOCATION / TENSE ANALYZER (ZERO A-GUESSING!)
  // =========================================================================
  function guessWordPos(word) {
    const w = String(word || '').trim().toLowerCase();
    if (!w || w.includes(' ')) return 'phrase';
    if (w.endsWith('ly') && !/^(friendly|lovely|likely|lonely|lively|costly|timely|daily|early|only|supply|apply|reply|rely|fly|family|july|holy|silly|ugly)$/.test(w)) {
      return 'adv';
    }
    if (/(tion|sion|ment|ness|ity|ance|ence|ship|hood|ism|ist|ee|age|ure|cy|th)$/.test(w) && !/^(smooth|worth|south|north|both|with)$/.test(w)) {
      return 'noun';
    }
    if (/(er|or)$/.test(w) && w.length > 5 && !/^(better|faster|higher|lower|longer|further|other|under|over|after|never|ever|clever|proper|eager|bitter|silver)$/.test(w)) {
      return 'noun';
    }
    if (/(ive|ous|ful|less|able|ible|ic|ical|ant|ent|ary|ory|ish)$/.test(w) && !/^(student|president|resident|assistant|accountant|applicant|participant|consultant|servant|merchant|ingredient|document|moment|comment|percent|talent|client|parent|agent)$/.test(w)) {
      return 'adj';
    }
    if (/al$/.test(w) && w.length > 4 && !/^(arrival|approval|proposal|removal|refusal|survival|trial|potential|individual|representative|capital|hospital|animal|signal|journal|festival|material|goal|deal|meal)$/.test(w)) {
      return 'adj';
    }
    if (/(ize|ise|ify|en)$/.test(w) && w.length > 4 && !/^(often|garden|kitchen|chicken|women|children|seven|eleven|golden|wooden|sudden|citizen|oxygen|dozen|burden)$/.test(w)) {
      return 'verb';
    }
    if (w.endsWith('ing') && !INVARIANT_BASE_WORDS.has(w)) return 'ving';
    if (PAST_PARTICIPLE_SET.has(w)) return 'vpp';
    if (PAST_SIMPLE_IRREG_SET.has(w)) return 'vpast';
    if (w.endsWith('ed') && !INVARIANT_BASE_WORDS.has(w)) return 'ved';
    if (w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us') && !w.endsWith('is') && !INVARIANT_BASE_WORDS.has(w)) return 'vs_or_npl';
    return 'base';
  }

  function isBareVerbOption(lower) {
    if (!lower || lower.includes(' ')) return false;
    if (/^(be|have|do|go|make|take|get|give|come|see|know|think|find|tell|become|leave|put|mean|keep|let|begin|seem|help|talk|turn|start|show|hear|play|run|move|like|live|believe|hold|bring|happen|write|provide|sit|stand|lose|pay|meet|include|continue|set|learn|change|lead|understand|watch|follow|stop|create|speak|read|allow|add|spend|grow|open|walk|win|offer|remember|love|consider|appear|buy|wait|serve|die|send|expect|build|stay|fall|cut|reach|kill|remain|suggest|raise|pass|sell|require|report|decide|pull|attend|apply|join|improve|develop|produce|reduce|achieve|accept|avoid|finish|enjoy)$/.test(lower)) {
      return true;
    }
    const p = guessWordPos(lower);
    return p === 'base' || p === 'verb';
  }

  function isPastParticipleWord(w) {
    const clean = String(w || '').trim().toLowerCase();
    if (!clean) return false;
    if (PAST_PARTICIPLE_SET.has(clean)) return true;
    return clean.length > 3 && clean.endsWith('ed') && !INVARIANT_BASE_WORDS.has(clean);
  }

  const GERUND_TRIGGERS = /\b(enjoy(?:s|ed|ing)?|avoid(?:s|ed|ing)?|consider(?:s|ed|ing)?|mind(?:s|ed)?|finish(?:es|ed|ing)?|postpone(?:s|d)?|delay(?:s|ed)?|admit(?:s|ted)?|deny|denies|denied|practic(?:e|es|ed|ing)|practis(?:e|es|ed|ing)|risk(?:s|ed)?|keep(?:s|ing)?|kept|miss(?:es|ed)?|appreciat(?:e|es|ed)|imagin(?:e|es|ed)|involv(?:e|es|ed)|quit(?:s|ting)?|fancy|fancies|fancied|detest(?:s|ed)?|dislike(?:s|d)?|spend(?:s|ing)?\s+[\w\s]{1,18}|spent\s+[\w\s]{1,18}|waste(?:s|d)?\s+[\w\s]{1,18}|can't\s+help|cannot\s+help|can't\s+stand|cannot\s+stand|it's\s+no\s+use|it\s+is\s+no\s+use|there's\s+no\s+point\s+in|worth|busy|feel(?:s)?\s+like|felt\s+like|look(?:s|ed|ing)?\s+forward\s+to|(?:am|is|are|was|were|be|been|get|gets|got|getting|become|becomes|became)\s+used\s+to|accustomed\s+to|committed\s+to|dedicated\s+to|devoted\s+to|object(?:s|ed)?\s+to|contribut(?:e|es|ed|ing)\s+to|oppose(?:d)?\s+to|addicted\s+to|in\s+addition\s+to|prior\s+to|without|instead\s+of|capable\s+of|fond\s+of|tired\s+of|accused\s+of|guilty\s+of|interested\s+in|succeed(?:s|ed)?\s+in|participat(?:e|es|ed)\s+in|difficulty\s+(?:in\s+)?|trouble\s+(?:in\s+)?|insist(?:s|ed)?\s+on|keen\s+on|depend(?:s|ed)?\s+on|rel(?:y|ies|ied)\s+on|count(?:s|ed)?\s+on|concentrat(?:e|es|ed)\s+on|focus(?:es|ed)?\s+on|responsible\s+for|famous\s+for|thank(?:s|ed)?\s+(?:\w+\s+)?for|apologiz(?:e|es|ed)\s+for|blam(?:e|es|ed)\s+(?:\w+\s+)?for|prevent(?:s|ed)?\s+(?:\w+\s+)?from|stop(?:s|ped)?\s+(?:\w+\s+)?from|keep(?:s)?\s+(?:\w+\s+)?from|kept\s+(?:\w+\s+)?from)\s*$/i;

  const TO_INF_TRIGGERS = /\b(decid(?:e|es|ed)|plan(?:s|ned|ning)?|hop(?:e|es|ed|ing)|expect(?:s|ed|ing)?|want(?:s|ed)?|need(?:s|ed)?|promis(?:e|es|ed)|agre(?:e|es|ed)|refus(?:e|es|ed)|offer(?:s|ed)?|manag(?:e|es|ed)|fail(?:s|ed)?|afford(?:s|ed)?|tend(?:s|ed)?|pretend(?:s|ed)?|learn(?:s|ed|t)?|appear(?:s|ed)?|seem(?:s|ed)?|hesitat(?:e|es|ed)|struggl(?:e|es|ed)|aim(?:s|ed)?|arrang(?:e|es|ed)|attempt(?:s|ed)?|claim(?:s|ed)?|deserv(?:e|es|ed)|intend(?:s|ed)?|prepar(?:e|es|ed)|threaten(?:s|ed)?|wish(?:es|ed)?|choose|chooses|chose|chosen|would\s+like|would\s+love|would\s+prefer|(?:am|is|are|was|were|be)\s+(?:able|unable|likely|unlikely|willing|unwilling|eager|ready|determined|lucky|fortunate|glad|happy|pleased|surprised|reluctant|supposed|allowed|expected|required|asked|told|forced|encouraged)|in\s+order|so\s+as)\s*$/i;

  const FIXED_PREP_RULES = [
    { headRe: /\b(interested|participate|participated|participates|succeed|succeeded|succeeds|specialize|specialized|specializes|result|resulted|results|believe|believed|engage|engaged|engaged|absorbed|involved)\s*$/i, prep: 'in', note: 'đi với giới từ "in"' },
    { headRe: /\b(depend|depends|depended|rely|relies|relied|insist|insists|insisted|concentrate|concentrated|focus|focused|keen|based|impact|effect|influence|congratulate\s+\w+)\s*$/i, prep: 'on', note: 'đi với giới từ "on"' },
    { headRe: /\b(responsible|famous|eligible|suitable|qualified|ready|account|accounts|accounted|apologize|apologized|apply|applied|wait|waited|waiting|prepare|prepared|search|searched|blame|demand|reason)\s*$/i, prep: 'for', note: 'đi với giới từ "for"' },
    { headRe: /\b(capable|incapable|fond|proud|ashamed|afraid|aware|unaware|conscious|full|short|tired|sick|accused|guilty|consist|consists|consisted|approve|approved|disapprove|take\s+care|take\s+advantage|make\s+use|instead|spite|regardless)\s*$/i, prep: 'of', note: 'đi với giới từ "of"' },
    { headRe: /\b(look\s+forward|looking\s+forward|looked\s+forward|contribute|contributed|contributes|lead|leads|led|adapt|adapted|adjust|adjusted|object|objected|accustomed|addicted|dedicated|committed|devoted|similar|contrary|equal|essential|harmful|beneficial|relevant|pay\s+attention|paid\s+attention|solution|key|access|attitude|reply|respond|belong|belongs|belonged|refer|referred)\s*$/i, prep: 'to', note: 'đi với giới từ "to"' },
    { headRe: /\b(prevent|prevented|prevents|prohibit|prohibited|discourage|discouraged|suffer|suffered|suffers|differ|differs|differed|benefit|benefited|recover|recovered|abstain|protect|protected|escape|escaped|graduate|graduated)(?:\s+\w+)?\s*$/i, prep: 'from', note: 'đi với giới từ "from"' },
    { headRe: /\b(comply|complied|cope|coped|deal|dealt|familiar|satisfied|dissatisfied|pleased|disappointed|crowded|equipped|popular|fed\s+up|acquainted|associated|provide\s+\w+|supply\s+\w+)\s*$/i, prep: 'with', note: 'đi với giới từ "with"' },
    { headRe: /\b(good|bad|skillful|skilful|clever|quick|amazed|surprised|shocked|astonished|aim|aimed|arrive\s+(?=___\s+(?:the\s+)?(?:airport|station|bus\s+stop|party|meeting|hotel|school|work|home)))\s*$/i, prep: 'at', note: 'đi với giới từ "at"' }
  ];

  const COLLOCATION_NOUN_RULES = [
    { nounRe: /^(decision|decisions|mistake|mistakes|effort|efforts|progress|difference|noise|money|profit|fortune|appointment|complaint|excuse|choice|speech|suggestion|promise|living|friends|sense|sure|clear|up\s+my\s+mind|up\s+his\s+mind|up\s+her\s+mind|up\s+their\s+mind)\b/i, lemma: 'make', title: 'Cụm từ cố định (Collocation với MAKE)' },
    { nounRe: /^(homework|housework|research|business|favor|favour|damage|harm|good|exercise|exercises|laundry|dishes|shopping|work|duty|best|utmost|experiment|experiments|survey)\b/i, lemma: 'do', title: 'Cụm từ cố định (Collocation với DO)' },
    { nounRe: /^(part\s+in|place|action|responsibility|advantage\s+of|care\s+of|notes|measures|steps|risks|a\s+risk|a\s+break|a\s+rest|a\s+look|a\s+photo|photos|a\s+seat|a\s+shower|a\s+chance|medicine|turns|pride\s+in|into\s+account|into\s+consideration)\b/i, lemma: 'take', title: 'Cụm từ cố định (Collocation với TAKE)' },
    { nounRe: /^(attention\s+to|attention|a\s+visit|tribute\s+to|a\s+compliment|homage\s+to|cash|by\s+card|a\s+fine)\b/i, lemma: 'pay', title: 'Cụm từ cố định (Collocation với PAY)' }
  ];

  function solveSingleParsedQuestionLocally(qObj, sharedPassage = '') {
    const stem = qObj.stem || '';
    const options = qObj.options || [];
    const qNumber = qObj.number || 1;
    const normStem = stem.replace(BLANK_REGEX, ' ___ ').replace(/\s+/g, ' ').trim();
    const hasExplicitBlank = normStem.includes('___');
    const [leftPart = '', rightPart = ''] = hasExplicitBlank ? normStem.split('___').map((s) => s.trim()) : [normStem, ''];
    const leftTokens = leftPart.toLowerCase().replace(/[,.;:!?()"'“”]/g, '').split(/\s+/).filter(Boolean);
    const rightTokens = rightPart.toLowerCase().replace(/[,.;:!?()"'“”]/g, '').split(/\s+/).filter(Boolean);
    const prev1 = leftTokens[leftTokens.length - 1] || '';
    const prev2 = leftTokens[leftTokens.length - 2] || '';
    const next1 = rightTokens[0] || '';
    const next2 = rightTokens[1] || '';
    const stemLower = normStem.toLowerCase();

    if (!options.length) {
      let predictedRole = 'Cần kết nối AI để giải chi tiết câu tự luận / điền từ tự do';
      let clueVi = 'Câu hỏi không kèm 4 lựa chọn A/B/C/D.';
      if (/^(a|an|the|this|that|these|those|my|your|his|her|its|our|their|every|each|no|any|some)$/.test(prev1) && /^(of|in|for|on|to|with|at|by|from|that|which|who|is|was|are|were|has|have|will|can)$/.test(next1 || 'of')) {
        predictedRole = 'Danh từ (Noun)';
        clueVi = `Trước chỗ trống là từ hạn định "${prev1}" và sau chỗ trống là "${next1 || 'cuối cụm'}" → Cần điền một Danh từ làm hạt nhân cụm danh từ.`;
      } else if (/^(a|an|the|his|her|its|our|their|my|your)$/.test(prev1) && next1 && !/^(of|in|to|for|with|and|or|but)$/.test(next1)) {
        predictedRole = 'Tính từ (Adjective) bổ nghĩa cho danh từ';
        clueVi = `Chỗ trống nằm giữa từ hạn định "${prev1}" và danh từ "${next1}" → Cần Tính từ bổ nghĩa cho "${next1}".`;
      } else if (GERUND_TRIGGERS.test(leftPart)) {
        predictedRole = 'Danh động từ (V-ing / Noun)';
        clueVi = 'Cấu trúc phía trước yêu cầu theo sau là V-ing hoặc Danh từ.';
      } else if (TO_INF_TRIGGERS.test(leftPart)) {
        predictedRole = 'Động từ nguyên mẫu có "to" (to + V)';
        clueVi = 'Động từ phía trước đi kèm cấu trúc to-infinitive (to + V nguyên mẫu).';
      }
      return {
        number: qNumber,
        questionLabel: `Câu ${qNumber}`,
        questionSnippet: normStem.slice(0, 95),
        stem: normStem,
        options: [],
        needsAI: true,
        bestOptionKey: 'Gợi ý',
        bestAnswerText: predictedRole,
        grammarRuleTitle: 'Phân tích Chỗ trống / Tự luận',
        clueAnalysisVi: clueVi,
        explanationVi: `${clueVi} Hãy cấu hình AI API Key trong Cài đặt AI để nhận lời giải tự luận đầy đủ.`,
        distractorReasons: [],
        confidence: 65
      };
    }

    // Mọi phương án khởi tạo điểm 0 công bằng tuyệt đối — KHÔNG thiên vị vị trí đầu tiên!
    const scores = options.map((opt) => ({
      key: opt.key,
      text: opt.text,
      lower: opt.text.toLowerCase().trim(),
      lemma: resolveEnglishLemma(opt.text.toLowerCase().trim().split(/\s+/)[0] || '').lemma || opt.text.toLowerCase().trim(),
      pos: guessWordPos(opt.text),
      score: 0,
      matchReason: '',
      rejectReason: ''
    }));

    let ruleTitle = '';
    let clueVi = '';

    // 1. Dẫn chứng trực tiếp từ đoạn văn chung (Cloze Passage Collocation)
    if (hasExplicitBlank && sharedPassage && sharedPassage.length >= 40) {
      const pLow = sharedPassage.toLowerCase();
      scores.forEach((s) => {
        if (next1 && s.lower.length >= 2 && pLow.includes(`${s.lower} ${next1}`)) {
          s.score += 70;
          ruleTitle = 'Đọc hiểu & Kết hợp từ trong bài đọc (Passage Evidence)';
          clueVi = `Trong đoạn văn gốc xuất hiện cụm dẫn chứng trực tiếp "${s.text} ${next1}".`;
          s.matchReason = `Khớp chính xác cụm "${s.text} ${next1}" trong đoạn văn gốc.`;
        } else if (prev1 && s.lower.length >= 2 && pLow.includes(`${prev1} ${s.lower}`)) {
          s.score += 68;
          ruleTitle = 'Đọc hiểu & Kết hợp từ trong bài đọc (Passage Evidence)';
          clueVi = `Trong đoạn văn gốc xuất hiện cụm dẫn chứng trực tiếp "${prev1} ${s.text}".`;
          s.matchReason = `Khớp chính xác cụm "${prev1} ${s.text}" trong đoạn văn gốc.`;
        }
      });
    }

    // 2. Câu hỏi Đọc hiểu (Reading Comprehension) có đoạn văn kèm theo
    const isReadingQuestion = !hasExplicitBlank && Boolean(sharedPassage && sharedPassage.length >= 60);
    if (isReadingQuestion) {
      const passageSentences = sharedPassage.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [sharedPassage];
      const isNegativeQuestion = /\b(not\s+true|not\s+mentioned|except|false|incorrect|least\s+likely)\b/i.test(normStem);
      const qKeywords = stemLower
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 4 && !/^(what|which|where|when|according|passage|author|paragraph|following|true|false|does|mention|about|mainly|infer|implied|stated|text)$/.test(w));

      let bestEvidenceSent = '';
      scores.forEach((s) => {
        const optTokens = s.lower.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 3 && !/^(the|and|for|with|that|this|from|have|has|are|was|were|into|they|their)$/.test(w));
        if (!optTokens.length) return;
        let bestSentOverlap = 0;
        let matchedSent = '';
        for (const pSent of passageSentences) {
          const pLow = pSent.toLowerCase();
          let qHit = 0;
          for (const qw of qKeywords) if (pLow.includes(qw)) qHit += 4;
          let oHit = 0;
          for (const ow of optTokens) if (pLow.includes(ow)) oHit += 7;
          const ratio = oHit / (optTokens.length * 7);
          if (oHit >= 7 && ratio >= 0.5 && qHit + oHit > bestSentOverlap) {
            bestSentOverlap = qHit + oHit;
            matchedSent = pSent.trim();
          }
        }
        if (isNegativeQuestion) {
          if (bestSentOverlap === 0) {
            s.score += 45;
            s.matchReason = 'Phương án này không xuất hiện trong đoạn văn (đúng yêu cầu câu hỏi phủ định NOT/EXCEPT).';
          } else {
            s.score -= bestSentOverlap;
            s.rejectReason = `Loại vì thông tin này CÓ được nêu trong bài: "${matchedSent.slice(0, 95)}...".`;
          }
        } else if (bestSentOverlap >= 14) {
          s.score += bestSentOverlap * 2;
          if (!bestEvidenceSent || bestSentOverlap * 2 > 30) bestEvidenceSent = matchedSent;
          s.matchReason = `Khớp dẫn chứng trực tiếp trong đoạn văn: "${matchedSent.slice(0, 110)}${matchedSent.length > 110 ? '...' : ''}".`;
        }
      });
      if (bestEvidenceSent) {
        ruleTitle = 'Đọc hiểu đối chiếu dẫn chứng (Reading Comprehension)';
        clueVi = `Dẫn chứng trong bài đọc: "${bestEvidenceSent.slice(0, 135)}${bestEvidenceSent.length > 135 ? '...' : ''}"`;
      }
    }

    // 3. Giới từ cố định (Fixed Prepositions: in / on / at / for / of / to / from / with)
    const prepSet = new Set(['in', 'on', 'at', 'for', 'of', 'to', 'from', 'with', 'by', 'into', 'about', 'over', 'under', 'through', 'between', 'among']);
    if (hasExplicitBlank && !isReadingQuestion && scores.filter((s) => prepSet.has(s.lower)).length >= 3) {
      for (const rule of FIXED_PREP_RULES) {
        if (rule.headRe.test(leftPart)) {
          const targetOpt = scores.find((s) => s.lower === rule.prep);
          if (targetOpt) {
            ruleTitle = 'Giới từ đi kèm Cấu trúc cố định (Preposition Collocation)';
            clueVi = `Cụm từ phía trước chỗ trống ("...${leftTokens.slice(-2).join(' ')}") bắt buộc ${rule.note}.`;
            targetOpt.score += 72;
            targetOpt.matchReason = `Chọn giới từ "${targetOpt.text}" theo cấu trúc cố định chuẩn tiếng Anh.`;
            scores.forEach((other) => {
              if (other !== targetOpt) other.rejectReason = `Loại vì cụm từ phía trước không đi với giới từ "${other.text}".`;
            });
            break;
          }
        }
      }
      // Giới từ chỉ thời gian cơ bản (on + thứ/ngày, in + tháng/năm/mùa, at + giờ/night/noon/weekend)
      if (!clueVi && next1) {
        if (/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekdays|weekends?)s?$/i.test(next1) || /^(january|february|march|april|may|june|july|august|september|october|november|december)\s+\d+/i.test(rightPart)) {
          const onOpt = scores.find((s) => s.lower === 'on');
          if (onOpt) {
            ruleTitle = 'Giới từ chỉ Thời gian (Prepositions of Time)';
            clueVi = `Trước thứ trong tuần hoặc ngày cụ thể ("${rightTokens.slice(0, 2).join(' ')}") dùng giới từ "on".`;
            onOpt.score += 66;
            onOpt.matchReason = `Dùng "on" trước ngày / thứ cụ thể.`;
          }
        } else if (/^(january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn|fall|winter|19\d\d|20\d\d|morning|afternoon|evening)$/i.test(next1 === 'the' ? next2 : next1)) {
          const inOpt = scores.find((s) => s.lower === 'in');
          if (inOpt) {
            ruleTitle = 'Giới từ chỉ Thời gian (Prepositions of Time)';
            clueVi = 'Trước tháng, mùa, năm hoặc buổi trong ngày (in the morning/afternoon/evening) dùng giới từ "in".';
            inOpt.score += 66;
            inOpt.matchReason = 'Dùng "in" chuẩn quy tắc thời gian.';
          }
        } else if (/^(\d{1,2}(?::\d{2})?|noon|midnight|night|dawn|present|least|most|first|last)$/i.test(next1)) {
          const atOpt = scores.find((s) => s.lower === 'at');
          if (atOpt) {
            ruleTitle = 'Giới từ Cố định / Mốc giờ (at)';
            clueVi = `Trước mốc giờ hoặc cụm cố định ("at ${next1}") dùng giới từ "at".`;
            atOpt.score += 66;
            atOpt.matchReason = `Cụm chuẩn xác là "at ${next1}".`;
          }
        }
      }
    }

    // 4. Collocation với MAKE / DO / TAKE / PAY
    const collLemmas = new Set(scores.map((s) => s.lemma));
    if (hasExplicitBlank && !clueVi && ['make', 'do', 'take', 'pay'].filter((v) => collLemmas.has(v)).length >= 2) {
      const cleanRight = rightPart.replace(/^(?:(?:a|an|the|some|any|much|many|no|his|her|their|our|my|your|this|that)\s+)?(?:(?:very|quite|really|so|too|rather|extremely|highly)\s+)?(?:[a-z]+\s+){0,2}/i, '').trim();
      const firstObjSegment = (rightPart.split(/[,.;:!?]|\b(?:at|in|on|during|yesterday|last|before|after|when|while|because|if|that|which|who)\b/i)[0] || '').trim();
      const objTailWord = (firstObjSegment.split(/\s+/).pop() || '').trim();
      for (const cr of COLLOCATION_NOUN_RULES) {
        if (cr.nounRe.test(rightPart) || cr.nounRe.test(cleanRight) || (objTailWord && cr.nounRe.test(objTailWord))) {
          const matched = scores.filter((s) => s.lemma === cr.lemma);
          if (matched.length === 1) {
            ruleTitle = cr.title;
            clueVi = `Tân ngữ phía sau ("${rightTokens.slice(0, 3).join(' ')}") đi theo cụm cố định với động từ "${cr.lemma.toUpperCase()}".`;
            matched[0].score += 72;
            matched[0].matchReason = `"${matched[0].text}" kết hợp tự nhiên với "${rightTokens.slice(0, 3).join(' ')}" tạo thành collocation chuẩn.`;
            scores.forEach((other) => {
              if (other !== matched[0]) other.rejectReason = `Loại vì "${other.text}" không kết hợp với "${rightTokens.slice(0, 2).join(' ')}" trong tiếng Anh.`;
            });
            break;
          }
        }
      }
    }

    // 5. Liên từ mệnh đề vs Cụm giới từ (Although/Because vs Despite/In spite of/Because of/Due to)
    const connectorSet = new Set(['although', 'though', 'even though', 'despite', 'in spite of', 'because', 'because of', 'due to', 'owing to', 'unless', 'however', 'therefore', 'moreover']);
    if (hasExplicitBlank && !isReadingQuestion && !clueVi && scores.filter((s) => connectorSet.has(s.lower)).length >= 2) {
      const afterClause = (rightPart.split(',')[0] || '').trim();
      const hasFiniteClause = /\b(i|you|he|she|it|we|they|there|people|students|[a-z]+s?)\s+(am|is|are|was|were|has|have|had|will|would|can|could|should|must|did|does|do|don't|doesn't|didn't|wasn't|weren't|couldn't|won't|[a-z]+ed|[a-z]+s)\b/i.test(afterClause) && !/^(being|having)\b/i.test(afterClause);
      const hasNounOrGerundPhrase = /^(the|a|an|his|her|its|our|their|my|your|this|that|these|those|heavy|bad|good|high|low|poor|strong|lack|[a-z]+ing)\b/i.test(afterClause) && !hasFiniteClause;

      const contrastOpts = scores.filter((s) => /^(although|though|even though|despite|in spite of)$/.test(s.lower));
      const causalOpts = scores.filter((s) => /^(because|since|because of|due to|owing to)$/.test(s.lower));

      if (hasFiniteClause || hasNounOrGerundPhrase) {
        // Kiểm tra ngữ nghĩa tương phản vs nguyên nhân dựa trên vế còn lại
        const fullRest = `${leftPart} ${rightPart}`.toLowerCase();
        const hasContrastSignal = /\b(still|yet|fail|failed|lost|didn't|couldn't|wasn't|weren't|late|tired|sick|ill|rain|rained|raining|storm|difficult|hard|expensive|poor|old|busy)\b/.test(fullRest) && /\b(went|go|passed|won|succeeded|finished|continued|enjoyed|smiled|happy|bought|came|managed|tried|worked)\b/.test(fullRest);

        scores.forEach((s) => {
          const isPrep = /^(despite|in spite of|because of|due to|owing to)$/.test(s.lower);
          const isConj = /^(although|though|even though|because|since|as)$/.test(s.lower);
          const isContrast = /^(although|though|even though|despite|in spite of|however)$/.test(s.lower);
          if (hasFiniteClause && isConj) {
            s.score += 50 + (hasContrastSignal && isContrast ? 18 : (!hasContrastSignal && !isContrast && contrastOpts.length && causalOpts.length ? 8 : 0));
            s.matchReason = `"${s.text}" là liên từ nối trực tiếp mệnh đề S + V phía sau.`;
          } else if (hasNounOrGerundPhrase && isPrep) {
            s.score += 50 + (hasContrastSignal && isContrast ? 18 : 0);
            s.matchReason = `"${s.text}" là cụm giới từ đi chuẩn xác với cụm danh từ / V-ing ("${afterClause.slice(0, 35)}").`;
          } else if (hasFiniteClause && isPrep) {
            s.score -= 25;
            s.rejectReason = `Loại vì "${s.text}" chỉ đi với Cụm danh từ / V-ing, không đi với mệnh đề S + V.`;
          } else if (hasNounOrGerundPhrase && isConj) {
            s.score -= 25;
            s.rejectReason = `Loại vì "${s.text}" bắt buộc theo sau bởi mệnh đề đầy đủ (S + V).`;
          }
        });
        ruleTitle = 'Liên từ Mệnh đề vs Cụm giới từ (Connectors & Prepositions)';
        clueVi = hasFiniteClause
          ? `Sau chỗ trống ("${afterClause.slice(0, 42)}") là một MỆNH ĐỀ (S + V) → Dùng Liên từ, loại các giới từ.`
          : `Sau chỗ trống ("${afterClause.slice(0, 42)}") là CỤM DANH TỪ / V-ING → Dùng Cụm giới từ, loại các liên từ.`;
      }
    }

    // 6. Đại từ & Trạng từ quan hệ (Relative Clauses)
    const relSet = new Set(['who', 'whom', 'whose', 'which', 'that', 'where', 'when', 'why', 'what']);
    if (hasExplicitBlank && !isReadingQuestion && !clueVi && scores.filter((s) => relSet.has(s.lower)).length >= 3) {
      ruleTitle = 'Đại từ & Trạng từ Quan hệ (Relative Clauses)';
      const hasPrepBefore = /\b(in|on|at|to|for|with|from|of|by|about)\s*$/i.test(leftPart);
      const hasCommaBefore = /,\s*___/.test(normStem);
      const antecedentIsPerson = /(person|people|man|woman|men|women|boy|girl|student|teacher|doctor|nurse|manager|customer|employee|client|author|writer|artist|singer|actor|director|engineer|scientist|applicant|candidate|friend|child|children|neighbor|neighbour|passenger|tourist|leader|player|worker|anyone|those|someone|he|she)s?$/i.test(prev1);
      const antecedentIsPlace = /(place|house|hotel|city|town|country|village|school|university|office|room|building|restaurant|hospital|park|store|shop|factory|area|region)s?$/i.test(prev1);
      const antecedentIsTime = /(time|day|year|month|moment|morning|night|period|season|era|summer|winter|date)s?$/i.test(prev1);
      const nextIsVerb = /^(am|is|are|was|were|has|have|had|will|would|can|could|may|might|must|should|works|worked|lives|lived|makes|made|takes|took|wants|needs|helps|came|went|[a-z]+ed)\b/i.test(next1);
      const nextIsSubjPronoun = /^(i|you|he|she|we|they|people|students)\b/i.test(next1);
      const nextIsBareNounPlusVerb = next1 && !nextIsVerb && !nextIsSubjPronoun && !/^(a|an|the|this|that|my|his|her|our|their)$/.test(next1) && /^(am|is|are|was|were|has|have|had|will|would|can|could|won|[a-z]+s|[a-z]+ed)$/i.test(next2 || '');

      scores.forEach((s) => {
        if (hasPrepBefore) {
          if (antecedentIsPerson && s.lower === 'whom') {
            s.score += 70;
            clueVi = `Sau giới từ "${prev1}" và thay cho danh từ chỉ người → Bắt buộc dùng "whom".`;
            s.matchReason = `Giới từ + whom dùng cho người chuẩn ngữ pháp.`;
          } else if (!antecedentIsPerson && s.lower === 'which') {
            s.score += 70;
            clueVi = `Sau giới từ "${prev1}" và thay cho danh từ chỉ vật/việc → Bắt buộc dùng "which" (không dùng that).`;
            s.matchReason = `Giới từ + which chuẩn ngữ pháp.`;
          } else {
            s.rejectReason = `Loại vì không đứng trực tiếp sau giới từ "${prev1}" trong ngữ cảnh này.`;
          }
        } else if (nextIsBareNounPlusVerb && s.lower === 'whose') {
          s.score += 68;
          clueVi = `Trước chỗ trống là danh từ "${prev1}" và sau chỗ trống là danh từ "${next1}" + động từ → Cần đại từ sở hữu quan hệ "whose".`;
          s.matchReason = `"whose + ${next1}" thể hiện quan hệ sở hữu chuẩn xác.`;
        } else if (antecedentIsPlace && nextIsSubjPronoun && s.lower === 'where') {
          s.score += 64;
          clueVi = `Danh từ chỉ nơi chốn "${prev1}" + mệnh đề S + V đầy đủ không thiếu tân ngữ → Dùng trạng từ quan hệ "where".`;
          s.matchReason = `"where" (= in/at which) chỉ nơi chốn diễn ra hành động.`;
        } else if (antecedentIsTime && nextIsSubjPronoun && s.lower === 'when') {
          s.score += 64;
          clueVi = `Danh từ chỉ thời gian "${prev1}" + mệnh đề S + V → Dùng trạng từ quan hệ "when".`;
          s.matchReason = `"when" chỉ thời điểm diễn ra sự việc.`;
        } else if (antecedentIsPerson && nextIsVerb && s.lower === 'who') {
          s.score += 64;
          clueVi = `Danh từ đứng trước "${prev1}" chỉ người và sau chỗ trống là động từ "${next1}" → Dùng "who" làm chủ ngữ.`;
          s.matchReason = `"who" thay cho danh từ chỉ người làm chủ ngữ cho "${next1}".`;
        } else if (antecedentIsPerson && nextIsSubjPronoun && (s.lower === 'whom' || s.lower === 'who')) {
          s.score += s.lower === 'whom' ? 60 : 52;
          clueVi = `Danh từ "${prev1}" chỉ người và sau chỗ trống là chủ ngữ "${next1}" → Cần đại từ quan hệ tân ngữ.`;
          s.matchReason = `"${s.text}" làm tân ngữ chỉ người hợp ngữ pháp.`;
        } else if (!antecedentIsPerson && nextIsVerb && (s.lower === 'which' || (!hasCommaBefore && s.lower === 'that'))) {
          s.score += s.lower === 'which' ? 60 : 56;
          clueVi = `Danh từ đứng trước "${prev1}" chỉ sự vật và sau chỗ trống là động từ "${next1}"${hasCommaBefore ? ' (sau dấu phẩy không dùng that)' : ''} → Dùng "${s.text}".`;
          s.matchReason = `"${s.text}" thay cho danh từ chỉ vật làm chủ ngữ.`;
        } else if (hasCommaBefore && s.lower === 'that') {
          s.score -= 35;
          s.rejectReason = 'Loại vì mệnh đề quan hệ không xác định (sau dấu phẩy) tuyệt đối không dùng "that".';
        } else if (s.lower === 'whom' && nextIsVerb) {
          s.score -= 30;
          s.rejectReason = 'Loại vì "whom" chỉ làm tân ngữ, không làm chủ ngữ đứng trước động từ.';
        }
      });
    }

    // 7. Used to / Be used to / Causative (have sth done / make sb do) / Subjunctive / Would rather / It's high time
    if (hasExplicitBlank && !isReadingQuestion && !clueVi) {
      // Passive causative: have/had/has/get/got + object + V3/ed
      const passiveCausativeMatch = leftPart.match(/\b(have|has|had|having|get|gets|got|getting)\s+(?:his|her|my|our|their|your|the|this|that)\s+(car|hair|house|roof|computer|laptop|phone|watch|teeth|eyes|suit|dress|bike|bicycle|machine|air\s+conditioner|washing\s+machine|report|passport|luggage)\s*$/i);
      if (passiveCausativeMatch) {
        scores.forEach((s) => {
          if (isPastParticipleWord(s.lower)) {
            s.score += 72;
            ruleTitle = 'Thể Sai khiến Bị động (Causative Passive: have/get + sth + V3/ed)';
            clueVi = `Cấu trúc "${passiveCausativeMatch[1]} + vật (${passiveCausativeMatch[2]}) + V3/ed" diễn tả nhờ/thuê ai làm gì cho vật đó.`;
            s.matchReason = `"${s.text}" ở dạng Quá khứ phân từ (V3/ed) chuẩn cấu trúc sai khiến bị động.`;
          } else {
            s.rejectReason = `Loại vì tân ngữ "${passiveCausativeMatch[2]}" là sự vật chịu tác động, phải dùng V3/ed.`;
          }
        });
      }

      // Active causative: make/let + O + bare V
      const activeMakeLet = !clueVi && leftPart.match(/\b(make|makes|made|let|lets|letting)\s+(me|him|her|us|them|you|[a-z]+)\s*$/i);
      if (activeMakeLet && !/\b(was|were|is|are|been)\s+made\b/i.test(leftPart)) {
        scores.forEach((s) => {
          if (isBareVerbOption(s.lower)) {
            s.score += 68;
            ruleTitle = 'Cấu trúc Sai khiến Chủ động (make / let + O + V nguyên mẫu)';
            clueVi = `Sau "${activeMakeLet[1]} + tân ngữ (${activeMakeLet[2]})" dùng động từ nguyên mẫu không "to" (bare infinitive).`;
            s.matchReason = `"${s.text}" là động từ nguyên mẫu không "to" chuẩn quy tắc.`;
          } else {
            s.rejectReason = `Loại vì "${activeMakeLet[1]} + O" ở thể chủ động không đi với "${s.text}".`;
          }
        });
      }

      // Used to + V_bare (khi phía trước KHÔNG có be/get/become)
      if (!clueVi && /\bused\s+to\s*$/i.test(leftPart) && !/\b(am|is|are|was|were|be|been|get|gets|got|getting|become|became)\s+used\s+to\s*$/i.test(leftPart)) {
        scores.forEach((s) => {
          if (isBareVerbOption(s.lower)) {
            s.score += 68;
            ruleTitle = 'Thói quen trong quá khứ (used to + V nguyên mẫu)';
            clueVi = 'Trước "used to" không có to be / get → Mang nghĩa "đã từng làm gì trong quá khứ", theo sau là V nguyên mẫu.';
            s.matchReason = `Dùng động từ nguyên mẫu "${s.text}" sau "used to".`;
          } else {
            s.rejectReason = `Loại vì đây là "used to + V" (đã từng), không phải "be/get used to + V-ing".`;
          }
        });
      }

      // Had better / Would rather (cùng chủ ngữ) + V_bare vs It's (high) time + S + V2/ed
      if (!clueVi && /\b(had\s+better|'d\s+better|would\s+rather|'d\s+rather)(?:\s+not)?\s*$/i.test(leftPart)) {
        scores.forEach((s) => {
          if (isBareVerbOption(s.lower)) {
            s.score += 68;
            ruleTitle = 'Cấu trúc had better / would rather + V nguyên mẫu';
            clueVi = 'Sau "had better / would rather (not)" (cùng chủ ngữ) luôn dùng Động từ nguyên mẫu không "to".';
            s.matchReason = `"${s.text}" là động từ nguyên mẫu không "to".`;
          } else {
            s.rejectReason = `Loại vì sau had better / would rather không dùng "${s.text}".`;
          }
        });
      } else if (!clueVi && /\bit(?:'s|\s+is)\s+(?:high\s+|about\s+)?time\s+(?:we|you|they|he|she|i|[a-z]+)\s*$/i.test(leftPart)) {
        scores.forEach((s) => {
          if (s.pos === 'ved' || s.pos === 'vpast') {
            s.score += 68;
            ruleTitle = 'Giả định với It\'s (high/about) time + S + V2/ed';
            clueVi = 'Sau cấu trúc "It\'s (high/about) time + Chủ ngữ", động từ luôn lùi về Quá khứ đơn (V2/ed).';
            s.matchReason = `"${s.text}" chia ở Quá khứ đơn đúng cấu trúc giả định.`;
          } else {
            s.rejectReason = 'Loại vì sau "It\'s high time + S" phải chia động từ ở Quá khứ đơn (V2/ed).';
          }
        });
      }

      // Subjunctive: suggest/recommend/insist/essential/important/vital + that + S + (not) + bare V
      if (!clueVi && /\b(suggest(?:ed|s)?|recommend(?:ed|s)?|insist(?:ed|s)?|demand(?:ed|s)?|request(?:ed|s)?|propos(?:e|ed|es)|essential|vital|important|imperative|necessary|urgent)\s+that\s+(?:he|she|it|they|we|you|the\s+\w+|every\s+\w+)(?:\s+not)?\s*$/i.test(leftPart)) {
        scores.forEach((s) => {
          if (isBareVerbOption(s.lower) || /^should\s+[a-z]+$/.test(s.lower)) {
            s.score += 70;
            ruleTitle = 'Thức Giả định Hiện tại (Present Subjunctive)';
            clueVi = 'Cấu trúc giả định "... that + S + (should) + V nguyên mẫu không chia" (kể cả ngôi thứ 3 số ít).';
            s.matchReason = `"${s.text}" giữ nguyên mẫu chuẩn thức giả định.`;
          } else {
            s.rejectReason = `Loại vì trong mệnh đề giả định sau "that" không chia thì hay thêm -s/-ed ("${s.text}").`;
          }
        });
      }
    }

    // 8. Gerund (V-ing) vs To-Infinitive (to + V)
    if (hasExplicitBlank && !isReadingQuestion && !clueVi && GERUND_TRIGGERS.test(leftPart)) {
      const vingMatches = scores.filter((s) => s.lower.endsWith('ing') && !s.lower.startsWith('to '));
      if (vingMatches.length >= 1) {
        ruleTitle = 'Danh động từ sau Động từ / Giới từ (Gerund V-ing)';
        clueVi = `Phía trước chỗ trống có cấu trúc cố định ("...${leftTokens.slice(-3).join(' ')}") bắt buộc theo sau là V-ing.`;
        scores.forEach((s) => {
          if (s.lower.endsWith('ing') && !s.lower.startsWith('to ')) {
            s.score += 66;
            s.matchReason = `Chia dạng V-ing ("${s.text}") đúng quy tắc sau cụm từ phía trước.`;
          } else {
            s.rejectReason = `Loại vì sau cụm "${leftTokens.slice(-2).join(' ')}" không dùng "${s.text}".`;
          }
        });
      }
    } else if (hasExplicitBlank && !isReadingQuestion && !clueVi && TO_INF_TRIGGERS.test(leftPart)) {
      const toInfMatches = scores.filter((s) => s.lower.startsWith('to ') && !s.lower.endsWith('ing'));
      if (toInfMatches.length >= 1) {
        ruleTitle = 'Động từ Nguyên mẫu có "to" (To-Infinitive)';
        clueVi = `Cấu trúc phía trước ("${leftTokens.slice(-2).join(' ')}") yêu cầu theo sau là "to + V nguyên mẫu".`;
        scores.forEach((s) => {
          if (s.lower.startsWith('to ') && !s.lower.endsWith('ing')) {
            s.score += 66;
            s.matchReason = `Dùng "to + V nguyên mẫu" ("${s.text}") chuẩn xác.`;
          } else {
            s.rejectReason = `Loại vì cấu trúc phía trước bắt buộc đi với "to + V nguyên mẫu".`;
          }
        });
      }
    } else if (hasExplicitBlank && !isReadingQuestion && !clueVi && prev1 === 'to' && !/forward\s+to|(?:am|is|are|was|were|be|get|gets|got|become)\s+used\s+to|committed\s+to|dedicated\s+to|devoted\s+to|object(?:s|ed)?\s+to|prior\s+to|addition\s+to|contribut(?:e|es|ed|ing)\s+to|accustomed\s+to|oppose(?:d)?\s+to/i.test(leftPart)) {
      const bareOpts = scores.filter((s) => isBareVerbOption(s.lower));
      if (bareOpts.length === 1 && scores.some((s) => s.pos === 'ving' || s.pos === 'ved' || s.pos === 'vs_or_npl' || s.pos === 'noun')) {
        ruleTitle = 'Động từ Nguyên mẫu sau "to" (To + V-inf)';
        clueVi = 'Ngay trước chỗ trống là "to" chỉ mục đích / nguyên mẫu → Cần Động từ nguyên mẫu không chia.';
        bareOpts[0].score += 64;
        bareOpts[0].matchReason = `"${bareOpts[0].text}" là động từ nguyên mẫu đứng sau "to".`;
        scores.forEach((s) => {
          if (s !== bareOpts[0]) s.rejectReason = `Loại vì sau "to" nguyên mẫu không dùng dạng "${s.text}".`;
        });
      }
    }

    // 9. Câu hỏi đuôi (Question Tags)
    if (hasExplicitBlank && !isReadingQuestion && !clueVi && /,\s*___\s*\??$/.test(normStem)) {
      const mainPart = leftPart.replace(/,\s*$/, '').trim();
      const hasNegWord = /\b(not|n't|never|hardly|scarcely|barely|seldom|rarely|little|few|nobody|no\s+one|nothing|neither)\b/i.test(mainPart) && !/\b(a\s+little|a\s+few)\b/i.test(mainPart);
      if (/^let's\b/i.test(mainPart)) {
        const shallOpt = scores.find((s) => /^shall\s+we\??$/i.test(s.lower));
        if (shallOpt) {
          ruleTitle = 'Câu hỏi đuôi đặc biệt với "Let\'s" (Question Tags)';
          clueVi = 'Câu bắt đầu bằng "Let\'s ..." luôn có câu hỏi đuôi là "shall we?".';
          shallOpt.score += 75;
          shallOpt.matchReason = 'Đúng quy tắc đặc biệt: Let\'s ..., shall we?';
        }
      } else if (/^i\s+am\b|^i'm\b/i.test(mainPart) && !hasNegWord) {
        const arentOpt = scores.find((s) => /^aren't\s+i\??$/i.test(s.lower));
        if (arentOpt) {
          ruleTitle = 'Câu hỏi đuôi đặc biệt với "I am" (Question Tags)';
          clueVi = 'Mệnh đề khẳng định "I am ..." có câu hỏi đuôi bất quy tắc là "aren\'t I?".';
          arentOpt.score += 75;
          arentOpt.matchReason = 'Đúng quy tắc: I am ..., aren\'t I?';
        }
      } else {
        scores.forEach((s) => {
          const optIsNeg = /n't\b|\bnot\b/i.test(s.lower);
          if (hasNegWord && !optIsNeg) s.score += 24;
          else if (!hasNegWord && optIsNeg) s.score += 24;
          else s.rejectReason = hasNegWord
            ? 'Loại vì mệnh đề chính mang nghĩa phủ định nên câu hỏi đuôi phải ở dạng khẳng định.'
            : 'Loại vì mệnh đề chính ở dạng khẳng định nên câu hỏi đuôi phải ở dạng phủ định.';
        });
      }
    }

    // 10A. Liên từ tương quan cố định (Correlative Conjunctions: Hardly...when, No sooner...than, Neither...nor, Not only...but also)
    if (hasExplicitBlank && !isReadingQuestion && !clueVi) {
      let expectedConjRe = null;
      let pairTitle = '';
      let pairClue = '';
      if (/\b(hardly|scarcely|barely)\s+had\b/i.test(leftPart)) {
        expectedConjRe = /^(when|before)$/i;
        pairTitle = 'Cấu trúc Đảo ngữ Tương quan (Hardly / Scarcely / Barely ... when)';
        pairClue = 'Mệnh đề trước có "Hardly / Scarcely / Barely + had + S + V3" → Mệnh đề sau bắt buộc nối bằng liên từ "when" (hoặc "before"), tuyệt đối không dùng "than".';
      } else if (/\bno\s+sooner\s+had\b/i.test(leftPart)) {
        expectedConjRe = /^than$/i;
        pairTitle = 'Cấu trúc Đảo ngữ Tương quan (No sooner ... than)';
        pairClue = 'Mệnh đề trước có "No sooner + had + S + V3" → Mệnh đề sau bắt buộc nối bằng "than".';
      } else if (/\bneither\b/i.test(leftPart) && !/\bnor\b/i.test(leftPart)) {
        expectedConjRe = /^nor$/i;
        pairTitle = 'Cặp Liên từ Tương quan (Neither ... nor)';
        pairClue = 'Phía trước có "neither" → Cặp liên từ tương quan chuẩn là "neither ... nor".';
      } else if (/\beither\b/i.test(leftPart) && !/\bor\b/i.test(leftPart)) {
        expectedConjRe = /^or$/i;
        pairTitle = 'Cặp Liên từ Tương quan (Either ... or)';
        pairClue = 'Phía trước có "either" → Cặp liên từ tương quan chuẩn là "either ... or".';
      } else if (/\bboth\b/i.test(leftPart) && !/\band\b/i.test(leftPart)) {
        expectedConjRe = /^and$/i;
        pairTitle = 'Cặp Liên từ Tương quan (Both ... and)';
        pairClue = 'Phía trước có "both" → Cặp liên từ tương quan chuẩn là "both ... and".';
      } else if (/\bnot\s+only\b/i.test(leftPart) && !/\bbut\b/i.test(leftPart)) {
        expectedConjRe = /^but(\s+also)?$/i;
        pairTitle = 'Cặp Liên từ Tương quan (Not only ... but also)';
        pairClue = 'Phía trước có "not only" → Cặp liên từ tương quan chuẩn là "not only ... but (also)".';
      }
      if (expectedConjRe) {
        const hit = scores.find((s) => expectedConjRe.test(s.lower));
        if (hit) {
          ruleTitle = pairTitle;
          clueVi = pairClue;
          hit.score += 78;
          hit.matchReason = `"${hit.text}" hoàn thiện đúng cặp cấu trúc tương quan cố định.`;
          scores.forEach((s) => {
            if (s !== hit) s.rejectReason = `Loại vì "${s.text}" sai cặp liên từ tương quan.`;
          });
        }
      }
    }

    // 10. Đảo ngữ (Inversion ở đầu câu)
    if (hasExplicitBlank && !isReadingQuestion && !clueVi && /^(hardly|scarcely|barely|no\s+sooner|never|rarely|seldom|little|not\s+only|under\s+no\s+circumstances|on\s+no\s+account|only\s+(?:after|when|then|by|if)[^,]*)$/i.test(leftPart)) {
      scores.forEach((s) => {
        const isInverted = /^(had|did|does|do|have|has|was|were|is|are|can|could|will|would|should)\s+(i|you|he|she|it|we|they|the\b|[a-z]+)\b/i.test(s.lower);
        if (isInverted) {
          let extra = 65;
          if (/^(hardly|scarcely|barely|no\s+sooner)$/i.test(leftPart) && /^had\s+/.test(s.lower)) extra += 12;
          s.score += extra;
          ruleTitle = 'Cấu trúc Đảo ngữ nhấn mạnh (Inversion)';
          clueVi = `Trạng từ phủ định / giới hạn ("${leftPart}") đứng đầu câu → Bắt buộc đảo trợ động từ lên trước chủ ngữ (Aux + S + V).`;
          s.matchReason = `"${s.text}" đảo trợ động từ lên trước chủ ngữ đúng chuẩn ngữ pháp.`;
        } else {
          s.rejectReason = 'Loại vì thiếu cấu trúc đảo trợ động từ lên trước chủ ngữ.';
        }
      });
    }

    // 10b. Đảo ngữ Câu điều kiện Loại 2 (Were + S + ... / Had + S + NP, S + would/could + V)
    if (hasExplicitBlank && !isReadingQuestion && !clueVi && !/\bif\b/i.test(stemLower) && /^\s*___\s+(i|you|he|she|it|we|they|the\s+\w+|my\s+\w+)\b[^,]*,\s*[^,]+\b(would|could|might)(?:n't|\s+not)?\s+(?!have\b)[a-z]+/i.test(normStem)) {
      const nextAfterSubj = rightTokens[1] || '';
      const looksHadObj = /^(enough|more|a|an|the|some|any|much|many|time|money|chance|opportunity|wings|support|access)\b/i.test(nextAfterSubj) && !/^to\b/i.test(nextAfterSubj);
      const hasWere = scores.some((x) => /^were$/i.test(x.lower));
      const hasHad = scores.some((x) => /^had$/i.test(x.lower));
      if (hasWere || hasHad) {
        ruleTitle = 'Đảo ngữ Câu điều kiện Loại 2 (Were / Had + S + ..., S + would + V)';
        clueVi = 'Câu điều kiện loại 2 lược bỏ "If" đảo "Were" (trước danh từ/tính từ/to-V) hoặc "Had" (khi mang nghĩa sở hữu) lên đầu câu.';
        scores.forEach((s) => {
          if (/^were$/i.test(s.lower) && (!hasHad || !looksHadObj)) {
            s.score += 76;
            s.matchReason = `Đảo ngữ câu điều kiện loại 2 chuẩn với "${s.text}".`;
          } else if (/^had$/i.test(s.lower) && (!hasWere || looksHadObj)) {
            s.score += 76;
            s.matchReason = `Đảo ngữ câu điều kiện loại 2 sở hữu chuẩn với "${s.text}".`;
          } else {
            s.rejectReason = 'Loại vì không đúng trợ từ đảo ngữ Câu điều kiện loại 2.';
          }
        });
      }
    }

    // 11. Câu điều kiện (Conditionals Type 1 / 2 / 3)
    if (hasExplicitBlank && !isReadingQuestion && !clueVi && /\bif\b/i.test(stemLower)) {
      const hasHadV3 = /\bif\s+[^,]+?\bhad(?:n't|\s+not)?\s+\w+/i.test(stemLower) || /\b(would|could|might)(?:n't|\s+not)?\s+have\s+\w+/i.test(stemLower);
      const hasWereOrPast = !hasHadV3 && (/\bif\s+[^,]+?\b(were|wasn't|weren't|had|didn't|did|went|knew|took|came|saw|lived|owned|[a-z]+ed)\b/i.test(stemLower) || /\b(would|could)(?:n't|\s+not)?\s+[a-z]+\b/i.test(stemLower));
      const blankInIfClause = /\bif\b[^,]*$/i.test(leftPart);

      if (hasHadV3) {
        ruleTitle = 'Câu điều kiện Loại 3 (Trái ngược quá khứ)';
        clueVi = 'Câu có dấu hiệu điều kiện loại 3: If + S + had V3/ed, S + would/could/might have + V3/ed.';
        scores.forEach((s) => {
          if (blankInIfClause && /^had(?:n't|\s+not)?\s+\w+/i.test(s.lower)) {
            s.score += 70;
            s.matchReason = `Mệnh đề If loại 3 chia Quá khứ hoàn thành ("${s.text}").`;
          } else if (!blankInIfClause && /^(would|could|might)(?:n't|\s+not)?\s+have\s+\w+/i.test(s.lower)) {
            s.score += 70;
            s.matchReason = `Mệnh đề chính loại 3 chia would/could have + V3/ed ("${s.text}").`;
          } else {
            s.rejectReason = 'Loại vì sai công thức thì của Câu điều kiện loại 3.';
          }
        });
      } else if (hasWereOrPast) {
        ruleTitle = 'Câu điều kiện Loại 2 (Giả định không có thật ở hiện tại)';
        clueVi = 'Câu có dấu hiệu điều kiện loại 2: If + S + V2/ed (thức giả định "were" cho mọi ngôi), S + would/could + V nguyên mẫu.';
        const hasWereOption = blankInIfClause && scores.some((x) => /^were$/i.test(x.lower));
        const hasNegativeWerenOption = blankInIfClause && scores.some((x) => /^weren't$|^were\s+not$/i.test(x.lower));
        const hasBothWereAndHad = hasWereOption && scores.some((x) => /^had$/i.test(x.lower));
        const nextLooksHadObject = /^(time|money|enough|more|chance|opportunity|car|house|wings|access|experience|support|permission|freedom|experience|patience|knowledge)\b/i.test(next1) ||
          (/^(a|an|the|my|your|his|her|our|their|some|any|no|much|many)\b/i.test(next1) && !/^(you|he|she|it|we|they|able|rich|happy|free|ready|tall|here|there)$/i.test(next1));
        scores.forEach((s) => {
          const isIndicativeWas = /^was$/i.test(s.lower) && hasWereOption;
          const isIndicativeWasnt = (/^wasn't$|^was\s+not$/i.test(s.lower)) && hasNegativeWerenOption;
          if (blankInIfClause && (isIndicativeWas || isIndicativeWasnt)) {
            s.rejectReason = 'Loại "was/wasn\'t" vì ngữ pháp chuẩn Câu điều kiện loại 2 dùng thức giả định "were/weren\'t" cho mọi ngôi (kể cả I, he, she, it).';
          } else if (blankInIfClause && (/^(were|wasn't|weren't|had|hadn't|didn't\s+\w+|knew|went|took|came|lived|owned|spoke)$/i.test(s.lower) || s.pos === 'ved' || s.pos === 'vpast')) {
            let bonus = 66;
            if (/^were$|^weren't$|^were\s+not$/i.test(s.lower) && !hasBothWereAndHad) {
              bonus += 18;
            }
            if (hasBothWereAndHad) {
              if (/^were$/i.test(s.lower) && !nextLooksHadObject) bonus += 24;
              else if (/^had$/i.test(s.lower) && nextLooksHadObject) bonus += 24;
            }
            s.score += bonus;
            s.matchReason = `Mệnh đề If loại 2 chia Quá khứ giả định ("${s.text}").`;
          } else if (!blankInIfClause && /^(would|could|might)(?:n't|\s+not)?\s+[a-z]+$/i.test(s.lower) && !/\bhave\b/i.test(s.lower)) {
            s.score += 66;
            s.matchReason = `Mệnh đề chính loại 2 chia would/could + V nguyên mẫu ("${s.text}").`;
          } else {
            s.rejectReason = 'Loại vì không khớp công thức Câu điều kiện loại 2.';
          }
        });
      } else {
        ruleTitle = 'Câu điều kiện Loại 1 (Có thể xảy ra ở hiện tại / tương lai)';
        clueVi = 'Câu điều kiện loại 1: Mệnh đề If chia Hiện tại đơn, mệnh đề chính chia Tương lai đơn (will/can + V).';
        scores.forEach((s) => {
          if (blankInIfClause && !/\b(will|would|had)\b/.test(s.lower) && (s.pos === 'base' || s.pos === 'vs_or_npl' || /^(don't|doesn't|am|is|are)\b/.test(s.lower))) {
            s.score += 56;
            s.matchReason = `Mệnh đề If loại 1 chia Hiện tại đơn ("${s.text}").`;
          } else if (!blankInIfClause && /^(will|won't|can|can't)\s+[a-z]+/i.test(s.lower)) {
            s.score += 62;
            s.matchReason = `Mệnh đề chính loại 1 chia will/can + V ("${s.text}").`;
          } else if (blankInIfClause && /\bwill\b/.test(s.lower)) {
            s.rejectReason = 'Loại vì trong mệnh đề điều kiện "If" không dùng "will".';
          }
        });
      }
    }

    // 12. So sánh kép / So sánh hơn / So sánh nhất / So sánh bằng (Comparisons)
    if (hasExplicitBlank && !isReadingQuestion && !clueVi) {
      const comparativeCoreRe = /^(?:more(?:\s+[a-z]+)?|less(?:\s+[a-z]+)?|fewer(?:\s+[a-z]+)?|better|worse|farther|further|older|elder|[a-z]{3,}er)(?:\s+[a-z]+)?$/i;
      const theComparativeOptRe = /^the\s+(?:more(?:\s+[a-z]+)?|less(?:\s+[a-z]+)?|fewer(?:\s+[a-z]+)?|better|worse|farther|further|older|elder|[a-z]{3,}er)(?:\s+[a-z]+)?$/i;
      const superlativeCheckRe = /\b(most|least|best|worst|farthest|furthest)\b|[a-z]{3,}est\b/i;
      const hasFirstTheCompClause = /^\s*the\s+(?:more|less|fewer|better|worse|farther|further|harder|faster|sooner|longer|higher|lower|older|bigger|smaller|earlier|later|[a-z]{3,}er)\b[^,]*,/i.test(normStem);
      const hasSecondTheCompClause = /,\s*the\s+(?:more|less|fewer|better|worse|farther|further|harder|faster|sooner|longer|higher|lower|older|bigger|smaller|earlier|later|[a-z]{3,}er)\b/i.test(normStem);
      const blankAtClauseHead = /(?:^|,)\s*___\b/.test(normStem);
      const blankAfterTheAtClauseHead = /(?:^|,)\s*the\s+___\b/i.test(normStem);

      if ((hasFirstTheCompClause || hasSecondTheCompClause) && (blankAtClauseHead || blankAfterTheAtClauseHead)) {
        if (blankAtClauseHead && scores.some((s) => theComparativeOptRe.test(s.lower) && !superlativeCheckRe.test(s.lower))) {
          ruleTitle = 'Cấu trúc So sánh kép (Double Comparative: The + so sánh hơn..., the + so sánh hơn...)';
          clueVi = 'Hai mệnh đề song hành tăng tiến theo công thức: "The + comparative + S + V, the + comparative + S + V" (càng... càng...).';
          scores.forEach((s) => {
            if (theComparativeOptRe.test(s.lower) && !superlativeCheckRe.test(s.lower)) {
              s.score += 76;
              s.matchReason = `"${s.text}" đúng chuẩn "the + so sánh hơn" ở đầu mệnh đề so sánh kép.`;
            } else if (superlativeCheckRe.test(s.lower)) {
              s.rejectReason = 'Loại vì cấu trúc so sánh kép "The..., the..." không dùng so sánh nhất (-est / most).';
            } else {
              s.rejectReason = 'Loại vì thiếu mạo từ "the" hoặc chưa chia dạng so sánh hơn ở đầu mệnh đề.';
            }
          });
        } else if (blankAfterTheAtClauseHead && scores.some((s) => !/^the\b/i.test(s.lower) && comparativeCoreRe.test(s.lower) && !superlativeCheckRe.test(s.lower))) {
          ruleTitle = 'Cấu trúc So sánh kép (Double Comparative: The + so sánh hơn..., the + so sánh hơn...)';
          clueVi = 'Sau mạo từ "The" ở đầu mệnh đề trong cấu trúc "The..., the..." bắt buộc dùng tính từ/trạng từ dạng So sánh hơn (adj-er / more + adj/adv).';
          scores.forEach((s) => {
            if (!/^the\b/i.test(s.lower) && comparativeCoreRe.test(s.lower) && !superlativeCheckRe.test(s.lower)) {
              s.score += 76;
              s.matchReason = `"${s.text}" ghép sau "the" tạo thành mệnh đề so sánh kép chuẩn ngữ pháp.`;
            } else {
              s.rejectReason = 'Loại vì sau "the" của so sánh kép cần dạng so sánh hơn (không lặp "the" và không dùng so sánh nhất).';
            }
          });
        }
      }

      if (!clueVi && (next1 === 'than' || /\bthan\b/.test(rightTokens.slice(0, 3).join(' ')))) {
        scores.forEach((s) => {
          if (/^(more\s+\w+|less\s+\w+|better|worse|farther|further|[a-z]+er)$/.test(s.lower) && !/^most\b|est$/.test(s.lower)) {
            s.score += 68;
            ruleTitle = 'Cấp So sánh hơn (Comparative với "than")';
            clueVi = 'Phía sau chỗ trống có từ "than" → Bắt buộc dùng dạng So sánh hơn (adj-er / more + adj).';
            s.matchReason = `"${s.text}" là dạng so sánh hơn chuẩn đi trước "than".`;
          } else {
            s.rejectReason = `Loại vì có "than" nên không dùng dạng "${s.text}".`;
          }
        });
      } else if (prev1 === 'the' && scores.some((s) => /^most\s+\w+|best|worst|least|farthest|furthest|[a-z]+est$/.test(s.lower)) && scores.some((s) => /^more\s+\w+|better|worse|[a-z]+er$/.test(s.lower)) && !/^the\s+[^,]+,/i.test(normStem)) {
        scores.forEach((s) => {
          if (/^(most\s+\w+|least\s+\w+|best|worst|farthest|furthest|[a-z]+est)$/.test(s.lower)) {
            s.score += 66;
            ruleTitle = 'Cấp So sánh nhất (Superlative sau "the")';
            clueVi = 'Trước chỗ trống có mạo từ xác định "the" trong phạm vi so sánh nhất → Dùng adj-est / most + adj.';
            s.matchReason = `"${s.text}" là dạng so sánh nhất chuẩn đi sau "the".`;
          } else {
            s.rejectReason = 'Loại vì sau "the" trong cấu trúc so sánh nhất cần dạng -est / most.';
          }
        });
      } else if (prev1 === 'as' && next1 === 'as') {
        scores.forEach((s) => {
          if (!/\b(more|most|less|least)\b|(?:er|est)$/.test(s.lower) || /^(clever|proper|eager|honest|modest)$/.test(s.lower)) {
            s.score += 64;
            ruleTitle = 'So sánh ngang bằng (as + adj/adv + as)';
            clueVi = 'Giữa cấu trúc "as ... as" luôn dùng Tính từ hoặc Trạng từ nguyên cấp (không chia so sánh hơn/nhất).';
            s.matchReason = `"${s.text}" giữ nguyên cấp trong cấu trúc "as ... as".`;
          } else {
            s.rejectReason = 'Loại vì giữa "as ... as" không dùng dạng so sánh hơn hoặc so sánh nhất.';
          }
        });
      }
    }

    // 13. Từ chỉ định lượng (many/a few vs much/a little) & Mạo từ (a/an/the)
    if (hasExplicitBlank && !isReadingQuestion && !clueVi) {
      const quantSet = new Set(['many', 'much', 'a few', 'few', 'a little', 'little', 'a number of', 'an amount of', 'a great deal of']);
      if (scores.filter((s) => quantSet.has(s.lower)).length >= 3 && next1) {
        const isUncountable = /^(money|time|information|water|milk|sugar|salt|rice|coffee|tea|traffic|advice|equipment|furniture|luggage|baggage|homework|housework|work|progress|research|knowledge|news|weather|rain|snow|energy|patience|experience|pollution|electricity|noise|space|help|fun)$/i.test(next1);
        const isPluralCountable = !isUncountable && (/^(people|children|men|women|students|books|cars|friends|days|years|hours|minutes|questions|problems|mistakes|ideas|places|countries|companies|employees|things|opportunities)$/i.test(next1) || (next1.endsWith('s') && !INVARIANT_BASE_WORDS.has(next1)));
        if (isUncountable || isPluralCountable) {
          ruleTitle = 'Từ định lượng với Danh từ Đếm được vs Không đếm được (Quantifiers)';
          clueVi = isUncountable
            ? `Danh từ phía sau ("${next1}") là danh từ KHÔNG ĐẾM ĐƯỢC → Dùng much / (a) little / a great deal of.`
            : `Danh từ phía sau ("${next1}") là danh từ ĐẾM ĐƯỢC SỐ NHIỀU → Dùng many / (a) few / a number of.`;
          scores.forEach((s) => {
            const forUncount = /^(much|a little|little|an amount of|a great deal of)$/.test(s.lower);
            const forCount = /^(many|a few|few|a number of)$/.test(s.lower);
            if (isUncountable && forUncount) {
              s.score += 64;
              s.matchReason = `"${s.text}" đi chuẩn xác với danh từ không đếm được "${next1}".`;
            } else if (isPluralCountable && forCount) {
              s.score += 64;
              s.matchReason = `"${s.text}" đi chuẩn xác với danh từ số nhiều đếm được "${next1}".`;
            } else {
              s.rejectReason = `Loại vì "${s.text}" không đi với loại danh từ "${next1}".`;
            }
          });
        }
      }

      const artSet = new Set(['a', 'an', 'the', 'no article', 'x', 'ø']);
      if (!clueVi && scores.filter((s) => artSet.has(s.lower)).length >= 3 && next1) {
        if (/^(sun|moon|earth|world|sky|internet|environment|same|only|first|second|third|last|best|most|worst|biggest|highest|united\s+states|united\s+kingdom|philippines|netherlands)\b/i.test(rightPart)) {
          const theOpt = scores.find((s) => s.lower === 'the');
          if (theOpt) {
            ruleTitle = 'Mạo từ xác định "the" (Articles)';
            clueVi = `Trước danh từ duy nhất / số thứ tự / so sánh nhất ("${next1}") bắt buộc dùng mạo từ "the".`;
            theOpt.score += 68;
            theOpt.matchReason = `Dùng "the" trước "${next1}".`;
          }
        } else if (/^(hour|honest|honor|honour|heir|mba|sos|mp3|x-ray)/i.test(next1) || (/^[aeiou]/i.test(next1) && !/^(university|uniform|european|unique|useful|useless|union|unit|universal|one)\b/i.test(next1) && !next1.endsWith('s'))) {
          const anOpt = scores.find((s) => s.lower === 'an');
          if (anOpt && /^(am|is|was|have|has|bought|saw|ate|need|wants?|as|such)$/.test(prev1)) {
            ruleTitle = 'Mạo từ bất định "an" trước âm nguyên âm (Articles)';
            clueVi = `Từ "${next1}" bắt đầu bằng ÂM NGUYÊN ÂM (vowel sound) → Dùng mạo từ "an".`;
            anOpt.score += 64;
            anOpt.matchReason = `Dùng "an ${next1}" do bắt đầu bằng âm nguyên âm.`;
          }
        } else if (/^(university|uniform|european|unique|useful|union|unit|one-way)\b/i.test(next1)) {
          const aOpt = scores.find((s) => s.lower === 'a');
          if (aOpt) {
            ruleTitle = 'Mạo từ "a" trước âm phụ âm /juː/ hoặc /w/ (Articles)';
            clueVi = `Tuy "${next1}" viết bằng nguyên âm nhưng phát âm mở đầu là phụ âm (/juː/ hoặc /w/) → Dùng "a", không dùng "an".`;
            aOpt.score += 68;
            aOpt.matchReason = `Dùng "a ${next1}" chuẩn phiên âm IPA.`;
          }
        }
      }
    }

    // 14. Hòa hợp Chủ ngữ – Động từ (Subject-Verb Agreement) & Thì / Bị động (Tenses & Passive Voice)
    if (hasExplicitBlank && !isReadingQuestion && !clueVi) {
      // The number of + N_pl -> Singular verb vs A number of + N_pl -> Plural verb
      const singSubjClue = /\b(the\s+number\s+of\s+[\w\s]+|each\s+of\s+[\w\s]+|every\s+\w+|everyone|everybody|someone|somebody|anyone|anybody|nobody|no\s+one|nothing|everything|something|neither\s+of\s+[\w\s]+|one\s+of\s+the\s+[\w\s]+|physics|economics|mathematics|news|politics|measles)\s*$/i.test(leftPart)
        || /\b(?:along\s+with|together\s+with|as\s+well\s+as|accompanied\s+by)\s+[\w\s]+$/i.test(leftPart) && /^(he|she|it|the\s+(?:manager|teacher|director|president|captain|doctor|boy|girl|woman|man)|my\s+(?:father|mother|brother|sister|boss))\b/i.test(leftPart);
      const plurSubjClue = /\b(a\s+number\s+of\s+[\w\s]+|both\s+[\w\s]+\s+and\s+[\w\s]+|the\s+(?:police|poor|rich|elderly|disabled|unemployed|injured)|many\s+\w+|several\s+\w+)\s*$/i.test(leftPart);

      const isPassiveClue = next1 === 'by' || /\bby\s+(the|a|an|our|local|international|experts|engineers|managers|police|firefighters|scientists|government|company|workers)/i.test(rightPart);
      const isByFutureTime = /\bby\s+(?:the\s+end\s+of\s+(?:next|this)\s+\w+|next\s+\w+|20[3-9]\d)\b/i.test(stemLower) || /\bby\s+the\s+time\s+[^,]+?\b(arrives?|comes?|gets?|graduates?|retires?)\b/i.test(stemLower);
      const isByPastTime = /\bby\s+the\s+time\s+[^,]+?\b(arrived|came|got|started|left|went|began)\b/i.test(stemLower);
      const isPastContClue = /\b(at\s+\d{1,2}\s*(?:a\.?m\.?|p\.?m\.?|o'clock)\s+(?:yesterday|last\s+night)|at\s+this\s+time\s+(?:yesterday|last\s+\w+))\b/i.test(stemLower) || (/\bwhile\s+(?:i|he|she|we|they)\s*$/i.test(leftPart));
      const isPresentPerfectClue = /\b(since\s+\w+|for\s+(?:the\s+past|the\s+last|over|more\s+than|\d+)\s+(?:years?|months?|weeks?|days?|decades?)|recently|lately|so\s+far|up\s+to\s+now|until\s+now|several\s+times)\b/i.test(stemLower);
      const isPastSimpleClue = !/\bsince\b/i.test(stemLower) && /\b(yesterday|(?:\d+|two|three|five|ten|many|a\s+few)\s+(?:days?|weeks?|months?|years?|minutes?|hours?)\s+ago|last\s+(?:week|month|year|night|summer|weekend|monday|friday)|in\s+(?:18\d\d|19\d\d|20[01]\d|202[0-5]))\b/i.test(stemLower);

      if (isPassiveClue) {
        scores.forEach((s) => {
          const words = s.lower.split(/\s+/);
          const hasBeAux = /\b(am|is|are|was|were|be|been|being)\b/.test(s.lower) || /^(am|is|are|was|were|be|been|being)$/.test(prev1);
          const lastW = words[words.length - 1];
          if (hasBeAux && isPastParticipleWord(lastW)) {
            let bonus = 60;
            if (isPastSimpleClue && /\b(was|were)\b/.test(s.lower)) bonus += 12;
            else if (isPresentPerfectClue && /\b(has|have)\s+been\b/.test(s.lower)) bonus += 12;
            if (singSubjClue && /\b(is|was|has\s+been)\b/.test(s.lower)) bonus += 20;
            if (plurSubjClue && /\b(are|were|have\s+been)\b/.test(s.lower)) bonus += 20;
            s.score += bonus;
            ruleTitle = 'Thể Bị động (Passive Voice: be + V3/ed)';
            clueVi = 'Có dấu hiệu tác nhân bị động ("by ...") → Động từ chia ở Thể bị động (be + V3/ed) phù hợp thì và chủ ngữ.';
            s.matchReason = `"${s.text}" đúng cấu trúc bị động (be + V3/ed).`;
          } else {
            s.rejectReason = 'Loại vì ở thể chủ động, không đúng cấu trúc bị động (be + V3/ed).';
          }
        });
      } else if (isByFutureTime) {
        scores.forEach((s) => {
          if (/^will\s+have\s+\w+/i.test(s.lower)) {
            s.score += 70;
            ruleTitle = 'Thì Tương lai Hoàn thành (Future Perfect: will have + V3/ed)';
            clueVi = 'Có mốc "by + thời gian tương lai / by the time + Hiện tại đơn" → Chia Tương lai hoàn thành (will have + V3/ed).';
            s.matchReason = `"${s.text}" chia đúng Tương lai hoàn thành.`;
          } else {
            s.rejectReason = 'Loại vì trước mốc tương lai ("by ...") cần dùng Tương lai hoàn thành.';
          }
        });
      } else if (isByPastTime) {
        scores.forEach((s) => {
          if (/^had\s+\w+/i.test(s.lower) && !/^had\s+to\b/.test(s.lower)) {
            s.score += 70;
            ruleTitle = 'Thì Quá khứ Hoàn thành (Past Perfect: had + V3/ed)';
            clueVi = 'Hành động hoàn tất trước một mốc quá khứ ("by the time + S + V2/ed") → Chia Quá khứ hoàn thành (had + V3/ed).';
            s.matchReason = `"${s.text}" chia đúng Quá khứ hoàn thành.`;
          } else {
            s.rejectReason = 'Loại vì sự việc xảy ra trước mốc quá khứ phải chia had + V3/ed.';
          }
        });
      } else if (isPastContClue) {
        scores.forEach((s) => {
          if (/^(was|were)\s+\w+ing$/i.test(s.lower)) {
            s.score += 68;
            ruleTitle = 'Thì Quá khứ Tiếp diễn (Past Continuous: was/were + V-ing)';
            clueVi = 'Hành động đang diễn ra tại thời điểm xác định trong quá khứ (hoặc sau "while") → Chia was/were + V-ing.';
            s.matchReason = `"${s.text}" chia đúng Quá khứ tiếp diễn.`;
          } else {
            s.rejectReason = 'Loại vì không đúng thì Quá khứ tiếp diễn tại thời điểm xác định.';
          }
        });
      } else if (isPresentPerfectClue) {
        scores.forEach((s) => {
          if (/^(have|has)\s+(?:not\s+|never\s+|already\s+)?(?:been\s+)?\w+/i.test(s.lower)) {
            let bonus = 62;
            if (singSubjClue && /^has\b/.test(s.lower)) bonus += 12;
            if (plurSubjClue && /^have\b/.test(s.lower)) bonus += 12;
            if (/^(he|she|it)$/.test(prev1) && /^has\b/.test(s.lower)) bonus += 12;
            if (/^(i|you|we|they)$/.test(prev1) && /^have\b/.test(s.lower)) bonus += 12;
            s.score += bonus;
            ruleTitle = 'Thì Hiện tại Hoàn thành (Present Perfect: have/has + V3/ed)';
            clueVi = 'Có trạng ngữ chỉ thời gian kéo dài đến hiện tại (since / for / recently / so far) → Chia Hiện tại hoàn thành.';
            s.matchReason = `"${s.text}" chia đúng Hiện tại hoàn thành phù hợp chủ ngữ.`;
          } else {
            s.rejectReason = 'Loại vì không khớp dấu hiệu thì Hiện tại hoàn thành.';
          }
        });
      } else if (isPastSimpleClue) {
        scores.forEach((s) => {
          if ((s.pos === 'ved' || s.pos === 'vpast' || /^didn't\s+\w+$/i.test(s.lower)) && !/^(have|has|will|am|is|are)\b/.test(s.lower)) {
            let bonus = 64;
            if (singSubjClue && s.lower === 'were') bonus -= 30;
            if (plurSubjClue && s.lower === 'was') bonus -= 30;
            s.score += bonus;
            ruleTitle = 'Thì Quá khứ Đơn (Past Simple)';
            clueVi = 'Câu có mốc thời gian xác định đã qua trong quá khứ (yesterday / ago / last... / in + năm quá khứ) → Chia Quá khứ đơn.';
            s.matchReason = `"${s.text}" chia đúng Quá khứ đơn (V2/ed).`;
          } else {
            s.rejectReason = 'Loại vì hành động đã chấm dứt ở mốc quá khứ xác định.';
          }
        });
      } else if (singSubjClue || plurSubjClue) {
        const hasAgreementContrast = scores.some((s) => /^(is|was|has|does|[a-z]+s)$/.test(s.lower)) && scores.some((s) => /^(are|were|have|do|[a-z]+)$/.test(s.lower));
        if (hasAgreementContrast) {
          ruleTitle = 'Sự hòa hợp giữa Chủ ngữ và Động từ (Subject–Verb Agreement)';
          clueVi = singSubjClue
            ? 'Chủ ngữ chính mang tính SỐ ÍT (The number of / Each / Everyone / Danh từ không đếm được / S1 along with S2) → Động từ chia số ít.'
            : 'Chủ ngữ chính mang tính SỐ NHIỀU (A number of / Both ... and / The police / Many ...) → Động từ chia số nhiều.';
          scores.forEach((s) => {
            const isSingVerb = /^(is|was|has|does)\b/.test(s.lower) || s.pos === 'vs_or_npl';
            const isPlurVerb = /^(are|were|have|do)\b/.test(s.lower) || s.pos === 'base';
            if (singSubjClue && isSingVerb) {
              s.score += 66;
              s.matchReason = `"${s.text}" chia ngôi số ít hòa hợp chuẩn xác với chủ ngữ.`;
            } else if (plurSubjClue && isPlurVerb) {
              s.score += 66;
              s.matchReason = `"${s.text}" chia số nhiều hòa hợp chuẩn xác với chủ ngữ.`;
            } else {
              s.rejectReason = `Loại vì "${s.text}" không hòa hợp về ngôi/số với chủ ngữ chính.`;
            }
          });
        }
      }
    }

    // 15. Từ loại / Họ từ (Word Form / Word Family: Noun / Adj / Adv / Verb)
    const stemRoots = scores.map((s) => s.lower.replace(/(ively|ation|ition|ment|ness|ity|ance|ence|ably|ibly|ally|ful|less|ous|ive|able|ible|al|ic|ly|ed|ing|es|s)$/, '').slice(0, 4)).filter((r) => r.length >= 3);
    const isWordFamilyQuiz = hasExplicitBlank && !isReadingQuestion && stemRoots.length >= 3 && new Set(stemRoots).size <= 2;

    if (hasExplicitBlank && !isReadingQuestion && (isWordFamilyQuiz || !clueVi)) {
      const detBefore = /^(a|an|the|this|that|these|those|my|your|his|her|its|our|their|every|each|no|some|any|many|much|several|[a-z]+'s)$/.test(prev1);
      const prepOrEndAfter = /^(of|in|on|at|for|to|with|from|by|about|between|among|into|through|during|under|over|that|which|who|whom|whose|and|or|but|as|is|are|was|were|has|have|had|will|can|may)$/.test(next1) || !next1;
      const linkingVerbBefore = /^(be|am|is|are|was|were|been|seem|seems|seemed|become|became|remain|remained|stay|feel|felt|look|looks|looked|appear|appeared|sound|sounds|prove|proved)$/.test(prev1)
        || (/^(very|quite|more|most|extremely|highly|really|too|so|rather|completely|totally)$/.test(prev1) && /^(be|am|is|are|was|were|been|seem|seems|become|became|feel|felt|look|remain)$/.test(prev2));
      const modalAuxBefore = /^(can|could|will|would|shall|should|may|might|must|do|does|did|didn't|don't|doesn't|won't|can't|couldn't|shouldn't)$/.test(prev1);
      const advBetweenAuxAndParticiple = /^(am|is|are|was|were|be|been|has|have|had|will|can|could|should|must)$/.test(prev1) && (isPastParticipleWord(next1) || /(ed|en|ing)$/.test(next1));
      const sentenceInitialComma = !prev1 && /^,\s*\w+/.test(stem.replace(BLANK_REGEX, ''));
      const adjBeforeNounAfter = isWordFamilyQuiz && scores.some((s) => s.pos === 'adj') && detBefore && next1 && !prepOrEndAfter;
      const advBetweenDetAndAdj = isWordFamilyQuiz && detBefore && scores.some((s) => s.pos === 'adv') && guessWordPos(next1) === 'adj' && rightTokens[1];

      if (sentenceInitialComma && scores.some((s) => s.pos === 'adv')) {
        ruleTitle = 'Từ loại: Trạng từ đứng đầu câu ngăn cách bởi dấu phẩy (Sentence Adverb)';
        clueVi = 'Vị trí đứng đầu câu, ngay trước dấu phẩy bổ nghĩa cho toàn mệnh đề phía sau → Cần Trạng từ (đuôi -ly).';
        scores.forEach((s) => {
          if (s.pos === 'adv') {
            s.score += 68;
            s.matchReason = `"${s.text}" là trạng từ đứng đầu câu chuẩn xác.`;
          } else {
            s.rejectReason = `Loại vì vị trí đầu câu trước dấu phẩy cần Trạng từ (-ly).`;
          }
        });
      } else if (advBetweenDetAndAdj) {
        ruleTitle = 'Từ loại: Trạng từ bổ nghĩa cho Tính từ (Det + Adv + Adj + Noun)';
        clueVi = `Chỗ trống đứng trước tính từ "${next1}" và danh từ "${rightTokens[1]}" → Cần Trạng từ (-ly) bổ nghĩa cho tính từ "${next1}".`;
        scores.forEach((s) => {
          if (s.pos === 'adv') {
            s.score += 68;
            s.matchReason = `"${s.text}" (Trạng từ) bổ nghĩa cho tính từ "${next1}".`;
          } else {
            s.rejectReason = `Loại vì trước tính từ "${next1}" cần Trạng từ (-ly).`;
          }
        });
      } else if (advBetweenAuxAndParticiple && scores.some((s) => s.pos === 'adv')) {
        ruleTitle = 'Từ loại: Trạng từ đứng giữa Trợ động từ và Phân từ (Aux + Adv + V3/V-ing)';
        clueVi = `Chỗ trống nằm giữa trợ động từ "${prev1}" và động từ "${next1}" → Điền Trạng từ (đuôi -ly) bổ nghĩa cho "${next1}".`;
        scores.forEach((s) => {
          if (s.pos === 'adv') {
            s.score += 68;
            s.matchReason = `"${s.text}" (Trạng từ) bổ nghĩa cho "${next1}".`;
          } else {
            s.rejectReason = `Loại vì "${s.text}" không phải Trạng từ (-ly) bổ nghĩa cho "${next1}".`;
          }
        });
      } else if (adjBeforeNounAfter) {
        ruleTitle = 'Từ loại: Tính từ đứng trước Danh từ (Det + Adj + Noun)';
        clueVi = `Trước chỗ trống là từ hạn định "${prev1}" và sau chỗ trống là danh từ "${next1}" → Điền Tính từ (Adjective) bổ nghĩa cho "${next1}".`;
        scores.forEach((s) => {
          if (s.pos === 'adj') {
            s.score += 68;
            s.matchReason = `"${s.text}" là Tính từ bổ nghĩa trực tiếp cho danh từ "${next1}".`;
          } else if (s.pos === 'adv') {
            s.rejectReason = `Loại vì Trạng từ (-ly) không bổ nghĩa trực tiếp cho danh từ "${next1}".`;
          } else {
            s.rejectReason = `Loại vì vị trí giữa "${prev1}" và "${next1}" cần Tính từ.`;
          }
        });
      } else if (isWordFamilyQuiz && detBefore && prepOrEndAfter && scores.some((s) => s.pos === 'noun')) {
        ruleTitle = 'Từ loại: Danh từ làm Hạt nhân Cụm danh từ (Det + Noun + Prep)';
        clueVi = `Trước chỗ trống là từ hạn định "${prev1}" và sau chỗ trống là ${next1 ? `"${next1}"` : 'cuối câu'} → Cần Danh từ (Noun).`;
        scores.forEach((s) => {
          if (s.pos === 'noun') {
            s.score += 68;
            s.matchReason = `"${s.text}" là Danh từ đóng vai trò hạt nhân cụm danh từ.`;
          } else {
            s.rejectReason = `Loại vì sau "${prev1}" và trước "${next1 || 'cuối cụm'}" phải là Danh từ.`;
          }
        });
      } else if (isWordFamilyQuiz && linkingVerbBefore && prepOrEndAfter && scores.some((s) => s.pos === 'adj')) {
        ruleTitle = 'Từ loại: Tính từ sau Động từ Nối (Linking Verb + Adjective)';
        clueVi = `Phía trước là động từ nối ("${prev1}") → Cần Tính từ (Adjective) làm bổ ngữ chủ ngữ.`;
        scores.forEach((s) => {
          if (s.pos === 'adj') {
            s.score += 66;
            s.matchReason = `"${s.text}" là Tính từ đứng sau động từ nối.`;
          } else {
            s.rejectReason = `Loại vì sau động từ nối cần Tính từ, không dùng "${s.text}".`;
          }
        });
      } else if (modalAuxBefore) {
        if (next1 && isBareVerbOption(next1) && scores.some((s) => s.pos === 'adv')) {
          ruleTitle = 'Từ loại: Trạng từ giữa Động từ khuyết thiếu và Động từ chính';
          clueVi = `Giữa "${prev1}" và động từ nguyên mẫu "${next1}" → Cần điền Trạng từ (-ly).`;
          scores.forEach((s) => {
            if (s.pos === 'adv') {
              s.score += 66;
              s.matchReason = `"${s.text}" là Trạng từ bổ nghĩa cho động từ "${next1}".`;
            } else {
              s.rejectReason = `Loại vì đã có động từ nguyên mẫu "${next1}" phía sau.`;
            }
          });
        } else {
          const bareMatches = scores.filter((s) => isBareVerbOption(s.lower));
          if (bareMatches.length === 1) {
            ruleTitle = 'Ngữ pháp: Động từ nguyên mẫu sau Động từ khuyết thiếu / Trợ động từ';
            clueVi = `Sau động từ khuyết thiếu / trợ động từ "${prev1}" bắt buộc dùng Động từ nguyên mẫu không chia (bare V).`;
            bareMatches[0].score += 68;
            bareMatches[0].matchReason = `"${bareMatches[0].text}" ở dạng nguyên mẫu chuẩn sau "${prev1}".`;
            scores.forEach((s) => {
              if (s !== bareMatches[0]) s.rejectReason = `Loại vì sau "${prev1}" không dùng dạng "${s.text}".`;
            });
          }
        }
      }
    }

    // Sắp xếp kết quả và KIỂM TRA ĐỘ CHẮC CHẮN — TUYỆT ĐỐI KHÔNG CHỌN BỪA A KHI ĐỒNG ĐIỂM!
    const ranked = [...scores].sort((a, b) => b.score - a.score);
    const winner = ranked[0];
    const runnerUp = ranked[1] || { score: 0 };
    const margin = winner.score - runnerUp.score;

    if (winner.score < 35 || margin < 12) {
      return {
        number: qNumber,
        questionLabel: `Câu ${qNumber}`,
        questionSnippet: normStem.slice(0, 95),
        stem: normStem,
        options,
        needsAI: true,
        bestOptionKey: '',
        bestAnswerText: 'Cần kết nối AI để phân tích ngữ nghĩa & ngữ cảnh câu này',
        grammarRuleTitle: 'Câu hỏi Từ vựng / Ngữ cảnh Chuyên sâu (Yêu cầu AI API)',
        clueAnalysisVi: 'Câu hỏi này đòi hỏi phân biệt sắc thái nghĩa từ vựng, thành ngữ hoặc suy luận ngữ cảnh sâu (4 phương án cùng dạng ngữ pháp). Để tránh chọn sai đáp án, bộ giải ngoại tuyến không đoán mò.',
        explanationVi: 'Vui lòng cấu hình Gemini / OpenAI / Groq API Key trong mục «Cài đặt AI» (hoặc kiểm tra kết nối mạng) để AI phân tích chính xác 100% ngữ cảnh và loại trừ đáp án nhiễu cho câu hỏi này.',
        distractorReasons: options.map((o) => ({
          key: o.key,
          text: o.text,
          reasonVi: 'Cần AI phân tích ngữ nghĩa đặt trong toàn câu để kết luận chính xác.'
        })),
        confidence: 0
      };
    }

    const explainVi = winner.matchReason || `${clueVi} Do đó đáp án chính xác là ${winner.key} ("${winner.text}").`;
    const distractorReasons = options
      .filter((o) => o.key !== winner.key)
      .map((o) => {
        const sc = scores.find((s) => s.key === o.key);
        return {
          key: o.key,
          text: o.text,
          reasonVi: sc?.rejectReason || `Không thỏa mãn quy tắc «${ruleTitle}» trong ngữ cảnh câu hỏi này.`
        };
      });

    return {
      number: qNumber,
      questionLabel: `Câu ${qNumber}`,
      questionSnippet: normStem.slice(0, 95),
      stem: normStem,
      options,
      needsAI: false,
      bestOptionKey: winner.key,
      bestAnswerText: winner.text,
      grammarRuleTitle: ruleTitle || 'Quy tắc Ngữ pháp & Cấu trúc Tiếng Anh',
      clueAnalysisVi: clueVi,
      explanationVi: explainVi,
      distractorReasons,
      confidence: Math.min(96, Math.max(78, 65 + Math.round(margin * 0.4)))
    };
  }

  function solveMultiQuizLocally(rawText) {
    const parsed = parseMultiQuizPayload(rawText);
    if (!parsed.questions.length || (!parsed.questions[0]?.stem && !parsed.questions[0]?.options?.length)) {
      return {
        ok: false,
        isQuiz: false,
        error: 'Hãy bôi đen hoặc dán câu hỏi trắc nghiệm, bài đọc Reading hoặc bài tập cần giải.'
      };
    }
    const solvedList = parsed.questions.map((q) => solveSingleParsedQuestionLocally(q, parsed.sharedPassage));
    const first = solvedList[0];
    const unresolvedCount = solvedList.filter((q) => q.needsAI || !q.bestOptionKey).length;
    const minConfidence = unresolvedCount > 0
      ? 0
      : solvedList.reduce((acc, it) => Math.min(acc, it.confidence || 80), 96);

    return {
      ok: true,
      isQuiz: true,
      usedAI: false,
      needsAI: unresolvedCount > 0,
      unresolvedCount,
      isMultiQuiz: solvedList.length > 1,
      totalQuestions: solvedList.length,
      sharedPassage: parsed.sharedPassage,
      questions: solvedList,
      stem: first.stem,
      options: first.options,
      bestOptionKey: first.bestOptionKey,
      bestAnswerText: first.bestAnswerText,
      grammarRuleTitle: first.grammarRuleTitle,
      clueAnalysisVi: first.clueAnalysisVi,
      explanationVi: first.explanationVi,
      distractorReasons: first.distractorReasons,
      confidence: minConfidence
    };
  }

  function solveEnglishQuizLocally(rawText) {
    return solveMultiQuizLocally(rawText);
  }

  const SYSTEM_PROMPT_QUIZ_SOLVER = root.TeleCore?.AIPrompts?.SYSTEM_PROMPT_MULTI_QUIZ_SOLVER ||
    `Bạn là Hội đồng Chuyên gia Khảo thí IELTS 8.5 / TOEIC 990 / THPT Quốc Gia của Tele Language.
Phân tích kỹ từng phương án A, B, C, D, loại trừ 3 đáp án sai rồi mới chốt đáp án đúng thực tế dưới dạng JSON {"questions": [...]}.`;

  root.TeleCore.LemmaQuiz = {
    resolveEnglishLemma,
    normalizeRawQuizText,
    detectQuizQuestion,
    parseQuizQuestion,
    parseMultiQuizPayload,
    chunkQuestionsWithPassage,
    solveEnglishQuizLocally,
    solveMultiQuizLocally,
    SYSTEM_PROMPT_QUIZ_SOLVER
  };
})();
