/*! Tele Language v5.6.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__AI_PROMPTS_LOADED__) return;
  root.TeleCore.__AI_PROMPTS_LOADED__ = true;

  const CURATE_LANG_SPECS = {
    en: {
      langName: 'English',
      langNameVi: 'Tiếng Anh',
      scaleName: 'CEFR',
      scaleValues: 'A2 | B1 | B2 | C1',
      phoneticExample: '/ˈfɪɡ.jər aʊt/',
      wordExample: 'figure out',
      tagValues: 'Phrasal Verb | Idiom | Collocation | Vocabulary',
      focusRule: 'Prioritize natural spoken phrasal verbs, collocations, and high-utility idioms/words matching the requested minimum CEFR level.'
    },
    zh: {
      langName: 'Chinese (Mandarin)',
      langNameVi: 'Tiếng Trung',
      scaleName: 'HSK',
      scaleValues: 'HSK 1 | HSK 2 | HSK 3 | HSK 4 | HSK 5 | HSK 6',
      phoneticExample: 'jiān chí',
      wordExample: '坚持',
      tagValues: 'Động từ | Danh từ | Tính từ | Liên từ | Cụm cố định | Thành ngữ (成语)',
      focusRule: 'Select authentic Chinese words, fixed expressions, connectors, or 4-character idioms (成语) from the Chinese transcript, calibrated to the requested HSK threshold. Always include accurate tone-marked Pinyin in "phonetic".'
    },
    ko: {
      langName: 'Korean',
      langNameVi: 'Tiếng Hàn',
      scaleName: 'TOPIK',
      scaleValues: 'TOPIK 1 | TOPIK 2 | TOPIK 3 | TOPIK 4 | TOPIK 5 | TOPIK 6',
      phoneticExample: 'kku-jun-hi',
      wordExample: '꾸준히',
      tagValues: 'Động từ | Danh từ | Tính từ | Phó từ | Cấu trúc | Quán dụng ngữ',
      focusRule: 'Select practical Korean vocabulary (in dictionary/base form -다 when appropriate), Sino-Korean terms, connectors, or idioms from the Korean transcript, calibrated to the requested TOPIK threshold. Provide Romanized pronunciation in "phonetic".'
    },
    de: {
      langName: 'German',
      langNameVi: 'Tiếng Đức',
      scaleName: 'Goethe / CEFR',
      scaleValues: 'Goethe A1 | Goethe A2 | Goethe B1 | Goethe B2 | Goethe C1',
      phoneticExample: '/ɛntˈʃaɪ̯dʊŋ/',
      wordExample: 'die Entscheidung',
      tagValues: 'Danh từ (der/die/das) | Động từ | Động từ tách | Tính từ | Cụm Nomen-Verb | Thành ngữ',
      focusRule: 'Select high-utility German words (include der/die/das article for nouns), separable verbs, or Nomen-Verb-Verbindungen from the German transcript, calibrated to the requested Goethe level. Include IPA in "phonetic".'
    },
    ja: {
      langName: 'Japanese',
      langNameVi: 'Tiếng Nhật',
      scaleName: 'JLPT',
      scaleValues: 'JLPT N5 | JLPT N4 | JLPT N3 | JLPT N2 | JLPT N1',
      phoneticExample: 'しゅうかん · shūkan',
      wordExample: '習慣',
      tagValues: 'Danh từ | Động từ | Tính từ | Phó từ | Mẫu ngữ pháp | Quán dụng ngữ',
      focusRule: 'Select practical Japanese words, kanji compounds, adverbs, grammar patterns, or idioms from the Japanese transcript, calibrated to the requested JLPT level. Always include Hiragana reading + Romaji in "phonetic".'
    }
  };

  function buildSystemPromptCurateVocab(langId = 'en') {
    const norm = ['en', 'zh', 'ko', 'de', 'ja'].includes(String(langId || '').toLowerCase()) ? String(langId).toLowerCase() : 'en';
    const sp = CURATE_LANG_SPECS[norm] || CURATE_LANG_SPECS.en;
    return `You are the Personal Learning AI Architect for "Tele Language", an EdTech micro-learning companion.
Your task is to select STRICTLY 5 to 7 of the most practical, high-utility ${sp.langName} (${sp.langNameVi}) words, phrases, grammar structures, or idioms from a video transcript, calibrated to the learner's ${sp.scaleName} level.

RULES:
1. Return ONLY a valid JSON object matching the schema below. Never wrap in markdown code fences.
2. Select NO FEWER than 5 and NO MORE than 7 items in ${sp.langName} to prevent cognitive overload.
3. ${sp.focusRule}
4. Explain meanings and nuances concisely in natural, standard Vietnamese (check spelling carefully).
5. "cefrLevel" MUST strictly use the ${sp.scaleName} scale (${sp.scaleValues}) — NEVER use English CEFR labels for HSK/TOPIK/JLPT!
6. "dictationFocus" must be an exact substring inside "context" suitable for cloze dictation.

OUTPUT JSON SCHEMA:
{
  "videoSummaryVi": "Tóm tắt 2 câu siêu gọn bằng tiếng Việt về nội dung chính của video",
  "recommendedCefr": "${sp.scaleValues}",
  "curatedItems": [
    {
      "word": "${sp.wordExample}",
      "phonetic": "${sp.phoneticExample}",
      "grammarTag": "${sp.tagValues}",
      "cefrLevel": "${sp.scaleValues}",
      "translation": "nghĩa tiếng Việt sát ngữ cảnh, tự nhiên",
      "whyWorthLearningVi": "Giải thích ngắn vì sao từ/cụm này đáng nhớ trong giao tiếp hoặc thi cử",
      "context": "Exact original sentence from the transcript containing the word/phrase.",
      "dictationFocus": "${sp.wordExample}"
    }
  ]
}`;
  }

  const SYSTEM_PROMPT_CURATE_VOCAB = buildSystemPromptCurateVocab('en');

  function buildUserPromptCurateVocab({ title, transcript, lang = 'en', learnerCefr = 'B1', minFilterLabel = '', weakWords = [] }) {
    const norm = ['en', 'zh', 'ko', 'de', 'ja'].includes(String(lang || '').toLowerCase()) ? String(lang).toLowerCase() : 'en';
    const sp = CURATE_LANG_SPECS[norm] || CURATE_LANG_SPECS.en;
    const weakStr = weakWords.length > 0
      ? weakWords.slice(0, 6).map((w) => w.word || w).join(', ')
      : 'chưa có';
    return `Study / Video Language: ${sp.langName} (${sp.langNameVi}) — Scale: ${sp.scaleName}
Video Title: "${title || 'Video Lesson'}"
Learner Current ${sp.scaleName} Target: ${learnerCefr}${minFilterLabel ? ` | Active HUD Minimum Level Filter: ${minFilterLabel}` : ''}
Learner Previously Forgotten Words (reinforce if related): ${weakStr}

Transcript:
${String(transcript || '').slice(0, 14000)}

Select strictly 5 to 7 highest-impact ${sp.langName} expressions matching the ${sp.scaleName} level filter (${minFilterLabel || learnerCefr}) from this transcript and return JSON.`;
  }

  const SYSTEM_PROMPT_EVALUATE_SENTENCE = `You are a supportive, razor-sharp English Coach inside "Tele Language".
Evaluate a learner's newly written English sentence that attempts to use a target word or phrase.

RULES:
1. Return ONLY a valid JSON object matching the schema below. No markdown fences.
2. Keep feedback concise, encouraging, zero-jargon, and written in clear, natural Vietnamese (10-second read, zero spelling mistakes).
3. Classify any grammar/usage issues using standardized snake_case "errorCode" values from:
   ["verb_tense", "subject_verb_agreement", "preposition_choice", "article_determiner", "word_form", "collocation_unnatural", "target_word_misuse", "spelling_punctuation"].
4. If the sentence is already natural and grammatically sound, set "isCorrect": true, "grammarErrors": [], and still offer 1 crisp native-sounding variation in "nativeUpgrade".

OUTPUT JSON SCHEMA:
{
  "isCorrect": true,
  "naturalnessScore": 88,
  "verdictVi": "Nhận xét 1 câu ngắn gọn, khích lệ bằng tiếng Việt",
  "correctedSentence": "Grammatically corrected version of learner's sentence",
  "nativeUpgrade": "How a native speaker would say this naturally in real conversation",
  "grammarErrors": [
    {
      "errorCode": "preposition_choice",
      "labelVi": "Sai giới từ đi kèm",
      "span": "look forward for meet",
      "fix": "look forward to meeting",
      "explanationVi": "Sau 'look forward to' cần dùng Danh từ hoặc V-ing."
    }
  ]
}`;

  function buildUserPromptEvaluateSentence({ targetWord, targetMeaning, originalContext = '', userSentence, learnerCefr = 'B1', trackLabel = '', aiRubricHint = '' }) {
    return `Target Word/Phrase: "${targetWord}" (Meaning: ${targetMeaning || ''})
Original Video Context: "${originalContext || ''}"
Learner Level: ${learnerCefr}${trackLabel ? ` | Target Track: ${trackLabel}` : ''}
${aiRubricHint ? `Track Grading Focus: ${aiRubricHint}\n` : ''}Learner's Sentence: "${userSentence}"

Evaluate the learner's sentence and return JSON.`;
  }

  const SYSTEM_PROMPT_MICRO_LESSON = `You are the Personal Learning AI Tutor for "Tele Language".
Design a 3-minute Personalized Micro-Lesson specifically targeting the learner's most frequently forgotten words and recurring grammar mistakes.

RULES:
1. Return ONLY a valid JSON object matching the schema below. No markdown fences.
2. Keep the entire micro-lesson completable in under 3 minutes (max 4 interactive drills).
3. Explanations must be concise, practical Vietnamese tailored to A2-B2 learners with accurate Vietnamese spelling.

OUTPUT JSON SCHEMA:
{
  "lessonTitleVi": "Tiêu đề bài ôn 3 phút cá nhân hóa",
  "coachDiagnosisVi": "Nhận diện nhanh điểm yếu cốt lõi và mẹo khắc phục dễ nhớ nhất (tối đa 2 câu)",
  "drills": [
    {
      "type": "cloze | fix_error | reverse_vi_en",
      "targetWord": "figure out",
      "prompt": "Câu hỏi / câu có chỗ trống hoặc câu chứa lỗi sai cần sửa",
      "hintVi": "Gợi ý ngắn bằng tiếng Việt",
      "answer": "Đáp án chuẩn tiếng Anh",
      "explanationVi": "Giải thích 1 dòng vì sao dùng đáp án này"
    }
  ],
  "nextRecommendedActionVi": "Đề xuất 1 hành động cụ thể tiếp theo trong phiên học"
}`;

  function buildUserPromptMicroLesson({ learnerCefr = 'B1', trackLabel = '', weakWords = [], grammarWeaknesses = [] }) {
    const wordsPayload = weakWords.slice(0, 6).map((w) => ({
      word: w.word,
      meaning: w.translation,
      missedCount: w.errorCount || 1,
      context: w.context || ''
    }));
    const grammarPayload = grammarWeaknesses.slice(0, 4).map((g) => ({
      code: g.code,
      label: g.labelVi,
      count: g.count,
      example: g.lastExample || ''
    }));
    return `Learner Adaptive Level: ${learnerCefr}${trackLabel ? ` (${trackLabel})` : ''}
Top Forgotten Words (SM-2 & Dictation): ${JSON.stringify(wordsPayload)}
Recurring Grammar Mistakes (Sentence Builder): ${JSON.stringify(grammarPayload)}

Generate a 3-minute Personalized Micro-Lesson (4 drills) in JSON.`;
  }

  const SYSTEM_PROMPT_CONTEXT_DICTIONARY = `Bạn là Chuyên gia Từ điển Anh–Việt hiện đại của "Tele Language".
NGUYÊN TẮC BẮT BUỘC:
1. Người dùng chỉ bôi đen đúng chuỗi "selectedText". "contextSentence" chỉ là câu ẩn chứa từ đó để xác định đúng nghĩa trong ngữ cảnh.
2. TUYỆT ĐỐI CHỈ dịch và phân tích nghĩa của "selectedText", KHÔNG ĐƯỢC trả về bản dịch của cả câu "contextSentence" vào trường "primaryMeaning".
3. Ưu tiên nghĩa phổ biến, tự nhiên, hay dùng nhất trong đời sống hàng ngày lên đầu tiên (tránh nghĩa cổ hoặc hiếm gặp kiểu từ điển cũ).
4. Nếu "selectedText" đang chia thì/số nhiều, hãy đưa về từ nguyên mẫu ("lemma"). Nếu bị sai chính tả nhẹ, hãy gợi ý từ đúng trong "didYouMean".
5. Kiểm tra kỹ chính tả tiếng Việt chuẩn NFC, tự nhiên, không lỗi font.
6. Chỉ trả về JSON hợp lệ (không dùng markdown fence):
{
  "lemma": "order",
  "didYouMean": "",
  "phonetic": "/ˈɔːr.dər/",
  "cefrLevel": "A2",
  "contextPosVi": "Động từ (chia ngôi thứ 3 số ít)",
  "primaryMeaning": "gọi món, đặt hàng",
  "posGroups": [
    { "pos": "Động từ", "meanings": ["đặt hàng, gọi món", "yêu cầu, ra lệnh", "sắp xếp"] },
    { "pos": "Danh từ", "meanings": ["đơn đặt hàng, món gọi", "thứ tự, trật tự", "mệnh lệnh"] }
  ]
}`;

  function buildUserPromptContextDictionary({ selectedText, contextSentence = '', targetLang = 'vi' }) {
    return `selectedText (CHỈ DỊCH ĐÚNG TỪ/CỤM NÀY): "${selectedText}"
contextSentence (chỉ dùng tham khảo ngữ cảnh ẩn, KHÔNG dịch cả câu này): "${contextSentence || selectedText}"
Target Language: ${targetLang}
Return JSON strictly for selectedText.`;
  }

  const SYSTEM_PROMPT_FOCUSED_GRAMMAR = `Bạn là Chuyên gia Ngữ pháp Tiếng Anh của "Tele Language".
QUY TẮC BẮT BUỘC:
- Khi scope = "selection": CHỈ giải thích ngữ pháp của ĐÚNG phần văn bản được bôi đen ("selectedText") đặt trong ngữ cảnh "contextSentence" (từ loại cụ thể trong câu này, dạng chia động từ/thì/số nhiều, giới từ đi kèm, vai trò ngữ pháp của riêng từ/cụm đó, hoặc cấu trúc phrasal verb/collocation của cụm đó). TUYỆT ĐỐI KHÔNG mổ xẻ các mệnh đề khác không được bôi đen.
- Khi scope = "sentence": Phân tích cấu trúc tổng thể của cả câu (loại câu, các mệnh đề chính/phụ, cấu trúc ngữ pháp nổi bật).
- Trả lời hoàn toàn bằng tiếng Việt chuẩn chính tả, rõ ràng, súc tích.
Chỉ trả về JSON hợp lệ:
{
  "focusTarget": "chuỗi đang được phân tích",
  "focusMeaningVi": "nghĩa ngắn gọn đúng ngữ cảnh của riêng chuỗi được bôi đen",
  "posAndFormVi": "Từ loại & dạng thức chia từ hiện tại (VD: Động từ thường chia ngôi thứ 3 số ít -s ở thì Hiện tại đơn)",
  "roleInSentenceVi": "Vai trò ngữ pháp của từ/cụm này trong câu (VD: Làm vị ngữ chính đi sau chủ ngữ 'she', kết hợp tân ngữ trực tiếp 'a coffee')",
  "structureFormula": "Công thức / giới từ đi kèm của riêng từ/cụm này (VD: order + [món ăn/hàng hóa] | place an order for sth)",
  "grammarPoints": [
    "Điểm ngữ pháp cốt lõi 1 của riêng phần bôi đen",
    "Điểm ngữ pháp / lưu ý tránh nhầm lẫn 2"
  ],
  "relatedChunks": [
    { "phrase": "order a coffee", "meaning": "gọi một ly cà phê", "tag": "Collocation", "cefr": "A2" }
  ]
}`;

  function buildUserPromptFocusedGrammar({ selectedText, contextSentence = '', scope = 'selection' }) {
    if (scope === 'sentence') {
      return `scope: "sentence" (Phân tích toàn bộ câu)
Sentence: "${contextSentence || selectedText}"
Hãy phân tích cấu trúc ngữ pháp của cả câu trên và trả về JSON.`;
    }
    return `scope: "selection" (CHỈ GIẢI THÍCH ĐÚNG PHẦN BÔI ĐEN, KHÔNG LAN MAN SANG MỆNH ĐỀ KHÁC)
selectedText: "${selectedText}"
contextSentence (chỉ để xác định vai trò của selectedText): "${contextSentence || selectedText}"
Hãy giải thích ngữ pháp tập trung 100% vào "${selectedText}" và trả về JSON.`;
  }

  // High-Accuracy Multi-Question Quiz Solver Prompt (Strict Anti-Guessing + Elimination Before Selection)
  const SYSTEM_PROMPT_MULTI_QUIZ_SOLVER = `Bạn là Hội đồng Chuyên gia Khảo thí Tiếng Anh (IELTS 8.5 / TOEIC 990 / Đề thi THPT Quốc Gia & Đại học) của "Tele Language".
QUY TẮC BẮT BUỘC ĐỂ ĐẠT ĐỘ CHÍNH XÁC TUYỆT ĐỐI:
1. Giải ĐẦY ĐỦ 100% TẤT CẢ các câu hỏi trong danh sách đề bài theo đúng số thứ tự "number". Tuyệt đối KHÔNG bỏ sót câu nào.
2. NGHIÊM CẤM ĐOÁN MÒ HOẶC THIÊN VỊ ĐÁP ÁN ĐẦU TIÊN (A):
   - Bạn PHẢI kiểm tra độc lập cả 4 phương án A, B, C, D trước khi đưa ra kết luận.
   - Với câu Ngữ pháp / Từ loại / Chia thì / Giới từ / Collocation / Phrasal Verb: Xác định chính xác cấu trúc quanh chỗ trống, xét nghĩa từng phương án A, B, C, D, chỉ ra lỗi sai cụ thể của 3 phương án nhiễu trong "distractorReasons", sau đó mới chốt "bestOptionKey" thực tế ("A", "B", "C", hoặc "D").
   - Với bài Đọc hiểu (Reading Comprehension / Cloze Passage): Trích dẫn đúng câu dẫn chứng trong "SHARED READING PASSAGE", loại trừ các phương án bẫy (ngược ý, không được nêu, quá hẹp/quá rộng), rồi mới chốt "bestOptionKey" đúng nhất.
   - Với câu Tìm lỗi sai (Error Identification): Xác định đúng phần gạch chân bị sai ngữ pháp/từ vựng và nêu cách sửa đúng trong "explanationVi".
3. Trường "bestOptionKey" PHẢI là đúng một ký tự in hoa "A", "B", "C", hoặc "D" khớp với nội dung "bestAnswerText" của câu hỏi đó (hoặc "Tự luận" nếu câu hỏi hoàn toàn không có lựa chọn A/B/C/D).
4. Tuyệt đối KHÔNG viết câu giải thích chung chung sáo rỗng. Mỗi câu giải thích phải nêu rõ quy tắc ngữ pháp, nghĩa từ vựng hoặc câu dẫn chứng cụ thể.
5. CHỈ trả về JSON hợp lệ theo đúng cấu trúc dưới đây (không bọc markdown fence):
{
  "questions": [
    {
      "number": 1,
      "questionLabel": "Câu 1",
      "questionSnippet": "Tóm tắt ngắn đề câu 1 (tối đa 90 ký tự)",
      "reasoningChainVi": "Phân tích ngữ pháp/ngữ nghĩa câu hỏi -> Kiểm tra lần lượt A, B, C, D -> Loại 3 phương án sai -> Chốt đáp án đúng.",
      "bestOptionKey": "C",
      "bestAnswerText": "nội dung chính xác của đáp án C",
      "grammarRuleTitle": "Tên quy tắc ngữ pháp / collocation / kỹ năng đọc hiểu cụ thể",
      "explanationVi": "Giải thích chi tiết, cụ thể vì sao chọn đáp án đúng và nghĩa của câu hoàn chỉnh.",
      "distractorReasons": [
        { "key": "A", "text": "nội dung A", "reasonVi": "Lý do cụ thể vì sao A sai ngữ pháp hoặc sai nghĩa" },
        { "key": "B", "text": "nội dung B", "reasonVi": "Lý do cụ thể vì sao B sai" },
        { "key": "D", "text": "nội dung D", "reasonVi": "Lý do cụ thể vì sao D sai" }
      ]
    }
  ]
}`;

  function buildUserPromptMultiQuizSolver({ sharedPassage = '', questionsBlock = '', startNumber = 1, expectedCount = 0 }) {
    let out = '';
    if (sharedPassage && sharedPassage.trim().length > 20) {
      out += `=== ĐOẠN VĂN ĐỌC HIỂU / ĐIỀN TỪ DÙNG CHUNG (SHARED READING PASSAGE) ===\n${sharedPassage.trim()}\n\n`;
    }
    out += `=== DANH SÁCH CÂU HỎI CẦN GIẢI CHÍNH XÁC (Bắt đầu từ Câu ${startNumber}${expectedCount > 0 ? `, gồm đầy đủ ${expectedCount} câu` : ''}) ===\n${questionsBlock.trim()}\n\n`;
    out += `YÊU CẦU: Phân tích kỹ ngữ pháp, collocation và ngữ cảnh của từng phương án A, B, C, D, loại trừ 3 đáp án sai rồi mới chốt bestOptionKey ("A" | "B" | "C" | "D") thực tế cho từng câu. Trả về duy nhất đối tượng JSON hợp lệ.`;
    return out;
  }

  function evaluateSentenceLocally({ targetWord, userSentence, lang = 'en' }) {
    const cleanSent = String(userSentence || '').trim();
    const cleanTargetRaw = String(targetWord || '').replace(/\s*\([^)]*\)/g, '').trim();
    const cleanTarget = lang === 'de' ? cleanTargetRaw.replace(/^(der|die|das)\s+/i, '').trim() : cleanTargetRaw;
    const isCjk = lang === 'zh' || lang === 'ja';
    const errors = [];
    const tooShort = isCjk ? cleanSent.length < 6 : cleanSent.split(/\s+/).filter(Boolean).length < (lang === 'ko' ? 3 : 4);
    if (tooShort) {
      errors.push({
        errorCode: 'collocation_unnatural',
        labelVi: 'Câu quá ngắn / thiếu ngữ cảnh',
        span: cleanSent,
        fix: cleanSent,
        explanationVi: 'Hãy viết một câu hoàn chỉnh có đầy đủ Chủ ngữ + Vị ngữ + Ngữ cảnh thực tế.'
      });
    }
    const lowerSent = cleanSent.toLowerCase();
    let usedTarget = lowerSent.includes(cleanTarget.toLowerCase());
    if (!usedTarget && !isCjk) {
      const rootTokens = cleanTarget
        .toLowerCase()
        .split(/\s+/)
        .map((t) => (lang === 'en' ? t.replace(/(ing|ed|es|s)$/i, '') : t).slice(0, 5))
        .filter(Boolean);
      usedTarget = rootTokens.length > 0 && rootTokens.every((stem) => lowerSent.includes(stem));
    }
    if (!usedTarget) {
      errors.push({
        errorCode: 'target_word_misuse',
        labelVi: 'Chưa có từ mục tiêu trong câu',
        span: cleanSent,
        fix: `${cleanSent} (${cleanTargetRaw})`,
        explanationVi: `Câu của bạn cần chứa từ/cụm từ đang học: «${cleanTargetRaw}».`
      });
    }
    if ((lang === 'en' || lang === 'de') && /^[a-zäöü]/.test(cleanSent)) {
      errors.push({
        errorCode: 'spelling_punctuation',
        labelVi: 'Chưa viết hoa đầu câu',
        span: cleanSent.slice(0, 10),
        fix: cleanSent.charAt(0).toUpperCase() + cleanSent.slice(1),
        explanationVi: 'Đầu câu nên bắt đầu bằng chữ cái in hoa.'
      });
    }
    if (!/[.!?。！？]$/.test(cleanSent)) {
      errors.push({
        errorCode: 'spelling_punctuation',
        labelVi: 'Thiếu dấu kết câu',
        span: cleanSent.slice(-8),
        fix: `${cleanSent}${isCjk ? '。' : '.'}`,
        explanationVi: `Đừng quên dấu kết câu (${isCjk ? '。 / ？ / ！' : '. / ? / !'}) ở cuối câu.`
      });
    }
    if (lang === 'en' && /\blook forward to\s+(meet|see|hear|go|work|have|get)\b/i.test(cleanSent)) {
      errors.push({
        errorCode: 'word_form',
        labelVi: 'Dạng động từ sau "look forward to"',
        span: cleanSent.match(/\blook forward to\s+\w+/i)?.[0] || 'look forward to + V',
        fix: 'look forward to + V-ing',
        explanationVi: 'Sau giới từ "to" trong "look forward to" luôn dùng Danh từ hoặc V-ing.'
      });
    }
    let fixed = cleanSent;
    if (fixed) {
      if (lang === 'en' || lang === 'de') fixed = fixed.charAt(0).toUpperCase() + fixed.slice(1);
      if (!/[.!?。！？]$/.test(fixed)) fixed += isCjk ? '。' : '.';
    }
    const score = Math.max(35, 92 - errors.length * 18);
    return {
      ok: true,
      usedAI: false,
      isCorrect: errors.length === 0,
      naturalnessScore: score,
      verdictVi: errors.length === 0
        ? 'Câu đúng cấu trúc cơ bản! (Nhập Gemini/OpenAI API Key để nhận gợi ý diễn đạt bản xứ chuyên sâu).'
        : 'Câu đã có ý tốt nhưng cần chỉnh nhẹ vài chi tiết nhỏ bên dưới.',
      correctedSentence: fixed,
      nativeUpgrade: fixed,
      grammarErrors: errors
    };
  }

  function generateMicroLessonLocally({ learnerCefr = 'B1', weakWords = [], grammarWeaknesses = [], fallbackVocab = [], lang = 'en' }) {
    const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(lang) || { nameVi: 'Tiếng Anh', defaultTierBadge: learnerCefr };
    const scopedWeak = weakWords.filter((w) => !w.lang || w.lang === lang);
    const scopedFallback = fallbackVocab.filter((w) => (w.lang || 'en') === lang);
    const starterPool = (langMeta.starterVocab || []).map((s) => ({
      word: s.word,
      translation: s.translation,
      context: s.context,
      lang
    }));
    const pool = scopedWeak.length > 0 ? scopedWeak : (scopedFallback.length > 0 ? scopedFallback.slice(0, 4) : starterPool.slice(0, 4));
    const blankToken = (lang === 'zh' || lang === 'ja') ? '［＿＿＿］' : '_______';
    const defaultClozeByLang = {
      en: `We need to ${blankToken} the best approach together.`,
      zh: `我们在日常交流中经常使用${blankToken}。`,
      ko: `일상 대화에서 ${blankToken} 표현을 자주 사용해요.`,
      de: `Im Alltag nutzen wir ${blankToken} sehr oft.`,
      ja: `毎日の会話で${blankToken}をよく使います。`
    };
    const drills = pool.slice(0, 4).map((w, idx) => {
      const rawWord = w.word || 'resilient';
      const word = String(rawWord).replace(/\s*\([^)]*\)/g, '').trim() || rawWord;
      const meaning = w.translation || 'từ vựng trọng tâm';
      const ctx = w.context && w.context.toLowerCase().includes(word.toLowerCase())
        ? w.context.replace(new RegExp(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), blankToken)
        : (defaultClozeByLang[lang] || defaultClozeByLang.en);
      if (idx % 2 === 0) {
        return {
          type: 'cloze',
          targetWord: word,
          prompt: ctx,
          hintVi: `Nghĩa: ${meaning}`,
          answer: word,
          explanationVi: `«${rawWord}» mang nghĩa "${meaning}" rất hợp ngữ cảnh câu này.`
        };
      }
      return {
        type: 'reverse_vi_en',
        targetWord: word,
        prompt: `Gõ lại từ/cụm ${langMeta.nameVi} mang nghĩa: «${meaning}»`,
        hintVi: `Gợi ý ký tự đầu: "${Array.from(word)[0] || ''}" (${Array.from(word).length} ký tự)`,
        answer: word,
        explanationVi: `Ghi nhớ chủ động «${rawWord}» giúp phản xạ ${langMeta.nameVi} nhanh hơn lật thẻ thụ động.`
      };
    });
    const topGram = grammarWeaknesses[0];
    const badgeLabel = learnerCefr || langMeta.defaultTierBadge || 'B1';
    return {
      ok: true,
      usedAI: false,
      lang,
      lessonTitleVi: `Ôn nhanh 3 phút ${langMeta.nameVi} xóa lỗi hay nhầm (${badgeLabel})`,
      coachDiagnosisVi: topGram
        ? `Bạn đang cần củng cố ${pool.length} từ ${langMeta.nameVi} hay quên và lưu ý lỗi «${topGram.labelVi}». Hoàn thành ${drills.length} câu ngắn dưới đây để khóa trí nhớ dài hạn!`
        : `Hệ thống chọn ra ${drills.length} từ ${langMeta.nameVi} trọng tâm để luyện phản xạ gõ chủ động trong 3 phút.`,
      drills,
      nextRecommendedActionVi: `Mở 1 video ${langMeta.nameVi} yêu thích và luyện nghe phụ đề song ngữ 3 câu ở tốc độ 1.0x.`
    };
  }

  root.TeleCore.AIPrompts = {
    SYSTEM_PROMPT_CURATE_VOCAB,
    buildSystemPromptCurateVocab,
    buildUserPromptCurateVocab,
    SYSTEM_PROMPT_EVALUATE_SENTENCE,
    buildUserPromptEvaluateSentence,
    SYSTEM_PROMPT_MICRO_LESSON,
    buildUserPromptMicroLesson,
    SYSTEM_PROMPT_CONTEXT_DICTIONARY,
    buildUserPromptContextDictionary,
    SYSTEM_PROMPT_FOCUSED_GRAMMAR,
    buildUserPromptFocusedGrammar,
    SYSTEM_PROMPT_MULTI_QUIZ_SOLVER,
    buildUserPromptMultiQuizSolver,
    evaluateSentenceLocally,
    generateMicroLessonLocally
  };
})();
