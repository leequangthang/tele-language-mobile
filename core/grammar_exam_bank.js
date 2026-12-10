/*! Tele Language v6.0.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : self;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__GRAMMAR_EXAM_BANK_LOADED__) return;
  root.TeleCore.__GRAMMAR_EXAM_BANK_LOADED__ = true;

  // ============================================================================
  // 1. NGUYÊN BẢN 100% ĐỀ 1 MẪU (95 CÂU / 9 BÀI) — THÌ HIỆN TẠI ĐƠN (CẤP ĐỘ 1)
  // ============================================================================
  const PRESENT_SIMPLE_EXAM_1_EXACT = {
    id: 'en_a1_present_simple_l1_e1',
    topicId: 'en_a1_present_simple',
    level: 1,
    examNumber: 1,
    durationMinutes: 45,
    title: 'ĐỀ 1 – ÔN TẬP THÌ HIỆN TẠI ĐƠN (PRESENT SIMPLE)',
    subtitle: 'Phiếu đề tiêu chuẩn 9 dạng bài thực chiến • Nắm chắc công thức khẳng định, phủ định, nghi vấn & dấu hiệu nhận biết',
    totalQuestions: 95,
    sections: [
      {
        id: 'sec_1',
        num: 1,
        type: 'verb_fill',
        title: 'Bài 1. Chia động từ trong ngoặc (20 câu)',
        instruction: 'Chia động từ trong ngoặc ở thì Hiện tại đơn. Với câu hỏi có 2 chỗ trống, điền trợ động từ vào ô đầu và động từ chính vào ô sau.',
        items: [
          { id: 'b1_1', prompt: 'My mother (work) __________ in a hospital.', blanks: [['works']], fullAudio: 'My mother works in a hospital.', explain: 'Chủ ngữ ngôi thứ 3 số ít "My mother" → động từ "work" thêm -s thành "works".' },
          { id: 'b1_2', prompt: 'They (not/watch) __________ cartoons every evening.', blanks: [["don't watch", 'do not watch']], fullAudio: "They don't watch cartoons every evening.", explain: 'Chủ ngữ số nhiều "They" ở câu phủ định mượn "don\'t / do not" + V nguyên mẫu "watch".' },
          { id: 'b1_3', prompt: '______ your sister (go) __________ to school by bus?', blanks: [['Does'], ['go']], fullAudio: 'Does your sister go to school by bus?', explain: 'Câu hỏi Yes/No với chủ ngữ số ít "your sister": đảo "Does" lên đầu câu, động từ "go" giữ nguyên mẫu.' },
          { id: 'b1_4', prompt: 'The birds (sing) __________ every morning.', blanks: [['sing']], fullAudio: 'The birds sing every morning.', explain: 'Chủ ngữ số nhiều "The birds" → động từ giữ nguyên mẫu "sing".' },
          { id: 'b1_5', prompt: 'I (not/drink) __________ tea.', blanks: [["don't drink", 'do not drink']], fullAudio: "I don't drink tea.", explain: 'Chủ ngữ "I" dùng trợ động từ phủ định "don\'t / do not" + "drink".' },
          { id: 'b1_6', prompt: 'My father (fix) __________ computers.', blanks: [['fixes']], fullAudio: 'My father fixes computers.', explain: 'Chủ ngữ số ít "My father" + động từ tận cùng bằng "-x" thêm "-es" → "fixes".' },
          { id: 'b1_7', prompt: 'We (study) __________ English on Mondays.', blanks: [['study']], fullAudio: 'We study English on Mondays.', explain: 'Chủ ngữ "We" → động từ giữ nguyên mẫu "study".' },
          { id: 'b1_8', prompt: 'Tom (not/play) __________ basketball after school.', blanks: [["doesn't play", 'does not play']], fullAudio: "Tom doesn't play basketball after school.", explain: 'Chủ ngữ số ít "Tom" mượn "doesn\'t / does not" + V nguyên mẫu "play".' },
          { id: 'b1_9', prompt: 'Where ______ your grandparents (live) __________?', blanks: [['do'], ['live']], fullAudio: 'Where do your grandparents live?', explain: 'Chủ ngữ số nhiều "your grandparents" dùng trợ động từ "do" + động từ nguyên mẫu "live".' },
          { id: 'b1_10', prompt: 'My brother (have) __________ a new bicycle.', blanks: [['has']], fullAudio: 'My brother has a new bicycle.', explain: 'Ngôi thứ 3 số ít "My brother" biến đổi "have" thành "has".' },
          { id: 'b1_11', prompt: 'She (wash) __________ the dishes after dinner.', blanks: [['washes']], fullAudio: 'She washes the dishes after dinner.', explain: 'Chủ ngữ "She" + động từ tận cùng bằng "-sh" thêm "-es" → "washes".' },
          { id: 'b1_12', prompt: 'The bus (arrive) __________ at 7:15 every morning.', blanks: [['arrives']], fullAudio: 'The bus arrives at 7:15 every morning.', explain: 'Lịch trình cố định với chủ ngữ số ít "The bus" → "arrives".' },
          { id: 'b1_13', prompt: 'My friends (not/eat) __________ spicy food.', blanks: [["don't eat", 'do not eat']], fullAudio: "My friends don't eat spicy food.", explain: 'Chủ ngữ số nhiều "My friends" → "don\'t eat / do not eat".' },
          { id: 'b1_14', prompt: 'He (finish) __________ his homework before dinner.', blanks: [['finishes']], fullAudio: 'He finishes his homework before dinner.', explain: 'Chủ ngữ "He" + động từ tận cùng bằng "-sh" thêm "-es" → "finishes".' },
          { id: 'b1_15', prompt: '______ your parents (visit) __________ your grandparents every weekend?', blanks: [['Do'], ['visit']], fullAudio: 'Do your parents visit your grandparents every weekend?', explain: 'Chủ ngữ số nhiều "your parents" trong câu hỏi Yes/No → "Do ... visit".' },
          { id: 'b1_16', prompt: 'Water (freeze) __________ at 0°C.', blanks: [['freezes']], fullAudio: 'Water freezes at zero degrees Celsius.', explain: 'Sự thật hiển nhiên + danh từ không đếm được "Water" chia ngôi số ít → "freezes".' },
          { id: 'b1_17', prompt: 'My teacher (give) __________ us homework every day.', blanks: [['gives']], fullAudio: 'My teacher gives us homework every day.', explain: 'Chủ ngữ số ít "My teacher" → "gives".' },
          { id: 'b1_18', prompt: 'We (not/be) __________ busy on Sundays.', blanks: [["aren't", 'are not', "'re not"]], fullAudio: "We aren't busy on Sundays.", explain: 'Động từ "to be" đi với "We" ở thể phủ định là "aren\'t / are not" (không dùng don\'t be).' },
          { id: 'b1_19', prompt: 'What time ______ your school (close) __________?', blanks: [['does'], ['close']], fullAudio: 'What time does your school close?', explain: 'Chủ ngữ số ít "your school" trong câu hỏi Wh- → mượn "does" + "close" nguyên mẫu.' },
          { id: 'b1_20', prompt: 'My cat (sleep) __________ on the sofa.', blanks: [['sleeps']], fullAudio: 'My cat sleeps on the sofa.', explain: 'Chủ ngữ số ít "My cat" → "sleeps".' }
        ]
      },
      {
        id: 'sec_2',
        num: 2,
        type: 'mcq',
        title: 'Bài 2. Chọn đáp án đúng (10 câu - Trắc nghiệm A, B, C, D)',
        instruction: 'Chọn phương án đúng nhất A, B, C hoặc D để hoàn thành câu.',
        items: [
          { id: 'b2_1', prompt: 'My father ______ breakfast at 6:30.', options: ['eat', 'eats', 'eating', 'ate'], answerIndex: 1, fullAudio: 'My father eats breakfast at 6:30.', explain: '"My father" là ngôi thứ 3 số ít ở thói quen hàng ngày → chọn B (eats).' },
          { id: 'b2_2', prompt: 'They ______ to school on Sundays.', options: ["doesn't go", "don't goes", "don't go", 'not go'], answerIndex: 2, fullAudio: "They don't go to school on Sundays.", explain: 'Chủ ngữ "They" dùng trợ động từ phủ định "don\'t" + V nguyên mẫu "go" → chọn C.' },
          { id: 'b2_3', prompt: '______ your brother like football?', options: ['Do', 'Does', 'Is', 'Are'], answerIndex: 1, fullAudio: 'Does your brother like football?', explain: '"like" là động từ thường + chủ ngữ số ít "your brother" → mượn "Does" (B).' },
          { id: 'b2_4', prompt: 'Linda ______ two younger sisters.', options: ['have', 'has', 'haves', 'having'], answerIndex: 1, fullAudio: 'Linda has two younger sisters.', explain: 'Chủ ngữ tên riêng số ít "Linda" đi với "has" (B).' },
          { id: 'b2_5', prompt: 'The Earth ______ around the Sun.', options: ['go', 'goes', 'going', 'gone'], answerIndex: 1, fullAudio: 'The Earth goes around the Sun.', explain: 'Chân lý khoa học + chủ ngữ số ít "The Earth" → "goes" (B).' },
          { id: 'b2_6', prompt: 'We ______ English every Tuesday.', options: ['studies', 'study', 'studying', 'studied'], answerIndex: 1, fullAudio: 'We study English every Tuesday.', explain: 'Dấu hiệu "every Tuesday" + chủ ngữ "We" → "study" (B).' },
          { id: 'b2_7', prompt: 'My mother ______ coffee every morning.', options: ['drink', 'drinks', 'drinking', 'drank'], answerIndex: 1, fullAudio: 'My mother drinks coffee every morning.', explain: '"My mother" (số ít) + "every morning" → "drinks" (B).' },
          { id: 'b2_8', prompt: '______ they play volleyball after school?', options: ['Do', 'Does', 'Is', 'Are'], answerIndex: 0, fullAudio: 'Do they play volleyball after school?', explain: 'Động từ thường "play" + chủ ngữ số nhiều "they" → mượn "Do" (A).' },
          { id: 'b2_9', prompt: 'Tom ______ in Hai Duong.', options: ['live', 'lives', 'living', 'lived'], answerIndex: 1, fullAudio: 'Tom lives in Hai Duong.', explain: 'Diễn tả nơi sinh sống hiện tại của "Tom" (ngôi thứ 3 số ít) → "lives" (B).' },
          { id: 'b2_10', prompt: 'I ______ my room every weekend.', options: ['clean', 'cleans', 'cleaning', 'cleaned'], answerIndex: 0, fullAudio: 'I clean my room every weekend.', explain: 'Chủ ngữ "I" + "every weekend" → động từ nguyên mẫu "clean" (A).' }
        ]
      },
      {
        id: 'sec_3',
        num: 3,
        type: 'reorder',
        title: 'Bài 3. Sắp xếp từ thành câu (10 câu)',
        instruction: 'Bấm vào các thẻ từ (Word Chips) theo đúng thứ tự hoặc gõ trực tiếp câu hoàn chỉnh.',
        items: [
          { id: 'b3_1', tokens: ['breakfast', 'has', 'my father', 'at 6 a.m.'], answers: ['My father has breakfast at 6 a.m.', 'At 6 a.m., my father has breakfast.', 'At 6 a.m. my father has breakfast.'], fullAudio: 'My father has breakfast at 6 a.m.', explain: 'Trật tự câu khẳng định: S (My father) + V (has) + O (breakfast) + Thời gian (at 6 a.m.).' },
          { id: 'b3_2', tokens: ["don't", 'we', 'coffee', 'drink'], answers: ["We don't drink coffee."], fullAudio: "We don't drink coffee.", explain: 'Câu phủ định: We + don\'t + drink + coffee.' },
          { id: 'b3_3', tokens: ['every day', 'studies', 'English', 'she'], answers: ['She studies English every day.', 'Every day she studies English.', 'Every day, she studies English.'], fullAudio: 'She studies English every day.', explain: 'S (She) + V (studies) + O (English) + Trạng ngữ tần suất (every day).' },
          { id: 'b3_4', tokens: ['where', 'your uncle', 'work', 'does'], answers: ['Where does your uncle work?'], fullAudio: 'Where does your uncle work?', explain: 'Câu hỏi Wh-: Where + does + S (your uncle) + V nguyên mẫu (work)?' },
          { id: 'b3_5', tokens: ['by bus', 'they', 'to school', 'go'], answers: ['They go to school by bus.'], fullAudio: 'They go to school by bus.', explain: 'S (They) + go to school + phương tiện (by bus).' },
          { id: 'b3_6', tokens: ['TV', 'after dinner', 'watches', 'Tom'], answers: ['Tom watches TV after dinner.', 'After dinner, Tom watches TV.', 'After dinner Tom watches TV.'], fullAudio: 'Tom watches TV after dinner.', explain: 'S (Tom) + watches TV + thời gian (after dinner).' },
          { id: 'b3_7', tokens: ['your mother', 'does', 'cook', 'every day'], answers: ['Does your mother cook every day?'], fullAudio: 'Does your mother cook every day?', explain: 'Câu nghi vấn: Does + your mother + cook + every day?' },
          { id: 'b3_8', tokens: ['always', 'early', 'gets up', 'he'], answers: ['He always gets up early.'], fullAudio: 'He always gets up early.', explain: 'Trạng từ chỉ tần suất "always" đứng trước động từ thường "gets up": He always gets up early.' },
          { id: 'b3_9', tokens: ['football', 'every Sunday', 'play', 'they'], answers: ['They play football every Sunday.', 'Every Sunday they play football.', 'Every Sunday, they play football.'], fullAudio: 'They play football every Sunday.', explain: 'S (They) + play football + every Sunday.' },
          { id: 'b3_10', tokens: ['how', 'your sister', 'does', 'go', 'school', 'to'], answers: ['How does your sister go to school?'], fullAudio: 'How does your sister go to school?', explain: 'Câu hỏi phương tiện: How + does + your sister + go to school?' }
        ]
      },
      {
        id: 'sec_4',
        num: 4,
        type: 'rewrite',
        title: 'Bài 4. Viết lại câu theo yêu cầu (10 câu)',
        instruction: 'Chuyển đổi câu đã cho sang thể Phủ định (Negative), Nghi vấn (Question) hoặc Khẳng định (Affirmative) theo yêu cầu.',
        items: [
          { id: 'b4_1', prompt: 'My father drinks coffee every morning. → (Negative)', answers: ["My father doesn't drink coffee every morning.", 'My father does not drink coffee every morning.'], fullAudio: "My father doesn't drink coffee every morning.", explain: 'Chuyển sang phủ định với chủ ngữ số ít "My father": thêm "doesn\'t" và đưa "drinks" về nguyên mẫu "drink".' },
          { id: 'b4_2', prompt: 'They go to school by bike. → (Question)', answers: ['Do they go to school by bike?'], fullAudio: 'Do they go to school by bike?', explain: 'Đảo trợ động từ "Do" lên trước chủ ngữ "they", giữ nguyên "go to school by bike?".' },
          { id: 'b4_3', prompt: "She doesn't watch TV after dinner. → (Affirmative)", answers: ['She watches TV after dinner.'], fullAudio: 'She watches TV after dinner.', explain: 'Bỏ "doesn\'t", chia động từ "watch" theo chủ ngữ "She" (tận cùng -ch thêm -es) → "watches".' },
          { id: 'b4_4', prompt: 'Tom studies English every day. → (Question)', answers: ['Does Tom study English every day?'], fullAudio: 'Does Tom study English every day?', explain: 'Mượn "Does" đặt đầu câu và trả "studies" về nguyên mẫu "study".' },
          { id: 'b4_5', prompt: "We don't play video games on weekdays. → (Affirmative)", answers: ['We play video games on weekdays.'], fullAudio: 'We play video games on weekdays.', explain: 'Bỏ trợ động từ phủ định "don\'t", giữ động từ nguyên mẫu "play" theo chủ ngữ "We".' },
          { id: 'b4_6', prompt: 'Anna has a pet dog. → (Negative)', answers: ["Anna doesn't have a pet dog.", 'Anna does not have a pet dog.'], fullAudio: "Anna doesn't have a pet dog.", explain: 'Khi mượn "doesn\'t", động từ "has" bắt buộc trở về nguyên mẫu "have"!' },
          { id: 'b4_7', prompt: 'My brother plays badminton every weekend. → (Question)', answers: ['Does your brother play badminton every weekend?', 'Does my brother play badminton every weekend?'], fullAudio: 'Does your brother play badminton every weekend?', explain: 'Đặt "Does" lên đầu câu (có thể đổi my → your hoặc giữ my) và đưa "plays" về "play".' },
          { id: 'b4_8', prompt: "They don't eat breakfast at home. → (Affirmative)", answers: ['They eat breakfast at home.'], fullAudio: 'They eat breakfast at home.', explain: 'Bỏ "don\'t", giữ nguyên "They eat breakfast at home.".' },
          { id: 'b4_9', prompt: 'My mother cooks dinner every evening. → (Negative)', answers: ["My mother doesn't cook dinner every evening.", 'My mother does not cook dinner every evening.'], fullAudio: "My mother doesn't cook dinner every evening.", explain: 'Mượn "doesn\'t" và đưa "cooks" về nguyên mẫu "cook".' },
          { id: 'b4_10', prompt: 'Peter walks to school every day. → (Question)', answers: ['Does Peter walk to school every day?'], fullAudio: 'Does Peter walk to school every day?', explain: 'Đặt "Does" đầu câu, đưa "walks" về nguyên mẫu "walk".' }
        ]
      },
      {
        id: 'sec_5',
        num: 5,
        type: 'aux_fill',
        title: "Bài 5. Điền Do / Does / Don't / Doesn't (10 câu)",
        instruction: "Chọn nhanh hoặc gõ trợ động từ phù hợp (Do / Does / Don't / Doesn't) vào chỗ trống.",
        choices: ['Do', 'Does', "Don't", "Doesn't"],
        items: [
          { id: 'b5_1', prompt: '______ you play the piano?', blanks: [['Do']], fullAudio: 'Do you play the piano?', explain: 'Câu hỏi với chủ ngữ "you" → điền "Do".' },
          { id: 'b5_2', prompt: 'My father ______ smoke.', blanks: [["doesn't", 'does not']], fullAudio: "My father doesn't smoke.", explain: 'Câu trần thuật phủ định với chủ ngữ số ít "My father" → điền "doesn\'t".' },
          { id: 'b5_3', prompt: '______ Linda like reading books?', blanks: [['Does']], fullAudio: 'Does Linda like reading books?', explain: 'Câu hỏi với chủ ngữ ngôi thứ 3 số ít "Linda" → điền "Does".' },
          { id: 'b5_4', prompt: 'We ______ go to school on Sundays.', blanks: [["don't", 'do not']], fullAudio: "We don't go to school on Sundays.", explain: 'Câu phủ định với chủ ngữ "We" → điền "don\'t".' },
          { id: 'b5_5', prompt: '______ your parents work in Hai Phong?', blanks: [['Do']], fullAudio: 'Do your parents work in Hai Phong?', explain: 'Câu hỏi với chủ ngữ số nhiều "your parents" → điền "Do".' },
          { id: 'b5_6', prompt: 'Tom ______ like horror movies.', blanks: [["doesn't", 'does not']], fullAudio: "Tom doesn't like horror movies.", explain: 'Câu phủ định với chủ ngữ số ít "Tom" → điền "doesn\'t".' },
          { id: 'b5_7', prompt: '______ they have English on Friday?', blanks: [['Do']], fullAudio: 'Do they have English on Friday?', explain: 'Câu hỏi với chủ ngữ "they" → điền "Do".' },
          { id: 'b5_8', prompt: 'I ______ eat fast food every day.', blanks: [["don't", 'do not']], fullAudio: "I don't eat fast food every day.", explain: 'Câu phủ định với chủ ngữ "I" → điền "don\'t".' },
          { id: 'b5_9', prompt: '______ your sister speak English well?', blanks: [['Does']], fullAudio: 'Does your sister speak English well?', explain: 'Câu hỏi với chủ ngữ số ít "your sister" → điền "Does".' },
          { id: 'b5_10', prompt: 'My grandparents ______ live in the city.', blanks: [["don't", 'do not']], fullAudio: "My grandparents don't live in the city.", explain: 'Câu phủ định với chủ ngữ số nhiều "My grandparents" → điền "don\'t".' }
        ]
      },
      {
        id: 'sec_6',
        num: 6,
        type: 'error_fix',
        title: 'Bài 6. Tìm và sửa lỗi sai (10 câu)',
        instruction: 'Viết lại câu đúng hoàn chỉnh HOẶC ghi theo cú pháp "từ sai -> từ đúng" (ví dụ: don\'t -> doesn\'t).',
        items: [
          { id: 'b6_1', prompt: "She don't like chocolate.", wrongToken: "don't", rightToken: "doesn't", answers: ["She doesn't like chocolate.", 'She does not like chocolate.'], fullAudio: "She doesn't like chocolate.", explain: 'Chủ ngữ "She" là ngôi thứ 3 số ít nên phải dùng "doesn\'t" thay vì "don\'t".' },
          { id: 'b6_2', prompt: 'Does Peter goes to school by bike?', wrongToken: 'goes', rightToken: 'go', answers: ['Does Peter go to school by bike?'], fullAudio: 'Does Peter go to school by bike?', explain: 'Đã mượn trợ động từ "Does" thì động từ chính phải trả về nguyên mẫu: goes → go.' },
          { id: 'b6_3', prompt: 'My friends is very funny.', wrongToken: 'is', rightToken: 'are', answers: ['My friends are very funny.'], fullAudio: 'My friends are very funny.', explain: 'Chủ ngữ số nhiều "My friends" phải đi với động từ to be "are" (is → are).' },
          { id: 'b6_4', prompt: 'He have lunch at home.', wrongToken: 'have', rightToken: 'has', answers: ['He has lunch at home.'], fullAudio: 'He has lunch at home.', explain: 'Chủ ngữ "He" chia ngôi thứ 3 số ít: have → has.' },
          { id: 'b6_5', prompt: 'We plays football every Sunday.', wrongToken: 'plays', rightToken: 'play', answers: ['We play football every Sunday.'], fullAudio: 'We play football every Sunday.', explain: 'Chủ ngữ số nhiều "We" đi với động từ nguyên mẫu không -s: plays → play.' },
          { id: 'b6_6', prompt: "They doesn't study on Saturdays.", wrongToken: "doesn't", rightToken: "don't", answers: ["They don't study on Saturdays.", 'They do not study on Saturdays.'], fullAudio: "They don't study on Saturdays.", explain: 'Chủ ngữ "They" dùng trợ động từ phủ định "don\'t" (doesn\'t → don\'t).' },
          { id: 'b6_7', prompt: 'Does your mother cooks every day?', wrongToken: 'cooks', rightToken: 'cook', answers: ['Does your mother cook every day?'], fullAudio: 'Does your mother cook every day?', explain: 'Sau trợ động từ "Does", động từ chính giữ nguyên mẫu: cooks → cook.' },
          { id: 'b6_8', prompt: "I am get up at six o'clock.", wrongToken: 'am get', rightToken: 'get', altWrong: 'am', altRight: '', answers: ["I get up at six o'clock.", "I get up at 6 o'clock."], fullAudio: "I get up at six o'clock.", explain: 'Không dùng đồng thời to be "am" với động từ thường nguyên mẫu "get up" → bỏ "am": I get up at six o\'clock.' },
          { id: 'b6_9', prompt: 'My sister walk to school.', wrongToken: 'walk', rightToken: 'walks', answers: ['My sister walks to school.'], fullAudio: 'My sister walks to school.', explain: 'Chủ ngữ số ít "My sister" cần thêm -s vào động từ: walk → walks.' },
          { id: 'b6_10', prompt: "My father don't drink tea.", wrongToken: "don't", rightToken: "doesn't", answers: ["My father doesn't drink tea.", 'My father does not drink tea.'], fullAudio: "My father doesn't drink tea.", explain: 'Chủ ngữ số ít "My father" phải dùng "doesn\'t" thay cho "don\'t".' }
        ]
      },
      {
        id: 'sec_7',
        num: 7,
        type: 'dialogue',
        title: 'Bài 7. Hoàn thành hội thoại (5 câu)',
        instruction: 'Điền từ thích hợp vào từng chỗ trống (1) → (5) trong đoạn hội thoại. Bấm "🔊 Nghe hội thoại Nam–Nữ" để luyện nghe ngữ điệu thực tế.',
        dialogueAudioTurns: [
          { speaker: 'A', gender: 'male', text: 'Does your father work in an office?' },
          { speaker: 'B', gender: 'female', text: 'Yes, he does.' },
          { speaker: 'A', gender: 'male', text: 'What time does he start work?' },
          { speaker: 'B', gender: 'female', text: "He starts work at 8 o'clock." },
          { speaker: 'A', gender: 'male', text: 'Does he drive to work?' }
        ],
        items: [
          { id: 'b7_1', speaker: 'A', prompt: '(1) ______ your father work in an office?', blanks: [['Does']], fullAudio: 'Does your father work in an office?', explain: 'Câu hỏi Yes/No với chủ ngữ số ít "your father" và động từ thường "work" → điền "Does".' },
          { id: 'b7_2', speaker: 'B', prompt: 'Yes, he (2) ______.', blanks: [['does']], fullAudio: 'Yes, he does.', explain: 'Câu trả lời ngắn khẳng định cho câu hỏi bắt đầu bằng Does: "Yes, he does.".' },
          { id: 'b7_3', speaker: 'A', prompt: 'What time (3) ______ he start work?', blanks: [['does']], fullAudio: 'What time does he start work?', explain: 'Câu hỏi giờ giấc với chủ ngữ "he" + V nguyên mẫu "start" → mượn trợ động từ "does".' },
          { id: 'b7_4', speaker: 'B', prompt: "He (4) ______ work at 8 o'clock.", blanks: [['starts']], fullAudio: "He starts work at 8 o'clock.", explain: 'Câu trả lời khẳng định ngôi thứ 3 số ít "He" → động từ "start" thêm -s thành "starts".' },
          { id: 'b7_5', speaker: 'A', prompt: '(5) ______ he drive to work?', blanks: [['Does']], fullAudio: 'Does he drive to work?', explain: 'Câu hỏi Yes/No với chủ ngữ "he" và động từ "drive" → điền "Does".' }
        ]
      },
      {
        id: 'sec_8',
        num: 8,
        type: 'cue_build',
        title: 'Bài 8. Viết câu theo từ gợi ý (10 câu)',
        instruction: 'Dựa vào các từ gợi ý, hãy chia động từ, thêm trợ động từ / mạo từ / giới từ cần thiết để viết thành câu hoàn chỉnh ở thì Hiện tại đơn.',
        items: [
          { id: 'b8_1', prompt: 'my brother / usually / play / football / after school', answers: ['My brother usually plays football after school.'], fullAudio: 'My brother usually plays football after school.', explain: 'Chủ ngữ số ít "My brother" + trạng từ tần suất "usually" + động từ thêm -s "plays football after school".' },
          { id: 'b8_2', prompt: 'she / not / eat / breakfast / at home', answers: ["She doesn't eat breakfast at home.", 'She does not eat breakfast at home.'], fullAudio: "She doesn't eat breakfast at home.", explain: 'Câu phủ định ngôi thứ 3 số ít: She doesn\'t (does not) eat breakfast at home.' },
          { id: 'b8_3', prompt: 'where / your parents / work', answers: ['Where do your parents work?'], fullAudio: 'Where do your parents work?', explain: 'Câu hỏi Wh- với chủ ngữ số nhiều "your parents": Where + do + your parents + work?' },
          { id: 'b8_4', prompt: 'Tom / have / a new laptop', answers: ['Tom has a new laptop.'], fullAudio: 'Tom has a new laptop.', explain: 'Chủ ngữ số ít "Tom" chia "have" thành "has": Tom has a new laptop.' },
          { id: 'b8_5', prompt: 'we / learn / English / every Monday', answers: ['We learn English every Monday.', 'We learn English every Monday'], fullAudio: 'We learn English every Monday.', explain: 'Chủ ngữ "We" đi với động từ nguyên mẫu "learn": We learn English every Monday.' },
          { id: 'b8_6', prompt: 'my mother / always / cook / dinner', answers: ['My mother always cooks dinner.'], fullAudio: 'My mother always cooks dinner.', explain: 'Chủ ngữ số ít "My mother" + always + cooks dinner.' },
          { id: 'b8_7', prompt: 'your father / drive / to work / every day', answers: ['Does your father drive to work every day?', 'Your father drives to work every day.'], fullAudio: 'Does your father drive to work every day?', explain: 'Chấp nhận cả câu nghi vấn "Does your father drive to work every day?" và câu khẳng định "Your father drives to work every day.".' },
          { id: 'b8_8', prompt: 'they / not / watch / TV / in the morning', answers: ["They don't watch TV in the morning.", 'They do not watch TV in the morning.'], fullAudio: "They don't watch TV in the morning.", explain: 'Chủ ngữ "They" + don\'t (do not) + watch TV in the morning.' },
          { id: 'b8_9', prompt: 'what time / the bank / open', answers: ['What time does the bank open?'], fullAudio: 'What time does the bank open?', explain: 'Câu hỏi giờ mở cửa với chủ ngữ số ít "the bank": What time does the bank open?' },
          { id: 'b8_10', prompt: 'my cat / sleep / on / the bed', answers: ['My cat sleeps on the bed.'], fullAudio: 'My cat sleeps on the bed.', explain: 'Chủ ngữ số ít "My cat" → động từ thêm -s: My cat sleeps on the bed.' }
        ]
      },
      {
        id: 'sec_9',
        num: 9,
        type: 'translate_vi_en',
        title: 'Bài 9. Dịch sang tiếng Anh (10 câu)',
        instruction: 'Dịch các câu sau sang tiếng Anh sử dụng đúng thì Hiện tại đơn (chấp nhận các cách dùng từ đồng nghĩa tự nhiên).',
        items: [
          {
            id: 'b9_1',
            prompt: 'Mẹ tôi làm việc ở bệnh viện.',
            answers: [
              'My mother works in a hospital.',
              'My mother works at a hospital.',
              'My mother works in the hospital.',
              'My mother works at the hospital.',
              'My mom works in a hospital.',
              'My mom works at a hospital.',
              'My mum works in a hospital.',
              'My mum works at a hospital.'
            ],
            fullAudio: 'My mother works in a hospital.',
            explain: 'My mother / mom + works + in/at a hospital.'
          },
          {
            id: 'b9_2',
            prompt: 'Chúng tôi không uống trà vào buổi sáng.',
            answers: [
              "We don't drink tea in the morning.",
              'We do not drink tea in the morning.',
              "In the morning, we don't drink tea."
            ],
            fullAudio: "We don't drink tea in the morning.",
            explain: 'We don\'t (do not) drink tea + in the morning (vào buổi sáng).'
          },
          {
            id: 'b9_3',
            prompt: 'Em trai bạn có chơi bóng đá không?',
            answers: [
              'Does your younger brother play football?',
              'Does your little brother play football?',
              'Does your brother play football?',
              'Does your younger brother play soccer?',
              'Does your little brother play soccer?',
              'Does your brother play soccer?'
            ],
            fullAudio: 'Does your younger brother play football?',
            explain: 'Does + your (younger / little) brother + play football / soccer?'
          },
          {
            id: 'b9_4',
            prompt: 'Họ luôn đến trường đúng giờ.',
            answers: [
              'They always go to school on time.',
              'They always arrive at school on time.',
              'They always get to school on time.',
              'They always come to school on time.'
            ],
            fullAudio: 'They always go to school on time.',
            explain: 'They + always + go to / arrive at / get to school + on time (đúng giờ).'
          },
          {
            id: 'b9_5',
            prompt: 'Bố tôi sửa máy tính.',
            answers: [
              'My father fixes computers.',
              'My father repairs computers.',
              'My dad fixes computers.',
              'My dad repairs computers.',
              'My father fixes the computer.',
              'My father repairs the computer.'
            ],
            fullAudio: 'My father fixes computers.',
            explain: 'My father / dad + fixes / repairs + computers.'
          },
          {
            id: 'b9_6',
            prompt: 'Tôi thường đọc sách trước khi đi ngủ.',
            answers: [
              'I usually read books before going to bed.',
              'I often read books before going to bed.',
              'I usually read books before I go to bed.',
              'I often read books before I go to bed.',
              'I usually read a book before going to bed.',
              'I often read a book before going to bed.',
              'I usually read books before sleeping.',
              'I often read books before sleeping.',
              'I usually read books before bedtime.',
              'I often read books before bedtime.',
              'I usually read before going to bed.',
              'I often read before going to bed.'
            ],
            fullAudio: 'I usually read books before going to bed.',
            explain: 'I usually / often read (books) + before going to bed / before I go to bed / before bedtime.'
          },
          {
            id: 'b9_7',
            prompt: 'Cô ấy thích học tiếng Anh.',
            answers: [
              'She likes learning English.',
              'She likes studying English.',
              'She likes to learn English.',
              'She likes to study English.',
              'She loves learning English.',
              'She loves studying English.',
              'She enjoys learning English.',
              'She enjoys studying English.'
            ],
            fullAudio: 'She likes learning English.',
            explain: 'She likes / loves / enjoys + learning / studying (hoặc to learn / to study) English.'
          },
          {
            id: 'b9_8',
            prompt: 'Con chó của tôi ngủ trước cửa.',
            answers: [
              'My dog sleeps in front of the door.',
              'My dog sleeps outside the door.',
              'My dog sleeps by the door.',
              'My dog sleeps at the door.'
            ],
            fullAudio: 'My dog sleeps in front of the door.',
            explain: 'My dog + sleeps + in front of the door (trước cửa).'
          },
          {
            id: 'b9_9',
            prompt: 'Trường học kết thúc lúc 5 giờ chiều.',
            answers: [
              'School finishes at 5 p.m.',
              'School ends at 5 p.m.',
              'The school closes at 5 p.m.',
              'School finishes at 5 pm.',
              'School ends at 5 pm.',
              "School finishes at 5 o'clock in the afternoon.",
              "School ends at 5 o'clock in the afternoon.",
              "School finishes at five o'clock in the afternoon.",
              "School ends at five o'clock in the afternoon.",
              'Classes finish at 5 p.m.',
              'Classes end at 5 p.m.'
            ],
            fullAudio: 'School finishes at 5 p.m.',
            explain: 'School + finishes / ends + at 5 p.m. (hoặc 5 o\'clock in the afternoon).'
          },
          {
            id: 'b9_10',
            prompt: 'Cuối tuần bạn thường đi đâu?',
            answers: [
              'Where do you usually go on weekends?',
              'Where do you often go on weekends?',
              'Where do you usually go at weekends?',
              'Where do you often go at weekends?',
              'Where do you usually go at the weekend?',
              'Where do you often go at the weekend?',
              'Where do you usually go on the weekend?',
              'Where do you often go on the weekend?',
              'On weekends, where do you usually go?'
            ],
            fullAudio: 'Where do you usually go on weekends?',
            explain: 'Where + do you usually / often go + on weekends / at the weekend?'
          }
        ]
      }
    ]
  };

  // ============================================================================
  // 2. KHO CHUYÊN ĐỀ & BỘ SINH ĐỀ TIÊU CHUẨN 9 DẠNG BÀI CHO MỌI CHUYÊN ĐỀ A1 → C1
  // ============================================================================
  const TOPIC_BLUEPRINTS = {
    en_a1_present_simple: {
      title: 'Thì Hiện Tại Đơn (Present Simple)',
      auxChoices: ['Do', 'Does', "Don't", "Doesn't", 'is', 'are'],
      verbs: [
        ['Our train (depart) __________ from Platform 2 at 6:45 a.m.', [['departs']], 'Our train departs from Platform 2 at 6:45 a.m.', 'Lịch trình tàu xe cố định chia Hiện tại đơn ngôi số ít → departs.'],
        ['______ Minh and Lan (take) __________ the same bus every day?', [['Do'], ['take']], 'Do Minh and Lan take the same bus every day?', 'Chủ ngữ ghép 2 người (số nhiều) → Do ... take.'],
        ['The museum (not/open) __________ on Mondays.', [["doesn't open", 'does not open']], "The museum doesn't open on Mondays.", 'Chủ ngữ số ít "The museum" → doesn\'t open.'],
        ['How often ______ your cousin (practice) __________ the violin?', [['does'], ['practice', 'practise']], 'How often does your cousin practice the violin?', 'Câu hỏi tần suất ngôi số ít → does ... practice.'],
        ['The Sun (rise) __________ in the east and sets in the west.', [['rises']], 'The Sun rises in the east and sets in the west.', 'Sự thật hiển nhiên → rises.'],
        ['My little sister (cry) __________ whenever she feels hungry.', [['cries']], 'My little sister cries whenever she feels hungry.', 'Phụ âm + y đổi y → i + es: cries.'],
        ['______ there (be) __________ a library near your house? → ______ there a library near your house?', [['Is'], ['Is']], 'Is there a library near your house?', 'Cấu trúc There is với danh từ số ít a library.'],
        ['Vegetarians (not/eat) __________ meat or fish.', [["don't eat", 'do not eat']], "Vegetarians don't eat meat or fish.", 'Danh từ số nhiều Vegetarians → don\'t eat.'],
        ['Every employee in our team (have) __________ an access card.', [['has']], 'Every employee in our team has an access card.', 'Every + N số ít luôn chia động từ số ít → has.'],
        ['Why ______ she always (forget) __________ her umbrella?', [['does'], ['forget']], 'Why does she always forget her umbrella?', 'Câu hỏi Wh- với she → does ... forget.']
      ],
      mcqs: [
        ['Neither Nam nor his classmates ______ late for morning classes.', ['is', 'are', 'be', 'am'], 1, 'Neither A nor B chia động từ theo chủ ngữ gần nhất "his classmates" (số nhiều) → are.'],
        ['How many languages ______ your tour guide speak?', ['do', 'does', 'is', 'has'], 1, '"your tour guide" là chủ ngữ số ít + động từ thường speak → does.'],
        ['Coffee ______ bitter without milk or sugar.', ['taste', 'tastes', 'tasting', 'is tasting'], 1, 'Động từ chỉ tri giác "taste" diễn tả tính chất cố hữu chia Hiện tại đơn → tastes.'],
        ['My uncle seldom ______ fast food because he cooks at home.', ['eat', 'eats', 'eating', 'to eat'], 1, 'Trạng từ tần suất "seldom" + chủ ngữ số ít "My uncle" → eats.'],
        ['What time ______ the last ferry leave Cat Ba Island?', ['do', 'does', 'is', 'are'], 1, 'Hỏi lịch trình phà với chủ ngữ số ít "the last ferry" → does.'],
        ['Physics ______ my favorite subject at high school.', ['are', 'is', 'be', 'have'], 1, 'Tên môn học "Physics" tuy có -s nhưng là danh từ số ít → is.']
      ],
      reorders: [
        [['seldom', 'stays up', 'late', 'my sister', 'on weekdays'], ['My sister seldom stays up late on weekdays.', 'On weekdays, my sister seldom stays up late.'], 'Trạng từ tần suất "seldom" đứng trước cụm động từ "stays up".'],
        [['how often', 'do', 'visit', 'you', 'the dentist'], ['How often do you visit the dentist?'], 'How often + do + S + V nguyên mẫu?'],
        [['never', 'late', 'is', 'our teacher', 'for class'], ['Our teacher is never late for class.'], 'Trạng từ tần suất "never" đứng SAU động từ to be "is".'],
        [['doesn\'t', 'belong to', 'this jacket', 'me'], ["This jacket doesn't belong to me."], 'Động từ trạng thái belong to chia với trợ động từ doesn\'t.']
      ],
      rewrites: [
        ['Everyone in my family likes seafood. → (Negative with Nobody)', ['Nobody in my family likes seafood.', "Everyone in my family doesn't like seafood."], '"Nobody" là đại từ bất định luôn chia động từ số ít "likes".'],
        ['The flight leaves at 9:15 p.m. → (Wh-Question for "at 9:15 p.m.")', ['What time does the flight leave?', 'When does the flight leave?'], 'Hỏi giờ khởi hành: What time / When + does + the flight + leave?'],
        ['He is always punctual for meetings. → (Use "never")', ['He is never late for meetings.'], 'Viết lại tương đương nghĩa: luôn đúng giờ = không bao giờ trễ (is never late).'],
        ['My laptop costs fifteen million VND. → (Question with How much)', ['How much does your laptop cost?', 'How much does my laptop cost?'], 'Hỏi giá tiền: How much + does + N số ít + cost?']
      ],
      auxFills: [
        ['______ anyone here know Prof. Minh’s phone number?', [['Does']], 'Đại từ bất định "anyone" chia ngôi số ít → Does.'],
        ['Good habits ______ happen overnight; they require daily effort.', [["don't", 'do not']], 'Chủ ngữ số nhiều "Good habits" → don\'t.'],
        ['Why ______ the streets so quiet early on Sunday mornings?', [['are']], 'Phía sau là cụm tính từ "so quiet" (không có động từ thường) → dùng to be "are".'],
        ['She ______ own a car, so she takes the metro every day.', [["doesn't", 'does not']], 'Động từ thường "own" + chủ ngữ "She" → doesn\'t.']
      ],
      errors: [
        ['Everybody in our class enjoy learning with flashcards.', 'enjoy', 'enjoys', ['Everybody in our class enjoys learning with flashcards.'], 'Đại từ bất định "Everybody" luôn chia động từ số ít: enjoy → enjoys.'],
        ['How much does these English dictionaries cost?', 'does', 'do', ['How much do these English dictionaries cost?'], '"these English dictionaries" là số nhiều → does → do.'],
        ['She always is helpful to new students.', 'always is', 'is always', ['She is always helpful to new students.'], 'Trạng từ tần suất "always" phải đứng SAU động từ to be "is".'],
        ['Does your brother has classes on Saturday morning?', 'has', 'have', ['Does your brother have classes on Saturday morning?'], 'Sau trợ động từ "Does", động từ phải ở dạng nguyên mẫu: has → have.']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'Excuse me, what time (1) ______ the city library open?', ans: ['does'], audio: 'Excuse me, what time does the city library open?', explain: 'Chủ ngữ số ít "the city library" + V "open" → does.' },
        { speaker: 'B', prompt: 'It (2) ______ at 8:00 a.m. from Tuesday to Sunday.', ans: ['opens'], audio: 'It opens at 8:00 a.m. from Tuesday to Sunday.', explain: 'Chủ ngữ "It" → opens.' },
        { speaker: 'A', prompt: '(3) ______ it open on Mondays?', ans: ['Does', 'Is'], audio: 'Does it open on Mondays?', explain: 'Câu hỏi Yes/No với động từ open (Does) hoặc tính từ open (Is).' },
        { speaker: 'B', prompt: 'No, it (4) ______. It closes every Monday for maintenance.', ans: ["doesn't", 'does not', "isn't"], audio: "No, it doesn't. It closes every Monday for maintenance.", explain: 'Trả lời ngắn phủ định tương ứng → doesn\'t.' },
        { speaker: 'A', prompt: 'How much (5) ______ a reader card cost?', ans: ['does'], audio: 'How much does a reader card cost?', explain: 'Hỏi giá thẻ đọc sách (số ít) → does.' }
      ],
      cues: [
        ['how many / books / she / read / every month', ['How many books does she read every month?'], 'How many + N số nhiều + does + she + read?'],
        ['the museum / not / open / on / public holidays', ["The museum doesn't open on public holidays.", 'The museum does not open on public holidays.'], 'Phủ định số ít với doesn\'t open.'],
        ['my sister / seldom / drink / soda / at night', ['My sister seldom drinks soda at night.'], 'Trạng từ hiếm khi "seldom" + động từ thêm -s "drinks".'],
        ['water / boil / at / 100 degrees Celsius', ['Water boils at 100 degrees Celsius.', 'Water boils at 100°C.'], 'Chân lý khoa học: Water boils at 100 degrees Celsius.']
      ],
      translations: [
        ['Chuyến tàu đầu tiên rời ga lúc 6 giờ sáng.', ['The first train leaves the station at 6 a.m.', 'The first train departs from the station at 6 a.m.', 'The first train leaves at 6 a.m.'], 'Lịch trình cố định dùng Hiện tại đơn: The first train leaves/departs...'],
        ['Anh ấy hiếm khi thức khuya vào các ngày trong tuần.', ['He seldom stays up late on weekdays.', 'He rarely stays up late on weekdays.'], 'seldom / rarely + stays up late + on weekdays.'],
        ['Thư viện này có mở cửa vào Chủ nhật không?', ['Does this library open on Sundays?', 'Is this library open on Sundays?', 'Does this library open on Sunday?', 'Is this library open on Sunday?'], 'Does this library open / Is this library open on Sundays?'],
        ['Mỗi học sinh trong lớp đều có một cuốn sổ từ vựng.', ['Every student in the class has a vocabulary notebook.', 'Each student in the class has a vocabulary notebook.'], 'Every/Each student + has (động từ số ít).']
      ]
    },

    en_a1_present_cont: {
      title: 'Thì Hiện Tại Tiếp Diễn (Present Continuous)',
      auxChoices: ['am', 'is', 'are', "isn't", "aren't"],
      verbs: [
        ['Listen! Someone (knock) __________ at the front door.', [['is knocking']], 'Listen! Someone is knocking at the front door.', 'Đại từ bất định "Someone" chia số ít + hành động đang diễn ra lúc nói → is knocking.'],
        ['We (not/use) __________ the meeting room right now.', [["aren't using", 'are not using']], "We aren't using the meeting room right now.", 'Phủ định Hiện tại tiếp diễn với We → aren\'t using.'],
        ['What ______ your brother (work) __________ on this week?', [['is'], ['working']], 'What is your brother working on this week?', 'Câu hỏi Wh- tiếp diễn: What + is + S + V-ing?'],
        ['Look! The children (run) __________ happily in the schoolyard.', [['are running']], 'Look! The children are running happily in the schoolyard.', 'Danh từ số nhiều "The children" + gấp đôi phụ âm cuối "run" → are running.'],
        ['I (know) __________ the answer to this grammar question now.', [['know']], 'I know the answer to this grammar question now.', 'Bẫy động từ trạng thái (Stative verb): "know" KHÔNG chia V-ing → giữ nguyên "know"!'],
        ['More and more commuters (switch) __________ to electric buses nowadays.', [['are switching']], 'More and more commuters are switching to electric buses nowadays.', 'Xu hướng đang thay đổi quanh hiện tại → are switching.']
      ],
      mcqs: [
        ['Be quiet! The baby ______ in the next room.', ['sleeps', 'is sleeping', 'sleep', 'sleeping'], 1, '"Be quiet!" báo hiệu hành động đang diễn ra ngay lúc nói → is sleeping.'],
        ['I ______ this soup tastes a bit too salty.', ['am thinking', 'think', 'thinking', 'thinks'], 1, '"think" mang nghĩa "cho rằng / cảm thấy" là stative verb → dùng think.'],
        ['______ they flying to Da Nang tomorrow morning?', ['Do', 'Are', 'Is', 'Have'], 1, 'Kế hoạch đã chốt lịch trình gần (flying) → Are they flying...?'],
        ['Look at the sky! Dark clouds ______ very fast.', ['gather', 'are gathering', 'gathers', 'gathered'], 1, 'Quan sát trực tiếp "Look!" → are gathering.']
      ],
      reorders: [
        [['right now', 'preparing', 'dinner', 'is', 'my mother'], ['My mother is preparing dinner right now.'], 'S + is + V-ing + O + right now.'],
        [['are', 'what', 'talking', 'about', 'they'], ['What are they talking about?'], 'What + are + they + talking about?'],
        [['studying', 'for', 'we', 'are', 'our final exam', 'this week'], ['We are studying for our final exam this week.'], 'Hành động tạm thời diễn ra trong tuần này.']
      ],
      rewrites: [
        ['She cleans the kitchen every afternoon. → (Change "every afternoon" to "right now")', ['She is cleaning the kitchen right now.'], 'Đổi từ thói quen sang hành động đang diễn ra ngay lúc nói: is cleaning.'],
        ['They are building a new bridge here. → (Question)', ['Are they building a new bridge here?'], 'Đảo "Are" lên trước chủ ngữ "they".'],
        ['He is wearing a blue raincoat today. → (Negative)', ["He isn't wearing a blue raincoat today.", 'He is not wearing a blue raincoat today.'], 'Thêm not sau to be: isn\'t wearing.']
      ],
      auxFills: [
        ['______ your sister practicing speaking in her room at the moment?', [['Is']], 'Chủ ngữ số ít "your sister" + V-ing → Is.'],
        ['They ______ watching TV now; they are reading books.', [["aren't", 'are not']], 'Phủ định số nhiều với V-ing → aren\'t.'],
        ['I ______ meeting my academic advisor at 2 p.m. today.', [['am', "'m"]], 'Chủ ngữ "I" đi với "am".']
      ],
      errors: [
        ['She is wanting a glass of warm water right now.', 'is wanting', 'wants', ['She wants a glass of warm water right now.'], '"want" là động từ chỉ mong muốn (stative verb), không chia tiếp diễn → wants.'],
        ['Are your parents travel to Hue this weekend?', 'travel', 'traveling', ['Are your parents traveling to Hue this weekend?', 'Are your parents travelling to Hue this weekend?'], 'Sau "Are + S" ở thì tiếp diễn phải dùng V-ing: traveling / travelling.'],
        ['Look! The cat lie on your keyboard.', 'lie', 'is lying', ['Look! The cat is lying on your keyboard.'], 'Động từ "lie" đổi "-ie" thành "-y" + ing → is lying.']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'Hi Lan! What (1) ______ you doing right now?', ans: ['are'], audio: 'Hi Lan! What are you doing right now?', explain: 'What + are + you + doing?' },
        { speaker: 'B', prompt: 'I (2) ______ reviewing English collocations for tomorrow’s test.', ans: ['am', "'m"], audio: 'I am reviewing English collocations for tomorrow’s test.', explain: 'I + am + V-ing.' },
        { speaker: 'A', prompt: '(3) ______ your brother studying with you?', ans: ['Is'], audio: 'Is your brother studying with you?', explain: 'Chủ ngữ số ít your brother → Is.' },
        { speaker: 'B', prompt: 'No, he (4) ______. He is playing badminton downstairs.', ans: ["isn't", 'is not'], audio: "No, he isn't. He is playing badminton downstairs.", explain: 'Trả lời ngắn phủ định → isn\'t.' },
        { speaker: 'A', prompt: 'Great! We (5) ______ forming a study group at 4 p.m. Join us!', ans: ['are', "'re"], audio: 'Great! We are forming a study group at 4 p.m. Join us!', explain: 'We + are + V-ing.' }
      ],
      cues: [
        ['look / the bus / come / around the corner', ['Look! The bus is coming around the corner.'], 'Look! + The bus is coming...'],
        ['we / not / have / a meeting / at the moment', ["We aren't having a meeting at the moment.", 'We are not having a meeting at the moment.'], 'Have mang nghĩa tổ chức/tham dự hoạt động chia V-ing bình thường.'],
        ['why / you / wear / a heavy coat / today', ['Why are you wearing a heavy coat today?'], 'Why + are + you + wearing...?']
      ],
      translations: [
        ['Hãy nhìn kìa! Tuyết đang rơi bên ngoài cửa sổ.', ['Look! It is snowing outside the window.', 'Look! Snow is falling outside the window.'], 'Look! It is snowing / Snow is falling outside the window.'],
        ['Chiều nay lúc 3 giờ chúng tôi có buổi họp với nhóm thiết kế.', ['We are meeting the design team at 3 p.m. this afternoon.', 'We are having a meeting with the design team at 3 p.m. this afternoon.'], 'Kế hoạch đã hẹn trước dùng Hiện tại tiếp diễn.'],
        ['Hiện tại tôi đang đọc một cuốn sách song ngữ rất hay.', ['I am reading a very interesting bilingual book right now.', 'Right now, I am reading a great bilingual book.', 'Currently, I am reading a very good bilingual book.'], 'I am reading + a very interesting bilingual book + right now.']
      ]
    },

    en_a1_there_modals: {
      title: 'There is / There are & Động từ khuyết thiếu (Can / Should / Must)',
      auxChoices: ['is', 'are', 'can', 'should', "shouldn't"],
      verbs: [
        ['There (be) __________ a cozy bookstore and two cafes on this street.', [['is']], 'There is a cozy bookstore and two cafes on this street.', 'There is/are hòa hợp với danh từ đứng ngay sát sau nó ("a cozy bookstore" — số ít) → is.'],
        ['You should (read) __________ the example sentences aloud every day.', [['read']], 'You should read the example sentences aloud every day.', 'Sau động từ khuyết thiếu "should" là V nguyên mẫu không "to".'],
        ['______ there (be) __________ any seats left in the front row?', [['Are'], ['']], 'Are there any seats left in the front row?', 'Danh từ số nhiều "any seats" → Are there...'],
        ['Drivers must not (park) __________ in front of the emergency gate.', [['park']], 'Drivers must not park in front of the emergency gate.', 'Sau must not + V nguyên mẫu "park".']
      ],
      mcqs: [
        ['______ many trees along both sides of the lake.', ['Have', 'There is', 'There are', 'It has'], 2, 'Diễn tả sự tồn tại của danh từ đếm được số nhiều "many trees" → There are.'],
        ['You look exhausted. You ______ take a short break.', ['should', 'can to', 'musts', 'are'], 0, 'Lời khuyên nhẹ nhàng dùng should + V nguyên mẫu.'],
        ['______ she swim across the 50-meter pool?', ['Does can', 'Can', 'Is', 'Shoulds'], 1, 'Câu hỏi khả năng với động từ khuyết thiếu đảo Can lên đầu câu.'],
        ['There isn\'t ______ milk left in the fridge.', ['many', 'a', 'any', 'few'], 2, '"milk" không đếm được trong câu phủ định đi với "any".']
      ],
      reorders: [
        [['there', 'is', 'near here', 'a pharmacy'], ['Is there a pharmacy near here?'], 'Câu hỏi nơi chốn: Is there + N số ít + near here?'],
        [['should', 'before', 'check', 'you', 'your spelling', 'submitting'], ['You should check your spelling before submitting.'], 'S + should + V nguyên mẫu.']
      ],
      rewrites: [
        ['My neighborhood has three public parks. → (Begin with "There are")', ['There are three public parks in my neighborhood.'], 'Chuyển từ S + have/has sang There are + N số nhiều + nơi chốn.'],
        ['It is a good idea for you to sleep before 11 p.m. → (Use "should")', ['You should sleep before 11 p.m.', 'You should go to bed before 11 p.m.'], 'It is a good idea to V = You should + V.']
      ],
      auxFills: [
        ['There ______ plenty of useful information on this website.', [['is']], '"information" là danh từ KHÔNG đếm được → luôn dùng There is!'],
        ['We ______ speak loudly inside the reading room.', [["shouldn't", 'mustn\'t', 'cannot', "can't"]], 'Quy tắc giữ trật tự trong phòng đọc → shouldn\'t / mustn\'t.']
      ],
      errors: [
        ['Have many foreign tourists in Ha Long Bay today.', 'Have', 'There are', ['There are many foreign tourists in Ha Long Bay today.'], 'Không dịch từng chữ "Có nhiều..." là "Have many..." → phải dùng "There are many...".'],
        ['He can speaks both English and Japanese fluently.', 'speaks', 'speak', ['He can speak both English and Japanese fluently.'], 'Sau "can" động từ luôn nguyên mẫu không chia -s: speaks → speak.']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'Excuse me, (1) ______ there an ATM inside this building?', ans: ['is'], audio: 'Excuse me, is there an ATM inside this building?', explain: 'an ATM (số ít) → is.' },
        { speaker: 'B', prompt: 'Yes, there (2) ______ one right next to the elevator.', ans: ['is'], audio: 'Yes, there is one right next to the elevator.', explain: 'There is one...' },
        { speaker: 'A', prompt: '(3) ______ I pay by credit card at the cafeteria?', ans: ['Can', 'May'], audio: 'Can I pay by credit card at the cafeteria?', explain: 'Xin phép / hỏi khả năng → Can.' },
        { speaker: 'B', prompt: 'Of course! You (4) ______ also try their hot cinnamon tea.', ans: ['should', 'can'], audio: 'Of course! You should also try their hot cinnamon tea.', explain: 'Gợi ý thân thiện → should.' },
        { speaker: 'A', prompt: 'Are (5) ______ any quiet tables by the window?', ans: ['there'], audio: 'Are there any quiet tables by the window?', explain: 'Are there any...?' }
      ],
      cues: [
        ['there / be / twenty-five / students / in / our class', ['There are twenty-five students in our class.', 'There are 25 students in our class.'], 'Danh từ số nhiều students → There are.'],
        ['you / should / not / skip / breakfast / before school', ["You shouldn't skip breakfast before school.", 'You should not skip breakfast before school.'], 'Lời khuyên phủ định: shouldn\'t + V nguyên mẫu.']
      ],
      translations: [
        ['Có một quán cà phê nhỏ rất yên tĩnh gần căn hộ của tôi.', ['There is a very quiet small cafe near my apartment.', 'There is a quiet little cafe near my apartment.', 'There is a small quiet cafe near my flat.'], 'There is + a quiet small cafe + near my apartment.'],
        ['Bạn nên đọc to câu ví dụ ba lần để nhớ lâu hơn.', ['You should read the example sentence aloud three times to remember longer.', 'You should read the example aloud three times to remember it better.'], 'You should + read ... aloud three times.']
      ]
    },

    en_a2_past_simple: {
      title: 'Thì Quá Khứ Đơn (Past Simple)',
      auxChoices: ['Did', "didn't", 'was', 'were', "wasn't"],
      verbs: [
        ['Last summer, my family (visit) __________ Hoi An Ancient Town.', [['visited']], 'Last summer, my family visited Hoi An Ancient Town.', 'Dấu hiệu "Last summer" → Quá khứ đơn có quy tắc thêm -ed: visited.'],
        ['I (not/realize) __________ how late it was until midnight.', [["didn't realize", 'did not realize', "didn't realise"]], "I didn't realize how late it was until midnight.", 'Phủ định Quá khứ đơn mượn didn\'t + V nguyên mẫu.'],
        ['Where ______ you (buy) __________ that vintage leather notebook?', [['did'], ['buy']], 'Where did you buy that vintage leather notebook?', 'Câu hỏi quá khứ đơn: Where + did + you + buy (nguyên mẫu)?'],
        ['She (write) __________ three pages in her English journal yesterday.', [['wrote']], 'She wrote three pages in her English journal yesterday.', 'Động từ bất quy tắc: write → wrote.']
      ],
      mcqs: [
        ['Mozart ______ more than 600 pieces of music during his lifetime.', ['composes', 'composed', 'has composed', 'was compose'], 1, 'Sự việc đã khép lại hoàn toàn trong quá khứ → composed.'],
        ['Why ______ you absent from the workshop yesterday afternoon?', ['did', 'was', 'were', 'had'], 2, '"absent" là tính từ (be absent from), chủ ngữ "you" ở quá khứ dùng "were".'],
        ['We didn\'t ______ the bus because we left five minutes early.', ['missed', 'miss', 'missing', 'misses'], 1, 'Sau didn\'t bắt buộc dùng động từ nguyên mẫu "miss".'],
        ['Two days ago, Nam ______ his lost keys under the sofa.', ['find', 'founded', 'found', 'finds'], 2, 'Quá khứ của "find" (tìm thấy) là "found" (khác với founded = thành lập).']
      ],
      reorders: [
        [['two weeks ago', 'started', 'she', 'new job', 'her'], ['She started her new job two weeks ago.', 'Two weeks ago, she started her new job.'], 'S + V2/ed + O + khoảng thời gian + ago.'],
        [['did', 'what time', 'arrive', 'last night', 'they'], ['What time did they arrive last night?'], 'What time + did + S + V nguyên mẫu?']
      ],
      rewrites: [
        ['He goes to work by metro every day. → (Change "every day" to "yesterday morning")', ['He went to work by metro yesterday morning.'], 'Đổi goes → went khi chuyển sang quá khứ "yesterday morning".'],
        ['They bought this house in 2021. → (Negative)', ["They didn't buy this house in 2021.", 'They did not buy this house in 2021.'], 'Mượn didn\'t và trả bought về nguyên mẫu buy!']
      ],
      auxFills: [
        ['______ the weather pleasant during your trip to Da Lat?', [['Was']], '"the weather" (số ít) + tính từ "pleasant" → dùng Was (không dùng Did!).'],
        ['______ Minh send you the PDF worksheet last night?', [['Did']], 'Có động từ thường nguyên mẫu "send" → dùng Did.']
      ],
      errors: [
        ['I didn\'t went to the cinema last Saturday.', 'went', 'go', ["I didn't go to the cinema last Saturday."], 'Sau trợ động từ "didn\'t", động từ chính phải ở dạng nguyên mẫu: went → go.'],
        ['Did you was tired after the long flight?', 'Did you was', 'Were you', ['Were you tired after the long flight?'], 'Với tính từ "tired", đảo trực tiếp to be "Were" lên trước "you", không mượn Did.']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'Where (1) ______ you spend your holiday last month?', ans: ['did'], audio: 'Where did you spend your holiday last month?', explain: 'Where + did + you + spend?' },
        { speaker: 'B', prompt: 'We (2) ______ to Phu Quoc Island for four days.', ans: ['went', 'flew', 'traveled'], audio: 'We went to Phu Quoc Island for four days.', explain: 'Quá khứ của go là went.' },
        { speaker: 'A', prompt: '(3) ______ the seafood fresh and affordable?', ans: ['Was'], audio: 'Was the seafood fresh and affordable?', explain: 'the seafood + tính từ fresh → Was.' },
        { speaker: 'B', prompt: 'Yes, it (4) ______! Everything tasted amazing.', ans: ['was'], audio: 'Yes, it was! Everything tasted amazing.', explain: 'Yes, it was.' },
        { speaker: 'A', prompt: '(5) ______ you take many photos at sunset?', ans: ['Did'], audio: 'Did you take many photos at sunset?', explain: 'Did + you + take?' }
      ],
      cues: [
        ['we / not / watch / the match / last night / because / it / rain / heavily', ["We didn't watch the match last night because it rained heavily."], 'Cả hai vế quá khứ đơn: didn\'t watch ... rained.'],
        ['when / your brother / graduate / from university', ['When did your brother graduate from university?'], 'When + did + S + V nguyên mẫu?']
      ],
      translations: [
        ['Tối hôm qua tôi đã đi ngủ sớm hơn thường lệ.', ['Last night I went to bed earlier than usual.', 'I went to bed earlier than usual last night.', 'I slept earlier than usual last night.'], 'went to bed + earlier than usual + last night.'],
        ['Bạn đã mua cuốn từ điển đó ở đâu vậy?', ['Where did you buy that dictionary?'], 'Where + did you buy + that dictionary?']
      ]
    },

    en_a2_used_to: {
      title: 'Used to + V • Be used to + V-ing • Get used to + V-ing',
      auxChoices: ['used', 'use', 'am', 'is', 'got'],
      verbs: [
        ['I used to (stay) __________ up until 2 a.m. when I was a freshman.', [['stay']], 'I used to stay up until 2 a.m. when I was a freshman.', 'Thói quen trong quá khứ nay đã bỏ: used to + V nguyên mẫu.'],
        ['She is used to (speak) __________ in front of large audiences now.', [['speaking']], 'She is used to speaking in front of large audiences now.', 'Be used to + V-ing (đã quen với việc gì ở hiện tại).'],
        ['Did you (use) __________ to live near the Opera House?', [['use']], 'Did you use to live near the Opera House?', 'Khi đã mượn trợ động từ Did, "used to" trả về "use to"!'],
        ['It took him a month to get used to (drive) __________ on the left in London.', [['driving']], 'It took him a month to get used to driving on the left in London.', 'Get used to + V-ing (trở nên quen dần với việc gì).']
      ],
      mcqs: [
        ['My grandfather ______ drink strong green tea every morning, but now he drinks warm water.', ['is used to', 'used to', 'gets used to', 'uses to'], 1, 'Thói quen quá khứ đã chấm dứt → used to + V.'],
        ['At first the accent felt fast, but I quickly got used to ______ to native podcasts.', ['listen', 'listening', 'listened', 'listens'], 1, 'get used to + V-ing → listening.'],
        ['There ______ be an old cinema on this corner ten years ago.', ['used to', 'was used to', 'use to', 'is used to'], 0, 'There used to be = từng có.'],
        ['He didn\'t ______ like spicy noodles, but now he loves Bun Bo Hue.', ['used to', 'use to', 'using to', 'be used to'], 1, 'didn\'t + use to + V.']
      ],
      reorders: [
        [['used to', 'walk', 'to school', 'we', 'together'], ['We used to walk to school together.'], 'We + used to + V nguyên mẫu.'],
        [['is', 'waking up', 'at 5:30 a.m.', 'used to', 'she'], ['She is used to waking up at 5:30 a.m.'], 'She + is used to + V-ing.']
      ],
      rewrites: [
        ['He smoked a lot in the past, but he quit two years ago. → (Use "used to")', ['He used to smoke a lot.', 'He used to smoke a lot, but he quit two years ago.'], 'Thói quen quá khứ đã bỏ → He used to smoke a lot.'],
        ['Living alone in a new city is no longer strange to her. → (Use "used to")', ['She is used to living alone in a new city.'], 'Không còn xa lạ = đã quen với: be used to + V-ing.']
      ],
      auxFills: [
        ['Did your sister ______ to wear glasses at primary school?', [['use']], 'Sau Did dùng nguyên mẫu "use".'],
        ['Nurses ______ used to working night shifts at the hospital.', [['are']], 'Chủ ngữ số nhiều Nurses + used to V-ing → are.']
      ],
      errors: [
        ['I am used to drink black coffee without sugar.', 'drink', 'drinking', ['I am used to drinking black coffee without sugar.'], 'Sau "am used to", chữ "to" là giới từ → phải dùng V-ing: drinking.'],
        ['She didn\'t used to enjoy public speaking.', 'used', 'use', ["She didn't use to enjoy public speaking."], 'Sau "didn\'t" bỏ -d: used → use.']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'Did you (1) ______ to feel nervous when speaking English?', ans: ['use'], audio: 'Did you use to feel nervous when speaking English?', explain: 'Did + S + use to + V?' },
        { speaker: 'B', prompt: 'Yes! I (2) ______ to translate every word in my head first.', ans: ['used'], audio: 'Yes! I used to translate every word in my head first.', explain: 'Khẳng định quá khứ → used to.' },
        { speaker: 'A', prompt: 'How did you get (3) ______ to thinking directly in English?', ans: ['used'], audio: 'How did you get used to thinking directly in English?', explain: 'get used to + V-ing.' },
        { speaker: 'B', prompt: 'By shadowing audio daily. Now I (4) ______ used to natural speed.', ans: ['am', "'m"], audio: 'By shadowing audio daily. Now I am used to natural speed.', explain: 'I am used to + Noun.' },
        { speaker: 'A', prompt: 'Awesome! I am slowly getting used to (5) ______ aloud too.', ans: ['reading', 'speaking'], audio: 'Awesome! I am slowly getting used to reading aloud too.', explain: 'getting used to + V-ing.' }
      ],
      cues: [
        ['there / used to / be / a paddy field / behind / our school', ['There used to be a paddy field behind our school.'], 'There used to be + N.'],
        ['he / quickly / get used to / use / the new software / last week', ['He quickly got used to using the new software last week.'], 'Quá khứ got used to + V-ing (using).']
      ],
      translations: [
        ['Tôi từng rất ngại nói tiếng Anh với người nước ngoài.', ['I used to be very shy about speaking English with foreigners.', 'I used to be afraid of speaking English to foreigners.'], 'used to be shy/afraid...'],
        ['Cô ấy đã quen với việc dậy sớm tập thể dục mỗi sáng.', ['She is used to waking up early to exercise every morning.', 'She is used to getting up early to work out every morning.'], 'is used to + waking/getting up early.']
      ]
    },

    en_a2_future_comparison: {
      title: 'Tương lai (Will vs. Be going to) & Cấu trúc So sánh',
      auxChoices: ['will', 'am', 'is', 'are', "won't"],
      verbs: [
        ['Look at that dark cloud! It (rain) __________ any minute now.', [['is going to rain']], 'Look at that dark cloud! It is going to rain any minute now.', 'Dự đoán có căn cứ rõ rệt trước mắt → be going to + V.'],
        ['This bilingual edition is much (easy) __________ to follow than the old textbook.', [['easier']], 'This bilingual edition is much easier to follow than the old textbook.', 'Tính từ 2 âm tiết tận cùng bằng "-y" coi như tính từ ngắn: easy → easier.'],
        ['Your bag looks heavy—wait, I (carry) __________ it upstairs for you!', [['will carry', "'ll carry"]], 'Your bag looks heavy—wait, I will carry it upstairs for you!', 'Quyết định ngẫu hứng / đề nghị giúp đỡ ngay lúc nói → will + V.'],
        ['Mount Fansipan is the (high) __________ peak in Indochina.', [['highest']], 'Mount Fansipan is the highest peak in Indochina.', 'So sánh nhất với tính từ ngắn "high" → the highest.']
      ],
      mcqs: [
        ['Practicing 15 minutes daily is ______ than cramming for three hours once a month.', ['effective', 'more effective', 'most effective', 'effectiver'], 1, 'Tính từ dài 3 âm tiết "effective" + "than" → more effective.'],
        ['We have already booked the tickets. We ______ visit Kyoto next month.', ['will', 'are going to', 'shall', 'going to'], 1, 'Kế hoạch đã chuẩn bị từ trước (đã đặt vé) → are going to.'],
        ['The traffic today is even ______ than yesterday.', ['bad', 'badder', 'worse', 'worst'], 2, 'So sánh hơn bất quy tắc của "bad" là "worse".'],
        ['The more you read aloud, ______ your pronunciation becomes.', ['clearer', 'the clearer', 'the more clear', 'most clear'], 1, 'So sánh kép: The + comparative, the + comparative → the clearer.']
      ],
      reorders: [
        [['going to', 'enroll in', 'she', 'is', 'an IELTS course', 'next week'], ['She is going to enroll in an IELTS course next week.'], 'S + is going to + V nguyên mẫu.'],
        [['far', 'more convenient', 'is', 'taking the metro', 'than', 'driving'], ['Taking the metro is far more convenient than driving.'], 'Nhấn mạnh so sánh hơn bằng "far + more + adj + than".']
      ],
      rewrites: [
        ['No other river in the world is longer than the Nile. → (Use superlative "longest")', ['The Nile is the longest river in the world.'], 'Chuyển từ phủ định so sánh hơn sang so sánh nhất: the longest river.'],
        ['My laptop isn\'t as fast as yours. → (Begin with "Your laptop")', ['Your laptop is faster than mine.', 'Your laptop is faster than my laptop.'], 'A không nhanh bằng B = B nhanh hơn A (faster than).']
      ],
      auxFills: [
        ['I promise I ______ forget to send you the study notes tonight.', [["won't"]], 'Lời hứa phủ định dùng won\'t (will not).'],
        ['______ they going to renovate the old train station this autumn?', [['Are']], 'Be going to với chủ ngữ số nhiều they → Are.']
      ],
      errors: [
        ['Health is more important that money.', 'that', 'than', ['Health is more important than money.'], 'Cấu trúc so sánh hơn dùng "than", không dùng "that".'],
        ['This is the most easiest exercise in the whole test.', 'most easiest', 'easiest', ['This is the easiest exercise in the whole test.'], 'Lỗi lặp so sánh (double superlative): bỏ "most", chỉ dùng "the easiest".']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'What (1) ______ your plans for this Saturday?', ans: ['are'], audio: 'What are your plans for this Saturday?', explain: 'your plans (số nhiều) → are.' },
        { speaker: 'B', prompt: 'I am (2) ______ to visit the Book Street with my cousin.', ans: ['going'], audio: 'I am going to visit the Book Street with my cousin.', explain: 'am going to + V.' },
        { speaker: 'A', prompt: 'Is the new Book Street (3) ______ spacious than the old market?', ans: ['more'], audio: 'Is the new Book Street more spacious than the old market?', explain: 'spacious là tính từ dài → more spacious than.' },
        { speaker: 'B', prompt: 'Much bigger! Oh, I forgot my umbrella—maybe it (4) ______ be sunny.', ans: ['will'], audio: 'Much bigger! Oh, I forgot my umbrella—maybe it will be sunny.', explain: 'Dự đoán với maybe dùng will.' },
        { speaker: 'A', prompt: 'Don’t worry, I (5) ______ bring an extra umbrella for you!', ans: ['will', "'ll"], audio: 'Don’t worry, I will bring an extra umbrella for you!', explain: 'Đề nghị giúp đỡ ngay lúc nói → will.' }
      ],
      cues: [
        ['working / in a quiet room / be / productive / than / working / in a noisy cafe', ['Working in a quiet room is more productive than working in a noisy cafe.'], 'more productive than.'],
        ['we / be going to / launch / our study club / next Monday', ['We are going to launch our study club next Monday.'], 'We are going to launch...']
      ],
      translations: [
        ['Bây giờ tôi dậy sớm hơn và làm việc hiệu quả hơn trước.', ['Now I wake up earlier and work more effectively than before.', 'Now I get up earlier and work more productively than before.'], 'wake up earlier + work more effectively than before.'],
        ['Tôi dự định bắt đầu thử thách đọc sách 30 ngày vào tuần tới.', ['I am going to start a 30-day reading challenge next week.'], 'dự định có kế hoạch → am going to start.']
      ]
    },

    en_b1_present_perfect: {
      title: 'Thì Hiện Tại Hoàn Thành (Present Perfect) vs. Quá Khứ Đơn',
      auxChoices: ['have', 'has', "haven't", "hasn't", 'did'],
      verbs: [
        ['My pronunciation (improve) __________ noticeably since I started shadowing.', [['has improved']], 'My pronunciation has improved noticeably since I started shadowing.', 'Mệnh đề trước "since + V2" luôn chia Hiện tại hoàn thành → has improved.'],
        ['We (not/see) __________ each other for nearly three years.', [["haven't seen", 'have not seen']], "We haven't seen each other for nearly three years.", 'for + khoảng thời gian → haven\'t seen.'],
        ['How many English books ______ you (read) __________ so far this year?', [['have'], ['read']], 'How many English books have you read so far this year?', '"so far this year" → have ... read (V3 đọc là /red/).'],
        ['She (move) __________ to Hai Phong in 2022 and has lived here ever since.', [['moved']], 'She moved to Hai Phong in 2022 and has lived here ever since.', 'Mốc quá khứ xác định "in 2022" bắt buộc chia Quá khứ đơn "moved"!']
      ],
      mcqs: [
        ['Have you ______ tried speaking English with a tourist in Hoi An?', ['never', 'ever', 'yet', 'since'], 1, 'Trong câu hỏi trải nghiệm sống dùng "ever" (đã từng).'],
        ['Mr. Nam isn\'t in the office right now; he ______ to the bank.', ['has been', 'has gone', 'went', 'goes'], 1, 'Đi chưa về (hiện không có mặt ở đây) → has gone to (khác với has been to = đi rồi đã về).'],
        ['I have learned 400 phrasal verbs ______ the beginning of this semester.', ['for', 'since', 'in', 'ago'], 1, 'the beginning of this semester là mốc thời gian → since.'],
        ['This is the first time I ______ such a realistic neural voice.', ['hear', 'heard', 'have heard', 'am hearing'], 2, 'Cấu trúc "This is the first time + S + have/has + V3/ed" → have heard.']
      ],
      reorders: [
        [['yet', 'submitted', 'haven\'t', 'their essays', 'the students'], ["The students haven't submitted their essays yet."], '"yet" đứng cuối câu phủ định và nghi vấn ở Hiện tại hoàn thành.'],
        [['known', 'have', 'each other', 'for ten years', 'we'], ['We have known each other for ten years.'], 'Stative verb "know" chia Hiện tại hoàn thành (không chia have been knowing).']
      ],
      rewrites: [
        ['I last met my high school teacher two years ago. → (Begin with "I haven\'t")', ["I haven't met my high school teacher for two years."], 'S + last + V2 + time + ago = S + haven\'t/hasn\'t + V3 + for + time!'],
        ['She started learning Japanese in 2023. → (Use "has learned" + "since")', ['She has learned Japanese since 2023.', 'She has learnt Japanese since 2023.'], 'S + started V-ing + in mốc = S + has/have + V3 + since + mốc.']
      ],
      auxFills: [
        ['______ your team finished reviewing the contract yet?', [['Has']], 'your team (đơn vị số ít) + V3 finished → Has.'],
        ['When ______ they sign the final agreement yesterday?', [['did']], 'Câu hỏi "When" + "yesterday" LUÔN chia Quá khứ đơn → did!']
      ],
      errors: [
        ['We have graduated from university in June 2024.', 'have graduated', 'graduated', ['We graduated from university in June 2024.'], 'Có mốc quá khứ cụ thể "in June 2024" → bỏ have, dùng Quá khứ đơn graduated.'],
        ['How long do you live in this coastal city?', 'do you live', 'have you lived', ['How long have you lived in this coastal city?'], 'Hỏi khoảng thời gian kéo dài tới hiện tại "How long" dùng Hiện tại hoàn thành: have you lived.']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'How long (1) ______ you worked at this studio?', ans: ['have'], audio: 'How long have you worked at this studio?', explain: 'How long + have + you + V3?' },
        { speaker: 'B', prompt: 'I have worked here (2) ______ 2023.', ans: ['since'], audio: 'I have worked here since 2023.', explain: '2023 là mốc năm → since.' },
        { speaker: 'A', prompt: '(3) ______ you ever led an international project?', ans: ['Have'], audio: 'Have you ever led an international project?', explain: 'Have you ever + V3?' },
        { speaker: 'B', prompt: 'Yes! Actually, I (4) ______ our Tokyo project last autumn.', ans: ['led', 'managed'], audio: 'Yes! Actually, I led our Tokyo project last autumn.', explain: '"last autumn" → Quá khứ đơn led.' },
        { speaker: 'A', prompt: 'Impressive! We still (5) ______ finalized next quarter’s plan yet.', ans: ["haven't"], audio: "Impressive! We still haven't finalized next quarter’s plan yet.", explain: 'haven\'t + V3 ... yet.' }
      ],
      cues: [
        ['it / be / three months / since / we / last / go / camping', ['It is three months since we last went camping.', 'It has been three months since we last went camping.'], 'It is / has been + time + since + S + last + V2.'],
        ['she / just / receive / a scholarship / from / Melbourne University', ['She has just received a scholarship from Melbourne University.'], 'has + just + V3.']
      ],
      translations: [
        ['Tôi chưa từng đọc cuốn tiểu thuyết song ngữ nào cuốn hút như thế này.', ['I have never read such a captivating bilingual novel before.', 'I have never read such an engaging bilingual novel like this.'], 'have never + V3 (read).'],
        ['Khả năng nghe của cô ấy đã tiến bộ rõ rệt trong sáu tháng qua.', ['Her listening skill has improved significantly over the past six months.', 'Her listening ability has improved noticeably in the last six months.'], 'over the past / in the last six months → Hiện tại hoàn thành.']
      ]
    },

    en_b1_conditionals: {
      title: 'Câu Điều Kiện Loại 1, Loại 2 & Loại 3 (Conditionals)',
      auxChoices: ['will', 'would', 'were', 'unless', 'had'],
      verbs: [
        ['If you (leave) __________ your phone outside the bedroom tonight, you will sleep deeper.', [['leave']], 'If you leave your phone outside the bedroom tonight, you will sleep deeper.', 'Câu điều kiện loại 1: mệnh đề If chia Hiện tại đơn "leave" (tuyệt đối không dùng will leave!).'],
        ['If I (be) __________ you, I would practice shadowing 15 minutes every morning.', [['were']], 'If I were you, I would practice shadowing 15 minutes every morning.', 'Câu điều kiện loại 2 giả định không có thật ở hiện tại: dùng "were" cho mọi ngôi.'],
        ['What ______ you (do) __________ if you won a free round-trip ticket to Europe?', [['would'], ['do']], 'What would you do if you won a free round-trip ticket to Europe?', 'Mệnh đề If chia V2 (won) → mệnh đề chính dùng would + V nguyên mẫu.'],
        ['Unless it (stop) __________ raining soon, they will postpone the outdoor concert.', [['stops']], 'Unless it stops raining soon, they will postpone the outdoor concert.', 'Unless = If ... not + Hiện tại đơn khẳng định "stops".']
      ],
      mcqs: [
        ['If we had more trees in the city center, the air ______ much cooler.', ['will be', 'would be', 'is', 'would have been'], 1, 'Mệnh đề If có V2 "had" (không thật ở hiện tại) → loại 2: would be.'],
        ['You won\'t remember new idioms ______ you use them in your own sentences.', ['if', 'unless', 'providing', 'because'], 1, '"Trừ khi bạn dùng chúng..." → unless (= if you don\'t).'],
        ['If she ______ earlier yesterday, she wouldn\'t have missed the express train.', ['left', 'had left', 'leaves', 'has left'], 1, 'Giả định ngược quá khứ (wouldn\'t have missed) → loại 3: If + S + had + V3 (had left).'],
        ['Provided that everyone ______ on time, we can finish the rehearsal by 5 p.m.', ['arrive', 'arrives', 'will arrive', 'arrived'], 1, 'Provided that + everyone (ngôi số ít) ở ĐK loại 1 → arrives.']
      ],
      reorders: [
        [['would', 'if', 'travel', 'had', 'more time', 'she', 'she'], ['If she had more time, she would travel.', 'She would travel if she had more time.'], 'Điều kiện loại 2: If + S + V2, S + would + V.'],
        [['unless', 'hurry', 'miss', 'we', 'we', 'will', 'the ferry'], ['Unless we hurry, we will miss the ferry.', 'We will miss the ferry unless we hurry.'], 'Unless + S + V(htđ), S + will + V.']
      ],
      rewrites: [
        ['Study consistently every day or you will fall behind. → (Begin with "Unless")', ['Unless you study consistently every day, you will fall behind.'], 'Mệnh lệnh + or + S + will = Unless + S + V(htđ), S + will...'],
        ['I don\'t know her email address, so I can\'t send her the invitation. → (Begin with "If I knew")', ['If I knew her email address, I could send her the invitation.', 'If I knew her email address, I would send her the invitation.'], 'Thực tế hiện tại phủ định → Giả định loại 2 khẳng định (knew ... could/would send).']
      ],
      auxFills: [
        ['If I ______ in your shoes, I would accept that scholarship immediately.', [['were']], 'Cấu trúc khuyên nhủ kinh điển: If I were in your shoes...'],
        ['______ you need any technical support, please contact our team.', [['Should']], 'Đảo ngữ câu điều kiện loại 1 trang trọng: Should + S + V nguyên mẫu (= If you should need...).']
      ],
      errors: [
        ['If it will be sunny tomorrow, we will cycle around West Lake.', 'will be', 'is', ['If it is sunny tomorrow, we will cycle around West Lake.'], 'Không dùng "will" ngay trong mệnh đề chứa "If": will be → is.'],
        ['Unless you don\'t save your draft, your answers may be lost.', "don't save", 'save', ['Unless you save your draft, your answers may be lost.'], '"Unless" đã mang nghĩa phủ định (Nếu... không), không đi kèm "don\'t" nữa!']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'What (1) ______ you change if you could redesign your study room?', ans: ['would'], audio: 'What would you change if you could redesign your study room?', explain: 'could redesign (loại 2) → would.' },
        { speaker: 'B', prompt: 'If my room (2) ______ larger, I would place a wide wooden desk by the window.', ans: ['were', 'was'], audio: 'If my room were larger, I would place a wide wooden desk by the window.', explain: 'Loại 2 → were.' },
        { speaker: 'A', prompt: 'Nice! Will you join our Sunday book club if you (3) ______ free?', ans: ['are'], audio: 'Will you join our Sunday book club if you are free?', explain: 'Loại 1 có thật → if you are free.' },
        { speaker: 'B', prompt: 'Definitely! (4) ______ an urgent task comes up, I will be there at 9 a.m.', ans: ['Unless'], audio: 'Definitely! Unless an urgent task comes up, I will be there at 9 a.m.', explain: 'Trừ khi có việc gấp → Unless.' },
        { speaker: 'A', prompt: 'Awesome! If you arrive early, I (5) ______ treat you to egg coffee.', ans: ['will', "'ll"], audio: 'Awesome! If you arrive early, I will treat you to egg coffee.', explain: 'Mệnh đề chính ĐK loại 1 → will.' }
      ],
      cues: [
        ['if / people / use / public transport / more often / air pollution / decrease', ['If people use public transport more often, air pollution will decrease.', 'If people used public transport more often, air pollution would decrease.'], 'Chấp nhận cả ĐK loại 1 (use ... will decrease) và loại 2 (used ... would decrease).'],
        ['if / I / have / enough savings / now / I / buy / a grand piano', ['If I had enough savings now, I would buy a grand piano.'], '"now" giả định trái hiện tại → loại 2: had ... would buy.']
      ],
      translations: [
        ['Nếu tôi là bạn, tôi sẽ ôn lại các câu làm sai trước khi đi ngủ.', ['If I were you, I would review the wrong answers before going to bed.', 'If I were you, I would review my mistakes before going to sleep.'], 'If I were you, I would review...'],
        ['Trừ khi bạn luyện nghe hàng ngày, bạn sẽ khó theo kịp tốc độ bản xứ.', ['Unless you practice listening every day, you will find it hard to keep up with native speed.', 'Unless you practice listening daily, it will be hard to catch up with native speakers.'], 'Unless + S + practice...']
      ]
    },

    en_b1_relative_reported: {
      title: 'Bị Động, Mệnh Đề Quan Hệ & Câu Tường Thuật (Passive • Relative • Reported)',
      auxChoices: ['who', 'which', 'where', 'whose', 'was'],
      verbs: [
        ['Hundreds of bilingual articles (translate) __________ by our community every month.', [['are translated']], 'Hundreds of bilingual articles are translated by our community every month.', 'Câu bị động Hiện tại đơn (every month + by...): are + V3/ed (are translated).'],
        ['My mentor told me that consistency (matter) __________ more than raw talent.', [['mattered', 'matters']], 'My mentor told me that consistency mattered more than raw talent.', 'Câu tường thuật sau "told me" lùi thì sang Quá khứ đơn "mattered" (hoặc giữ "matters" cho chân lý).'],
        ['The coastal town ______ we (spend) __________ last summer was peaceful.', [['where'], ['spent']], 'The coastal town where we spent last summer was peaceful.', 'Trạng từ quan hệ chỉ nơi chốn "where" + động từ quá khứ "spent".'],
        ['The Temple of Literature (construct) __________ in 1070 under Emperor Ly Thanh Tong.', [['was constructed']], 'The Temple of Literature was constructed in 1070 under Emperor Ly Thanh Tong.', 'Bị động Quá khứ đơn với mốc năm 1070 → was constructed.']
      ],
      mcqs: [
        ['The author ______ latest book won the prize will speak at our university.', ['who', 'whom', 'whose', 'which'], 2, 'Đại từ quan hệ chỉ sở hữu đứng trước danh từ "latest book" → whose.'],
        ['She asked me ______ I had finished the grammar worksheet yet.', ['that', 'whether', 'what', 'did'], 1, 'Tường thuật câu hỏi Yes/No dùng if / whether + S + V lùi thì.'],
        [' Ha Long Bay, ______ is famous for its limestone karsts, attracts millions of visitors.', ['that', 'which', 'where', 'who'], 1, 'Mệnh đề quan hệ KHÔNG xác định (sau dấu phẩy `,`) bắt buộc dùng "which", tuyệt đối không dùng "that"!'],
        ['All exam papers must ______ in blue or black ink.', ['write', 'be written', 'wrote', 'writing'], 1, 'Bị động với động từ khuyết thiếu: must + be + V3/ed → be written.']
      ],
      reorders: [
        [['who', 'learners', 'read daily', 'expand', 'naturally', 'their vocabulary'], ['Learners who read daily expand their vocabulary naturally.'], 'Mệnh đề quan hệ "who read daily" bổ nghĩa cho "Learners".'],
        [['asked', 'where', 'he', 'me', 'lived', 'I'], ['He asked me where I lived.'], 'Câu hỏi tường thuật KHÔNG đảo trợ động từ: asked me + where + S + V(lùi thì).']
      ],
      rewrites: [
        ['Artisans in Bat Trang make these ceramic cups by hand. → (Passive Voice)', ['These ceramic cups are made by hand by artisans in Bat Trang.', 'These ceramic cups are made by hand in Bat Trang.'], 'Đưa tân ngữ "These ceramic cups" lên làm chủ ngữ + are made...'],
        ['"I am preparing for my speaking test now," Lan said. → (Reported Speech)', ['Lan said that she was preparing for her speaking test then.', 'Lan said she was preparing for her speaking test then.'], 'Đổi I → she, am preparing → was preparing, now → then.']
      ],
      auxFills: [
        ['The café ______ we first met serves wonderful pour-over coffee.', [['where']], 'Nơi chốn (at which = where) → where.'],
        ['He told ______ that the workshop had been rescheduled to Friday.', [['me', 'us']], 'Sau ngoại động từ "told" bắt buộc có tân ngữ chỉ người (me / us).']
      ],
      errors: [
        ['She said me that she would study abroad next year.', 'said me', 'told me', ['She told me that she would study abroad the following year.', 'She said to me that she would study abroad next year.'], 'Không dùng "said + tân ngữ người" trực tiếp → sửa thành "told me" hoặc "said to me".'],
        ['She asked me where did I work.', 'did I work', 'I worked', ['She asked me where I worked.'], 'Câu hỏi gián tiếp / tường thuật giữ trật tự khẳng định S + V lùi thì, không đảo "did"!']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'Do you know the speaker (1) ______ gave the keynote talk this morning?', ans: ['who', 'that'], audio: 'Do you know the speaker who gave the keynote talk this morning?', explain: 'Bổ nghĩa cho danh từ chỉ người "the speaker" → who / that.' },
        { speaker: 'B', prompt: 'Yes! That’s Dr. Minh, (2) ______ research on neural speech is widely cited.', ans: ['whose'], audio: 'Yes! That’s Dr. Minh, whose research on neural speech is widely cited.', explain: 'Sở hữu trước danh từ research → whose.' },
        { speaker: 'A', prompt: 'What did he say when he (3) ______ interviewed after the talk?', ans: ['was'], audio: 'What did he say when he was interviewed after the talk?', explain: 'Bị động quá khứ "was interviewed".' },
        { speaker: 'B', prompt: 'He told reporters that a free learning tool would (4) ______ released soon.', ans: ['be'], audio: 'He told reporters that a free learning tool would be released soon.', explain: 'Bị động would + be + V3.' },
        { speaker: 'A', prompt: 'That’s the exact platform (5) ______ we have been waiting for!', ans: ['which', 'that'], audio: 'That’s the exact platform that we have been waiting for!', explain: 'Đại từ quan hệ chỉ vật → that / which.' }
      ],
      cues: [
        ['the bridge / build / across / Cam River / five years ago', ['The bridge was built across Cam River five years ago.'], 'Bị động quá khứ đơn: was built.'],
        ['my teacher / advise / me / review / phrasal verbs / in context', ['My teacher advised me to review phrasal verbs in context.'], 'Tường thuật lời khuyên: advise + sb + to V.']
      ],
      translations: [
        ['Những người đọc sách song ngữ mỗi ngày sẽ mở rộng vốn từ một cách tự nhiên.', ['People who read bilingual books every day expand their vocabulary naturally.', 'People that read bilingual books daily expand their vocabulary naturally.'], 'People who read bilingual books...'],
        ['Bài kiểm tra ngữ pháp này được thiết kế để rèn cả 4 kỹ năng.', ['This grammar test is designed to train all four skills.', 'This grammar exam was designed to practice all 4 skills.'], 'is/was designed to + V.']
      ]
    },

    en_b2_inversion: {
      title: 'Đảo Ngữ Nhấn Mạnh & Giả Định Thức (Inversion & Subjunctive B2–C1)',
      auxChoices: ['did', 'had', 'should', 'does', 'have'],
      verbs: [
        ['Not only ______ daily reading (enrich) __________ your vocabulary, but it also sharpens critical thinking.', [['does'], ['enrich']], 'Not only does daily reading enrich your vocabulary, but it also sharpens critical thinking.', 'Đảo ngữ với "Not only" ở hiện tại đơn với chủ ngữ số ít "daily reading" → does ... enrich.'],
        ['Little ______ I (realize) __________ back then that one habit would transform my career.', [['did'], ['realize', 'realise']], 'Little did I realize back then that one habit would transform my career.', 'Trạng từ phủ định "Little" đứng đầu câu ở quá khứ → did + S + V nguyên mẫu.'],
        ['It is essential that every applicant (submit) __________ the portfolio before Friday.', [['submit']], 'It is essential that every applicant submit the portfolio before Friday.', 'Giả định thức hiện tại (Mandative Subjunctive): It is essential that + S + (should) + V nguyên mẫu không chia -s!'],
        ['Hardly ______ we (sit) __________ down when the stage lights went out.', [['had'], ['sat']], 'Hardly had we sat down when the stage lights went out.', 'Cấu trúc Hardly + had + S + V3 + when + S + V2 (Vừa mới... thì...).']
      ],
      mcqs: [
        ['Seldom ______ such a dedicated and thoughtful software craftsman.', ['we meet', 'do we meet', 'we do meet', 'meet we'], 1, 'Trạng từ mang nghĩa hiếm/phủ định "Seldom" đứng đầu câu → đảo trợ động từ: do we meet.'],
        ['______ I known about spaced repetition earlier, I would have saved hundreds of hours.', ['If', 'Had', 'Should', 'Were'], 1, 'Đảo ngữ câu điều kiện loại 3 bỏ If: Had + S + V3/ed (Had I known...).'],
        ['Only after finishing the 95-question worksheet ______ the full pattern clearly.', ['she understood', 'did she understand', 'understood she', 'does she understood'], 1, '"Only after..." đứng đầu câu → đảo ngữ ở mệnh đề chính phía sau: did she understand!'],
        ['The committee recommended that the policy ______ immediately.', ['is revised', 'be revised', 'was revised', 'revises'], 1, 'Giả định thức bị động sau recommend that: S + be + V3/ed (be revised).']
      ],
      reorders: [
        [['under no circumstances', 'share', 'should', 'you', 'your password'], ['Under no circumstances should you share your password.'], 'Cụm giới từ phủ định đứng đầu câu → đảo should lên trước you.'],
        [['no sooner', 'arrived', 'had', 'than', 'he', 'it started to rain'], ['No sooner had he arrived than it started to rain.'], 'No sooner + had + S + V3 + than + S + V2.']
      ],
      rewrites: [
        ['We had scarcely left the harbor when a thick fog rolled in. → (Begin with "Scarcely")', ['Scarcely had we left the harbor when a thick fog rolled in.'], 'Scarcely + had + S + V3 + when + S + V2.'],
        ['You can master academic writing only by practicing consistently. → (Begin with "Only by")', ['Only by practicing consistently can you master academic writing.'], 'Only by + V-ing + đảo ngữ mệnh đề chính (can you master...).']
      ],
      auxFills: [
        ['Never before ______ our team achieved such high retention rates.', [['has']], 'Never before + has + our team (số ít) + V3.'],
        ['______ it not been for your timely advice, we might have missed the deadline.', [['Had']], 'Đảo ngữ "Had it not been for..." (= Without / But for ở điều kiện loại 3).']
      ],
      errors: [
        ['Not only did she passed the C1 exam, but she also won top honors.', 'passed', 'pass', ['Not only did she pass the C1 exam, but she also won top honors.'], 'Đã đảo trợ động từ "did" lên trước "she" thì động từ chính phải nguyên mẫu: passed → pass.'],
        ['Only when the sun set we realized how cold the mountain was.', 'we realized', 'did we realize', ['Only when the sun set did we realize how cold the mountain was.'], 'Only when + mệnh đề phụ → đảo ngữ ở mệnh đề chính: did we realize!']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'Rarely (1) ______ I seen an extension combine grammar and audio this smoothly.', ans: ['have'], audio: 'Rarely have I seen an extension combine grammar and audio this smoothly.', explain: 'Rarely + have + I + V3.' },
        { speaker: 'B', prompt: 'Indeed! Not only (2) ______ it grade flexibly, but it also speaks naturally.', ans: ['does'], audio: 'Indeed! Not only does it grade flexibly, but it also speaks naturally.', explain: 'Not only + does + it + V.' },
        { speaker: 'A', prompt: 'Our professor insists that every student (3) ______ aloud daily.', ans: ['practice', 'practise', 'read'], audio: 'Our professor insists that every student practice aloud daily.', explain: 'insists that + S + V nguyên mẫu (Subjunctive).' },
        { speaker: 'B', prompt: '(4) ______ anyone ask for exam tips, I always recommend active recall.', ans: ['Should'], audio: 'Should anyone ask for exam tips, I always recommend active recall.', explain: 'Đảo ngữ ĐK loại 1: Should + S + V.' },
        { speaker: 'A', prompt: 'Little (5) ______ we expect learning grammar to feel this engaging!', ans: ['did'], audio: 'Little did we expect learning grammar to feel this engaging!', explain: 'Little + did + we + expect.' }
      ],
      cues: [
        ['not until / he / read / the explanation / he / spot / the subtle trap', ['Not until he read the explanation did he spot the subtle trap.'], 'Not until + mệnh đề + đảo ngữ mệnh đề chính (did he spot)!'],
        ['it / be / vital / that / data / be / back up / before signing out', ['It is vital that data be backed up before signing out.'], 'Giả định thức bị động: that + S + be + V3/ed.']
      ],
      translations: [
        ['Không những khả năng tập trung của tôi tăng lên mà sức khỏe cũng cải thiện rõ rệt.', ['Not only did my concentration increase, but my health also improved significantly.', 'Not only has my focus increased, but my health has also improved noticeably.'], 'Not only + trợ ĐT + S + V, but S + also...'],
        ['Hiếm khi chúng ta bắt gặp một phương pháp học song ngữ thực tế đến vậy.', ['Seldom do we encounter such a practical bilingual learning method.', 'Rarely do we come across such a practical bilingual learning method.'], 'Seldom / Rarely + do we + V.']
      ]
    },

    en_b2_participle: {
      title: 'Rút Gọn Mệnh Đề Phân Từ (Participle Clauses — V-ing / V3-ed / Having V3)',
      auxChoices: ['Having', 'Being', 'Built', 'Surrounded', 'Not'],
      verbs: [
        ['(Finish) __________ all 95 grammar questions, Minh reviewed his mistakes carefully.', [['Having finished', 'Finishing']], 'Having finished all 95 grammar questions, Minh reviewed his mistakes carefully.', 'Hành động hoàn tất trước hành động chính và cùng chủ ngữ "Minh" (chủ động) → Having finished / Finishing.'],
        ['(Build) __________ over a century ago, the Haiphong Opera House remains an architectural gem.', [['Built']], 'Built over a century ago, the Haiphong Opera House remains an architectural gem.', ' Nhà hát Lớn "được xây dựng" (bị động) → dùng quá khứ phân từ V3/ed "Built".'],
        ['(Not/want) __________ to wake her roommate, she put on her headphones to practice listening.', [['Not wanting']], 'Not wanting to wake her roommate, she put on her headphones to practice listening.', 'Phủ định mệnh đề phân từ đặt "Not" ngay trước V-ing: Not wanting.'],
        ['The book (write) __________ by a linguist explains English prosody with clarity.', [['written']], 'The book written by a linguist explains English prosody with clarity.', 'Rút gọn mệnh đề quan hệ bị động (which was written → written).']
      ],
      mcqs: [
        ['______ from the mountain peak, the archipelago looked breathtaking at dawn.', ['Seeing', 'Seen', 'Having seeing', 'To see'], 1, 'Chủ ngữ mệnh đề chính là "the archipelago" (quần đảo được nhìn từ đỉnh núi — bị động) → Seen!'],
        ['______ through the old quarter, we discovered a charming second-hand bookshop.', ['Strolling', 'Strolled', 'Be strolling', 'Stroll'], 0, 'Chủ ngữ "we" chủ động dạo bước → Strolling.'],
        ['The candidate ______ the presentation right now graduated from Hanoi University.', ['deliver', 'delivered', 'delivering', 'is delivering'], 2, 'Rút gọn mệnh đề quan hệ chủ động (who is delivering → delivering).'],
        ['______ the last person to leave the lab, remember to turn off the air conditioner.', ['Be', 'Being', 'Been', 'Having'], 1, 'Rút gọn mệnh đề chỉ lý do/điều kiện hoặc cấu trúc the first/last + to V; đầu câu dùng Being (= If you are / Because you are).']
      ],
      reorders: [
        [['combined with', 'neural audio,', 'becomes', 'flashcard review', 'memorable', 'far more'], ['Combined with neural audio, flashcard review becomes far more memorable.'], 'Mệnh đề phân từ bị động V3/ed (Combined with...) mở đầu câu.'],
        [['having', 'twice,', 'checked', 'she', 'submitted', 'her answers', 'the exam'], ['Having checked her answers twice, she submitted the exam.'], 'Having + V3 nhấn mạnh hành động kiểm tra xong trước khi nộp.']
      ],
      rewrites: [
        ['Because she realized the importance of pronunciation, she practiced IPA daily. → (Use Participle Clause)', ['Realizing the importance of pronunciation, she practiced IPA daily.', 'Having realized the importance of pronunciation, she practiced IPA daily.'], 'Cùng chủ ngữ "she" chủ động → Realizing / Having realized...'],
        ['Students who are enrolled in the B2 track have access to mock exams. → (Reduce the relative clause)', ['Students enrolled in the B2 track have access to mock exams.'], 'Bỏ "who are", giữ quá khứ phân từ bị động "enrolled".']
      ],
      auxFills: [
        ['______ completed the training course, he felt confident in international meetings.', [['Having']], 'Having + V3 (completed) nhấn mạnh hành động đã hoàn tất trước.'],
        ['______ knowing where the station was, we asked a friendly local.', [['Not']], 'Phủ định phân từ: Not + V-ing.']
      ],
      errors: [
        ['Walking along the beach, the sunset painted the sky golden.', 'Walking along the beach, the sunset', 'As we walked along the beach, the sunset', ['Walking along the beach, we watched the sunset paint the sky golden.', 'As we walked along the beach, the sunset painted the sky golden.'], 'Lỗi phân từ lơ lửng (Dangling Participle): hoàng hôn không thể tự "đi bộ dọc bãi biển" — hai vế phải cùng chủ ngữ!'],
        [' menulis — Designed for learners, students find this dictionary intuitive.', 'Designed for learners, students', 'Designed for learners, this dictionary', ['Designed for learners, this dictionary is intuitive for students.'], 'Thứ "được thiết kế cho người học" là cuốn từ điển (this dictionary), không phải students.']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'Have you read the report (1) ______ by the academic board yesterday?', ans: ['published', 'released', 'written'], audio: 'Have you read the report published by the academic board yesterday?', explain: 'Rút gọn which was published → published.' },
        { speaker: 'B', prompt: 'Yes! (2) ______ read it carefully, I highlighted three key takeaways.', ans: ['Having'], audio: 'Yes! Having read it carefully, I highlighted three key takeaways.', explain: 'Having + V3.' },
        { speaker: 'A', prompt: '(3) ______ with clear charts, the findings are very easy to grasp.', ans: ['Presented', 'Illustrated'], audio: 'Presented with clear charts, the findings are very easy to grasp.', explain: 'Bị động V3/ed đầu câu → Presented.' },
        { speaker: 'B', prompt: 'True! Anyone (4) ______ for IELTS Writing can learn from its structure.', ans: ['preparing', 'studying'], audio: 'True! Anyone preparing for IELTS Writing can learn from its structure.', explain: 'Anyone who is preparing → Anyone preparing.' },
        { speaker: 'A', prompt: '(5) ______ wanting to forget those collocations, I saved them straight to SM-2.', ans: ['Not'], audio: 'Not wanting to forget those collocations, I saved them straight to SM-2.', explain: 'Not wanting...' }
      ],
      cues: [
        ['inspire / by / the mentor’s speech / she / start / writing / in English / daily', ['Inspired by the mentor’s speech, she started writing in English daily.', "Inspired by the mentor's speech, she started writing in English daily."], 'Cô ấy được truyền cảm hứng (bị động) → Inspired by...'],
        ['have / save / enough money / they / book / a trip / to / Ha Long Bay', ['Having saved enough money, they booked a trip to Ha Long Bay.'], 'Having saved enough money, they booked...']
      ],
      translations: [
        ['Sau khi hoàn thành mọi công việc gấp trước buổi trưa, cô ấy dành buổi chiều để đọc sách.', ['Having finished all urgent tasks before noon, she spent the afternoon reading.', 'Having completed all urgent work before noon, she spent the afternoon reading books.'], 'Having finished/completed..., she spent...'],
        ['Được bao quanh bởi núi đá vôi hùng vĩ, vịnh Hạ Long đẹp ngoạn mục lúc bình minh.', ['Surrounded by majestic limestone mountains, Ha Long Bay looks breathtaking at dawn.', 'Surrounded by magnificent limestone karsts, Ha Long Bay is breathtaking at sunrise.'], 'Surrounded by..., Ha Long Bay...']
      ]
    }
    ,
    en_b2_conditionals_subjunctive: {
      title: 'Điều Kiện Hỗn Hợp & Giả Định Thức (Mixed Conditionals & Subjunctive)',
      auxChoices: ['had', 'would', 'were', 'should'],
      verbs: [
        ['If I (take) __________ that scholarship in 2023, I would be studying in Berlin right now.', [['had taken']], 'If I had taken that scholarship in 2023, I would be studying in Berlin right now.', 'Điều kiện hỗn hợp (Quá khứ → Hiện tại): If + S + had + V3, S + would + V / be V-ing.'],
        ['The board demanded that every manager (submit) __________ the audit report by Friday.', [['submit', 'should submit']], 'The board demanded that every manager submit the audit report by Friday.', 'Giả định thức hiện tại sau demand/insist/recommend/essential that: S + (should) + V nguyên mẫu không chia -s!'],
        ['It is vital that confidential user data (be) __________ encrypted end-to-end.', [['be', 'should be']], 'It is vital that confidential user data be encrypted end-to-end.', 'It is vital/essential/crucial that + S + be + V3/ed.'],
        ['If she weren\'t so afraid of making mistakes, she (apply) __________ for the interpreter role last month.', [['would have applied']], 'If she weren\'t so afraid of making mistakes, she would have applied for the interpreter role last month.', 'Điều kiện hỗn hợp (Bản chất hiện tại → Kết quả quá khứ): If + S + V2/were, S + would have + V3.'],
        ['I\'d rather you (not/share) __________ the draft before we verify all figures.', [["didn't share", 'did not share']], "I'd rather you didn't share the draft before we verify all figures.", 'Would rather + S2 + V2/ed (mong người khác làm/không làm gì ở hiện tại/tương lai).'],
        ['It\'s high time we (upgrade) __________ our team communication workflow.', [['upgraded']], "It's high time we upgraded our team communication workflow.", "It's (high/about) time + S + V2/ed (đã đến lúc phải làm gì ngay)."]
      ],
      mcqs: [
        ['It is imperative that every applicant ______ at the hall 20 minutes early.', ['arrives', 'arrive', 'arrived', 'is arriving'], 1, 'Giả định thức sau "It is imperative that": dùng V nguyên mẫu "arrive" cho mọi ngôi.'],
        ['If we had backed up the server yesterday, we ______ data right now.', ["wouldn't lose", "wouldn't be losing", "won't lose", "didn't lose"], 1, 'Giả thiết trái ngược quá khứ (yesterday) dẫn tới hậu quả đang diễn ra ngay lúc này (right now) → wouldn\'t be losing.'],
        ['The mentor suggested that Minh ______ aloud for 15 minutes every morning.', ['reads', 'read', 'reading', 'to read'], 1, 'Suggest that + S + (should) + V nguyên mẫu → read.'],
        ['If I ______ fluent in German, I would have accepted the Munich offer last year.', ['am', 'were', 'had been', 'will be'], 1, 'Năng lực ngôn ngữ tính đến cả hiện tại vẫn chưa đạt (trái hiện tại → kết quả quá khứ last year) → were.'],
        ['I wish I ______ more attention to pronunciation when I started learning.', ['paid', 'had paid', 'pay', 'would pay'], 1, 'Ước tiếc nuối về một việc trong quá khứ (when I started) → wish + S + had + V3.']
      ],
      reorders: [
        [['It is essential', 'that', 'every student', 'complete', 'the output test.'], ['It is essential that every student complete the output test.'], 'It is essential that + S + V nguyên mẫu.'],
        [['If I had slept earlier,', 'I would not', 'feel exhausted', 'this morning.'], ['If I had slept earlier, I would not feel exhausted this morning.'], 'Mixed Conditional: If + had V3, S + would (not) + V + now/this morning.'],
        [['It is high time', 'you', 'took', 'your grammar schedule', 'seriously.'], ['It is high time you took your grammar schedule seriously.'], 'It is high time + S + V2/ed.'],
        [['She insisted', 'that', 'the contract', 'be reviewed', 'carefully.'], ['She insisted that the contract be reviewed carefully.'], 'Insist that + S + be + V3 (giả định bị động).']
      ],
      rewrites: [
        ['I stayed up late last night, so I feel sleepy now. → (If I had...)', ["If I hadn't stayed up late last night, I wouldn't feel sleepy now.", 'If I had not stayed up late last night, I would not feel sleepy now.'], 'Chuyển nguyên nhân quá khứ + kết quả hiện tại sang câu điều kiện hỗn hợp.'],
        ['We really must start reviewing for the final exam now. → (It is high time...)', ['It is high time we started reviewing for the final exam.', 'It is high time we started reviewing for the final exam now.'], 'It is high time + we + V2/ed (started).'],
        ['"You should practice speaking every day," the teacher advised Lan. → (The teacher suggested that Lan...)', ['The teacher suggested that Lan practice speaking every day.', 'The teacher suggested that Lan should practice speaking every day.'], 'Suggested that + Lan + (should) practice.'],
        ['He does not know Korean, so he did not understand the speaker yesterday. → (If he knew...)', ['If he knew Korean, he would have understood the speaker yesterday.'], 'Mixed Conditional loại 2 → 3: If he knew..., he would have understood...']
      ],
      auxFills: [
        ['If they ______ checked the map earlier, they wouldn\'t be lost now.', [['had']], 'If + S + had + V3 (mệnh đề giả thiết quá khứ).'],
        ['It is crucial that the medicine ______ kept in a cool place.', [['be']], 'Giả định thức bị động: that + S + be + V3.'],
        ['If I ______ you, I would have apologized immediately.', [['were']], 'If I were you + would have V3.'],
        ['The director recommended that we ______ launch the update on Tuesday.', [['should']], 'Recommend that + S + should + V.']
      ],
      errors: [
        ['It is essential that she submits the form before noon.', 'submits', 'submit', ['It is essential that she submit the form before noon.'], 'Sau "It is essential that", động từ giữ nguyên mẫu không chia -s: submits → submit.'],
        ['If I had studied harder last term, I would have a better level now.', 'would have had', 'would have', ['If I had studied harder last term, I would have a better level now.'], 'Lưu ý: với "now" dùng would + V nguyên mẫu (không dùng would have had cho hiện tại).'],
        ['It is high time we go home.', 'go', 'went', ['It is high time we went home.'], 'Sau "It is high time + S" động từ lùi về quá khứ đơn: go → went.'],
        ['He demanded that the refund was processed immediately.', 'was', 'be', ['He demanded that the refund be processed immediately.'], 'Giả định thức sau demand that dùng "be" thay cho "was/is".']
      ],
      dialogue: [
        { speaker: 'A', prompt: 'You look tired today. Did you stay up late?', ans: ['did'], audio: 'You look tired today. Did you stay up late?', explain: 'Quá khứ đơn Did.' },
        { speaker: 'B', prompt: 'Yes. If I (2) ______ slept earlier, I wouldn\'t feel so sluggish right now.', ans: ['had'], audio: "Yes. If I had slept earlier, I wouldn't feel so sluggish right now.", explain: 'Mixed conditional: If I had slept..., I wouldn\'t feel... now.' },
        { speaker: 'A', prompt: 'My doctor suggested that I (3) ______ off all screens at 10 PM.', ans: ['turn'], audio: 'My doctor suggested that I turn off all screens at 10 PM.', explain: 'Suggested that + S + turn (nguyên mẫu).' },
        { speaker: 'B', prompt: 'That makes sense. It is high time I (4) ______ my evening routine.', ans: ['changed', 'fixed'], audio: 'That makes sense. It is high time I changed my evening routine.', explain: 'It is high time + S + V2/ed (changed).' }
      ],
      cues: [
        ['It / essential / that / he / attend / the briefing', ['It is essential that he attend the briefing.', 'It is essential that he should attend the briefing.'], 'It is essential that + he + attend.'],
        ['If / she / take / the train / she / be / here / now', ['If she had taken the train, she would be here now.'], 'Mixed Conditional: If she had taken..., she would be here now.'],
        ['It / high time / we / focus / on / grammar output', ['It is high time we focused on grammar output.'], 'It is high time we focused...'],
        ['I / rather / you / tell / me / the truth / directly', ['I would rather you told me the truth directly.', "I'd rather you told me the truth directly."], 'Would rather + S + V2/ed (told).']
      ],
      translations: [
        ['Điều cốt yếu là mọi học viên phải hoàn thành bài thi đầu ra đúng hạn.', ['It is essential that every student complete the output exam on time.', 'It is vital that every student complete the output exam on time.'], 'It is essential/vital that + S + complete...'],
        ['Nếu tối qua tôi đi ngủ sớm hơn thì sáng nay tôi đã không mệt thế này.', ["If I had gone to bed earlier last night, I wouldn't be so tired this morning.", "If I had slept earlier last night, I wouldn't feel so tired this morning."], 'Mixed Conditional (Quá khứ → Hiện tại).'],
        ['Đã đến lúc chúng ta phải rèn luyện kỷ luật học tập nghiêm túc.', ['It is high time we practiced strict study discipline.', 'It is high time we built serious study discipline.'], 'It is high time + we + V2/ed.'],
        ['Giáo sư đề nghị cô ấy trình bày lại phần kết luận rõ ràng hơn.', ['The professor suggested that she present the conclusion more clearly.', 'The professor recommended that she present the conclusion more clearly.'], 'Suggested/recommended that + she + present...']
      ]
    }
  };

  const MULTILANG_EXAM_POOLS = {
    "zh": {
        "langNameVi": "Tiếng Trung",
        "shortVi": "Trung",
        "auxChoices": [
            "把",
            "被",
            "了",
            "过",
            "不",
            "没",
            "才",
            "就"
        ],
        "verbs": [
            [
                "我每天早上七点 ______ (ở nhà = 在家) 吃早饭。",
                [
                    [
                        "在家"
                    ]
                ],
                "我每天早上七点在家吃早饭。",
                "Trạng ngữ chỉ địa điểm 在家 đứng trước động từ 吃早饭."
            ],
            [
                "昨天晚上我 ______ (không = 没 / 不) 看电影，我在宿舍复习汉语。",
                [
                    [
                        "没",
                        "没有"
                    ]
                ],
                "昨天晚上我没看电影，我在宿舍复习汉语。",
                "Phủ định hành động trong quá khứ (昨天晚上) bắt buộc dùng 没 / 没有."
            ],
            [
                "我去 ______ (trợ từ trải nghiệm) 两次北京，那里的秋天非常美。",
                [
                    [
                        "过"
                    ]
                ],
                "我去过两次北京，那里的秋天非常美。",
                "Trợ từ động thái 过 diễn tả trải nghiệm đã từng xảy ra."
            ],
            [
                "请你 ______ (câu xử lý) 护照和机票放在桌子上。",
                [
                    [
                        "把"
                    ]
                ],
                "请你把护照和机票放在桌子上。",
                "Câu chữ 把 đưa tân ngữ xác định lên trước động từ kèm bổ ngữ kết quả/vị trí."
            ],
            [
                "老师说得比较慢，大家都听 ______ (hiểu = 懂) 了。",
                [
                    [
                        "懂"
                    ]
                ],
                "老师说得比较慢，大家都听懂了。",
                "Bổ ngữ kết quả 听懂 (nghe hiểu)."
            ],
            [
                "菜太多了，我们两个人肯定吃 ______ (bổ ngữ khả năng phủ định: ăn không hết) 完。",
                [
                    [
                        "不"
                    ]
                ],
                "菜太多了，我们两个人肯定吃不完。",
                "Bổ ngữ khả năng phủ định: V + 不 + Kết quả (吃不完)."
            ],
            [
                "桌上的苹果 ______ (bị động) 弟弟吃完了。",
                [
                    [
                        "被"
                    ]
                ],
                "桌上的苹果被弟弟吃完了。",
                "Câu bị động chữ 被: Tân ngữ chịu tác động + 被 + Chủ thể + V + 完 + 了."
            ],
            [
                "只有每天坚持练习，发音 ______ (mới) 能越来越自然。",
                [
                    [
                        "才"
                    ]
                ],
                "只有每天坚持练习，发音才能越来越自然。",
                "Cặp liên từ điều kiện cần: 只有…才…"
            ]
        ],
        "mcqs": [
            [
                "桌子上有一 ______ 汉语词典和两杯热茶。",
                [
                    "个",
                    "本",
                    "张",
                    "件"
                ],
                1,
                "Sách và từ điển dùng lượng từ 本 (běn)."
            ],
            [
                "坐高铁比坐公共汽车快 ______。",
                [
                    "很",
                    "非常",
                    "得多",
                    "太"
                ],
                2,
                "Trong câu so sánh chữ 比 không dùng 很/非常 trước tính từ, dùng 得多 ở sau tính từ."
            ],
            [
                "无论遇到什么困难，我们 ______ 不要放弃。",
                [
                    "才",
                    "都",
                    "就",
                    "还"
                ],
                1,
                "Cấu trúc 无论…都… (bất luận... đều...)."
            ],
            [
                "我们是去年在上海的会议上认识 ______。",
                [
                    "了",
                    "过",
                    "的",
                    "着"
                ],
                2,
                "Cấu trúc 是…的 nhấn mạnh thời gian và địa điểm của sự việc đã xảy ra."
            ],
            [
                "这家餐厅的菜不但好吃，______ 价格也很合理。",
                [
                    "但是",
                    "而且",
                    "还是",
                    "或者"
                ],
                1,
                "Cặp liên từ tăng tiến 不但…而且… (không những... mà còn...)."
            ],
            [
                "公司引进了新技术，______ 大幅提高了生产效率。",
                [
                    "从而",
                    "何况",
                    "尚且",
                    "未免"
                ],
                0,
                "从而 nối biện pháp phía trước với kết quả tích cực đạt được phía sau."
            ],
            [
                "教室的门开 ______，同学们在里面认真地看书。",
                [
                    "过",
                    "着",
                    "的",
                    "得"
                ],
                1,
                "Trợ từ 着 biểu thị trạng thái tĩnh đang duy trì (cửa đang mở)."
            ],
            [
                "我已经没有零钱了，我们可以扫码支付 ______？",
                [
                    "呢",
                    "吗",
                    "吧",
                    "的"
                ],
                1,
                "Câu hỏi Yes/No đặt 吗 ở cuối câu trần thuật."
            ]
        ],
        "reorders": [
            [
                [
                    "我",
                    "在图书馆",
                    "每天下午",
                    "学习汉语"
                ],
                [
                    "我每天下午在图书馆学习汉语。",
                    "每天下午我在图书馆学习汉语。"
                ],
                "Trật tự chuẩn: Chủ ngữ + Thời gian + 在 + Địa điểm + Động từ + Tân ngữ."
            ],
            [
                [
                    "把",
                    "请",
                    "做完",
                    "今天的作业"
                ],
                [
                    "请把今天的作业做完。"
                ],
                "请 + 把 + Tân ngữ (今天的作业) + Động từ + Bổ ngữ kết quả (做完)."
            ],
            [
                [
                    "虽然",
                    "很忙，",
                    "工作",
                    "但是他还是坚持锻炼"
                ],
                [
                    "虽然工作很忙，但是他还是坚持锻炼。"
                ],
                "Cặp liên từ nhượng bộ 虽然…，但是…"
            ],
            [
                [
                    "比昨天",
                    "今天",
                    "暖和一点儿",
                    "的天气"
                ],
                [
                    "今天的天气比昨天暖和一点儿。"
                ],
                "A (今天的天气) + 比 + B (昨天) + Tính từ + 一点儿."
            ]
        ],
        "rewrites": [
            [
                "他喝完了那杯咖啡。 → (Viết lại bằng câu chữ 把)",
                [
                    "他把那杯咖啡喝完了。"
                ],
                "Đưa tân ngữ xác định 那杯咖啡 sau chữ 把: 他把那杯咖啡喝完了。"
            ],
            [
                "弟弟骑走了我的自行车。 → (Viết lại bằng câu bị động chữ 被)",
                [
                    "我的自行车被弟弟骑走了。"
                ],
                "Đưa đối tượng chịu tác động lên đầu câu: 我的自行车被弟弟骑走了。"
            ],
            [
                "他昨天去了书店。 → (Chuyển sang thể phủ định quá khứ)",
                [
                    "他昨天没去书店。",
                    "他昨天没有去书店。"
                ],
                "Dùng 没/没有 trước động từ và BỎ trợ từ 了!"
            ],
            [
                "他们是在北京认识的。 → (Đặt câu hỏi cho địa điểm 北京 bằng 哪儿)",
                [
                    "他们是在哪儿认识的？",
                    "他们是在哪里认识的？"
                ],
                "Giữ nguyên khung 是…的, thay 北京 bằng 哪儿/哪里."
            ]
        ],
        "auxFills": [
            [
                "我以前从来没去 ______ 成都，很想去看看。",
                [
                    [
                        "过"
                    ]
                ],
                "没 + V + 过 diễn tả chưa từng có trải nghiệm nào đó."
            ],
            [
                "既然你已经做好了决定，______ 全力以赴吧。",
                [
                    [
                        "就"
                    ]
                ],
                "Cặp liên từ suy luận 既然…，就… (đã... thì...)."
            ],
            [
                "他汉字写 ______ 又快又漂亮。",
                [
                    [
                        "得"
                    ]
                ],
                "Bổ ngữ trạng thái: Động từ + 得 + cụm tính từ miêu tả."
            ],
            [
                "针对目前的问题，团队 ______ 制定了新的方案。",
                [
                    [
                        "已经",
                        "已"
                    ]
                ],
                "已经 + V + 了 biểu thị hành động đã hoàn thành."
            ]
        ],
        "errors": [
            [
                "我学习汉语在河内大学。",
                "学习汉语在河内大学",
                "在河内大学学习汉语",
                [
                    "我在河内大学学习汉语。"
                ],
                "Cụm giới từ chỉ nơi chốn 在河内大学 bắt buộc đứng TRƯỚC động từ 学习."
            ],
            [
                "今天比昨天很冷。",
                "很冷",
                "冷得多",
                [
                    "今天比昨天冷。",
                    "今天比昨天冷得多。",
                    "今天比昨天更冷。"
                ],
                "Trong câu chữ 比 tuyệt đối không dùng 很 trước tính từ!"
            ],
            [
                "昨天晚上我没去了超市。",
                "没去了",
                "没去",
                [
                    "昨天晚上我没去超市。"
                ],
                "Đã dùng 没 phủ định quá khứ thì phải bỏ trợ từ 了."
            ],
            [
                "只要坚持努力，才能取得好成绩。",
                "才",
                "就",
                [
                    "只要坚持努力，就能取得好成绩。",
                    "只有坚持努力，才能取得好成绩。"
                ],
                "只要 đi với 就; 只有 mới đi với 才!"
            ]
        ],
        "dialogue": [
            {
                "speaker": "A",
                "prompt": "周末你有什么打算？你去 (1) ______ 那家新开的书店吗？",
                "ans": [
                    "过"
                ],
                "audio": "周末你有什么打算？你去过那家新开的书店吗？",
                "explain": "Hỏi trải nghiệm đã từng đi chưa → 去过."
            },
            {
                "speaker": "B",
                "prompt": "我还没去过呢。听说那里的环境 (2) ______ 安静又舒适。",
                "ans": [
                    "既"
                ],
                "audio": "我还没去过呢。听说那里的环境既安静又舒适。",
                "explain": "Cấu trúc song hành 既…又… (vừa... vừa...)."
            },
            {
                "speaker": "A",
                "prompt": "那我们明天坐地铁去吧，坐地铁 (3) ______ 开车方便得多。",
                "ans": [
                    "比"
                ],
                "audio": "那我们明天坐地铁去吧，坐地铁比开车方便得多。",
                "explain": "So sánh hơn dùng 比."
            },
            {
                "speaker": "B",
                "prompt": "好主意！我先 (4) ______ 今天的报告写完，明天上午九点出发。",
                "ans": [
                    "把"
                ],
                "audio": "好主意！我先把今天的报告写完，明天上午九点出发。",
                "explain": "把今天的报告写完 (viết xong bản báo cáo hôm nay)."
            },
            {
                "speaker": "A",
                "prompt": "太好了，九点出发完全来 (5) ______ 及！",
                "ans": [
                    "得"
                ],
                "audio": "太好了，九点出发完全来得及！",
                "explain": "Bổ ngữ khả năng khẳng định: 来得及 (kịp giờ)."
            }
        ],
        "cues": [
            [
                "每天 / 坚持 / 二十分钟 / 学习汉语",
                [
                    "我每天坚持学习二十分钟汉语。",
                    "每天坚持学习汉语二十分钟。",
                    "我每天坚持学习汉语二十分钟。"
                ],
                "Thời lượng 二十分钟 đặt sau động từ hoặc giữa V và O."
            ],
            [
                "不但 / 菜好吃 / 这家店 / 服务也很热情 / 而且",
                [
                    "这家店不但菜好吃，而且服务也很热情。",
                    "这家店的菜不但好吃，而且服务也很热情。"
                ],
                "Cấu trúc 不但…，而且…"
            ],
            [
                "把 / 请 / 关一下 / 窗户",
                [
                    "请把窗户关一下。"
                ],
                "请 + 把 + Tân ngữ + V + 一下."
            ],
            [
                "无论 / 多忙 / 都 / 他 / 每天看书",
                [
                    "无论多忙，他每天都看书。",
                    "他无论多忙，每天都看书。"
                ],
                "无论…，都…"
            ]
        ],
        "translations": [
            [
                "Tôi ăn sáng ở nhà lúc 7 giờ mỗi ngày.",
                [
                    "我每天七点在家吃早饭。",
                    "我每天早上七点在家吃早饭。"
                ],
                "Chủ ngữ + Thời gian + 在家 + 吃早饭。"
            ],
            [
                "Đi tàu điện ngầm thuận tiện hơn đi taxi nhiều.",
                [
                    "坐地铁比坐出租车方便得多。",
                    "坐地铁比打车方便得多。"
                ],
                "坐地铁 + 比 + 坐出租车 + 方便得多。"
            ],
            [
                "Xin hãy đặt quyển sách tiếng Trung này lên trên bàn.",
                [
                    "请把这本汉语书放在桌子上。"
                ],
                "请把 + 这本汉语书 + 放在桌子上。"
            ],
            [
                "Mặc dù hôm nay công việc rất bận, nhưng tôi vẫn kiên trì ôn tập từ vựng.",
                [
                    "虽然今天工作很忙，但是我还是坚持复习词汇。",
                    "虽然今天工作很忙，但我还是坚持复习生词。"
                ],
                "虽然…，但是…还是…"
            ]
        ]
    },
    "ko": {
        "langNameVi": "Tiếng Hàn",
        "shortVi": "Hàn",
        "auxChoices": [
            "은",
            "는",
            "이",
            "가",
            "을",
            "를",
            "에",
            "에서"
        ],
        "verbs": [
            [
                "저는 매일 아침 조용한 카페에서 커피를 ______ (마시다 → -아/어요).",
                [
                    [
                        "마셔요"
                    ]
                ],
                "저는 매일 아침 조용한 카페에서 커피를 마셔요.",
                "마시다 + 어요 → 마셔요."
            ],
            [
                "어제는 비가 많이 와서 공원에서 운동을 ______ (못 + 하다 quá khứ -았/었어요).",
                [
                    [
                        "못 했어요",
                        "못했어요"
                    ]
                ],
                "어제는 비가 많이 와서 공원에서 운동을 못 했어요.",
                "Không thể làm do lý do khách quan → 못 했어요."
            ],
            [
                "오늘 날씨가 어제보다 훨씬 ______ (춥다 - bất quy tắc ㅂ → -아/어요).",
                [
                    [
                        "추워요"
                    ]
                ],
                "오늘 날씨가 어제보다 훨씬 추워요.",
                "춥다 bất quy tắc ㅂ: bỏ ㅂ + 워요 → 추워요."
            ],
            [
                "제가 요즘 재미있게 ______ (읽다 - định ngữ hiện tại) 책은 한국 소설이에요.",
                [
                    [
                        "읽는"
                    ]
                ],
                "제가 요즘 재미있게 읽는 책은 한국 소설이에요.",
                "Động từ ở hiện tại bổ nghĩa cho danh từ dùng -는 → 읽는 책."
            ],
            [
                "선배가 친절하게 도와준 ______ (nhờ vào) 프로젝트가 잘 끝났어요.",
                [
                    [
                        "덕분에"
                    ]
                ],
                "선배가 친절하게 도와준 덕분에 프로젝트가 잘 끝났어요.",
                "Kết quả tích cực đáng biết ơn dùng -(으)ㄴ 덕분에."
            ],
            [
                "선생님께서 시험 전에 꼭 복습하______ (tường thuật mệnh lệnh) 하셨어요.",
                [
                    [
                        "라고"
                    ]
                ],
                "선생님께서 시험 전에 꼭 복습하라고 하셨어요.",
                "Câu mệnh lệnh gián tiếp: V-(으)라고 하다."
            ],
            [
                "오랜 논의 끝에 마침내 문제가 ______ (해결되다 → quá khứ trang trọng).",
                [
                    [
                        "해결되었습니다",
                        "해결됐습니다"
                    ]
                ],
                "오랜 논의 끝에 마침내 문제가 해결되었습니다.",
                "Bị động N-되다 ở quá khứ trang trọng: 해결되었습니다."
            ],
            [
                "꾸준히 연습하면 자연스럽게 말할 ______ (có thể: 수 있다 → -아/어요).",
                [
                    [
                        "수 있어요"
                    ]
                ],
                "꾸준히 연습하면 자연스럽게 말할 수 있어요.",
                "Cấu trúc năng lực -(으)ㄹ 수 있어요."
            ]
        ],
        "mcqs": [
            [
                "동생은 매일 오후 도서관______ 한국어를 공부해요.",
                [
                    "에",
                    "에서",
                    "을",
                    "가"
                ],
                1,
                "공부해요 là động từ hành động diễn ra tại địa điểm → dùng 에서."
            ],
            [
                "시간이 늦었______ 택시를 타고 빨리 출발합시다!",
                [
                    "어서",
                    "으니까",
                    "느라고",
                    "지만"
                ],
                1,
                "Vế sau là câu rủ rê (-읍시다) và vế trước có quá khứ (-었-) nên bắt buộc dùng -(으)니까!"
            ],
            [
                "어제 친구와 같이 본 ______ 정말 감동적이었어요.",
                [
                    "영화를",
                    "영화가",
                    "영화에",
                    "영화로"
                ],
                1,
                "감동적이었어요 là tính từ vị ngữ → chủ ngữ đi với tiểu từ 이/가 (영화가)."
            ],
            [
                "시험 준비를 하______ 어젯밤에 전화를 못 받았어요.",
                [
                    "덕분에",
                    "느라고",
                    "자마자",
                    "더라도"
                ],
                1,
                "Vì mải làm việc A (cùng chủ ngữ) nên lỡ việc B → -느라고."
            ],
            [
                "친구가 새로 오픈한 식당 음식이 아주 맛있______ 했어요.",
                [
                    "냐고",
                    "자고",
                    "다고",
                    "라고"
                ],
                2,
                "Tường thuật câu trần thuật với 맛있어요/맛있다 dùng 맛있다고 하다."
            ],
            [
                "부장님, 회의 일정에 대해 한 가지 ______ 싶은 말씀이 있습니다.",
                [
                    "묻고",
                    "여쭈어보고",
                    "말하고",
                    "보여주고"
                ],
                1,
                "Khiêm nhường ngữ khi hỏi cấp trên (부장님) dùng 여쭈어보다."
            ],
            [
                "투명한 소통 문화를 정착시킴______ 조직의 신뢰도를 높일 수 있다.",
                [
                    "으로써",
                    "에다가",
                    "는커녕",
                    "을지언정"
                ],
                0,
                "Phương thức/công cụ trong văn viết nghị luận câu 54: V-(으)ㅁ으로써."
            ],
            [
                "백화점에 갔는데 마음에 ______ 옷을 찾지 못했어요.",
                [
                    "든",
                    "드는",
                    "들",
                    "들는"
                ],
                1,
                "Cụm quán dụng 마음에 들다 (ưng ý) ở định ngữ hiện tại (bất quy tắc ㄹ bỏ ㄹ + 는) → 마음에 드는 옷."
            ]
        ],
        "reorders": [
            [
                [
                    "도서관에서",
                    "저는",
                    "읽어요",
                    "한국어 책을"
                ],
                [
                    "저는 도서관에서 한국어 책을 읽어요.",
                    "도서관에서 저는 한국어 책을 읽어요."
                ],
                "Trật tự SOV: Chủ ngữ (저는) + Địa điểm (도서관에서) + Tân ngữ (한국어 책을) + Động từ (읽어요)."
            ],
            [
                [
                    "운동을",
                    "바빠서",
                    "어제는",
                    "못 했어요"
                ],
                [
                    "어제는 바빠서 운동을 못 했어요.",
                    "바빠서 어제는 운동을 못 했어요."
                ],
                "Thời gian + Lý do (-아서) + Tân ngữ + 못 했어요."
            ],
            [
                [
                    "연습하면",
                    "매일 꾸준히",
                    "실력이",
                    "늘 거예요"
                ],
                [
                    "매일 꾸준히 연습하면 실력이 늘 거예요."
                ],
                "Mệnh đề điều kiện -(으)면 đứng trước, mệnh đề kết quả -(으)ㄹ 거예요 đứng sau."
            ],
            [
                [
                    "도와주신 덕분에",
                    "무사히",
                    "발표를",
                    "마쳤습니다"
                ],
                [
                    "도와주신 덕분에 발표를 무사히 마쳤습니다."
                ],
                "-(으)ㄴ 덕분에 + Tân ngữ + Phó từ + Động từ cuối câu."
            ]
        ],
        "rewrites": [
            [
                "저는 주말에 영화를 봐요. → (Chuyển sang thì quá khứ lịch sự -았/었어요)",
                [
                    "저는 주말에 영화를 봤어요."
                ],
                "보다 + 았어요 → 봤어요."
            ],
            [
                "비가 많이 와요. 그래서 집에 있어요. → (Nối thành 1 câu dùng -기 때문에)",
                [
                    "비가 많이 오기 때문에 집에 있어요."
                ],
                "오다 bỏ 다 + 기 때문에: 비가 많이 오기 때문에 집에 있어요."
            ],
            [
                "민수 씨가 “내일 같이 점심을 먹읍시다”라고 했어요. → (Đổi sang câu gián tiếp -자고 하다)",
                [
                    "민수 씨가 내일 같이 점심을 먹자고 했어요."
                ],
                "Câu rủ rê (-읍시다) chuyển sang gián tiếp dùng V-자고 했어요."
            ],
            [
                "이용자 수가 해마다 증가해요. → (Chuyển sang văn phong văn viết nghị luận TOPIK 54)",
                [
                    "이용자 수가 해마다 증가한다."
                ],
                "Động từ không có Batchim ở văn viết hiện tại dùng -ㄴ다: 증가한다."
            ]
        ],
        "auxFills": [
            [
                "학교______ 걸어서 십 분쯤 걸려요. (tới trường)",
                [
                    [
                        "에",
                        "까지"
                    ]
                ],
                "Điểm đích hoặc tới đâu dùng 에 / 까지."
            ],
            [
                "오늘 아침에 늦잠을 자는 ______ 지각할 뻔했어요. (tại vì... nên suýt trễ)",
                [
                    [
                        "바람에"
                    ]
                ],
                "Nguyên nhân bất ngờ dẫn đến kết quả ngoài ý muốn: -는 바람에."
            ],
            [
                "사장님______ 지금 회의실에 계십니다. (tiểu từ chủ ngữ kính ngữ)",
                [
                    [
                        "께서"
                    ]
                ],
                "Tiểu từ chủ ngữ kính ngữ thay cho 이/가 là 께서."
            ],
            [
                "저는 매운 음식을 잘 ______ 먹어요. (không thể ăn cay)",
                [
                    [
                        "못"
                    ]
                ],
                "Năng lực không ăn được đồ cay → dùng 못."
            ]
        ],
        "errors": [
            [
                "저는 카페에 친구를 만나요.",
                "카페에",
                "카페에서",
                [
                    "저는 카페에서 친구를 만나요."
                ],
                "만나요 (gặp gỡ) là hành động diễn ra tại địa điểm → phải dùng 카페에서!"
            ],
            [
                "어제 너무 바빴어서 연락을 못 했어요.",
                "바빴어서",
                "바빠서",
                [
                    "어제 너무 바빠서 연락을 못 했어요."
                ],
                "Trước -아서/어서 tuyệt đối không chia quá khứ -았/었-!"
            ],
            [
                "여기는 정말 조용하는 공원이에요.",
                "조용하는",
                "조용한",
                [
                    "여기는 정말 조용한 공원이에요."
                ],
                "조용하다 là tính từ nên định ngữ hiện tại phải là 조용한 (không dùng -는)."
            ],
            [
                "선생님에게 선물을 줬어요.",
                "에게 / 줬어요",
                "께 / 드렸어요",
                [
                    "선생님께 선물을 드렸어요."
                ],
                "Với người bề trên (선생님), dùng tiểu từ kính ngữ 께 và động từ khiêm nhường 드리다 (드렸어요)."
            ]
        ],
        "dialogue": [
            {
                "speaker": "A",
                "prompt": "수진 씨, 요즘도 퇴근 후에 한국어 학원 (1) ______ 다니세요?",
                "ans": [
                    "에"
                ],
                "audio": "수진 씨, 요즘도 퇴근 후에 한국어 학원에 다니세요?",
                "explain": "다니다 đi kèm tiểu từ chỉ hướng/địa điểm 에 (학원에 다니다)."
            },
            {
                "speaker": "B",
                "prompt": "네, 매일 조금씩 연습하니까 듣기 실력이 많이 (2) ______ 것 같아요. (늘다 - định ngữ quá khứ/hoàn tất)",
                "ans": [
                    "는",
                    "늘어난",
                    "은"
                ],
                "audio": "네, 매일 조금씩 연습하니까 듣기 실력이 많이 늘어난 것 같아요.",
                "explain": "늘다 / 늘어나다 bổ nghĩa cho 것 같아요."
            },
            {
                "speaker": "A",
                "prompt": "대단해요! 이번 가을에 TOPIK 시험도 보실 (3) ______? (dự định tương lai)",
                "ans": [
                    "거예요"
                ],
                "audio": "대단해요! 이번 가을에 TOPIK 시험도 보실 거예요?",
                "explain": "보실 거예요? (Bạn sẽ thi chứ?)."
            },
            {
                "speaker": "B",
                "prompt": "네, 4급에 합격하 (4) ______ 주말마다 기출문제를 풀고 있어요. (để đỗ = -기 위해서)",
                "ans": [
                    "기 위해서",
                    "려고"
                ],
                "audio": "네, 4급에 합격하기 위해서 주말마다 기출문제를 풀고 있어요.",
                "explain": "Mục đích: V-기 위해서 hoặc V-(으)려고."
            },
            {
                "speaker": "A",
                "prompt": "꾸준히 준비하셨으니까 분명히 좋은 결과가 있을 거예요. 응원할게요!",
                "ans": [
                    "거예요",
                    "겁니다"
                ],
                "audio": "꾸준히 준비하셨으니까 분명히 좋은 결과가 있을 거예요. 응원할게요!",
                "explain": "Dự đoán chắc chắn -(으)ㄹ 거예요."
            }
        ],
        "cues": [
            [
                "매일 아침 / 한국어 뉴스 / 듣다 (-아/어요)",
                [
                    "저는 매일 아침 한국어 뉴스를 들어요.",
                    "매일 아침 한국어 뉴스를 들어요."
                ],
                "듣다 bất quy tắc ㄷ → 들어요."
            ],
            [
                "교통 / 편리하다 (-기 때문에) / 지하철 / 타다",
                [
                    "교통이 편리하기 때문에 지하철을 타요.",
                    "교통이 편리하기 때문에 지하철을 탑니다."
                ],
                "편리하기 때문에 + 지하철을 타요."
            ],
            [
                "내일 / 만나다 (định ngữ tương lai) / 친구",
                [
                    "내일 만날 친구"
                ],
                "Định ngữ tương lai: 만나다 + ㄹ → 내일 만날 친구."
            ],
            [
                "보내 주신 자료 / 잘 검토하다 (kính ngữ yêu cầu -아/어 주시기 바랍니다)",
                [
                    "보내 주신 자료를 잘 검토해 주시기 바랍니다."
                ],
                "Mẫu câu email công sở chuẩn mực: V-아/어 주시기 바랍니다."
            ]
        ],
        "translations": [
            [
                "Tôi học tiếng Hàn ở thư viện mỗi ngày.",
                [
                    "저는 매일 도서관에서 한국어를 공부해요.",
                    "저는 매일 도서관에서 한국어를 공부합니다."
                ],
                "저는 + 매일 + 도서관에서 + 한국어를 + 공부해요."
            ],
            [
                "Vì hôm qua trời mưa nhiều nên tôi đã ở nhà đọc sách.",
                [
                    "어제 비가 많이 와서 집에서 책을 읽었어요.",
                    "어제는 비가 많이 왔기 때문에 집에서 책을 읽었어요."
                ],
                "비가 많이 와서 + 집에서 + 책을 읽었어요."
            ],
            [
                "Bộ phim mà chúng tôi xem cuối tuần trước thực sự rất thú vị.",
                [
                    "지난 주말에 우리가 본 영화는 정말 재미있었어요.",
                    "지난 주말에 본 영화가 정말 재미있었어요."
                ],
                "Định ngữ quá khứ 본 영화 + 재미있었어요."
            ],
            [
                "Nhờ luyện tập đều đặn mỗi ngày nên phát âm của tôi đã tự nhiên hơn.",
                [
                    "매일 꾸준히 연습한 덕분에 발음이 자연스러워졌어요."
                ],
                "연습한 덕분에 + 발음이 + 자연스러워졌어요."
            ]
        ]
    },
    "de": {
        "langNameVi": "Tiếng Đức",
        "shortVi": "Đức",
        "auxChoices": [
            "der",
            "die",
            "das",
            "den",
            "dem",
            "des",
            "bin",
            "habe"
        ],
        "verbs": [
            [
                "Jeden Morgen ______ (trinken - ngôi ich) ich eine Tasse Kaffee zu Hause.",
                [
                    [
                        "trinke"
                    ]
                ],
                "Jeden Morgen trinke ich eine Tasse Kaffee zu Hause.",
                "Động từ đứng ở vị trí số 2 (V2) sau Jeden Morgen: trinke ich."
            ],
            [
                "Am Wochenende ______ (fahren - ngôi er) mein Bruder mit dem Zug nach München.",
                [
                    [
                        "fährt"
                    ]
                ],
                "Am Wochenende fährt mein Bruder mit dem Zug nach München.",
                "fahren đổi nguyên âm a → ä ở ngôi thứ 3 số ít: er fährt."
            ],
            [
                "Unter der Woche stehe ich immer um sechs Uhr ______ (tiền tố tách của aufstehen).",
                [
                    [
                        "auf"
                    ]
                ],
                "Unter der Woche stehe ich immer um sechs Uhr auf.",
                "Động từ tách aufstehen: stehe ở V2 và tiền tố auf ở cuối câu."
            ],
            [
                "Letztes Jahr ______ (sein / haben ở Perfekt ngôi wir) wir nach Berlin geflogen.",
                [
                    [
                        "sind"
                    ]
                ],
                "Letztes Jahr sind wir nach Berlin geflogen.",
                "fliegen là động từ di chuyển đổi vị trí → dùng trợ động từ sein (wir sind geflogen)."
            ],
            [
                "Ich habe mein Zimmer am Samstag gründlich ______ (Partizip II của aufräumen).",
                [
                    [
                        "aufgeräumt"
                    ]
                ],
                "Ich habe mein Zimmer am Samstag gründlich aufgeräumt.",
                "Partizip II của động từ tách chèn -ge- vào giữa: aufgeräumt."
            ],
            [
                "Ich lerne Deutsch, weil ich in Deutschland ______ (studieren + möchten ở ngôi ich cuối câu phụ).",
                [
                    [
                        "studieren möchte"
                    ]
                ],
                "Ich lerne Deutsch, weil ich in Deutschland studieren möchte.",
                "Trong câu phụ với weil, động từ đã chia möchte đứng ở vị trí cuối cùng."
            ],
            [
                "In diesem Werk ______ (werden - ngôi số nhiều) moderne Elektroautos produziert.",
                [
                    [
                        "werden"
                    ]
                ],
                "In diesem Werk werden moderne Elektroautos produziert.",
                "Câu bị động Vorgangspassiv hiện tại số nhiều: werden + Partizip II."
            ],
            [
                "______ (können - Konjunktiv II lịch sự ngôi Sie) Sie mir bitte kurz Bescheid geben?",
                [
                    [
                        "Könnten"
                    ]
                ],
                "Könnten Sie mir bitte kurz Bescheid geben?",
                "Yêu cầu lịch sự nơi công sở dùng Konjunktiv II: Könnten Sie..."
            ]
        ],
        "mcqs": [
            [
                "Ich suche ______ ruhigen Platz in der Bibliothek. (der Platz)",
                [
                    "ein",
                    "einen",
                    "einem",
                    "einer"
                ],
                1,
                "der Platz (giống đực) làm tân ngữ trực tiếp của suchen (Akkusativ) → einen ruhigen Platz."
            ],
            [
                "Heute Nachmittag arbeite ich drei Stunden in ______ Bibliothek. (die Bibliothek)",
                [
                    "die",
                    "der",
                    "den",
                    "dem"
                ],
                1,
                "Làm việc ở đâu (Wo? - tĩnh) đòi hỏi Dativ → die Bibliothek đổi thành in der Bibliothek."
            ],
            [
                "Der ICE fährt viel schneller ______ der Regionalbus.",
                [
                    "wie",
                    "als",
                    "denn",
                    "für"
                ],
                1,
                "So sánh hơn (schneller) luôn đi với als!"
            ],
            [
                "Das ist der Kollege, mit ______ ich an dem neuen Projekt arbeite.",
                [
                    "den",
                    "dem",
                    "der",
                    "dessen"
                ],
                1,
                "der Kollege (đực số ít) đứng sau giới từ mit (+ Dativ) → mit dem."
            ],
            [
                "______ des starken Regens kamen alle Gäste pünktlich an.",
                [
                    "Weil",
                    "Obwohl",
                    "Trotz",
                    "Während"
                ],
                2,
                "Trotz là giới từ đi với cụm danh từ cách Genitiv (des starken Regens); obwohl phải đi với mệnh đề có động từ."
            ],
            [
                "Sie nutzt jeden Tag Karteikarten, ______ sich neue Wörter besser zu merken.",
                [
                    "damit",
                    "um",
                    "ohne",
                    "weil"
                ],
                1,
                "Cùng chủ ngữ chỉ mục đích ('để mà...') → um ... zu + V nguyên mẫu."
            ],
            [
                "Nach langem Überlegen hat das Team eine wichtige Entscheidung ______.",
                [
                    "gemacht",
                    "getroffen",
                    "getan",
                    "gestellt"
                ],
                1,
                "Cụm Nomen-Verb cố định: eine Entscheidung treffen (đưa ra quyết định)."
            ],
            [
                "Je regelmäßiger man spricht, ______ sicherer wird die Aussprache.",
                [
                    "umso",
                    "desto",
                    "als",
                    "wie"
                ],
                1,
                "Cặp liên từ so sánh tỷ lệ thuận: Je ..., desto ... (hoặc umso)."
            ]
        ],
        "reorders": [
            [
                [
                    "lerne",
                    "Heute",
                    "ich",
                    "in der Bibliothek",
                    "Deutsch"
                ],
                [
                    "Heute lerne ich Deutsch in der Bibliothek.",
                    "Heute lerne ich in der Bibliothek Deutsch."
                ],
                "Quy tắc V2: Heute (1) + lerne (2) + ich (3)..."
            ],
            [
                [
                    "weil",
                    "Ich",
                    "früh ins Bett,",
                    "morgen eine Prüfung habe",
                    "gehe",
                    "ich"
                ],
                [
                    "Ich gehe früh ins Bett, weil ich morgen eine Prüfung habe."
                ],
                "Mệnh đề phụ với weil đẩy động từ chia habe xuống cuối câu."
            ],
            [
                [
                    "mit dem Zug",
                    "sind",
                    "Gestern",
                    "wir",
                    "nach Hamburg gefahren"
                ],
                [
                    "Gestern sind wir mit dem Zug nach Hamburg gefahren."
                ],
                "Khung câu Perfekt: sind ở V2 và Partizip II gefahren ở cuối câu."
            ],
            [
                [
                    "Vergiss nicht,",
                    "mitzunehmen",
                    "deinen Reisepass",
                    "zum Flughafen"
                ],
                [
                    "Vergiss nicht, deinen Reisepass zum Flughafen mitzunehmen."
                ],
                "Cấu trúc zu + Infinitiv với động từ tách: mitzunehmen đặt cuối mệnh đề."
            ]
        ],
        "rewrites": [
            [
                "Ich lerne jeden Tag neue Wörter. → (Đưa 'Jeden Tag' lên đầu câu, chú ý V2)",
                [
                    "Jeden Tag lerne ich neue Wörter."
                ],
                "Khi Jeden Tag đứng đầu câu, động từ lerne giữ vị trí 2 và chủ ngữ ich đảo ra sau động từ."
            ],
            [
                "Er kauft ein neues Fahrrad. → (Chuyển sang thì quá khứ Perfekt)",
                [
                    "Er hat ein neues Fahrrad gekauft."
                ],
                "kaufen đi với haben + Partizip II gekauft ở cuối câu."
            ],
            [
                "Das Wetter ist kalt. Trotzdem gehen wir spazieren. → (Nối câu dùng liên từ obwohl)",
                [
                    "Obwohl das Wetter kalt ist, gehen wir spazieren.",
                    "Wir gehen spazieren, obwohl das Wetter kalt ist."
                ],
                "Với obwohl đầu câu: động từ ist xuống cuối vế phụ, và vế chính bắt đầu ngay bằng động từ gehen!"
            ],
            [
                "Man baut hier ein modernes Krankenhaus. → (Chuyển sang câu bị động Vorgangspassiv)",
                [
                    "Hier wird ein modernes Krankenhaus gebaut.",
                    "Ein modernes Krankenhaus wird hier gebaut."
                ],
                "Tân ngữ thành chủ ngữ + wird + Partizip II gebaut."
            ]
        ],
        "auxFills": [
            [
                "Wir fahren jeden Morgen mit ______ U-Bahn ins Büro. (die U-Bahn)",
                [
                    [
                        "der"
                    ]
                ],
                "mit + Dativ: die U-Bahn → mit der U-Bahn."
            ],
            [
                "Leider habe ich heute ______ Zeit für ein langes Treffen. (phủ định die Zeit)",
                [
                    [
                        "keine"
                    ]
                ],
                "Phủ định danh từ không mạo từ giống cái die Zeit → keine Zeit."
            ],
            [
                "Er interessiert sich sehr ______ erneuerbare Energien.",
                [
                    [
                        "für"
                    ]
                ],
                "Động từ phản thân cố định: sich interessieren für + Akkusativ."
            ],
            [
                "Während ______ Studiums arbeitete sie als Werkstudentin. (das Studium)",
                [
                    [
                        "des"
                    ]
                ],
                "Giới từ während đòi hỏi cách Genitiv: das Studium → des Studiums."
            ]
        ],
        "errors": [
            [
                "Am Montag ich arbeite im Büro.",
                "ich arbeite",
                "arbeite ich",
                [
                    "Am Montag arbeite ich im Büro."
                ],
                "Sai quy tắc V2: sau trạng ngữ Am Montag bắt buộc phải là động từ arbeite rồi mới tới ich!"
            ],
            [
                "Gestern habe ich nach Berlin gefahren.",
                "habe",
                "bin",
                [
                    "Gestern bin ich nach Berlin gefahren."
                ],
                "fahren chỉ sự di chuyển đổi vị trí → Perfekt bắt buộc dùng trợ động từ sein (bin gefahren)."
            ],
            [
                "Ich freue mich auf das Geschenk, das ich gestern bekommen habe.",
                "auf",
                "über",
                [
                    "Ich freue mich über das Geschenk, das ich gestern bekommen habe."
                ],
                "sich freuen über dùng cho việc đã nhận/đang có; sich freuen auf chỉ dùng cho sự việc sắp tới trong tương lai!"
            ],
            [
                "Die Brücke ist vor zwei Jahren gebaut geworden.",
                "geworden",
                "worden",
                [
                    "Die Brücke ist vor zwei Jahren gebaut worden."
                ],
                "Ở thì Perfekt bị động phải dùng worden, không dùng geworden."
            ]
        ],
        "dialogue": [
            {
                "speaker": "A",
                "prompt": "Guten Tag! Wie (1) ______ du zurzeit Deutsch?",
                "ans": [
                    "lernst"
                ],
                "audio": "Guten Tag! Wie lernst du zurzeit Deutsch?",
                "explain": "Ngôi du của lernen chia thành lernst."
            },
            {
                "speaker": "B",
                "prompt": "Ich höre jeden Tag Podcasts, (2) ______ mein Hörverstehen zu verbessern.",
                "ans": [
                    "um"
                ],
                "audio": "Ich höre jeden Tag Podcasts, um mein Hörverstehen zu verbessern.",
                "explain": "Mục đích cùng chủ ngữ: um ... zu + V."
            },
            {
                "speaker": "A",
                "prompt": "Super! Und hast du dich schon an die deutschen Artikel (3) ______? (Partizip II của gewöhnen)",
                "ans": [
                    "gewöhnt"
                ],
                "audio": "Super! Und hast du dich schon an die deutschen Artikel gewöhnt?",
                "explain": "sich gewöhnen an → Partizip II là gewöhnt (tiền tố ge- có sẵn, không tách)."
            },
            {
                "speaker": "B",
                "prompt": "Ja, weil ich jedes Nomen sofort mit (4) ______ Artikel speichere! (der Artikel ở Dativ sau mit)",
                "ans": [
                    "dem"
                ],
                "audio": "Ja, weil ich jedes Nomen sofort mit dem Artikel speichere!",
                "explain": "mit + Dativ của der Artikel → mit dem Artikel."
            },
            {
                "speaker": "A",
                "prompt": "Genau richtig – Übung (5) ______ den Meister!",
                "ans": [
                    "macht"
                ],
                "audio": "Genau richtig – Übung macht den Meister!",
                "explain": "Thành ngữ kinh điển: Übung macht den Meister."
            }
        ],
        "cues": [
            [
                "Morgen / fahren / wir / mit dem Zug / nach Wien",
                [
                    "Morgen fahren wir mit dem Zug nach Wien."
                ],
                "Morgen ở vị trí 1 → fahren ở vị trí 2 → wir."
            ],
            [
                "obwohl / es / heute / regnen / gehen / ich / joggen",
                [
                    "Obwohl es heute regnet, gehe ich joggen.",
                    "Ich gehe joggen, obwohl es heute regnet."
                ],
                "Mệnh đề obwohl đưa regnet xuống cuối vế phụ."
            ],
            [
                "können (Konjunktiv II) / Sie / senden / mir / die E-Mail / ?",
                [
                    "Könnten Sie mir die E-Mail senden?",
                    "Könnten Sie mir bitte die E-Mail senden?"
                ],
                "Câu yêu cầu lịch sự với Könnten Sie..."
            ],
            [
                "je / viel / man / lesen / desto / groß / werden / der Wortschatz",
                [
                    "Je mehr man liest, desto größer wird der Wortschatz."
                ],
                "So sánh hơn của viel là mehr, của groß là größer (có Umlaut!)."
            ]
        ],
        "translations": [
            [
                "Mỗi buổi sáng tôi thức dậy lúc 6 giờ và uống một tách cà phê.",
                [
                    "Jeden Morgen stehe ich um sechs Uhr auf und trinke eine Tasse Kaffee.",
                    "Jeden Morgen stehe ich um 6 Uhr auf und trinke eine Tasse Kaffee."
                ],
                "Động từ tách aufstehen + đảo ngữ V2 sau Jeden Morgen."
            ],
            [
                "Hôm qua chúng tôi đã đi tới Berlin bằng tàu hỏa.",
                [
                    "Gestern sind wir mit dem Zug nach Berlin gefahren."
                ],
                "Perfekt với sein (sind ... gefahren) + mit dem Zug."
            ],
            [
                "Tôi học tiếng Đức mỗi ngày để năm sau làm việc tại München.",
                [
                    "Ich lerne jeden Tag Deutsch, um nächstes Jahr in München zu arbeiten."
                ],
                "Cấu trúc chỉ mục đích um ... zu arbeiten."
            ],
            [
                "Mặc dù thời tiết hôm nay lạnh, nhưng chúng tôi vẫn đi dạo trong công viên.",
                [
                    "Obwohl das Wetter heute kalt ist, gehen wir im Park spazieren."
                ],
                "Obwohl ... kalt ist, gehen wir ..."
            ]
        ]
    },
    "ja": {
        "langNameVi": "Tiếng Nhật",
        "shortVi": "Nhật",
        "auxChoices": [
            "は",
            "が",
            "を",
            "に",
            "で",
            "へ",
            "の",
            "と"
        ],
        "verbs": [
            [
                "昨日の試験はあまり ______ (難しい → phủ định quá khứ lịch sự) です。",
                [
                    [
                        "難しくなかった"
                    ]
                ],
                "昨日の試験はあまり難しくなかったです。",
                "Tính từ đuôi -い ở quá khứ phủ định: bỏ い + くなかったです."
            ],
            [
                "明日は大切な会議があるので、早く ______ (寝る → thể ない bỏ ない + なければなりません).",
                [
                    [
                        "寝なければなりません"
                    ]
                ],
                "明日は大切な会議があるので、早く寝なければなりません。",
                "寝る (nhóm II) → 寝ない → 寝なければなりません (phải đi ngủ)."
            ],
            [
                "この美術館では写真を撮っ______ (cấm đoán: 〜てはいけません) いけません。",
                [
                    [
                        "ては"
                    ]
                ],
                "この美術館では写真を撮ってはいけません。",
                "撮る chia thể て là 撮って + はいけません (không được phép)."
            ],
            [
                "毎日練習して、日本語のニュースが ______ (聞く → thể khả năng) ようになりました。",
                [
                    [
                        "聞ける"
                    ]
                ],
                "毎日練習して、日本語のニュースが聞けるようになりました。",
                "聞く đổi sang thể khả năng là 聞ける + ようになる."
            ],
            [
                "わからない言葉があったら、先輩がいつも丁寧に ______ (教える → thể て + くれます).",
                [
                    [
                        "教えてくれます"
                    ]
                ],
                "わからない言葉があったら、先輩がいつも丁寧に教えてくれます。",
                "Người khác tận tình làm cho mình → 教えてくれます."
            ],
            [
                "スピーチ大会で先生に発音を ______ (褒める → bị động quá khứ lịch sự).",
                [
                    [
                        "褒められました"
                    ]
                ],
                "スピーチ大会で先生に発音を褒められました。",
                "Được thầy khen (bị động nhóm II): 褒められました."
            ],
            [
                "先ほどお送りいただいた資料を ______ (khiêm nhường ngữ của 見る) いたしました。",
                [
                    [
                        "拝見"
                    ]
                ],
                "先ほどお送りいただいた資料を拝見いたしました。",
                "Khiêm nhường ngữ của 見る trong email công sở là 拝見いたします."
            ],
            [
                "台風が近づいているため、明日の試合は中止 ______ (する + ざるを得ない).",
                [
                    [
                        "せざるを得ない",
                        "せざるを得ません"
                    ]
                ],
                "台風が近づいているため、明日の試合は中止せざるを得ない。",
                "Ngoại lệ cực quan trọng của N2: する + ざるを得ない → せざるを得ない!"
            ]
        ],
        "mcqs": [
            [
                "週末はいつも静かな図書館 ______ 日本語を勉強します。",
                [
                    "に",
                    "で",
                    "を",
                    "へ"
                ],
                1,
                "勉強します là hành động diễn ra tại địa điểm → dùng trợ từ で."
            ],
            [
                "いすの上に白い猫が ______。",
                [
                    "あります",
                    "います",
                    "します",
                    "なります"
                ],
                1,
                "Động vật có sự sống (猫 - con mèo) bắt buộc dùng động từ tồn tại います."
            ],
            [
                "京都はとても静かで、きれい ______ 町でした。",
                [
                    "い",
                    "な",
                    "の",
                    "に"
                ],
                1,
                "きれい là tính từ đuôi -な (dù kết thúc bằng chữ い) nên bổ nghĩa cho danh từ phải có な!"
            ],
            [
                "駅に着い______、すぐ私に電話してください。",
                [
                    "と",
                    "たら",
                    "ば",
                    "なら"
                ],
                1,
                "Vế sau là câu yêu cầu (〜てください) nên bắt buộc dùng 〜たら (着いたら), không dùng と."
            ],
            [
                "大切な約束を忘れない ______、手帳にメモしておきます。",
                [
                    "ために",
                    "ように",
                    "ことに",
                    "ものに"
                ],
                1,
                "Trước đó là dạng phủ định V-ない (trạng thái không ý chí) → bắt buộc đi với ように!"
            ],
            [
                "電車が遅れた ______、朝の会議に遅刻してしまった。",
                [
                    "おかげで",
                    "せいで",
                    "ために",
                    "ように"
                ],
                1,
                "Kết quả đáng tiếc/tiêu cực (trễ cuộc họp) → dùng せいで."
            ],
            [
                "社長はただいま会議室に ______。",
                [
                    "参ります",
                    "いらっしゃいます",
                    "おります",
                    "拝見します"
                ],
                1,
                "Tôn kính ngữ của います dùng cho Giám đốc (社長) là いらっしゃいます."
            ],
            [
                "この新しい辞書はとても使いやすくて ______ そうですね。（いい + そうだ）",
                [
                    "いい",
                    "よさ",
                    "よく",
                    "よい"
                ],
                1,
                "いい khi ghép với そうだ (trông có vẻ) biến đổi thành よさそうだ!"
            ]
        ],
        "reorders": [
            [
                [
                    "毎朝",
                    "会社へ行きます",
                    "電車で",
                    "七時に起きて、"
                ],
                [
                    "毎朝七時に起きて、電車で会社へ行きます。"
                ],
                "Thời gian + に起きて + Phương tiện + で + Đích + へ行きます."
            ],
            [
                [
                    "話せる",
                    "毎日練習して、",
                    "ようになりました",
                    "自然な日本語が"
                ],
                [
                    "毎日練習して、自然な日本語が話せるようになりました。"
                ],
                "Thể khả năng (話せる) đi với trợ từ が + ようになりました."
            ],
            [
                [
                    "忘れないように、",
                    "メモして",
                    "おきます",
                    "ノートに"
                ],
                [
                    "忘れないように、ノートにメモしておきます。"
                ],
                "Mục đích V-ないように + Nに + V-ておきます (làm sẵn)."
            ],
            [
                [
                    "前回の反省を",
                    "計画を",
                    "踏まえて、",
                    "見直しました"
                ],
                [
                    "前回の反省を踏まえて、計画を見直しました。"
                ],
                "N + を踏まえて (dựa trên cơ sở...) + V."
            ]
        ],
        "rewrites": [
            [
                "昨日の天気はいいです。 → (Chuyển sang thì quá khứ lịch sự)",
                [
                    "昨日の天気はよかったです。"
                ],
                "いい đổi về gốc よい khi chia quá khứ → よかったです."
            ],
            [
                "日本語の新聞を読みます。 → (Đổi sang thể khả năng lịch sự: có thể đọc báo tiếng Nhật)",
                [
                    "日本語の新聞が読めます。",
                    "日本語の新聞を読めます。"
                ],
                "読む đổi cột u → e thành 読めます (thường đổi を → が)."
            ],
            [
                "先生が私の作文を褒めました。 → (Viết lại từ góc nhìn 'Tôi được thầy khen' dùng thể bị động)",
                [
                    "私は先生に作文を褒められました。"
                ],
                "Chủ thể tôi (私は) + tác nhân (先生に) + 作文を褒められました."
            ],
            [
                "資料を見ました。 → (Đổi sang Khiêm nhường ngữ trang trọng trong email gửi khách hàng)",
                [
                    "資料を拝見いたしました。",
                    "資料を拝見しました。"
                ],
                "見る → Khiêm nhường ngữ 拝見いたしました / 拝見しました."
            ]
        ],
        "auxFills": [
            [
                "私は日本の伝統文化 ______ とても興味があります。",
                [
                    [
                        "に"
                    ]
                ],
                "Cụm cố định: 〜に興味がある (có hứng thú với...)."
            ],
            [
                "日本の生活にも少しずつ慣れて ______。（なれる + てくる lịch sự）",
                [
                    [
                        "きました"
                    ]
                ],
                "〜てきました diễn tả quá trình thay đổi kéo dài tới hiện tại."
            ],
            [
                "大雨にも ______、コンサートは予定通り開催された。",
                [
                    [
                        "かかわらず"
                    ]
                ],
                "〜にもかかわらず (mặc dù, bất chấp)."
            ],
            [
                "今回の合格は、毎日の努力の結果に ______ ならない。",
                [
                    [
                        "ほか"
                    ]
                ],
                "〜にほかならない (không gì khác chính là...)."
            ]
        ],
        "errors": [
            [
                "私は日本語をわかります。",
                "日本語を",
                "日本語が",
                [
                    "私は日本語がわかります。"
                ],
                "わかる (hiểu) luôn đi với trợ từ が, không dùng trợ từ を!"
            ],
            [
                "一緒に駅まで行いてもいいですか。",
                "行いて",
                "行って",
                [
                    "一緒に駅まで行ってもいいですか。"
                ],
                "行く là ngoại lệ chia thể て: phải chia thành 行って (không phải 行いて)!"
            ],
            [
                "日本語が話せるために、毎日シャドーイングをしています。",
                "ために",
                "ように",
                [
                    "日本語が話せるように、毎日シャドーイングをしています。"
                ],
                "Sau động từ thể khả năng (話せる) bắt buộc dùng ように, không dùng ために!"
            ],
            [
                "計画を変更しざるを得ない。",
                "しざる",
                "せざる",
                [
                    "計画を変更せざるを得ない。"
                ],
                "Động từ する khi ghép với ざるを得ない bắt buộc là せざるを得ない!"
            ]
        ],
        "dialogue": [
            {
                "speaker": "A",
                "prompt": "田中さん、東京での一人暮らしにはもう (1) ______ か。（慣れる → quá khứ lịch sự / trạng thái）",
                "ans": [
                    "慣れました"
                ],
                "audio": "田中さん、東京での一人暮らしにはもう慣れましたか。",
                "explain": "〜に慣れましたか (Bạn đã quen với... chưa?)."
            },
            {
                "speaker": "B",
                "prompt": "はい、近所の方がとても親切に教えて (2) ______ おかげで、すぐ慣れました。",
                "ans": [
                    "くれた",
                    "くださった"
                ],
                "audio": "はい、近所の方がとても親切に教えてくれたおかげで、すぐ慣れました。",
                "explain": "教えてくれたおかげで (nhờ hàng xóm tận tình chỉ giúp)."
            },
            {
                "speaker": "A",
                "prompt": "それはよかったですね！今度の週末、京都へ紅葉を見に行き (3) ______ か。（rủ rê lịch sự）",
                "ans": [
                    "ません"
                ],
                "audio": "それはよかったですね！今度の週末、京都へ紅葉を見に行きませんか。",
                "explain": "Rủ rê lịch sự: V-ませんか (行きませんか)."
            },
            {
                "speaker": "B",
                "prompt": "ぜひ行きたいです！新幹線の切符は早めに予約して (4) ______ ほうがいいですね。（おく → thể た）",
                "ans": [
                    "おいた"
                ],
                "audio": "ぜひ行きたいです！新幹線の切符は早めに予約しておいたほうがいいですね。",
                "explain": "Chuẩn bị sẵn + lời khuyên: V-ておいたほうがいい."
            },
            {
                "speaker": "A",
                "prompt": "そうですね。では、今夜スケジュールを確認して連絡しますね！",
                "ans": [
                    "連絡",
                    "確認"
                ],
                "audio": "そうですね。では、今夜スケジュールを確認して連絡しますね！",
                "explain": "確認して連絡します."
            }
        ],
        "cues": [
            [
                "毎朝 / 十五分 / 日本語の本 / 読む / 習慣",
                [
                    "毎朝十五分日本語の本を読む習慣があります。",
                    "毎朝十五分日本語の本を読む習慣をつけています。"
                ],
                "V(thể từ điển) + 習慣 (thói quen làm gì)."
            ],
            [
                "駅 / 着く (〜たら) / 連絡する / ください",
                [
                    "駅に着いたら、連絡してください。"
                ],
                "着いたら、連絡してください。"
            ],
            [
                "忘れる (〜ないように) / 手帳 / 書く (〜ておく)",
                [
                    "忘れないように、手帳に書いておきます。"
                ],
                "忘れないように + 書いておきます。"
            ],
            [
                "お送る (お送りいただいた) / 資料 / 拝見する (〜いたしました)",
                [
                    "お送りいただいた資料を拝見いたしました。"
                ],
                "Câu kính ngữ thương mại chuẩn mực trong email Nhật."
            ]
        ],
        "translations": [
            [
                "Mỗi sáng tôi thức dậy lúc 6 giờ và đi làm bằng tàu điện.",
                [
                    "毎朝六時に起きて、電車で会社へ行きます。",
                    "私は毎朝六時に起きて、電車で仕事に行きます。"
                ],
                "六時に起きて + 電車で + 会社へ行きます。"
            ],
            [
                "Vì ngày mai có kỳ thi quan trọng nên tối nay tôi phải ôn bài.",
                [
                    "明日は大切な試験があるので、今夜は復習しなければなりません。"
                ],
                "試験があるので + 復習しなければなりません。"
            ],
            [
                "Nhờ luyện tập mỗi ngày nên tôi đã có thể nói tiếng Nhật tự nhiên hơn.",
                [
                    "毎日練習したおかげで、自然な日本語が話せるようになりました。"
                ],
                "おかげで + 話せるようになりました。"
            ],
            [
                "Mặc dù trời mưa to, sự kiện vẫn được tổ chức đúng như dự kiến.",
                [
                    "大雨にもかかわらず、イベントは予定通り開催されました。",
                    "大雨にもかかわらず、イベントは予定通り行われました。"
                ],
                "大雨にもかかわらず + 予定通り開催されました。"
            ]
        ]
    }
};

  function rotateSlice(arr, seed, count) {
    if (!Array.isArray(arr) || arr.length === 0) return [];
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(arr[(seed + i) % arr.length]);
    }
    return out;
  }

  function detectTopicLang(topicId = '') {
    const prefix = String(topicId || '').split('_')[0].toLowerCase();
    if (['zh', 'ko', 'de', 'ja'].includes(prefix)) return prefix;
    return 'en';
  }

  const EN_TOPIC_BLUEPRINT_FAMILY = Object.freeze({
    en_a1_01_be_pronouns: 'en_a1_present_simple',
    en_a1_02_object_pronouns: 'en_a1_present_simple',
    en_a1_03_nouns_plurals: 'en_a1_there_modals',
    en_a1_04_countable_uncountable: 'en_a1_there_modals',
    en_a1_05_possessives: 'en_a1_present_simple',
    en_a1_06_demonstratives: 'en_a1_there_modals',
    en_a1_07_articles: 'en_a1_there_modals',
    en_a1_08_quantifiers: 'en_a1_there_modals',
    en_a1_09_adj_adv: 'en_a1_present_simple',
    en_a1_10_adverbs_frequency: 'en_a1_present_simple',
    en_a1_11_prepositions: 'en_a1_there_modals',
    en_a1_13_like_ving: 'en_a2_used_to',
    en_a1_15_word_order: 'en_a1_present_simple',
    en_a1_16_negatives_questions: 'en_a1_present_simple',
    en_a1_17_wh_questions: 'en_a1_present_simple',
    en_a1_19_can_could_imperatives: 'en_a1_there_modals',
    en_a2_past_continuous: 'en_a2_past_simple',
    en_a2_gerunds_infinitives: 'en_a2_used_to',
    en_a2_modals_obligation: 'en_a1_there_modals',
    en_b1_present_perfect_cont: 'en_b1_present_perfect',
    en_b1_passive_voice: 'en_b1_present_perfect',
    en_b1_past_perfect: 'en_b1_present_perfect',
    en_b2_future_cont_perfect: 'en_a2_future_comparison',
    en_b2_third_conditional_wish: 'en_b2_conditionals_subjunctive',
    en_b2_modals_deduction: 'en_b2_conditionals_subjunctive',
    en_b2_causative_have_get: 'en_b2_participle',
    en_b2_contrast_connectors: 'en_b2_participle',
    en_c1_cleft_emphasis: 'en_b2_inversion',
    en_c2_nominalization_hedging: 'en_b2_participle',
    en_c2_advanced_ellipsis_substitution: 'en_b2_inversion',
    en_c2_discourse_fronting: 'en_b2_inversion',
    en_c2_idiomatic_academic_register: 'en_b2_conditionals_subjunctive'
  });

  function resolveEnglishBlueprint(topicId) {
    const mapped = EN_TOPIC_BLUEPRINT_FAMILY[topicId] || topicId;
    return TOPIC_BLUEPRINTS[mapped] || TOPIC_BLUEPRINTS.en_a1_present_simple;
  }

  function lookupTopicFromCurriculum(topicId, langId) {
    const curr = root.TeleCore?.GrammarHub?.GRAMMAR_CURRICULUM?.[langId];
    if (!curr || !Array.isArray(curr.topics)) return null;
    return curr.topics.find((t) => t.id === topicId) || null;
  }

  /**
   * Builds a complete 9-section structured exam for any topic in any of the 5 languages (en, zh, ko, de, ja),
   * strictly isolated to that language (zero cross-language leakage!).
   */
  function buildStructuredExam(topicId, level = 1, examNumber = 1, isCustomGenerated = false) {
    const examLang = detectTopicLang(topicId);
    if (examLang === 'en' && topicId === 'en_a1_present_simple' && level === 1 && examNumber === 1 && !isCustomGenerated) {
      return { ...PRESENT_SIMPLE_EXAM_1_EXACT, lang: 'en' };
    }

    const topicHash = Array.from(String(topicId || '')).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const seed = (topicHash % 11) + (level - 1) * 3 + (examNumber - 1) * 2 + (isCustomGenerated ? Math.floor(Date.now() / 1000) % 17 : 0);

    const levelNames = {
      1: 'Cấp độ 1: Cơ bản (Nắm chắc công thức & Nhận biết)',
      2: 'Cấp độ 2: Vận dụng (Biến đổi câu & Phản xạ ngữ cảnh)',
      3: 'Cấp độ 3: Nâng cao & Thực chiến (Bẫy ngữ pháp, Hội thoại & Viết dịch)'
    };

    let examTitleBase = '';
    let auxChoices = [];
    let verbPool = [];
    let mcqPool = [];
    let reorderPool = [];
    let rewritePool = [];
    let auxPool = [];
    let errPool = [];
    let dlgSrc = [];
    let cuePool = [];
    let transPool = [];
    let langShortVi = 'Anh';
    let langFullVi = 'Tiếng Anh';

    if (examLang === 'en') {
      const bp = resolveEnglishBlueprint(topicId);
      const auxBp = TOPIC_BLUEPRINTS.en_a1_present_simple;
      const currTopic = lookupTopicFromCurriculum(topicId, 'en');
      examTitleBase = currTopic?.title || bp.title;
      auxChoices = bp.auxChoices;
      const topicDrills = (currTopic?.drills || []).map((dr) => [dr.q, [[dr.ans]], dr.ans, dr.explain]);
      const topicTrans = (currTopic?.examples || []).map((ex) => [ex.vi, [ex.target], `Áp dụng chuẩn công thức «${examTitleBase}».`]);
      const topicErr = (currTopic?.wrongExample && currTopic?.rightExample)
        ? [[currTopic.wrongExample, currTopic.wrongExample, currTopic.rightExample, [currTopic.rightExample], currTopic.mistakeVi || 'Chuẩn hóa cấu trúc.']]
        : [];
      verbPool = [...topicDrills, ...(bp.verbs.length >= 6 ? bp.verbs : [...bp.verbs, ...auxBp.verbs])];
      mcqPool = bp.mcqs.length >= 5 ? bp.mcqs : [...bp.mcqs, ...auxBp.mcqs];
      reorderPool = bp.reorders.length >= 4 ? bp.reorders : [...bp.reorders, ...auxBp.reorders];
      rewritePool = bp.rewrites.length >= 4 ? bp.rewrites : [...bp.rewrites, ...auxBp.rewrites];
      auxPool = bp.auxFills.length >= 4 ? bp.auxFills : [...bp.auxFills, ...auxBp.auxFills];
      errPool = [...topicErr, ...(bp.errors.length >= 4 ? bp.errors : [...bp.errors, ...auxBp.errors])];
      dlgSrc = bp.dialogue || auxBp.dialogue;
      cuePool = bp.cues.length >= 4 ? bp.cues : [...bp.cues, ...auxBp.cues];
      transPool = [...topicTrans, ...(bp.translations.length >= 4 ? bp.translations : [...bp.translations, ...auxBp.translations])];
    } else {
      const pool = MULTILANG_EXAM_POOLS[examLang];
      const currTopic = lookupTopicFromCurriculum(topicId, examLang);
      langShortVi = pool.shortVi;
      langFullVi = pool.langNameVi;
      examTitleBase = currTopic?.title || `Ngữ pháp ${langFullVi} trọng tâm`;
      auxChoices = pool.auxChoices;

      // Prepend topic-specific drills & examples right at the front of the exam so each topic feels custom-tailored!
      const topicDrillsAsVerbs = (currTopic?.drills || []).map((dr) => [
        dr.q,
        [[dr.ans]],
        dr.ans,
        dr.explain
      ]);
      const topicExamplesAsTrans = (currTopic?.examples || []).map((ex) => [
        ex.vi,
        [ex.target],
        `Áp dụng công thức chuyên đề «${currTopic?.title || ''}»: ${currTopic?.formula || ''}`
      ]);

      verbPool = [...topicDrillsAsVerbs, ...pool.verbs];
      mcqPool = pool.mcqs;
      reorderPool = pool.reorders;
      rewritePool = pool.rewrites;
      auxPool = pool.auxFills;
      errPool = pool.errors;
      dlgSrc = pool.dialogue;
      cuePool = pool.cues;
      transPool = [...topicExamplesAsTrans, ...pool.translations];
    }

    const vCount = level === 1 ? 6 : level === 2 ? 6 : 8;
    const mCount = level === 1 ? 5 : 6;
    const rCount = 4;
    const rwCount = 4;
    const axCount = 4;
    const erCount = 4;
    const cuCount = 4;
    const trCount = 4;

    const sec1Items = rotateSlice(verbPool, seed, Math.min(vCount, verbPool.length)).map((v, idx) => ({
      id: `s1_${idx + 1}`,
      prompt: v[0],
      blanks: v[1].filter((b) => b.length > 0 && b[0] !== ''),
      fullAudio: v[2],
      explain: v[3]
    }));

    const sec2Items = rotateSlice(mcqPool, seed + 1, Math.min(mCount, mcqPool.length)).map((m, idx) => ({
      id: `s2_${idx + 1}`,
      prompt: m[0],
      options: m[1],
      answerIndex: m[2],
      fullAudio: m[0].replace(/_{2,}/, m[1][m[2]]),
      explain: m[3]
    }));

    const sec3Items = rotateSlice(reorderPool, seed + 2, Math.min(rCount, reorderPool.length)).map((r, idx) => ({
      id: `s3_${idx + 1}`,
      tokens: r[0],
      answers: r[1],
      fullAudio: r[1][0],
      explain: r[2]
    }));

    const sec4Items = rotateSlice(rewritePool, seed + 3, Math.min(rwCount, rewritePool.length)).map((rw, idx) => ({
      id: `s4_${idx + 1}`,
      prompt: rw[0],
      answers: rw[1],
      fullAudio: rw[1][0],
      explain: rw[2]
    }));

    const sec5Items = rotateSlice(auxPool, seed + 4, Math.min(axCount, auxPool.length)).map((ax, idx) => ({
      id: `s5_${idx + 1}`,
      prompt: ax[0],
      blanks: ax[1],
      fullAudio: ax[0].replace(/_{2,}/, ax[1][0][0]),
      explain: ax[2]
    }));

    const sec6Items = rotateSlice(errPool, seed + 5, Math.min(erCount, errPool.length)).map((er, idx) => ({
      id: `s6_${idx + 1}`,
      prompt: er[0],
      wrongToken: er[1],
      rightToken: er[2],
      answers: er[3],
      fullAudio: er[3][0],
      explain: er[4]
    }));

    const sec7Items = dlgSrc.map((d, idx) => ({
      id: `s7_${idx + 1}`,
      speaker: d.speaker,
      prompt: d.prompt,
      blanks: [d.ans],
      fullAudio: d.audio,
      explain: d.explain
    }));
    const sec7Turns = dlgSrc.map((d) => ({
      speaker: d.speaker,
      gender: d.speaker === 'A' ? 'male' : 'female',
      text: d.audio
    }));

    const sec8Items = rotateSlice(cuePool, seed + 6, Math.min(cuCount, cuePool.length)).map((cu, idx) => ({
      id: `s8_${idx + 1}`,
      prompt: cu[0],
      answers: cu[1],
      fullAudio: cu[1][0],
      explain: cu[2]
    }));

    const sec9Items = rotateSlice(transPool, seed + 7, Math.min(trCount, transPool.length)).map((tr, idx) => ({
      id: `s9_${idx + 1}`,
      prompt: tr[0],
      answers: tr[1],
      fullAudio: tr[1][0],
      explain: tr[2]
    }));

    const sections = [
      { id: 'sec_1', num: 1, type: 'verb_fill', title: `Bài 1. Hoàn thành dạng từ & cấu trúc trọng tâm (${sec1Items.length} câu)`, instruction: `Điền từ hoặc chia dạng thức ${langFullVi} chuẩn xác theo ngữ cảnh câu.`, items: sec1Items },
      { id: 'sec_2', num: 2, type: 'mcq', title: `Bài 2. Chọn đáp án đúng A, B, C, D (${sec2Items.length} câu)`, instruction: 'Chọn phương án chính xác nhất để hoàn thành câu.', items: sec2Items },
      { id: 'sec_3', num: 3, type: 'reorder', title: `Bài 3. Sắp xếp từ thành câu hoàn chỉnh (${sec3Items.length} câu)`, instruction: 'Bấm vào thẻ từ (Word Chips) hoặc gõ trực tiếp để tạo câu đúng trật tự ngữ pháp.', items: sec3Items },
      { id: 'sec_4', num: 4, type: 'rewrite', title: `Bài 4. Biến đổi & viết lại câu theo yêu cầu (${sec4Items.length} câu)`, instruction: 'Biến đổi câu theo gợi ý sao cho giữ đúng ý nghĩa và cấu trúc yêu cầu.', items: sec4Items },
      { id: 'sec_5', num: 5, type: 'aux_fill', title: `Bài 5. Điền Trợ từ / Hư từ / Mạo từ trọng tâm (${sec5Items.length} câu)`, instruction: 'Chọn nhanh thẻ gợi ý hoặc tự điền từ phù hợp vào chỗ trống.', choices: auxChoices, items: sec5Items },
      { id: 'sec_6', num: 6, type: 'error_fix', title: `Bài 6. Tìm và sửa lỗi sai thường gặp (${sec6Items.length} câu)`, instruction: 'Viết lại nguyên câu đúng HOẶC ghi "từ sai -> từ đúng".', items: sec6Items },
      { id: 'sec_7', num: 7, type: 'dialogue', title: `Bài 7. Hoàn thành hội thoại thực tế (${sec7Items.length} câu)`, instruction: `Điền từ còn thiếu và bấm Nghe hội thoại phân vai Nam – Nữ bản ngữ (${langFullVi}).`, dialogueAudioTurns: sec7Turns, items: sec7Items },
      { id: 'sec_8', num: 8, type: 'cue_build', title: `Bài 8. Dựng câu hoàn chỉnh từ từ khóa (${sec8Items.length} câu)`, instruction: `Viết câu ${langFullVi} hoàn chỉnh dựa trên các từ khóa gợi ý.`, items: sec8Items },
      { id: 'sec_9', num: 9, type: 'translate_vi_en', title: `Bài 9. Dịch Việt – ${langShortVi} ứng dụng (${sec9Items.length} câu)`, instruction: `Dịch các câu tiếng Việt sau sang ${langFullVi} tự nhiên, chuẩn ngữ pháp.`, items: sec9Items }
    ];

    const totalQuestions = sections.reduce((acc, s) => acc + s.items.length, 0);
    const id = isCustomGenerated
      ? `${topicId}_l${level}_gen_${Date.now()}`
      : `${topicId}_l${level}_e${examNumber}`;

    return {
      id,
      lang: examLang,
      topicId,
      level,
      examNumber,
      isGenerated: Boolean(isCustomGenerated),
      durationMinutes: 45,
      title: `ĐỀ ${examNumber}${isCustomGenerated ? ' (MỞ RỘNG)' : ''} – ${examTitleBase.toUpperCase()}`,
      subtitle: `${levelNames[level] || levelNames[1]} • Chuẩn 9 dạng bài ${langFullVi} thực chiến`,
      totalQuestions,
      sections
    };
  }

  function getTopicExamsByLevel(topicId, customExamsList = []) {
    const levels = { 1: [], 2: [], 3: [] };
    for (const lvl of [1, 2, 3]) {
      for (const eNum of [1, 2, 3]) {
        levels[lvl].push(buildStructuredExam(topicId, lvl, eNum, false));
      }
    }
    if (Array.isArray(customExamsList)) {
      for (const ce of customExamsList) {
        if (ce && ce.level && levels[ce.level]) {
          levels[ce.level].push(ce);
        }
      }
    }
    return levels;
  }

  function getExamById(examId, topicId = '', customExamsList = []) {
    if (examId === PRESENT_SIMPLE_EXAM_1_EXACT.id) return PRESENT_SIMPLE_EXAM_1_EXACT;
    if (Array.isArray(customExamsList)) {
      const foundCustom = customExamsList.find((x) => x && x.id === examId);
      if (foundCustom) return foundCustom;
    }
    const m = String(examId || '').match(/^(.+)_l([123])_e(\d+)$/);
    if (m) {
      return buildStructuredExam(m[1], Number(m[2]), Number(m[3]), false);
    }
    return buildStructuredExam(topicId || 'en_a1_present_simple', 1, 1, false);
  }

  // ============================================================================
  // PHÂN HỆ 4: 20-QUESTION PLACEMENT TEST (5 ZONES × 4 FORMATS),
  // 20-QUESTION TOPIC OUTPUT EXAM, 20-QUESTION TIER FINAL EXAM,
  // 10-QUESTION DISCIPLINE DRILL & 20-QUESTION 3-DAY PERIODIC RECALL QUIZ
  // ============================================================================
  const PLACEMENT_BANKS_5ZONES = {
    en: [
      {
        zone: 1, label: 'Vùng 1 · Nền tảng A1 (Mất gốc → Sơ cấp)',
        items: [
          { id: 'pl_en_1_1', qType: 'verb_fill', prompt: 'My older sister (work) __________ as a nurse in Hai Phong.', blanks: [['works']], fullAudio: 'My older sister works as a nurse in Hai Phong.', explain: 'Chủ ngữ ngôi thứ 3 số ít "My older sister" ở Hiện tại đơn thêm -s → works.' },
          { id: 'pl_en_1_2', qType: 'error_fix', prompt: 'I am agree with your study plan.', wrongToken: 'am agree', rightToken: 'agree', altWrong: 'am', altRight: '', answers: ['I agree with your study plan.'], fullAudio: 'I agree with your study plan.', explain: '"agree" là động từ thường, không dùng "am" đứng trước: am agree → agree.' },
          { id: 'pl_en_1_3', qType: 'reorder', tokens: ['usually', 'reads', 'She', 'before bedtime.', 'books'], answers: ['She usually reads books before bedtime.'], fullAudio: 'She usually reads books before bedtime.', explain: 'Trạng từ tần suất "usually" đứng trước động từ thường "reads".' },
          { id: 'pl_en_1_4', qType: 'mcq', prompt: '______ there any quiet cafes near the central library?', options: ['Is', 'Are', 'Have', 'Do'], answerIndex: 1, fullAudio: 'Are there any quiet cafes near the central library?', explain: 'Danh từ số nhiều "quiet cafes" trong câu hỏi tồn tại dùng "Are there...?".' }
        ]
      },
      {
        zone: 2, label: 'Vùng 2 · Sơ cấp A2 (Quá khứ, Tương lai & Thói quen)',
        items: [
          { id: 'pl_en_2_1', qType: 'verb_fill', prompt: 'It took him a month to get used to (wake) __________ up at 5:30 AM.', blanks: [['waking']], fullAudio: 'It took him a month to get used to waking up at 5:30 AM.', explain: 'Cấu trúc "get used to + V-ing" (dần quen với việc gì) → waking.' },
          { id: 'pl_en_2_2', qType: 'error_fix', prompt: 'We did not went to the museum last Sunday.', wrongToken: 'went', rightToken: 'go', answers: ['We did not go to the museum last Sunday.', "We didn't go to the museum last Sunday."], fullAudio: 'We did not go to the museum last Sunday.', explain: 'Sau trợ động từ quá khứ "did not", động từ trả về nguyên mẫu: went → go.' },
          { id: 'pl_en_2_3', qType: 'reorder', tokens: ['more effective', 'than', 'Daily practice', 'is', 'cramming.'], answers: ['Daily practice is more effective than cramming.'], fullAudio: 'Daily practice is more effective than cramming.', explain: 'So sánh hơn với tính từ dài: is more effective than.' },
          { id: 'pl_en_2_4', qType: 'mcq', prompt: 'Look at those heavy black clouds! It ______ any minute now.', options: ['rains', 'rained', 'is going to rain', 'used to rain'], answerIndex: 2, fullAudio: 'Look at those heavy black clouds! It is going to rain any minute now.', explain: 'Dự đoán tương lai gần có dấu hiệu rõ rệt trước mắt → be going to + V.' }
        ]
      },
      {
        zone: 3, label: 'Vùng 3 · Trung cấp B1 (Hoàn thành, Điều kiện & Mệnh đề quan hệ)',
        items: [
          { id: 'pl_en_3_1', qType: 'verb_fill', prompt: 'She (complete) __________ twelve bilingual chapters since last month.', blanks: [['has completed']], fullAudio: 'She has completed twelve bilingual chapters since last month.', explain: 'Có "since last month" → Hiện tại hoàn thành với chủ ngữ "She": has completed.' },
          { id: 'pl_en_3_2', qType: 'error_fix', prompt: 'If you will review vocabulary daily, you will remember it longer.', wrongToken: 'will review', rightToken: 'review', answers: ['If you review vocabulary daily, you will remember it longer.'], fullAudio: 'If you review vocabulary daily, you will remember it longer.', explain: 'Mệnh đề If trong câu điều kiện loại 1 chia Hiện tại đơn, không dùng will: will review → review.' },
          { id: 'pl_en_3_3', qType: 'reorder', tokens: ['who', 'consistent', 'Learners', 'stay', 'make fast progress.'], answers: ['Learners who stay consistent make fast progress.'], fullAudio: 'Learners who stay consistent make fast progress.', explain: 'Mệnh đề quan hệ "who stay consistent" bổ nghĩa ngay sau danh từ chỉ người "Learners".' },
          { id: 'pl_en_3_4', qType: 'mcq', prompt: 'My mentor told ______ that active recall was far better than passive rereading.', options: ['to me', 'me', 'I', 'with me'], answerIndex: 1, fullAudio: 'My mentor told me that active recall was far better than passive rereading.', explain: 'Động từ "told" đi trực tiếp với tân ngữ chỉ người không có "to" → told me.' }
        ]
      },
      {
        zone: 4, label: 'Vùng 4 · Trung – Cao cấp B2 (Đảo ngữ & Phân từ rút gọn)',
        items: [
          { id: 'pl_en_4_1', qType: 'verb_fill', prompt: '(Exhaust) __________ after the ten-hour flight, Minh went straight to sleep.', blanks: [['Exhausted']], fullAudio: 'Exhausted after the ten-hour flight, Minh went straight to sleep.', explain: 'Rút gọn mệnh đề cùng chủ ngữ mang nghĩa bị động (bị làm cho kiệt sức) → dùng V3/ed: Exhausted.' },
          { id: 'pl_en_4_2', qType: 'error_fix', prompt: 'Not only she speaks English fluently, but she also writes German well.', wrongToken: 'she speaks', rightToken: 'does she speak', answers: ['Not only does she speak English fluently, but she also writes German well.'], fullAudio: 'Not only does she speak English fluently, but she also writes German well.', explain: '"Not only" đứng đầu câu bắt buộc đảo trợ động từ: she speaks → does she speak.' },
          { id: 'pl_en_4_3', qType: 'reorder', tokens: ['Having finished', 'the report,', 'for a walk.', 'she', 'went out'], answers: ['Having finished the report, she went out for a walk.'], fullAudio: 'Having finished the report, she went out for a walk.', explain: 'Having + V3/ed nhấn mạnh hành động hoàn tất trước hành động chính.' },
          { id: 'pl_en_4_4', qType: 'mcq', prompt: '______ the heavy storm, all international flights departed on schedule.', options: ['Although', 'Despite', 'Because', 'Even though'], answerIndex: 1, fullAudio: 'Despite the heavy storm, all international flights departed on schedule.', explain: 'Theo sau là cụm danh từ "the heavy storm" (không phải mệnh đề S+V) → dùng Despite.' }
        ]
      },
      {
        zone: 5, label: 'Vùng 5 · Cao cấp C1 (Giả định thức & Điều kiện hỗn hợp)',
        items: [
          { id: 'pl_en_5_1', qType: 'verb_fill', prompt: 'The committee insisted that the security patch (be) __________ deployed immediately.', blanks: [['be', 'should be']], fullAudio: 'The committee insisted that the security patch be deployed immediately.', explain: 'Giả định thức bị động sau "insisted that": dùng "be" nguyên mẫu cho mọi ngôi.' },
          { id: 'pl_en_5_2', qType: 'error_fix', prompt: 'It is high time we take strict discipline seriously.', wrongToken: 'take', rightToken: 'took', answers: ['It is high time we took strict discipline seriously.'], fullAudio: 'It is high time we took strict discipline seriously.', explain: 'Sau "It is high time + S", động từ chia ở hình thức quá khứ giả định: take → took.' },
          { id: 'pl_en_5_3', qType: 'reorder', tokens: ['Had I known', 'earlier,', 'I would have', 'joined', 'the course.'], answers: ['Had I known earlier, I would have joined the course.'], fullAudio: 'Had I known earlier, I would have joined the course.', explain: 'Đảo ngữ câu điều kiện loại 3: Had + S + V3, S + would have + V3.' },
          { id: 'pl_en_5_4', qType: 'mcq', prompt: 'If he had accepted that Berlin offer in 2024, he ______ in Germany right now.', options: ['would work', 'would be working', 'worked', 'will work'], answerIndex: 1, fullAudio: 'If he had accepted that Berlin offer in 2024, he would be working in Germany right now.', explain: 'Điều kiện hỗn hợp (Giả thiết trái quá khứ → Kết quả hiện tại "right now") → would be working.' }
        ]
      }
    ],
    zh: [
      {
        zone: 1, label: 'Vùng 1 · Nền tảng HSK 1 (Trật tự câu, Lượng từ & 不/没)',
        items: [
          { id: 'pl_zh_1_1', qType: 'verb_fill', prompt: 'Điền phó từ phủ định đúng: 我昨天晚上 ______ 看电影。', blanks: [['没', '没有']], fullAudio: '我昨天晚上没看电影。', explain: 'Phủ định sự việc trong quá khứ (昨天晚上) bắt buộc dùng 没 / 没有.' },
          { id: 'pl_zh_1_2', qType: 'error_fix', prompt: '他今天很忙，他是很累。', wrongToken: '是很累', rightToken: '很累', answers: ['他今天很忙，他很累。'], fullAudio: '他今天很忙，他很累。', explain: 'Trước tính từ tiếng Trung dùng phó từ mức độ 很, KHÔNG dùng động từ 是: 是很累 → 很累.' },
          { id: 'pl_zh_1_3', qType: 'reorder', tokens: ['我', '每天早上', '在家', '吃早饭。'], answers: ['我每天早上在家吃早饭。', '每天早上我在家吃早饭。'], fullAudio: '我每天早上在家吃早饭。', explain: 'Trật tự chuẩn: Chủ ngữ + Thời gian + 在 + Địa điểm + Động từ.' },
          { id: 'pl_zh_1_4', qType: 'mcq', prompt: '桌子上放着两 ______ 汉语词典。', options: ['个', '本', '张', '件'], answerIndex: 1, fullAudio: '桌子上放着两本汉语词典。', explain: 'Sách, từ điển dùng lượng từ chuyên biệt 本 (běn).' }
        ]
      },
      {
        zone: 2, label: 'Vùng 2 · Sơ cấp HSK 2–3 (了/过/着, So sánh 比 & Câu chữ 把)',
        items: [
          { id: 'pl_zh_2_1', qType: 'verb_fill', prompt: 'Điền trợ từ trải nghiệm: 你以前去 ______ 北京吗？', blanks: [['过']], fullAudio: '你以前去过北京吗？', explain: 'Hỏi trải nghiệm đã từng xảy ra trong quá khứ (以前…吗) dùng trợ từ 过.' },
          { id: 'pl_zh_2_2', qType: 'error_fix', prompt: '今天比昨天很暖和。', wrongToken: '很暖和', rightToken: '暖和', answers: ['今天比昨天暖和。', '今天比昨天更暖和。'], fullAudio: '今天比昨天更暖和。', explain: 'Trong câu so sánh chữ 比 tuyệt đối không dùng 很 trước tính từ: 很暖和 → 暖和 / 更暖和.' },
          { id: 'pl_zh_2_3', qType: 'reorder', tokens: ['请', '把护照', '放在', '桌子上。'], answers: ['请把护照放在桌子上。'], fullAudio: '请把护照放在桌子上。', explain: 'Câu chữ 把: 请 + 把 + Tân ngữ + V + 在 + Vị trí.' },
          { id: 'pl_zh_2_4', qType: 'mcq', prompt: '老师说得比较慢，大家都听 ______ 了。', options: ['完', '懂', '见', '开'], answerIndex: 1, fullAudio: '老师说得比较慢，大家都听懂了。', explain: 'Bổ ngữ kết quả chỉ việc nghe và hiểu nội dung: 听懂 (nghe hiểu).' }
        ]
      },
      {
        zone: 3, label: 'Vùng 3 · Trung cấp HSK 4 (Câu chữ 被, 是…的 & Liên từ phức)',
        items: [
          { id: 'pl_zh_3_1', qType: 'verb_fill', prompt: 'Điền từ hô ứng chuẩn: 只有每天坚持练习，发音 ______ 能越来越标准。', blanks: [['才']], fullAudio: '只有每天坚持练习，发音才能越来越标准。', explain: 'Cặp liên từ điều kiện cần duy nhất: 只有……才…… (chỉ khi... mới...).' },
          { id: 'pl_zh_3_2', qType: 'error_fix', prompt: '我的手机被弟弟没拿走。', wrongToken: '被弟弟没', rightToken: '没被弟弟', answers: ['我的手机没被弟弟拿走。'], fullAudio: '我的手机没被弟弟拿走。', explain: 'Phó từ phủ định 没 phải đứng TRƯỚC giới từ bị động 被: 没被弟弟拿走.' },
          { id: 'pl_zh_3_3', qType: 'reorder', tokens: ['我们', '是在上海', '认识', '的。'], answers: ['我们是在上海认识的。'], fullAudio: '我们是在上海认识的。', explain: 'Cấu trúc 是……的 nhấn mạnh địa điểm của sự việc đã diễn ra.' },
          { id: 'pl_zh_3_4', qType: 'mcq', prompt: '______ 工作再忙，他每天晚上也会抽时间阅读。', options: ['既然', '尽管', '哪怕', '只要'], answerIndex: 2, fullAudio: '哪怕工作再忙，他每天晚上也会抽时间阅读。', explain: '哪怕……也…… (cho dù... đi nữa thì vẫn...).' }
        ]
      },
      {
        zone: 4, label: 'Vùng 4 · Trung – Cao cấp HSK 5 (Hư từ văn viết & Thương mại)',
        items: [
          { id: 'pl_zh_4_1', qType: 'verb_fill', prompt: 'Điền liên từ (chi bằng): 与其坐在家里担心，______ 马上行动起来。', blanks: [['不如']], fullAudio: '与其坐在家里担心，不如马上行动起来。', explain: 'Cấu trúc chọn lựa ưu tiên HSK 5: 与其 A，不如 B (thà A chi bằng B).' },
          { id: 'pl_zh_4_2', qType: 'error_fix', prompt: '公司升级了系统，以至大幅提高了工作效率。', wrongToken: '以至', rightToken: '从而', answers: ['公司升级了系统，从而大幅提高了工作效率。'], fullAudio: '公司升级了系统，从而大幅提高了工作效率。', explain: 'Chỉ biện pháp dẫn tới kết quả tích cực có chủ đích dùng 从而 thay vì 以至.' },
          { id: 'pl_zh_4_3', qType: 'reorder', tokens: ['针对这个问题，', '团队制定了', '详细的', '解决方案。'], answers: ['针对这个问题，团队制定了详细的解决方案。'], fullAudio: '针对这个问题，团队制定了详细的解决方案。', explain: '针对 + vấn đề cụ thể, S + 制定了解决方案.' },
          { id: 'pl_zh_4_4', qType: 'mcq', prompt: '专业译员尚且需要查词典，______ 是初学者呢？', options: ['从而', '何况', '不妨', '否则'], answerIndex: 1, fullAudio: '专业译员尚且需要查词典，何况是初学者呢？', explain: 'Cặp hô ứng 尚且……，何况…… (ngay cả A còn..., huống hồ là B).' }
        ]
      },
      {
        zone: 5, label: 'Vùng 5 · Cao cấp HSK 6 (Cú pháp Thành ngữ & Học thuật)',
        items: [
          { id: 'pl_zh_5_1', qType: 'verb_fill', prompt: 'Hoàn thành thành ngữ (suy một biết ba): 掌握语法规律后，就能举一 ______ 三。', blanks: [['反']], fullAudio: '掌握语法规律后，就能举一反三。', explain: 'Thành ngữ HSK 6: 举一反三 (học một hiểu mười, suy rộng quy luật).' },
          { id: 'pl_zh_5_2', qType: 'error_fix', prompt: '良好的沟通能力是职场中不可或缺的。→ Sửa câu sai: 他的建议很不可或缺。', wrongToken: '很不可或缺', rightToken: '不可或缺', answers: ['他的建议不可或缺。'], fullAudio: '他的建议不可或缺。', explain: 'Thành ngữ 不可或缺 bản thân đã mang mức độ tuyệt đối, không thêm phó từ 很 đứng trước!' },
          { id: 'pl_zh_5_3', qType: 'reorder', tokens: ['阅读习惯', '在潜移默化中', '塑造了', '我们的判断力。'], answers: ['阅读习惯在潜移默化中塑造了我们的判断力。'], fullAudio: '阅读习惯在潜移默化中塑造了我们的判断力。', explain: '在潜移默化中 làm trạng ngữ đứng trước động từ 塑造了.' },
          { id: 'pl_zh_5_4', qType: 'mcq', prompt: '本次跨国合作项目 ______ 推动清洁能源技术的普及。', options: ['旨在', '鉴于', '未免', '索性'], answerIndex: 0, fullAudio: '本次跨国合作项目旨在推动清洁能源技术的普及。', explain: '旨在 + mục tiêu trang trọng (nhằm mục đích...).' }
        ]
      }
    ],
    ko: [
      {
        zone: 1, label: 'Vùng 1 · Nền tảng TOPIK 1 (Trật tự SOV, Tiểu từ & Thì cơ bản)',
        items: [
          { id: 'pl_ko_1_1', qType: 'verb_fill', prompt: 'Điền tiểu từ nơi diễn ra hành động: 도서관 ______ 한국어를 공부해요.', blanks: [['에서']], fullAudio: '도서관에서 한국어를 공부해요.', explain: 'Nơi diễn ra hành động (공부하다) bắt buộc dùng tiểu từ 에서 (không dùng 에).' },
          { id: 'pl_ko_1_2', qType: 'error_fix', prompt: '저는 매일 아침 커피를 마시다요.', wrongToken: '마시다요', rightToken: '마셔요', answers: ['저는 매일 아침 커피를 마셔요.'], fullAudio: '저는 매일 아침 커피를 마셔요.', explain: '마시다 bỏ 다 chia đuôi -어요: 마시 + 어요 → 마셔요.' },
          { id: 'pl_ko_1_3', qType: 'reorder', tokens: ['어제', '친구와', '영화를', '봤어요.'], answers: ['어제 친구와 영화를 봤어요.', '친구와 어제 영화를 봤어요.'], fullAudio: '어제 친구와 영화를 봤어요.', explain: 'Trật tự SOV: Thời gian + Đối tượng + Tân ngữ (영화를) + Động từ cuối câu (봤어요).' },
          { id: 'pl_ko_1_4', qType: 'mcq', prompt: '오늘은 일요일이라서 회사에 ______ 가요.', options: ['안', '못', '말지', '없어'], answerIndex: 0, fullAudio: '오늘은 일요일이라서 회사에 안 가요.', explain: 'Phủ định thông thường không đi làm vào Chủ nhật dùng 안 + động từ.' }
        ]
      },
      {
        zone: 2, label: 'Vùng 2 · Sơ cấp TOPIK 2 (Bất quy tắc, Định ngữ & Nguyên nhân)',
        items: [
          { id: 'pl_ko_2_1', qType: 'verb_fill', prompt: 'Chia bất quy tắc ㅂ sang đuôi -어요: 날씨가 정말 (춥다) __________. ', blanks: [['추워요']], fullAudio: '날씨가 정말 추워요.', explain: '춥다 bất quy tắc ㅂ → 우 + 어요 = 추워요.' },
          { id: 'pl_ko_2_2', qType: 'error_fix', prompt: '비가 오니까 우산을 가져갔어요. (Sửa câu mệnh lệnh sai: 날씨가 추워서 따뜻한 옷을 입으세요!)', wrongToken: '추워서', rightToken: '추우니까', answers: ['날씨가 추우니까 따뜻한 옷을 입으세요!', '날씨가 추우니까 따뜻한 옷을 입으세요.'], fullAudio: '날씨가 추우니까 따뜻한 옷을 입으세요!', explain: 'Mệnh đề sau là câu mệnh lệnh (-으세요) thì vế nguyên nhân PHẢI dùng -(으)니까, tuyệt đối không dùng -아/어서!' },
          { id: 'pl_ko_2_3', qType: 'reorder', tokens: ['제가', '자주 가는', '식당은', '아주 맛있어요.'], answers: ['제가 자주 가는 식당은 아주 맛있어요.'], fullAudio: '제가 자주 가는 식당은 아주 맛있어요.', explain: 'Định ngữ động từ hiện tại -는 bổ nghĩa cho danh từ 식당.' },
          { id: 'pl_ko_2_4', qType: 'mcq', prompt: '어제 ______ 책이 정말 유익했어요. (định ngữ quá khứ của 읽다)', options: ['읽는', '읽은', '읽을', '읽던데'], answerIndex: 1, fullAudio: '어제 읽은 책이 정말 유익했어요.', explain: 'Động từ có Batchim (읽다) ở định ngữ quá khứ dùng -은 → 읽은 책.' }
        ]
      },
      {
        zone: 3, label: 'Vùng 3 · Trung cấp TOPIK 3 (Gián tiếp, Bị động & Liên kết)',
        items: [
          { id: 'pl_ko_3_1', qType: 'verb_fill', prompt: 'Hoàn thành trích dẫn gián tiếp câu trần thuật: 민수 씨가 내일도 도서관에 (가다) __________ 했어요.', blanks: [['간다고']], fullAudio: '민수 씨가 내일도 도서관에 간다고 했어요.', explain: 'Động từ không Batchim (가다) trích dẫn trần thuật hiện tại: -ㄴ다고 하다 → 간다고 했어요.' },
          { id: 'pl_ko_3_2', qType: 'error_fix', prompt: '멀리서 아름다운 음악이 듣렸어요.', wrongToken: '듣렸어요', rightToken: '들렸어요', answers: ['멀리서 아름다운 음악이 들렸어요.'], fullAudio: '멀리서 아름다운 음악이 들렸어요.', explain: 'Động từ bị động "nghe thấy" của 듣다 là 들리다 → 들렸어요.' },
          { id: 'pl_ko_3_3', qType: 'reorder', tokens: ['운동을', '꾸준히 한 덕분에', '건강이', '좋아졌어요.'], answers: ['운동을 꾸준히 한 덕분에 건강이 좋아졌어요.'], fullAudio: '운동을 꾸준히 한 덕분에 건강이 좋아졌어요.', explain: '-(으)ㄴ 덕분에 diễn tả nguyên nhân mang lại kết quả tích cực.' },
          { id: 'pl_ko_3_4', qType: 'mcq', prompt: '회의 자료를 다 준비해 ______ 퇴근했어요. (chuẩn bị sẵn giữ nguyên trạng thái)', options: ['버리고', '놓고', '보다가', '고자'], answerIndex: 1, fullAudio: '회의 자료를 다 준비해 놓고 퇴근했어요.', explain: '-아/어 놓다 (làm sẵn và duy trì kết quả).' }
        ]
      },
      {
        zone: 4, label: 'Vùng 4 · Trung – Cao cấp TOPIK 4 (Biểu đồ câu 53 & Đối lập)',
        items: [
          { id: 'pl_ko_4_1', qType: 'verb_fill', prompt: 'Điền cấu trúc đối lập ("ngược lại, mặt khác"): 대도시는 교통이 편리한 __________ 생활비가 비싸다.', blanks: [['반면에', '반면']], fullAudio: '대도시는 교통이 편리한 반면에 생활비가 비싸다.', explain: '-(으)ㄴ/는 반면에 nối hai mặt đối lập trong văn viết TOPIK II.' },
          { id: 'pl_ko_4_2', qType: 'error_fix', prompt: '조사 결과에 따르면 전자책 이용률이 크게 증가한 것으로 나타냈다.', wrongToken: '나타냈다', rightToken: '나타났다', answers: ['조사 결과에 따르면 전자책 이용률이 크게 증가한 것으로 나타났다.'], fullAudio: '조사 결과에 따르면 전자책 이용률이 크게 증가한 것으로 나타났다.', explain: 'Trong văn phong báo cáo khách quan câu 53 dùng nội động từ -(으)ㄴ 것으로 나타났다 (không dùng ngoại động từ 나타냈다).' },
          { id: 'pl_ko_4_3', qType: 'reorder', tokens: ['실력을', '향상시키기 위해서는', '매일 복습하는', '습관이 필요하다.'], answers: ['실력을 향상시키기 위해서는 매일 복습하는 습관이 필요하다.'], fullAudio: '실력을 향상시키기 위해서는 매일 복습하는 습관이 필요하다.', explain: '-기 위해서는 (để đạt mục tiêu...) + 명사 + 이/가 필요하다.' },
          { id: 'pl_ko_4_4', qType: 'mcq', prompt: '어려운 환경 속에서도 포기하지 않은 ______ 마침내 목표를 이루었다.', options: ['끝에', '바람에', '탓에', '김에'], answerIndex: 0, fullAudio: '어려운 환경 속에서도 포기하지 않은 끝에 마침내 목표를 이루었다.', explain: '-(으)ㄴ 끝에: sau bao nỗ lực vất vả cuối cùng đạt kết quả tốt.' }
        ]
      },
      {
        zone: 5, label: 'Vùng 5 · Cao cấp TOPIK 5–6 (Kính ngữ & Nghị luận học thuật câu 54)',
        items: [
          { id: 'pl_ko_5_1', qType: 'verb_fill', prompt: 'Điền kính ngữ đặc biệt của 먹다/마시다 ở thì quá khứ trang trọng (-습니다): 할머니께서 따뜻한 차를 __________. ', blanks: [['드셨습니다', '잡수셨습니다']], fullAudio: '할머니께서 따뜻한 차를 드셨습니다.', explain: 'Kính ngữ của 먹다/마시다 là 드시다 → quá khứ trang trọng 드셨습니다.' },
          { id: 'pl_ko_5_2', qType: 'error_fix', prompt: '기술이 발전함에도 불구하고 인간의 공감 능력은 대체할 수 없어요. → Chuyển đuôi văn viết nghị luận câu 54 chuẩn:', wrongToken: '없어요', rightToken: '없다', answers: ['기술이 발전함에도 불구하고 인간의 공감 능력은 대체할 수 없다.'], fullAudio: '기술이 발전함에도 불구하고 인간의 공감 능력은 대체할 수 없다.', explain: 'Bài viết TOPIK 53–54 bắt buộc dùng thể văn viết trung lập 해라체 (-다 / -ㄴ다), không dùng đuôi -어요!' },
          { id: 'pl_ko_5_3', qType: 'reorder', tokens: ['규칙을', '제정하는 것 못지않게', '시민의 실천이', '중요하다.'], answers: ['규칙을 제정하는 것 못지않게 시민의 실천이 중요하다.'], fullAudio: '규칙을 제정하는 것 못지않게 시민의 실천이 중요하다.', explain: '-는 것 못지않게 (quan trọng không kém gì việc...).' },
          { id: 'pl_ko_5_4', qType: 'mcq', prompt: '기후 위기에 대응하기 위해서는 정부의 정책 ______ 개인의 자발적인 참여가 뒷받침되어야 한다.', options: ['뿐만 아니라', '은커녕', '는 바람에', '더라도'], answerIndex: 0, fullAudio: '기후 위기에 대응하기 위해서는 정부의 정책뿐만 아니라 개인의 자발적인 참여가 뒷받침되어야 한다.', explain: 'N + 뿐만 아니라 (không chỉ... mà còn...).' }
        ]
      }
    ],
    de: [
      {
        zone: 1, label: 'Vùng 1 · Nền tảng Goethe A1 (Trật tự V2, Akkusativ & Modalverben)',
        items: [
          { id: 'pl_de_1_1', qType: 'verb_fill', prompt: 'Chia động từ bất quy tắc ở ngôi du: (sprechen) __________ du schon gut Deutsch?', blanks: [['Sprichst']], fullAudio: 'Sprichst du schon gut Deutsch?', explain: 'sprechen biến âm e → i ở ngôi du/er/sie: du sprichst → đầu câu hỏi Sprichst.' },
          { id: 'pl_de_1_2', qType: 'error_fix', prompt: 'Am Montag ich fahre mit dem Bus zur Arbeit.', wrongToken: 'ich fahre', rightToken: 'fahre ich', answers: ['Am Montag fahre ich mit dem Bus zur Arbeit.'], fullAudio: 'Am Montag fahre ich mit dem Bus zur Arbeit.', explain: 'Quy tắc vàng V2: Trạng ngữ "Am Montag" đứng vị trí 1 thì động từ "fahre" BẮT BUỘC ở vị trí 2 (fahre ich).' },
          { id: 'pl_de_1_3', qType: 'reorder', tokens: ['Ich', 'möchte', 'am Wochenende', 'meine Großeltern', 'besuchen.'], answers: ['Ich möchte am Wochenende meine Großeltern besuchen.'], fullAudio: 'Ich möchte am Wochenende meine Großeltern besuchen.', explain: 'Khung câu Modalverb: möchte ở vị trí 2, động từ nguyên mẫu besuchen đứng cuối cùng.' },
          { id: 'pl_de_1_4', qType: 'mcq', prompt: 'Wir kaufen ______ neuen Schreibtisch für das Arbeitszimmer. (der Schreibtisch)', options: ['ein', 'einen', 'einem', 'eine'], answerIndex: 1, fullAudio: 'Wir kaufen einen neuen Schreibtisch für das Arbeitszimmer.', explain: 'Danh từ giống đực (der Schreibtisch) làm tân ngữ trực tiếp Akkusativ sau kaufen → einen.' }
        ]
      },
      {
        zone: 2, label: 'Vùng 2 · Sơ cấp Goethe A2 (Perfekt, Dativ & Mệnh đề phụ weil/dass)',
        items: [
          { id: 'pl_de_2_1', qType: 'verb_fill', prompt: 'Điền trợ động từ Perfekt đúng (haben/sein): Letztes Jahr __________ mein Bruder nach München geflogen.', blanks: [['ist']], fullAudio: 'Letztes Jahr ist mein Bruder nach München geflogen.', explain: 'Động từ chỉ sự di chuyển thay đổi vị trí (fliegen → geflogen) dùng trợ động từ sein → ist.' },
          { id: 'pl_de_2_2', qType: 'error_fix', prompt: 'Ich bleibe heute zu Hause, weil ich bin ziemlich erkältet.', wrongToken: 'ich bin ziemlich erkältet', rightToken: 'ich ziemlich erkältet bin', altWrong: 'bin', altRight: 'bin ở cuối câu', answers: ['Ich bleibe heute zu Hause, weil ich ziemlich erkältet bin.'], fullAudio: 'Ich bleibe heute zu Hause, weil ich ziemlich erkältet bin.', explain: 'Trong mệnh đề phụ bắt đầu bằng "weil", động từ đã chia (bin) phải đẩy xuống CUỐI CÂU!' },
          { id: 'pl_de_2_3', qType: 'reorder', tokens: ['Das Buch', 'liegt', 'auf dem', 'Holztisch.'], answers: ['Das Buch liegt auf dem Holztisch.'], fullAudio: 'Das Buch liegt auf dem Holztisch.', explain: 'Vị trí tĩnh (Wo? + liegen) đi với cách Dativ: der Tisch → auf dem Holztisch.' },
          { id: 'pl_de_2_4', qType: 'mcq', prompt: 'Kannst du ______ bitte bei der Hausaufgabe helfen?', options: ['mich', 'mir', 'mein', 'ich'], answerIndex: 1, fullAudio: 'Kannst du mir bitte bei der Hausaufgabe helfen?', explain: 'Động từ "helfen" luôn đòi hỏi tân ngữ ở cách Dativ → mir.' }
        ]
      },
      {
        zone: 3, label: 'Vùng 3 · Trung cấp Goethe B1 (Relativsätze, Infinitiv mit zu & Passiv)',
        items: [
          { id: 'pl_de_3_1', qType: 'verb_fill', prompt: 'Điền trợ động từ Bị động hiện tại (Präsens Passiv): In unserer WG __________ der Müll jeden Tag sorgfältig getrennt.', blanks: [['wird']], fullAudio: 'In unserer WG wird der Müll jeden Tag sorgfältig getrennt.', explain: 'Bị động hiện tại: werden + Partizip II; chủ ngữ số ít "der Müll" → wird ... getrennt.' },
          { id: 'pl_de_3_2', qType: 'error_fix', prompt: 'Ich habe heute vor, meine Bewerbung abschicken.', wrongToken: 'abschicken', rightToken: 'abzuschicken', answers: ['Ich habe heute vor, meine Bewerbung abzuschicken.'], fullAudio: 'Ich habe heute vor, meine Bewerbung abzuschicken.', explain: 'Với động từ tách được (ab|schicken), chữ "zu" phải kẹp vào giữa tiền tố và gốc động từ: abzuschicken!' },
          { id: 'pl_de_3_3', qType: 'reorder', tokens: ['Der Kollege,', 'mit dem', 'ich arbeite,', 'kommt aus Wien.'], answers: ['Der Kollege, mit dem ich arbeite, kommt aus Wien.'], fullAudio: 'Der Kollege, mit dem ich arbeite, kommt aus Wien.', explain: 'Đại từ quan hệ giống đực sau giới từ "mit" (+ Dativ) là "mit dem", động từ arbeite đứng cuối mệnh đề quan hệ.' },
          { id: 'pl_de_3_4', qType: 'mcq', prompt: 'Wir gehen jeden Abend im Park spazieren, ______ den Kopf freizubekommen.', options: ['damit', 'um', 'sodass', 'weil'], answerIndex: 1, fullAudio: 'Wir gehen jeden Abend im Park spazieren, um den Kopf freizubekommen.', explain: 'Cấu trúc chỉ mục đích cùng chủ ngữ có "zu + Infinitiv" ở cuối: um ... zu.' }
        ]
      },
      {
        zone: 4, label: 'Vùng 4 · Trung – Cao cấp Goethe B2 (Konjunktiv II, Liên từ đôi & Giới từ Genitiv)',
        items: [
          { id: 'pl_de_4_1', qType: 'verb_fill', prompt: 'Chia Konjunktiv II giả định lịch sự/trái hiện tại: Wenn ich mehr Zeit (haben) __________, würde ich noch Japanisch lernen.', blanks: [['hätte']], fullAudio: 'Wenn ich mehr Zeit hätte, würde ich noch Japanisch lernen.', explain: 'Konjunktiv II của haben ở ngôi ich là hätte (có Umlaut ä).' },
          { id: 'pl_de_4_2', qType: 'error_fix', prompt: 'Trotz dem starken Regen fand das Konzert pünktlich statt.', wrongToken: 'dem starken Regen', rightToken: 'des starken Regens', answers: ['Trotz des starken Regens fand das Konzert pünktlich statt.'], fullAudio: 'Trotz des starken Regens fand das Konzert pünktlich statt.', explain: 'Trong tiếng Đức chuẩn B2, giới từ "trotz" đi với cách Genitiv: trotz des starken Regens.' },
          { id: 'pl_de_4_3', qType: 'reorder', tokens: ['Je regelmäßiger', 'man übt,', 'desto sicherer', 'spricht man.'], answers: ['Je regelmäßiger man übt, desto sicherer spricht man.'], fullAudio: 'Je regelmäßiger man übt, desto sicherer spricht man.', explain: 'Liên từ đôi Je (+ động từ cuối vế 1) ..., desto + so sánh hơn + Động từ ngay sau đó!' },
          { id: 'pl_de_4_4', qType: 'mcq', prompt: 'Viele Studierende nehmen an dem Seminar teil, weil sie sich ______ Künstliche Intelligenz interessieren.', options: ['auf', 'über', 'für', 'an'], answerIndex: 2, fullAudio: 'Viele Studierende nehmen an dem Seminar teil, weil sie sich für Künstliche Intelligenz interessieren.', explain: 'sich interessieren + für (+ Akkusativ).' }
        ]
      },
      {
        zone: 5, label: 'Vùng 5 · Cao cấp Goethe C1 (Nomen-Verb-Verbindungen & Định ngữ phân từ)',
        items: [
          { id: 'pl_de_5_1', qType: 'verb_fill', prompt: 'Điền động từ chức năng chuẩn trong cụm Nomen-Verb: Die Regierung hat neue Maßnahmen zur Förderung erneuerbarer Energien __________. (ergreifen → Partizip II)', blanks: [['ergriffen']], fullAudio: 'Die Regierung hat neue Maßnahmen zur Förderung erneuerbarer Energien ergriffen.', explain: 'Cụm cố định C1: Maßnahmen ergreifen (áp dụng biện pháp) → Partizip II là ergriffen.' },
          { id: 'pl_de_5_2', qType: 'error_fix', prompt: 'Die gestern veröffentlichende Studie zeigt deutliche Fortschritte.', wrongToken: 'veröffentlichende', rightToken: 'veröffentlichte', answers: ['Die gestern veröffentlichte Studie zeigt deutliche Fortschritte.'], fullAudio: 'Die gestern veröffentlichte Studie zeigt deutliche Fortschritte.', explain: 'Nghiên cứu "đã được công bố" (bị động hoàn tất) dùng Partizip II làm định ngữ: veröffentlichte Studie.' },
          { id: 'pl_de_5_3', qType: 'reorder', tokens: ['Aufgrund', 'des raschen Wandels', 'steht Weiterbildung', 'im Mittelpunkt.'], answers: ['Aufgrund des raschen Wandels steht Weiterbildung im Mittelpunkt.'], fullAudio: 'Aufgrund des raschen Wandels steht Weiterbildung im Mittelpunkt.', explain: 'Aufgrund + Genitiv (des raschen Wandels) ở vị trí 1 → động từ steht ở vị trí 2.' },
          { id: 'pl_de_5_4', qType: 'mcq', prompt: 'Bei der Planung müssen alle ökologischen Risiken sorgfältig in Betracht ______ werden.', options: ['gestellt', 'gezogen', 'genommen', 'gebracht'], answerIndex: 1, fullAudio: 'Bei der Planung müssen alle ökologischen Risiken sorgfältig in Betracht gezogen werden.', explain: 'Cụm Nomen-Verb C1: etwas in Betracht ziehen (xem xét, cân nhắc kỹ điều gì).' }
        ]
      }
    ],
    ja: [
      {
        zone: 1, label: 'Vùng 1 · Nền tảng JLPT N5 (Trợ từ cốt lõi, Thể ます & Tính từ い/な)',
        items: [
          { id: 'pl_ja_1_1', qType: 'verb_fill', prompt: 'Điền trợ từ chỉ nơi diễn ra hành động: 毎日、大学の図書館 ______ 日本語を勉強します。', blanks: [['で']], fullAudio: '毎日、大学の図書館で日本語を勉強します。', explain: 'Hành động học bài diễn ra tại địa điểm nào dùng trợ từ で (không dùng に).' },
          { id: 'pl_ja_1_2', qType: 'error_fix', prompt: '昨日の天気はとても寒いでした。', wrongToken: '寒いでした', rightToken: '寒かったです', answers: ['昨日の天気はとても寒かったです。'], fullAudio: '昨日の天気はとても寒かったです。', explain: 'Tính từ đuôi い ở quá khứ bỏ い thêm かったです: 寒いでした → 寒かったです!' },
          { id: 'pl_ja_1_3', qType: 'reorder', tokens: ['私は', '毎朝', '電車で', '会社へ行きます。'], answers: ['私は毎朝電車で会社へ行きます。', '毎朝私は電車で会社へ行きます。'], fullAudio: '私は毎朝電車で会社へ行きます。', explain: 'Chủ đề は + Thời gian + Phương tiện で + Đích đến へ + Động từ cuối câu.' },
          { id: 'pl_ja_1_4', qType: 'mcq', prompt: 'この部屋は ______ で、とても住みやすいです。', options: ['静か', '静かい', '静かな', '静かに'], answerIndex: 0, fullAudio: 'この部屋は静かで、とても住みやすいです。', explain: 'Tính từ đuôi な (静か) nối vế bằng で: 静かで.' }
        ]
      },
      {
        zone: 2, label: 'Vùng 2 · Sơ trung cấp JLPT N4 (Thể て/た, Khả năng & Điều kiện)',
        items: [
          { id: 'pl_ja_2_1', qType: 'verb_fill', prompt: 'Chia động từ 読む sang thể て để xin phép lịch sự: この資料を __________ もいいですか。', blanks: [['読んで']], fullAudio: 'この資料を読んでもいいですか。', explain: '読む thuộc nhóm 1 tận cùng bằng む → biến âm thành んで (読んでもいいですか).' },
          { id: 'pl_ja_2_2', qType: 'error_fix', prompt: '日本へ行く前に、ひらがなを覚えたほうがいいです。→ Sửa câu khuyên dùng sai thì hiện tại: 薬を飲むほうがいいです。', wrongToken: '飲むほうがいい', rightToken: '飲んだほうがいい', answers: ['薬を飲んだほうがいいです。'], fullAudio: '薬を飲んだほうがいいです。', explain: 'Mẫu lời khuyên khẳng định ở N4 luôn đi với thể た: 飲んだほうがいいです!' },
          { id: 'pl_ja_2_3', qType: 'reorder', tokens: ['毎日練習したおかげで、', '日本語が', '話せるように', 'なりました。'], answers: ['毎日練習したおかげで、日本語が話せるようになりました。'], fullAudio: '毎日練習したおかげで、日本語が話せるようになりました。', explain: 'Thể khả năng (話せる) + ようになる (trở nên có thể làm được).' },
          { id: 'pl_ja_2_4', qType: 'mcq', prompt: '駅に ______、すぐ電話してください。', options: ['着くと', '着いたら', '着けば', '着くなら'], answerIndex: 1, fullAudio: '駅に着いたら、すぐ電話してください。', explain: 'Vế sau là câu yêu cầu/mệnh lệnh (〜てください) nên bắt buộc dùng điều kiện 〜たら (着いたら), không dùng と/ば!' }
        ]
      },
      {
        zone: 3, label: 'Vùng 3 · Trung cấp JLPT N3 (Bị động, Sai khiến, 〜ように & 〜によって)',
        items: [
          { id: 'pl_ja_3_1', qType: 'verb_fill', prompt: 'Điền liên từ mục đích (với động từ không ý chí 忘れる): 約束の時間を忘れない __________ メモしておきます。', blanks: [['ように']], fullAudio: '約束の時間を忘れないようにメモしておきます。', explain: 'Trước thể phủ định 〜ない hoặc động từ khả năng dùng 〜ように (không dùng ために).' },
          { id: 'pl_ja_3_2', qType: 'error_fix', prompt: '満員電車の中で誰かに足を踏みました。', wrongToken: '踏みました', rightToken: '踏まれました', answers: ['満員電車の中で誰かに足を踏まれました。'], fullAudio: '満員電車の中で誰かに足を踏まれました。', explain: 'Chủ ngữ (tôi) bị người khác giẫm vào chân (bị động chịu thiệt hại) → dùng thể bị động 踏まれました!' },
          { id: 'pl_ja_3_3', qType: 'reorder', tokens: ['習慣や考え方は', '国や文化によって', '大きく', '異なります。'], answers: ['習慣や考え方は国や文化によって大きく異なります。'], fullAudio: '習慣や考え方は国や文化によって大きく異なります。', explain: '〜によって diễn tả sự khác biệt tùy thuộc vào từng quốc gia, văn hóa.' },
          { id: 'pl_ja_3_4', qType: 'mcq', prompt: 'ニュースに ______、来週から電車のダイヤが変わるそうだ。', options: ['とって', 'よって', 'よると', 'ついて'], answerIndex: 2, fullAudio: 'ニュースによると、来週から電車のダイヤが変わるそうだ。', explain: 'Trích dẫn nguồn tin đi đôi với 〜そうだ ở cuối câu: 〜によると (theo bản tin thì...).' }
        ]
      },
      {
        zone: 4, label: 'Vùng 4 · Trung – Cao cấp JLPT N2 (Kính ngữ doanh nghiệp & 〜にもかかわらず)',
        items: [
          { id: 'pl_ja_4_1', qType: 'verb_fill', prompt: 'Điền khiêm nhường ngữ chuẩn của 見る (dạng quá khứ lịch sự いたしました): お送りいただいた資料を __________ いたしました。', blanks: [['拝見']], fullAudio: 'お送りいただいた資料を拝見いたしました。', explain: 'Khiêm nhường ngữ (謙譲語) hạ mình của 見る trong email công sở là 拝見する → 拝見いたしました.' },
          { id: 'pl_ja_4_2', qType: 'error_fix', prompt: '社長はすでに会議室へ参りました。', wrongToken: '参りました', rightToken: 'いらっしゃいました', answers: ['社長はすでに会議室へいらっしゃいました。'], fullAudio: '社長はすでに会議室へいらっしゃいました。', explain: '参る là khiêm nhường ngữ dùng cho BẢN THÂN; nói về hành động của Giám đốc phải dùng tôn kính ngữ いらっしゃいました!' },
          { id: 'pl_ja_4_3', qType: 'reorder', tokens: ['激しい雨にもかかわらず、', '多くの参加者が', '会場に', '集まった。'], answers: ['激しい雨にもかかわらず、多くの参加者が会場に集まった。'], fullAudio: '激しい雨にもかかわらず、多くの参加者が会場に集まった。', explain: 'Danh từ + にもかかわらず (bất chấp cơn mưa dữ dội...).' },
          { id: 'pl_ja_4_4', qType: 'mcq', prompt: '健康上の理由から、彼は担当プロジェクトを辞退せ______。', options: ['ざるを得なかった', 'ずにはおかない', 'ないことはない', 'るわけがない'], answerIndex: 0, fullAudio: '健康上の理由から、彼は担当プロジェクトを辞退せざるを得なかった。', explain: '〜ざるを得ない (đành phải / buộc phải làm dù không muốn; する → せざるを得ない).' }
        ]
      },
      {
        zone: 5, label: 'Vùng 5 · Cao cấp JLPT N1 (Văn viết học thuật & Cấu trúc nghị luận)',
        items: [
          { id: 'pl_ja_5_1', qType: 'verb_fill', prompt: 'Hoàn thành cấu trúc N1 ("không chỉ A mà còn B"): 読書は知識を広げる __________ 思考力をも養う。', blanks: [['のみならず']], fullAudio: '読書は知識を広げるのみならず思考力をも養う。', explain: '〜のみならず……も (không những... mà còn... — văn phong nghị luận trang trọng).' },
          { id: 'pl_ja_5_2', qType: 'error_fix', prompt: 'この伝統技術は職人の長年の努力なしには語れないまでもない。', wrongToken: '語れないまでもない', rightToken: '語れない', answers: ['この伝統技術は職人の長年の努力なしには語れない。'], fullAudio: 'この伝統技術は職人の長年の努力なしには語れない。', explain: '〜なしには……ない (nếu không có... thì không thể...), không ghép chồng までもない.' },
          { id: 'pl_ja_5_3', qType: 'reorder', tokens: ['AIがいかに進歩しようとも、', '人間の共感力は', '決して', '失われない。'], answers: ['AIがいかに進歩しようとも、人間の共感力は決して失われない。'], fullAudio: 'AIがいかに進歩しようとも、人間の共感力は決して失われない。', explain: 'いかに〜ようとも (cho dù có... đến nhường nào đi chăng nữa).' },
          { id: 'pl_ja_5_4', qType: 'mcq', prompt: '地域の防災力を高めるには、日頃の訓練と住民同士の協力に ______。', options: ['ほかならない', 'かたくない', 'たえない', 'あたらない'], answerIndex: 0, fullAudio: '地域の防災力を高めるには、日頃の訓練と住民同士の協力にほかならない。', explain: '〜にほかならない (chính là, không gì khác ngoài...).' }
        ]
      }
    ]
  };

  function shuffleMcqItemDeterministically(mcqItem, seedNum) {
    const shift = Math.abs(Number(seedNum) || 0) % 4;
    if (shift === 0 || !Array.isArray(mcqItem.options) || mcqItem.options.length !== 4) return mcqItem;
    const nextOpts = [];
    let nextAns = 0;
    for (let i = 0; i < 4; i++) {
      const srcIdx = (i + shift) % 4;
      nextOpts.push(mcqItem.options[srcIdx]);
      if (srcIdx === mcqItem.answerIndex) nextAns = i;
    }
    return { ...mcqItem, options: nextOpts, answerIndex: nextAns };
  }

  function buildPlacementExam20(langId = 'en') {
    const norm = ['zh', 'ko', 'de', 'ja'].includes(langId) ? langId : 'en';
    const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(norm) || { nameVi: 'Tiếng Anh' };
    const zones = PLACEMENT_BANKS_5ZONES[norm] || PLACEMENT_BANKS_5ZONES.en;
    const sections = zones.map((z) => ({
      id: `pzone_${z.zone}`,
      num: z.zone,
      zoneIndex: z.zone,
      type: 'mixed',
      title: `${z.label} (4 câu: Điền khuyết • Sửa lỗi • Dựng câu • Bẫy trắc nghiệm)`,
      instruction: 'Cần đạt tối thiểu 3/4 câu đúng (≥ 75%) VÀ làm đúng câu Điền khuyết không gợi ý số 1 để vượt qua vùng trình độ này.',
      items: z.items.map((it) => ({ ...it }))
    }));
    return {
      id: `placement_${norm}_20q`,
      lang: norm,
      committedMode: 'placement',
      level: 2,
      examNumber: 1,
      durationMinutes: 18,
      totalQuestions: 20,
      title: `BÀI KIỂM TRA XẾP LỚP ĐẦU VÀO NGỮ PHÁP ${langMeta.nameVi.toUpperCase()} (20 CÂU)`,
      subtitle: 'Chẩn đoán chính xác 5 vùng trình độ từ Mất gốc lên Cao cấp • Chấm bậc thang chống đoán mò (≥ 75% + đúng câu tự điền mỗi vùng)',
      sections
    };
  }

  function collectTopicFocusedPools(topicId, examLang) {
    if (examLang === 'en') {
      const bp = resolveEnglishBlueprint(topicId);
      const auxBp = TOPIC_BLUEPRINTS.en_a1_present_simple;
      const currTopic = lookupTopicFromCurriculum(topicId, 'en');
      const topicDrills = (currTopic?.drills || []).map((dr) => [dr.q, [[dr.ans]], dr.ans, dr.explain]);
      const topicTrans = (currTopic?.examples || []).map((ex) => [ex.vi, [ex.target], `Áp dụng công thức «${currTopic?.title || bp.title}».`]);
      const topicErr = (currTopic?.wrongExample && currTopic?.rightExample)
        ? [[currTopic.wrongExample, currTopic.wrongExample, currTopic.rightExample, [currTopic.rightExample], currTopic.mistakeVi || 'Chuẩn hóa cấu trúc.']]
        : [];
      return {
        langFullVi: 'Tiếng Anh',
        langShortVi: 'Anh',
        topicTitle: currTopic?.title || bp.title,
        verbs: [...topicDrills, ...bp.verbs, ...auxBp.verbs],
        mcqs: [...bp.mcqs, ...auxBp.mcqs],
        reorders: [...bp.reorders, ...auxBp.reorders],
        errors: [...topicErr, ...bp.errors, ...auxBp.errors],
        rewrites: [...bp.rewrites, ...auxBp.rewrites],
        translations: [...topicTrans, ...bp.translations, ...auxBp.translations]
      };
    }
    const pool = MULTILANG_EXAM_POOLS[examLang] || MULTILANG_EXAM_POOLS.zh;
    const currTopic = lookupTopicFromCurriculum(topicId, examLang);
    const topicDrills = (currTopic?.drills || []).map((dr) => [dr.q, [[dr.ans]], dr.ans, dr.explain]);
    const topicScenarios = (currTopic?.scenarios || currTopic?.examples || []).map((ex) => [
      ex.vi,
      [ex.target],
      `Áp dụng chuẩn công thức «${currTopic?.title || ''}»: ${currTopic?.formula || ''}`
    ]);
    const topicErr = currTopic?.wrongExample && currTopic?.rightExample
      ? [[currTopic.wrongExample, currTopic.wrongExample, currTopic.rightExample, [currTopic.rightExample], currTopic.mistakeVi || 'Đối chiếu chuẩn bản xứ.']]
      : [];
    return {
      langFullVi: pool.langNameVi,
      langShortVi: pool.shortVi,
      topicTitle: currTopic?.title || `Chuyên đề ${pool.langNameVi}`,
      verbs: [...topicDrills, ...pool.verbs],
      mcqs: [...pool.mcqs],
      reorders: [...pool.reorders],
      errors: [...topicErr, ...pool.errors],
      rewrites: [...pool.rewrites],
      translations: [...topicScenarios, ...pool.translations]
    };
  }

  function assembleMixedCommittedSections(pools, seed, counts = { v: 5, m: 5, r: 3, e: 2, tr: 3, rw: 2 }, langFullVi = 'Tiếng Anh', langShortVi = 'Anh') {
    const vItems = rotateSlice(pools.verbs, seed, counts.v).map((v, idx) => ({
      id: `co_v_${idx + 1}`,
      qType: 'verb_fill',
      prompt: v[0],
      blanks: v[1].filter((b) => b.length > 0 && b[0] !== ''),
      fullAudio: v[2],
      explain: v[3]
    }));
    const mItems = rotateSlice(pools.mcqs, seed + 2, counts.m).map((m, idx) =>
      shuffleMcqItemDeterministically({
        id: `co_m_${idx + 1}`,
        qType: 'mcq',
        prompt: m[0],
        options: m[1],
        answerIndex: m[2],
        fullAudio: m[0].replace(/_{2,}/, m[1][m[2]]),
        explain: m[3]
      }, seed + idx)
    );
    const rItems = rotateSlice(pools.reorders, seed + 4, counts.r).map((r, idx) => ({
      id: `co_r_${idx + 1}`,
      qType: 'reorder',
      tokens: r[0],
      answers: r[1],
      fullAudio: r[1][0],
      explain: r[2]
    }));
    const eItems = rotateSlice(pools.errors, seed + 5, counts.e).map((er, idx) => ({
      id: `co_e_${idx + 1}`,
      qType: 'error_fix',
      prompt: er[0],
      wrongToken: er[1],
      rightToken: er[2],
      answers: er[3],
      fullAudio: er[3][0],
      explain: er[4]
    }));
    const trItems = counts.tr > 0 ? rotateSlice(pools.translations, seed + 6, counts.tr).map((tr, idx) => ({
      id: `co_tr_${idx + 1}`,
      qType: 'translate_vi_en',
      prompt: tr[0],
      answers: tr[1],
      fullAudio: tr[1][0],
      explain: tr[2]
    })) : [];
    const rwItems = counts.rw > 0 ? rotateSlice(pools.rewrites, seed + 7, counts.rw).map((rw, idx) => ({
      id: `co_rw_${idx + 1}`,
      qType: 'rewrite',
      prompt: rw[0],
      answers: rw[1],
      fullAudio: rw[1][0],
      explain: rw[2]
    })) : [];

    const sections = [
      {
        id: 'co_sec_1',
        num: 1,
        type: 'verb_fill',
        title: `Phần 1. Tự chia từ & Điền khuyết không gợi ý (${vItems.length} câu)`,
        instruction: `Tự điền dạng từ / cấu trúc ${langFullVi} chuẩn xác vào ô trống.`,
        items: vItems
      },
      {
        id: 'co_sec_2',
        num: 2,
        type: 'mcq',
        title: `Phần 2. Trắc nghiệm bẫy ngữ pháp thực chiến (${mItems.length} câu)`,
        instruction: 'Chọn phương án đúng duy nhất A, B, C hoặc D.',
        items: mItems
      },
      {
        id: 'co_sec_3',
        num: 3,
        type: 'mixed',
        title: `Phần 3. Sắp xếp câu & Bắt lỗi sai người Việt hay mắc (${rItems.length + eItems.length} câu)`,
        instruction: 'Ghép các thẻ từ theo đúng trật tự câu và sửa lỗi sai ngữ pháp.',
        items: [...rItems, ...eItems]
      }
    ];
    if (trItems.length + rwItems.length > 0) {
      sections.push({
        id: 'co_sec_4',
        num: 4,
        type: 'mixed',
        title: `Phần 4. Viết dịch Việt → ${langShortVi} & Biến đổi câu đầu ra (${trItems.length + rwItems.length} câu)`,
        instruction: `Vận dụng cấu trúc vừa học để dịch và viết lại câu ${langFullVi} chuẩn xác.`,
        items: [...trItems, ...rwItems]
      });
    }
    return sections;
  }

  function buildCommittedTopicOutputExam20(topicId, attemptSeed = Date.now()) {
    const examLang = detectTopicLang(topicId);
    const pools = collectTopicFocusedPools(topicId, examLang);
    const topicHash = Array.from(String(topicId || '')).reduce((a, c) => a + c.charCodeAt(0), 0);
    const seed = (topicHash + Math.floor(Number(attemptSeed) % 997)) % 89;
    const sections = assembleMixedCommittedSections(
      pools,
      seed,
      { v: 5, m: 5, r: 3, e: 2, tr: 3, rw: 2 },
      pools.langFullVi,
      pools.langShortVi
    );
    return {
      id: `output20_${topicId}_${attemptSeed}`,
      lang: examLang,
      topicId,
      committedMode: 'topic_output',
      level: 3,
      examNumber: 1,
      durationMinutes: 20,
      totalQuestions: 20,
      title: `BÀI THI ĐẦU RA CHUYÊN ĐỀ (20 CÂU): ${pools.topicTitle.toUpperCase()}`,
      subtitle: 'Chuẩn Cam Kết Đầu Ra • Đạt > 5.0 / 10 điểm (tối thiểu 11/20 câu đúng) để chính thức mở khóa chuyên đề tiếp theo',
      sections
    };
  }

  function buildCommittedTierFinalExam20(langId, tierId, attemptSeed = Date.now()) {
    const norm = ['zh', 'ko', 'de', 'ja'].includes(langId) ? langId : 'en';
    const curr = root.TeleCore?.GrammarHub?.GRAMMAR_CURRICULUM?.[norm];
    const tierObj = curr?.tiers?.find((t) => t.id === tierId) || { id: tierId, title: tierId, badge: tierId };
    const tierTopics = (curr?.topics || []).filter((t) => t.tierId === tierId);
    const merged = { verbs: [], mcqs: [], reorders: [], errors: [], rewrites: [], translations: [], langFullVi: 'Tiếng Anh', langShortVi: 'Anh' };
    const topicIds = tierTopics.length ? tierTopics.map((t) => t.id) : [`${norm}_default`];
    topicIds.forEach((tid) => {
      const p = collectTopicFocusedPools(tid, norm);
      merged.langFullVi = p.langFullVi;
      merged.langShortVi = p.langShortVi;
      merged.verbs.push(...p.verbs.slice(0, 4));
      merged.mcqs.push(...p.mcqs.slice(0, 4));
      merged.reorders.push(...p.reorders.slice(0, 3));
      merged.errors.push(...p.errors.slice(0, 3));
      merged.rewrites.push(...p.rewrites.slice(0, 3));
      merged.translations.push(...p.translations.slice(0, 3));
    });
    // Fallback pad from first topic pool if needed
    const baseP = collectTopicFocusedPools(topicIds[0], norm);
    for (const k of ['verbs', 'mcqs', 'reorders', 'errors', 'rewrites', 'translations']) {
      if (merged[k].length < 6) merged[k].push(...baseP[k]);
    }
    const seed = (Array.from(String(tierId)).reduce((a, c) => a + c.charCodeAt(0), 0) + Math.floor(Number(attemptSeed) % 991)) % 83;
    const sections = assembleMixedCommittedSections(merged, seed, { v: 5, m: 5, r: 3, e: 2, tr: 3, rw: 2 }, merged.langFullVi, merged.langShortVi);
    return {
      id: `tierfinal20_${tierId}_${attemptSeed}`,
      lang: norm,
      tierId,
      committedMode: 'tier_final',
      level: 3,
      examNumber: 1,
      durationMinutes: 25,
      totalQuestions: 20,
      title: `KỲ THI TỔNG KẾT & CẤP CHỨNG CHỈ ${tierObj.badge.toUpperCase()} — ${tierObj.title.toUpperCase()}`,
      subtitle: 'Tổng hợp toàn bộ chuyên đề trong bậc • Đạt > 5.0 / 10 để nhận Chứng Chỉ Vinh Danh 3D & Mở khóa Bậc tiếp theo!',
      sections
    };
  }


  function buildTierSkipExam20(langId, tierId, attemptSeed = Date.now()) {
    const base = buildCommittedTierFinalExam20(langId, tierId, attemptSeed + 17);
    const norm = ['zh', 'ko', 'de', 'ja'].includes(langId) ? langId : 'en';
    const curr = root.TeleCore?.GrammarHub?.GRAMMAR_CURRICULUM?.[norm];
    const tierObj = curr?.tiers?.find((t) => t.id === tierId) || { id: tierId, title: tierId, badge: tierId };
    return {
      ...base,
      id: `tierskip20_${tierId}_${attemptSeed}`,
      committedMode: 'tier_skip',
      durationMinutes: 22,
      title: `⚡ KỲ THI VƯỢT CẤP CHẶNG (20 CÂU): ${tierObj.badge.toUpperCase()} — ${tierObj.title.toUpperCase()}`,
      subtitle: 'Thử thách Vượt Cấp Chặng • Cần đạt ≥ 8.0 / 10 điểm (tối thiểu 16/20 câu đúng) để mở khóa thẳng toàn bộ chặng & nhận Chứng Chỉ Vinh Danh 3D!'
    };
  }

  function buildDisciplineDrill10(topicId, attemptSeed = Date.now()) {
    const examLang = detectTopicLang(topicId);
    const pools = collectTopicFocusedPools(topicId, examLang);
    const seed = (Math.floor(Number(attemptSeed) % 577)) % 53;
    const sections = assembleMixedCommittedSections(pools, seed, { v: 4, m: 3, r: 2, e: 1, tr: 0, rw: 0 }, pools.langFullVi, pools.langShortVi);
    return {
      id: `discipline10_${topicId}_${attemptSeed}`,
      lang: examLang,
      topicId,
      committedMode: 'discipline',
      level: 2,
      examNumber: 1,
      durationMinutes: 10,
      totalQuestions: 10,
      title: `⚡ BÀI RÈN KỶ LUẬT GIA HẠN (10 CÂU): ${pools.topicTitle.toUpperCase()}`,
      subtitle: 'Chuyên đề này đã quá hạn cam kết 72 giờ • Đạt > 5.0 / 10 (≥ 6/10 câu đúng) để đặt lại đồng hồ cam kết & mở khóa Bài Thi Đầu Ra!',
      sections
    };
  }

  function buildPeriodicRecallQuiz20(langId, learnedTopicIds = [], attemptSeed = Date.now()) {
    const norm = ['zh', 'ko', 'de', 'ja'].includes(langId) ? langId : 'en';
    const curr = root.TeleCore?.GrammarHub?.GRAMMAR_CURRICULUM?.[norm];
    const fallbackId = curr?.topics?.[0]?.id || 'en_a1_present_simple';
    const ids = Array.isArray(learnedTopicIds) && learnedTopicIds.length > 0 ? learnedTopicIds : [fallbackId];
    const merged = { verbs: [], mcqs: [], reorders: [], errors: [], rewrites: [], translations: [], langFullVi: 'Tiếng Anh', langShortVi: 'Anh' };
    ids.forEach((tid) => {
      const p = collectTopicFocusedPools(tid, norm);
      merged.langFullVi = p.langFullVi;
      merged.langShortVi = p.langShortVi;
      merged.verbs.push(...p.verbs.slice(0, 3));
      merged.mcqs.push(...p.mcqs.slice(0, 3));
      merged.reorders.push(...p.reorders.slice(0, 2));
      merged.errors.push(...p.errors.slice(0, 2));
      merged.rewrites.push(...p.rewrites.slice(0, 2));
      merged.translations.push(...p.translations.slice(0, 2));
    });
    const baseP = collectTopicFocusedPools(ids[0], norm);
    for (const k of ['verbs', 'mcqs', 'reorders', 'errors', 'rewrites', 'translations']) {
      if (merged[k].length < 6) merged[k].push(...baseP[k]);
    }
    const seed = Math.floor(Number(attemptSeed) % 983) % 79;
    const sections = assembleMixedCommittedSections(merged, seed, { v: 5, m: 5, r: 3, e: 2, tr: 3, rw: 2 }, merged.langFullVi, merged.langShortVi);
    return {
      id: `recall20_${norm}_${attemptSeed}`,
      lang: norm,
      committedMode: 'periodic_recall',
      level: 2,
      examNumber: 1,
      durationMinutes: 20,
      totalQuestions: 20,
      title: `🧠 BÀI ÔN TẬP GỢI NHỚ ĐỊNH KỲ 3 NGÀY/LẦN (20 CÂU — ${merged.langFullVi.toUpperCase()})`,
      subtitle: 'Tổng hợp ngẫu nhiên các cấu trúc bạn đã học để chống quên dài hạn • Không giới hạn điểm tối thiểu & Không bao giờ khóa lùi tiến độ!',
      sections
    };
  }
  root.TeleCore.GrammarExamBank = {
    PRESENT_SIMPLE_EXAM_1_EXACT,
    TOPIC_BLUEPRINTS,
    PLACEMENT_BANKS_5ZONES,
    buildStructuredExam,
    buildPlacementExam20,
    buildCommittedTopicOutputExam20,
    buildCommittedTierFinalExam20,
    buildTierSkipExam20,
    buildDisciplineDrill10,
    buildPeriodicRecallQuiz20,
    getTopicExamsByLevel,
    getExamById
  };
})();
