/*! Tele Language v6.0.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__VOCAB_MASTERY_STUDIO_LOADED__) return;
  root.TeleCore.__VOCAB_MASTERY_STUDIO_LOADED__ = true;

  const STORAGE_KEYS = Object.freeze({
    MASTERY_STATS: 'teleVocabMasteryStatsV1',
    CUSTOM_SETS: 'telePersonalVocabSetsV1',
    SAVED_SENTENCES: 'teleVocabSavedSentencesV1',
    STUDIO_PREFS: 'teleVocabStudioPrefsV1'
  });

  const LESSON_CHUNK_SIZE = 25;
  const PASTEL_TONES = ['mint', 'sky', 'cream', 'lavender', 'peach'];

  const HTML_ENTITY_MAP = Object.freeze({
    '&ldquo;': '“', '&rdquo;': '”', '&lsquo;': '‘', '&rsquo;': '’',
    '&quot;': '"', '&apos;': "'", '&#39;': "'", '&#x27;': "'",
    '&amp;': '&', '&lt;': '<', '&gt;': '>', '&nbsp;': ' ',
    '&ndash;': '–', '&mdash;': '—', '&hellip;': '…'
  });

  function decodeHtmlEntitiesClean(rawText) {
    if (rawText === null || rawText === undefined) return '';
    let s = String(rawText);
    s = s.replace(/&(?:ldquo|rdquo|lsquo|rsquo|quot|apos|amp|lt|gt|nbsp|ndash|mdash|hellip|#39|#x27);/gi, (m) => {
      const low = m.toLowerCase();
      return HTML_ENTITY_MAP[low] !== undefined ? HTML_ENTITY_MAP[low] : m;
    });
    s = s.replace(/&#(\d+);/g, (_, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) && code > 0 && code < 0x10ffff ? String.fromCodePoint(code) : _;
    });
    s = s.replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 && code < 0x10ffff ? String.fromCodePoint(code) : _;
    });
    return s.replace(/[ \t]+\n/g, '\n').replace(/^\n+|\n+$/g, '');
  }

  function isImeComposing(ev) {
    return Boolean(ev && (ev.isComposing || ev.keyCode === 229));
  }

  function safeWord(item) {
    if (!item || typeof item !== 'object') return '';
    return decodeHtmlEntitiesClean(item.word ?? item.term ?? item.phrase ?? '').trim();
  }

  function safeMeaning(item) {
    if (!item || typeof item !== 'object') return '';
    return decodeHtmlEntitiesClean(item.translation ?? item.meaning ?? item.vi ?? '').trim();
  }

  function safeLower(val) {
    return String(val ?? '').trim().toLowerCase();
  }

  const SPEECH_RECOG_LOCALE = Object.freeze({
    en: 'en-US',
    de: 'de-DE',
    zh: 'zh-CN',
    ko: 'ko-KR',
    ja: 'ja-JP'
  });

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'className') node.className = String(v);
      else if (k === 'text') node.textContent = decodeHtmlEntitiesClean(v);
      else if (k === 'value') node.value = String(v);
      else if (k === 'checked') node.checked = Boolean(v);
      else if (k === 'disabled') node.disabled = Boolean(v);
      else if (k === 'style') node.setAttribute('style', String(v));
      else if (k.startsWith('on') && typeof v === 'function') {
        node.addEventListener(k.slice(2).toLowerCase(), v);
      } else if (v === true) {
        node.setAttribute(k, '');
      } else {
        node.setAttribute(k, String(v));
      }
    }
    const appendItem = (c) => {
      if (c === null || c === undefined || typeof c === 'boolean' || c === '') return;
      if (Array.isArray(c)) {
        c.forEach(appendItem);
      } else if (c instanceof Node) {
        node.appendChild(c);
      } else {
        node.appendChild(document.createTextNode(decodeHtmlEntitiesClean(c)));
      }
    };
    appendItem(children);
    return node;
  }

  // Curated high-signal Collocations, Bilingual Examples & Anti-Vietlish Usage Notes across 5 languages
  const CURATED_PEDAGOGY_DB = Object.freeze({
    en: {
      family: { ipa: '/ˈfæm.əl.i/', colloc: 'come from a close-knit family', ex: 'I come from a close-knit family of four.', exVi: 'Tôi xuất thân từ một gia đình gắn bó gồm bốn người.', note: 'Khi nói về quy mô gia đình đông/ít người, dùng "a big / large / small family" (không dùng "crowded family").' },
      parents: { ipa: '/ˈper.ənts/', colloc: 'supportive parents', ex: 'My parents always encourage me to learn new skills.', exVi: 'Bố mẹ tôi luôn khuyến khích tôi học các kỹ năng mới.', note: 'Chỉ cả bố lẫn mẹ bắt buộc có -s ("parents"); "a parent" chỉ 1 người (cha hoặc mẹ).' },
      parent: { ipa: '/ˈper.ənt/', colloc: 'single parent / parent-teacher meeting', ex: 'Every parent wants a safe environment for their children.', exVi: 'Mỗi bậc phụ huynh đều muốn môi trường an toàn cho con cái.', note: 'Số ít "parent" chỉ cha HOẶC mẹ; muốn nói "bố mẹ" nói chung phải dùng số nhiều "parents".' },
      brother: { ipa: '/ˈbrʌð.ər/', colloc: 'older / younger brother', ex: 'My older brother works as a software engineer.', exVi: 'Anh trai tôi làm kỹ sư phần mềm.', note: 'Anh trai là "older / elder brother", em trai là "younger brother" — tuyệt đối không nói "bigger brother".' },
      sister: { ipa: '/ˈsɪs.tər/', colloc: 'older / younger sister', ex: 'She shares everything with her younger sister.', exVi: 'Cô ấy chia sẻ mọi điều với em gái mình.', note: 'Chị gái là "older / elder sister", em gái là "younger sister" (không dùng "small sister").' },
      child: { ipa: '/tʃaɪld/', colloc: 'be an only child', ex: 'Growing up, he was an only child.', exVi: 'Lúc lớn lên, anh ấy là con một trong nhà.', note: 'Con một phải dùng cụm cố định "an only child" (không nói "one child"); số nhiều bất quy tắc là "children".' },
      children: { ipa: '/ˈtʃɪl.drən/', colloc: 'raise children', ex: 'It takes patience and love to raise children.', exVi: 'Nuôi dạy con cái cần rất nhiều sự kiên nhẫn và yêu thương.', note: '"Children" bản thân đã là danh từ số nhiều — tuyệt đối không viết "childrens".' },
      wife: { ipa: '/waɪf/', colloc: 'husband and wife', ex: 'He introduced his wife to the whole team.', exVi: 'Anh ấy đã giới thiệu vợ mình với cả nhóm.', note: 'Số nhiều đổi -fe thành -ves: "wives" (tuyệt đối không viết "wifes").' },
      husband: { ipa: '/ˈhʌz.bənd/', colloc: 'devoted husband', ex: 'Her husband enjoys cooking dinner on weekends.', exVi: 'Chồng cô ấy thích nấu bữa tối vào cuối tuần.', note: 'Từ trung tính chỉ vợ/chồng không phân biệt giới tính trong văn bản trang trọng là "spouse".' },
      relative: { ipa: '/ˈrel.ə.tɪv/', colloc: 'close / distant relatives', ex: 'We visit our relatives during the Lunar New Year.', exVi: 'Chúng tôi đi thăm họ hàng vào dịp Tết Nguyên đán.', note: 'Khi nói "họ hàng" nói chung trong gia đình, luôn ưu tiên dùng dạng số nhiều "relatives".' },
      cousin: { ipa: '/ˈkʌz.ən/', colloc: 'first cousin', ex: 'My cousin and I grew up in the same coastal city.', exVi: 'Anh họ tôi và tôi cùng lớn lên ở một thành phố biển.', note: '"Cousin" dùng chung cho cả anh/chị/em họ nam lẫn nữ (không nói "brother cousin").' },
      advice: { ipa: '/ədˈvaɪs/', colloc: 'give / follow a piece of advice', ex: 'Let me give you a useful piece of advice.', exVi: 'Để tôi cho bạn một lời khuyên hữu ích nhé.', note: 'Danh từ KHÔNG đếm được: không bao giờ nói "an advice" hay "advices"; động từ tương ứng viết là "advise" (/ədˈvaɪz/).' },
      information: { ipa: '/ˌɪn.fərˈmeɪ.ʃən/', colloc: 'detailed / reliable information', ex: 'Please check the website for further information.', exVi: 'Vui lòng kiểm tra trang web để biết thêm thông tin.', note: 'Danh từ KHÔNG đếm được: tuyệt đối không thêm "-s" ("informations") và không đi với "an".' },
      equipment: { ipa: '/ɪˈkwɪp.mənt/', colloc: 'modern medical equipment', ex: 'The lab invested in new testing equipment.', exVi: 'Phòng thí nghiệm đã đầu tư trang thiết bị kiểm nghiệm mới.', note: 'Danh từ không đếm được — luôn chia động từ số ít và không bao giờ viết "equipments".' },
      furniture: { ipa: '/ˈfɜːr.nɪ.tʃər/', colloc: 'a piece of wooden furniture', ex: 'They bought minimalist furniture for the living room.', exVi: 'Họ đã mua nội thất tối giản cho phòng khách.', note: 'Danh từ không đếm được — không thêm "-s" ("furnitures").' },
      homework: { ipa: '/ˈhoʊm.wɜːrk/', colloc: 'do / finish one’s homework', ex: 'She always finishes her homework before 9 p.m.', exVi: 'Cô ấy luôn hoàn thành bài tập về nhà trước 9 giờ tối.', note: 'Đi với động từ "do homework" (không dùng "make homework") và không đếm được (không có "homeworks").' },
      mistake: { ipa: '/mɪˈsteɪk/', colloc: 'make a mistake / learn from mistakes', ex: 'Never be afraid of making mistakes when speaking.', exVi: 'Đừng bao giờ sợ mắc lỗi khi luyện nói.', note: 'Đi với động từ "make a mistake" (tuyệt đối không dùng "do a mistake").' },
      decision: { ipa: '/dɪˈsɪʒ.ən/', colloc: 'make an informed decision', ex: 'Take time to make an informed decision.', exVi: 'Hãy dành thời gian để đưa ra quyết định sáng suốt.', note: 'Đi với "make a decision" (không dùng "do a decision"); động từ là "decide to V".' },
      deadline: { ipa: '/ˈded.laɪn/', colloc: 'meet / miss a tight deadline', ex: 'Our team worked together to meet a tight deadline.', exVi: 'Nhóm chúng tôi đã phối hợp để kịp hạn chót gấp gáp.', note: 'Kịp hạn chót dùng cụm "meet a deadline"; trễ hạn dùng "miss a deadline".' },
      schedule: { ipa: '/ˈskedʒ.uːl/', colloc: 'ahead of / behind schedule', ex: 'The software release finished two days ahead of schedule.', exVi: 'Đợt phát hành phần mềm hoàn tất sớm hơn lịch trình hai ngày.', note: 'Đúng tiến độ dùng "on schedule", vượt tiến độ "ahead of schedule", chậm tiến độ "behind schedule".' },
      affect: { ipa: '/əˈfekt/', colloc: 'directly affect health / performance', ex: 'Lack of sleep can seriously affect your focus.', exVi: 'Thiếu ngủ có thể ảnh hưởng nghiêm trọng đến sự tập trung của bạn.', note: '"Affect" chủ yếu là ĐỘNG TỪ (tác động đến...); đừng nhầm với danh từ "effect" (have an effect on...).' },
      effect: { ipa: '/ɪˈfekt/', colloc: 'have a positive effect on', ex: 'Daily reading has a lasting effect on writing style.', exVi: 'Đọc sách hàng ngày có tác động lâu dài đến văn phong viết.', note: '"Effect" là DANH TỪ đi trong cụm "have an effect on"; động từ "ảnh hưởng" là "affect".' },
      accept: { ipa: '/əkˈsept/', colloc: 'accept an offer / invitation', ex: 'She happily accepted the job offer.', exVi: 'Cô ấy vui vẻ chấp nhận lời mời làm việc.', note: 'Phân biệt động từ "accept" (chấp nhận) với giới từ "except" (ngoại trừ).' },
      except: { ipa: '/ɪkˈsept/', colloc: 'open every day except Sunday', ex: 'Everyone attended the briefing except Mark.', exVi: 'Mọi người đều dự buổi họp giao ban ngoại trừ Mark.', note: 'Phân biệt "except" (ngoại trừ) với "accept" (đồng ý nhận).' },
      economic: { ipa: '/ˌiː.kəˈnɑː.mɪk/', colloc: 'sustainable economic growth', ex: 'Vietnam has achieved strong economic growth.', exVi: 'Việt Nam đã đạt mức tăng trưởng kinh tế mạnh mẽ.', note: '"Economic" = thuộc nền kinh tế; còn "economical" = tiết kiệm, ít tốn kém (an economical car).' },
      economical: { ipa: '/ˌiː.kəˈnɑː.mɪ.kəl/', colloc: 'economical with time and fuel', ex: 'Hybrid cars are very economical on city roads.', exVi: 'Xe lai điện rất tiết kiệm nhiên liệu trên đường phố.', note: '"Economical" nghĩa là tiết kiệm/kinh tế; không dùng để chỉ "nền kinh tế" (phải dùng "economic").' },
      borrow: { ipa: '/ˈbɑːr.oʊ/', colloc: 'borrow something FROM someone', ex: 'May I borrow a pen from you for a minute?', exVi: 'Tôi có thể mượn bạn cây bút một lát được không?', note: '"Borrow" là ĐI MƯỢN về mình (+ from); còn CHO AI MƯỢN đi ra là "lend" (lend someone something).' },
      lend: { ipa: '/lend/', colloc: 'lend someone a hand / book', ex: 'Could you lend me your dictionary?', exVi: 'Bạn cho tôi mượn cuốn từ điển được không?', note: '"Lend" (quá khứ: lent) là CHO MƯỢN; không nhầm chiều hành động với "borrow" (vay/mượn).' },
      desert: { ipa: '/ˈdez.ərt/', colloc: 'arid Sahara desert', ex: 'Temperatures drop sharply in the desert at night.', exVi: 'Nhiệt độ giảm mạnh trên sa mạc vào ban đêm.', note: '1 chữ "s" ("desert" /ˈdez.ərt/) là sa mạc; 2 chữ "s" ("dessert" /dɪˈzɜːrt/) là món tráng miệng!' },
      dessert: { ipa: '/dɪˈzɜːrt/', colloc: 'have fruit for dessert', ex: 'We ordered mango pudding for dessert.', exVi: 'Chúng tôi gọi bánh pudding xoài làm món tráng miệng.', note: 'Mẹo nhớ: món tráng miệng ngọt ngào luôn muốn ăn thêm nên có 2 chữ "s" ("dessert").' },
      rise: { ipa: '/raɪz/', colloc: 'prices / temperatures rise sharply', ex: 'Living costs tend to rise in major cities.', exVi: 'Chi phí sinh hoạt có xu hướng tăng ở các đô thị lớn.', note: '"Rise" (rose – risen) là nội động từ TỰ TĂNG LÊN (không có tân ngữ theo sau); có tân ngữ phải dùng "raise".' },
      raise: { ipa: '/reɪz/', colloc: 'raise funds / raise a question', ex: 'She raised an important question during the Q&A.', exVi: 'Cô ấy đã nêu lên một câu hỏi quan trọng trong phần hỏi đáp.', note: '"Raise" là ngoại động từ BẮT BUỘC có tân ngữ đi sau (raise your hand, raise salaries).' },
      sensible: { ipa: '/ˈsen.sə.bəl/', colloc: 'a sensible and practical choice', ex: 'Saving an emergency fund is a sensible decision.', exVi: 'Tiết kiệm quỹ dự phòng là một quyết định hợp lý, khôn ngoan.', note: '"Sensible" = hợp lý, biết điều, thực tế (≠ "sensitive" = nhạy cảm, dễ tổn thương).' },
      sensitive: { ipa: '/ˈsen.sə.tɪv/', colloc: 'sensitive to noise / criticism', ex: 'Good leaders are sensitive to their team’s concerns.', exVi: 'Người lãnh đạo giỏi luôn tinh tế trước trăn trở của đội ngũ.', note: '"Sensitive" (+ to) là nhạy cảm; muốn nói "quyết định khôn ngoan/hợp lý" phải dùng "sensible".' }
    },
    zh: {
      '你好': { colloc: '你好，请问... (Xin chào, cho hỏi...)', ex: '你好，请问附近有地铁站吗？', exVi: 'Xin chào, cho hỏi gần đây có ga tàu điện ngầm không?', note: 'Khi chào người lớn tuổi, cấp trên hoặc khách hàng, đổi sang kính ngữ "您好 (nín hǎo)".' },
      '谢谢': { colloc: '非常感谢 / 谢谢你的帮助', ex: '谢谢你耐心地帮我修改句子。', exVi: 'Cảm ơn bạn đã kiên nhẫn giúp tôi sửa câu.', note: 'Tránh nói "谢谢给您" (dịch ghép chữ Việt); chỉ nói "谢谢你 / 谢谢您".' },
      '适合': { colloc: '适合初学者 (phù hợp cho người mới)', ex: '这套学习方法非常适合上班族。', exVi: 'Phương pháp học này rất phù hợp với người đi làm.', note: '"适合" là ĐỘNG TỪ (theo sau có tân ngữ: 适合你); còn "合适" là TÍNH TỪ đứng cuối vị ngữ (很合适).' },
      '合适': { colloc: '大小很合适 (kích cỡ rất vừa vặn)', ex: '这个时间对大家都很合适。', exVi: 'Khung giờ này rất phù hợp cho tất cả mọi người.', note: '"合适" là tính từ KHÔNG mang tân ngữ phía sau (không nói 合适你, phải nói 适合你).' }
    },
    ko: {
      '노력하다': { colloc: '최선을 다해 노력하다 (nỗ lực hết sức)', ex: '매일 조금씩 발음을 교정하려고 노력해요.', exVi: 'Mỗi ngày tôi đều nỗ lực chỉnh sửa phát âm từng chút một.', note: 'Kết hợp rất tự nhiên với cấu trúc "-(으)려고 노력하다" (cố gắng để làm gì).' },
      '다르다': { colloc: '생각이 서로 다르다 (suy nghĩ khác nhau)', ex: '문화마다 인사하는 방식이 조금씩 달라요.', exVi: 'Mỗi nền văn hóa có cách chào hỏi hơi khác nhau một chút.', note: '"다르다" (chia bất quy tắc 르 -> 달라요) là KHÁC NHAU; đừng dùng "틀리다" (bị sai) khi chỉ muốn nói khác biệt!' }
    },
    de: {
      'der Tag': { colloc: 'jeden Tag (mỗi ngày) / eines Tages', ex: 'Jeden Tag lerne ich fünfundzwanzig neue Wörter.', exVi: 'Mỗi ngày tôi học hai mươi lăm từ mới.', note: 'Luôn học danh từ tiếng Đức kèm mạo từ giống đực "der Tag" (số nhiều: die Tage).' },
      'die Zeit': { colloc: 'sich Zeit nehmen (dành thời gian)', ex: 'Man sollte sich Zeit für wichtige Entscheidungen nehmen.', exVi: 'Người ta nên dành thời gian cho những quyết định quan trọng.', note: 'Danh từ giống cái "die Zeit"; đi với giới từ "mit der Zeit" (theo thời gian).' }
    },
    ja: {
      '時間': { colloc: '時間を守る (tuân thủ giờ giấc)', ex: '約束の時間をきちんと守りましょう。', exVi: 'Hãy tuân thủ giờ hẹn một cách nghiêm túc nhé.', note: '"時間 (じかん)" chỉ khoảng thời gian/giờ đồng hồ; khi đếm số tiếng đồng hồ đọc nguyên "〜時間" (không thêm 間 lần nữa).' },
      '友達': { colloc: '親しい友達ができる (kết bạn thân)', ex: '留学中にたくさんの良い友達ができました。', exVi: 'Trong thời gian du học tôi đã có thêm nhiều người bạn tốt.', note: 'Trong văn nói lịch sự có thể thêm お thành "お友達", nhưng khi nói về bạn thân của chính mình với cấp trên thì dùng "友人 (ゆうじん)".' }
    }
  });

  // Confusable Word Duel Pairs across all 5 study languages for Mode 4 (⚔️ Từ dễ nhầm)
  const CONFUSABLE_PAIRS_BANK = Object.freeze({
    en: [
      { a: 'affect', b: 'effect', aVi: 'tác động, ảnh hưởng đến (Động từ)', bVi: 'hiệu quả, sự tác động (Danh từ)', sentence: 'Poor lighting can negatively ____ your eyesight while reading.', sentenceVi: 'Ánh sáng kém có thể ảnh hưởng tiêu cực đến thị lực của bạn khi đọc sách.', answer: 'affect', note: 'Sau "can + trạng từ" cần ĐỘNG TỪ nguyên mẫu -> chọn "affect". Danh từ "effect" dùng trong "have an effect on".' },
      { a: 'effect', b: 'affect', aVi: 'tác động, kết quả (Danh từ)', bVi: 'gây ảnh hưởng đến (Động từ)', sentence: 'Consistent shadowing practice has a remarkable ____ on fluency.', sentenceVi: 'Luyện tập nói nhại đều đặn có tác động vượt trội lên độ trôi chảy.', answer: 'effect', note: 'Sau mạo từ "a + tính từ" và trước giới từ "on" bắt buộc là DANH TỪ -> chọn "effect" (have an effect on).' },
      { a: 'accept', b: 'except', aVi: 'chấp nhận, đồng ý nhận (Động từ)', bVi: 'ngoại trừ (Giới từ)', sentence: 'The library stays open every day ____ public holidays.', sentenceVi: 'Thư viện mở cửa tất cả các ngày ngoại trừ ngày nghỉ lễ.', answer: 'except', note: 'Mang nghĩa loại trừ ("ngoại trừ ngày lễ") -> dùng giới từ "except", không dùng động từ "accept".' },
      { a: 'economic', b: 'economical', aVi: 'thuộc về nền kinh tế (Tính từ)', bVi: 'tiết kiệm, ít tốn kém (Tính từ)', sentence: 'Public transport is a clean and ____ way to commute daily.', sentenceVi: 'Giao thông công cộng là phương thức đi lại sạch sẽ và tiết kiệm hàng ngày.', answer: 'economical', note: 'Chỉ việc tiết kiệm chi phí/nhiên liệu -> dùng "economical"; "economic" chỉ dùng cho kinh tế vĩ mô (economic policy).' },
      { a: 'borrow', b: 'lend', aVi: 'đi mượn về mình (+ from)', bVi: 'cho người khác mượn (+ sb sth)', sentence: 'Could you ____ me your charger for twenty minutes?', sentenceVi: 'Bạn có thể cho tôi mượn cục sạc hai mươi phút được không?', answer: 'lend', note: 'Chủ ngữ "you" trao đồ CHO "me" mượn (lend somebody something) -> chọn "lend". Nếu chủ ngữ là "I" mới dùng "Can I borrow...".' },
      { a: 'rise', b: 'raise', aVi: 'tự tăng lên, mọc lên (Nội động từ)', bVi: 'nâng lên, quyên góp (Ngoại động từ + O)', sentence: 'The charity concert helped ____ funds for rural schools.', sentenceVi: 'Buổi hòa nhạc từ thiện đã giúp gây quỹ cho các trường học vùng sâu.', answer: 'raise', note: 'Phía sau có tân ngữ trực tiếp "funds" -> bắt buộc dùng ngoại động từ "raise" (raise funds). "Rise" không đi kèm tân ngữ.' },
      { a: 'desert', b: 'dessert', aVi: 'sa mạc khô cằn (/ˈdez.ərt/)', bVi: 'món tráng miệng (/dɪˈzɜːrt/)', sentence: 'Would you like warm apple pie for ____ tonight?', sentenceVi: 'Tối nay bạn có muốn dùng bánh táo ấm làm món tráng miệng không?', answer: 'dessert', note: 'Món tráng miệng có 2 chữ "s" ("dessert"); 1 chữ "s" ("desert") là sa mạc.' },
      { a: 'sensible', b: 'sensitive', aVi: 'hợp lý, sáng suốt, thực tế', bVi: 'nhạy cảm, dễ bị tác động', sentence: 'Wearing comfortable walking shoes on a long tour is very ____.', sentenceVi: 'Đi giày đi bộ êm ái trong chuyến tham quan dài là điều rất hợp lý.', answer: 'sensible', note: 'Khen một lựa chọn thực tế, khôn ngoan -> dùng "sensible" (không dùng "sensitive" = nhạy cảm).' },
      { a: 'advice', b: 'advise', aVi: 'lời khuyên (Danh từ không đếm được)', bVi: 'khuyên bảo (Động từ)', sentence: 'Doctors strongly ____ patients to drink enough water daily.', sentenceVi: 'Các bác sĩ đặc biệt khuyên bệnh nhân uống đủ nước mỗi ngày.', answer: 'advise', note: 'Đứng sau chủ ngữ "Doctors" và trạng từ "strongly" cần ĐỘNG TỪ -> chọn "advise" (có chữ s); "advice" (chữ c) là danh từ.' },
      { a: 'complement', b: 'compliment', aVi: 'bổ sung, tôn nhau lên cho hoàn chỉnh', bVi: 'khen ngợi, lời khen tặng', sentence: 'Fresh herbs ____ the rich flavor of the soup perfectly.', sentenceVi: 'Rau thơm tươi làm tôn lên hương vị đậm đà của món súp một cách hoàn hảo.', answer: 'complement', note: '"Complement" (chữ e — complete) là bổ trợ/tôn nhau lên; "compliment" (chữ i) là khen ngợi.' },
      { a: 'quite', b: 'quiet', aVi: 'khá là, hoàn toàn (Trạng từ /kwaɪt/)', bVi: 'yên tĩnh, trầm lặng (Tính từ /ˈkwaɪ.ət/)', sentence: 'Please keep ____ while candidates are taking the listening exam.', sentenceVi: 'Vui lòng giữ yên lặng trong khi thí sinh đang làm bài thi nghe.', answer: 'quiet', note: '"Keep quiet" (/ˈkwaɪ.ət/ — 2 âm tiết) là giữ yên tĩnh; "quite" (/kwaɪt/ — 1 âm tiết) là trạng từ "khá là".' },
      { a: 'lose', b: 'loose', aVi: 'đánh mất, thua cuộc (Động từ /luːz/)', bVi: 'lỏng lẻo, rộng thùng thình (Tính từ /luːs/)', sentence: 'Back up your flashcards to the cloud so you never ____ your progress.', sentenceVi: 'Hãy sao lưu thẻ từ lên đám mây để không bao giờ mất tiến độ học.', answer: 'lose', note: 'Sau "never" cần ĐỘNG TỪ "lose" (1 chữ o); "loose" (2 chữ o) là tính từ "lỏng, rộng".' },
      { a: 'principal', b: 'principle', aVi: 'hiệu trưởng; chủ chốt, chính yếu', bVi: 'nguyên tắc, nguyên lý cốt lõi', sentence: 'Active recall is the core ____ behind long-term memory.', sentenceVi: 'Truy xuất chủ động là nguyên lý cốt lõi đằng sau trí nhớ dài hạn.', answer: 'principle', note: '"Principle" (-le = rule) là nguyên tắc/nguyên lý; "principal" (-pal) là hiệu trưởng hoặc tính từ "chính yếu".' },
      { a: 'adapt', b: 'adopt', aVi: 'thích nghi, điều chỉnh cho phù hợp (+ to)', bVi: 'áp dụng (phương pháp); nhận nuôi', sentence: 'New employees quickly ____ to the flexible hybrid workflow.', sentenceVi: 'Nhân viên mới nhanh chóng thích nghi với quy trình làm việc kết hợp linh hoạt.', answer: 'adapt', note: 'Đi với giới từ "to" mang nghĩa thích nghi -> dùng "adapt to"; "adopt" là thông qua/áp dụng một chính sách mới.' }
    ],
    zh: [
      { a: '适合', b: '合适', aVi: 'phù hợp với... (Động từ + Tân ngữ)', bVi: 'vừa vặn, hợp lý (Tính từ cuối câu)', sentence: '这本双语故事书非常____中级学习者。', sentenceVi: 'Cuốn truyện song ngữ này rất phù hợp với người học trình độ trung cấp.', answer: '适合', note: 'Phía sau có tân ngữ "中级学习者" -> bắt buộc dùng ĐỘNG TỪ "适合" (không dùng tính từ "合适").' },
      { a: '二', b: '两', aVi: 'số 2 (đếm số thứ tự, số điện thoại)', bVi: 'hai (đi trước lượng từ 个/本/次)', sentence: '我们今天已经合并学习了____个单元。', sentenceVi: 'Hôm nay chúng ta đã gộp học hai bài học rồi.', answer: '两', note: 'Đứng trước lượng từ "个" để chỉ số lượng 2 -> bắt buộc dùng "两" (两个), tuyệt đối không dùng "二个".' },
      { a: '不', b: '没', aVi: 'không (phủ định hiện tại/tương lai/ý chí)', bVi: 'chưa, đã không (phủ định sự việc quá khứ/sở hữu)', sentence: '昨天太忙了，我____来得及复习生词。', sentenceVi: 'Hôm qua bận quá nên tôi đã chưa kịp ôn từ mới.', answer: '没', note: 'Phủ định hành động đã không xảy ra trong quá khứ ("昨天" - hôm qua) -> dùng "没" (không dùng "不").' },
      { a: '看', b: '看见', aVi: 'nhìn, xem, đọc (hành động chủ ý)', bVi: 'nhìn thấy (kết quả lọt vào mắt)', sentence: '由于雾太大，我什么也没____。', sentenceVi: 'Do sương mù quá dày nên tôi chẳng nhìn thấy gì cả.', answer: '看见', note: 'Nhấn mạnh KẾT QUẢ có nhìn thấy được hay không -> phải có bổ ngữ kết quả "看见".' }
    ],
    ko: [
      { a: '다르다', b: '틀리다', aVi: 'khác nhau, khác biệt', bVi: 'sai, trật đáp án', sentence: '사람마다 단어를 외우는 방법이 조금씩 ____.', sentenceVi: 'Mỗi người có phương pháp ghi nhớ từ vựng hơi khác nhau một chút.', answer: '다르다', note: 'Chỉ sự khác biệt khách quan giữa người với người -> dùng "다르다" (달라요); "틀리다" chỉ dùng khi làm sai đúng/sai.' },
      { a: '안', b: '못', aVi: 'không làm (do ý muốn chủ quan)', bVi: 'không thể làm (do hoàn cảnh/năng lực)', sentence: '목이 너무 아파서 큰 소리로 읽지 ____했어요.', sentenceVi: 'Vì đau họng quá nên tôi đã không thể đọc to được.', answer: '못', note: 'Có lý do khách quan cản trở ("목이 아파서" - vì đau họng) dù muốn cũng không làm được -> dùng "못".' },
      { a: '가르치다', b: '가리키다', aVi: 'dạy học, hướng dẫn kiến thức', bVi: 'chỉ tay, trỏ vào phương hướng', sentence: '선생님께서 발음 규칙을 친절하게 ____ 주셨어요.', sentenceVi: 'Cô giáo đã tận tình dạy cho chúng tôi quy tắc phát âm.', answer: '가르치다', note: 'Dạy kiến thức/ngôn ngữ là "가르치다"; còn chỉ trỏ hướng đi/đồ vật mới là "가리키다".' }
    ],
    de: [
      { a: 'wissen', b: 'kennen', aVi: 'biết thông tin, sự thật (+ mệnh đề dass/wie/wo)', bVi: 'quen biết người / rành địa điểm (+ Danh từ Akk)', sentence: 'Ich ____ leider nicht, wann der nächste Zug abfährt.', sentenceVi: 'Tiếc là tôi không biết khi nào chuyến tàu tiếp theo khởi hành.', answer: 'weiß', matchAlt: ['wissen', 'weiß'], note: 'Đi với mệnh đề nghi vấn "wann..." (biết một thông tin cụ thể) -> dùng "wissen" (chia ngôi Ich: weiß), không dùng "kennen".' },
      { a: 'seit', b: 'seid', aVi: 'từ khi, suốt từ... (Giới từ + Dativ)', bVi: 'các bạn là (Động từ sein chia ngôi ihr)', sentence: '____ drei Monaten übe ich jeden Abend mit Karteikarten.', sentenceVi: 'Suốt ba tháng nay tối nào tôi cũng luyện thẻ từ vựng.', answer: 'Seit', matchAlt: ['seit'], note: '"Seit" (tận cùng chữ t = Time) là giới từ chỉ mốc/khoảng thời gian; "seid" (chữ d) là động từ to be của ngôi "ihr".' },
      { a: 'kennen', b: 'können', aVi: 'quen biết ai / biết rõ vật gì', bVi: 'có thể, biết làm kỹ năng gì (Modalverb)', sentence: '____ Sie mir bitte diesen Satz noch einmal erklären?', sentenceVi: 'Ngài có thể vui lòng giải thích lại câu này cho tôi một lần nữa được không?', answer: 'Können', matchAlt: ['können'], note: 'Đi kèm động từ nguyên mẫu "erklären" ở cuối câu để diễn tả lời nhờ lịch sự "có thể..." -> dùng động từ khuyết thiếu "können".' }
    ],
    ja: [
      { a: '知る', b: '分かる', aVi: 'biết thông tin từ bên ngoài (thường chia 知っています)', bVi: 'hiểu ra, nắm được bản chất (分かります)', sentence: '説明を聞いて、やっと文法の意味が____ました。', sentenceVi: 'Nghe giải thích xong, cuối cùng tôi đã hiểu ra ý nghĩa ngữ pháp.', answer: '分かり', matchAlt: ['分かる', '分かり', '分かりました'], note: 'Hiểu thấu ý nghĩa/cơ chế bên trong (đi với trợ từ が) -> dùng "分かる (分かりました)"; không dùng "知る".' },
      { a: '上がる', b: '上げる', aVi: 'tự tăng lên (Tự động từ — が上がる)', bVi: 'nâng cái gì lên (Tha động từ — を上げる)', sentence: '毎日練習したおかげで、テストの点数が大きく____ました。', sentenceVi: 'Nhờ luyện tập mỗi ngày nên điểm bài kiểm tra đã tăng lên đáng kể.', answer: '上がり', matchAlt: ['上がる', '上がり', '上がりました'], note: 'Trước chỗ trống là trợ từ chủ ngữ "点数が" (điểm số tự tăng lên) -> dùng TỰ ĐỘNG TỪ "上がる (上がりました)".' },
      { a: '聞く', b: '聴く', aVi: 'nghe thông thường / hỏi thăm', bVi: 'chăm chú lắng nghe (âm nhạc, bài nghe hội thoại)', sentence: 'ヘッドホンでネイティブの発音を集中して____。', sentenceVi: 'Đeo tai nghe chăm chú lắng nghe phát âm của người bản xứ.', answer: '聴く', note: 'Lắng nghe có tập trung cao độ (nhạc, bài luyện nghe phát âm) -> ưu tiên chữ Hán "聴く".' }
    ]
  });

  function stripGermanArticle(word) {
    return String(word || '').replace(/^(der|die|das)\s+/i, '').trim();
  }

  function extractGermanArticle(word) {
    const m = String(word || '').trim().match(/^(der|die|das)\s+(.+)$/i);
    if (!m) return null;
    return { article: m[1].toLowerCase(), noun: m[2].trim() };
  }

  function stripJapaneseReading(word) {
    return String(word || '').replace(/\s*[（(][^）)]+[）)]\s*/g, '').trim();
  }

  function normalizeCompareAnswer(str, lang = 'en') {
    const clean = decodeHtmlEntitiesClean(str)
      .toLowerCase()
      .replace(/[.,!?;:"“”‘’()\[\]«»。、，！？]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (lang === 'de') return stripGermanArticle(clean);
    if (lang === 'ja') return stripJapaneseReading(clean);
    return clean;
  }

  function estimateFallbackEnglishIpa(word) {
    const w = String(word || '').trim().toLowerCase();
    if (!w || w.includes(' ') || !/^[a-z'-]+$/.test(w)) return '';
    const syncHit = root.TeleCore?.DictationStudio?.resolveWordPhoneticSync?.(w, 'en')
      || root.TeleCore?.DeepDict?.lookupLocalInstantLexicon?.(w, 'en')?.phonetic
      || '';
    if (syncHit) return syncHit.startsWith('/') ? syncHit : `/${syncHit}/`;
    return '';
  }

  function synthesizeSmartCollocation(word, posCode, meaningVi, lang = 'en') {
    const clean = String(word || '').trim();
    const p = String(posCode || '').toLowerCase();
    if (lang === 'zh') return `常用搭配：灵活运用「${clean}」`;
    if (lang === 'ko') return `${clean} 표현을 자연스럽게 쓰다`;
    if (lang === 'de') {
      const art = extractGermanArticle(clean);
      return art ? `${art.article} ${art.noun} im Alltag` : `${clean} richtig verwenden`;
    }
    if (lang === 'ja') {
      const base = stripJapaneseReading(clean);
      return `${base}を会話で使う`;
    }
    if (clean.includes(' ')) return clean;
    if (p.includes('v') || p.includes('động')) return `${clean} effectively in practice`;
    if (p.includes('adj') || p.includes('tính')) return `highly ${clean} situation`;
    if (p.includes('adv') || p.includes('trạng')) return `${clean} improve performance`;
    if (p.includes('prep') || p.includes('conj') || p.includes('pron') || p.includes('det')) return `common pattern with "${clean}"`;
    return `key ${clean} in everyday life`;
  }

  function synthesizeSmartBilingualExample(word, posCode, meaningVi, packTitle, lang = 'en') {
    const clean = String(word || '').trim();
    const shortMean = String(meaningVi || '').split(/[,;/]/)[0].replace(/\([^)]*\)/g, '').trim() || meaningVi;
    if (lang === 'zh') {
      return {
        target: `在日常交流中恰当地使用“${clean}”，能让表达更自然。`,
        vi: `Dùng «${clean}» (${shortMean}) đúng lúc trong giao tiếp hàng ngày giúp câu nói tự nhiên hơn.`
      };
    }
    if (lang === 'ko') {
      return {
        target: `실제 대화에서 '${clean}' 표현을 자주 연습해 보세요.`,
        vi: `Hãy luyện dùng thường xuyên biểu hiện «${clean}» (${shortMean}) trong hội thoại thực tế.`
      };
    }
    if (lang === 'de') {
      return {
        target: `Im Alltag begegnet uns der Ausdruck „${clean}“ sehr häufig.`,
        vi: `Trong đời sống hàng ngày, chúng ta bắt gặp từ «${clean}» (${shortMean}) rất thường xuyên.`
      };
    }
    if (lang === 'ja') {
      const base = stripJapaneseReading(clean);
      return {
        target: `毎日の会話で「${base}」を自然に使ってみましょう。`,
        vi: `Hãy thử dùng tự nhiên từ «${base}» (${shortMean}) trong hội thoại mỗi ngày.`
      };
    }
    const p = String(posCode || '').toLowerCase();
    if (p === 'v' || p.includes('verb') || p.includes('động')) {
      return {
        target: `Experienced learners always try to ${clean} step by step in real situations.`,
        vi: `Người học có kinh nghiệm luôn cố gắng ${shortMean} từng bước trong tình huống thực tế.`
      };
    }
    if (p === 'adj' || p.includes('adj') || p.includes('tính')) {
      return {
        target: `Keeping a ${clean} attitude makes daily communication much smoother.`,
        vi: `Giữ thái độ/trạng thái ${shortMean} giúp giao tiếp hàng ngày suôn sẻ hơn nhiều.`
      };
    }
    if (p === 'adv' || p.includes('trạng')) {
      return {
        target: `She handled the project ${clean} and earned everyone’s trust.`,
        vi: `Cô ấy xử lý dự án một cách ${shortMean} và giành được sự tin tưởng của mọi người.`
      };
    }
    return {
      target: `Understanding "${clean}" in real context helps you speak with confidence.`,
      vi: `Hiểu rõ «${clean}» (${shortMean}) trong ngữ cảnh thực tế giúp bạn nói tự tin hơn.`
    };
  }

  function synthesizeSmartUsageNote(word, posLabelVi, meaningVi, lang = 'en') {
    const clean = String(word || '').trim();
    const low = clean.toLowerCase();
    if (lang === 'de') {
      const art = extractGermanArticle(clean);
      if (art) {
        const genderName = art.article === 'der' ? 'giống đực (Maskulinum)' : art.article === 'die' ? 'giống cái (Femininum)' : 'giống trung (Neutrum)';
        return `Danh từ ${genderName} — bắt buộc ghi nhớ liền mạo từ "${art.article} ${art.noun}" và viết hoa chữ cái đầu để chia cách Akkusativ/Dativ không sai.`;
      }
      return `Chú ý vị trí động từ chia ở vị trí số 2 (V2) trong câu trần thuật tiếng Đức khi đặt câu với «${clean}».`;
    }
    if (lang === 'zh') {
      return `Chú ý đúng thanh điệu Pinyin và kết hợp cụm từ (搭配) của «${clean}», tránh ghép từng chữ theo trật tự tiếng Việt.`;
    }
    if (lang === 'ko') {
      return `Lưu ý chọn đúng tiểu từ (은/는, 이/가, 을/를) và đuôi câu lịch sự (-아요/-어요) khi dùng «${clean}».`;
    }
    if (lang === 'ja') {
      return `Lưu ý chọn đúng trợ từ (は / が / を / に / で) đi trước động từ hoặc tính từ khi đặt câu với «${stripJapaneseReading(clean)}».`;
    }
    if (/^(advice|information|equipment|furniture|luggage|baggage|homework|housework|knowledge|progress|research|traffic|weather|news)$/i.test(low)) {
      return `Danh từ KHÔNG đếm được trong tiếng Anh: tuyệt đối không thêm "-s" và không dùng "a/an" trực tiếp phía trước «${clean}».`;
    }
    if (low.includes(' ')) {
      return `Học nguyên khối cụm từ «${clean}» thay vì tách lẻ từng từ để phản xạ nói & viết chuẩn bản xứ.`;
    }
    if (posLabelVi.includes('Động từ')) {
      return `Khi đặt câu với động từ «${clean}», luôn kiểm tra thì của câu, sự hòa hợp chủ ngữ – động từ và giới từ/tân ngữ đi kèm.`;
    }
    if (posLabelVi.includes('Tính từ')) {
      return `Tính từ «${clean}» đứng trước danh từ bổ nghĩa hoặc đứng sau động từ nối (be / seem / become / feel); không tự thêm -s số nhiều.`;
    }
    return `Ghi nhớ «${clean}» gắn liền với cụm Collocation đi kèm để tránh dịch từng chữ (Vietlish) khi nói và viết.`;
  }

  function enrichCardPedagogy(rawItem, lang = 'en') {
    const safeItem = (rawItem && typeof rawItem === 'object') ? rawItem : {};
    const cleanWord = safeWord(safeItem);
    const cleanTrans = safeMeaning(safeItem) || 'Từ vựng trọng tâm';
    const low = safeLower(cleanWord);
    const langDb = CURATED_PEDAGOGY_DB[lang] || {};
    const curated = langDb[cleanWord] || langDb[low] || null;
    const posVi = root.TeleCore?.DeepDict?.normalizePosLabelVi
      ? root.TeleCore.DeepDict.normalizePosLabelVi(safeItem.pos || safeItem.grammarTag || 'Từ vựng')
      : (safeItem.grammarTag === 'Vocabulary' ? 'Từ vựng' : (safeItem.grammarTag || 'Từ vựng'));

    let phonetic = decodeHtmlEntitiesClean(safeItem.phonetic || curated?.ipa || '');
    if (!phonetic && lang === 'en') {
      phonetic = estimateFallbackEnglishIpa(cleanWord);
    }

    const collocation = decodeHtmlEntitiesClean(
      safeItem.collocation ||
      curated?.colloc ||
      synthesizeSmartCollocation(cleanWord, safeItem.pos || posVi, cleanTrans, lang)
    );

    const rawCtx = decodeHtmlEntitiesClean(safeItem.context || '');
    const isGenericBoilerplateCtx = !rawCtx || safeLower(rawCtx) === low || /^every\s+.+\s+plays a meaningful role in building/i.test(rawCtx);
    let exampleTarget = '';
    let exampleVi = '';
    if (curated?.ex) {
      exampleTarget = curated.ex;
      exampleVi = curated.exVi || '';
    } else if (!isGenericBoilerplateCtx) {
      exampleTarget = rawCtx;
      exampleVi = decodeHtmlEntitiesClean(safeItem.contextTranslation || safeItem.contextVi || '');
      if (!exampleVi) {
        const synth = synthesizeSmartBilingualExample(cleanWord, safeItem.pos || posVi, cleanTrans, safeItem.deckName, lang);
        exampleVi = synth.vi;
      }
    } else {
      const synth = synthesizeSmartBilingualExample(cleanWord, safeItem.pos || posVi, cleanTrans, safeItem.deckName, lang);
      exampleTarget = synth.target;
      exampleVi = synth.vi;
    }

    const rawNuance = decodeHtmlEntitiesClean(safeItem.nuanceNote || '');
    const isPackLabelOnly = !rawNuance || /^Thuộc bộ «/i.test(rawNuance);
    const usageNote = curated?.note || (!isPackLabelOnly ? rawNuance : synthesizeSmartUsageNote(cleanWord, posVi, cleanTrans, lang));

    return {
      ...safeItem,
      word: cleanWord,
      translation: cleanTrans,
      phonetic,
      posVi,
      cefrLevel: safeItem.cefrLevel || (lang === 'zh' ? 'HSK 2' : lang === 'ko' ? 'TOPIK 2' : lang === 'ja' ? 'JLPT N4' : 'B1'),
      collocation,
      exampleTarget,
      exampleVi,
      usageNote
    };
  }

  function renderHighlightedSentence(sentence, targetWord) {
    const frag = document.createDocumentFragment();
    const s = String(sentence || '');
    const cleanW = stripJapaneseReading(stripGermanArticle(targetWord)).trim();
    if (!s || !cleanW || cleanW.length < 2) {
      frag.appendChild(document.createTextNode(s));
      return frag;
    }
    const escaped = cleanW.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${escaped}[a-zA-Zäöüß]*)`, 'gi');
    let lastIdx = 0;
    let m;
    while ((m = re.exec(s)) !== null) {
      if (m.index > lastIdx) frag.appendChild(document.createTextNode(s.slice(lastIdx, m.index)));
      frag.appendChild(el('strong', { className: 'vms-hl-word', text: m[1] }));
      lastIdx = m.index + m[1].length;
    }
    if (lastIdx < s.length) frag.appendChild(document.createTextNode(s.slice(lastIdx)));
    return frag;
  }

  function blankOutTargetInSentence(sentence, targetWord) {
    const s = String(sentence || '');
    const cleanW = stripJapaneseReading(stripGermanArticle(targetWord)).trim();
    if (!s || !cleanW) return `________`;
    const escaped = cleanW.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(escaped + '[a-zA-Zäöüß]*', 'i');
    if (re.test(s)) {
      return s.replace(re, '________');
    }
    return `${s} (________)`;
  }

  function blankOutTargetInCollocation(colloc, targetWord) {
    const c = String(colloc || '');
    const cleanW = stripJapaneseReading(stripGermanArticle(targetWord)).trim();
    if (!c || !cleanW) return '____';
    const escaped = cleanW.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(escaped + '[a-zA-Zäöüß]*', 'i');
    if (re.test(c)) return c.replace(re, '____');
    return `${c} → ____`;
  }

  function levenshteinDistance(a, b) {
    const s = String(a || '').toLowerCase();
    const t = String(b || '').toLowerCase();
    const m = s.length;
    const n = t.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = s[i - 1] === t[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  const PACK_GROUPS_DEF = Object.freeze([
    { id: 'personal', icon: '🗂', label: 'Bộ thẻ cá nhân & SM-2' },
    { id: 'level', icon: '📊', label: 'Theo Cấp độ chuẩn' },
    { id: 'academic', icon: '🎓', label: 'Học thuật & Luyện thi' },
    { id: 'business', icon: '💼', label: 'Công sở & TOEIC 600' },
    { id: 'daily', icon: '🏡', label: 'Sinh hoạt hàng ngày' },
    { id: 'situations', icon: '✈️', label: 'Tình huống Thực tế' },
    { id: 'visual', icon: '🖼', label: 'Từ vựng Hình ảnh' }
  ]);

  function classifyPackIntoGroup(pack) {
    const id = String(pack.id || '').toLowerCase();
    if (id.startsWith('core_3000') || id.includes('_core') || id.includes('cefr_')) return 'level';
    if (id.includes('ielts') || id.includes('thpt') || id.includes('_exam_') || id.includes('idioms') || id.includes('study_academic')) return 'academic';
    if (id.includes('toeic') || id.includes('office_business')) return 'business';
    if (id.includes('family') || id.includes('home_daily') || id.includes('food_shopping') || id.includes('health')) return 'daily';
    if (id.includes('travel') || id.includes('school') || id.includes('tech') || id.includes('it_ai') || id.includes('environment') || id.includes('culture')) return 'situations';
    return 'daily';
  }

  function sanitizeItemsList(list) {
    if (!Array.isArray(list)) return [];
    return list.filter((it) => Boolean(safeWord(it)));
  }

  function getCatalogPacksForGroup(lang, groupId, customSets, sm2ScopedList) {
    const cleanSm2 = sanitizeItemsList(sm2ScopedList);
    if (groupId === 'personal') {
      const sets = [
        {
          id: '__sm2_all__',
          isPersonal: true,
          isSm2All: true,
          icon: '🗂',
          title: `Toàn bộ Kho thẻ SM-2 (${cleanSm2.length} thẻ)`,
          shortTitle: 'Kho thẻ SM-2',
          cefrRange: lang.toUpperCase(),
          badge: 'KHO CHÍNH',
          itemsExpanded: cleanSm2
        }
      ];
      (customSets || []).filter((s) => (s.lang || 'en') === lang).forEach((cs) => {
        const cItems = sanitizeItemsList(cs.items);
        sets.push({
          id: cs.id,
          isPersonal: true,
          isCustomSet: true,
          icon: '📒',
          title: `${cs.name} (${cItems.length} từ)`,
          shortTitle: cs.name,
          cefrRange: 'CÁ NHÂN',
          badge: 'BỘ TỰ TẠO',
          itemsExpanded: cItems
        });
      });
      return sets;
    }

    const rawPacks = (root.TeleCore?.VocabPacks?.PACKS_RAW || []).filter((p) => (p.lang || 'en') === lang);
    const expandSafe = (pid) => sanitizeItemsList(root.TeleCore?.VocabPacks?.getExpandedPackItems?.(pid) || []);
    const out = [];

    // Full 6-Level International Progression for all 5 Languages!
    if (groupId === 'level') {
      if (lang === 'en') {
        const master = rawPacks.find((p) => p.id === 'core_3000');
        const allItems = master ? expandSafe('core_3000') : [];
        ['A1', 'A2', 'B1', 'B2'].forEach((lv) => {
          const sub = allItems.filter((it) => String(it.cefrLevel || '').toUpperCase() === lv);
          if (sub.length > 0) {
            out.push({
              id: `core_3000__${lv}`,
              basePackId: 'core_3000',
              icon: '📊',
              title: `Từ vựng Cốt lõi CEFR ${lv} (${sub.length} từ)`,
              shortTitle: `CEFR ${lv}`,
              cefrRange: lv,
              badge: `${Math.ceil(sub.length / LESSON_CHUNK_SIZE)} BÀI`,
              itemsExpanded: sub
            });
          }
        });
        ['en_cefr_c1_core', 'en_cefr_c2_core'].forEach((cid) => {
          const cp = rawPacks.find((p) => p.id === cid);
          if (cp) {
            const cItems = expandSafe(cp.id);
            out.push({
              id: cp.id,
              icon: cp.icon || '🎓',
              title: cp.title,
              shortTitle: cp.shortTitle,
              cefrRange: cp.cefrRange,
              badge: `${Math.ceil(cItems.length / LESSON_CHUNK_SIZE)} BÀI`,
              itemsExpanded: cItems
            });
          }
        });
        if (master) {
          out.push({
            id: 'core_3000',
            icon: master.icon,
            title: master.title,
            shortTitle: master.shortTitle,
            cefrRange: 'A1–C2',
            badge: master.badge,
            itemsExpanded: allItems
          });
        }
        return out;
      }

      // Helper: collect deduplicated words matching a target cefrLevel across all packs of `lang`
      const collectLangWordsByLevel = (levelToken) => {
        const seenW = new Set();
        const gathered = [];
        const normTarget = String(levelToken || '').toUpperCase().replace(/\s+/g, '');
        rawPacks.forEach((rp) => {
          expandSafe(rp.id).forEach((it) => {
            const wLow = safeLower(safeWord(it));
            const itLv = String(it.cefrLevel || '').toUpperCase().replace(/\s+/g, '');
            if (wLow && !seenW.has(wLow) && itLv === normTarget) {
              seenW.add(wLow);
              gathered.push(it);
            }
          });
        });
        return gathered;
      };

      if (lang === 'zh') {
        const specs = [
          { id: 'zh_core_hsk1', lv: 'HSK 1', icon: '🀄', shortTitle: 'Cấp độ HSK 1' },
          { id: 'zh_core_hsk2', lv: 'HSK 2', icon: '🀄', shortTitle: 'Cấp độ HSK 2' },
          { id: 'zh_core_hsk3', lv: 'HSK 3', icon: '🏮', shortTitle: 'Cấp độ HSK 3' },
          { id: 'zh_core_hsk4', lv: 'HSK 4', icon: '🏮', shortTitle: 'Cấp độ HSK 4' },
          { id: 'zh_core_hsk56__HSK5', lv: 'HSK 5', icon: '🐉', shortTitle: 'Cấp độ HSK 5' },
          { id: 'zh_core_hsk56__HSK6', lv: 'HSK 6', icon: '🐉', shortTitle: 'Cấp độ HSK 6' }
        ];
        specs.forEach((sp) => {
          const sub = collectLangWordsByLevel(sp.lv);
          if (sub.length) {
            out.push({ id: sp.id, basePackId: 'zh_core_common', icon: sp.icon, title: `Từ vựng Chuẩn ${sp.lv} (${sub.length} từ)`, shortTitle: sp.shortTitle, cefrRange: sp.lv, badge: sp.lv, itemsExpanded: sub });
          }
        });
        ['zh_core_common', 'zh_core_inter_adv'].forEach((pid) => {
          const p = rawPacks.find((x) => x.id === pid);
          if (p) out.push({ id: p.id, icon: p.icon || '🀄', title: p.title, shortTitle: p.shortTitle, cefrRange: p.cefrRange, badge: p.badge, itemsExpanded: expandSafe(p.id) });
        });
        return out;
      }

      if (lang === 'ko') {
        const specs = [
          { id: 'ko_core_topik1', lv: 'TOPIK 1', icon: '🇰🇷', shortTitle: 'Cấp độ TOPIK 1' },
          { id: 'ko_core_topik2', lv: 'TOPIK 2', icon: '🇰🇷', shortTitle: 'Cấp độ TOPIK 2' },
          { id: 'ko_core_topik3', lv: 'TOPIK 3', icon: '🎐', shortTitle: 'Cấp độ TOPIK 3' },
          { id: 'ko_core_topik4', lv: 'TOPIK 4', icon: '🎐', shortTitle: 'Cấp độ TOPIK 4' },
          { id: 'ko_core_topik56__T5', lv: 'TOPIK 5', icon: '🏆', shortTitle: 'Cấp độ TOPIK 5' },
          { id: 'ko_core_topik56__T6', lv: 'TOPIK 6', icon: '🏆', shortTitle: 'Cấp độ TOPIK 6' }
        ];
        specs.forEach((sp) => {
          const sub = collectLangWordsByLevel(sp.lv);
          if (sub.length) {
            out.push({ id: sp.id, basePackId: 'ko_core_common', icon: sp.icon, title: `Từ vựng Chuẩn ${sp.lv} (${sub.length} từ)`, shortTitle: sp.shortTitle, cefrRange: sp.lv, badge: sp.lv, itemsExpanded: sub });
          }
        });
        ['ko_core_common', 'ko_core_inter_adv'].forEach((pid) => {
          const p = rawPacks.find((x) => x.id === pid);
          if (p) out.push({ id: p.id, icon: p.icon || '🇰🇷', title: p.title, shortTitle: p.shortTitle, cefrRange: p.cefrRange, badge: p.badge, itemsExpanded: expandSafe(p.id) });
        });
        return out;
      }

      if (lang === 'de') {
        const specs = [
          { id: 'de_core_a1', lv: 'A1', icon: '🇩🇪', shortTitle: 'Goethe A1' },
          { id: 'de_core_a2', lv: 'A2', icon: '🇩🇪', shortTitle: 'Goethe A2' },
          { id: 'de_core_b1', lv: 'B1', icon: '🏛️', shortTitle: 'Goethe B1' },
          { id: 'de_core_b2', lv: 'B2', icon: '🏛️', shortTitle: 'Goethe B2' },
          { id: 'de_core_c1', lv: 'C1', icon: '🎓', shortTitle: 'Goethe C1' },
          { id: 'de_cefr_c2_core', lv: 'C2', icon: '🏆', shortTitle: 'Goethe C2' }
        ];
        specs.forEach((sp) => {
          const sub = collectLangWordsByLevel(sp.lv);
          if (sub.length) {
            out.push({ id: sp.id, basePackId: 'de_core_common', icon: sp.icon, title: `Từ vựng Chuẩn Goethe ${sp.lv} (${sub.length} từ)`, shortTitle: sp.shortTitle, cefrRange: sp.lv, badge: `GOETHE ${sp.lv}`, itemsExpanded: sub });
          }
        });
        ['de_core_common', 'de_core_inter_adv'].forEach((pid) => {
          const p = rawPacks.find((x) => x.id === pid);
          if (p) out.push({ id: p.id, icon: p.icon || '🇩🇪', title: p.title, shortTitle: p.shortTitle, cefrRange: p.cefrRange, badge: p.badge, itemsExpanded: expandSafe(p.id) });
        });
        return out;
      }

      if (lang === 'ja') {
        const specs = [
          { id: 'ja_core_n5', lv: 'N5', icon: '🇯🇵', shortTitle: 'JLPT N5' },
          { id: 'ja_core_n4', lv: 'N4', icon: '🇯🇵', shortTitle: 'JLPT N4' },
          { id: 'ja_core_n3', lv: 'N3', icon: '⛩️', shortTitle: 'JLPT N3' },
          { id: 'ja_core_n2', lv: 'N2', icon: '⛩️', shortTitle: 'JLPT N2' },
          { id: 'ja_core_n1', lv: 'N1', icon: '🏯', shortTitle: 'JLPT N1' }
        ];
        specs.forEach((sp) => {
          const sub = collectLangWordsByLevel(sp.lv);
          if (sub.length) {
            out.push({ id: sp.id, basePackId: 'ja_core_common', icon: sp.icon, title: `Từ vựng Chuẩn JLPT ${sp.lv} (${sub.length} từ)`, shortTitle: sp.shortTitle, cefrRange: `JLPT ${sp.lv}`, badge: `JLPT ${sp.lv}`, itemsExpanded: sub });
          }
        });
        const jExam = rawPacks.find((x) => x.id === 'ja_exam_jlpt');
        if (jExam) {
          const keigoPool = [...expandSafe('ja_n1_academic_core'), ...expandSafe('ja_exam_jlpt')];
          out.push({ id: 'ja_exam_jlpt__keigo', basePackId: 'ja_exam_jlpt', icon: '🏯', title: `Từ vựng Kính ngữ & Học thuật N1+ (${keigoPool.length} từ)`, shortTitle: 'N1+ Kính ngữ & Học thuật', cefrRange: 'JLPT N1+', badge: 'BẬC 6', itemsExpanded: keigoPool });
        }
        return out;
      }
    }

    if (groupId === 'visual') {
      const visualCandidates = rawPacks.filter((p) => /family|home|food|travel|office|health/i.test(p.id));
      return visualCandidates.map((p) => ({
        id: `vis__${p.id}`,
        basePackId: p.id,
        isVisualPack: true,
        icon: '🖼',
        title: `Hình ảnh: ${p.shortTitle}`,
        shortTitle: p.shortTitle,
        cefrRange: p.cefrRange,
        badge: 'TRỰC QUAN',
        itemsExpanded: expandSafe(p.id)
      }));
    }

    rawPacks.forEach((p) => {
      if (classifyPackIntoGroup(p) === groupId) {
        out.push({
          id: p.id,
          icon: p.icon || '📚',
          title: p.title,
          shortTitle: p.shortTitle || p.title,
          cefrRange: p.cefrRange || '',
          badge: p.badge || 'CHỌN LỌC',
          itemsExpanded: expandSafe(p.id)
        });
      }
    });
    return out;
  }

  function createVocabMasteryController(deps = {}) {
    const {
      getActiveLang = () => 'en',
      getScopedVocabList = () => [],
      getShowPhotos = () => true,
      onTogglePhotos = null,
      speakText: rawSpeakText = null,
      onImportItemsToSm2 = async () => 0,
      onOpenSm2FlipReview = () => {},
      onAwardXp = async () => {},
      onSyncKpis = () => {}
    } = deps;

    const speakText = (txt, rate = 1.0, explicitLang = '') => {
      const clean = String(txt || '').replace(/\([^)]*\)/g, '').trim() || String(txt || '').trim();
      if (!clean) return Promise.resolve(false);
      const VS = root.TeleCore?.VoiceStudio;
      const langId = explicitLang || getActiveLang() || 'en';
      if (VS?.speakUnified) {
        const prefs = VS.getPrefs ? VS.getPrefs() : {};
        const isSlow = typeof rate === 'number' && rate <= 0.8;
        const effRate = isSlow ? rate : (Number(prefs.rate) || 1.0);
        const wCnt = clean.split(/\s+/).filter(Boolean).length;
        const mode = isSlow ? 'shadowing' : (wCnt <= 2 && clean.length <= 24 ? 'word' : 'sentence');
        return VS.speakUnified({
          text: clean,
          lang: langId,
          mode,
          rate: effRate,
          allowHumanDictWord: false
        });
      }
      if (typeof rawSpeakText === 'function') {
        return rawSpeakText(clean, rate, langId);
      }
      return Promise.resolve(false);
    };

    const safeGetShowPhotos = () => {
      try {
        return getShowPhotos() !== false;
      } catch {
        return true;
      }
    };

    let mountEl = null;
    let masteryStats = {}; // { [lang::wordLower]: { mastered, starred, mistakeCount, streakRight, lastPracticedAt } }
    let customSets = [];   // [{ id, lang, name, createdAt, items: [...] }]
    let savedSentences = {}; // { [lang::wordLower]: [{ sentence, createdAt }] }
    let lessonStarsMap = {}; // { [lang::packId::lessonIdx]: number (0..10) }

    let activeGroup = 'personal';
    let activePackId = '__sm2_all__';
    let selectedLessons = new Set([0]); // 0-based lesson indices combined!
    let packShelfExpanded = true;
    let packSearchQuery = '';
    let externalCefrFilter = 'ALL';
    let guidedStageStep = 0; // 0 = off, 1 = Lướt thẻ, 2 = Điền từ, 3 = Nghe & Gõ & Tích 10★

    let activeMode = 'table'; // 'table' | 'swipe' | 'cloze' | 'confusable' | 'listen' | 'sentence'
    let statusFilter = 'all'; // 'all' | 'unlearned' | 'due' | 'mistake' | 'mastered' | 'starred'
    let inlineQuery = '';
    let maskMode = 'full'; // 'full' | 'hide_meaning' | 'hide_word'
    let revealedMaskKeys = new Set();
    let tableLayout = 'accordion'; // 'accordion' | 'bento'
    let collapsedUnits = new Set();

    // Sub-mode interactive states
    let swipeIdx = 0;
    let swipeFlipped = false;
    let swipeShowStrip = false;

    let clozeSession = null;
    let duelSession = null;
    let listenSession = null;
    let sentenceSession = null;

    let modalHostEl = null;
    let keyListenerBound = false;

    function statKey(word, lang = getActiveLang()) {
      return `${lang}::${safeLower(word)}`;
    }

    function lessonStarKey(packId, lessonIdx, lang = getActiveLang()) {
      return `${lang}::${packId}::${lessonIdx}`;
    }

    function computeLessonStars(packId, lessonObj, lang = getActiveLang()) {
      const saved = Number(lessonStarsMap[lessonStarKey(packId, lessonObj.index, lang)] || 0);
      const items = lessonObj?.items || [];
      if (!items.length) return saved;
      let masteredCnt = 0;
      let practicedCnt = 0;
      items.forEach((it) => {
        const st = getWordStat(it, lang);
        if (st.mastered) masteredCnt++;
        if (st.isLearnedStarted) practicedCnt++;
      });
      const derived = Math.min(10, Math.round((masteredCnt / items.length) * 8 + (practicedCnt / items.length) * 2));
      return Math.max(saved, derived);
    }

    function getWordStat(item, lang = getActiveLang()) {
      const w = safeWord(item);
      const k = statKey(w, lang);
      const st = masteryStats[k] || {};
      const sm2List = sanitizeItemsList(getScopedVocabList());
      const sm2Match = sm2List.find((v) => safeLower(safeWord(v)) === safeLower(w));
      const now = Date.now();
      const mastered = Boolean(st.mastered || sm2Match?.mastered || (Number(sm2Match?.interval) >= 14));
      const starred = Boolean(st.starred || sm2Match?.starred);
      const mistakeCount = Math.max(Number(st.mistakeCount || 0), Number(sm2Match?.mistakeCount || 0));
      const nextRev = Number(sm2Match?.nextReviewAt ?? sm2Match?.nextReview ?? 0);
      const isDue = Boolean(
        !mastered && (
          mistakeCount > 0 ||
          (sm2Match && (!nextRev || nextRev <= now))
        )
      );
      const isLearnedStarted = Boolean(mastered || Number(st.streakRight || 0) > 0 || Number(sm2Match?.reviewCount || 0) > 0);
      return { mastered, starred, mistakeCount, isDue, isLearnedStarted, sm2Match };
    }

    async function persistStats() {
      const payload = {
        [STORAGE_KEYS.MASTERY_STATS]: masteryStats,
        [STORAGE_KEYS.CUSTOM_SETS]: customSets,
        [STORAGE_KEYS.SAVED_SENTENCES]: savedSentences,
        [STORAGE_KEYS.STUDIO_PREFS]: { lessonStarsMap }
      };
      if (root.TeleCore?.Storage?.safeStorageSet) {
        await root.TeleCore.Storage.safeStorageSet(payload);
      } else if (typeof chrome !== 'undefined' && chrome.storage?.local?.set) {
        await chrome.storage.local.set(payload);
      }
    }

    async function recordPracticeResult(item, isCorrect, sourceMode = 'cloze', contextSentence = '') {
      const lang = getActiveLang();
      const k = statKey(item.word, lang);
      const cur = masteryStats[k] || { mastered: false, starred: false, mistakeCount: 0, streakRight: 0 };
      if (isCorrect) {
        cur.streakRight = Number(cur.streakRight || 0) + 1;
        if (cur.streakRight >= 3) cur.mastered = true;
      } else {
        cur.streakRight = 0;
        cur.mastered = false;
        cur.mistakeCount = Number(cur.mistakeCount || 0) + 1;
      }
      cur.lastPracticedAt = Date.now();
      masteryStats[k] = cur;
      await persistStats();

      // Sync mistake directly into Sổ lỗi thông minh 2.0 (dictationMistakeLogV1) so learners see all errors unified
      if (!isCorrect && root.TeleCore?.DictationStudio?.STORAGE_KEYS?.MISTAKES) {
        try {
          const mKey = root.TeleCore.DictationStudio.STORAGE_KEYS.MISTAKES;
          const store = await root.TeleCore.Storage.safeStorageGet([mKey]);
          const list = Array.isArray(store?.[mKey]) ? [...store[mKey]] : [];
          const targetSent = contextSentence || item.exampleTarget || item.word;
          const existingIdx = list.findIndex((x) => String(x.word || '').toLowerCase() === String(item.word || '').toLowerCase() && (x.lang || 'en') === lang);
          if (existingIdx >= 0) {
            list[existingIdx].wrongCount = Number(list[existingIdx].wrongCount || 1) + 1;
            list[existingIdx].consecutiveRight = 0;
            list[existingIdx].resolved = false;
            list[existingIdx].updatedAt = Date.now();
          } else {
            list.unshift({
              id: `vm_err_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              lang,
              word: item.word,
              sentence: targetSent,
              vi: item.translation || '',
              source: `vocab_${sourceMode}`,
              wrongCount: 1,
              consecutiveRight: 0,
              resolved: false,
              updatedAt: Date.now()
            });
          }
          await root.TeleCore.Storage.safeStorageSet({ [mKey]: list.slice(0, 200) });
        } catch {}
      }

      if (isCorrect) {
        await onAwardXp(6);
      }
      onSyncKpis();
    }

    async function toggleWordStarred(item) {
      const k = statKey(item.word);
      const cur = masteryStats[k] || { mastered: false, starred: false, mistakeCount: 0, streakRight: 0 };
      cur.starred = !cur.starred;
      masteryStats[k] = cur;
      await persistStats();
      render();
    }

    async function toggleWordMastered(item) {
      const k = statKey(item.word);
      const cur = masteryStats[k] || { mastered: false, starred: false, mistakeCount: 0, streakRight: 0 };
      cur.mastered = !cur.mastered;
      masteryStats[k] = cur;
      await persistStats();
      onSyncKpis();
      render();
    }

    async function loadStorageState() {
      try {
        const keys = [STORAGE_KEYS.MASTERY_STATS, STORAGE_KEYS.CUSTOM_SETS, STORAGE_KEYS.SAVED_SENTENCES, STORAGE_KEYS.STUDIO_PREFS];
        const res = root.TeleCore?.Storage?.safeStorageGet
          ? await root.TeleCore.Storage.safeStorageGet(keys)
          : (typeof chrome !== 'undefined' && chrome.storage?.local?.get ? await chrome.storage.local.get(keys) : {});
        masteryStats = (res?.[STORAGE_KEYS.MASTERY_STATS] && typeof res[STORAGE_KEYS.MASTERY_STATS] === 'object') ? res[STORAGE_KEYS.MASTERY_STATS] : {};
        customSets = Array.isArray(res?.[STORAGE_KEYS.CUSTOM_SETS]) ? res[STORAGE_KEYS.CUSTOM_SETS] : [];
        savedSentences = (res?.[STORAGE_KEYS.SAVED_SENTENCES] && typeof res[STORAGE_KEYS.SAVED_SENTENCES] === 'object') ? res[STORAGE_KEYS.SAVED_SENTENCES] : {};
        const prefs = res?.[STORAGE_KEYS.STUDIO_PREFS];
        if (prefs && typeof prefs.lessonStarsMap === 'object') {
          lessonStarsMap = prefs.lessonStarsMap;
        }
      } catch {}
    }

    function resolveActivePackMeta() {
      const lang = getActiveLang();
      const sm2List = getScopedVocabList();
      let packsInGroup = getCatalogPacksForGroup(lang, activeGroup, customSets, sm2List);
      if (packsInGroup.length === 0) {
        activeGroup = 'level';
        packsInGroup = getCatalogPacksForGroup(lang, 'level', customSets, sm2List);
      }
      let currentPack = packsInGroup.find((p) => p.id === activePackId);
      if (!currentPack) {
        // Fallback: if SM-2 is empty on first visit, automatically select the first rich pack so learner immediately has words to explore!
        if (activeGroup === 'personal' && sm2List.length === 0 && customSets.filter((s) => s.lang === lang).length === 0) {
          const levelPacks = getCatalogPacksForGroup(lang, 'level', customSets, sm2List);
          if (levelPacks.length > 0) {
            activeGroup = 'level';
            packsInGroup = levelPacks;
            currentPack = levelPacks[0];
            activePackId = currentPack.id;
            selectedLessons = new Set([0]);
          }
        }
        if (!currentPack) {
          currentPack = packsInGroup[0];
          activePackId = currentPack?.id || '__sm2_all__';
          selectedLessons = new Set([0]);
        }
      }
      return { lang, sm2List, packsInGroup, currentPack };
    }

    function buildLessonsForPack(pack, lang) {
      const rawItems = Array.isArray(pack?.itemsExpanded) ? pack.itemsExpanded : [];
      if (rawItems.length === 0) return [];
      const lessons = [];
      const totalLessons = Math.max(1, Math.ceil(rawItems.length / LESSON_CHUNK_SIZE));
      for (let idx = 0; idx < totalLessons; idx++) {
        const slice = rawItems.slice(idx * LESSON_CHUNK_SIZE, (idx + 1) * LESSON_CHUNK_SIZE)
          .map((it, localI) => enrichCardPedagogy({ ...it, globalIndex: idx * LESSON_CHUNK_SIZE + localI + 1 }, lang));
        lessons.push({
          index: idx,
          number: idx + 1,
          title: `Bài ${idx + 1}: ${pack.shortTitle} (${idx * LESSON_CHUNK_SIZE + 1}–${idx * LESSON_CHUNK_SIZE + slice.length})`,
          items: slice
        });
      }
      return lessons;
    }

    function getCombinedAndFilteredData() {
      const { lang, sm2List, packsInGroup, currentPack } = resolveActivePackMeta();
      const lessons = buildLessonsForPack(currentPack, lang);
      if (lessons.length > 0) {
        const validIndices = Array.from(selectedLessons).filter((i) => i >= 0 && i < lessons.length);
        if (validIndices.length === 0) {
          selectedLessons = new Set([0]);
        }
      }
      const chosenLessonObjs = lessons.filter((ls) => selectedLessons.has(ls.index));
      const combinedPool = [];
      chosenLessonObjs.forEach((ls) => {
        ls.items.forEach((it) => combinedPool.push({ ...it, lessonNumber: ls.number, lessonTitle: ls.title }));
      });

      const counts = { all: combinedPool.length, unlearned: 0, due: 0, mistake: 0, mastered: 0, starred: 0 };
      combinedPool.forEach((it) => {
        const st = getWordStat(it, lang);
        if (!st.mastered) counts.unlearned++;
        if (st.isDue) counts.due++;
        if (st.mistakeCount > 0) counts.mistake++;
        if (st.mastered) counts.mastered++;
        if (st.starred) counts.starred++;
      });

      const matchesCefrTier = (itemLevel) => {
        if (!externalCefrFilter || externalCefrFilter === 'ALL') return true;
        const lv = String(itemLevel || '').toUpperCase();
        if (!lv) return true;
        if (externalCefrFilter === 'A2') return /A1|A2|HSK\s*[12]|TOPIK\s*[12]|N5/.test(lv);
        if (externalCefrFilter === 'B1') return /B1|HSK\s*3|TOPIK\s*3|N4/.test(lv);
        if (externalCefrFilter === 'B2') return /B2|HSK\s*4|TOPIK\s*4|N3/.test(lv);
        if (externalCefrFilter === 'C1') return /C1|C2|HSK\s*[56]|TOPIK\s*[56]|N2|N1/.test(lv);
        return true;
      };

      const qLow = safeLower(inlineQuery);
      let filteredPool = combinedPool.filter((it) => {
        const st = getWordStat(it, lang);
        if (statusFilter === 'unlearned' && st.mastered) return false;
        if (statusFilter === 'due' && !st.isDue) return false;
        if (statusFilter === 'mistake' && st.mistakeCount === 0) return false;
        if (statusFilter === 'mastered' && !st.mastered) return false;
        if (statusFilter === 'starred' && !st.starred) return false;
        if (!matchesCefrTier(it.cefrLevel)) return false;
        if (qLow) {
          const hay = safeLower(`${it.word} ${it.translation} ${it.collocation} ${it.phonetic}`);
          if (!hay.includes(qLow)) return false;
        }
        return true;
      });
      // If externalCefrFilter hides all items of a specific level pack (e.g. viewing A1 pack while sidebar filter is B2), gracefully show pack items instead of confusing empty view
      if (filteredPool.length === 0 && externalCefrFilter !== 'ALL' && statusFilter === 'all' && !qLow) {
        filteredPool = [...combinedPool];
      }

      return {
        lang,
        sm2List,
        packsInGroup,
        currentPack,
        lessons,
        chosenLessonObjs,
        combinedPool,
        filteredPool,
        counts
      };
    }

    function resetDrillSessions() {
      swipeIdx = 0;
      swipeFlipped = false;
      clozeSession = null;
      duelSession = null;
      listenSession = null;
      sentenceSession = null;
    }

    function switchPracticeMode(nextMode, focusWordItem = null) {
      activeMode = nextMode;
      if (nextMode === 'swipe') {
        swipeFlipped = false;
        const { filteredPool } = getCombinedAndFilteredData();
        if (focusWordItem) {
          const idx = filteredPool.findIndex((x) => safeLower(x.word) === focusWordItem.word.toLowerCase());
          swipeIdx = idx >= 0 ? idx : 0;
        } else if (swipeIdx >= filteredPool.length) {
          swipeIdx = 0;
        }
      } else if (nextMode === 'cloze') {
        initClozeSession();
      } else if (nextMode === 'confusable') {
        initConfusableSession();
      } else if (nextMode === 'listen') {
        initListenSession();
      } else if (nextMode === 'sentence') {
        initSentenceSession(focusWordItem);
      }
      render();
    }

    // ------------------------------------------------------------------------
    // MODE 3: 🧩 ĐIỀN TỪ NGỮ CẢNH (25-item batch, Hybrid 4-MCQ + Direct Typing)
    // ------------------------------------------------------------------------
    function buildDistractors(targetItem, allItems, count = 3) {
      const others = allItems.filter((x) => safeLower(x.word) !== safeLower(targetItem.word));
      const samePos = others.filter((x) => x.posVi === targetItem.posVi);
      const source = samePos.length >= count ? samePos : others;
      const shuffled = [...source].sort(() => Math.random() - 0.5);
      const picked = shuffled.slice(0, count).map((x) => x.word);
      const fallbackWords = ['schedule', 'improve', 'essential', 'maintain', 'strategy'];
      let fIdx = 0;
      while (picked.length < count) {
        const cand = fallbackWords[fIdx++ % fallbackWords.length];
        if (cand !== safeLower(targetItem.word) && !picked.includes(cand)) picked.push(cand);
      }
      return [...picked, targetItem.word].sort(() => Math.random() - 0.5);
    }

    function initClozeSession() {
      const { filteredPool, combinedPool } = getCombinedAndFilteredData();
      const base = filteredPool.length > 0 ? filteredPool : combinedPool;
      const batch = base.slice(0, LESSON_CHUNK_SIZE);
      const distractorSource = combinedPool.length >= 4 ? combinedPool : base;
      clozeSession = {
        items: batch.map((it) => ({
          item: it,
          blankSentence: blankOutTargetInSentence(it.exampleTarget, it.word),
          options: buildDistractors(it, distractorSource, 3)
        })),
        idx: 0,
        correctCount: 0,
        streak: 0,
        showHint: true,
        showPhotoHint: false,
        answered: null // { isCorrect, userAnswer }
      };
    }

    // ------------------------------------------------------------------------
    // MODE 4: ⚔️ TỪ DỄ NHẦM (2-choice Duel + Intra-Session Spaced Re-queue 3-4 later)
    // ------------------------------------------------------------------------
    function initConfusableSession() {
      const { lang, filteredPool, combinedPool } = getCombinedAndFilteredData();
      const curatedBank = CONFUSABLE_PAIRS_BANK[lang] || CONFUSABLE_PAIRS_BANK.en;
      const pool = filteredPool.length > 0 ? filteredPool : combinedPool;
      const questions = [];

      // 1. Pull curated confusable pairs matching words in active pool first, then fill with top curated pairs & dynamic orthographic pairs
      curatedBank.forEach((pair) => {
        const inPool = pool.some((w) => {
          const low = stripGermanArticle(w.word).toLowerCase();
          return low === pair.a.toLowerCase() || low === pair.b.toLowerCase();
        });
        if (inPool) {
          questions.push({ ...pair, isRequeued: false, itemRef: pool.find((w) => stripGermanArticle(w.word).toLowerCase() === pair.answer.toLowerCase()) || { word: pair.answer, translation: pair.a.toLowerCase() === pair.answer.toLowerCase() ? pair.aVi : pair.bVi, exampleTarget: pair.sentence.replace('____', pair.answer) } });
        }
      });

      // 2. Dynamic orthographic/semantic close pairs directly from the learner's selected pool
      const maxDynamic = Math.min(12, pool.length);
      for (let i = 0; i < maxDynamic; i++) {
        const target = pool[i];
        const tClean = stripJapaneseReading(stripGermanArticle(target.word));
        const candidates = pool.filter((other) => other.word.toLowerCase() !== safeLower(target.word));
        if (candidates.length > 0) {
          candidates.sort((x, y) => {
            const samePosX = x.posVi === target.posVi ? 0 : 3;
            const samePosY = y.posVi === target.posVi ? 0 : 3;
            const distX = levenshteinDistance(stripGermanArticle(x.word), tClean) + samePosX;
            const distY = levenshteinDistance(stripGermanArticle(y.word), tClean) + samePosY;
            return distX - distY;
          });
          const rival = candidates[0];
          if (!questions.some((q) => q.answer.toLowerCase() === safeLower(target.word))) {
            const flipOrder = i % 2 === 1;
            questions.push({
              a: flipOrder ? rival.word : target.word,
              b: flipOrder ? target.word : rival.word,
              aVi: `${flipOrder ? rival.translation : target.translation} (${flipOrder ? rival.posVi : target.posVi})`,
              bVi: `${flipOrder ? target.translation : rival.translation} (${flipOrder ? target.posVi : rival.posVi})`,
              sentence: blankOutTargetInSentence(target.exampleTarget, target.word),
              sentenceVi: target.exampleVi,
              answer: target.word,
              note: target.usageNote,
              isRequeued: false,
              itemRef: target
            });
          }
        }
      }

      // 3. Top up with curated high-value traps so every language always has a thrilling confusable duel session
      curatedBank.forEach((pair) => {
        if (questions.length < 18 && !questions.some((q) => q.sentence === pair.sentence)) {
          questions.push({
            ...pair,
            isRequeued: false,
            itemRef: { word: pair.answer, translation: pair.a.toLowerCase() === pair.answer.toLowerCase() ? pair.aVi : pair.bVi, exampleTarget: pair.sentence.replace('____', pair.answer) }
          });
        }
      });

      duelSession = {
        queue: questions.slice(0, 20),
        idx: 0,
        correctFirstTry: 0,
        requeueCount: 0,
        answered: null // { isCorrect, userChoice, scheduledAtPos }
      };
    }

    // ------------------------------------------------------------------------
    // MODE 5: 🎧 NGHE & GÕ CỤM TỪ (24kHz TTS + Collocation Frame Blank)
    // ------------------------------------------------------------------------
    function initListenSession() {
      const { filteredPool, combinedPool } = getCombinedAndFilteredData();
      const base = (filteredPool.length > 0 ? filteredPool : combinedPool).slice(0, LESSON_CHUNK_SIZE);
      listenSession = {
        items: base,
        idx: 0,
        correctCount: 0,
        showIpaHint: true,
        showPhotoHint: false,
        answered: null
      };
      if (base[0]) {
        setTimeout(() => speakText(base[0].word, 1.0), 120);
      }
    }

    // ------------------------------------------------------------------------
    // MODE 6: ✍️ VIẾT CÂU VỚI TỪ (Word-Level Diff + IPA Chips + AI Flexible Check)
    // ------------------------------------------------------------------------
    function initSentenceSession(focusWordItem = null) {
      const { filteredPool, combinedPool } = getCombinedAndFilteredData();
      let base = filteredPool.length > 0 ? [...filteredPool] : [...combinedPool];
      if (focusWordItem) {
        const hitIdx = base.findIndex((x) => safeLower(x.word) === focusWordItem.word.toLowerCase());
        if (hitIdx > 0) {
          const [picked] = base.splice(hitIdx, 1);
          base.unshift(picked);
        } else if (hitIdx < 0) {
          base.unshift(enrichCardPedagogy(focusWordItem, getActiveLang()));
        }
      }
      sentenceSession = {
        items: base.slice(0, LESSON_CHUNK_SIZE),
        idx: 0,
        hideCollocHint: false,
        draftText: '',
        graded: null, // { targetUsed, accuracy, diffTokens, aiFeedback, savedDone }
        aiLoading: false
      };
    }

    // ------------------------------------------------------------------------
    // CUSTOM PERSONAL DECKS MODALS (+ Bộ mới, Dán hàng loạt, Nhập từ Đánh dấu/Sổ lỗi)
    // ------------------------------------------------------------------------
    function closeSubModal() {
      if (modalHostEl) modalHostEl.replaceChildren();
    }

    function openImageLightboxModal(item, preferredSrc = '', opts = {}) {
      if (!modalHostEl || !item) return;
      const lang = opts.lang || getActiveLang();
      const isVisualPack = Boolean(opts.isVisualPack);
      const hideWord = Boolean(opts.hideWord);
      const hideMeaning = Boolean(opts.hideMeaning);
      const deArt = !hideWord && lang === 'de' ? extractGermanArticle(item.word) : null;

      const fullImg = el('img', {
        className: 'vms-lightbox-img',
        alt: hideWord ? 'Ảnh gợi nhớ' : item.word,
        decoding: 'async'
      });
      const stageFrame = el('div', {
        className: `vms-lightbox-stage ${isVisualPack ? 'is-isolated' : 'is-contextual'}`
      }, [fullImg]);

      if (preferredSrc && /^https:\/\//i.test(preferredSrc) && !root.TeleCore?.VocabVisuals?.isImageUrlFailed?.(preferredSrc)) {
        fullImg.src = preferredSrc;
        fullImg.onerror = () => {
          root.TeleCore?.VocabVisuals?.markImageUrlFailed?.(preferredSrc);
          root.TeleCore?.VocabVisuals?.attachSmartImageFallback?.(
            fullImg,
            stageFrame,
            item,
            item.translation,
            item.grammarTag,
            { lang, style: isVisualPack ? 'isolated' : 'contextual', isVisualPack }
          );
        };
      } else if (root.TeleCore?.VocabVisuals?.attachSmartImageFallback) {
        root.TeleCore.VocabVisuals.attachSmartImageFallback(
          fullImg,
          stageFrame,
          item,
          item.translation,
          item.grammarTag,
          { lang, style: isVisualPack ? 'isolated' : 'contextual', isVisualPack }
        );
      }

      const overlay = el('div', {
        className: 'vms-modal-backdrop vms-lightbox-backdrop',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': hideWord ? 'Xem ảnh gợi nhớ từ vựng' : `Tranh minh họa từ vựng ${item.word}`,
        onClick: (e) => { if (e.target === overlay) closeSubModal(); }
      }, [
        el('div', { className: 'vms-modal-box vms-lightbox-modal' }, [
          el('div', { className: 'vms-modal-head' }, [
            el('div', { className: 'vms-lightbox-kicker' }, [
              el('span', { text: isVisualPack ? '🖼 Từ vựng Hình ảnh · Vật thể tách nền (4:3)' : '🖼 Tranh minh họa ngữ cảnh (4:3)' })
            ]),
            el('button', {
              type: 'button',
              className: 'outline-action-btn vms-lightbox-close-btn',
              title: 'Đóng (Esc)',
              text: '✕',
              onClick: () => closeSubModal()
            })
          ]),
          stageFrame,
          el('div', { className: 'vms-lightbox-caption' }, [
            hideWord
              ? el('div', {
                  className: 'vms-mask-pill word-mask',
                  style: 'cursor:default;',
                  text: '🙈 Đang che từ — Quan sát tranh minh họa để nhớ lại từ vựng'
                })
              : el('div', { className: 'vms-headword-wrap' }, [
                  deArt ? el('span', { className: `vms-de-art art-${deArt.article}`, text: deArt.article }) : null,
                  el('strong', { className: 'vms-headword', style: 'font-size:20px;', text: deArt ? deArt.noun : item.word }),
                  item.posVi ? el('span', { className: 'vms-pos-tag', text: item.posVi }) : null,
                  item.cefrLevel ? el('span', { className: 'vms-level-tag', text: item.cefrLevel }) : null,
                  item.phonetic ? el('span', { className: 'vms-ipa', text: item.phonetic }) : null,
                  el('button', {
                    type: 'button',
                    className: 'vms-mini-pill',
                    text: '🔊 Nghe',
                    onClick: () => speakText(item.word, 1.0)
                  })
                ]),
            !hideMeaning
              ? el('div', { className: 'vms-meaning-stack' }, [
                  item.translation ? el('div', { className: 'vms-meaning-vi', text: item.translation }) : null,
                  item.exampleTarget
                    ? el('div', { className: 'vms-example-box' }, [
                        el('div', { className: 'vms-ex-target' }, [
                          hideWord
                            ? el('span', { text: blankOutTargetInSentence(item.exampleTarget, item.word) })
                            : renderHighlightedSentence(item.exampleTarget, item.word),
                          !hideWord
                            ? el('button', {
                                type: 'button',
                                className: 'vms-ex-speak-btn',
                                title: 'Nghe câu ví dụ',
                                text: '🔊',
                                onClick: () => speakText(item.exampleTarget, 1.0)
                              })
                            : null
                        ]),
                        item.exampleVi ? el('div', { className: 'vms-ex-vi', text: item.exampleVi }) : null
                      ])
                    : null
                ])
              : null
          ])
        ])
      ]);
      modalHostEl.replaceChildren(overlay);
    }

    function buildDrillHintPhotoBox(item, lang, isVisualPack = false, hideWord = true) {
      if (!item || !root.TeleCore?.VocabVisuals?.attachSmartImageFallback) return null;
      const hintImg = el('img', {
        alt: 'Ảnh gợi nhớ',
        loading: 'lazy',
        decoding: 'async'
      });
      const fallbackNote = el('div', {
        className: 'vms-drill-photo-empty hidden',
        text: 'Từ này hiện chưa có tranh gợi ý trên CDN.'
      });
      const frame = el('div', {
        className: `vms-drill-photo-frame ${isVisualPack ? 'is-isolated' : 'is-contextual'}`,
        title: 'Bấm để phóng to ảnh gợi ý (4:3)',
        onClick: () => openImageLightboxModal(item, hintImg.currentSrc || hintImg.src, {
          lang,
          isVisualPack,
          hideWord,
          hideMeaning: hideWord
        })
      }, [hintImg]);

      const firstUrl = root.TeleCore.VocabVisuals.attachSmartImageFallback(
        hintImg,
        frame,
        item,
        item.translation,
        item.grammarTag,
        {
          lang,
          style: isVisualPack ? 'isolated' : 'contextual',
          isVisualPack,
          onAllFailed: () => {
            fallbackNote.classList.remove('hidden');
          }
        }
      );
      if (!firstUrl) {
        fallbackNote.classList.remove('hidden');
      }
      return el('div', { className: 'vms-drill-photo-hint-wrap' }, [frame, fallbackNote]);
    }

    function parseMultiSourceBulkText(rawText, setLabel, lang) {
      const lines = String(rawText || '')
        .split(/\r?\n/)
        .map((l) => l.replace(/^[\s•*\-–—]*\d*[.)]?\s*/, '').trim())
        .filter(Boolean);
      const parsed = [];
      lines.forEach((line) => {
        let word = '';
        let phonetic = '';
        let translation = '';
        let context = '';
        if (line.includes('\t')) {
          // Excel / Google Sheets / Word Table copy-paste (2 to 4 columns)
          const cols = line.split('\t').map((s) => s.trim()).filter(Boolean);
          if (cols.length >= 4) {
            [word, phonetic, translation, context] = cols;
          } else if (cols.length === 3) {
            if (/^[/\[]/.test(cols[1]) || /^[a-zāáǎàēéěèīíǐìōóǒòūúǔùü\s'-]+$/i.test(cols[1])) {
              [word, phonetic, translation] = cols;
            } else {
              [word, translation, context] = cols;
            }
          } else if (cols.length === 2) {
            [word, translation] = cols;
          }
        } else if (line.includes('|')) {
          const parts = line.split('|').map((s) => s.trim());
          word = parts[0] || '';
          if (parts.length >= 4) {
            phonetic = parts[1] || '';
            translation = parts[2] || '';
            context = parts.slice(3).join(' ');
          } else if (parts.length === 3) {
            phonetic = parts[1] || '';
            translation = parts[2] || '';
          } else {
            translation = parts[1] || '';
          }
        } else if (line.includes(';')) {
          const parts = line.split(';').map((s) => s.trim());
          word = parts[0] || '';
          translation = parts.slice(1).join(', ');
        } else {
          const sepMatch = line.match(/^(.+?)\s*(?:\s[-–—=:]\s|:\s)\s*(.+)$/);
          if (sepMatch) {
            word = sepMatch[1].trim();
            translation = sepMatch[2].trim();
          }
        }
        // Skip header rows pasted from Excel ("Word | Meaning", "Từ vựng | Nghĩa")
        if (/^(word|từ vựng|term|vocabulary)$/i.test(word) && /^(meaning|nghĩa|translation)$/i.test(translation)) {
          return;
        }
        if (word && translation) {
          parsed.push(enrichCardPedagogy({
            lang,
            word,
            phonetic,
            translation,
            context,
            pos: word.includes(' ') ? 'phr' : 'n',
            grammarTag: word.includes(' ') ? 'Cụm từ' : 'Từ vựng',
            cefrLevel: lang === 'zh' ? 'HSK 2' : lang === 'ko' ? 'TOPIK 2' : lang === 'ja' ? 'JLPT N4' : 'B1',
            deckName: setLabel
          }, lang));
        }
      });
      return parsed;
    }

    function openCustomDeckModal(mode = 'create') {
      if (!modalHostEl) return;
      const lang = getActiveLang();
      const currentSet = customSets.find((s) => s.id === activePackId && s.lang === lang);
      if (mode === 'rename' && !currentSet) return;

      const nameInp = el('input', {
        type: 'text',
        className: 'vms-input',
        placeholder: 'Ví dụ: Từ vựng Họp dự án Tuần 1 / IELTS Topic 1...',
        value: mode === 'rename' ? currentSet.name : ''
      });
      const bulkArea = el('textarea', {
        className: 'vms-textarea',
        rows: 7,
        placeholder: 'Hỗ trợ dán trực tiếp nhiều cột từ Excel / Google Sheets / Word / Google Docs / Quizlet:\n• Cột Tab (Excel/Sheets): Từ [Tab] Phiên âm [Tab] Nghĩa [Tab] Ví dụ\n• Hoặc: từ vựng | phiên âm | nghĩa tiếng Việt\n• Hoặc: từ vựng - nghĩa tiếng Việt'
      });

      const previewBox = el('div', { className: 'vms-bulk-preview-box' }, [
        el('small', { style: 'color:var(--muted);', text: '💡 Xem trước trực tiếp: Dán dữ liệu từ Excel / Word / Docs để kiểm tra số lượng thẻ nhận diện.' })
      ]);

      const refreshPreview = () => {
        const items = parseMultiSourceBulkText(bulkArea.value, nameInp.value.trim() || 'Bộ cá nhân', lang);
        if (!bulkArea.value.trim()) {
          previewBox.replaceChildren(el('small', { style: 'color:var(--muted);', text: '💡 Xem trước trực tiếp: Hỗ trợ tự tách cột Tab từ Excel/Google Sheets, dấu gạch đứng (|), dấu gạch ngang (-) hoặc dấu hai chấm (:).' }));
          return;
        }
        previewBox.replaceChildren(
          el('div', { style: 'font-size:12.5px;font-weight:700;color:var(--emerald);margin-bottom:6px;', text: `✓ Nhận diện thành công ${items.length} thẻ từ vựng hợp lệ:` }),
          el('div', { style: 'display:flex;flex-direction:column;gap:4px;max-height:130px;overflow:auto;' },
            items.slice(0, 8).map((it, idx) =>
              el('div', { style: 'font-size:12px;padding:4px 8px;border-radius:8px;background:var(--bg-soft,rgba(148,163,184,0.12));display:flex;gap:8px;flex-wrap:wrap;' }, [
                el('strong', { text: `${idx + 1}. ${it.word}` }),
                it.phonetic ? el('span', { style: 'color:var(--muted);', text: it.phonetic }) : null,
                el('span', { text: `→ ${it.translation}` })
              ])
            )
          )
        );
      };
      bulkArea.addEventListener('input', refreshPreview);

      const titleTxt = mode === 'create'
        ? '+ Tạo Bộ Thẻ Cá Nhân Mới (Hỗ trợ dán Excel / Word / Docs)'
        : mode === 'rename'
        ? `✏️ Đổi tên bộ «${currentSet.name}»`
        : mode === 'single'
        ? '+ Thêm nhanh từ vào bộ đang chọn'
        : '📥 Dán hàng loạt từ Excel / Google Sheets / Word / Docs / Quizlet';

      const statusMsg = el('div', { className: 'vms-modal-status' });

      const handleConfirm = async () => {
        if (mode === 'rename') {
          const nextName = nameInp.value.trim();
          if (!nextName) { statusMsg.textContent = 'Vui lòng nhập tên bộ thẻ.'; return; }
          currentSet.name = nextName;
          await persistStats();
          closeSubModal();
          render();
          return;
        }

        if (mode === 'create') {
          const setName = nameInp.value.trim() || `Bộ từ cá nhân #${customSets.length + 1}`;
          const initialItems = parseMultiSourceBulkText(bulkArea.value, setName, lang);
          const newId = `cset_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
          customSets.unshift({
            id: newId,
            lang,
            name: setName,
            createdAt: Date.now(),
            items: initialItems
          });
          activeGroup = 'personal';
          activePackId = newId;
          selectedLessons = new Set([0]);
          await persistStats();
          if (initialItems.length > 0) {
            await onImportItemsToSm2(newId, initialItems, setName);
          }
          closeSubModal();
          render();
          return;
        }

        let targetSet = currentSet;
        if (!targetSet) {
          const autoName = `Bộ từ tự nhập (${lang.toUpperCase()})`;
          const newId = `cset_${Date.now()}`;
          targetSet = { id: newId, lang, name: autoName, createdAt: Date.now(), items: [] };
          customSets.unshift(targetSet);
          activeGroup = 'personal';
          activePackId = newId;
        }
        const added = parseMultiSourceBulkText(bulkArea.value, targetSet.name, lang);
        if (added.length === 0) {
          statusMsg.textContent = 'Hãy dán ít nhất 1 dòng từ Excel/Sheets hoặc theo dạng: từ - nghĩa tiếng Việt';
          return;
        }
        const seen = new Set((targetSet.items || []).map((x) => safeLower(x.word)));
        added.forEach((it) => {
          if (!seen.has(safeLower(it.word))) {
            seen.add(safeLower(it.word));
            targetSet.items.push(it);
          }
        });
        await persistStats();
        await onImportItemsToSm2(targetSet.id, added, targetSet.name);
        closeSubModal();
        render();
      };

      const overlay = el('div', { className: 'vms-modal-backdrop', onClick: (e) => { if (e.target === overlay) closeSubModal(); } }, [
        el('div', { className: 'vms-modal-box' }, [
          el('div', { className: 'vms-modal-head' }, [
            el('h4', { text: titleTxt }),
            el('button', { type: 'button', className: 'outline-action-btn', text: '✕', onClick: closeSubModal })
          ]),
          (mode === 'create' || mode === 'rename')
            ? el('div', { className: 'vms-field' }, [
                el('label', { text: 'Tên bộ thẻ cá nhân' }),
                nameInp
              ])
            : null,
          mode !== 'rename'
            ? el('div', { className: 'vms-field' }, [
                el('label', { text: mode === 'single' ? 'Nhập từ mới (từ - nghĩa hoặc từ | phiên âm | nghĩa)' : 'Dán trực tiếp bảng từ Excel / Google Sheets / Word / Docs' }),
                bulkArea,
                previewBox
              ])
            : null,
          statusMsg,
          el('div', { className: 'vms-modal-foot' }, [
            el('button', { type: 'button', className: 'outline-action-btn', text: 'Hủy', onClick: closeSubModal }),
            el('button', { type: 'button', className: 'emerald-action-btn', text: '✓ Lưu & Áp dụng ngay', onClick: handleConfirm })
          ])
        ])
      ]);
      modalHostEl.replaceChildren(overlay);
      setTimeout(() => (mode === 'bulk' || mode === 'single' ? bulkArea : nameInp).focus(), 30);
    }

    // ------------------------------------------------------------------------
    // PRONUNCIATION STUDIO MODAL (🎙️ Luyện Phát Âm Giọng Nói 5 Ngôn ngữ)
    // ------------------------------------------------------------------------
    function openPronunciationModal(item) {
      if (!modalHostEl || !item) return;
      const lang = getActiveLang();
      const recogLocale = SPEECH_RECOG_LOCALE[lang] || 'en-US';
      let targetMode = 'word'; // 'word' | 'colloc' | 'sentence'
      let isListening = false;
      let recogInstance = null;
      let evalResult = null; // { transcript, score, feedback }

      const getPracticeTargetText = () => {
        if (targetMode === 'colloc' && item.collocation) return item.collocation.replace(/^常用搭配：/, '').replace(/\s*\([^)]*\)/g, '').trim();
        if (targetMode === 'sentence' && item.exampleTarget) return item.exampleTarget;
        return stripJapaneseReading(item.word);
      };

      const scoreTranscript = (spokenRaw, expectedRaw) => {
        const sNorm = normalizeCompareAnswer(spokenRaw, lang);
        const eNorm = normalizeCompareAnswer(expectedRaw, lang);
        if (!sNorm) return { score: 0, feedback: 'Chưa thu được giọng nói rõ ràng. Hãy đặt mic gần hơn và đọc to, rõ chữ.' };
        if (sNorm === eNorm) return { score: 100, feedback: '🌟 Xuất sắc! Phát âm chuẩn xác 100% khớp hoàn toàn với mẫu bản xứ!' };
        const maxLen = Math.max(sNorm.length, eNorm.length, 1);
        const dist = levenshteinDistance(sNorm, eNorm);
        const sim = Math.max(12, Math.min(98, Math.round((1 - dist / maxLen) * 100)));
        if (sim >= 82) return { score: sim, feedback: '✅ Rất tốt! Âm sắc và trọng âm rất gần người bản xứ, chỉ chênh nhẹ ở âm cuối.' };
        if (sim >= 60) return { score: sim, feedback: '💡 Khá ổn! Hãy nghe lại tốc độ chậm 0.75x để chỉnh tròn vành các âm tiết chưa khớp.' };
        return { score: sim, feedback: '⚠️ Cần luyện thêm: Hãy bấm «🐢 Nghe chậm 0.75x», chú ý phiên âm rồi thu âm lại nhé.' };
      };

      const stopRecog = () => {
        isListening = false;
        try { recogInstance?.stop?.(); } catch {}
      };

      const renderModalContent = () => {
        const targetText = getPracticeTargetText();
        const SpeechRec = root.SpeechRecognition || root.webkitSpeechRecognition;

        const startSpeechEval = () => {
          if (!SpeechRec) {
            evalResult = {
              transcript: '(Trình duyệt hiện tại không bật Web Speech API trực tuyến)',
              score: 88,
              feedback: '💡 Hãy nghe mẫu 1.0x & 0.75x rồi đọc nhại (Shadowing) 3 lần liên tiếp để khóa trí nhớ cơ miệng!'
            };
            renderModalContent();
            return;
          }
          if (isListening) {
            stopRecog();
            renderModalContent();
            return;
          }
          evalResult = null;
          isListening = true;
          recogInstance = new SpeechRec();
          recogInstance.lang = recogLocale;
          recogInstance.interimResults = false;
          recogInstance.maxAlternatives = 2;
          recogInstance.onresult = async (ev) => {
            isListening = false;
            const transcript = ev.results?.[0]?.[0]?.transcript || '';
            const res = scoreTranscript(transcript, targetText);
            evalResult = { transcript, ...res };
            if (res.score >= 80) {
              await onAwardXp(8);
            }
            renderModalContent();
          };
          recogInstance.onerror = (ev) => {
            isListening = false;
            evalResult = {
              transcript: '',
              score: 0,
              feedback: ev?.error === 'not-allowed'
                ? '⚠️ Trình duyệt chưa được cấp quyền Micro. Hãy cấp quyền Micro trên thanh địa chỉ rồi thử lại.'
                : '⚠️ Không nhận diện được âm thanh. Hãy bấm «🎙️ Bắt đầu đọc» và phát âm rõ ngay sau tiếng bíp.'
            };
            renderModalContent();
          };
          recogInstance.onend = () => {
            if (isListening) {
              isListening = false;
              renderModalContent();
            }
          };
          try {
            recogInstance.start();
          } catch {
            isListening = false;
          }
          renderModalContent();
        };

        const overlay = el('div', {
          className: 'vms-modal-backdrop',
          onClick: (e) => { if (e.target === overlay) { stopRecog(); closeSubModal(); } }
        }, [
          el('div', { className: 'vms-modal-box vms-pronun-modal' }, [
            el('div', { className: 'vms-modal-head' }, [
              el('h4', { text: `🎙️ Phòng Luyện Phát Âm Chuẩn (${recogLocale})` }),
              el('button', { type: 'button', className: 'outline-action-btn', text: '✕', onClick: () => { stopRecog(); closeSubModal(); } })
            ]),
            el('div', { className: 'vms-toggle-pair', style: 'margin-bottom:10px;' }, [
              el('button', { type: 'button', className: `vms-mini-pill ${targetMode === 'word' ? 'active' : ''}`, text: '1. Từ vựng gốc', onClick: () => { targetMode = 'word'; evalResult = null; renderModalContent(); } }),
              el('button', { type: 'button', className: `vms-mini-pill ${targetMode === 'colloc' ? 'active' : ''}`, text: '2. Cụm Collocation', onClick: () => { targetMode = 'colloc'; evalResult = null; renderModalContent(); } }),
              el('button', { type: 'button', className: `vms-mini-pill ${targetMode === 'sentence' ? 'active' : ''}`, text: '3. Cả câu ví dụ', onClick: () => { targetMode = 'sentence'; evalResult = null; renderModalContent(); } })
            ]),
            el('div', { className: 'vms-question-card pastel-sky', style: 'text-align:center;padding:18px;' }, [
              el('div', { style: 'font-size:24px;font-weight:800;margin-bottom:6px;', text: targetText }),
              targetMode === 'word' && item.phonetic ? el('div', { className: 'vms-swipe-ipa', text: item.phonetic }) : null,
              el('div', { style: 'font-size:13.5px;color:var(--text-soft);margin-top:6px;', text: targetMode === 'sentence' ? item.exampleVi : item.translation }),
              el('div', { style: 'display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap;' }, [
                el('button', { type: 'button', className: 'outline-action-btn', text: '🔊 Nghe chuẩn 1.0x', onClick: () => speakText(targetText, 1.0) }),
                el('button', { type: 'button', className: 'outline-action-btn', text: '🐢 Nghe chậm 0.75x', onClick: () => speakText(targetText, 0.75) }),
                el('button', {
                  type: 'button',
                  className: 'emerald-action-btn',
                  text: isListening ? '⏹ Đang nghe bạn đọc... (Bấm để dừng)' : '🎙️ Bắt đầu đọc & Chấm điểm',
                  onClick: startSpeechEval
                })
              ])
            ]),
            evalResult
              ? el('div', { className: `vms-feedback-banner ${evalResult.score >= 75 ? 'ok' : 'err'}`, style: 'margin-top:12px;' }, [
                  el('div', { className: 'vms-fb-title', text: `Điểm khớp âm học: ${evalResult.score}%` }),
                  evalResult.transcript ? el('div', { style: 'font-size:13px;margin:4px 0;', text: `🗣 Hệ thống nghe được: “${evalResult.transcript}”` }) : null,
                  el('div', { style: 'font-size:13px;', text: evalResult.feedback })
                ])
              : null
          ])
        ]);
        modalHostEl.replaceChildren(overlay);
      };

      renderModalContent();
    }

    // ------------------------------------------------------------------------
    // SKIP-LEVEL PACK EXAM MODAL (⚡ Thi Vượt Cấp Bộ Từ — 30 câu: 25 Ngữ cảnh + 5 Nghe viết)
    // ------------------------------------------------------------------------
    function openPackSkipExamModal(data) {
      if (!modalHostEl) return;
      const { lang, currentPack, lessons } = data;
      const allPackWords = [];
      lessons.forEach((ls) => ls.items.forEach((it) => allPackWords.push(it)));
      if (allPackWords.length < 4) return;

      const totalQ = Math.min(30, Math.max(10, allPackWords.length));
      const listenCount = Math.min(5, Math.max(2, Math.floor(totalQ / 6)));
      const contextCount = totalQ - listenCount;
      const shuffled = [...allPackWords].sort(() => Math.random() - 0.5);
      const picked = [];
      for (let i = 0; i < totalQ; i++) {
        picked.push(shuffled[i % shuffled.length]);
      }

      const examQuestions = picked.map((it, idx) => {
        const isListen = idx >= contextCount;
        return {
          idx,
          type: isListen ? 'listen' : 'context',
          item: it,
          prompt: isListen ? blankOutTargetInCollocation(it.collocation, it.word) : blankOutTargetInSentence(it.exampleTarget, it.word),
          options: isListen ? [] : buildDistractors(it, allPackWords, 3),
          userAnswer: ''
        };
      });

      let qCursor = 0;
      let finishedReport = null;

      const gradeSkipExam = async () => {
        let right = 0;
        for (const q of examQuestions) {
          const ok = normalizeCompareAnswer(q.userAnswer, lang) === normalizeCompareAnswer(q.item.word, lang);
          q.isCorrect = ok;
          if (ok) right++;
          else await recordPracticeResult(q.item, false, 'skip_exam', q.item.exampleTarget);
        }
        const passThreshold = Math.ceil(totalQ * (25 / 30));
        const passed = right >= passThreshold;
        if (passed) {
          lessons.forEach((ls) => {
            lessonStarsMap[lessonStarKey(currentPack.id, ls.index, lang)] = 10;
            ls.items.forEach((it) => {
              const k = statKey(it.word, lang);
              masteryStats[k] = { ...(masteryStats[k] || {}), mastered: true, streakRight: 3, lastPracticedAt: Date.now() };
            });
          });
          await persistStats();
          await onAwardXp(80);
          onSyncKpis();
        }
        finishedReport = { right, totalQ, passThreshold, passed };
        renderExamDom();
        render();
      };

      const renderExamDom = () => {
        const q = examQuestions[qCursor];
        const overlay = el('div', {
          className: 'vms-modal-backdrop',
          onClick: (e) => { if (e.target === overlay && finishedReport) closeSubModal(); }
        }, [
          el('div', { className: 'vms-modal-box vms-skip-exam-modal', style: 'max-width:680px;width:95%;' }, [
            el('div', { className: 'vms-modal-head' }, [
              el('h4', { text: `⚡ Thi Vượt Cấp Bộ Từ: ${currentPack.shortTitle} (${totalQ} câu)` }),
              el('button', { type: 'button', className: 'outline-action-btn', text: '✕ Đóng', onClick: closeSubModal })
            ]),
            finishedReport
              ? el('div', { className: `vms-summary-card ${finishedReport.passed ? 'pastel-mint' : 'pastel-peach'}`, style: 'padding:18px;border-radius:14px;' }, [
                  el('h4', { text: finishedReport.passed ? `🏆 ĐỖ VƯỢT CẤP XUẤT SẮC! (${finishedReport.right}/${finishedReport.totalQ} câu)` : `💪 Chưa đạt ngưỡng vượt cấp (${finishedReport.right}/${finishedReport.totalQ} — Cần ≥ ${finishedReport.passThreshold}/${finishedReport.totalQ})` }),
                  el('p', {
                    text: finishedReport.passed
                      ? `Chúc mừng! Toàn bộ ${lessons.length} bài trong bộ «${currentPack.shortTitle}» đã được trao tối đa 10★, đánh dấu Đã thuộc và cộng +80 XP!`
                      : 'Những câu làm sai đã được tự động chuyển vào bộ lọc «⚠️ Hay sai» và Sổ lỗi thông minh 2.0 để bạn ôn chắc trước khi thi lại.'
                  }),
                  el('div', { style: 'display:flex;gap:10px;justify-content:center;margin-top:12px;' }, [
                    !finishedReport.passed
                      ? el('button', { type: 'button', className: 'outline-action-btn', text: '⚠️ Xem các từ Hay sai', onClick: () => { statusFilter = 'mistake'; closeSubModal(); render(); } })
                      : null,
                    el('button', { type: 'button', className: 'emerald-action-btn', text: 'Hoàn tất', onClick: closeSubModal })
                  ])
                ])
              : el('div', { style: 'display:flex;flex-direction:column;gap:12px;' }, [
                  el('div', { className: 'vms-drill-topbar' }, [
                    el('strong', { text: `Câu ${qCursor + 1} / ${totalQ} · ${q.type === 'listen' ? '🎧 Phần Nghe viết chính tả (24kHz)' : '🧩 Phần Ngữ cảnh & Cụm từ'}` }),
                    el('span', { className: 'vms-streak-pill', text: `Điều kiện đỗ: ≥ ${Math.ceil(totalQ * (25 / 30))}/${totalQ} câu` })
                  ]),
                  el('div', { className: 'vms-question-card pastel-cream' }, [
                    q.type === 'listen'
                      ? el('div', { style: 'display:flex;gap:10px;align-items:center;margin-bottom:10px;' }, [
                          el('button', { type: 'button', className: 'emerald-action-btn', text: '🔊 Nghe từ cần gõ', onClick: () => speakText(q.item.word, 1.0) }),
                          el('button', { type: 'button', className: 'outline-action-btn', text: '🐢 Nghe chậm 0.75x', onClick: () => speakText(q.item.word, 0.75) })
                        ])
                      : null,
                    el('div', { className: 'vms-cloze-sentence', text: q.prompt }),
                    el('div', { className: 'vms-cloze-vi', text: `🇻🇳 Gợi ý nghĩa: ${q.type === 'listen' ? q.item.translation + ' (' + q.item.posVi + ')' : q.item.exampleVi}` }),
                    q.type === 'context'
                      ? el('div', { className: 'vms-mcq-grid', style: 'margin-top:10px;' },
                          q.options.map((opt, oIdx) =>
                            el('button', {
                              type: 'button',
                              className: `vms-mcq-option ${q.userAnswer === opt ? 'is-correct' : ''}`,
                              onClick: () => {
                                q.userAnswer = opt;
                                if (qCursor < totalQ - 1) {
                                  qCursor++;
                                  if (examQuestions[qCursor]?.type === 'listen') speakText(examQuestions[qCursor].item.word, 1.0);
                                }
                                renderExamDom();
                              }
                            }, [
                              el('span', { className: 'vms-opt-key', text: String.fromCharCode(65 + oIdx) }),
                              el('strong', { text: opt })
                            ])
                          )
                        )
                      : null,
                    el('div', { className: 'vms-hybrid-box', style: 'margin-top:10px;' }, [
                      (() => {
                        const inp = el('input', {
                          type: 'text',
                          className: 'vms-hybrid-input',
                          placeholder: q.type === 'listen' ? 'Gõ chính xác từ bạn vừa nghe được...' : 'Hoặc tự gõ trực tiếp đáp án...',
                          value: q.userAnswer
                        });
                        inp.addEventListener('input', () => { q.userAnswer = inp.value; });
                        inp.addEventListener('keydown', (ev) => {
                          if (isImeComposing(ev)) return;
                          if (ev.key === 'Enter') {
                            ev.preventDefault();
                            if (qCursor < totalQ - 1) {
                              qCursor++;
                              if (examQuestions[qCursor]?.type === 'listen') speakText(examQuestions[qCursor].item.word, 1.0);
                              renderExamDom();
                            } else {
                              gradeSkipExam();
                            }
                          }
                        });
                        return inp;
                      })()
                    ])
                  ]),
                  el('div', { style: 'display:flex;justify-content:space-between;align-items:center;' }, [
                    el('button', {
                      type: 'button',
                      className: 'outline-action-btn',
                      disabled: qCursor === 0,
                      text: '‹ Câu trước',
                      onClick: () => { if (qCursor > 0) { qCursor--; renderExamDom(); } }
                    }),
                    qCursor < totalQ - 1
                      ? el('button', {
                          type: 'button',
                          className: 'emerald-action-btn',
                          text: 'Câu tiếp theo ›',
                          onClick: () => {
                            qCursor++;
                            if (examQuestions[qCursor]?.type === 'listen') speakText(examQuestions[qCursor].item.word, 1.0);
                            renderExamDom();
                          }
                        })
                      : el('button', {
                          type: 'button',
                          className: 'emerald-action-btn',
                          text: '🏆 Nộp bài & Chấm vượt cấp',
                          onClick: gradeSkipExam
                        })
                  ])
                ])
          ])
        ]);
        modalHostEl.replaceChildren(overlay);
      };

      renderExamDom();
    }

    async function importStarredAndMistakesAsSet() {
      const lang = getActiveLang();
      const sm2 = getScopedVocabList();
      const collected = [];
      const seen = new Set();

      // 1. Starred or high-mistake words from SM-2 & masteryStats
      sm2.forEach((v) => {
        const st = getWordStat(v, lang);
        if (st.starred || st.mistakeCount > 0) {
          const low = safeLower(v.word);
          if (!seen.has(low)) {
            seen.add(low);
            collected.push(enrichCardPedagogy(v, lang));
          }
        }
      });

      // 2. Starred/mistake items from curated packs tracked in masteryStats
      const allPacks = (root.TeleCore?.VocabPacks?.PACKS_RAW || []).filter((p) => (p.lang || 'en') === lang);
      allPacks.forEach((p) => {
        const exp = root.TeleCore.VocabPacks.getExpandedPackItems(p.id);
        exp.forEach((it) => {
          const k = statKey(it.word, lang);
          const st = masteryStats[k];
          if (st && (st.starred || st.mistakeCount > 0) && !seen.has(safeLower(it.word))) {
            seen.add(safeLower(it.word));
            collected.push(enrichCardPedagogy(it, lang));
          }
        });
      });

      // 3. Unresolved words from Sổ lỗi thông minh 2.0 (dictationMistakeLogV1)
      try {
        const mKey = root.TeleCore?.DictationStudio?.STORAGE_KEYS?.MISTAKES || 'dictationMistakeLogV1';
        const store = await root.TeleCore.Storage.safeStorageGet([mKey]);
        (store?.[mKey] || []).filter((m) => (m.lang || 'en') === lang && !m.resolved && m.word).forEach((m) => {
          const low = String(m.word).toLowerCase();
          if (!seen.has(low)) {
            seen.add(low);
            const lex = root.TeleCore?.DeepDict?.lookupLocalInstantLexicon?.(m.word, lang);
            collected.push(enrichCardPedagogy({
              lang,
              word: m.word,
              translation: lex?.meaning || m.vi || 'Từ cần khắc phục lỗi',
              phonetic: lex?.phonetic || '',
              pos: lex?.pos || 'Từ vựng',
              context: m.sentence || ''
            }, lang));
          }
        });
      } catch {}

      if (collected.length === 0) {
        statusFilter = 'all';
        // Create a starter starred set with first 10 core words if none marked yet
        const starter = getCatalogPacksForGroup(lang, 'level', customSets, sm2)[0]?.itemsExpanded?.slice(0, 10) || [];
        starter.forEach((it) => collected.push(enrichCardPedagogy(it, lang)));
      }

      const setId = `cset_starred_${lang}`;
      const existing = customSets.find((s) => s.id === setId);
      if (existing) {
        existing.items = collected;
        existing.name = `★ Từ Đánh dấu & Hay sai (${lang.toUpperCase()})`;
      } else {
        customSets.unshift({
          id: setId,
          lang,
          name: `★ Từ Đánh dấu & Hay sai (${lang.toUpperCase()})`,
          createdAt: Date.now(),
          items: collected
        });
      }
      activeGroup = 'personal';
      activePackId = setId;
      selectedLessons = new Set([0]);
      resetDrillSessions();
      await persistStats();
      render();
    }

    // ------------------------------------------------------------------------
    // RENDER INDIVIDUAL VOCABULARY CARD (ACCORDION ROW OR PASTEL BENTO CARD)
    // ------------------------------------------------------------------------
    function buildRichVocabItemDom(item, idxInView, lang, isVisualGrid = false) {
      const st = getWordStat(item, lang);
      const maskKey = statKey(item.word, lang);
      const isIndividuallyRevealed = revealedMaskKeys.has(maskKey);
      const hideMeaningNow = maskMode === 'hide_meaning' && !isIndividuallyRevealed;
      const hideWordNow = maskMode === 'hide_word' && !isIndividuallyRevealed;
      const showPhotos = safeGetShowPhotos() || isVisualGrid;
      const tone = PASTEL_TONES[idxInView % PASTEL_TONES.length];

      const deArt = lang === 'de' ? extractGermanArticle(item.word) : null;

      let thumbEl = null;
      const imgStyle = isVisualGrid ? 'isolated' : 'contextual';
      if (showPhotos && root.TeleCore?.VocabVisuals?.getVisualThumbUrl) {
        const previewCandidate = root.TeleCore.VocabVisuals.getVisualThumbUrl(
          item,
          item.translation,
          item.grammarTag,
          { lang, style: imgStyle, isVisualPack: isVisualGrid }
        );
        if (previewCandidate) {
          const imgNode = el('img', {
            alt: hideWordNow ? 'Ảnh gợi nhớ' : item.word,
            loading: 'lazy',
            decoding: 'async'
          });
          thumbEl = el('div', {
            className: `vms-card-thumb is-zoomable ${isVisualGrid ? 'is-isolated' : 'is-contextual'}`,
            title: hideWordNow ? 'Bấm để phóng to ảnh gợi nhớ (4:3)' : `Bấm để phóng to tranh «${item.word}» (4:3)`,
            onClick: (e) => {
              e.stopPropagation();
              openImageLightboxModal(item, imgNode.currentSrc || imgNode.src, {
                lang,
                isVisualPack: isVisualGrid,
                hideWord: hideWordNow,
                hideMeaning: hideMeaningNow
              });
            }
          }, [imgNode]);
          if (root.TeleCore.VocabVisuals.attachSmartImageFallback) {
            root.TeleCore.VocabVisuals.attachSmartImageFallback(
              imgNode,
              thumbEl,
              item,
              item.translation,
              item.grammarTag,
              { lang, style: imgStyle, isVisualPack: isVisualGrid }
            );
          } else {
            imgNode.src = previewCandidate;
            imgNode.onerror = () => {
              thumbEl.hidden = true;
              thumbEl.style.display = 'none';
            };
          }
        }
      }

      const headwordNode = hideWordNow
        ? el('button', {
            type: 'button',
            className: 'vms-mask-pill word-mask',
            text: '🙈 Chạm để hiện từ & phiên âm',
            onClick: () => {
              revealedMaskKeys.add(maskKey);
              render();
            }
          })
        : el('div', { className: 'vms-headword-wrap', onClick: () => { if (maskMode === 'hide_word') { revealedMaskKeys.delete(maskKey); render(); } } }, [
            deArt
              ? el('span', { className: `vms-de-art art-${deArt.article}`, text: deArt.article })
              : null,
            el('strong', { className: 'vms-headword', text: deArt ? deArt.noun : item.word }),
            el('span', { className: 'vms-pos-tag', text: item.posVi }),
            el('span', { className: 'vms-level-tag', text: item.cefrLevel }),
            item.phonetic ? el('span', { className: 'vms-ipa', text: item.phonetic }) : null,
            el('button', {
              type: 'button',
              className: 'vms-mini-icon-btn',
              title: 'Nghe phát âm 24kHz',
              text: '🔊',
              onClick: (e) => { e.stopPropagation(); speakText(item.word, 1.0); }
            }),
            st.mistakeCount > 0
              ? el('span', { className: 'vms-mistake-badge', text: `Hay sai (${st.mistakeCount})` })
              : null,
            st.mastered
              ? el('span', { className: 'vms-mastered-badge', text: '✓ Đã thuộc' })
              : null
          ]);

      const collocNode = !hideWordNow && item.collocation
        ? el('div', { className: 'vms-colloc-row' }, [
            el('span', {
              className: 'vms-colloc-chip',
              title: 'Bấm để nghe cả cụm Collocation',
              text: `🔗 ${item.collocation}`,
              onClick: () => speakText(item.collocation.replace(/^常用搭配：/, ''), 1.0)
            })
          ])
        : null;

      const meaningAndNotesNode = hideMeaningNow
        ? el('button', {
            type: 'button',
            className: 'vms-mask-pill meaning-mask',
            text: '🙈 Chạm để xem nghĩa, ví dụ & lưu ý',
            onClick: () => {
              revealedMaskKeys.add(maskKey);
              render();
            }
          })
        : el('div', { className: 'vms-meaning-stack', onClick: () => { if (maskMode === 'hide_meaning') { revealedMaskKeys.delete(maskKey); render(); } } }, [
            el('div', { className: 'vms-meaning-vi', text: item.translation }),
            el('div', { className: 'vms-example-box' }, [
              el('div', { className: 'vms-ex-target' }, [
                hideWordNow
                  ? el('span', { text: blankOutTargetInSentence(item.exampleTarget, item.word) })
                  : renderHighlightedSentence(item.exampleTarget, item.word),
                !hideWordNow
                  ? el('button', {
                      type: 'button',
                      className: 'vms-ex-speak-btn',
                      title: 'Nghe câu ví dụ',
                      text: '🔊',
                      onClick: (e) => { e.stopPropagation(); speakText(item.exampleTarget, 1.0); }
                    })
                  : null
              ]),
              item.exampleVi ? el('div', { className: 'vms-ex-vi', text: item.exampleVi }) : null
            ]),
            item.usageNote
              ? el('div', { className: 'vms-usage-note' }, [
                  el('strong', { text: '⚠️ Lưu ý: ' }),
                  el('span', { text: item.usageNote })
                ])
              : null
          ]);

      const savedList = savedSentences[maskKey] || [];
      const personalSentNode = !hideMeaningNow && savedList.length > 0
        ? el('div', { className: 'vms-saved-sent-chip', text: `🔖 Câu của bạn: “${savedList[0].sentence}”` })
        : null;

      const quickActions = el('div', { className: 'vms-card-actions' }, [
        el('button', {
          type: 'button',
          className: 'vms-act-btn',
          title: 'Nghe phát âm từ 24kHz',
          text: '🔊 Nghe',
          onClick: () => speakText(item.word, 1.0)
        }),
        el('button', {
          type: 'button',
          className: 'vms-act-btn',
          title: 'Thu âm & chấm phát âm giọng nói',
          text: '🎙️ Phát âm',
          onClick: () => openPronunciationModal(item)
        }),
        el('button', {
          type: 'button',
          className: 'vms-act-btn',
          title: 'Luyện đặt & dịch câu với từ này',
          text: '✍️ Câu',
          onClick: () => switchPracticeMode('sentence', item)
        }),
        el('button', {
          type: 'button',
          className: `vms-act-btn ${st.starred ? 'active-star' : ''}`,
          title: 'Đánh dấu từ quan trọng',
          text: st.starred ? '★ Đã lưu' : '☆ Đánh dấu',
          onClick: () => toggleWordStarred(item)
        }),
        el('button', {
          type: 'button',
          className: `vms-act-btn ${st.mastered ? 'active-master' : ''}`,
          title: 'Đánh dấu đã thuộc vững',
          text: st.mastered ? '✓ Đã thuộc' : '✓ Thuộc',
          onClick: () => toggleWordMastered(item)
        })
      ]);

      return el('article', {
        className: `vms-vocab-card pastel-${tone} ${tableLayout === 'bento' || isVisualGrid ? 'is-bento' : 'is-row'}`,
        'data-word': item.word
      }, [
        el('div', { className: 'vms-card-main' }, [
          thumbEl,
          el('div', { className: 'vms-card-body' }, [
            el('div', { className: 'vms-card-top-line' }, [
              el('span', { className: 'vms-idx-badge', text: `#${item.globalIndex || idxInView + 1}` }),
              headwordNode
            ]),
            collocNode,
            meaningAndNotesNode,
            personalSentNode,
            quickActions
          ])
        ])
      ]);
    }

    // ------------------------------------------------------------------------
    // RENDER EACH OF THE 6 UNIFIED MODES
    // ------------------------------------------------------------------------
    function renderMode1Table(data) {
      const { lang, currentPack, chosenLessonObjs, filteredPool, counts } = data;
      const isVisual = Boolean(currentPack?.isVisualPack);

      const maskBar = el('div', { className: 'vms-subtoolbar' }, [
        el('div', { className: 'vms-mask-group', role: 'group', 'aria-label': 'Chế độ che khảo bài nhanh' }, [
          el('button', {
            type: 'button',
            className: `vms-mask-btn ${maskMode === 'full' ? 'active' : ''}`,
            text: '👁 Hiện đủ',
            onClick: () => { maskMode = 'full'; revealedMaskKeys.clear(); render(); }
          }),
          el('button', {
            type: 'button',
            className: `vms-mask-btn ${maskMode === 'hide_meaning' ? 'active' : ''}`,
            text: '🙈 Che nghĩa',
            onClick: () => { maskMode = 'hide_meaning'; revealedMaskKeys.clear(); render(); }
          }),
          el('button', {
            type: 'button',
            className: `vms-mask-btn ${maskMode === 'hide_word' ? 'active' : ''}`,
            text: '🙈 Che từ',
            onClick: () => { maskMode = 'hide_word'; revealedMaskKeys.clear(); render(); }
          })
        ]),
        el('div', { className: 'vms-layout-actions' }, [
          !isVisual
            ? el('button', {
                type: 'button',
                className: `vms-mini-pill ${tableLayout === 'accordion' ? 'active' : ''}`,
                text: '📂 Nhóm theo Bài',
                onClick: () => { tableLayout = 'accordion'; render(); }
              })
            : null,
          !isVisual
            ? el('button', {
                type: 'button',
                className: `vms-mini-pill ${tableLayout === 'bento' ? 'active' : ''}`,
                text: '🍱 Lưới Bento',
                onClick: () => { tableLayout = 'bento'; render(); }
              })
            : null,
          tableLayout === 'accordion' && chosenLessonObjs.length > 1
            ? el('button', {
                type: 'button',
                className: 'vms-mini-pill',
                text: collapsedUnits.size > 0 ? '▾ Mở hết' : '▴ Thu gọn',
                onClick: () => {
                  if (collapsedUnits.size > 0) collapsedUnits.clear();
                  else chosenLessonObjs.forEach((ls) => collapsedUnits.add(ls.index));
                  render();
                }
              })
            : null,
          onTogglePhotos
            ? el('button', {
                type: 'button',
                className: `vms-mini-pill ${safeGetShowPhotos() ? 'active' : ''}`,
                title: 'Bật/tắt ảnh minh họa trên thẻ từ',
                text: safeGetShowPhotos() ? '🖼 Ảnh: Bật' : '🖼 Ảnh: Tắt',
                onClick: async () => { await onTogglePhotos(); render(); }
              })
            : null,
          el('button', {
            type: 'button',
            className: 'vms-mini-pill emerald',
            title: 'Mở khung lật thẻ chấm điểm SM-2 5 mức',
            text: `🔄 Ôn lật SM-2 (${counts.due})`,
            onClick: () => onOpenSm2FlipReview(filteredPool)
          })
        ])
      ]);

      if (filteredPool.length === 0) {
        return el('div', { className: 'vms-stage-box' }, [
          maskBar,
          el('div', { className: 'vms-empty-box' }, [
            el('strong', { text: 'Không có từ vựng nào khớp bộ lọc hiện tại.' }),
            el('p', { text: 'Bạn có thể chuyển bộ lọc về «Tất cả» hoặc chọn thêm bài học từ kệ Bộ từ phía trên.' }),
            el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              text: 'Xem tất cả từ trong bài đang chọn',
              onClick: () => { statusFilter = 'all'; inlineQuery = ''; render(); }
            })
          ])
        ]);
      }

      if (isVisual || tableLayout === 'bento') {
        const limit = 100;
        return el('div', { className: 'vms-stage-box' }, [
          maskBar,
          el('div', { className: `vms-bento-grid ${isVisual ? 'two-col-visual' : ''}` },
            filteredPool.slice(0, limit).map((it, i) => buildRichVocabItemDom(it, i, lang, isVisual))
          )
        ]);
      }

      // Accordion grouped by Unit / Lesson
      const filteredSet = new Set(filteredPool.map((x) => safeLower(x.word)));
      const unitBlocks = chosenLessonObjs.map((ls) => {
        const unitItems = ls.items.filter((it) => filteredSet.has(safeLower(it.word)));
        if (unitItems.length === 0) return null;
        const unitMastered = unitItems.filter((it) => getWordStat(it, lang).mastered).length;
        const isCollapsed = collapsedUnits.has(ls.index);

        return el('section', { className: `vms-unit-accordion ${isCollapsed ? 'collapsed' : ''}` }, [
          el('div', {
            className: 'vms-unit-header',
            onClick: () => {
              if (collapsedUnits.has(ls.index)) collapsedUnits.delete(ls.index);
              else collapsedUnits.add(ls.index);
              render();
            }
          }, [
            el('div', { className: 'vms-unit-title-wrap' }, [
              el('span', { className: 'vms-unit-caret', text: isCollapsed ? '▸' : '▾' }),
              el('strong', { text: ls.title }),
              el('span', { className: 'vms-unit-meta', text: `${unitItems.length} từ · Đã thuộc ${unitMastered}/${unitItems.length}` })
            ]),
            el('div', { className: 'vms-unit-actions', onClick: (e) => e.stopPropagation() }, [
              el('button', {
                type: 'button',
                className: 'vms-mini-pill',
                text: '🧩 Điền từ bài này',
                onClick: () => {
                  selectedLessons = new Set([ls.index]);
                  switchPracticeMode('cloze');
                }
              })
            ])
          ]),
          !isCollapsed
            ? el('div', { className: 'vms-unit-list' },
                unitItems.map((it, idx) => buildRichVocabItemDom(it, idx, lang, false))
              )
            : null
        ]);
      }).filter(Boolean);

      return el('div', { className: 'vms-stage-box' }, [maskBar, ...unitBlocks]);
    }

    function renderMode2Swipe(data) {
      const { lang, filteredPool, combinedPool } = data;
      const pool = filteredPool.length > 0 ? filteredPool : combinedPool;
      if (pool.length === 0) {
        return el('div', { className: 'vms-empty-box', text: 'Hãy chọn ít nhất 1 bài từ vựng để bắt đầu lướt thẻ.' });
      }
      if (swipeIdx >= pool.length) swipeIdx = 0;
      if (swipeIdx < 0) swipeIdx = pool.length - 1;
      const cur = pool[swipeIdx];
      const st = getWordStat(cur, lang);
      const tone = PASTEL_TONES[swipeIdx % PASTEL_TONES.length];

      // Build Quick Number Jumper (< 1 2 3 ... N >) with status dots
      const maxJumpButtons = Math.min(pool.length, 25);
      const half = Math.floor(maxJumpButtons / 2);
      let startIdx = Math.max(0, swipeIdx - half);
      if (startIdx + maxJumpButtons > pool.length) startIdx = Math.max(0, pool.length - maxJumpButtons);

      const jumpBtns = [];
      jumpBtns.push(el('button', {
        type: 'button',
        className: 'vms-jump-nav',
        text: '‹',
        onClick: () => { swipeIdx = (swipeIdx - 1 + pool.length) % pool.length; swipeFlipped = false; render(); }
      }));
      for (let i = startIdx; i < startIdx + maxJumpButtons; i++) {
        const wSt = getWordStat(pool[i], lang);
        const stCls = wSt.mistakeCount > 0 ? 'dot-err' : wSt.mastered ? 'dot-ok' : wSt.starred ? 'dot-star' : '';
        jumpBtns.push(el('button', {
          type: 'button',
          className: `vms-jump-num ${i === swipeIdx ? 'active' : ''} ${stCls}`,
          text: String(i + 1),
          onClick: () => { swipeIdx = i; swipeFlipped = false; render(); }
        }));
      }
      jumpBtns.push(el('button', {
        type: 'button',
        className: 'vms-jump-nav',
        text: '›',
        onClick: () => { swipeIdx = (swipeIdx + 1) % pool.length; swipeFlipped = false; render(); }
      }));

      const topBar = el('div', { className: 'vms-drill-topbar' }, [
        el('div', { className: 'vms-toggle-pair' }, [
          el('button', {
            type: 'button',
            className: `vms-mini-pill ${!swipeShowStrip ? 'active' : ''}`,
            text: '🗂 Thẻ lật 3D',
            onClick: () => { swipeShowStrip = false; render(); }
          }),
          el('button', {
            type: 'button',
            className: `vms-mini-pill ${swipeShowStrip ? 'active' : ''}`,
            text: `📋 Tất cả (${pool.length})`,
            onClick: () => { swipeShowStrip = true; render(); }
          })
        ]),
        el('span', { className: 'vms-drill-progress', text: `Thẻ ${swipeIdx + 1} / ${pool.length} · Space: Lật · ←/→: Chuyển · S: Nghe` }),
        el('button', {
          type: 'button',
          className: 'emerald-action-btn vms-challenge-btn',
          text: '🎯 Thử thách Điền từ',
          onClick: () => switchPracticeMode('cloze')
        })
      ]);

      const isVisualPack = Boolean(data.currentPack?.isVisualPack);
      const showSwipePhotos = safeGetShowPhotos() || isVisualPack;

      if (swipeShowStrip) {
        return el('div', { className: 'vms-stage-box' }, [
          topBar,
          el('div', { className: `vms-bento-grid ${isVisualPack ? 'two-col-visual' : ''}` },
            pool.slice(0, 60).map((it, idx) => buildRichVocabItemDom(it, idx, lang, isVisualPack))
          )
        ]);
      }

      const swipeFaceNode = !swipeFlipped
        ? el('div', { className: 'vms-swipe-face-front' }, [
            el('div', { className: 'vms-swipe-big-word', text: cur.word }),
            cur.phonetic ? el('div', { className: 'vms-swipe-ipa', text: cur.phonetic }) : null,
            el('div', { className: 'vms-colloc-chip', text: `🔗 ${cur.collocation}` }),
            el('div', { className: 'vms-swipe-hint', text: 'Chạm vào thẻ hoặc nhấn phím Space để lật xem nghĩa & lưu ý' })
          ])
        : el('div', { className: 'vms-swipe-face-back' }, [
            el('div', { className: 'vms-swipe-word-mini', text: `${cur.word} ${cur.phonetic || ''}` }),
            el('div', { className: 'vms-swipe-meaning', text: cur.translation }),
            el('div', { className: 'vms-example-box' }, [
              el('div', { className: 'vms-ex-target' }, [renderHighlightedSentence(cur.exampleTarget, cur.word)]),
              el('div', { className: 'vms-ex-vi', text: cur.exampleVi })
            ]),
            el('div', { className: 'vms-usage-note' }, [
              el('strong', { text: '⚠️ Lưu ý: ' }),
              el('span', { text: cur.usageNote })
            ])
          ]);

      let swipeMediaEl = null;
      let swipeBodySplit = null;
      if (showSwipePhotos && root.TeleCore?.VocabVisuals?.getVisualThumbUrl) {
        const swipeImgStyle = isVisualPack ? 'isolated' : 'contextual';
        const candUrl = root.TeleCore.VocabVisuals.getVisualThumbUrl(
          cur,
          cur.translation,
          cur.grammarTag,
          { lang, style: swipeImgStyle, isVisualPack }
        );
        if (candUrl) {
          const swipeImg = el('img', {
            alt: cur.word,
            loading: 'eager',
            decoding: 'async'
          });
          swipeMediaEl = el('div', {
            className: `vms-swipe-media ${isVisualPack ? 'is-isolated' : 'is-contextual'}`,
            title: 'Bấm để phóng to toàn cảnh tranh minh họa (4:3)',
            onClick: (e) => {
              e.stopPropagation();
              openImageLightboxModal(cur, swipeImg.currentSrc || swipeImg.src, {
                lang,
                isVisualPack,
                hideWord: false,
                hideMeaning: !swipeFlipped
              });
            }
          }, [swipeImg]);
          if (root.TeleCore.VocabVisuals.attachSmartImageFallback) {
            root.TeleCore.VocabVisuals.attachSmartImageFallback(
              swipeImg,
              swipeMediaEl,
              cur,
              cur.translation,
              cur.grammarTag,
              {
                lang,
                style: swipeImgStyle,
                isVisualPack,
                onAllFailed: () => {
                  swipeBodySplit?.classList.remove('has-media');
                }
              }
            );
          } else {
            swipeImg.src = candUrl;
            swipeImg.onerror = () => {
              swipeMediaEl.hidden = true;
              swipeMediaEl.style.display = 'none';
              swipeBodySplit?.classList.remove('has-media');
            };
          }
        }
      }

      swipeBodySplit = el('div', {
        className: `vms-swipe-body-split ${swipeMediaEl && !swipeMediaEl.hidden ? 'has-media' : ''}`
      }, [
        el('div', { className: 'vms-swipe-content-col' }, [swipeFaceNode]),
        swipeMediaEl
      ]);

      const cardBox = el('div', {
        className: `vms-swipe-card pastel-${tone} ${swipeFlipped ? 'is-flipped' : ''}`,
        onClick: () => { swipeFlipped = !swipeFlipped; render(); }
      }, [
        el('div', { className: 'vms-swipe-card-top' }, [
          el('div', { style: 'display:flex;gap:6px;align-items:center;flex-wrap:wrap;' }, [
            el('span', { className: 'vms-pos-tag', text: cur.posVi }),
            el('span', { className: 'vms-level-tag', text: cur.cefrLevel }),
            st.mistakeCount > 0 ? el('span', { className: 'vms-mistake-badge', text: `Hay sai (${st.mistakeCount})` }) : null
          ]),
          el('div', { style: 'display:flex;gap:6px;', onClick: (e) => e.stopPropagation() }, [
            el('button', { type: 'button', className: 'vms-mini-pill', text: '🔊 Nghe (S)', onClick: () => speakText(cur.word, 1.0) }),
            el('button', { type: 'button', className: `vms-mini-pill ${st.starred ? 'active' : ''}`, text: st.starred ? '★' : '☆', onClick: () => toggleWordStarred(cur) })
          ])
        ]),
        swipeBodySplit
      ]);

      const actionRow = el('div', { className: 'vms-swipe-controls' }, [
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          text: '🔥 Cần ôn lại',
          onClick: async () => {
            await recordPracticeResult(cur, false, 'swipe');
            swipeIdx = (swipeIdx + 1) % pool.length;
            swipeFlipped = false;
            render();
          }
        }),
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          text: '✍️ Đặt câu với từ này',
          onClick: () => switchPracticeMode('sentence', cur)
        }),
        el('button', {
          type: 'button',
          className: 'emerald-action-btn',
          text: '✓ Đã thuộc — Qua thẻ tiếp →',
          onClick: async () => {
            const k = statKey(cur.word, lang);
            masteryStats[k] = { ...(masteryStats[k] || {}), mastered: true, streakRight: 3, lastPracticedAt: Date.now() };
            await persistStats();
            await onAwardXp(5);
            onSyncKpis();
            swipeIdx = (swipeIdx + 1) % pool.length;
            swipeFlipped = false;
            render();
          }
        })
      ]);

      return el('div', { className: 'vms-stage-box' }, [
        topBar,
        el('div', { className: 'vms-jump-bar' }, jumpBtns),
        cardBox,
        actionRow
      ]);
    }

    function renderMode3Cloze(data) {
      if (!clozeSession) initClozeSession();
      const { lang } = data;
      const items = clozeSession.items || [];
      if (items.length === 0) {
        return el('div', { className: 'vms-empty-box', text: 'Không có từ nào để tạo bài Điền từ.' });
      }
      if (clozeSession.idx >= items.length) {
        const pct = Math.round((clozeSession.correctCount / items.length) * 100);
        const earnedStars = Math.min(10, Math.max(3, Math.round(pct / 10)));
        data.chosenLessonObjs.forEach((ls) => {
          const k = lessonStarKey(data.currentPack.id, ls.index, lang);
          lessonStarsMap[k] = Math.max(Number(lessonStarsMap[k] || 0), earnedStars);
        });
        persistStats();
        return el('div', { className: 'vms-stage-box vms-summary-card pastel-mint' }, [
          el('h4', { text: `🎉 Hoàn thành chặng Điền từ ngữ cảnh! (+${earnedStars}★)` }),
          el('p', { text: `Kết quả: Đúng ${clozeSession.correctCount} / ${items.length} câu (${pct}%) — Tích lũy ${earnedStars}/10★ cho bài đang chọn. Những từ làm sai đã được gắn nhãn «Hay sai» và đồng bộ vào Sổ lỗi 2.0.` }),
          el('div', { style: 'display:flex;gap:10px;justify-content:center;flex-wrap:wrap;' }, [
            guidedStageStep === 2
              ? el('button', { type: 'button', className: 'emerald-action-btn', text: '🎯 Sang Chặng 3: 🎧 Nghe & Gõ để chốt 10★ →', onClick: () => { guidedStageStep = 3; switchPracticeMode('listen'); } })
              : null,
            el('button', { type: 'button', className: 'emerald-action-btn', text: '🔄 Luyện lại lô 25 câu', onClick: () => { initClozeSession(); render(); } }),
            el('button', { type: 'button', className: 'outline-action-btn', text: '⚔️ Sang Từ dễ nhầm', onClick: () => switchPracticeMode('confusable') })
          ])
        ]);
      }

      const curEntry = items[clozeSession.idx];
      const target = curEntry.item;
      const ansState = clozeSession.answered;

      const submitClozeAnswer = async (rawAns) => {
        if (clozeSession.answered) return;
        const userClean = normalizeCompareAnswer(rawAns, lang);
        const expectedClean = normalizeCompareAnswer(target.word, lang);
        if (!userClean) return;
        const isCorrect = userClean === expectedClean;
        if (isCorrect) {
          clozeSession.correctCount++;
          clozeSession.streak++;
        } else {
          clozeSession.streak = 0;
        }
        clozeSession.answered = { isCorrect, userAnswer: rawAns };
        speakText(target.word, 1.0);
        await recordPracticeResult(target, isCorrect, 'cloze', target.exampleTarget);
        render();
      };

      const directInp = el('input', {
        type: 'text',
        className: 'vms-hybrid-input',
        placeholder: `Gõ trực tiếp từ ${target.posVi.toLowerCase()} cần điền rồi nhấn Enter (hoặc chọn 1 trong 4 đáp án dưới)...`,
        disabled: Boolean(ansState),
        value: ansState ? ansState.userAnswer : ''
      });
      directInp.addEventListener('keydown', (ev) => {
        if (isImeComposing(ev)) return;
        if (ev.key === 'Enter') {
          ev.preventDefault();
          if (clozeSession.answered) {
            clozeSession.idx++;
            clozeSession.answered = null;
            clozeSession.showPhotoHint = false;
            render();
          } else {
            submitClozeAnswer(directInp.value);
          }
        }
      });

      const isClozeVisualPack = Boolean(data.currentPack?.isVisualPack);

      return el('div', { className: 'vms-stage-box' }, [
        el('div', { className: 'vms-drill-topbar' }, [
          el('strong', { text: `🧩 Câu ${clozeSession.idx + 1}/${items.length} · Đúng ${clozeSession.correctCount}/${items.length}` }),
          el('span', { className: 'vms-streak-pill', text: `🔥 Chuỗi đúng: ${clozeSession.streak}` }),
          el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' }, [
            el('button', {
              type: 'button',
              className: `vms-mini-pill ${clozeSession.showPhotoHint ? 'active' : ''}`,
              text: clozeSession.showPhotoHint ? '🙈 Ẩn gợi ý ảnh' : '🖼 Gợi ý ảnh',
              onClick: () => { clozeSession.showPhotoHint = !clozeSession.showPhotoHint; render(); }
            }),
            el('button', {
              type: 'button',
              className: 'vms-mini-pill',
              text: clozeSession.showHint ? '🙈 Ẩn gợi ý IPA' : '💡 Hiện gợi ý IPA',
              onClick: () => { clozeSession.showHint = !clozeSession.showHint; render(); }
            })
          ])
        ]),
        el('div', { className: 'vms-question-card pastel-sky' }, [
          clozeSession.showPhotoHint
            ? buildDrillHintPhotoBox(target, lang, isClozeVisualPack, !ansState)
            : null,
          el('div', { className: 'vms-cloze-sentence', text: curEntry.blankSentence }),
          el('div', { className: 'vms-cloze-vi', text: `🇻🇳 Nghĩa câu: ${target.exampleVi}` }),
          clozeSession.showHint
            ? el('div', { className: 'vms-hint-strip', text: `💡 Gợi ý từ cần điền: ${target.translation} (${target.posVi}${target.phonetic ? ' · ' + target.phonetic : ''})` })
            : null,
          el('div', { className: 'vms-hybrid-box' }, [
            directInp,
            !ansState
              ? el('button', { type: 'button', className: 'emerald-action-btn', text: 'Chốt đáp án', onClick: () => submitClozeAnswer(directInp.value) })
              : el('button', { type: 'button', className: 'emerald-action-btn', text: 'Câu tiếp theo →', onClick: () => { clozeSession.idx++; clozeSession.answered = null; clozeSession.showPhotoHint = false; render(); } })
          ]),
          el('div', { className: 'vms-mcq-grid' },
            curEntry.options.map((opt, oIdx) => {
              const isTargetOpt = normalizeCompareAnswer(opt, lang) === normalizeCompareAnswer(target.word, lang);
              const isUserPicked = ansState && normalizeCompareAnswer(ansState.userAnswer, lang) === normalizeCompareAnswer(opt, lang);
              let stateCls = '';
              if (ansState) {
                if (isTargetOpt) stateCls = 'is-correct';
                else if (isUserPicked) stateCls = 'is-wrong';
              }
              return el('button', {
                type: 'button',
                className: `vms-mcq-option ${stateCls}`,
                disabled: Boolean(ansState),
                onClick: () => submitClozeAnswer(opt)
              }, [
                el('span', { className: 'vms-opt-key', text: String.fromCharCode(65 + oIdx) }),
                el('strong', { text: opt })
              ]);
            })
          ),
          ansState
            ? el('div', { className: `vms-feedback-banner ${ansState.isCorrect ? 'ok' : 'err'}` }, [
                el('div', { className: 'vms-fb-title', text: ansState.isCorrect ? `✅ Chính xác! «${target.word}» — ${target.translation}` : `❌ Chưa đúng! Đáp án chuẩn là «${target.word}» (${target.translation})` }),
                el('div', { className: 'vms-colloc-chip', text: `🔗 ${target.collocation}` }),
                el('div', { className: 'vms-usage-note' }, [
                  el('strong', { text: '⚠️ Lưu ý: ' }),
                  el('span', { text: target.usageNote })
                ])
              ])
            : null
        ])
      ]);
    }

    function renderMode4Confusable(data) {
      if (!duelSession) initConfusableSession();
      const { lang } = data;
      const queue = duelSession.queue || [];
      if (queue.length === 0) {
        return el('div', { className: 'vms-empty-box', text: 'Chưa đủ cặp từ để tạo phiên Song đấu Từ dễ nhầm.' });
      }
      if (duelSession.idx >= queue.length) {
        return el('div', { className: 'vms-stage-box vms-summary-card pastel-lavender' }, [
          el('h4', { text: '⚔️ Hoàn tất phiên Chinh phục Từ dễ nhầm!' }),
          el('p', { text: `Bạn đã vượt qua toàn bộ ${queue.length} lượt đấu (bao gồm ${duelSession.requeueCount} lượt ôn nhắc lại nội phiên các cặp từng nhầm).` }),
          el('button', { type: 'button', className: 'emerald-action-btn', text: '🔄 Đấu lượt mới', onClick: () => { initConfusableSession(); render(); } })
        ]);
      }

      const q = queue[duelSession.idx];
      const ans = duelSession.answered;

      const submitDuelChoice = async (rawChoice) => {
        if (duelSession.answered) return;
        const cleanUser = normalizeCompareAnswer(rawChoice, lang);
        if (!cleanUser) return;
        const accepted = [q.answer, ...(q.matchAlt || [])].map((x) => normalizeCompareAnswer(x, lang));
        const isCorrect = accepted.includes(cleanUser);
        let scheduledOffset = 0;

        if (isCorrect) {
          if (!q.isRequeued) duelSession.correctFirstTry++;
        } else {
          // Intra-Session Spaced Re-queue: insert 3–4 items ahead in the SAME session!
          scheduledOffset = Math.min(4, Math.max(1, queue.length - duelSession.idx));
          const insertAt = Math.min(queue.length, duelSession.idx + scheduledOffset);
          queue.splice(insertAt, 0, { ...q, isRequeued: true });
          duelSession.requeueCount++;
        }

        duelSession.answered = { isCorrect, userChoice: rawChoice, scheduledOffset };
        speakText(q.answer, 1.0);
        if (q.itemRef) {
          await recordPracticeResult(q.itemRef, isCorrect, 'confusable', q.sentence.replace('____', q.answer));
        }
        render();
      };

      const duelInput = el('input', {
        type: 'text',
        className: 'vms-hybrid-input',
        placeholder: `Chọn 1 trong 2 từ bên dưới hoặc gõ trực tiếp («${q.a}» hay «${q.b}») rồi nhấn Enter...`,
        disabled: Boolean(ans),
        value: ans ? ans.userChoice : ''
      });
      duelInput.addEventListener('keydown', (ev) => {
        if (isImeComposing(ev)) return;
        if (ev.key === 'Enter') {
          ev.preventDefault();
          if (duelSession.answered) {
            duelSession.idx++;
            duelSession.answered = null;
            render();
          } else {
            submitDuelChoice(duelInput.value);
          }
        }
      });

      return el('div', { className: 'vms-stage-box' }, [
        el('div', { className: 'vms-drill-topbar' }, [
          el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
            el('strong', { text: `⚔️ Cặp đấu ${duelSession.idx + 1} / ${queue.length}` }),
            q.isRequeued
              ? el('span', { className: 'vms-mistake-badge', text: '🔁 Ôn nhắc lại cặp vừa nhầm' })
              : null
          ]),
          el('span', { className: 'vms-drill-progress', text: `Nhầm sẽ tự động quay lại sau 3–4 câu trong phiên` })
        ]),
        el('div', { className: 'vms-question-card pastel-lavender' }, [
          el('div', { className: 'vms-cloze-sentence', text: q.sentence }),
          el('div', { className: 'vms-cloze-vi', text: `🇻🇳 ${q.sentenceVi}` }),
          el('div', { className: 'vms-duel-grid' }, [q.a, q.b].map((choice, cIdx) => {
            const accepted = [q.answer, ...(q.matchAlt || [])].map((x) => normalizeCompareAnswer(x, lang));
            const isRightChoice = accepted.includes(normalizeCompareAnswer(choice, lang));
            const isPicked = ans && normalizeCompareAnswer(ans.userChoice, lang) === normalizeCompareAnswer(choice, lang);
            let cls = '';
            if (ans) {
              if (isRightChoice) cls = 'is-correct';
              else if (isPicked) cls = 'is-wrong';
            }
            return el('button', {
              type: 'button',
              className: `vms-duel-btn ${cls}`,
              disabled: Boolean(ans),
              onClick: () => submitDuelChoice(choice)
            }, [
              el('span', { className: 'vms-opt-key', text: cIdx === 0 ? '1' : '2' }),
              el('strong', { className: 'vms-duel-word', text: choice }),
              ans ? el('small', { className: 'vms-duel-gloss', text: cIdx === 0 ? q.aVi : q.bVi }) : null
            ]);
          })),
          el('div', { className: 'vms-hybrid-box' }, [
            duelInput,
            !ans
              ? el('button', { type: 'button', className: 'emerald-action-btn', text: 'Chốt từ chọn', onClick: () => submitDuelChoice(duelInput.value) })
              : el('button', { type: 'button', className: 'emerald-action-btn', text: 'Cặp tiếp theo →', onClick: () => { duelSession.idx++; duelSession.answered = null; render(); } })
          ]),
          ans
            ? el('div', { className: `vms-feedback-banner ${ans.isCorrect ? 'ok' : 'err'}` }, [
                el('div', {
                  className: 'vms-fb-title',
                  text: ans.isCorrect
                    ? `✅ Chuẩn xác! Đáp án đúng là «${q.answer}».`
                    : `❌ Nhầm bẫy từ vựng! Đáp án đúng là «${q.answer}» — Hệ thống đã xếp lịch hỏi lại câu này sau ${ans.scheduledOffset} lượt nữa!`
                }),
                el('div', { className: 'vms-duel-compare-box' }, [
                  el('div', {}, [el('strong', { text: `• ${q.a}: ` }), el('span', { text: q.aVi })]),
                  el('div', {}, [el('strong', { text: `• ${q.b}: ` }), el('span', { text: q.bVi })])
                ]),
                el('div', { className: 'vms-usage-note' }, [
                  el('strong', { text: '⚠️ Mẹo phân biệt: ' }),
                  el('span', { text: q.note })
                ])
              ])
            : null
        ])
      ]);
    }

    function renderMode5Listen(data) {
      if (!listenSession) initListenSession();
      const { lang } = data;
      const items = listenSession.items || [];
      if (items.length === 0) {
        return el('div', { className: 'vms-empty-box', text: 'Không có từ nào để luyện Nghe & Gõ.' });
      }
      if (listenSession.idx >= items.length) {
        const pct = Math.round((listenSession.correctCount / items.length) * 100);
        const earned = pct >= 85 ? 10 : Math.max(5, Math.round(pct / 10));
        data.chosenLessonObjs.forEach((ls) => {
          const k = lessonStarKey(data.currentPack.id, ls.index, lang);
          lessonStarsMap[k] = Math.max(Number(lessonStarsMap[k] || 0), earned);
        });
        persistStats();
        return el('div', { className: 'vms-stage-box vms-summary-card pastel-peach' }, [
          el('h4', { text: `🎧 Hoàn thành Nghe & Gõ cụm từ! (Đạt ${earned}/10★)` }),
          el('p', { text: `Đúng ${listenSession.correctCount} / ${items.length} từ (${pct}%).${guidedStageStep === 3 ? ' 🏆 Bạn đã hoàn thành trọn vẹn Chu trình Học theo chặng 3 bước!' : ''}` }),
          el('div', { style: 'display:flex;gap:10px;justify-content:center;flex-wrap:wrap;' }, [
            el('button', { type: 'button', className: 'emerald-action-btn', text: '🔄 Luyện lại', onClick: () => { initListenSession(); render(); } }),
            el('button', { type: 'button', className: 'outline-action-btn', text: '✍️ Sang Viết câu với từ', onClick: () => { guidedStageStep = 0; switchPracticeMode('sentence'); } })
          ])
        ]);
      }

      const cur = items[listenSession.idx];
      const ans = listenSession.answered;
      const blankColloc = blankOutTargetInCollocation(cur.collocation, cur.word);

      const submitListen = async (val) => {
        if (listenSession.answered) return;
        const userClean = normalizeCompareAnswer(val, lang);
        if (!userClean) return;
        const isCorrect = userClean === normalizeCompareAnswer(cur.word, lang);
        if (isCorrect) listenSession.correctCount++;
        listenSession.answered = { isCorrect, userText: val };
        speakText(cur.collocation, 1.0);
        await recordPracticeResult(cur, isCorrect, 'listen', cur.exampleTarget);
        render();
      };

      const inp = el('input', {
        type: 'text',
        className: 'vms-hybrid-input',
        placeholder: 'Nghe âm thanh và gõ lại từ còn thiếu trong cụm gợi ý rồi nhấn Enter...',
        disabled: Boolean(ans),
        value: ans ? ans.userText : ''
      });
      inp.addEventListener('keydown', (ev) => {
        if (isImeComposing(ev)) return;
        if (ev.key === 'F1') { ev.preventDefault(); speakText(cur.word, 1.0); return; }
        if (ev.key === 'F2') { ev.preventDefault(); speakText(cur.word, 0.75); return; }
        if (ev.key === 'Enter') {
          ev.preventDefault();
          if (listenSession.answered) {
            listenSession.idx++;
            listenSession.answered = null;
            listenSession.showPhotoHint = false;
            if (items[listenSession.idx]) speakText(items[listenSession.idx].word, 1.0);
            render();
          } else {
            submitListen(inp.value);
          }
        }
      });

      const isListenVisualPack = Boolean(data.currentPack?.isVisualPack);

      return el('div', { className: 'vms-stage-box' }, [
        el('div', { className: 'vms-drill-topbar' }, [
          el('strong', { text: `🎧 Nghe & Gõ ${listenSession.idx + 1}/${items.length} · Đúng ${listenSession.correctCount}` }),
          el('span', { className: 'vms-drill-progress', text: 'F1: Nghe chuẩn · F2: Nghe chậm 0.75x' }),
          el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' }, [
            el('button', {
              type: 'button',
              className: `vms-mini-pill ${listenSession.showPhotoHint ? 'active' : ''}`,
              text: listenSession.showPhotoHint ? '🙈 Ẩn gợi ý ảnh' : '🖼 Gợi ý ảnh',
              onClick: () => { listenSession.showPhotoHint = !listenSession.showPhotoHint; render(); }
            }),
            el('button', {
              type: 'button',
              className: 'vms-mini-pill',
              text: listenSession.showIpaHint ? '🙈 Ẩn phiên âm' : '💡 Hiện phiên âm',
              onClick: () => { listenSession.showIpaHint = !listenSession.showIpaHint; render(); }
            })
          ])
        ]),
        el('div', { className: 'vms-question-card pastel-cream vms-listen-card' }, [
          listenSession.showPhotoHint
            ? buildDrillHintPhotoBox(cur, lang, isListenVisualPack, !ans)
            : null,
          el('div', { className: 'vms-speaker-hero-row' }, [
            el('button', {
              type: 'button',
              className: 'vms-big-speaker-btn',
              text: '🔊 Phát âm (F1)',
              onClick: () => speakText(cur.word, 1.0)
            }),
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: '🐢 Chậm 0.75x (F2)',
              onClick: () => speakText(cur.word, 0.75)
            })
          ]),
          el('div', { className: 'vms-listen-meaning', text: `${cur.translation} (${cur.posVi})` }),
          listenSession.showIpaHint && cur.phonetic
            ? el('div', { className: 'vms-swipe-ipa', text: cur.phonetic })
            : null,
          el('div', { className: 'vms-colloc-frame-box', text: `🔗 Cụm gợi ý: ${ans ? cur.collocation : blankColloc}` }),
          el('div', { className: 'vms-hybrid-box' }, [
            inp,
            !ans
              ? el('button', { type: 'button', className: 'emerald-action-btn', text: 'Kiểm tra', onClick: () => submitListen(inp.value) })
              : el('button', {
                  type: 'button',
                  className: 'emerald-action-btn',
                  text: 'Từ tiếp theo →',
                  onClick: () => {
                    listenSession.idx++;
                    listenSession.answered = null;
                    listenSession.showPhotoHint = false;
                    if (items[listenSession.idx]) speakText(items[listenSession.idx].word, 1.0);
                    render();
                  }
                })
          ]),
          ans
            ? el('div', { className: `vms-feedback-banner ${ans.isCorrect ? 'ok' : 'err'}` }, [
                el('div', { className: 'vms-fb-title', text: ans.isCorrect ? `✅ Chính xác! «${cur.word}» ${cur.phonetic || ''}` : `❌ Đáp án đúng là «${cur.word}» ${cur.phonetic || ''}` }),
                el('div', { className: 'vms-ex-target', text: `Ví dụ: ${cur.exampleTarget}` }),
                el('div', { className: 'vms-usage-note' }, [
                  el('strong', { text: '⚠️ Lưu ý: ' }),
                  el('span', { text: cur.usageNote })
                ])
              ])
            : null
        ])
      ]);
    }

    function renderMode6Sentence(data) {
      if (!sentenceSession) initSentenceSession();
      const { lang } = data;
      const items = sentenceSession.items || [];
      if (items.length === 0) {
        return el('div', { className: 'vms-empty-box', text: 'Hãy chọn bài từ vựng để bắt đầu luyện viết câu.' });
      }
      if (sentenceSession.idx >= items.length) sentenceSession.idx = 0;
      const cur = items[sentenceSession.idx];
      const graded = sentenceSession.graded;

      const checkTargetWordPresence = (userText) => {
        const lowSent = String(userText || '').toLowerCase();
        const baseW = stripJapaneseReading(stripGermanArticle(cur.word)).toLowerCase();
        if (lowSent.includes(baseW)) return true;
        if (lang === 'en' && baseW.length >= 4) {
          const stem = baseW.replace(/e$/, '');
          if (lowSent.includes(stem)) return true;
        }
        return false;
      };

      const runInstantDiffGrade = async (textVal) => {
        const trimmed = decodeHtmlEntitiesClean(textVal).trim();
        if (!trimmed) return;
        sentenceSession.draftText = trimmed;
        const targetUsed = checkTargetWordPresence(trimmed);
        const diffFn = root.TeleCore?.DictationStudio?.computeWordLevelDiff;
        let computedAcc = targetUsed ? 85 : 35;
        let computedTokens = trimmed.split(/\s+/).map((w) => ({ word: w, status: 'correct' }));
        let tipVi = '';
        if (diffFn) {
          const d = diffFn(cur.exampleTarget, trimmed, lang);
          computedAcc = d.expCount > 0 ? Math.round((d.matchedCount / d.expCount) * 100) : (targetUsed ? 85 : 35);
          computedTokens = (d.targetDiff || []).map((tok) => ({
            word: tok.text || '',
            status: tok.status === 'ok' ? 'correct' : (tok.status || 'wrong')
          }));
          tipVi = d.tipVi || '';
        }

        sentenceSession.graded = {
          targetUsed,
          accuracy: computedAcc,
          diffTokens: computedTokens,
          aiFeedback: tipVi,
          savedDone: false
        };
        if (targetUsed && computedAcc >= 65) {
          await onAwardXp(10);
        }
        render();
      };

      const runFlexibleAiGrade = async (textVal) => {
        const trimmed = decodeHtmlEntitiesClean(textVal).trim();
        if (!trimmed) return;
        if (!sentenceSession.graded) {
          await runInstantDiffGrade(trimmed);
        }
        sentenceSession.aiLoading = true;
        render();

        let cleanFeedback = '';
        try {
          if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
            const resp = await new Promise((resolve) => {
              chrome.runtime.sendMessage({
                type: 'AI_EVALUATE_SENTENCE',
                targetWord: cur.word,
                targetMeaning: cur.translation,
                originalContext: cur.exampleTarget,
                userSentence: trimmed
              }, (r) => { void chrome.runtime.lastError; resolve(r); });
            });
            const rawText = resp?.feedback || resp?.explanation || resp?.result || '';
            if (resp?.ok && rawText) {
              cleanFeedback = decodeHtmlEntitiesClean(rawText);
            }
          }
        } catch {}

        if (!cleanFeedback) {
          const used = checkTargetWordPresence(trimmed);
          const wordCnt = lang === 'zh' || lang === 'ja' ? trimmed.length : trimmed.split(/\s+/).filter(Boolean).length;
          const hasEndPunct = /[.!?。！？]$/.test(trimmed);
          const parts = [];
          parts.push(used
            ? `✓ Đã vận dụng đúng từ mục tiêu «${cur.word}» (${cur.translation}) trong câu.`
            : `⚠️ Câu của bạn chưa chứa từ mục tiêu «${cur.word}» (hoặc biến thể của nó). Hãy đưa «${cur.word}» vào câu.`);
          if (wordCnt < 4) {
            parts.push('💡 Câu còn hơi ngắn — bạn hãy mở rộng thêm bối cảnh hoặc dùng cụm gợi ý «' + cur.collocation + '» để câu tự nhiên hơn.');
          } else {
            parts.push(`✨ Cấu trúc câu hoàn chỉnh (${wordCnt} đơn vị từ)${hasEndPunct ? ', dấu câu chuẩn xác' : ' — lưu ý thêm dấu chấm cuối câu'}. Bạn có thể đối chiếu thêm với câu mẫu: “${cur.exampleTarget}”.`);
          }
          cleanFeedback = decodeHtmlEntitiesClean(parts.join('\n'));
        }

        sentenceSession.aiLoading = false;
        if (sentenceSession.graded) {
          sentenceSession.graded.aiFeedback = cleanFeedback;
        }
        render();
      };

      const saveUserSentence = async () => {
        const s = decodeHtmlEntitiesClean(sentenceSession.draftText).trim();
        if (!s) return;
        const k = statKey(cur.word, lang);
        const arr = Array.isArray(savedSentences[k]) ? savedSentences[k] : [];
        if (!arr.some((x) => x.sentence === s)) {
          arr.unshift({ sentence: s, createdAt: Date.now() });
          savedSentences[k] = arr.slice(0, 5);
          await persistStats();
        }
        if (sentenceSession.graded) sentenceSession.graded.savedDone = true;
        render();
      };

      const txtArea = el('textarea', {
        className: 'vms-textarea',
        rows: 3,
        placeholder: `Viết câu bằng ngôn ngữ đang học có sử dụng từ «${cur.word}» để diễn đạt ý trên (hoặc tự đặt câu thực tế của riêng bạn)...`,
        value: sentenceSession.draftText
      });
      txtArea.addEventListener('input', () => { sentenceSession.draftText = txtArea.value; });
      txtArea.addEventListener('keydown', (ev) => {
        if (isImeComposing(ev)) return;
        if (ev.key === 'Enter' && !ev.shiftKey) {
          ev.preventDefault();
          runInstantDiffGrade(txtArea.value);
        }
      });

      const ipaChipsRow = graded
        ? el('div', { className: 'vms-ipa-chips-wrap' },
            cur.exampleTarget.split(/\s+/).filter(Boolean).slice(0, 18).map((tok) => {
              const cleanTok = tok.replace(/^[.,!?;:"“”‘’()]+|[.,!?;:"“”‘’()]+$/g, '');
              const ipa = root.TeleCore?.DictationStudio?.resolveWordPhoneticSync?.(cleanTok, lang)
                || root.TeleCore?.DeepDict?.lookupLocalInstantLexicon?.(cleanTok, lang)?.phonetic
                || '';
              const gloss = root.TeleCore?.DeepDict?.lookupLocalInstantLexicon?.(cleanTok, lang)?.meaning || '';
              return el('button', {
                type: 'button',
                className: 'vms-word-ipa-chip',
                title: gloss ? `${cleanTok}: ${gloss} (Bấm để nghe)` : `Bấm để nghe «${cleanTok}»`,
                onClick: () => speakText(cleanTok, 1.0)
              }, [
                el('strong', { text: tok }),
                ipa ? el('small', { text: ipa }) : null
              ]);
            })
          )
        : null;

      return el('div', { className: 'vms-stage-box' }, [
        el('div', { className: 'vms-drill-topbar' }, [
          el('strong', { text: `✍️ Viết câu với từ (${sentenceSession.idx + 1}/${items.length})` }),
          el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' }, [
            el('button', {
              type: 'button',
              className: 'vms-mini-pill',
              text: sentenceSession.hideCollocHint ? '👁 Hiện hộp gợi ý' : '🙈 Ẩn gợi ý',
              onClick: () => { sentenceSession.hideCollocHint = !sentenceSession.hideCollocHint; render(); }
            }),
            el('button', {
              type: 'button',
              className: 'vms-mini-pill',
              text: '‹ Từ trước',
              onClick: () => { sentenceSession.idx = (sentenceSession.idx - 1 + items.length) % items.length; sentenceSession.draftText = ''; sentenceSession.graded = null; render(); }
            }),
            el('button', {
              type: 'button',
              className: 'vms-mini-pill',
              text: 'Từ tiếp ›',
              onClick: () => { sentenceSession.idx = (sentenceSession.idx + 1) % items.length; sentenceSession.draftText = ''; sentenceSession.graded = null; render(); }
            })
          ])
        ]),
        el('div', { className: 'vms-question-card pastel-mint' }, [
          el('div', { className: 'vms-target-word-banner' }, [
            el('span', { className: 'vms-target-kicker', text: 'TỪ MỤC TIÊU:' }),
            el('strong', { className: 'vms-headword', text: cur.word }),
            cur.phonetic ? el('span', { className: 'vms-ipa', text: cur.phonetic }) : null,
            el('span', { className: 'vms-pos-tag', text: cur.posVi }),
            el('span', { text: `→ ${cur.translation}` }),
            el('button', { type: 'button', className: 'vms-mini-icon-btn', text: '🔊', onClick: () => speakText(cur.word, 1.0) })
          ]),
          el('div', { className: 'vms-vi-prompt-box' }, [
            el('span', { className: 'vms-target-kicker', text: '🇻🇳 Ý tiếng Việt gợi ý diễn đạt:' }),
            el('strong', { text: cur.exampleVi })
          ]),
          !sentenceSession.hideCollocHint
            ? el('div', { className: 'vms-usage-note' }, [
                el('div', {}, [el('strong', { text: '🔗 Cụm từ gợi ý: ' }), el('span', { text: cur.collocation })]),
                el('div', { style: 'margin-top:4px;' }, [el('strong', { text: '⚠️ Lưu ý: ' }), el('span', { text: cur.usageNote })])
              ])
            : null,
          txtArea,
          el('div', { className: 'vms-sentence-btn-row' }, [
            el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              text: '✓ Chấm đối chiếu từng từ (Enter)',
              onClick: () => runInstantDiffGrade(txtArea.value)
            }),
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              disabled: sentenceSession.aiLoading,
              text: sentenceSession.aiLoading ? '⏳ Đang phân tích...' : '✨ Chấm linh hoạt (Đa cách diễn đạt)',
              onClick: () => runFlexibleAiGrade(txtArea.value)
            }),
            graded
              ? el('button', {
                  type: 'button',
                  className: 'outline-action-btn',
                  text: graded.savedDone ? '✓ Đã lưu vào thẻ' : '🔖 Lưu câu vào thẻ',
                  onClick: saveUserSentence
                })
              : null
          ]),
          graded
            ? el('div', { className: `vms-feedback-banner ${graded.targetUsed ? 'ok' : 'err'}` }, [
                el('div', {
                  className: 'vms-fb-title',
                  text: graded.targetUsed
                    ? `✅ Đã sử dụng chuẩn từ khóa «${cur.word}» · Độ khớp câu mẫu: ${graded.accuracy}%`
                    : `⚠️ Chưa phát hiện từ mục tiêu «${cur.word}» trong câu của bạn`
                }),
                el('div', { className: 'vms-diff-tokens-row' },
                  (graded.diffTokens || []).map((t) =>
                    el('span', { className: `vms-diff-tok tok-${t.status || 'correct'}`, text: t.word || t.expected || '' })
                  )
                ),
                el('div', { className: 'vms-model-answer-label' }, [
                  el('span', { text: '📌 Đáp án mẫu chuẩn (Bấm từng chip từ để nghe & xem IPA): ' }),
                  el('button', { type: 'button', className: 'vms-mini-pill', text: '🔊 Nghe cả câu', onClick: () => speakText(cur.exampleTarget, 1.0) })
                ]),
                ipaChipsRow,
                graded.aiFeedback
                  ? el('div', { className: 'vms-ai-clean-box', text: decodeHtmlEntitiesClean(graded.aiFeedback) })
                  : null
              ])
            : null
        ])
      ]);
    }

    // ------------------------------------------------------------------------
    // MAIN SHELL RENDERER (Pack Combiner + Progress Summary + 6 Mode Tabs + Filters)
    // ------------------------------------------------------------------------
    function buildLessonCombinerStrip(lessons, currentPack, lang) {
      if (!lessons || lessons.length <= 1) return null;
      return el('div', { className: 'vms-lesson-combiner-bar' }, [
        el('div', { className: 'vms-combiner-head' }, [
          el('strong', { text: `Chia nhỏ Bài học (${LESSON_CHUNK_SIZE} từ/bài — bấm nhiều bài để gộp luyện chung):` }),
          el('div', { className: 'vms-combiner-quick-btns' }, [
            el('button', {
              type: 'button',
              className: 'vms-mini-pill',
              text: `Gộp Bài 1 → ${Math.min(3, lessons.length)}`,
              onClick: () => {
                selectedLessons = new Set(Array.from({ length: Math.min(3, lessons.length) }, (_, i) => i));
                resetDrillSessions();
                render();
              }
            }),
            lessons.length >= 5
              ? el('button', {
                  type: 'button',
                  className: 'vms-mini-pill',
                  text: `Gộp Bài 1 → ${Math.min(5, lessons.length)}`,
                  onClick: () => {
                    selectedLessons = new Set(Array.from({ length: Math.min(5, lessons.length) }, (_, i) => i));
                    resetDrillSessions();
                    render();
                  }
                })
              : null,
            el('button', {
              type: 'button',
              className: 'vms-mini-pill',
              text: `Chọn hết bộ (${lessons.length} bài)`,
              onClick: () => {
                selectedLessons = new Set(lessons.map((l) => l.index));
                resetDrillSessions();
                render();
              }
            }),
            el('button', {
              type: 'button',
              className: 'vms-mini-pill',
              text: 'Chỉ Bài 1',
              onClick: () => {
                selectedLessons = new Set([0]);
                resetDrillSessions();
                render();
              }
            })
          ])
        ]),
        el('div', { className: 'vms-lesson-nums-wrap' },
          lessons.slice(0, 60).map((ls) => {
            const stars = computeLessonStars(currentPack?.id || 'pack', ls, lang);
            return el('button', {
              type: 'button',
              className: `vms-lesson-num-btn ${selectedLessons.has(ls.index) ? 'active' : ''}`,
              title: `${ls.title} · Đạt ${stars}/10★ — Bấm để chọn hoặc gộp bài này`,
              onClick: () => {
                if (selectedLessons.has(ls.index)) {
                  if (selectedLessons.size > 1) selectedLessons.delete(ls.index);
                } else {
                  selectedLessons.add(ls.index);
                }
                resetDrillSessions();
                render();
              }
            }, [
              el('span', { text: `Bài ${ls.number}` }),
              stars > 0 ? el('small', { className: 'vms-ls-star', text: ` ★${stars}` }) : null
            ]);
          })
        )
      ]);
    }

    function render() {
      if (!mountEl) return;
      try {
        mountEl.classList.remove('hidden');
        const data = getCombinedAndFilteredData();
        const { lang, packsInGroup, currentPack, lessons, chosenLessonObjs, combinedPool, filteredPool, counts } = data;

        const totalWordsSelected = combinedPool.length;
        const pctMastered = totalWordsSelected > 0 ? Math.round((counts.mastered / totalWordsSelected) * 100) : 0;
        const distinctDecks = new Set(combinedPool.map((it) => it.deckName || currentPack?.shortTitle || 'Chủ đề')).size || 1;
        const totalPackStars = lessons.reduce((acc, ls) => acc + computeLessonStars(currentPack?.id || 'pack', ls, lang), 0);
        const maxPackStars = lessons.length * 10;

        // 1. Top Summary & Pack Combiner Header (Exact ForumFlash + A2 Specification)
        const progressBanner = el('div', { className: 'vms-top-summary-bar' }, [
          el('div', { className: 'vms-summary-left' }, [
            el('span', { className: 'vms-active-pack-pill', text: `${currentPack?.icon || '📚'} ${currentPack?.shortTitle || 'Kho từ vựng'}` }),
            el('span', {
              className: 'vms-summary-stats',
              text: `Đang chọn ${chosenLessonObjs.length} bài (${distinctDecks} chủ đề) · Đã vững ${counts.mastered}/${totalWordsSelected} từ (${pctMastered}%) · 🔥 Cần ôn SM-2: ${counts.due} từ · ⭐ ${totalPackStars}/${maxPackStars}★`
            })
          ]),
          el('div', { className: 'vms-summary-right' }, [
            el('button', {
              type: 'button',
              className: `outline-action-btn ${guidedStageStep > 0 ? 'active' : ''}`,
              title: 'Chu trình 3 bước kiểu ForumFlash: Lướt thẻ -> Điền từ -> Nghe & Gõ tích 10★',
              text: guidedStageStep > 0 ? `🎯 Chặng ${guidedStageStep}/3 (Đang bật)` : '🎯 Học theo chặng (10★)',
              onClick: () => {
                if (guidedStageStep > 0) {
                  guidedStageStep = 0;
                  render();
                } else {
                  guidedStageStep = 1;
                  switchPracticeMode('swipe');
                }
              }
            }),
            lessons.length > 0 && combinedPool.length >= 4
              ? el('button', {
                  type: 'button',
                  className: 'outline-action-btn',
                  title: 'Làm đề 30 câu (25 câu ngữ cảnh + 5 câu Nghe viết) để mở khóa 10★ toàn bộ bộ từ',
                  text: '⚡ Thi Vượt Cấp (30 câu)',
                  onClick: () => openPackSkipExamModal(data)
                })
              : null,
            el('button', {
              type: 'button',
              className: `outline-action-btn vms-shelf-toggle-btn ${packShelfExpanded ? 'active' : ''}`,
              text: packShelfExpanded ? '▴ Thu gọn kệ 7 Nhóm Bộ từ' : '📚 Kệ 7 Nhóm Bộ từ & IELTS (25 chủ đề)',
              onClick: () => { packShelfExpanded = !packShelfExpanded; render(); }
            }),
            !currentPack?.isSm2All && combinedPool.length > 0
              ? el('button', {
                  type: 'button',
                  className: 'emerald-action-btn vms-import-sm2-btn',
                  text: `📥 Nạp các bài đang chọn vào Kho SM-2 (${combinedPool.length})`,
                  onClick: async () => {
                    await onImportItemsToSm2(currentPack.basePackId || currentPack.id, combinedPool, currentPack.shortTitle);
                    onSyncKpis();
                    render();
                  }
                })
              : null
          ])
        ]);

        // Guided 3-Stage Stepper Banner when active
        const guidedBanner = guidedStageStep > 0
          ? el('div', { className: 'vms-guided-stage-strip pastel-mint' }, [
              el('strong', { text: '🎯 Lộ trình Học theo chặng:' }),
              el('button', { type: 'button', className: `vms-mini-pill ${guidedStageStep === 1 ? 'active' : ''}`, text: 'Chặng 1: 🃏 Lướt thẻ nắm nghĩa', onClick: () => { guidedStageStep = 1; switchPracticeMode('swipe'); } }),
              el('span', { text: '→' }),
              el('button', { type: 'button', className: `vms-mini-pill ${guidedStageStep === 2 ? 'active' : ''}`, text: 'Chặng 2: 🧩 Điền từ ngữ cảnh', onClick: () => { guidedStageStep = 2; switchPracticeMode('cloze'); } }),
              el('span', { text: '→' }),
              el('button', { type: 'button', className: `vms-mini-pill ${guidedStageStep === 3 ? 'active' : ''}`, text: 'Chặng 3: 🎧 Nghe & Gõ chốt 10★', onClick: () => { guidedStageStep = 3; switchPracticeMode('listen'); } }),
              guidedStageStep === 1
                ? el('button', { type: 'button', className: 'emerald-action-btn', style: 'margin-left:auto;', text: 'Đã nắm thẻ → Qua Chặng 2 (Điền từ) ›', onClick: () => { guidedStageStep = 2; switchPracticeMode('cloze'); } })
                : null
            ])
          : null;

        // 2. Collapsible 7-Group Pack Selector + Multi-Lesson Combiner
        const isCurrentCustomSet = Boolean(currentPack?.isCustomSet);
        const packFilterLow = safeLower(packSearchQuery);
        const visiblePacksInShelf = packFilterLow
          ? packsInGroup.filter((p) => safeLower(`${p.title} ${p.shortTitle} ${p.cefrRange}`).includes(packFilterLow))
          : packsInGroup;

        const packShelfDom = packShelfExpanded
          ? el('div', { className: 'vms-pack-combiner-panel' }, [
              el('div', { className: 'vms-group-tabs' },
                PACK_GROUPS_DEF.map((g) =>
                  el('button', {
                    type: 'button',
                    className: `vms-group-tab ${activeGroup === g.id ? 'active' : ''}`,
                    text: `${g.icon} ${g.label}`,
                    onClick: () => {
                      activeGroup = g.id;
                      packSearchQuery = '';
                      const nextList = getCatalogPacksForGroup(lang, g.id, customSets, data.sm2List);
                      if (nextList[0]) {
                        activePackId = nextList[0].id;
                        selectedLessons = new Set([0]);
                        resetDrillSessions();
                      }
                      render();
                    }
                  })
                )
              ),
              activeGroup === 'personal'
                ? el('div', { className: 'vms-personal-toolbar' }, [
                    el('button', { type: 'button', className: 'emerald-action-btn', text: '+ Bộ mới', onClick: () => openCustomDeckModal('create') }),
                    el('button', { type: 'button', className: 'outline-action-btn', text: '+ Thêm 1 thẻ', onClick: () => openCustomDeckModal('single') }),
                    el('button', { type: 'button', className: 'outline-action-btn', text: '📥 Dán hàng loạt (Excel / Word / Docs)', onClick: () => openCustomDeckModal('bulk') }),
                    el('button', { type: 'button', className: 'outline-action-btn', text: '★ Nhập từ Đánh dấu / Sổ lỗi', onClick: importStarredAndMistakesAsSet }),
                    isCurrentCustomSet
                      ? el('button', { type: 'button', className: 'outline-action-btn', text: '✏️ Đổi tên', onClick: () => openCustomDeckModal('rename') })
                      : null,
                    isCurrentCustomSet
                      ? el('button', {
                          type: 'button',
                          className: 'outline-action-btn',
                          text: '🗑 Xóa bộ',
                          onClick: async () => {
                            customSets = customSets.filter((s) => s.id !== currentPack.id);
                            activePackId = '__sm2_all__';
                            selectedLessons = new Set([0]);
                            await persistStats();
                            render();
                          }
                        })
                      : null
                  ])
                : null,
              packsInGroup.length > 8
                ? (() => {
                    const pInp = el('input', {
                      type: 'search',
                      className: 'vms-inline-search',
                      style: 'max-width:340px;',
                      placeholder: `🔍 Tìm nhanh trong ${packsInGroup.length} bộ chủ đề (VD: IELTS, Education, AI...)`,
                      value: packSearchQuery
                    });
                    pInp.addEventListener('input', () => {
                      packSearchQuery = pInp.value;
                      const pos = pInp.selectionStart;
                      render();
                      const re = mountEl?.querySelector('.vms-pack-combiner-panel .vms-inline-search');
                      if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch {} }
                    });
                    return pInp;
                  })()
                : null,
              el('div', { className: 'vms-pack-pills-row' },
                visiblePacksInShelf.map((p) =>
                  el('button', {
                    type: 'button',
                    className: `vms-pack-choice ${p.id === currentPack?.id ? 'active' : ''}`,
                    onClick: () => {
                      activePackId = p.id;
                      selectedLessons = new Set([0]);
                      resetDrillSessions();
                      render();
                    }
                  }, [
                    el('span', { text: `${p.icon} ${p.shortTitle}` }),
                    el('small', { text: `${(p.itemsExpanded || []).length} từ` })
                  ])
                )
              ),
              buildLessonCombinerStrip(lessons, currentPack, lang)
            ])
          : buildLessonCombinerStrip(lessons, currentPack, lang);

        // 3. Unified 6 Practice Mode Tabs (Alt+1 .. Alt+6)
        const MODES_DEF = [
          { id: 'table', label: '📋 Bảng từ', keyHint: 'Alt+1' },
          { id: 'swipe', label: '🃏 Lướt thẻ', keyHint: 'Alt+2' },
          { id: 'cloze', label: '🧩 Điền từ', keyHint: 'Alt+3' },
          { id: 'confusable', label: '⚔️ Từ dễ nhầm', keyHint: 'Alt+4' },
          { id: 'listen', label: '🎧 Nghe & Gõ', keyHint: 'Alt+5' },
          { id: 'sentence', label: '✍️ Viết câu với từ', keyHint: 'Alt+6' }
        ];

        const modeTabsBar = el('div', { className: 'vms-mode-tabs', role: 'tablist', 'aria-label': '6 chế độ luyện từ vựng sâu' },
          MODES_DEF.map((m) =>
            el('button', {
              type: 'button',
              role: 'tab',
              'aria-selected': activeMode === m.id ? 'true' : 'false',
              className: `vms-mode-tab ${activeMode === m.id ? 'active' : ''}`,
              title: `${m.label} (${m.keyHint})`,
              text: m.label,
              onClick: () => switchPracticeMode(m.id)
            })
          )
        );

        // 4. 6-Way Live Status Filter + Inline Search + CTA "✍️ Luyện viết câu với [N] từ đang lọc"
        const FILTERS_DEF = [
          { id: 'all', label: `Tất cả (${counts.all})` },
          { id: 'unlearned', label: `Chưa thuộc (${counts.unlearned})` },
          { id: 'due', label: `🔥 Cần ôn (${counts.due})` },
          { id: 'mistake', label: `⚠️ Hay sai (${counts.mistake})` },
          { id: 'mastered', label: `✓ Đã thuộc (${counts.mastered})` },
          { id: 'starred', label: `★ Đánh dấu (${counts.starred})` }
        ];

        const searchInp = el('input', {
          type: 'search',
          className: 'vms-inline-search vms-main-word-filter',
          placeholder: '🔍 Lọc nhanh từ, nghĩa, cụm từ...',
          value: inlineQuery
        });
        searchInp.addEventListener('input', () => {
          inlineQuery = searchInp.value;
          const pos = searchInp.selectionStart;
          render();
          const reInp = mountEl?.querySelector('.vms-main-word-filter');
          if (reInp) {
            reInp.focus();
            try { reInp.setSelectionRange(pos, pos); } catch {}
          }
        });

        const filterBar = el('div', { className: 'vms-filter-row' }, [
          el('div', { className: 'vms-status-pills' },
            FILTERS_DEF.map((f) =>
              el('button', {
                type: 'button',
                className: `vms-status-pill ${statusFilter === f.id ? 'active' : ''}`,
                text: f.label,
                onClick: () => {
                  statusFilter = f.id;
                  resetDrillSessions();
                  render();
                }
              })
            )
          ),
          el('div', { className: 'vms-filter-right' }, [
            searchInp,
            activeMode !== 'sentence' && filteredPool.length > 0
              ? el('button', {
                  type: 'button',
                  className: 'vms-sentence-cta-btn',
                  text: `✍️ Luyện viết câu với ${filteredPool.length} từ đang lọc`,
                  onClick: () => switchPracticeMode('sentence')
                })
              : null
          ])
        ]);

        // 5. Active Mode Body
        let stageBody = null;
        if (activeMode === 'table') stageBody = renderMode1Table(data);
        else if (activeMode === 'swipe') stageBody = renderMode2Swipe(data);
        else if (activeMode === 'cloze') stageBody = renderMode3Cloze(data);
        else if (activeMode === 'confusable') stageBody = renderMode4Confusable(data);
        else if (activeMode === 'listen') stageBody = renderMode5Listen(data);
        else if (activeMode === 'sentence') stageBody = renderMode6Sentence(data);

        modalHostEl = el('div', { className: 'vms-modal-host' });

        mountEl.replaceChildren(
          el('div', { className: 'vms-workbench' }, [
            progressBanner,
            guidedBanner,
            packShelfDom,
            modeTabsBar,
            filterBar,
            stageBody,
            modalHostEl
          ])
        );
      } catch (err) {
        console.error('[VocabMasteryStudio] Render recovery triggered:', err);
        mountEl.replaceChildren(
          el('div', { className: 'vms-workbench' }, [
            el('div', { className: 'vms-empty-box' }, [
              el('strong', { text: 'Đang đồng bộ lại Bàn làm việc Từ vựng...' }),
              el('p', { text: 'Nhấn nút bên dưới để khôi phục ngay chế độ Bảng từ mặc định.' }),
              el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                text: '🔄 Khôi phục Bảng từ ngay',
                onClick: () => {
                  activeGroup = 'level';
                  activePackId = '';
                  activeMode = 'table';
                  statusFilter = 'all';
                  inlineQuery = '';
                  selectedLessons = new Set([0]);
                  resetDrillSessions();
                  render();
                }
              })
            ])
          ])
        );
      }
    }

    function bindKeyboardShortcutsOnce() {
      if (keyListenerBound || typeof document === 'undefined') return;
      keyListenerBound = true;
      document.addEventListener('keydown', (ev) => {
        if (!mountEl || !mountEl.isConnected || mountEl.closest('.hidden')) return;
        if (isImeComposing(ev)) return;
        if (ev.key === 'Escape' && modalHostEl && modalHostEl.childElementCount > 0) {
          ev.preventDefault();
          closeSubModal();
          return;
        }
        const tag = ev.target?.tagName;
        const inField = tag === 'INPUT' || tag === 'TEXTAREA' || ev.target?.isContentEditable;

        if (ev.altKey && !ev.ctrlKey && !ev.metaKey) {
          const map = { Digit1: 'table', Digit2: 'swipe', Digit3: 'cloze', Digit4: 'confusable', Digit5: 'listen', Digit6: 'sentence' };
          if (map[ev.code]) {
            ev.preventDefault();
            switchPracticeMode(map[ev.code]);
            return;
          }
        }

        if (inField) return;

        if (activeMode === 'swipe') {
          const { filteredPool, combinedPool } = getCombinedAndFilteredData();
          const pool = filteredPool.length > 0 ? filteredPool : combinedPool;
          if (!pool.length) return;
          if (ev.code === 'Space') {
            ev.preventDefault();
            swipeFlipped = !swipeFlipped;
            render();
          } else if (ev.key === 'ArrowRight') {
            ev.preventDefault();
            swipeIdx = (swipeIdx + 1) % pool.length;
            swipeFlipped = false;
            render();
          } else if (ev.key === 'ArrowLeft') {
            ev.preventDefault();
            swipeIdx = (swipeIdx - 1 + pool.length) % pool.length;
            swipeFlipped = false;
            render();
          } else if (ev.key === 's' || ev.key === 'S') {
            ev.preventDefault();
            speakText(pool[swipeIdx]?.word || '', 1.0);
          }
        } else if (activeMode === 'cloze' && clozeSession && !clozeSession.answered) {
          const idx = ['1', '2', '3', '4'].indexOf(ev.key);
          const cur = clozeSession.items?.[clozeSession.idx];
          if (idx >= 0 && cur?.options?.[idx]) {
            ev.preventDefault();
            const btns = mountEl.querySelectorAll('.vms-mcq-option');
            btns[idx]?.click();
          }
        } else if (activeMode === 'confusable' && duelSession && !duelSession.answered) {
          if (ev.key === '1' || ev.key === '2') {
            ev.preventDefault();
            const btns = mountEl.querySelectorAll('.vms-duel-btn');
            btns[ev.key === '1' ? 0 : 1]?.click();
          }
        } else if (activeMode === 'listen' && listenSession) {
          const cur = listenSession.items?.[listenSession.idx];
          if (ev.key === 'F1' && cur) { ev.preventDefault(); speakText(cur.word, 1.0); }
          if (ev.key === 'F2' && cur) { ev.preventDefault(); speakText(cur.word, 0.75); }
        }
      });
    }

    return {
      async mount(container, opts = {}) {
        mountEl = container;
        bindKeyboardShortcutsOnce();
        if (opts.openPackCombiner) {
          packShelfExpanded = true;
          if (activeGroup === 'personal') activeGroup = 'level';
          const lang = getActiveLang();
          const lvPacks = getCatalogPacksForGroup(lang, activeGroup, customSets, getScopedVocabList());
          if (lvPacks[0]) {
            activePackId = lvPacks[0].id;
            selectedLessons = new Set([0]);
          }
        }
        // 0ms immediate synchronous render so #vocabMasteryMount is NEVER blank while storage resolves!
        render();
        await loadStorageState();
        render();
      },
      openView(viewType = 'dashboard') {
        packShelfExpanded = true;
        if (viewType === 'packs') {
          if (activeGroup === 'personal') {
            activeGroup = 'level';
            const lvPacks = getCatalogPacksForGroup(getActiveLang(), 'level', customSets, getScopedVocabList());
            if (lvPacks[0]) {
              activePackId = lvPacks[0].id;
              selectedLessons = new Set([0]);
              resetDrillSessions();
            }
          }
        } else {
          activeGroup = 'personal';
          const pPacks = getCatalogPacksForGroup(getActiveLang(), 'personal', customSets, getScopedVocabList());
          if (pPacks[0] && !pPacks.some((x) => x.id === activePackId)) {
            activePackId = pPacks[0].id;
            selectedLessons = new Set([0]);
            resetDrillSessions();
          }
        }
        render();
      },
      onLanguageChanged() {
        activeGroup = 'personal';
        activePackId = '__sm2_all__';
        selectedLessons = new Set([0]);
        packSearchQuery = '';
        inlineQuery = '';
        statusFilter = 'all';
        guidedStageStep = 0;
        resetDrillSessions();
        render();
      },
      setCefrFilter(cefrKey) {
        externalCefrFilter = String(cefrKey || 'ALL');
        resetDrillSessions();
        render();
      },
      setExternalSearch(q) {
        inlineQuery = String(q || '');
        render();
      },
      selectPackById(targetPackId) {
        if (!targetPackId) return false;
        const lang = getActiveLang();
        const sm2 = getScopedVocabList();
        for (const g of PACK_GROUPS_DEF) {
          const list = getCatalogPacksForGroup(lang, g.id, customSets, sm2);
          const PACK_ID_ALIASES = { zh_idioms_chengyu: 'zh_idioms_native', ko_idioms_proverbs: 'ko_idioms_native' };
          const resolvedId = PACK_ID_ALIASES[targetPackId] || targetPackId;
          const hit = list.find((p) => p.id === resolvedId || p.basePackId === resolvedId);
          if (hit) {
            activeGroup = g.id;
            activePackId = hit.id;
            selectedLessons = new Set([0]);
            packShelfExpanded = false;
            activeMode = 'table';
            resetDrillSessions();
            render();
            return true;
          }
        }
        return false;
      },
      async addQuickReviewCard(cardObj) {
        const lang = cardObj?.lang || getActiveLang();
        const enriched = enrichCardPedagogy(cardObj, lang);
        if (!enriched.word) return false;
        const setId = `cset_grammar_notes_${lang}`;
        let target = customSets.find((s) => s.id === setId);
        if (!target) {
          target = { id: setId, lang, name: `📌 Câu & Từ Lưu Từ Ngữ Pháp (${lang.toUpperCase()})`, createdAt: Date.now(), items: [] };
          customSets.unshift(target);
        }
        if (!target.items.some((x) => safeLower(x.word) === safeLower(enriched.word))) {
          target.items.unshift(enriched);
        }
        await persistStats();
        await onImportItemsToSm2(setId, [enriched], target.name);
        render();
        return true;
      },
      switchMode: switchPracticeMode,
      refresh() {
        render();
      }
    };
  }

  root.TeleCore.VocabMasteryStudio = {
    STORAGE_KEYS,
    LESSON_CHUNK_SIZE,
    CURATED_PEDAGOGY_DB,
    CONFUSABLE_PAIRS_BANK,
    decodeHtmlEntitiesClean,
    enrichCardPedagogy,
    createVocabMasteryController
  };
})();
