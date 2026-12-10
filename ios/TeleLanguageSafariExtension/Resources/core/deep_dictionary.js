/*! Tele Language v5.5.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__DEEP_DICT_LOADED__) return;
  root.TeleCore.__DEEP_DICT_LOADED__ = true;

  const CEFR_DESCRIPTIONS = {
    A1: { band: 'A1 • Nhập môn', register: 'Từ nền tảng thiết yếu hàng ngày', tone: 'emerald' },
    A2: { band: 'A2 • Sơ cấp', register: 'Giao tiếp sinh hoạt & hội thoại thông dụng', tone: 'emerald' },
    B1: { band: 'B1 • Trung cấp', register: 'Giao tiếp tự nhiên, công việc & du lịch phổ biến', tone: 'blue' },
    B2: { band: 'B2 • Trung cao cấp', register: 'Trọng tâm giao tiếp chuyên nghiệp & học thuật', tone: 'indigo' },
    C1: { band: 'C1 • Cao cấp', register: 'Từ vựng học thuật, báo chí & diễn đạt sắc thái tinh tế', tone: 'amber' },
    C2: { band: 'C2 • Thành thạo', register: 'Văn phong học thuật chuyên sâu & thành ngữ bản xứ nâng cao', tone: 'rose' },
    'HSK 1': { band: 'HSK 1 • Nhập môn', register: 'Từ vựng Hán ngữ giao tiếp cốt lõi hàng ngày', tone: 'emerald' },
    'HSK 2': { band: 'HSK 2 • Sơ cấp', register: 'Hội thoại đời sống & sinh hoạt thông dụng', tone: 'emerald' },
    'HSK 3': { band: 'HSK 3 • Trung cấp', register: 'Giao tiếp xã hội, du lịch & công việc cơ bản', tone: 'blue' },
    'HSK 4': { band: 'HSK 4 • Trung cao cấp', register: 'Thảo luận chuyên đề, công sở & báo chí HSK 4', tone: 'indigo' },
    'HSK 5': { band: 'HSK 5 • Cao cấp', register: 'Ngôn ngữ nghị luận, văn bản học thuật & thành ngữ', tone: 'amber' },
    'HSK 6': { band: 'HSK 6 • Thành thạo', register: 'Văn phong học thuật & diễn đạt tinh tế bản ngữ', tone: 'rose' },
    'TOPIK 1': { band: 'TOPIK 1 • Nhập môn', register: 'Từ vựng tiếng Hàn nền tảng sinh hoạt', tone: 'emerald' },
    'TOPIK 2': { band: 'TOPIK 2 • Sơ cấp', register: 'Giao tiếp đời sống & hội thoại lịch sự thông dụng', tone: 'emerald' },
    'TOPIK 3': { band: 'TOPIK 3 • Trung cấp', register: 'Giao tiếp xã hội, trường học & công sở Hàn Quốc', tone: 'blue' },
    'TOPIK 4': { band: 'TOPIK 4 • Trung cao cấp', register: 'Tin tức, báo cáo công việc & nghị luận TOPIK II', tone: 'indigo' },
    'TOPIK 5': { band: 'TOPIK 5 • Cao cấp', register: 'Từ vựng học thuật, chuyên ngành & quán dụng ngữ', tone: 'amber' },
    'TOPIK 6': { band: 'TOPIK 6 • Thành thạo', register: 'Biểu hiện cao cấp chuẩn bản ngữ Hàn Quốc', tone: 'rose' },
    'JLPT N5': { band: 'JLPT N5 • Nhập môn', register: 'Từ vựng tiếng Nhật căn bản hàng ngày', tone: 'emerald' },
    'JLPT N4': { band: 'JLPT N4 • Sơ trung cấp', register: 'Hội thoại đời sống & giao tiếp lịch sự thông dụng', tone: 'emerald' },
    'JLPT N3': { band: 'JLPT N3 • Trung cấp', register: 'Cầu nối hội thoại tự nhiên, công sở & đọc hiểu', tone: 'blue' },
    'JLPT N2': { band: 'JLPT N2 • Trung cao cấp', register: 'Tiếng Nhật thương mại, kính ngữ & báo chí', tone: 'indigo' },
    'JLPT N1': { band: 'JLPT N1 • Cao cấp', register: 'Ngôn ngữ học thuật, văn học & biểu hiện trang trọng', tone: 'amber' }
  };

  function detectWordLanguage(rawWord, hintLang = 'en') {
    const s = String(rawWord || '').trim();
    if (/[가-힣]/.test(s)) return 'ko';
    if (/[぀-ヿ]/.test(s)) return 'ja';
    if (/[一-鿿]/.test(s)) return hintLang === 'ja' ? 'ja' : 'zh';
    if (/[äöüßÄÖÜ]/.test(s) || /^(der|die|das)\s+[A-ZÄÖÜ]/.test(s)) return 'de';
    return ['en', 'zh', 'ko', 'de', 'ja'].includes(hintLang) ? hintLang : 'en';
  }

  // Vietnamese Orthography Sanitizer — Fixes archaic & misspelled Google Translate `dt=bd` entries
  const VIETNAMESE_GLOSS_FIXES = [
    [/(?<![\p{L}\p{N}])đặc hàng(?![\p{L}\p{N}])/giu, 'đặt hàng'],
    [/(?<![\p{L}\p{N}])sắp đặc(?![\p{L}\p{N}])/giu, 'sắp đặt'],
    [/(?<![\p{L}\p{N}])cho toa(?![\p{L}\p{N}])/giu, 'kê đơn'],
    [/(?<![\p{L}\p{N}])đặc mua(?![\p{L}\p{N}])/giu, 'đặt mua'],
    [/(?<![\p{L}\p{N}])xếp đặc(?![\p{L}\p{N}])/giu, 'xếp đặt'],
    [/(?<![\p{L}\p{N}])lắp đặc(?![\p{L}\p{N}])/giu, 'lắp đặt'],
    [/(?<![\p{L}\p{N}])cài đặc(?![\p{L}\p{N}])/giu, 'cài đặt'],
    [/(?<![\p{L}\p{N}])thiết đặc(?![\p{L}\p{N}])/giu, 'thiết đặt'],
    [/(?<![\p{L}\p{N}])chuẩn đoán(?![\p{L}\p{N}])/giu, 'chẩn đoán'],
    [/(?<![\p{L}\p{N}])bổ xung(?![\p{L}\p{N}])/giu, 'bổ sung'],
    [/(?<![\p{L}\p{N}])xắp xếp(?![\p{L}\p{N}])/giu, 'sắp xếp'],
    [/(?<![\p{L}\p{N}])sữa chữa(?![\p{L}\p{N}])/giu, 'sửa chữa'],
    [/(?<![\p{L}\p{N}])sự nghỉ mát(?![\p{L}\p{N}])/giu, 'kỳ nghỉ']
  ];

  // Archaic/rare dictionary senses to demote to the end when common meanings exist
  const ARCHAIC_OR_RARE_VI_GLOSSES = new Set([
    'huy chương', 'cách ăn mặc', 'ngay', 'cho toa', 'tu dòng', 'phẩm hàm',
    'đạo sắc', 'chiếu chỉ', 'bức thư', 'sự phong chức', 'tước hiệu'
  ]);

  function sanitizeVietnameseGloss(rawStr) {
    if (!rawStr) return '';
    let out = String(rawStr);
    try {
      out = out.normalize('NFC');
    } catch {}
    for (const [regex, replacement] of VIETNAMESE_GLOSS_FIXES) {
      out = out.replace(regex, replacement);
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  // High-frequency everyday core English words where raw dictionary tables often put rare senses first
  const EVERYDAY_CORE_VI_LEXICON = {
    order: {
      cefrLevel: 'A2',
      phonetic: '/ˈɔːr.dər/',
      defaultPrimary: 'đặt hàng, gọi món',
      verbPrimary: 'gọi món, đặt hàng',
      nounPrimary: 'đơn đặt hàng, thứ tự',
      groups: [
        { pos: 'Động từ', meanings: ['gọi món, đặt hàng', 'đặt mua', 'yêu cầu, ra lệnh', 'sắp xếp'] },
        { pos: 'Danh từ', meanings: ['đơn hàng, món đã gọi', 'thứ tự, trật tự', 'mệnh lệnh, yêu cầu'] }
      ]
    },
    book: {
      cefrLevel: 'A1',
      phonetic: '/bʊk/',
      defaultPrimary: 'cuốn sách',
      verbPrimary: 'đặt chỗ, đặt vé',
      nounPrimary: 'cuốn sách',
      groups: [
        { pos: 'Danh từ', meanings: ['cuốn sách, quyển sách', 'sổ ghi chép'] },
        { pos: 'Động từ', meanings: ['đặt trước (phòng, vé, bàn)', 'ghi tên đăng ký'] }
      ]
    },
    run: {
      cefrLevel: 'A1',
      phonetic: '/rʌn/',
      defaultPrimary: 'chạy, vận hành',
      verbPrimary: 'chạy, điều hành, vận hành',
      nounPrimary: 'cuộc chạy, đợt hoạt động',
      groups: [
        { pos: 'Động từ', meanings: ['chạy', 'vận hành, chạy (máy móc/chương trình)', 'điều hành, quản lý'] },
        { pos: 'Danh từ', meanings: ['cuộc chạy bộ', 'chuỗi, đợt kéo dài'] }
      ]
    },
    set: {
      cefrLevel: 'A2',
      phonetic: '/set/',
      defaultPrimary: 'thiết lập, đặt, bộ',
      verbPrimary: 'đặt, cài đặt, thiết lập',
      nounPrimary: 'bộ, tập hợp',
      groups: [
        { pos: 'Động từ', meanings: ['đặt, để', 'thiết lập, cài đặt', 'ấn định (mục tiêu, thời gian)'] },
        { pos: 'Danh từ', meanings: ['bộ, nhóm, tập hợp', 'bối cảnh quay'] },
        { pos: 'Tính từ', meanings: ['cố định, sẵn sàng'] }
      ]
    },
    point: {
      cefrLevel: 'A2',
      phonetic: '/pɔɪnt/',
      defaultPrimary: 'ý chính, điểm, chỉ ra',
      verbPrimary: 'chỉ trỏ, hướng về',
      nounPrimary: 'ý chính, quan điểm, điểm số',
      groups: [
        { pos: 'Danh từ', meanings: ['ý chính, vấn đề cốt lõi', 'điểm, điểm số', 'thời điểm, mức độ'] },
        { pos: 'Động từ', meanings: ['chỉ, trỏ', 'hướng vào'] }
      ]
    },
    right: {
      cefrLevel: 'A1',
      phonetic: '/raɪt/',
      defaultPrimary: 'đúng, bên phải, ngay',
      groups: [
        { pos: 'Tính từ', meanings: ['đúng, chính xác, phù hợp', 'bên phải'] },
        { pos: 'Trạng từ', meanings: ['ngay lập tức, thẳng, đúng'] },
        { pos: 'Danh từ', meanings: ['quyền lợi', 'phía bên phải'] }
      ]
    },
    kind: {
      cefrLevel: 'A1',
      phonetic: '/kaɪnd/',
      defaultPrimary: 'loại, tử tế',
      nounPrimary: 'loại, kiểu, thứ',
      adjPrimary: 'tử tế, tốt bụng',
      groups: [
        { pos: 'Danh từ', meanings: ['loại, kiểu, hạng (a kind of...)'] },
        { pos: 'Tính từ', meanings: ['tử tế, tốt bụng, ân cần'] }
      ]
    },
    mean: {
      cefrLevel: 'A2',
      phonetic: '/miːn/',
      defaultPrimary: 'có nghĩa là, có ý định',
      verbPrimary: 'có nghĩa là, có ý nói',
      adjPrimary: 'keo kiệt, xấu tính, trung bình',
      groups: [
        { pos: 'Động từ', meanings: ['có nghĩa là', 'có ý định, muốn nói'] },
        { pos: 'Tính từ', meanings: ['ích kỷ, xấu tính', 'trung bình (toán học)'] },
        { pos: 'Danh từ', meanings: ['mức trung bình'] }
      ]
    },
    fine: {
      cefrLevel: 'A1',
      phonetic: '/faɪn/',
      defaultPrimary: 'ổn, tốt, tiền phạt',
      adjPrimary: 'ổn, khỏe, tốt đẹp, mịn',
      nounPrimary: 'tiền phạt',
      verbPrimary: 'phạt tiền',
      groups: [
        { pos: 'Tính từ', meanings: ['ổn, tốt, khỏe', 'tinh tế, đẹp, mịn'] },
        { pos: 'Danh từ', meanings: ['tiền phạt'] },
        { pos: 'Động từ', meanings: ['phạt tiền'] }
      ]
    },
    match: {
      cefrLevel: 'A2',
      phonetic: '/mætʃ/',
      defaultPrimary: 'phù hợp, khớp, trận đấu',
      verbPrimary: 'khớp với, hợp với, sánh ngang',
      nounPrimary: 'trận đấu, sự kết hợp ăn ý, que diêm',
      groups: [
        { pos: 'Động từ', meanings: ['khớp với, phù hợp với', 'nối tương ứng'] },
        { pos: 'Danh từ', meanings: ['trận đấu thể thao', 'người/vật hợp đôi', 'que diêm'] }
      ]
    },
    issue: {
      cefrLevel: 'B1',
      phonetic: '/ˈɪʃ.uː/',
      defaultPrimary: 'vấn đề, phát hành',
      nounPrimary: 'vấn đề, chủ đề đáng bàn, số phát hành',
      verbPrimary: 'cấp, ban hành, phát hành',
      groups: [
        { pos: 'Danh từ', meanings: ['vấn đề, trục trặc', 'chủ đề thảo luận', 'số báo/ấn phẩm'] },
        { pos: 'Động từ', meanings: ['ban hành, cấp phát, đưa ra'] }
      ]
    },
    address: {
      cefrLevel: 'A2',
      phonetic: '/əˈdres/',
      defaultPrimary: 'địa chỉ, giải quyết',
      nounPrimary: 'địa chỉ',
      verbPrimary: 'giải quyết (vấn đề), phát biểu trước',
      groups: [
        { pos: 'Danh từ', meanings: ['địa chỉ (nhà, email)', 'bài diễn văn'] },
        { pos: 'Động từ', meanings: ['giải quyết, xử lý (vấn đề)', 'trình bày, xưng hô'] }
      ]
    },
    charge: {
      cefrLevel: 'B1',
      phonetic: '/tʃɑːrdʒ/',
      defaultPrimary: 'tính phí, sạc pin, phụ trách',
      verbPrimary: 'tính phí, sạc điện, buộc tội',
      nounPrimary: 'chi phí, sự phụ trách (in charge of)',
      groups: [
        { pos: 'Động từ', meanings: ['thu phí, tính tiền', 'sạc pin', 'giao nhiệm vụ / buộc tội'] },
        { pos: 'Danh từ', meanings: ['mức phí, cước phí', 'trách nhiệm quản lý (in charge)'] }
      ]
    },
    check: {
      cefrLevel: 'A1',
      phonetic: '/tʃek/',
      defaultPrimary: 'kiểm tra, hóa đơn',
      verbPrimary: 'kiểm tra, xem lại',
      nounPrimary: 'sự kiểm tra, hóa đơn tính tiền (Mỹ), tấm séc',
      groups: [
        { pos: 'Động từ', meanings: ['kiểm tra, xác nhận', 'đánh dấu chọn'] },
        { pos: 'Danh từ', meanings: ['sự kiểm tra', 'hóa đơn nhà hàng (tiếng Anh–Mỹ)', 'ngân phiếu (séc)'] }
      ]
    },
    train: {
      cefrLevel: 'A1',
      phonetic: '/treɪn/',
      defaultPrimary: 'tàu hỏa, đào tạo',
      nounPrimary: 'tàu hỏa, xe lửa',
      verbPrimary: 'đào tạo, huấn luyện, rèn luyện',
      groups: [
        { pos: 'Danh từ', meanings: ['tàu hỏa, đoàn tàu'] },
        { pos: 'Động từ', meanings: ['đào tạo, huấn luyện', 'tập luyện'] }
      ]
    },
    mind: {
      cefrLevel: 'A2',
      phonetic: '/maɪnd/',
      defaultPrimary: 'tâm trí, phiền lòng, lưu ý',
      nounPrimary: 'tâm trí, đầu óc, suy nghĩ',
      verbPrimary: 'bận tâm, phiền (Would you mind...), chú ý',
      groups: [
        { pos: 'Danh từ', meanings: ['tâm trí, trí óc, tư tưởng'] },
        { pos: 'Động từ', meanings: ['phiền lòng, ngại', 'lưu ý, trông chừng'] }
      ]
    },
    sound: {
      cefrLevel: 'A2',
      phonetic: '/saʊnd/',
      defaultPrimary: 'âm thanh, nghe có vẻ',
      nounPrimary: 'âm thanh, tiếng động',
      verbPrimary: 'nghe có vẻ, phát ra tiếng',
      adjPrimary: 'hợp lý, vững chắc, ngon giấc',
      groups: [
        { pos: 'Danh từ', meanings: ['âm thanh, tiếng động'] },
        { pos: 'Động từ', meanings: ['nghe có vẻ (sound good / sound off)', 'vang lên'] },
        { pos: 'Tính từ', meanings: ['đúng đắn, hợp lý (sound advice)', 'khỏe mạnh, sâu giấc'] }
      ]
    },
    present: {
      cefrLevel: 'A2',
      phonetic: '/ˈprez.ənt/',
      defaultPrimary: 'hiện tại, món quà, trình bày',
      adjPrimary: 'hiện tại, có mặt',
      nounPrimary: 'món quà, thời điểm hiện tại',
      verbPrimary: 'trình bày, thuyết trình, trao tặng (/prɪˈzent/)',
      groups: [
        { pos: 'Tính từ', meanings: ['có mặt, hiện diện', 'hiện tại, đương thời'] },
        { pos: 'Danh từ', meanings: ['món quà', 'thì hiện tại / lúc này'] },
        { pos: 'Động từ', meanings: ['trình bày, thuyết trình', 'giới thiệu, trao tặng'] }
      ]
    }
  };

  // Common English Misspellings -> Correct Lemma
  const COMMON_TYPO_FIXES = {
    recieve: 'receive',
    recieved: 'received',
    definately: 'definitely',
    definatly: 'definitely',
    seperate: 'separate',
    occured: 'occurred',
    occuring: 'occurring',
    untill: 'until',
    accomodate: 'accommodate',
    enviroment: 'environment',
    goverment: 'government',
    neccessary: 'necessary',
    necesary: 'necessary',
    tommorow: 'tomorrow',
    tomorow: 'tomorrow',
    wierd: 'weird',
    beleive: 'believe',
    acheive: 'achieve',
    arguement: 'argument',
    begining: 'beginning',
    buisness: 'business',
    calender: 'calendar',
    collegue: 'colleague',
    concious: 'conscious',
    curiousity: 'curiosity',
    dissapear: 'disappear',
    disapoint: 'disappoint',
    embarass: 'embarrass',
    existance: 'existence',
    foriegn: 'foreign',
    fourty: 'forty',
    freind: 'friend',
    grammer: 'grammar',
    happend: 'happened',
    immediatly: 'immediately',
    independant: 'independent',
    knowlege: 'knowledge',
    maintainance: 'maintenance',
    noticable: 'noticeable',
    occassion: 'occasion',
    persistant: 'persistent',
    posession: 'possession',
    prefered: 'preferred',
    priviledge: 'privilege',
    pronounciation: 'pronunciation',
    recomend: 'recommend',
    refered: 'referred',
    religous: 'religious',
    succesful: 'successful',
    successfull: 'successful',
    suprise: 'surprise',
    tendancy: 'tendency',
    therefor: 'therefore',
    truely: 'truly',
    unfortunatly: 'unfortunately',
    studing: 'studying',
    writting: 'writing',
    comming: 'coming',
    runing: 'running',
    stoped: 'stopped',
    planed: 'planned',
    languague: 'language',
    vocabularly: 'vocabulary',
    restaurent: 'restaurant',
    cofffe: 'coffee',
    cofee: 'coffee'
  };

  function inferPosFromContext(rawSelected, lemma, contextSentence = '') {
    const raw = String(rawSelected || '').trim();
    const ctx = String(contextSentence || '').replace(/\s+/g, ' ').trim();
    if (!raw || !ctx || raw.includes(' ')) return '';
    const esc = raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?:^|\\s)([A-Za-z']+)?\\s*(${esc})\\s*([A-Za-z']+)?`, 'i');
    const m = ctx.match(re);
    if (!m) return '';
    const prev = (m[1] || '').toLowerCase();
    const next = (m[3] || '').toLowerCase();

    if (/^(a|an|the|this|that|these|those|my|your|his|her|its|our|their|some|any|no|every|many|much|few|several)$/.test(prev)) {
      if (next && !/^(of|in|on|at|for|to|with|from|by|and|or|but|is|are|was|were|has|have|will|can)$/.test(next)) {
        return 'adj_or_noun';
      }
      return 'noun';
    }
    if (/^(i|you|he|she|it|we|they|who|to|can|could|will|would|should|must|may|might|please|don't|doesn't|didn't)$/.test(prev)) {
      return 'verb';
    }
    if (/^(a|an|the|my|your|his|her|our|their|some)$/.test(next) && raw.toLowerCase().endsWith('s') && raw.toLowerCase() !== lemma) {
      return 'verb';
    }
    if (/(,\s*|\band\s+|\bthen\s+)$/i.test(ctx.slice(0, m.index + (m[1]?.length || 0) + 2)) && /^(a|an|the|some|his|her|their|coffee|tea|food|water|tickets?)$/i.test(next)) {
      return 'verb';
    }
    return '';
  }


  // Expanded Built-in 5-Language Core Dictionary for Instant Video Word Click Lookup (DE, JA, KO, ZH)
  const MULTILANG_CORE_LEXICON = Object.freeze({
    de: {
      'hallo': { phonetic: '/ˈhaloː/', pos: 'Thán từ', cefrLevel: 'Goethe A1', meaning: 'xin chào', example: 'Hallo! Wie geht es dir heute?', exampleVi: 'Xin chào! Hôm nay bạn thế nào?' },
      'danke': { phonetic: '/ˈdaŋkə/', pos: 'Thán từ', cefrLevel: 'Goethe A1', meaning: 'cảm ơn', example: 'Vielen Dank für deine Hilfe!', exampleVi: 'Cảm ơn sự giúp đỡ của bạn rất nhiều!' },
      'bitte': { phonetic: '/ˈbɪtə/', pos: 'Thán từ / Trạng từ', cefrLevel: 'Goethe A1', meaning: 'xin vui lòng / không có gì', example: 'Kannst du mir bitte helfen?', exampleVi: 'Bạn có thể vui lòng giúp tôi được không?' },
      'heute': { phonetic: '/ˈhɔʏtə/', pos: 'Trạng từ', cefrLevel: 'Goethe A1', meaning: 'hôm nay', example: 'Heute lernen wir Deutsch mit Musik.', exampleVi: 'Hôm nay chúng ta học tiếng Đức qua âm nhạc.' },
      'immer': { phonetic: '/ˈɪmɐ/', pos: 'Trạng từ', cefrLevel: 'Goethe A1', meaning: 'luôn luôn', example: 'Er ist immer pünktlich.', exampleVi: 'Anh ấy luôn luôn đúng giờ.' },
      'zusammen': { phonetic: '/t͡suˈzamən/', pos: 'Trạng từ', cefrLevel: 'Goethe A2', meaning: 'cùng nhau', example: 'Wir schaffen das zusammen.', exampleVi: 'Chúng ta sẽ cùng nhau làm được điều đó.' },
      'verstehen': { phonetic: '/fɛɐ̯ˈʃteːən/', pos: 'Động từ', cefrLevel: 'Goethe A1', meaning: 'hiểu, nắm bắt', example: 'Ich verstehe jedes Wort in diesem Lied.', exampleVi: 'Tôi hiểu từng từ trong bài hát này.' },
      'leben': { phonetic: '/ˈleːbn̩/', pos: 'Động từ / Danh từ', cefrLevel: 'Goethe A1', meaning: 'sống / cuộc sống', example: 'Das Leben ist voller Überraschungen.', exampleVi: 'Cuộc sống luôn đầy ắp những bất ngờ.' },
      'zeit': { phonetic: '/t͡saɪ̯t/', pos: 'Danh từ (die)', cefrLevel: 'Goethe A1', meaning: 'thời gian', example: 'Nimm dir Zeit für wichtige Dinge.', exampleVi: 'Hãy dành thời gian cho những điều quan trọng.' },
      'welt': { phonetic: '/vɛlt/', pos: 'Danh từ (die)', cefrLevel: 'Goethe A2', meaning: 'thế giới', example: 'Sprachen öffnen Tore zur Welt.', exampleVi: 'Ngôn ngữ mở ra những cánh cửa bước ra thế giới.' },
      'wichtig': { phonetic: '/ˈvɪçtɪç/', pos: 'Tính từ', cefrLevel: 'Goethe A2', meaning: 'quan trọng', example: 'Geduld ist beim Lernen sehr wichtig.', exampleVi: 'Sự kiên nhẫn rất quan trọng khi học tập.' },
      'erfahrung': { phonetic: '/ɛɐ̯ˈfaːʁʊŋ/', pos: 'Danh từ (die)', cefrLevel: 'Goethe B1', meaning: 'kinh nghiệm, trải nghiệm', example: 'Diese Reise war eine wunderbare Erfahrung.', exampleVi: 'Chuyến đi này là một trải nghiệm tuyệt vời.' },
      'entscheidung': { phonetic: '/ɛntˈʃaɪ̯dʊŋ/', pos: 'Danh từ (die)', cefrLevel: 'Goethe B1', meaning: 'quyết định', example: 'Das war die beste Entscheidung meines Lebens.', exampleVi: 'Đó là quyết định đúng đắn nhất đời tôi.' },
      'möglichkeit': { phonetic: '/ˈmøːklɪçkaɪ̯t/', pos: 'Danh từ (die)', cefrLevel: 'Goethe B1', meaning: 'khả năng, cơ hội', example: 'Es gibt viele Möglichkeiten zu wachsen.', exampleVi: 'Có rất nhiều cơ hội để phát triển.' },
      'herausforderung': { phonetic: '/hɛˈʁaʊ̯sfɔʁdəʁʊŋ/', pos: 'Danh từ (die)', cefrLevel: 'Goethe B2', meaning: 'thử thách', example: 'Jede Herausforderung macht uns stärker.', exampleVi: 'Mỗi thử thách đều làm chúng ta mạnh mẽ hơn.' },
      'leidenschaft': { phonetic: '/ˈlaɪ̯dn̩ʃaft/', pos: 'Danh từ (die)', cefrLevel: 'Goethe B2', meaning: 'niềm đam mê', example: 'Musik ist meine größte Leidenschaft.', exampleVi: 'Âm nhạc là niềm đam mê lớn nhất của tôi.' },
      'augenblick': { phonetic: '/ˈaʊ̯ɡn̩blɪk/', pos: 'Danh từ (der)', cefrLevel: 'Goethe B1', meaning: 'khoảnh khắc', example: 'Genieße jeden einzelnen Augenblick.', exampleVi: 'Hãy tận hưởng từng khoảnh khắc.' },
      'freiheit': { phonetic: '/ˈfʁaɪ̯haɪ̯t/', pos: 'Danh từ (die)', cefrLevel: 'Goethe B1', meaning: 'sự tự do', example: 'Freiheit beginnt im Herzen.', exampleVi: 'Sự tự do bắt đầu từ trong trái tim.' },
      'zukunft': { phonetic: '/ˈt͡suːkʊnft/', pos: 'Danh từ (die)', cefrLevel: 'Goethe A2', meaning: 'tương lai', example: 'Wir gestalten unsere Zukunft selbst.', exampleVi: 'Chúng ta tự kiến tạo tương lai của chính mình.' },
      'erinnerung': { phonetic: '/ɛɐ̯ˈʔɪnəʁʊŋ/', pos: 'Danh từ (die)', cefrLevel: 'Goethe B1', meaning: 'ký ức, kỷ niệm', example: 'Dieses Lied weckt schöne Erinnerungen.', exampleVi: 'Bài hát này đánh thức những kỷ niệm đẹp.' }
    },
    ja: {
      'ありがとう': { phonetic: 'arigatō', pos: 'Thán từ', cefrLevel: 'JLPT N5', meaning: 'cảm ơn', example: 'いつも支えてくれてありがとう。', exampleVi: 'Cảm ơn vì đã luôn nâng đỡ tôi.' },
      'こんにちは': { phonetic: 'konnichiwa', pos: 'Thán từ', cefrLevel: 'JLPT N5', meaning: 'xin chào', example: 'こんにちは、今日も一緒に頑張りましょう。', exampleVi: 'Xin chào, hôm nay cũng cùng nhau cố gắng nhé.' },
      '世界': { phonetic: 'せかい (sekai)', pos: 'Danh từ', cefrLevel: 'JLPT N4', meaning: 'thế giới', example: '新しい世界が広がっていく。', exampleVi: 'Một thế giới mới đang dần mở rộng ra.' },
      '時間': { phonetic: 'じかん (jikan)', pos: 'Danh từ', cefrLevel: 'JLPT N5', meaning: 'thời gian', example: '大切な時間を無駄にしたくない。', exampleVi: 'Tôi không muốn lãng phí thời gian quý giá.' },
      '言葉': { phonetic: 'ことば (kotoba)', pos: 'Danh từ', cefrLevel: 'JLPT N4', meaning: 'ngôn từ, lời nói', example: '優しい言葉は心を温める。', exampleVi: 'Lời nói dịu dàng sưởi ấm trái tim.' },
      '未来': { phonetic: 'みらい (mirai)', pos: 'Danh từ', cefrLevel: 'JLPT N3', meaning: 'tương lai', example: '明るい未来を信じて進もう。', exampleVi: 'Hãy tin vào tương lai tươi sáng và tiến bước.' },
      '気持ち': { phonetic: 'きもち (kimochi)', pos: 'Danh từ', cefrLevel: 'JLPT N4', meaning: 'cảm xúc, tâm trạng', example: '素直な気持ちを伝えたい。', exampleVi: 'Tôi muốn bày tỏ cảm xúc chân thành của mình.' },
      '夢': { phonetic: 'ゆめ (yume)', pos: 'Danh từ', cefrLevel: 'JLPT N4', meaning: 'giấc mơ, ước mơ', example: '夢を追いかける勇気を持とう。', exampleVi: 'Hãy giữ lấy dũng khí theo đuổi ước mơ.' },
      '心': { phonetic: 'こころ (kokoro)', pos: 'Danh từ', cefrLevel: 'JLPT N4', meaning: 'trái tim, tấm lòng', example: '心から感謝しています。', exampleVi: 'Tôi biết ơn từ tận đáy lòng.' },
      '明日': { phonetic: 'あした (ashita)', pos: 'Danh từ', cefrLevel: 'JLPT N5', meaning: 'ngày mai', example: '明日はきっと良い日になる。', exampleVi: 'Ngày mai chắc chắn sẽ là một ngày tốt đẹp.' },
      '今日': { phonetic: 'きょう (kyō)', pos: 'Danh từ', cefrLevel: 'JLPT N5', meaning: 'hôm nay', example: '今日できることを精一杯やろう。', exampleVi: 'Hãy làm hết sức những gì có thể làm hôm nay.' },
      '大切': { phonetic: 'たいせつ (taisetsu)', pos: 'Tính từ đuôi na', cefrLevel: 'JLPT N4', meaning: 'quan trọng, trân quý', example: '毎日の積み重ねが一番大切だ。', exampleVi: 'Sự tích lũy mỗi ngày là điều quan trọng nhất.' },
      '約束': { phonetic: 'やくそく (yakusoku)', pos: 'Danh từ / Động từ', cefrLevel: 'JLPT N4', meaning: 'lời hứa', example: 'あの日の約束を忘れない。', exampleVi: 'Tôi không quên lời hứa của ngày hôm ấy.' },
      '希望': { phonetic: 'きぼう (kibō)', pos: 'Danh từ', cefrLevel: 'JLPT N3', meaning: 'hy vọng', example: '光と希望を胸に抱いて歩く。', exampleVi: 'Ôm ấp ánh sáng và hy vọng trong tim mà bước đi.' },
      '物語': { phonetic: 'ものがたり (monogatari)', pos: 'Danh từ', cefrLevel: 'JLPT N3', meaning: 'câu chuyện', example: 'ここから新しい物語が始まる。', exampleVi: 'Từ nơi đây một câu chuyện mới bắt đầu.' },
      '笑顔': { phonetic: 'えがお (egao)', pos: 'Danh từ', cefrLevel: 'JLPT N3', meaning: 'nụ cười', example: '君の笑顔が一番の力になる。', exampleVi: 'Nụ cười của bạn là nguồn sức mạnh lớn nhất.' },
      '挑戦': { phonetic: 'ちょうせん (chōsen)', pos: 'Danh từ / Động từ', cefrLevel: 'JLPT N3', meaning: 'thử thách, chinh phục', example: '新しいことに挑戦し続けよう。', exampleVi: 'Hãy tiếp tục thử thách bản thân với những điều mới.' },
      '記憶': { phonetic: 'きおく (kioku)', pos: 'Danh từ', cefrLevel: 'JLPT N3', meaning: 'ký ức, trí nhớ', example: '音楽は遠い記憶を呼び覚ます。', exampleVi: 'Âm nhạc đánh thức những ký ức xa xôi.' },
      '自由': { phonetic: 'じゆう (jiyū)', pos: 'Danh từ / Tính từ na', cefrLevel: 'JLPT N4', meaning: 'tự do', example: '空のように自由に羽ばたきたい。', exampleVi: 'Tôi muốn sải cánh tự do như bầu trời.' },
      '奇跡': { phonetic: 'きせき (kiseki)', pos: 'Danh từ', cefrLevel: 'JLPT N2', meaning: 'kỳ tích, phép màu', example: '出会えたこと自体がひとつの奇跡だ。', exampleVi: 'Việc gặp được nhau vốn dĩ đã là một phép màu.' },
      '勉強': { phonetic: 'べんきょう (benkyō)', pos: 'Danh từ / Động từ', cefrLevel: 'JLPT N5', meaning: 'việc học tập, học hành', example: '毎日少しずつ日本語を勉強しています。', exampleVi: 'Tôi đang học tiếng Nhật từng chút một mỗi ngày.' },
      '仕事': { phonetic: 'しごと (shigoto)', pos: 'Danh từ', cefrLevel: 'JLPT N5', meaning: 'công việc, nghề nghiệp', example: '新しい仕事にやりがいを感じている。', exampleVi: 'Tôi cảm thấy công việc mới rất đáng làm.' },
      '準備': { phonetic: 'じゅんび (junbi)', pos: 'Danh từ / Động từ', cefrLevel: 'JLPT N4', meaning: 'sự chuẩn bị', example: '試験の準備はしっかりできました。', exampleVi: 'Tôi đã chuẩn bị kỹ càng cho kỳ thi.' },
      '大丈夫': { phonetic: 'だいじょうぶ (daijōbu)', pos: 'Tính từ đuôi na', cefrLevel: 'JLPT N5', meaning: 'không sao đâu, ổn thỏa', example: '焦らなくても大丈夫ですよ。', exampleVi: 'Bạn không cần vội vàng cũng không sao đâu.' }
    },
    ko: {
      '안녕': { phonetic: 'annyeong', pos: 'Thán từ', cefrLevel: 'TOPIK 1', meaning: 'xin chào / tạm biệt', example: '안녕, 오늘 하루도 정말 수고했어!', exampleVi: 'Chào nhé, ngày hôm nay bạn đã vất vả nhiều rồi!' },
      '사랑': { phonetic: 'sarang', pos: 'Danh từ', cefrLevel: 'TOPIK 1', meaning: 'tình yêu', example: '음악과 사랑은 국경이 없어요.', exampleVi: 'Âm nhạc và tình yêu không có biên giới.' },
      '시간': { phonetic: 'sigan', pos: 'Danh từ', cefrLevel: 'TOPIK 1', meaning: 'thời gian', example: '시간이 지날수록 더 선명해져요.', exampleVi: 'Thời gian càng trôi qua lại càng rõ nét hơn.' },
      '마음': { phonetic: 'ma-eum', pos: 'Danh từ', cefrLevel: 'TOPIK 1', meaning: 'tấm lòng, trái tim', example: '진심 어린 마음은 언제나 통합니다.', exampleVi: 'Tấm lòng chân thành lúc nào cũng chạm tới nhau.' },
      '세상': { phonetic: 'sesang', pos: 'Danh từ', cefrLevel: 'TOPIK 2', meaning: 'thế giới, cuộc đời', example: '넓은 세상을 직접 보고 싶어요.', exampleVi: 'Tôi muốn tận mắt ngắm nhìn thế giới rộng lớn.' },
      '오늘': { phonetic: 'oneul', pos: 'Danh từ / Trạng từ', cefrLevel: 'TOPIK 1', meaning: 'hôm nay', example: '오늘 배운 표현을 바로 써 보세요.', exampleVi: 'Hãy thử dùng ngay cách diễn đạt học được hôm nay.' },
      '내일': { phonetic: 'naeil', pos: 'Danh từ', cefrLevel: 'TOPIK 1', meaning: 'ngày mai', example: '내일은 오늘보다 더 빛날 거예요.', exampleVi: 'Ngày mai sẽ rực rỡ hơn hôm nay.' },
      '기억': { phonetic: 'gieok', pos: 'Danh từ', cefrLevel: 'TOPIK 2', meaning: 'ký ức, trí nhớ', example: '따뜻한 기억이 큰 힘이 됩니다.', exampleVi: 'Ký ức ấm áp trở thành nguồn sức mạnh to lớn.' },
      '약속': { phonetic: 'yaksok', pos: 'Danh từ', cefrLevel: 'TOPIK 1', meaning: 'lời hứa, cuộc hẹn', example: '우리의 약속을 꼭 지킬게요.', exampleVi: 'Tôi nhất định sẽ giữ lời hứa của chúng ta.' },
      '행복': { phonetic: 'haengbok', pos: 'Danh từ', cefrLevel: 'TOPIK 2', meaning: 'niềm hạnh phúc', example: '작은 일상 속에서 행복을 찾아요.', exampleVi: 'Tìm thấy hạnh phúc trong những điều bình dị thường ngày.' },
      '희망': { phonetic: 'huimang', pos: 'Danh từ', cefrLevel: 'TOPIK 2', meaning: 'hy vọng', example: '끝까지 희망을 놓지 마세요.', exampleVi: 'Đừng buông bỏ hy vọng cho đến phút cuối cùng.' },
      '꿈': { phonetic: 'kkum', pos: 'Danh từ', cefrLevel: 'TOPIK 1', meaning: 'giấc mơ, ước mơ', example: '꿈을 향해 한 걸음씩 나아가요.', exampleVi: 'Tiến từng bước một hướng về ước mơ.' },
      '함께': { phonetic: 'hamkke', pos: 'Trạng từ', cefrLevel: 'TOPIK 1', meaning: 'cùng nhau', example: '함께라면 어떤 길도 두렵지 않아요.', exampleVi: 'Nếu đi cùng nhau thì con đường nào cũng không đáng sợ.' },
      '순간': { phonetic: 'sungan', pos: 'Danh từ', cefrLevel: 'TOPIK 2', meaning: 'khoảnh khắc', example: '이 순간을 영원히 간직하고 싶어요.', exampleVi: 'Tôi muốn lưu giữ khoảnh khắc này mãi mãi.' },
      '노래': { phonetic: 'norae', pos: 'Danh từ', cefrLevel: 'TOPIK 1', meaning: 'bài hát', example: '이 노래를 들으면 기분이 좋아져요.', exampleVi: 'Nghe bài hát này làm tâm trạng tôi vui lên.' },
      '도전': { phonetic: 'dojeon', pos: 'Danh từ', cefrLevel: 'TOPIK 3', meaning: 'sự thử thách', example: '새로운 도전이 성장을 만듭니다.', exampleVi: 'Thử thách mới tạo nên sự trưởng thành.' }
    },
    zh: {
      '你好': { phonetic: 'nǐ hǎo', pos: 'Thán từ', cefrLevel: 'HSK 1', meaning: 'xin chào', example: '你好！很高兴在这里见到你。', exampleVi: 'Xin chào! Rất vui được gặp bạn ở đây.' },
      '谢谢': { phonetic: 'xiè xie', pos: 'Động từ / Thán từ', cefrLevel: 'HSK 1', meaning: 'cảm ơn', example: '谢谢你一直以来的支持与陪伴。', exampleVi: 'Cảm ơn sự ủng hộ và đồng hành của bạn suốt thời gian qua.' },
      '世界': { phonetic: 'shì jiè', pos: 'Danh từ', cefrLevel: 'HSK 3', meaning: 'thế giới', example: '用新的语言去探索更广阔的世界。', exampleVi: 'Dùng ngôn ngữ mới để khám phá thế giới rộng lớn hơn.' },
      '时间': { phonetic: 'shí jiān', pos: 'Danh từ', cefrLevel: 'HSK 2', meaning: 'thời gian', example: '时间会证明每天坚持的价值。', exampleVi: 'Thời gian sẽ chứng minh giá trị của sự kiên trì mỗi ngày.' },
      '生活': { phonetic: 'shēng huó', pos: 'Danh từ / Động từ', cefrLevel: 'HSK 3', meaning: 'cuộc sống, sinh hoạt', example: '热爱生活的人总能发现美好。', exampleVi: 'Người yêu cuộc sống luôn có thể nhận ra những điều tươi đẹp.' },
      '梦想': { phonetic: 'mèng xiǎng', pos: 'Danh từ', cefrLevel: 'HSK 4', meaning: 'ước mơ, hoài bão', example: '只要不放弃，梦想终会开花结果。', exampleVi: 'Chỉ cần không bỏ cuộc, ước mơ rồi sẽ đơm hoa kết trái.' },
      '未来': { phonetic: 'wèi lái', pos: 'Danh từ', cefrLevel: 'HSK 4', meaning: 'tương lai', example: '未来属于勇敢迈出第一步的人。', exampleVi: 'Tương lai thuộc về người dũng cảm bước ra bước đầu tiên.' },
      '努力': { phonetic: 'nǔ lì', pos: 'Động từ / Tính từ', cefrLevel: 'HSK 3', meaning: 'nỗ lực, cố gắng', example: '今天的每一份努力都不会白费。', exampleVi: 'Mỗi một phần nỗ lực hôm nay đều không uổng phí.' },
      '快乐': { phonetic: 'kuài lè', pos: 'Tính từ / Danh từ', cefrLevel: 'HSK 2', meaning: 'vui vẻ, hạnh phúc', example: '学习新知识带来纯粹的快乐。', exampleVi: 'Học kiến thức mới mang lại niềm vui thuần khiết.' },
      '希望': { phonetic: 'xī wàng', pos: 'Động từ / Danh từ', cefrLevel: 'HSK 2', meaning: 'hy vọng, mong muốn', example: '心中有希望，脚下就有力量。', exampleVi: 'Trong tim có hy vọng, dưới chân sẽ có sức mạnh.' },
      '朋友': { phonetic: 'péng you', pos: 'Danh từ', cefrLevel: 'HSK 1', meaning: 'bạn bè', example: '真正的良师益友让人受益终身。', exampleVi: 'Người thầy tốt, bạn hiền thực sự giúp ta hưởng lợi suốt đời.' },
      '故事': { phonetic: 'gù shi', pos: 'Danh từ', cefrLevel: 'HSK 3', meaning: 'câu chuyện', example: '每首歌背后都有一段动人的故事。', exampleVi: 'Đằng sau mỗi bài hát đều có một câu chuyện cảm động.' },
      '坚持': { phonetic: 'jiān chí', pos: 'Động từ', cefrLevel: 'HSK 4', meaning: 'kiên trì, bền bỉ', example: '坚持每天进步一点点就是胜利。', exampleVi: 'Kiên trì tiến bộ một chút mỗi ngày chính là chiến thắng.' },
      '温柔': { phonetic: 'wēn róu', pos: 'Tính từ', cefrLevel: 'HSK 5', meaning: 'dịu dàng, ấm áp', example: '愿你被这个世界温柔以待。', exampleVi: 'Mong bạn được thế giới này đối xử dịu dàng.' },
      '自由': { phonetic: 'zì yóu', pos: 'Danh từ / Tính từ', cefrLevel: 'HSK 4', meaning: 'tự do', example: '风吹向远方，带着自由的气息。', exampleVi: 'Gió thổi về phương xa, mang theo hơi thở của tự do.' },
      '回忆': { phonetic: 'huí yì', pos: 'Danh từ / Động từ', cefrLevel: 'HSK 4', meaning: 'hồi ức, kỷ niệm', example: '旋律响起时，美好的回忆浮现眼前。', exampleVi: 'Khi giai điệu vang lên, hồi ức tươi đẹp hiện ra trước mắt.' }
    }
  });

  function lookupMultilangCoreEntry(rawWord, hintLang = 'en') {
    const clean = String(rawWord || '').trim().replace(/^[.,!?;:"'()\[\]「」『』。、，！？]+|[.,!?;:"'()\[\]「」『』。、，！？]+$/g, '');
    if (!clean) return null;
    const effLang = detectWordLanguage(clean, hintLang);
    const dict = MULTILANG_CORE_LEXICON[effLang];
    if (!dict) return null;
    return dict[clean] || dict[clean.toLowerCase()] || null;
  }


  const POS_CODE_TO_VI = Object.freeze({
    n: 'Danh từ', noun: 'Danh từ',
    v: 'Động từ', verb: 'Động từ',
    adj: 'Tính từ', adjective: 'Tính từ',
    adv: 'Trạng từ', adverb: 'Trạng từ',
    pron: 'Đại từ', pronoun: 'Đại từ',
    det: 'Từ hạn định', determiner: 'Từ hạn định',
    prep: 'Giới từ', preposition: 'Giới từ',
    conj: 'Liên từ', conjunction: 'Liên từ',
    exclam: 'Thán từ', interjection: 'Thán từ',
    phr: 'Cụm từ', 'phrasal verb': 'Cụm động từ',
    idiom: 'Thành ngữ', collocation: 'Cụm từ cố định',
    modal: 'Động từ khuyết thiếu', aux: 'Trợ động từ',
    vocabulary: 'Từ vựng'
  });

  function normalizePosLabelVi(rawPos) {
    const s = String(rawPos || '').trim();
    if (!s) return 'Từ vựng';
    const mapped = POS_CODE_TO_VI[s.toLowerCase()];
    return mapped || (s === 'Vocabulary' ? 'Từ vựng' : s);
  }

  // Comprehensive 0ms offline lexicon for English pronouns, determiners, prepositions, modals, auxiliaries & core words
  const CORE_FUNCTION_AND_PRONOUN_LEXICON = Object.freeze({
    however: {
      meaning: 'tuy nhiên, dù vậy (liên từ / trạng từ nối mệnh đề tương phản)',
      pos: 'Trạng từ liên kết',
      cefrLevel: 'A2',
      phonetic: '/haʊˈevər/',
      family: ['however (tuy nhiên)', 'nevertheless (tuy nhiên, trang trọng)', 'nonetheless (dù sao đi nữa)'],
      collocations: [
        { phrase: 'However, ...', meaning: 'Tuy nhiên, ... (đứng đầu câu, theo sau bởi dấu phẩy)' },
        { phrase: 'however hard / much', meaning: 'dù có cố gắng / nhiều đến mức nào' }
      ],
      example: 'The task was challenging; however, our team completed it ahead of schedule.',
      exampleVi: 'Nhiệm vụ khá thử thách; tuy nhiên, nhóm chúng tôi đã hoàn thành trước tiến độ.',
      mistake: {
        wrong: 'However it was raining, we went out.',
        right: 'Although it was raining, we went out. / It was raining; however, we went out.',
        noteVi: 'Khi mang nghĩa "tuy nhiên", "however" cần ngăn cách bằng dấu chấm hoặc chấm phẩy và dấu phẩy, không nối trực tiếp như "although".'
      }
    },
    therefore: {
      meaning: 'vì vậy, do đó, bởi thế (chỉ kết quả logic)',
      pos: 'Trạng từ liên kết',
      cefrLevel: 'B1',
      phonetic: '/ˈðerfɔːr/',
      family: ['therefore', 'thus', 'consequently', 'hence'],
      collocations: [{ phrase: 'Therefore, ...', meaning: 'Do đó, ...' }],
      example: 'He studied consistently; therefore, he passed the exam with flying colors.',
      exampleVi: 'Anh ấy học tập đều đặn; do đó, anh ấy đã vượt qua kỳ thi với kết quả xuất sắc.'
    },
    moreover: {
      meaning: 'hơn nữa, thêm vào đó (bổ sung luận điểm)',
      pos: 'Trạng từ liên kết',
      cefrLevel: 'B2',
      phonetic: '/mɔːrˈoʊvər/',
      family: ['moreover', 'furthermore', 'besides', 'in addition'],
      collocations: [{ phrase: 'Moreover, ...', meaning: 'Hơn thế nữa, ...' }],
      example: 'The software is fast; moreover, it works reliably offline.',
      exampleVi: 'Phần mềm chạy nhanh; hơn nữa, nó hoạt động ổn định cả khi ngoại tuyến.'
    },
    furthermore: {
      meaning: 'hơn nữa, vả lại (bổ sung ý trang trọng)',
      pos: 'Trạng từ liên kết',
      cefrLevel: 'B2',
      phonetic: '/ˌfɜːrðərˈmɔːr/',
      family: ['furthermore', 'moreover', 'additionally'],
      collocations: [{ phrase: 'Furthermore, ...', meaning: 'Hơn nữa, ...' }],
      example: 'Furthermore, daily reading strengthens your natural grammar intuition.',
      exampleVi: 'Hơn nữa, việc đọc hàng ngày giúp củng cố trực giác ngữ pháp tự nhiên của bạn.'
    },
    meanwhile: {
      meaning: 'trong khi đó, trong lúc ấy',
      pos: 'Trạng từ',
      cefrLevel: 'B1',
      phonetic: '/ˈmiːnwaɪl/',
      family: ['meanwhile', 'in the meantime'],
      collocations: [{ phrase: 'in the meantime / meanwhile', meaning: 'trong khoảng thời gian chờ đợi / trong khi đó' }],
      example: 'She prepared the slides; meanwhile, her colleague checked the audio.',
      exampleVi: 'Cô ấy chuẩn bị slide; trong khi đó, đồng nghiệp kiểm tra âm thanh.'
    },
    otherwise: {
      meaning: 'nếu không thì; theo cách khác',
      pos: 'Trạng từ / Liên từ',
      cefrLevel: 'B1',
      phonetic: '/ˈʌðərwaɪz/',
      family: ['otherwise'],
      collocations: [{ phrase: 'or otherwise', meaning: 'hoặc ngược lại / cách khác' }],
      example: 'Save your progress now; otherwise, you might lose your notes.',
      exampleVi: 'Hãy lưu tiến độ ngay bây giờ; nếu không thì bạn có thể mất ghi chú.'
    },
    nevertheless: {
      meaning: 'tuy nhiên, bất chấp điều đó',
      pos: 'Trạng từ liên kết',
      cefrLevel: 'B2',
      phonetic: '/ˌnevərðəˈles/',
      family: ['nevertheless', 'nonetheless', 'however'],
      collocations: [{ phrase: 'Nevertheless, ...', meaning: 'Tuy nhiên, bất chấp điều đó...' }],
      example: 'The climb was steep; nevertheless, everyone reached the summit.',
      exampleVi: 'Đoạn leo khá dốc; tuy nhiên, mọi người đều lên tới đỉnh.'
    },
    instead: {
      meaning: 'thay vào đó',
      pos: 'Trạng từ',
      cefrLevel: 'A2',
      phonetic: '/ɪnˈsted/',
      family: ['instead', 'instead of'],
      collocations: [{ phrase: 'instead of + V-ing / N', meaning: 'thay vì làm gì / cái gì' }],
      example: 'We walked to the station instead of taking a taxi.',
      exampleVi: 'Chúng tôi đi bộ ra ga thay vì bắt taxi.'
    },
    despite: {
      meaning: 'mặc dù, bất chấp (+ danh từ / V-ing)',
      pos: 'Giới từ',
      cefrLevel: 'B1',
      phonetic: '/dɪˈspaɪt/',
      family: ['despite', 'in spite of'],
      collocations: [{ phrase: 'despite the fact that...', meaning: 'mặc dù thực tế là...' }],
      example: 'Despite the heavy rain, the concert continued as planned.',
      exampleVi: 'Mặc dù trời mưa to, buổi hòa nhạc vẫn tiếp tục như kế hoạch.',
      mistake: {
        wrong: 'Despite of the rain, we went out.',
        right: 'Despite the rain / In spite of the rain, we went out.',
        noteVi: '"Despite" KHÔNG đi kèm "of" (chỉ "in spite of" mới có "of").'
      }
    },
    although: {
      meaning: 'mặc dù, dù cho (+ mệnh đề S + V)',
      pos: 'Liên từ',
      cefrLevel: 'A2',
      phonetic: '/ɔːlˈðoʊ/',
      family: ['although', 'though', 'even though'],
      collocations: [{ phrase: 'although + S + V', meaning: 'mặc dù...' }],
      example: 'Although the exam was long, she stayed calm and focused.',
      exampleVi: 'Mặc dù bài thi dài, cô ấy vẫn giữ bình tĩnh và tập trung.'
    },
    unless: {
      meaning: 'trừ khi, nếu... không (= if... not)',
      pos: 'Liên từ',
      cefrLevel: 'B1',
      phonetic: '/ənˈles/',
      family: ['unless'],
      collocations: [{ phrase: 'unless otherwise stated', meaning: 'trừ khi có quy định khác' }],
      example: 'You will miss the train unless you leave right now.',
      exampleVi: 'Bạn sẽ lỡ tàu trừ khi bạn rời đi ngay bây giờ.'
    },
    whether: {
      meaning: 'liệu rằng, có... hay không',
      pos: 'Liên từ',
      cefrLevel: 'B1',
      phonetic: '/ˈweðər/',
      family: ['whether'],
      collocations: [{ phrase: 'whether ... or not', meaning: 'dù có ... hay không' }],
      example: 'Let me know whether you can attend tomorrow’s workshop.',
      exampleVi: 'Hãy cho tôi biết liệu bạn có thể tham dự buổi hội thảo ngày mai không.'
    },
    during: {
      meaning: 'trong suốt (khoảng thời gian / sự kiện)',
      pos: 'Giới từ',
      cefrLevel: 'A2',
      phonetic: '/ˈdʊrɪŋ/',
      family: ['during'],
      collocations: [{ phrase: 'during the day / meeting', meaning: 'trong ngày / trong cuộc họp' }],
      example: 'Please take brief notes during the listening session.',
      exampleVi: 'Vui lòng ghi chú ngắn gọn trong suốt phiên luyện nghe.'
    },
    throughout: {
      meaning: 'xuyên suốt, khắp mọi nơi / suốt cả thời gian',
      pos: 'Giới từ / Trạng từ',
      cefrLevel: 'B1',
      phonetic: '/θruːˈaʊt/',
      family: ['throughout'],
      collocations: [{ phrase: 'throughout the world / year', meaning: 'khắp thế giới / suốt cả năm' }],
      example: 'She maintained high energy throughout the entire presentation.',
      exampleVi: 'Cô ấy duy trì năng lượng tích cực xuyên suốt cả bài thuyết trình.'
    },
    they: {
      meaning: 'họ, chúng, người ta (ngôi thứ 3 số nhiều)',
      pos: 'Đại từ nhân xưng',
      cefrLevel: 'A1',
      phonetic: '/ðeɪ/',
      family: ['they (chủ ngữ)', 'them (tân ngữ)', 'their (tính từ sở hữu)', 'theirs (đại từ sở hữu)', 'themselves (phản thân)'],
      collocations: [
        { phrase: 'they say that...', meaning: 'người ta thường nói rằng...' },
        { phrase: 'they themselves', meaning: 'chính bản thân họ' }
      ],
      example: 'They are working together to finish the project on time.',
      exampleVi: 'Họ đang làm việc cùng nhau để hoàn thành dự án đúng hạn.',
      mistake: {
        wrong: 'Them are my close colleagues. / Their are busy.',
        right: 'They are my close colleagues.',
        noteVi: 'Dùng "they" làm chủ ngữ đứng trước động từ; dùng "them" làm tân ngữ và "their" đứng trước danh từ.'
      }
    },
    them: {
      meaning: 'họ, chúng (đại từ tân ngữ)',
      pos: 'Đại từ nhân xưng',
      cefrLevel: 'A1',
      phonetic: '/ðem/',
      family: ['they (chủ ngữ)', 'them (tân ngữ)', 'their (tính từ sở hữu)', 'theirs (đại từ sở hữu)', 'themselves (phản thân)'],
      collocations: [{ phrase: 'both of them', meaning: 'cả hai người họ' }, { phrase: 'most of them', meaning: 'hầu hết bọn họ' }],
      example: 'I sent them the meeting schedule yesterday.',
      exampleVi: 'Tôi đã gửi lịch họp cho họ hôm qua.'
    },
    their: {
      meaning: 'của họ, của chúng (tính từ sở hữu + danh từ)',
      pos: 'Tính từ sở hữu',
      cefrLevel: 'A1',
      phonetic: '/ðer/',
      family: ['they', 'them', 'their', 'theirs', 'themselves'],
      collocations: [{ phrase: 'on their own', meaning: 'tự sức họ' }, { phrase: 'do their best', meaning: 'nỗ lực hết sức mình' }],
      example: 'The students presented their ideas clearly.',
      exampleVi: 'Các sinh viên đã trình bày ý tưởng của họ rất rõ ràng.',
      mistake: {
        wrong: 'There house is near the station. / They’re team won.',
        right: 'Their house is near the station. / Their team won.',
        noteVi: 'Tránh nhầm 3 từ đồng âm: "their" (của họ + danh từ), "there" (ở đó) và "they’re" (= they are).'
      }
    },
    theirs: {
      meaning: 'cái của họ (đại từ sở hữu đứng độc lập)',
      pos: 'Đại từ sở hữu',
      cefrLevel: 'A2',
      phonetic: '/ðerz/',
      family: ['they', 'them', 'their', 'theirs', 'themselves'],
      example: 'Our room is on the first floor, and theirs is upstairs.',
      exampleVi: 'Phòng chúng tôi ở tầng một, còn phòng của họ ở trên lầu.'
    },
    themselves: {
      meaning: 'chính bản thân họ, tự họ',
      pos: 'Đại từ phản thân',
      cefrLevel: 'A2',
      phonetic: '/ðəmˈselvz/',
      family: ['they', 'them', 'their', 'theirs', 'themselves'],
      collocations: [{ phrase: 'by themselves', meaning: 'tự mình / một mình họ' }],
      example: 'They built the entire prototype by themselves.',
      exampleVi: 'Họ đã tự tay xây dựng toàn bộ bản mẫu.'
    },
    i: { meaning: 'tôi, mình, tớ (chủ ngữ ngôi thứ nhất)', pos: 'Đại từ nhân xưng', cefrLevel: 'A1', phonetic: '/aɪ/', family: ['I', 'me', 'my', 'mine', 'myself'], example: 'I practice listening for twenty minutes every morning.', exampleVi: 'Tôi luyện nghe hai mươi phút mỗi sáng.' },
    me: { meaning: 'tôi, mình (tân ngữ)', pos: 'Đại từ nhân xưng', cefrLevel: 'A1', phonetic: '/miː/', family: ['I', 'me', 'my', 'mine', 'myself'], example: 'Could you send me the updated file?', exampleVi: 'Bạn có thể gửi cho tôi tệp cập nhật được không?' },
    my: { meaning: 'của tôi (+ danh từ)', pos: 'Tính từ sở hữu', cefrLevel: 'A1', phonetic: '/maɪ/', family: ['I', 'me', 'my', 'mine', 'myself'], example: 'Reading bilingual books is my favorite habit.', exampleVi: 'Đọc sách song ngữ là thói quen yêu thích của tôi.' },
    mine: { meaning: 'cái của tôi (đại từ sở hữu)', pos: 'Đại từ sở hữu', cefrLevel: 'A2', phonetic: '/maɪn/', family: ['I', 'me', 'my', 'mine', 'myself'], example: 'A close friend of mine recommended this course.', exampleVi: 'Một người bạn thân của tôi đã giới thiệu khóa học này.' },
    myself: { meaning: 'chính bản thân tôi, tự tôi', pos: 'Đại từ phản thân', cefrLevel: 'A2', phonetic: '/maɪˈself/', family: ['I', 'me', 'my', 'mine', 'myself'], example: 'I taught myself how to edit videos.', exampleVi: 'Tôi đã tự học cách dựng video.' },
    you: { meaning: 'bạn, các bạn, anh/chị', pos: 'Đại từ nhân xưng', cefrLevel: 'A1', phonetic: '/juː/', family: ['you', 'your', 'yours', 'yourself', 'yourselves'], example: 'You can master any skill with daily practice.', exampleVi: 'Bạn có thể làm chủ bất kỳ kỹ năng nào nhờ luyện tập mỗi ngày.' },
    your: { meaning: 'của bạn, của các bạn (+ danh từ)', pos: 'Tính từ sở hữu', cefrLevel: 'A1', phonetic: '/jʊr/', family: ['you', 'your', 'yours', 'yourself'], example: 'Take your time and read the sentence carefully.', exampleVi: 'Hãy cứ thong thả và đọc kỹ câu văn.' },
    yours: { meaning: 'cái của bạn (đại từ sở hữu)', pos: 'Đại từ sở hữu', cefrLevel: 'A2', phonetic: '/jʊrz/', family: ['you', 'your', 'yours', 'yourself'], example: 'Is this notebook yours?', exampleVi: 'Cuốn sổ tay này là của bạn phải không?' },
    yourself: { meaning: 'chính bản thân bạn, tự bạn', pos: 'Đại từ phản thân', cefrLevel: 'A1', phonetic: '/jʊrˈself/', family: ['you', 'your', 'yours', 'yourself', 'yourselves'], example: 'Believe in yourself when speaking a new language.', exampleVi: 'Hãy tin vào bản thân khi nói một ngôn ngữ mới.' },
    he: { meaning: 'anh ấy, ông ấy, cậu ấy', pos: 'Đại từ nhân xưng', cefrLevel: 'A1', phonetic: '/hiː/', family: ['he', 'him', 'his', 'himself'], example: 'He explained the grammar rule very clearly.', exampleVi: 'Anh ấy đã giải thích quy tắc ngữ pháp rất rõ ràng.' },
    him: { meaning: 'anh ấy, ông ấy (tân ngữ)', pos: 'Đại từ nhân xưng', cefrLevel: 'A1', phonetic: '/hɪm/', family: ['he', 'him', 'his', 'himself'], example: 'Everyone thanked him for his helpful advice.', exampleVi: 'Mọi người đều cảm ơn anh ấy vì lời khuyên hữu ích.' },
    his: { meaning: 'của anh ấy / cái của anh ấy', pos: 'Từ sở hữu', cefrLevel: 'A1', phonetic: '/hɪz/', family: ['he', 'him', 'his', 'himself'], example: 'His pronunciation improved after two months of shadowing.', exampleVi: 'Phát âm của anh ấy cải thiện rõ sau hai tháng luyện shadowing.' },
    himself: { meaning: 'chính anh ấy, tự anh ấy', pos: 'Đại từ phản thân', cefrLevel: 'A2', phonetic: '/hɪmˈself/', family: ['he', 'him', 'his', 'himself'], example: 'He cooked dinner all by himself.', exampleVi: 'Anh ấy đã tự mình nấu bữa tối.' },
    she: { meaning: 'cô ấy, chị ấy, bà ấy', pos: 'Đại từ nhân xưng', cefrLevel: 'A1', phonetic: '/ʃiː/', family: ['she', 'her', 'hers', 'herself'], example: 'She reviews twenty flashcards before work.', exampleVi: 'Cô ấy ôn hai mươi thẻ từ trước giờ làm việc.' },
    her: { meaning: 'cô ấy (tân ngữ); của cô ấy (+ danh từ)', pos: 'Đại từ / Sở hữu', cefrLevel: 'A1', phonetic: '/hɜːr/', family: ['she', 'her', 'hers', 'herself'], example: 'Her presentation left a strong impression.', exampleVi: 'Bài thuyết trình của cô ấy để lại ấn tượng mạnh.' },
    hers: { meaning: 'cái của cô ấy (đại từ sở hữu)', pos: 'Đại từ sở hữu', cefrLevel: 'A2', phonetic: '/hɜːrz/', family: ['she', 'her', 'hers', 'herself'], example: 'The winning design was hers.', exampleVi: 'Bản thiết kế chiến thắng là của cô ấy.' },
    herself: { meaning: 'chính cô ấy, tự cô ấy', pos: 'Đại từ phản thân', cefrLevel: 'A2', phonetic: '/hɜːrˈself/', family: ['she', 'her', 'hers', 'herself'], example: 'She prepared herself carefully for the interview.', exampleVi: 'Cô ấy đã tự chuẩn bị kỹ càng cho buổi phỏng vấn.' },
    it: { meaning: 'nó, điều đó (vật, sự việc, thời tiết)', pos: 'Đại từ nhân xưng', cefrLevel: 'A1', phonetic: '/ɪt/', family: ['it', 'its', 'itself'], example: 'It takes patience to build a strong vocabulary.', exampleVi: 'Cần có sự kiên nhẫn để xây dựng vốn từ vững chắc.' },
    its: { meaning: 'của nó (tính từ sở hữu — không có dấu nháy)', pos: 'Tính từ sở hữu', cefrLevel: 'A1', phonetic: '/ɪts/', family: ['it', 'its', 'itself'], example: 'Every language has its own rhythm and beauty.', exampleVi: 'Mỗi ngôn ngữ đều có nhịp điệu và vẻ đẹp riêng của nó.', mistake: { wrong: 'The company increased it’s revenue.', right: 'The company increased its revenue.', noteVi: 'Phân biệt "its" (của nó — sở hữu) với "it’s" (viết tắt của it is / it has).' } },
    itself: { meaning: 'chính nó, tự bản thân nó', pos: 'Đại từ phản thân', cefrLevel: 'A2', phonetic: '/ɪtˈself/', family: ['it', 'its', 'itself'], example: 'History often repeats itself.', exampleVi: 'Lịch sử thường tự lặp lại chính nó.' },
    we: { meaning: 'chúng tôi, chúng ta', pos: 'Đại từ nhân xưng', cefrLevel: 'A1', phonetic: '/wiː/', family: ['we', 'us', 'our', 'ours', 'ourselves'], example: 'We should focus on real-world phrases.', exampleVi: 'Chúng ta nên tập trung vào các cụm từ thực tế.' },
    us: { meaning: 'chúng tôi, chúng ta (tân ngữ)', pos: 'Đại từ nhân xưng', cefrLevel: 'A1', phonetic: '/ʌs/', family: ['we', 'us', 'our', 'ours', 'ourselves'], example: 'This feature saves us a lot of time.', exampleVi: 'Tính năng này giúp chúng ta tiết kiệm rất nhiều thời gian.' },
    our: { meaning: 'của chúng tôi, của chúng ta (+ danh từ)', pos: 'Tính từ sở hữu', cefrLevel: 'A1', phonetic: '/aʊər/', family: ['we', 'us', 'our', 'ours', 'ourselves'], example: 'Our daily streak reached thirty days today.', exampleVi: 'Chuỗi học hàng ngày của chúng ta đã đạt mốc ba mươi ngày hôm nay.' },
    ours: { meaning: 'cái của chúng tôi/chúng ta', pos: 'Đại từ sở hữu', cefrLevel: 'A2', phonetic: '/aʊərz/', family: ['we', 'us', 'our', 'ours', 'ourselves'], example: 'Their approach is fast, while ours is more thorough.', exampleVi: 'Cách tiếp cận của họ nhanh, còn cách của chúng ta kỹ lưỡng hơn.' },
    ourselves: { meaning: 'chính chúng tôi, tự chúng ta', pos: 'Đại từ phản thân', cefrLevel: 'A2', phonetic: '/aʊərˈselvz/', family: ['we', 'us', 'our', 'ours', 'ourselves'], example: 'We challenged ourselves with native audio.', exampleVi: 'Chúng tôi tự thử thách bản thân với âm thanh bản xứ.' },
    this: { meaning: 'này, cái này, điều này (số ít ở gần)', pos: 'Từ chỉ định', cefrLevel: 'A1', phonetic: '/ðɪs/', family: ['this (số ít gần)', 'these (số nhiều gần)', 'that (số ít xa)', 'those (số nhiều xa)'], example: 'This method helps you remember collocations longer.', exampleVi: 'Phương pháp này giúp bạn nhớ các cụm từ lâu hơn.' },
    that: { meaning: 'đó, kia, điều đó; rằng/mà', pos: 'Từ chỉ định / Liên từ', cefrLevel: 'A1', phonetic: '/ðæt/', family: ['this', 'that', 'these', 'those'], example: 'That was a very clear explanation.', exampleVi: 'Đó là một lời giải thích rất rõ ràng.' },
    these: { meaning: 'những cái này (số nhiều của this)', pos: 'Từ chỉ định', cefrLevel: 'A1', phonetic: '/ðiːz/', family: ['this', 'these', 'that', 'those'], example: 'These expressions appear frequently in meetings.', exampleVi: 'Những cách diễn đạt này xuất hiện thường xuyên trong các cuộc họp.' },
    those: { meaning: 'những cái đó, những người kia (số nhiều của that)', pos: 'Từ chỉ định', cefrLevel: 'A1', phonetic: '/ðoʊz/', family: ['this', 'these', 'that', 'those'], example: 'Those who read daily expand their vocabulary effortlessly.', exampleVi: 'Những người đọc sách hàng ngày mở rộng vốn từ rất nhẹ nhàng.' },
    there: { meaning: 'ở đó, tại đó; có (trong there is/are)', pos: 'Trạng từ', cefrLevel: 'A1', phonetic: '/ðer/', family: ['there', 'here', 'where'], collocations: [{ phrase: 'there is / there are', meaning: 'có (tồn tại)' }], example: 'There are five practice modes available.', exampleVi: 'Có năm chế độ luyện tập sẵn sàng.' },
    here: { meaning: 'ở đây, tại đây', pos: 'Trạng từ', cefrLevel: 'A1', phonetic: '/hɪr/', family: ['here', 'there', 'where'], example: 'Click here to listen to the slow pronunciation.', exampleVi: 'Bấm vào đây để nghe phát âm tốc độ chậm.' },
    who: { meaning: 'ai; người mà (đại từ nghi vấn / quan hệ)', pos: 'Đại từ', cefrLevel: 'A1', phonetic: '/huː/', family: ['who', 'whom', 'whose'], example: 'Who is leading the workshop tomorrow?', exampleVi: 'Ai sẽ dẫn dắt buổi hội thảo ngày mai?' },
    whom: { meaning: 'ai, người mà (dạng tân ngữ trang trọng của who)', pos: 'Đại từ', cefrLevel: 'B1', phonetic: '/huːm/', family: ['who', 'whom', 'whose'], example: 'The mentor with whom I studied gave great feedback.', exampleVi: 'Người cố vấn mà tôi theo học đã đưa ra nhận xét rất hay.' },
    whose: { meaning: 'của ai, người/vật mà có...', pos: 'Từ nghi vấn / Quan hệ', cefrLevel: 'A2', phonetic: '/huːz/', family: ['who', 'whom', 'whose'], example: 'Whose turn is it to present?', exampleVi: 'Đến lượt của ai thuyết trình vậy?', mistake: { wrong: 'Who’s laptop is on the desk?', right: 'Whose laptop is on the desk?', noteVi: 'Phân biệt "whose" (của ai) với "who’s" (= who is / who has).' } },
    which: { meaning: 'cái nào; điều mà, cái mà', pos: 'Đại từ / Từ hạn định', cefrLevel: 'A1', phonetic: '/wɪtʃ/', example: 'Which topic would you like to review first?', exampleVi: 'Bạn muốn ôn chủ đề nào trước?' },
    what: { meaning: 'cái gì, điều gì, những gì mà', pos: 'Đại từ / Từ hạn định', cefrLevel: 'A1', phonetic: '/wɑːt/', example: 'What does this phrase mean in context?', exampleVi: 'Cụm từ này có nghĩa là gì trong ngữ cảnh?' },
    where: { meaning: 'ở đâu, nơi mà', pos: 'Trạng từ / Liên từ', cefrLevel: 'A1', phonetic: '/wer/', example: 'Where did you come across this idiom?', exampleVi: 'Bạn đã bắt gặp thành ngữ này ở đâu?' },
    when: { meaning: 'khi nào, vào lúc mà', pos: 'Trạng từ / Liên từ', cefrLevel: 'A1', phonetic: '/wen/', example: 'Pay attention to linking sounds when native speakers talk fast.', exampleVi: 'Hãy chú ý nối âm khi người bản xứ nói nhanh.' },
    why: { meaning: 'tại sao, lý do mà', pos: 'Trạng từ', cefrLevel: 'A1', phonetic: '/waɪ/', example: 'That is why context matters so much.', exampleVi: 'Đó là lý do vì sao ngữ cảnh lại quan trọng đến vậy.' },
    how: { meaning: 'như thế nào, bằng cách nào, bao nhiêu', pos: 'Trạng từ', cefrLevel: 'A1', phonetic: '/haʊ/', example: 'How often do you review your flashcards?', exampleVi: 'Bạn ôn thẻ từ bao lâu một lần?' },
    be: { meaning: 'thì, là, ở', pos: 'Động từ', cefrLevel: 'A1', phonetic: '/biː/', family: ['be', 'am', 'is', 'are', 'was', 'were', 'been', 'being'], example: 'Consistency will be your greatest advantage.', exampleVi: 'Sự đều đặn sẽ là lợi thế lớn nhất của bạn.' },
    am: { meaning: 'thì, là, đang (đi với I)', pos: 'Động từ to be', cefrLevel: 'A1', phonetic: '/æm/', family: ['be', 'am', 'is', 'are', 'was', 'were', 'been'], example: 'I am ready for the listening challenge.', exampleVi: 'Tôi đã sẵn sàng cho thử thách nghe.' },
    is: { meaning: 'thì, là, ở (ngôi thứ 3 số ít)', pos: 'Động từ to be', cefrLevel: 'A1', phonetic: '/ɪz/', family: ['be', 'am', 'is', 'are', 'was', 'were', 'been'], example: 'Practice is the key to fluency.', exampleVi: 'Luyện tập là chìa khóa dẫn tới sự trôi chảy.' },
    are: { meaning: 'thì, là, ở (số nhiều / đi với you, we, they)', pos: 'Động từ to be', cefrLevel: 'A1', phonetic: '/ɑːr/', family: ['be', 'am', 'is', 'are', 'was', 'were', 'been'], example: 'You are making steady progress.', exampleVi: 'Bạn đang tiến bộ rất vững chắc.' },
    was: { meaning: 'đã là, đã ở (quá khứ số ít của be)', pos: 'Động từ to be', cefrLevel: 'A1', phonetic: '/wʌz/', family: ['be', 'was', 'were', 'been'], example: 'The lecture was surprisingly engaging.', exampleVi: 'Bài giảng cuốn hút một cách bất ngờ.' },
    were: { meaning: 'đã là, đã ở (quá khứ số nhiều / câu giả định)', pos: 'Động từ to be', cefrLevel: 'A1', phonetic: '/wɜːr/', family: ['be', 'was', 'were', 'been'], example: 'They were delighted with the final result.', exampleVi: 'Họ rất hài lòng với kết quả cuối cùng.' },
    been: { meaning: 'đã từng là / ở (phân từ II của be)', pos: 'Động từ (V3)', cefrLevel: 'A2', phonetic: '/bɪn/', family: ['be', 'was', 'were', 'been'], example: 'Have you ever been to Haiphong?', exampleVi: 'Bạn đã từng đến Hải Phòng bao giờ chưa?' },
    being: { meaning: 'đang là; sự tồn tại, sinh vật', pos: 'Động từ (V-ing) / Danh từ', cefrLevel: 'A2', phonetic: '/ˈbiː.ɪŋ/', family: ['be', 'being', 'human being'], example: 'Thank you for being so patient.', exampleVi: 'Cảm ơn bạn vì đã vô cùng kiên nhẫn.' },
    have: { meaning: 'có, sở hữu; đã (trợ động từ hoàn thành)', pos: 'Động từ / Trợ động từ', cefrLevel: 'A1', phonetic: '/hæv/', family: ['have', 'has', 'had', 'having'], example: 'We have completed two units today.', exampleVi: 'Hôm nay chúng ta đã hoàn thành hai bài học.' },
    has: { meaning: 'có; đã (ngôi thứ 3 số ít của have)', pos: 'Động từ / Trợ động từ', cefrLevel: 'A1', phonetic: '/hæz/', family: ['have', 'has', 'had'], example: 'Technology has changed how we learn languages.', exampleVi: 'Công nghệ đã thay đổi cách chúng ta học ngoại ngữ.' },
    had: { meaning: 'đã có; đã (quá khứ của have)', pos: 'Động từ / Trợ động từ', cefrLevel: 'A1', phonetic: '/hæd/', family: ['have', 'has', 'had'], example: 'She had already reviewed the notes before class.', exampleVi: 'Cô ấy đã xem lại ghi chú trước buổi học.' },
    do: { meaning: 'làm, thực hiện (trợ động từ nhấn mạnh / nghi vấn)', pos: 'Động từ / Trợ động từ', cefrLevel: 'A1', phonetic: '/duː/', family: ['do', 'does', 'did', 'done', 'doing'], example: 'Do your best every single day.', exampleVi: 'Hãy cố gắng hết sức mỗi ngày.' },
    does: { meaning: 'làm (ngôi thứ 3 số ít của do)', pos: 'Động từ / Trợ động từ', cefrLevel: 'A1', phonetic: '/dʌz/', family: ['do', 'does', 'did', 'done'], example: 'How does spaced repetition work?', exampleVi: 'Phương pháp lặp lại ngắt quãng hoạt động như thế nào?' },
    did: { meaning: 'đã làm (quá khứ của do)', pos: 'Động từ / Trợ động từ', cefrLevel: 'A1', phonetic: '/dɪd/', family: ['do', 'does', 'did', 'done'], example: 'Did you catch the main idea of the dialogue?', exampleVi: 'Bạn có nắm được ý chính của đoạn hội thoại không?' },
    done: { meaning: 'đã hoàn tất, xong (phân từ II của do)', pos: 'Động từ (V3) / Tính từ', cefrLevel: 'A2', phonetic: '/dʌn/', family: ['do', 'did', 'done'], example: 'Well done! You got every word right.', exampleVi: 'Làm tốt lắm! Bạn đã trả lời đúng tất cả các từ.' },
    can: { meaning: 'có thể, có khả năng (n: lon, hộp)', pos: 'Động từ khuyết thiếu', cefrLevel: 'A1', phonetic: '/kæn/', family: ['can', 'could', 'cannot'], example: 'You can replay any sentence with F1.', exampleVi: 'Bạn có thể phát lại bất kỳ câu nào bằng phím F1.' },
    could: { meaning: 'đã có thể; có thể (yêu cầu lịch sự / khả năng)', pos: 'Động từ khuyết thiếu', cefrLevel: 'A1', phonetic: '/kʊd/', family: ['can', 'could'], example: 'Could you speak a little more slowly?', exampleVi: 'Bạn có thể nói chậm hơn một chút được không?' },
    will: { meaning: 'sẽ (n: ý chí, quyết tâm; di chúc)', pos: 'Động từ khuyết thiếu', cefrLevel: 'A1', phonetic: '/wɪl/', family: ['will', 'would', 'willing'], example: 'Regular listening will sharpen your ear.', exampleVi: 'Nghe thường xuyên sẽ giúp tai bạn nhạy bén hơn.' },
    would: { meaning: 'sẽ (giả định / quá khứ của will / lời mời lịch sự)', pos: 'Động từ khuyết thiếu', cefrLevel: 'A1', phonetic: '/wʊd/', family: ['will', 'would'], collocations: [{ phrase: 'would like to', meaning: 'muốn (lịch sự)' }, { phrase: 'would rather', meaning: 'thà... còn hơn' }], example: 'I would like to practice business vocabulary today.', exampleVi: 'Hôm nay tôi muốn luyện từ vựng công sở.' },
    should: { meaning: 'nên, cần phải (lời khuyên / dự đoán)', pos: 'Động từ khuyết thiếu', cefrLevel: 'A1', phonetic: '/ʃʊd/', example: 'You should learn words in collocations rather than in isolation.', exampleVi: 'Bạn nên học từ theo cụm kết hợp thay vì học rời rạc.' },
    must: { meaning: 'phải, bắt buộc; chắc hẳn là', pos: 'Động từ khuyết thiếu', cefrLevel: 'A1', phonetic: '/mʌst/', example: 'Learners must review new words before forgetting sets in.', exampleVi: 'Người học cần ôn lại từ mới trước khi cơn quên bắt đầu.' },
    may: { meaning: 'có lẽ, có thể; được phép (n: tháng Năm)', pos: 'Động từ khuyết thiếu', cefrLevel: 'A2', phonetic: '/meɪ/', family: ['may', 'might'], example: 'Context may completely change the meaning of a word.', exampleVi: 'Ngữ cảnh có thể làm thay đổi hoàn toàn nghĩa của một từ.' },
    might: { meaning: 'có lẽ, có khả năng (mức chắc chắn thấp hơn may)', pos: 'Động từ khuyết thiếu', cefrLevel: 'A2', phonetic: '/maɪt/', family: ['may', 'might'], example: 'You might encounter this idiom in movies.', exampleVi: 'Bạn có thể sẽ bắt gặp thành ngữ này trong phim ảnh.' },
    enjoy: { meaning: 'thưởng thức, tận hưởng, yêu thích (+ V-ing)', pos: 'Động từ', cefrLevel: 'A1', phonetic: '/ɪnˈdʒɔɪ/', family: ['enjoy (v)', 'enjoyable (adj)', 'enjoyment (n)'], collocations: [{ phrase: 'enjoy doing something', meaning: 'thích làm việc gì đó' }, { phrase: 'enjoy yourself', meaning: 'chúc vui vẻ / tận hưởng nhé' }], example: 'Many learners enjoy watching videos with bilingual subtitles.', exampleVi: 'Nhiều người học thích xem video có phụ đề song ngữ.', mistake: { wrong: 'I really enjoy to listen to podcasts.', right: 'I really enjoy listening to podcasts.', noteVi: 'Sau động từ "enjoy" bắt buộc dùng danh động từ V-ing, tuyệt đối không dùng "to V".' } },
    gonna: { meaning: 'sắp sửa, sẽ (= going to trong khẩu ngữ)', pos: 'Khẩu ngữ (going to)', cefrLevel: 'A2', phonetic: '/ˈɡɒn.ə/', family: ['going to', 'gonna', 'wanna'], example: 'Your brain is gonna remember much better with active recall.', exampleVi: 'Bộ não của bạn sẽ ghi nhớ tốt hơn nhiều nhờ truy xuất chủ động.' },
    wanna: { meaning: 'muốn (= want to trong khẩu ngữ thân mật)', pos: 'Khẩu ngữ (want to)', cefrLevel: 'A2', phonetic: '/ˈwɒn.ə/', family: ['want to', 'wanna'], example: 'Do you wanna try a quick listening quiz?', exampleVi: 'Bạn có muốn thử một bài đố nghe nhanh không?' }
  });

  function lookupLocalInstantLexicon(rawWord, hintLang = 'en') {
    const clean = String(rawWord || '').trim().replace(/^[.,!?;:"'()\[\]«»“”‘’「」『』。、，！？]+|[.,!?;:"'()\[\]«»“”‘’「」『』。、，！？]+$/g, '');
    if (!clean) return null;
    const effLang = detectWordLanguage(clean, hintLang);
    const lower = clean.toLowerCase();

    if (effLang !== 'en') {
      const ml = lookupMultilangCoreEntry(clean, effLang);
      if (ml) {
        return {
          word: clean,
          lang: effLang,
          meaning: ml.meaning,
          pos: normalizePosLabelVi(ml.pos),
          cefrLevel: ml.cefrLevel,
          phonetic: ml.phonetic || '',
          family: [],
          collocations: [],
          example: ml.example || '',
          exampleVi: ml.exampleVi || '',
          mistake: null
        };
      }
      let resolvedNonEnLang = effLang;
      let pk = root.TeleCore?.VocabPacks?.lookupCuratedWord?.(clean, effLang);
      if ((!pk || !pk.translation) && (effLang === 'zh' || effLang === 'ja')) {
        const altCjk = effLang === 'zh' ? 'ja' : 'zh';
        const altMl = lookupMultilangCoreEntry(clean, altCjk);
        if (altMl) {
          return {
            word: clean, lang: altCjk, meaning: altMl.meaning,
            pos: normalizePosLabelVi(altMl.pos), cefrLevel: altMl.cefrLevel,
            phonetic: altMl.phonetic || '', family: [], collocations: [],
            example: altMl.example || '', exampleVi: altMl.exampleVi || '', mistake: null
          };
        }
        const altPk = root.TeleCore?.VocabPacks?.lookupCuratedWord?.(clean, altCjk);
        if (altPk && altPk.translation) {
          pk = altPk;
          resolvedNonEnLang = altCjk;
        }
      }
      if (pk && pk.translation) {
        return {
          word: pk.word || clean,
          lang: resolvedNonEnLang,
          meaning: pk.translation,
          pos: normalizePosLabelVi(pk.pos || pk.grammarTag),
          cefrLevel: pk.cefrLevel || 'B1',
          phonetic: pk.phonetic || '',
          family: [],
          collocations: [],
          example: '',
          exampleVi: '',
          mistake: null
        };
      }
      return null;
    }

    // English resolution: exact -> lemma -> VocabPacks 4,600+ words
    const lemObj = root.TeleCore?.LemmaQuiz?.resolveEnglishLemma
      ? root.TeleCore.LemmaQuiz.resolveEnglishLemma(clean)
      : { lemma: lower.replace(/(ing|ed|es|s)$/i, '') || lower, isInflected: false };
    const candidates = Array.from(new Set([
      lower,
      String(lemObj?.lemma || '').toLowerCase(),
      lower.endsWith('ing') ? lower.slice(0, -3) : '',
      lower.endsWith('ing') ? lower.slice(0, -3) + 'e' : '',
      lower.endsWith('ies') ? lower.slice(0, -3) + 'y' : '',
      lower.endsWith('ed') ? lower.slice(0, -2) : '',
      lower.endsWith('ed') ? lower.slice(0, -1) : '',
      lower.endsWith('es') ? lower.slice(0, -2) : '',
      lower.endsWith('s') && lower.length > 3 ? lower.slice(0, -1) : ''
    ].filter(Boolean)));

    for (const key of candidates) {
      const fnHit = CORE_FUNCTION_AND_PRONOUN_LEXICON[key];
      if (fnHit) {
        return {
          word: key,
          lang: 'en',
          meaning: fnHit.meaning,
          pos: fnHit.pos,
          cefrLevel: fnHit.cefrLevel || 'A1',
          phonetic: fnHit.phonetic || (root.TeleCore?.DictationStudio?.resolveWordPhoneticSync?.(key, 'en') || ''),
          family: fnHit.family || [],
          collocations: fnHit.collocations || [],
          example: fnHit.example || '',
          exampleVi: fnHit.exampleVi || '',
          mistake: fnHit.mistake || null
        };
      }
      const evHit = EVERYDAY_CORE_VI_LEXICON[key];
      if (evHit) {
        return {
          word: key,
          lang: 'en',
          meaning: evHit.defaultPrimary,
          pos: evHit.groups?.[0]?.pos || 'Từ vựng',
          cefrLevel: evHit.cefrLevel || 'A2',
          phonetic: evHit.phonetic || '',
          family: [],
          collocations: [],
          example: '',
          exampleVi: '',
          mistake: null,
          rankedGroups: evHit.groups
        };
      }
      const pkEn = root.TeleCore?.VocabPacks?.lookupCuratedWord?.(key, 'en');
      if (pkEn && pkEn.translation) {
        const ipa = pkEn.phonetic || root.TeleCore?.DictationStudio?.resolveWordPhoneticSync?.(key, 'en') || '';
        return {
          word: pkEn.word || key,
          lang: 'en',
          meaning: pkEn.translation,
          pos: normalizePosLabelVi(pkEn.pos || pkEn.grammarTag),
          cefrLevel: pkEn.cefrLevel || 'B1',
          phonetic: ipa,
          family: [],
          collocations: [],
          example: '',
          exampleVi: '',
          mistake: null
        };
      }
    }
    // Cross-check German curated packs when an ASCII Latin word (e.g. "Freiheit", "Arbeit") is looked up with auto sourceLang
    const pkDe = lookupMultilangCoreEntry(clean, 'de') || root.TeleCore?.VocabPacks?.lookupCuratedWord?.(clean, 'de');
    if (pkDe && (pkDe.meaning || pkDe.translation)) {
      return {
        word: pkDe.word || clean,
        lang: 'de',
        meaning: pkDe.meaning || pkDe.translation,
        pos: normalizePosLabelVi(pkDe.pos || pkDe.grammarTag),
        cefrLevel: pkDe.cefrLevel || 'B1',
        phonetic: pkDe.phonetic || '',
        family: [], collocations: [], example: pkDe.example || '', exampleVi: pkDe.exampleVi || '', mistake: null
      };
    }
    return null;
  }

  function isEchoedUntranslated(translatedStr, sourceQuery, targetLang = 'vi') {
    const tr = String(translatedStr || '').trim();
    const src = String(sourceQuery || '').trim();
    if (!tr) return true;
    const tlBase = String(targetLang || 'vi').toLowerCase().split('-')[0];
    if (tlBase !== 'vi') return false;
    return tr.toLowerCase() === src.toLowerCase() && /^[a-zA-Z'\s-]+$/.test(src);
  }

  function resolveEverydayOverride(rawSelected, lemma = '', contextSentence = '', hintLang = '') {
    if (!rawSelected) return null;
    const mlHit = lookupMultilangCoreEntry(rawSelected, hintLang || 'en');
    if (mlHit) {
      return {
        primaryMeaning: mlHit.meaning,
        pos: mlHit.pos,
        cefrLevel: mlHit.cefrLevel,
        phonetic: mlHit.phonetic,
        rankedGroups: [{ pos: mlHit.pos, meanings: [mlHit.meaning] }]
      };
    }
    if (lemma && lemma.includes(' ') && !contextSentence) {
      contextSentence = lemma;
      lemma = '';
    }
    const autoLemma = root.TeleCore?.LemmaQuiz?.resolveEnglishLemma
      ? root.TeleCore.LemmaQuiz.resolveEnglishLemma(rawSelected).lemma
      : String(rawSelected || '').trim().toLowerCase().replace(/(ing|ed|es|s)$/i, '');
    const key = String(lemma || autoLemma || rawSelected || '').trim().toLowerCase();
    const entry = EVERYDAY_CORE_VI_LEXICON[key];
    if (!entry) {
      const fnDirect = CORE_FUNCTION_AND_PRONOUN_LEXICON[key] || CORE_FUNCTION_AND_PRONOUN_LEXICON[String(rawSelected || '').trim().toLowerCase()];
      if (fnDirect) {
        return {
          cefrLevel: fnDirect.cefrLevel || 'A1',
          phonetic: fnDirect.phonetic || '',
          primaryMeaning: fnDirect.meaning,
          pos: fnDirect.pos || 'Từ vựng',
          rankedGroups: [{ pos: fnDirect.pos || 'Từ vựng', meanings: [fnDirect.meaning], topSynonyms: [] }]
        };
      }
      return null;
    }
    const roleHint = inferPosFromContext(rawSelected, key, contextSentence);
    let primary = entry.defaultPrimary;
    let orderedGroups = [...entry.groups];
    if (roleHint === 'verb' && entry.verbPrimary) {
      primary = entry.verbPrimary;
      orderedGroups.sort((a, b) => (a.pos === 'Động từ' ? -1 : b.pos === 'Động từ' ? 1 : 0));
    } else if (roleHint === 'noun' && entry.nounPrimary) {
      primary = entry.nounPrimary;
      orderedGroups.sort((a, b) => (a.pos === 'Danh từ' ? -1 : b.pos === 'Danh từ' ? 1 : 0));
    } else if (roleHint === 'adj_or_noun' && entry.adjPrimary) {
      primary = entry.adjPrimary;
      orderedGroups.sort((a, b) => (a.pos === 'Tính từ' ? -1 : b.pos === 'Tính từ' ? 1 : 0));
    }
    return {
      cefrLevel: entry.cefrLevel,
      phonetic: entry.phonetic,
      primaryMeaning: primary,
      pos: orderedGroups[0]?.pos || 'Từ vựng',
      rankedGroups: orderedGroups.map((g) => ({
        pos: g.pos,
        meanings: [...g.meanings],
        topSynonyms: []
      }))
    };
  }

  function cleanAndRankMeaningsList(meanings = [], neuralPrimary = '') {
    const normalItems = [];
    const demotedItems = [];
    const seen = new Set();
    const cleanPrimary = sanitizeVietnameseGloss(neuralPrimary);

    for (const raw of meanings) {
      const m = sanitizeVietnameseGloss(raw);
      if (!m) continue;
      const low = m.toLowerCase();
      if (seen.has(low)) continue;
      seen.add(low);
      if (ARCHAIC_OR_RARE_VI_GLOSSES.has(low) && low !== cleanPrimary.toLowerCase()) {
        demotedItems.push(m);
      } else {
        normalItems.push(m);
      }
    }
    return [...normalItems, ...demotedItems].slice(0, 4);
  }

  function suggestSpellingFix(rawWord) {
    const clean = String(rawWord || '').trim().toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!clean || clean.length < 3) return '';
    if (COMMON_TYPO_FIXES[clean]) return COMMON_TYPO_FIXES[clean];
    return '';
  }

  const CURATED_DEEP_LEXICON = {
    'figure out': {
      cefrLevel: 'B1',
      registerVi: 'Cực kỳ phổ biến trong hội thoại hàng ngày, công sở & công nghệ',
      posSummary: 'Phrasal Verb (Ngoại cụm động từ tách được)',
      grammarPattern: 'figure [sth] out  •  figure out + how/what/why + mệnh đề',
      wordFamily: ['figure (n/v)', 'figured (adj)', 'figuring (n)'],
      examples: [
        { en: 'Give me ten minutes to figure out why the code is failing.', vi: 'Cho tôi mười phút để tìm ra nguyên nhân vì sao đoạn mã bị lỗi.' },
        { en: 'Have you figured out how to get to the station yet?', vi: 'Bạn đã tìm được cách đi đến nhà ga chưa?' }
      ],
      collocations: [
        { phrase: 'figure out a solution', meaning: 'tìm ra giải pháp' },
        { phrase: 'figure out what went wrong', meaning: 'hiểu ra điều gì đã trục trặc' },
        { phrase: 'figure someone out', meaning: 'hiểu được tính cách/ý định của ai đó' },
        { phrase: 'hard to figure out', meaning: 'khó hiểu / khó đoán' }
      ],
      synonyms: [
        { word: 'find out', diffVi: 'Khám phá thông tin/sự thật có sẵn từ bên ngoài (tra cứu, hỏi thăm), còn "figure out" là tự suy nghĩ, phân tích để hiểu ra.' },
        { word: 'work out', diffVi: 'Rất gần với "figure out" (Anh–Anh hay dùng), thường nhấn mạnh tính toán con số hoặc lên kế hoạch cụ thể.' },
        { word: 'solve', diffVi: 'Trang trọng hơn, dùng cho bài toán, khủng hoảng hoặc vấn đề rõ ràng (solve a problem).' }
      ],
      commonMistake: {
        wrong: 'I figured out it.',
        right: 'I figured it out.',
        noteVi: 'Khi tân ngữ là đại từ nhân xưng (it, them, him, her), BẮT BUỘC đặt đại từ vào giữa "figure" và "out".'
      }
    },
    'look forward to': {
      cefrLevel: 'B1',
      registerVi: 'Thông dụng trong cả giao tiếp thân mật và kết thư/email trang trọng',
      posSummary: 'Phrasal Verb (Cụm động từ 3 từ không tách rời)',
      grammarPattern: 'look forward to + Danh từ (N) / V-ing',
      wordFamily: ['forward-looking (adj)'],
      examples: [
        { en: 'We really look forward to working with your team next quarter.', vi: 'Chúng tôi thực sự mong đợi được hợp tác cùng đội ngũ của bạn vào quý tới.' },
        { en: 'She is looking forward to her summer trip to Kyoto.', vi: 'Cô ấy đang rất háo hức chờ đón chuyến đi mùa hè tới Kyoto.' }
      ],
      collocations: [
        { phrase: 'look forward to hearing from you', meaning: 'mong sớm nhận được phản hồi từ bạn (kết email)' },
        { phrase: 'look forward to meeting you', meaning: 'rất mong được gặp bạn' },
        { phrase: 'eagerly look forward to', meaning: 'háo hức mong chờ' }
      ],
      synonyms: [
        { word: 'anticipate', diffVi: 'Trang trọng hơn, chỉ việc dự đoán trước và chờ đợi điều sắp xảy ra (không nhất thiết hào hứng).' },
        { word: 'can’t wait to', diffVi: 'Thân mật, giàu cảm xúc hào hứng trong văn nói (đi với To-V nguyên mẫu: can’t wait to see you).' }
      ],
      commonMistake: {
        wrong: 'I look forward to meet you soon.',
        right: 'I look forward to meeting you soon.',
        noteVi: 'Chữ "to" ở đây là GIỚI TỪ (không phải to-infinitive), nên động từ theo sau bắt buộc chia đuôi V-ing!'
      }
    },
    'in the long run': {
      cefrLevel: 'B2',
      registerVi: 'Rất tự nhiên trong thảo luận chiến lược, IELTS Speaking/Writing & công việc',
      posSummary: 'Idiom / Prepositional Phrase (Trạng ngữ chỉ thời gian tương lai)',
      grammarPattern: 'in the long run, S + V  •  S + V + in the long run',
      wordFamily: ['long-term (adj)', 'short-run (n)'],
      examples: [
        { en: 'Reading bilingual books for 15 minutes daily pays off in the long run.', vi: 'Đọc sách song ngữ 15 phút mỗi ngày sẽ mang lại thành quả lớn về lâu dài.' },
        { en: 'Investing in quality tools saves money in the long run.', vi: 'Đầu tư vào công cụ chất lượng sẽ tiết kiệm tiền bạc về lâu dài.' }
      ],
      collocations: [
        { phrase: 'pay off in the long run', meaning: 'đem lại quả ngọt về lâu dài' },
        { phrase: 'prove beneficial in the long run', meaning: 'chứng minh lợi ích lâu dài' },
        { phrase: 'in the short run', meaning: 'trong ngắn hạn / trước mắt' }
      ],
      synonyms: [
        { word: 'in the long term', diffVi: 'Trang trọng và mang tính học thuật/kinh tế cao hơn một chút, rất hợp IELTS Writing Task 2.' },
        { word: 'eventually', diffVi: 'Trạng từ chỉ "cuối cùng thì sự việc cũng xảy ra", không nhấn mạnh sự tích lũy lợi ích/hệ quả như "in the long run".' },
        { word: 'ultimately', diffVi: 'Nhấn mạnh kết quả cốt lõi sau cùng của một chuỗi quá trình.' }
      ],
      commonMistake: {
        wrong: 'On the long run, it will be cheaper.',
        right: 'In the long run, it will be cheaper.',
        noteVi: 'Luôn dùng giới từ "IN" và mạo từ "THE" cố định: "in the long run" (không dùng on/for).'
      }
    },
    resilient: {
      cefrLevel: 'C1',
      registerVi: 'Từ vựng ăn điểm cao trong IELTS, tâm lý học, kinh tế & công nghệ',
      posSummary: 'Adjective (Tính từ)',
      grammarPattern: 'be resilient to [sth]  •  a resilient system / person / economy',
      wordFamily: ['resilience (n)', 'resiliently (adv)'],
      examples: [
        { en: 'Children are often far more resilient than adults realize.', vi: 'Trẻ em thường kiên cường và phục hồi nhanh hơn nhiều so với người lớn nghĩ.' },
        { en: 'Engineers designed a resilient network that stays online during storms.', vi: 'Các kỹ sư đã thiết kế một mạng lưới bền bỉ, vẫn hoạt động ổn định trong bão.' }
      ],
      collocations: [
        { phrase: 'remarkably resilient', meaning: 'kiên cường / chống chịu đáng kinh ngạc' },
        { phrase: 'resilient economy', meaning: 'nền kinh tế có sức chống chịu tốt' },
        { phrase: 'build resilience', meaning: 'rèn luyện sức bền tinh thần' },
        { phrase: 'resilient to change', meaning: 'thích ứng bền bỉ trước biến động' }
      ],
      synonyms: [
        { word: 'tough', diffVi: 'Thân mật hơn, nhấn mạnh sự cứng rắn chịu đựng, còn "resilient" nhấn mạnh khả năng bật dậy/phục hồi nhanh sau nghịch cảnh.' },
        { word: 'adaptable', diffVi: 'Nhấn mạnh khả năng linh hoạt thay đổi theo môi trường mới.' },
        { word: 'durable', diffVi: 'Chỉ dùng cho vật chất/sản phẩm bền lâu không hỏng, KHÔNG dùng cho tinh thần con người.' }
      ],
      commonMistake: {
        wrong: 'She has a great resilient.',
        right: 'She has great resilience. / She is very resilient.',
        noteVi: '"Resilient" là tính từ; khi đứng sau động từ "have/build/show" phải đổi sang danh từ không đếm được là "resilience".'
      }
    }
  };

  const LEARNER_MISTAKE_RULES = [
    {
      match: /^(discuss|discussed|discussing|discusses)$/i,
      wrong: 'We discussed about the project.',
      right: 'We discussed the project. / We had a discussion about the project.',
      noteVi: 'Động từ "discuss" là ngoại động từ đi trực tiếp với tân ngữ, KHÔNG dùng giới từ "about" ngay sau "discuss"!'
    },
    {
      match: /^(order|orders|ordered|ordering)$/i,
      wrong: 'She ordered for a cup of coffee.',
      right: 'She ordered a cup of coffee. / She placed an order for a cup of coffee.',
      noteVi: 'Khi "order" là động từ gọi món/đặt hàng thì cộng trực tiếp tân ngữ (order a coffee), KHÔNG thêm giới từ "for" (chỉ dùng "for" khi order là danh từ: an order for...).'
    },
    {
      match: /^(advice|information|equipment|furniture|knowledge|research|homework|luggage|evidence|progress|traffic)$/i,
      wrong: 'He gave me many useful informations/advices.',
      right: 'He gave me a lot of useful information / a piece of advice.',
      noteVi: 'Đây là DANH TỪ KHÔNG ĐẾM ĐƯỢC trong tiếng Anh: tuyệt đối không thêm "-s" và không dùng "a/an/many" trực tiếp phía trước.'
    },
    {
      match: /^(suggest|suggested|suggesting|recommend|recommended)$/i,
      wrong: 'She suggested me to read this book.',
      right: 'She suggested reading this book. / She suggested (that) I read this book.',
      noteVi: 'Sau "suggest / recommend" KHÔNG dùng cấu trúc "somebody + to V"; hãy dùng "suggest + V-ing" hoặc "suggest that + S + (should) V".'
    },
    {
      match: /^(depend|depends|depended|depending|rely|relies|relied|relying)$/i,
      wrong: 'It depends in / of the weather.',
      right: 'It depends on the weather.',
      noteVi: 'Luôn đi kèm giới từ "ON" (depend on / rely on + N/V-ing), và nhớ chia "-s" trong cụm cửa miệng "It depends!".'
    },
    {
      match: /^(despite|in spite of)$/i,
      wrong: 'Despite it rained heavily, we went out.',
      right: 'Despite the heavy rain, we went out. / Despite the fact that it rained...',
      noteVi: 'Sau "despite" hoặc "in spite of" chỉ được cộng Danh từ / Cụm danh từ / V-ing, KHÔNG cộng trực tiếp mệnh đề S + V (nếu có S + V phải dùng although/even though).'
    },
    {
      match: /^(although|though|even though)$/i,
      wrong: 'Although the traffic was bad, but he arrived on time.',
      right: 'Although the traffic was bad, he arrived on time.',
      noteVi: 'Lỗi kinh điển của người Việt ("Mặc dù... nhưng..."): Đã dùng "Although / Even though" ở vế đầu thì TUYỆT ĐỐI bỏ chữ "but" ở vế sau!'
    },
    {
      match: /^(because)$/i,
      wrong: 'Because she worked hard, so she passed the exam.',
      right: 'Because she worked hard, she passed the exam.',
      noteVi: 'Đã dùng "Because" thì KHÔNG dùng "so" trong cùng một câu ghép ("Vì... nên..." chỉ chọn 1 trong 2 từ nối).'
    },
    {
      match: /^(used to)$/i,
      wrong: 'I am used to wake up early.',
      right: 'I used to wake up early (đã từng). / I am used to waking up early (đã quen với).',
      noteVi: 'Phân biệt rõ: "used to + V nguyên mẫu" (thói quen trong quá khứ nay đã bỏ) khác hẳn với "be/get used to + V-ing" (quen với việc gì ở hiện tại).'
    },
    {
      match: /^(interested|interesting|bored|boring|excited|exciting|confused|confusing|exhausted|exhausting|surprised|surprising|tired|tiring)$/i,
      wrong: 'I am very boring in class today.',
      right: 'I am very bored in class today. / The lecture is boring.',
      noteVi: 'Tính từ đuôi "-ED" diễn tả cảm xúc của con người bị tác động (I feel bored/interested), còn đuôi "-ING" mô tả bản chất sự vật gây ra cảm xúc đó!'
    },
    {
      match: /^(make|do)$/i,
      wrong: 'make homework / do a mistake / do a decision',
      right: 'do homework / make a mistake / make a decision',
      noteVi: '"Do" thường đi với công việc, nhiệm vụ lặp lại (do homework, do business, do research); "Make" đi với việc tạo ra kết quả/lựa chọn mới (make a decision, make progress, make sense).'
    },
    {
      match: /^(affect|effect)$/i,
      wrong: 'Lack of sleep has a bad affect on memory.',
      right: 'Lack of sleep affects memory. / Lack of sleep has a bad effect on memory.',
      noteVi: '"Affect" thường là ĐỘNG TỪ (tác động lên cái gì), còn "Effect" thường là DANH TỪ trong cụm "have an effect on".'
    },
    {
      match: /^(marry|married)$/i,
      wrong: 'She is married with a doctor.',
      right: 'She married a doctor. / She is married to a doctor.',
      noteVi: 'Chủ động: "marry somebody" (không giới từ). Bị động/Tính từ: "be married TO somebody" (không dùng "with").'
    },
    {
      match: /^(listen|listened|listening)$/i,
      wrong: 'I often listen music while working.',
      right: 'I often listen to music while working.',
      noteVi: '"Listen" là nội động từ, bắt buộc phải có giới từ "TO" trước tân ngữ: listen to music / listen to someone.'
    },
    {
      match: /^(explain|explained|explaining)$/i,
      wrong: 'Can you explain me this rule?',
      right: 'Can you explain this rule to me?',
      noteVi: 'Không đặt đại từ trực tiếp sau "explain" (explain me ❌); phải dùng cấu trúc "explain [something] to [somebody]".'
    }
  ];

  const SYNONYM_CONTRAST_SETS = [
    {
      words: ['big', 'large', 'huge', 'substantial', 'significant'],
      notes: {
        large: 'Trang trọng hơn "big", thường đi với số lượng, quy mô, diện tích (a large number/amount).',
        substantial: 'Học thuật (B2–C1), chỉ mức độ đáng kể, vững chắc về giá trị hoặc khối lượng (substantial progress).',
        significant: 'Nhấn mạnh tầm quan trọng và ý nghĩa tác động chứ không chỉ kích thước vật lý.',
        huge: 'Nhấn mạnh kích thước/mức độ khổng lồ mang sắc thái biểu cảm mạnh.'
      }
    },
    {
      words: ['improve', 'enhance', 'boost', 'upgrade'],
      notes: {
        improve: 'Từ đa dụng nhất để chỉ việc làm cho tốt hơn từ trạng thái chưa tốt.',
        enhance: 'Trang trọng (B2–C1), làm tăng thêm giá trị, vẻ đẹp hoặc chất lượng vốn đã tốt (enhance quality/experience).',
        boost: 'Thúc đẩy tăng vọt nhanh chóng về tinh thần, doanh số hoặc năng lượng (boost confidence/sales).',
        upgrade: 'Nâng cấp lên phiên bản, hạng ghế hoặc thiết bị cao hơn.'
      }
    },
    {
      words: ['important', 'crucial', 'essential', 'vital', 'critical'],
      notes: {
        crucial: 'Mang tính quyết định thành bại ở thời điểm then chốt (a crucial decision).',
        essential: 'Thiết yếu, không thể thiếu để một thứ hoạt động được (essential skills/nutrients).',
        vital: 'Sống còn, tối quan trọng đối với sự tồn tại hoặc thành công.',
        critical: 'Cấp bách hoặc mang tính bước ngoặt (cũng có nghĩa khác là "phê phán").'
      }
    },
    {
      words: ['problem', 'issue', 'challenge', 'dilemma', 'obstacle'],
      notes: {
        issue: 'Nhẹ nhàng, ngoại giao hơn "problem", thường dùng cho chủ đề cần bàn luận/giải quyết.',
        challenge: 'Mang sắc thái tích cực: thử thách khó nhưng tạo động lực vượt qua.',
        dilemma: 'Tình thế tiến thoái lưỡng nan (phải chọn giữa 2 phương án đều khó).',
        obstacle: 'Chướng ngại vật cản đường tiến tới mục tiêu (overcome obstacles).'
      }
    },
    {
      words: ['see', 'look', 'watch', 'observe', 'stare'],
      notes: {
        see: 'Nhìn thấy tự nhiên lọt vào mắt không cần chủ đích.',
        look: 'Chủ động hướng ánh mắt về phía gì đó (đi với giới từ "at").',
        watch: 'Chăm chú theo dõi thứ đang chuyển động/diễn biến trong một khoảng thời gian (watch a movie/game).',
        observe: 'Quan sát kỹ lưỡng, mang tính nghiên cứu hoặc trang trọng.'
      }
    }
  ];

  function inferWordFamily(cleanTerm) {
    const w = String(cleanTerm || '').trim().toLowerCase();
    if (!w || w.includes(' ') || w.length < 4) return [];
    const forms = new Set();
    if (w.endsWith('tion')) {
      const stem = w.slice(0, -3);
      forms.add(`${w} (n)`);
      forms.add(`${stem}e (v)`);
      forms.add(`${w}al (adj)`);
    } else if (w.endsWith('ment')) {
      const base = w.slice(0, -4);
      if (base.length >= 3) {
        forms.add(`${base} (v)`);
        forms.add(`${w} (n)`);
      }
    } else if (w.endsWith('ly') && w.length > 5) {
      const adj = w.slice(0, -2);
      forms.add(`${adj} (adj)`);
      forms.add(`${w} (adv)`);
      forms.add(`${adj}ness (n)`);
    } else if (w.endsWith('ive') && w.length > 5) {
      forms.add(`${w} (adj)`);
      forms.add(`${w}ly (adv)`);
    } else if (w.endsWith('able') || w.endsWith('ible')) {
      forms.add(`${w} (adj)`);
      forms.add(`${w.slice(0, -1)}ly (adv)`);
    } else if (w.endsWith('ity') && w.length > 5) {
      forms.add(`${w} (n)`);
    }
    return Array.from(forms).slice(0, 4);
  }

  function inferGrammarPattern(cleanTerm, posLabel = '', grammarTag = '', lang = 'en') {
    const clean = String(cleanTerm || '').trim();
    const lower = clean.toLowerCase();
    const p = String(posLabel || '').toLowerCase();
    if (lang === 'zh') {
      if (p.includes('động từ') || p.includes('verb')) return `Chủ ngữ + [Thời gian / Nơi chốn] + ${clean} + Tân ngữ`;
      if (p.includes('tính từ') || p.includes('adj')) return `Chủ ngữ + 很 / 非常 + ${clean}  •  ${clean} + 的 + Danh từ`;
      return `Số từ + Lượng từ phù hợp + ${clean}  •  Làm Chủ ngữ / Tân ngữ`;
    }
    if (lang === 'ko') {
      if (p.includes('động từ') || clean.endsWith('다')) return `Chủ ngữ + Tân ngữ(을/를) + ${clean} (chia đuôi -아요/-어요 ở cuối câu)`;
      return `${clean} + 은/는 (Chủ đề) | 이/가 (Chủ ngữ) | 을/를 (Tân ngữ)`;
    }
    if (lang === 'de') {
      if (/^(der|die|das)\s+/i.test(clean) || p.includes('danh từ')) return `${clean} — Danh từ tiếng Đức viết hoa chữ đầu & biến đổi mạo từ theo cách (Nom/Akk/Dat/Gen)`;
      if (p.includes('động từ')) return `Chủ ngữ + ${clean} (chia ở vị trí V2 câu trần thuật hoặc đứng cuối mệnh đề phụ)`;
      return `ist / wirkt + ${clean}  •  ein/der + ${clean}(+đuôi tính từ) + Danh từ`;
    }
    if (lang === 'ja') {
      if (p.includes('động từ')) return `Chủ ngữ + は + Tân ngữ + を + ${clean} (chia thể ます / て / た ở cuối câu)`;
      return `${clean} + は / が / を / に / で — Kết hợp trợ từ theo vai trò trong câu`;
    }
    if (grammarTag === 'Phrasal Verb') {
      const parts = lower.split(/\s+/);
      if (parts.length === 2) {
        return `${parts[0]} + [tân ngữ] + ${parts[1]}  •  ${lower} + Danh từ / Cụm từ`;
      }
      return `${lower} + Danh từ (N) / V-ing (Cụm 3 từ không tách rời)`;
    }
    if (grammarTag === 'Idiom') {
      return `Thành ngữ cố định — dùng nguyên cụm «${lower}» trong câu để giữ đúng nghĩa bóng`;
    }
    if (grammarTag === 'Collocation') {
      return `Cụm kết hợp từ tự nhiên — học trọn cụm «${lower}» thay vì ghép từng từ rời`;
    }
    if (p.includes('động từ') || p.includes('verb')) {
      return `S + ${lower} (+ Tân ngữ / Giới từ phù hợp) — chú ý chia thì theo chủ ngữ`;
    }
    if (p.includes('tính từ') || p.includes('adj')) {
      return `be / seem / become + ${lower}  •  a/an + ${lower} + Danh từ`;
    }
    if (p.includes('trạng từ') || p.includes('adv')) {
      return `${lower} + Tính từ / Động từ  •  Đứng đầu câu bổ nghĩa toàn mệnh đề`;
    }
    return `Danh từ / Cụm từ — đóng vai trò Chủ ngữ hoặc Tân ngữ trong câu`;
  }

  function buildMistakeTip(cleanTerm, posLabel = '', grammarTag = '', lang = 'en') {
    const clean = String(cleanTerm || '').trim();
    const lower = clean.toLowerCase();
    if (lang === 'zh') {
      return {
        wrong: `Đặt trạng ngữ thời gian/địa điểm ra cuối câu hoặc dùng 是 trực tiếp trước tính từ khi ghép với «${clean}».`,
        right: `Đặt Thời gian + 在 + Địa điểm TRƯỚC động từ chính; với danh từ nhớ dùng đúng lượng từ đi kèm «${clean}».`,
        noteVi: 'Trong tiếng Trung, trạng ngữ chỉ thời gian và nơi chốn luôn đứng trước động từ chính (S + Thời gian + Địa điểm + V + O).'
      };
    }
    if (lang === 'ko') {
      return {
        wrong: `Đặt động từ trước tân ngữ theo thói quen tiếng Việt hoặc lược bỏ trợ từ sau «${clean}».`,
        right: `Giữ trật tự S – O – V (động từ/tính từ đứng cuối câu) và gắn đúng trợ từ (은/는, 이/가, 을/를, 에/에서) cho «${clean}».`,
        noteVi: 'Kiểm tra từ có 받침 (phụ âm cuối) hay không trước khi gắn cặp trợ từ tương ứng.'
      };
    }
    if (lang === 'de') {
      return {
        wrong: `Học danh từ tiếng Đức mà bỏ quên giống (der/die/das) hoặc không viết hoa chữ cái đầu danh từ.`,
        right: `Luôn ghi nhớ trọn cụm giống + danh từ (VD: «${clean}») và giữ động từ đã chia ở vị trí số 2 (V2).`,
        noteVi: 'Trong tiếng Đức, MỌI danh từ đều viết hoa chữ cái đầu và mạo từ thay đổi theo 4 cách Nominativ, Akkusativ, Dativ, Genitiv.'
      };
    }
    if (lang === 'ja') {
      return {
        wrong: `Nhầm trợ từ に (điểm đến/thời điểm tĩnh) với で (nơi diễn ra hành động) khi đặt câu với «${clean}».`,
        right: `Xác định rõ trợ từ đi kèm «${clean}» và đặt vị ngữ (ます / です) ở cuối câu.`,
        noteVi: 'Khi tra chữ Kanji như «' + clean + '», hãy lưu ý phân biệt âm On-yomi (ghép từ Hán) và Kun-yomi (đứng độc lập).'
      };
    }
    for (const rule of LEARNER_MISTAKE_RULES) {
      if (rule.match.test(lower)) {
        return {
          wrong: rule.wrong,
          right: rule.right,
          noteVi: rule.noteVi
        };
      }
    }
    if (grammarTag === 'Phrasal Verb') {
      const parts = lower.split(/\s+/);
      if (parts.length === 2) {
        return {
          wrong: `I need to ${parts[0]} ${parts[1]} it right now.`,
          right: `I need to ${parts[0]} it ${parts[1]} right now.`,
          noteVi: 'Với cụm động từ 2 từ có tân ngữ là đại từ (it, them, him, her), hãy đặt đại từ vào GIỮA động từ và tiểu từ; tránh dịch từng chữ rời theo nghĩa đen.'
        };
      }
      return {
        wrong: `Tự ý tách rời hoặc đổi giới từ cuối của «${clean}».`,
        right: `Giữ nguyên cụm 3 từ «${clean}» + Danh từ / V-ing phía sau.`,
        noteVi: 'Cụm động từ 3 từ là khối cố định không tách rời; từ cuối luôn là giới từ nên động từ theo sau phải chia V-ing.'
      };
    }
    if (grammarTag === 'Idiom') {
      return {
        wrong: `Thay đổi từ vựng bên trong thành ngữ «${clean}» hoặc dùng trong văn viết học thuật quá cứng.`,
        right: `Giữ nguyên từng chữ trong «${clean}» (rất ăn điểm Speaking & hội thoại tự nhiên).`,
        noteVi: 'Idiom là cụm cố định bất biến; chỉ cần thay 1 mạo từ hay giới từ cũng làm mất nghĩa bản xứ.'
      };
    }
    const p = String(posLabel || '').toLowerCase();
    if (p.includes('tính từ') || p.includes('adj')) {
      return {
        wrong: `She speaks ${lower} English very ${lower}.`,
        right: `She speaks ${lower} English. / Her English is very ${lower}.`,
        noteVi: 'Tính từ chỉ bổ nghĩa cho Danh từ hoặc đứng sau động từ nối (be, seem, feel, become); khi bổ nghĩa cho động từ thường phải đổi sang Trạng từ (-ly).'
      };
    }
    if (p.includes('động từ') || p.includes('verb')) {
      return {
        wrong: `Quên chia thì quá khứ / ngôi thứ 3 số ít (-s/-es) của động từ «${lower}».`,
        right: `Kiểm tra chủ ngữ số ít/nhiều và tân ngữ hoặc giới từ đi sau «${lower}».`,
        noteVi: 'Khi dùng động từ trong nói & viết, hãy luôn kiểm tra 2 điểm: (1) Thì/ngôi của động từ và (2) Tân ngữ trực tiếp hay cần giới từ đi kèm.'
      };
    }
    return {
      wrong: `Dùng từ đơn «${clean}» đứng trơ trọi không có mạo từ (a/an/the) hoặc cụm từ kết hợp chuẩn.`,
      right: `Học «${clean}» theo cụm Collocation đi kèm ở mục trên để câu nói tự nhiên như người bản xứ.`,
      noteVi: 'Trong tiếng Anh, danh từ đếm được số ít thường cần mạo từ (a/an/the) hoặc từ hạn định (my/their/this) phía trước.'
    };
  }

  function enrichSynonymsWithNuance(cleanTerm, rawSynonyms = []) {
    const lower = String(cleanTerm || '').trim().toLowerCase();
    const results = [];
    const seen = new Set([lower]);
    const matchedSet = SYNONYM_CONTRAST_SETS.find((s) => s.words.includes(lower));
    if (matchedSet) {
      for (const w of matchedSet.words) {
        if (w !== lower && !seen.has(w)) {
          seen.add(w);
          results.push({
            word: w,
            diffVi: matchedSet.notes[w] || 'Cùng trường nghĩa nhưng dùng trong ngữ cảnh sắc thái khác nhẹ.'
          });
        }
      }
    }
    for (const syn of rawSynonyms) {
      const sWord = String(typeof syn === 'string' ? syn : syn?.word || '').trim();
      if (!sWord || seen.has(sWord.toLowerCase())) continue;
      seen.add(sWord.toLowerCase());
      if (typeof syn === 'object' && syn.diffVi) {
        results.push({ word: sWord, diffVi: sanitizeVietnameseGloss(syn.diffVi) });
      } else {
        const isFormal = sWord.length >= cleanTerm.length + 3 || /(tion|ment|ance|ence|ate|ize|ify|ous|ive)$/i.test(sWord);
        results.push({
          word: sWord,
          diffVi: isFormal
            ? `Trang trọng / học thuật hơn «${cleanTerm}», phù hợp văn viết hoặc bài luận.`
            : sWord.includes(' ')
            ? `Cách diễn đạt theo cụm tự nhiên trong giao tiếp thay thế cho «${cleanTerm}».`
            : `Gần nghĩa với «${cleanTerm}» nhưng có thể khác giới từ hoặc sắc thái nhấn mạnh tùy câu.`
        });
      }
      if (results.length >= 4) break;
    }
    return results.slice(0, 4);
  }

  function extractSingleCleanSentence(textBlock, focusWord) {
    const raw = String(textBlock || '').replace(/\s+/g, ' ').trim();
    if (!raw) return '';
    if (raw.length <= 155) return raw;
    const sentences = raw.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [raw];
    const lowW = String(focusWord || '').trim().toLowerCase();
    const hit = sentences.find((s) => lowW && s.toLowerCase().includes(lowW));
    const chosen = (hit || sentences[0] || '').trim();
    return chosen.length <= 185 ? chosen : '';
  }

  function synthesizeLocalDeepProfile({
    word,
    lang = '',
    translatedText = '',
    phonetic = '',
    pos = '',
    grammarTag = 'Vocabulary',
    cefrLevel = 'B1',
    rankedGroups = [],
    examples = [],
    collocations = [],
    synonyms = [],
    antonyms = [],
    englishDefinition = '',
    context = '',
    contextTranslated = '',
    didYouMean = ''
  }) {
    const clean = String(word || '').trim();
    const effLang = detectWordLanguage(clean, lang || 'en');
    const lower = clean.toLowerCase();
    const curated = effLang === 'en' ? CURATED_DEEP_LEXICON[lower] : null;
    const localInstant = lookupLocalInstantLexicon(clean, effLang);
    const packHit = root.TeleCore?.VocabPacks?.lookupCuratedWord?.(clean, effLang) || (localInstant ? {
      translation: localInstant.meaning,
      cefrLevel: localInstant.cefrLevel,
      phonetic: localInstant.phonetic,
      grammarTag: localInstant.pos,
      context: localInstant.example,
      contextVi: localInstant.exampleVi
    } : null);
    const nonEchoIncoming = isEchoedUntranslated(translatedText, clean, 'vi') ? '' : translatedText;
    const cleanTrans = sanitizeVietnameseGloss(nonEchoIncoming || localInstant?.meaning || packHit?.translation || '') || '';
    const defaultBadgeByLang = { en: 'B1', zh: 'HSK 3', ko: 'TOPIK 2', de: 'B1', ja: 'JLPT N4' };
    const finalCefr = curated?.cefrLevel || packHit?.cefrLevel || (effLang === 'en' ? cefrLevel : (cefrLevel && !/^(A1|A2|B1|B2|C1|C2)$/.test(cefrLevel) || effLang === 'de' ? cefrLevel : defaultBadgeByLang[effLang])) || defaultBadgeByLang[effLang] || 'B1';
    const cefrMeta = CEFR_DESCRIPTIONS[finalCefr] || { band: `${finalCefr} • Trọng tâm`, register: 'Từ vựng giao tiếp & học thuật thông dụng', tone: 'blue' };
    const sanitizedGroups = (rankedGroups || []).map((g) => ({
      ...g,
      pos: sanitizeVietnameseGloss(g.pos || 'Từ vựng'),
      meanings: cleanAndRankMeaningsList(g.meanings || [], cleanTrans)
    })).filter((g) => g.meanings.length > 0);

    const posRoles = sanitizedGroups.length > 0
      ? sanitizedGroups.map((g) => `${g.pos}: ${(g.meanings || []).slice(0, 3).join(', ')}`)
      : pos
      ? [`${pos}: ${cleanTrans}`]
      : [`${packHit?.grammarTag || grammarTag}: ${cleanTrans}`];

    const finalExamples = [];
    if (curated?.examples?.length) {
      finalExamples.push(...curated.examples);
    } else if (localInstant?.example) {
      finalExamples.push({ en: localInstant.example, vi: localInstant.exampleVi || '' });
    } else if (packHit?.context) {
      finalExamples.push({ en: packHit.context, vi: packHit.contextVi || '' });
    }
    for (const ex of examples) {
      if (ex?.en && ex.en.length <= 190 && !finalExamples.some((e) => e.en.toLowerCase() === ex.en.toLowerCase())) {
        finalExamples.push({ en: ex.en, vi: sanitizeVietnameseGloss(ex.vi || '') });
      }
      if (finalExamples.length >= 3) break;
    }

    const cleanSingleCtx = extractSingleCleanSentence(context, clean);
    const isCjk = effLang === 'zh' || effLang === 'ja';
    const ctxValidLen = isCjk ? (cleanSingleCtx.length >= 6 && cleanSingleCtx.length <= 95) : (cleanSingleCtx.split(/\s+/).length >= 4 && cleanSingleCtx.split(/\s+/).length <= 28);
    if (
      cleanSingleCtx &&
      cleanSingleCtx.toLowerCase() !== lower &&
      ctxValidLen &&
      finalExamples.length < 3
    ) {
      if (!finalExamples.some((e) => e.en.toLowerCase() === cleanSingleCtx.toLowerCase())) {
        finalExamples.unshift({
          en: cleanSingleCtx,
          vi: cleanSingleCtx === String(context || '').trim() ? sanitizeVietnameseGloss(contextTranslated || '') : ''
        });
      }
    }

    if (finalExamples.length === 0) {
      if (effLang === 'zh') {
        finalExamples.push({ en: `我们在日常交流中经常使用“${clean}”来表达清楚的意思。`, vi: `Chúng ta thường dùng «${clean}» (${cleanTrans}) trong giao tiếp hàng ngày để diễn đạt rõ ý.` });
      } else if (effLang === 'ko') {
        finalExamples.push({ en: `일상 대화에서 '${clean}' 표현을 자연스럽게 사용해 보세요.`, vi: `Hãy thử sử dụng tự nhiên biểu hiện «${clean}» (${cleanTrans}) trong hội thoại hàng ngày.` });
      } else if (effLang === 'de') {
        finalExamples.push({ en: `Im Alltag verwenden wir „${clean}“, um Gedanken klar auszudrücken.`, vi: `Trong đời sống hàng ngày, chúng ta dùng «${clean}» (${cleanTrans}) để diễn đạt ý rõ ràng.` });
      } else if (effLang === 'ja') {
        finalExamples.push({ en: `日常の会話で「${clean}」を自然に使ってみましょう。`, vi: `Hãy thử dùng tự nhiên từ «${clean}» (${cleanTrans}) trong hội thoại thường ngày.` });
      } else {
        finalExamples.push({
          en: `Knowing how to use "${clean}" naturally makes everyday English much clearer.`,
          vi: `Nắm vững cách dùng «${clean}» (${cleanTrans}) giúp tiếng Anh giao tiếp hàng ngày rõ ràng hơn nhiều.`
        });
      }
    }

    const defaultCollocByLang = {
      en: { phrase: `use "${clean}" naturally`, meaning: `dùng «${clean}» tự nhiên đúng ngữ cảnh` },
      zh: { phrase: `灵活运用${clean}`, meaning: `vận dụng linh hoạt «${clean}» trong câu` },
      ko: { phrase: `${clean} 표현을 쓰다`, meaning: `dùng biểu hiện «${clean}» tự nhiên` },
      de: { phrase: `${clean} im Alltag nutzen`, meaning: `dùng «${clean}» trong giao tiếp hàng ngày` },
      ja: { phrase: `${clean}を自然に使う`, meaning: `dùng «${clean}» một cách tự nhiên` }
    };

    const finalCollocations = curated?.collocations?.length
      ? curated.collocations
      : localInstant?.collocations?.length
      ? localInstant.collocations
      : collocations.length > 0
      ? collocations.slice(0, 5).map((c) => ({ phrase: c.phrase, meaning: sanitizeVietnameseGloss(c.meaning || '') }))
      : [defaultCollocByLang[effLang] || defaultCollocByLang.en];

    const finalSynonyms = curated?.synonyms?.length
      ? curated.synonyms
      : enrichSynonymsWithNuance(clean, synonyms);

    const finalFamily = curated?.wordFamily?.length
      ? curated.wordFamily
      : localInstant?.family?.length
      ? localInstant.family
      : (effLang === 'en' ? inferWordFamily(clean) : []);

    const primaryPosLabel = normalizePosLabelVi(sanitizeVietnameseGloss(curated?.posSummary || localInstant?.pos || packHit?.grammarTag || pos || sanitizedGroups[0]?.pos || grammarTag || 'Từ vựng'));
    const finalMistake = curated?.commonMistake || localInstant?.mistake || buildMistakeTip(clean, primaryPosLabel, grammarTag, effLang);

    return {
      ok: true,
      word: clean,
      lang: effLang,
      didYouMean: effLang === 'en' ? (didYouMean || '') : '',
      translatedText: cleanTrans,
      phonetic: phonetic || localInstant?.phonetic || packHit?.phonetic || (root.TeleCore?.DictationStudio?.resolveWordPhoneticSync?.(clean, effLang) || ''),
      cefrLevel: finalCefr,
      cefrBandLabel: cefrMeta.band,
      registerVi: curated?.registerVi || cefrMeta.register,
      posSummary: primaryPosLabel,
      posRoles,
      rankedGroups: sanitizedGroups,
      englishDefinition: effLang === 'en' ? (englishDefinition || '') : '',
      grammarPattern: curated?.grammarPattern || inferGrammarPattern(clean, primaryPosLabel, grammarTag, effLang),
      wordFamily: finalFamily,
      examples: finalExamples.slice(0, 3),
      collocations: finalCollocations.slice(0, 5),
      synonyms: finalSynonyms,
      antonyms: (antonyms || []).slice(0, 4),
      commonMistake: finalMistake
    };
  }

  function createDeepDetailDom(profile, { onSpeak, onLookupWord } = {}) {
    const mk = (tag, cls, text) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined && text !== null) n.textContent = String(text);
      return n;
    };
    const wrap = mk('div', 'tele-deep-dict-panel');

    const secMeta = mk('div', 'tele-dd-section');
    const metaTitle = mk('div', 'tele-dd-sec-title', '1. Cấp độ, Loại từ & Cấu trúc dùng');
    const metaGrid = mk('div', 'tele-dd-meta-box');
    const lvlLine = mk('div', 'tele-dd-kv');
    lvlLine.append(mk('strong', '', 'Cấp độ: '), mk('span', '', `${profile.cefrBandLabel || profile.cefrLevel} — ${profile.registerVi || ''}`));
    const posLine = mk('div', 'tele-dd-kv');
    posLine.append(mk('strong', '', 'Loại từ: '), mk('span', '', profile.posSummary || 'Từ vựng'));
    const patLine = mk('div', 'tele-dd-kv');
    patLine.append(mk('strong', '', 'Công thức: '), mk('code', 'tele-dd-pattern', profile.grammarPattern || ''));
    metaGrid.append(lvlLine, posLine, patLine);

    if (profile.englishDefinition) {
      const defLine = mk('div', 'tele-dd-kv');
      defLine.append(mk('strong', '', profile.lang && profile.lang !== 'en' ? 'Định nghĩa gốc: ' : 'Định nghĩa Anh–Anh: '), mk('span', '', profile.englishDefinition));
      metaGrid.appendChild(defLine);
    }
    if (Array.isArray(profile.wordFamily) && profile.wordFamily.length > 0) {
      const famLine = mk('div', 'tele-dd-kv');
      famLine.append(mk('strong', '', 'Họ từ (Word Family): '), mk('span', '', profile.wordFamily.join('  •  ')));
      metaGrid.appendChild(famLine);
    }
    secMeta.append(metaTitle, metaGrid);
    wrap.appendChild(secMeta);

    if (Array.isArray(profile.examples) && profile.examples.length > 0) {
      const secEx = mk('div', 'tele-dd-section');
      secEx.appendChild(mk('div', 'tele-dd-sec-title', '2. Ví dụ song ngữ thực tế'));
      const exList = mk('div', 'tele-dd-list');
      profile.examples.forEach((ex) => {
        const item = mk('div', 'tele-dd-ex-card');
        const topEn = mk('div', 'tele-dd-ex-en');
        topEn.appendChild(mk('span', '', `“${ex.en}”`));
        {
          const spk = mk('button', 'tele-dd-mini-btn', '🔊');
          spk.type = 'button';
          spk.title = 'Nghe câu ví dụ (Neural TTS)';
          spk.addEventListener('click', (e) => {
            e.stopPropagation();
            if (root.TeleCore?.VoiceStudio?.speakUnified) {
              root.TeleCore.VoiceStudio.speakUnified({
                text: ex.en,
                lang: profile.lang || 'en',
                mode: 'sentence',
                allowHumanDictWord: false
              });
            } else if (typeof onSpeak === 'function') {
              onSpeak(ex.en, profile.lang || 'en');
            }
          });
          topEn.appendChild(spk);
        }
        item.appendChild(topEn);
        if (ex.vi) {
          item.appendChild(mk('div', 'tele-dd-ex-vi', `→ ${ex.vi}`));
        }
        exList.appendChild(item);
      });
      secEx.appendChild(exList);
      wrap.appendChild(secEx);
    }

    if (Array.isArray(profile.collocations) && profile.collocations.length > 0) {
      const secCol = mk('div', 'tele-dd-section');
      secCol.appendChild(mk('div', 'tele-dd-sec-title', '3. Cụm từ thường gặp (Collocations)'));
      const colGrid = mk('div', 'tele-dd-colloc-list');
      profile.collocations.forEach((c) => {
        const chip = mk('div', 'tele-dd-colloc-item');
        const pBtn = mk('button', 'tele-dd-colloc-term', c.phrase);
        pBtn.type = 'button';
        pBtn.title = 'Bấm để tra cụm này';
        pBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof onLookupWord === 'function') onLookupWord(c.phrase);
          else if (root.TeleCore?.VoiceStudio?.speakUnified) {
            root.TeleCore.VoiceStudio.speakUnified({ text: c.phrase, lang: profile.lang || 'en', mode: 'sentence' });
          } else if (typeof onSpeak === 'function') onSpeak(c.phrase);
        });
        const colSpk = mk('button', 'tele-dd-mini-btn', '🔊');
        colSpk.type = 'button';
        colSpk.title = 'Nghe cụm từ (Neural TTS)';
        colSpk.addEventListener('click', (e) => {
          e.stopPropagation();
          if (root.TeleCore?.VoiceStudio?.speakUnified) {
            root.TeleCore.VoiceStudio.speakUnified({ text: c.phrase, lang: profile.lang || 'en', mode: 'sentence' });
          } else if (typeof onSpeak === 'function') {
            onSpeak(c.phrase, profile.lang || 'en');
          }
        });
        chip.append(pBtn, colSpk, mk('span', 'tele-dd-colloc-vi', c.meaning ? `— ${c.meaning}` : ''));
        colGrid.appendChild(chip);
      });
      secCol.appendChild(colGrid);
      wrap.appendChild(secCol);
    }

    if ((Array.isArray(profile.synonyms) && profile.synonyms.length > 0) || (Array.isArray(profile.antonyms) && profile.antonyms.length > 0)) {
      const secSyn = mk('div', 'tele-dd-section');
      secSyn.appendChild(mk('div', 'tele-dd-sec-title', '4. Từ đồng nghĩa & Khác biệt sắc thái'));
      const synList = mk('div', 'tele-dd-list');
      (profile.synonyms || []).forEach((s) => {
        const row = mk('div', 'tele-dd-syn-row');
        const wChip = mk('button', 'tele-dd-syn-chip', s.word);
        wChip.type = 'button';
        wChip.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof onLookupWord === 'function') onLookupWord(s.word);
        });
        row.append(wChip, mk('span', 'tele-dd-syn-diff', s.diffVi || ''));
        synList.appendChild(row);
      });
      if (Array.isArray(profile.antonyms) && profile.antonyms.length > 0) {
        const antRow = mk('div', 'tele-dd-kv');
        antRow.style.marginTop = '4px';
        antRow.append(mk('strong', '', 'Trái nghĩa: '), mk('span', '', profile.antonyms.join(', ')));
        synList.appendChild(antRow);
      }
      secSyn.appendChild(synList);
      wrap.appendChild(secSyn);
    }

    if (profile.commonMistake) {
      const secErr = mk('div', 'tele-dd-section');
      secErr.appendChild(mk('div', 'tele-dd-sec-title', '5. Lỗi sai phổ biến cần tránh'));
      const errBox = mk('div', 'tele-dd-mistake-box');
      if (profile.commonMistake.wrong) {
        errBox.appendChild(mk('div', 'tele-dd-wrong', `✗ Sai: ${profile.commonMistake.wrong}`));
      }
      if (profile.commonMistake.right) {
        errBox.appendChild(mk('div', 'tele-dd-right', `✓ Đúng: ${profile.commonMistake.right}`));
      }
      if (profile.commonMistake.noteVi) {
        errBox.appendChild(mk('div', 'tele-dd-note', `💡 ${profile.commonMistake.noteVi}`));
      }
      secErr.appendChild(errBox);
      wrap.appendChild(secErr);
    }

    return wrap;
  }

  function buildSystemPromptDeepLexicon(langNameVi = 'Tiếng Anh') {
    return `Bạn là Chuyên gia Từ điển ${langNameVi}–Việt cao cấp của "Tele Language".
Dựa trên từ/cụm từ mục tiêu ("Target Word/Phrase") và câu ngữ cảnh ("Context Sentence"), hãy trả về JSON phân tích chính xác cho người Việt học ${langNameVi}.
QUY TẮC BẮT BUỘC:
1. Ưu tiên nghĩa phổ biến, tự nhiên, thông dụng nhất trong đời sống hiện đại lên đầu tiên ("primaryMeaning").
2. CHỈ phân tích đúng từ/cụm từ mục tiêu, KHÔNG dịch cả câu ngữ cảnh vào nghĩa của từ.
3. Kiểm tra kỹ chính tả tiếng Việt chuẩn NFC, tự nhiên, không lỗi từ vựng.
4. Tất cả câu ví dụ ("examples.en"), cụm kết hợp từ ("collocations.phrase"), từ đồng nghĩa ("synonyms.word") PHẢI viết bằng đúng ${langNameVi} (TUYỆT ĐỐI KHÔNG trộn tiếng Anh nếu đang tra từ ngôn ngữ khác).
CHỈ trả về JSON hợp lệ (không dùng markdown fence):
{
  "primaryMeaning": "nghĩa tiếng Việt phổ biến, tự nhiên nhất trong ngữ cảnh này",
  "didYouMean": "",
  "cefrLevel": "A1..C2 hoặc HSK 1..6 / TOPIK 1..6 / JLPT N5..N1",
  "registerVi": "Ngữ vực & mức độ phổ biến (ngắn gọn 1 dòng tiếng Việt)",
  "posSummary": "Loại từ chi tiết bằng tiếng Việt",
  "posGroups": [
    {"pos": "Loại từ", "meanings": ["nghĩa thông dụng 1", "nghĩa phụ 2"]}
  ],
  "grammarPattern": "Công thức cấu trúc đi kèm trong ${langNameVi}",
  "wordFamily": [],
  "examples": [
    {"en": "Câu ví dụ tự nhiên 1 bằng ${langNameVi}.", "vi": "Bản dịch tiếng Việt tự nhiên 1."},
    {"en": "Câu ví dụ tự nhiên 2 bằng ${langNameVi}.", "vi": "Bản dịch tiếng Việt tự nhiên 2."}
  ],
  "collocations": [
    {"phrase": "cụm từ kết hợp 1 bằng ${langNameVi}", "meaning": "nghĩa tiếng Việt"},
    {"phrase": "cụm từ kết hợp 2 bằng ${langNameVi}", "meaning": "nghĩa tiếng Việt"}
  ],
  "synonyms": [
    {"word": "từ gần nghĩa bằng ${langNameVi}", "diffVi": "Điểm khác biệt sắc thái/ngữ cảnh so với từ gốc"}
  ],
  "antonyms": [],
  "commonMistake": {
    "wrong": "Câu hoặc lỗi sai người Việt hay mắc",
    "right": "Câu hoặc cách dùng chuẩn tự nhiên",
    "noteVi": "Giải thích ngắn gọn 1 câu vì sao sai"
  }
}`;
  }

  const SYSTEM_PROMPT_DEEP_LEXICON = buildSystemPromptDeepLexicon('Tiếng Anh');

  const apiObj = {
    MULTILANG_CORE_LEXICON,
    lookupMultilangCoreEntry,
    CEFR_DESCRIPTIONS,
    EVERYDAY_CORE_VI_LEXICON,
    CURATED_DEEP_LEXICON,
    SYSTEM_PROMPT_DEEP_LEXICON,
    buildSystemPromptDeepLexicon,
    detectWordLanguage,
    sanitizeVietnameseGloss,
    cleanAndRankMeaningsList,
    resolveEverydayOverride,
    suggestSpellingFix,
    extractSingleCleanSentence,
    synthesizeLocalDeepProfile,
    CORE_FUNCTION_AND_PRONOUN_LEXICON,
    normalizePosLabelVi,
    lookupLocalInstantLexicon,
    isEchoedUntranslated,
    createDeepDetailDom
  };

  root.TeleCore.DeepDict = apiObj;
  root.TeleCore.DeepDictionary = apiObj;
})();
