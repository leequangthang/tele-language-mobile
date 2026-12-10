/*! Tele Language v6.0.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__GRAMMAR_HUB_LOADED__) return;
  root.TeleCore.__GRAMMAR_HUB_LOADED__ = true;
  if (root.TeleCore.GrammarHub) return;

  const GRAMMAR_CURRICULUM = {
  "en": {
    "tiers": [
      {
        "id": "en_a1",
        "badge": "Bậc 1 · CEFR A1",
        "title": "Nền Tảng Căn Bản Chuẩn Quốc Tế (A1 — 19 Bài)",
        "summary": "Trọn bộ 19 chuyên đề cốt lõi A1: To be, đại từ, danh từ, mạo từ, lượng từ, tính/trạng từ, giới từ, Hiện tại đơn, V-ing, tiếp diễn, trật tự câu & Can/Could"
      },
      {
        "id": "en_a2",
        "badge": "Bậc 2 · CEFR A2",
        "title": "Sơ Cấp Vững Chắc & Phản Xạ (A2)",
        "summary": "Quá khứ đơn, Quá khứ tiếp diễn, Used to / Be used to, Tương lai & So sánh, Danh động từ / To-V, Must / Have to / Should"
      },
      {
        "id": "en_b1",
        "badge": "Bậc 3 · CEFR B1",
        "title": "Trung Cấp Thực Chiến (B1)",
        "summary": "Hiện tại hoàn thành & tiếp diễn, Câu bị động, Câu điều kiện loại 1 & 2, Mệnh đề quan hệ, Câu tường thuật & Quá khứ hoàn thành"
      },
      {
        "id": "en_b2",
        "badge": "Bậc 4 · CEFR B2",
        "title": "Trung Cao Cấp & Giao Tiếp Học Thuật (B2)",
        "summary": "Tương lai tiếp diễn/hoàn thành, Điều kiện loại 3 & Wish, Suy đoán quá khứ Modal + have V3, Thể sai khiến Have/Get & Liên từ tương phản"
      },
      {
        "id": "en_c1",
        "badge": "Bậc 5 · CEFR C1",
        "title": "Học Thuật Chuyên Sâu & IELTS 7.5+ (C1)",
        "summary": "Đảo ngữ nhấn mạnh, Rút gọn mệnh đề phân từ, Điều kiện hỗn hợp & Giả định thức (Subjunctive), Câu chẻ nhấn mạnh (Cleft Sentences)"
      },
      {
        "id": "en_c2",
        "badge": "Bậc 6 · CEFR C2",
        "title": "Bậc Thầy Ngôn Ngữ & Văn Phong Bản Xứ (C2)",
        "summary": "Danh từ hóa & Ngôn ngữ rào đón học thuật (Hedging), Tỉnh lược & Thế từ nâng cao, Đảo cấu trúc diễn ngôn & Thanh điệu học thuật C2"
      }
    ],
    "topics": [
      {
        "id": "en_a1_01_be_pronouns",
        "tierId": "en_a1",
        "title": "01. Động từ To be & Đại từ nhân xưng chủ ngữ (To be & Subject pronouns)",
        "tag": "[TỪ LOẠI]",
        "formula": "I + am  |  He / She / It + is  |  You / We / They + are",
        "usageVi": "Dùng để giới thiệu tên, tuổi, nghề nghiệp, quốc tịch, trạng thái hoặc vị trí ở hiện tại.",
        "examples": [
          {
            "target": "I am a software designer, and she is my project partner.",
            "vi": "Tôi là nhà thiết kế phần mềm, còn cô ấy là cộng sự dự án của tôi."
          },
          {
            "target": "They are very friendly colleagues from Hanoi.",
            "vi": "Họ là những đồng nghiệp rất thân thiện đến từ Hà Nội."
          }
        ],
        "wrongExample": "She very kind and helpful.",
        "rightExample": "She is very kind and helpful.",
        "mistakeVi": "Người Việt hay bỏ quên động từ 'to be' trước tính từ (SAI: 'She very kind' → ĐÚNG: 'She is very kind').",
        "drills": [
          {
            "q": "My parents ______ teachers at a local high school.",
            "ans": "are",
            "explain": "Chủ ngữ số nhiều 'My parents' (= They) đi với 'are'."
          },
          {
            "q": "______ he ready for the morning presentation?",
            "ans": "Is",
            "explain": "Câu hỏi với chủ ngữ 'he' đảo 'Is' lên đầu câu."
          },
          {
            "q": "I ______ twenty-four years old.",
            "ans": "am",
            "explain": "Nói tuổi trong tiếng Anh dùng 'I am...' (không dùng 'I have 24 years')."
          }
        ]
      },
      {
        "id": "en_a1_02_object_pronouns",
        "tierId": "en_a1",
        "title": "02. Đại từ tân ngữ (Object pronouns: me, you, him, her, it, us, them)",
        "tag": "[TỪ LOẠI]",
        "formula": "S + V + me / you / him / her / it / us / them  |  Giới từ (to/for/with) + Đại từ tân ngữ",
        "usageVi": "Đứng ngay sau động từ ngoại hoặc sau giới từ để chỉ đối tượng nhận tác động của hành động.",
        "examples": [
          {
            "target": "This grammar roadmap is clear, so many learners follow it daily.",
            "vi": "Lộ trình ngữ pháp này rất rõ ràng nên nhiều người học theo dõi nó mỗi ngày."
          },
          {
            "target": "Please send the meeting notes to her before noon.",
            "vi": "Vui lòng gửi biên bản cuộc họp cho cô ấy trước buổi trưa."
          }
        ],
        "wrongExample": "Our mentor always encourages we.",
        "rightExample": "Our mentor always encourages us.",
        "mistakeVi": "Hay dùng nhầm đại từ chủ ngữ sau động từ/giới từ (SAI: 'Give it to she' → ĐÚNG: 'Give it to her').",
        "drills": [
          {
            "q": "Mr. Nam is busy now; please call ______ back at 2 PM.",
            "ans": "him",
            "explain": "Thay cho 'Mr. Nam' ở vị trí tân ngữ sau động từ 'call' → him."
          },
          {
            "q": "These flashcards are useful. I review ______ every evening.",
            "ans": "them",
            "explain": "Thay cho danh từ số nhiều 'These flashcards' → them."
          },
          {
            "q": "Can you sit next to ______ during the workshop?",
            "ans": "me",
            "explain": "Sau giới từ 'to' dùng đại từ tân ngữ 'me'."
          }
        ]
      },
      {
        "id": "en_a1_03_nouns_plurals",
        "tierId": "en_a1",
        "title": "03. Danh từ số ít & Danh từ số nhiều (Nouns & Plurals)",
        "tag": "[TỪ LOẠI]",
        "formula": "N + -s  |  -s/-sh/-ch/-x/-o + -es  |  phụ âm + y → -ies  |  Bất quy tắc: child→children, person→people",
        "usageVi": "Phân biệt một vật/người (số ít) và từ hai vật/người trở lên (số nhiều có quy tắc hoặc bất quy tắc).",
        "examples": [
          {
            "target": "Two buses stop outside our office every fifteen minutes.",
            "vi": "Hai tuyến xe buýt dừng ngay ngoài văn phòng chúng tôi mỗi mười lăm phút."
          },
          {
            "target": "Many children enjoy learning vocabulary through colorful pictures.",
            "vi": "Nhiều trẻ em thích học từ vựng qua những bức tranh đầy màu sắc."
          }
        ],
        "wrongExample": "There are three boxs and two dictionarys on the desk.",
        "rightExample": "There are three boxes and two dictionaries on the desk.",
        "mistakeVi": "Tiếng Việt không biến đổi đuôi danh từ nên người học rất hay quên thêm -s/-es hoặc thêm -s vào danh từ bất quy tắc ('childrens', 'peoples').",
        "drills": [
          {
            "q": "We visited three major ______ (city) during our summer trip.",
            "ans": "cities",
            "explain": "Tận cùng bằng phụ âm 't' + 'y' → đổi 'y' thành 'ies': cities."
          },
          {
            "q": "Several ______ (person) asked questions after the lecture.",
            "ans": "people",
            "explain": "Số nhiều phổ biến của 'person' trong giao tiếp là 'people'."
          },
          {
            "q": "Please wash those sharp kitchen ______ (knife) carefully.",
            "ans": "knives",
            "explain": "Tận cùng -fe đổi thành -ves: knives."
          }
        ]
      },
      {
        "id": "en_a1_04_countable_uncountable",
        "tierId": "en_a1",
        "title": "04. Danh từ đếm được & Không đếm được (Countable & Uncountable nouns)",
        "tag": "[TỪ LOẠI]",
        "formula": "Đếm được: a/an/two + N(s)  |  Không đếm được: KHÔNG a/an, KHÔNG -s, chia động từ SỐ ÍT (a piece of advice/information)",
        "usageVi": "Nhận diện các danh từ chất liệu, khái niệm trừu tượng không đếm trực tiếp bằng số (water, advice, information, furniture, luggage, homework).",
        "examples": [
          {
            "target": "Thank you for giving me such practical advice before the interview.",
            "vi": "Cảm ơn bạn đã cho tôi lời khuyên thực tế như vậy trước buổi phỏng vấn."
          },
          {
            "target": "All the information on this certificate is verified.",
            "vi": "Toàn bộ thông tin trên chứng chỉ này đều đã được xác thực."
          }
        ],
        "wrongExample": "She gave me two very helpful advices.",
        "rightExample": "She gave me two very helpful pieces of advice.",
        "mistakeVi": "Bẫy kinh điển: thêm 'an' hoặc '-s' vào 'advice, information, homework, equipment, furniture'!",
        "drills": [
          {
            "q": "This new medical ______ (equipment) is imported from Germany.",
            "ans": "equipment",
            "explain": "'equipment' là danh từ không đếm được → giữ nguyên không thêm -s."
          },
          {
            "q": "Your luggage ______ (be) waiting at carousel number four.",
            "ans": "is",
            "explain": "Danh từ không đếm được 'luggage' luôn chia động từ số ít → is."
          },
          {
            "q": "I need a ______ of paper to sketch the sentence diagram.",
            "ans": "piece",
            "explain": "Đơn vị đếm cho paper/advice/information là 'a piece of'."
          }
        ]
      },
      {
        "id": "en_a1_05_possessives",
        "tierId": "en_a1",
        "title": "05. Tính từ sở hữu, Đại từ sở hữu & Sở hữu cách ’s (Possessives)",
        "tag": "[TỪ LOẠI]",
        "formula": "my/your/his/her/its/our/their + N  |  mine/yours/his/hers/ours/theirs (đứng độc lập)  |  Người’s + N",
        "usageVi": "Chỉ quyền sở hữu hoặc mối quan hệ gắn kết mà không bị lặp lại danh từ đã nhắc trước đó.",
        "examples": [
          {
            "target": "This is Minh's notebook, and the blue tablet over there is mine.",
            "vi": "Đây là sổ tay của Minh, còn chiếc máy tính bảng màu xanh đằng kia là của tôi."
          },
          {
            "target": "Our team finished its weekly target ahead of schedule.",
            "vi": "Nhóm chúng tôi đã hoàn thành mục tiêu tuần sớm hơn lịch trình."
          }
        ],
        "wrongExample": "Her presentation was clear, and my was clear too.",
        "rightExample": "Her presentation was clear, and mine was clear too.",
        "mistakeVi": "Rất dễ nhầm 'its' (của nó — không dấu nháy) với 'it's' (= it is / it has), hoặc viết 'mine book' thay vì 'my book'.",
        "drills": [
          {
            "q": "Is this umbrella ______ (you), or does it belong to Lan?",
            "ans": "yours",
            "explain": "Đứng độc lập không có danh từ theo sau → dùng đại từ sở hữu 'yours'."
          },
          {
            "q": "The cat is sleeping peacefully in ______ (it) basket.",
            "ans": "its",
            "explain": "Tính từ sở hữu của vật/con vật trước danh từ 'basket' là 'its' (không có dấu nháy)."
          },
          {
            "q": "My ______ (parents) house has a small garden in front.",
            "ans": "parents'",
            "explain": "Danh từ số nhiều tận cùng bằng -s chỉ thêm dấu nháy đơn ở cuối: parents'."
          }
        ]
      },
      {
        "id": "en_a1_06_demonstratives",
        "tierId": "en_a1",
        "title": "06. Đại từ & Tính từ chỉ định (This, that, these, those)",
        "tag": "[TỪ LOẠI]",
        "formula": "Gần: this + N số ít / these + N số nhiều  |  Xa: that + N số ít / those + N số nhiều",
        "usageVi": "Trỏ trực tiếp vào người, vật hoặc thời điểm ở gần (this/these) hay ở xa (that/those) người nói.",
        "examples": [
          {
            "target": "This exercise is quite simple, whereas those questions require deeper thought.",
            "vi": "Bài tập này khá đơn giản, trong khi những câu hỏi kia đòi hỏi suy nghĩ sâu hơn."
          },
          {
            "target": "Hello, this is Huyen speaking from the customer support desk.",
            "vi": "Xin chào, đây là Huyền đang gọi từ bàn hỗ trợ khách hàng."
          }
        ],
        "wrongExample": "This flashcards help me remember collocations fast.",
        "rightExample": "These flashcards help me remember collocations fast.",
        "mistakeVi": "Hay ghép lệch số ít/số nhiều (SAI: 'these kind of books' hoặc 'this shoes' → ĐÚNG: 'these shoes').",
        "drills": [
          {
            "q": "Look at ______ dark clouds over the mountain far away!",
            "ans": "those",
            "explain": "Danh từ số nhiều 'clouds' + ở xa ('over the mountain far away') → those."
          },
          {
            "q": "______ morning I woke up at 5:30 AM feeling refreshed.",
            "ans": "This",
            "explain": "'morning' là danh từ số ít gắn với ngày hôm nay (gần) → This."
          },
          {
            "q": "Are ______ keys right here on my palm yours?",
            "ans": "these",
            "explain": "'keys' số nhiều + ở ngay gần tay người nói ('right here') → these."
          }
        ]
      },
      {
        "id": "en_a1_07_articles",
        "tierId": "en_a1",
        "title": "07. Mạo từ bất định & xác định (A, an & the)",
        "tag": "[MẠO TỪ]",
        "formula": "a + phụ âm phát âm (a university)  |  an + nguyên âm phát âm /u,e,o,a,i/ (an hour)  |  the + đối tượng đã xác định / duy nhất",
        "usageVi": "Xác định danh từ xuất hiện lần đầu chưa cụ thể (a/an) hay đã rõ với cả người nói lẫn người nghe (the).",
        "examples": [
          {
            "target": "I waited for an hour at a small cafe, and the cafe had great music.",
            "vi": "Tôi đã đợi một tiếng ở một quán cà phê nhỏ, và quán cà phê đó có nhạc rất hay."
          },
          {
            "target": "The Sun rises in the east and sets in the west.",
            "vi": "Mặt Trời mọc ở đằng đông và lặn ở đằng tây."
          }
        ],
        "wrongExample": "She studies at an university in Hanoi for a hour.",
        "rightExample": "She studies at a university in Hanoi for an hour.",
        "mistakeVi": "Chọn a/an phải dựa vào ÂM ĐẦU TIÊN KHI PHÁT ÂM chứ không nhìn chữ cái viết (an hour /aʊər/, a university /juː/).",
        "drills": [
          {
            "q": "It is ______ honor to receive this scholarship.",
            "ans": "an",
            "explain": "'honor' có âm 'h' câm, bắt đầu bằng nguyên âm /ˈɒn.ər/ → an."
          },
          {
            "q": "Could you close ______ door behind you, please?",
            "ans": "the",
            "explain": "Cả người nói và người nghe đều biết rõ cánh cửa nào trong phòng → the."
          },
          {
            "q": "My sister works as ______ architect in Da Nang.",
            "ans": "an",
            "explain": "Nghề nghiệp số ít + 'architect' bắt đầu bằng nguyên âm /ˈɑː.kɪ.tekt/ → an."
          }
        ]
      },
      {
        "id": "en_a1_08_quantifiers",
        "tierId": "en_a1",
        "title": "08. Lượng từ cốt lõi (Some, any, much & many)",
        "tag": "[LƯỢNG TỪ]",
        "formula": "some (câu khẳng định / lời mời lịch sự)  |  any (phủ định & nghi vấn)  |  many + N số nhiều  |  much + N không đếm được",
        "usageVi": "Diễn đạt số lượng ước chừng với danh từ đếm được số nhiều và danh từ không đếm được.",
        "examples": [
          {
            "target": "Would you like some warm tea before we review these sentences?",
            "vi": "Bạn có muốn dùng một chút trà ấm trước khi chúng ta ôn các câu này không?"
          },
          {
            "target": "How many new words do you practice each session, and how much time does it take?",
            "vi": "Mỗi phiên bạn luyện bao nhiêu từ mới và mất bao nhiêu thời gian?"
          }
        ],
        "wrongExample": "I don't have some free time tonight.",
        "rightExample": "I don't have any free time tonight.",
        "mistakeVi": "Dùng nhầm 'how many' cho tiền bạc/thời gian không đếm được (SAI: 'How many time / money?' → ĐÚNG: 'How much time / money?').",
        "drills": [
          {
            "q": "There aren't ______ seats left in the front row.",
            "ans": "any",
            "explain": "Câu phủ định ('aren't') đi với 'any'."
          },
          {
            "q": "How ______ water should an adult drink every day?",
            "ans": "much",
            "explain": "'water' không đếm được → How much."
          },
          {
            "q": "Would you like ______ sugar in your coffee?",
            "ans": "some",
            "explain": "Câu mời mọc lịch sự ('Would you like...?') dùng 'some' dù là câu hỏi."
          }
        ]
      },
      {
        "id": "en_a1_09_adj_adv",
        "tierId": "en_a1",
        "title": "09. Tính từ & Trạng từ chỉ cách thức (Adjectives & Adverbs)",
        "tag": "[TỪ LOẠI]",
        "formula": "Tính từ + N  |  be/look/feel/seem + Tính từ  |  Động từ thường + Trạng từ (Adj + -ly; ngoại lệ: fast, hard, well)",
        "usageVi": "Tính từ mô tả bản chất của danh từ/chủ ngữ; trạng từ mô tả cách thức một hành động diễn ra.",
        "examples": [
          {
            "target": "She is a fluent speaker, and she explains difficult concepts clearly.",
            "vi": "Cô ấy là người nói lưu loát, và cô ấy giải thích các khái niệm khó một cách rõ ràng."
          },
          {
            "target": "He worked hard all semester and performed remarkably well on the final exam.",
            "vi": "Anh ấy học tập chăm chỉ suốt học kỳ và làm bài thi cuối kỳ cực kỳ tốt."
          }
        ],
        "wrongExample": "She speaks German very good and clear.",
        "rightExample": "She speaks German very well and clearly.",
        "mistakeVi": "Nhầm 'hardly' (hầu như không) là trạng từ của 'hard' (chăm chỉ), hoặc dùng tính từ 'good' bổ nghĩa cho động từ thường thay vì 'well'!",
        "drills": [
          {
            "q": "Please drive ______ (careful) because the road is wet.",
            "ans": "carefully",
            "explain": "Bổ nghĩa cho động từ hành động 'drive' cần trạng từ → carefully."
          },
          {
            "q": "This homemade soup tastes really ______ (good).",
            "ans": "good",
            "explain": "Sau động từ tri giác/liên kết 'tastes' dùng tính từ 'good' (không dùng well)."
          },
          {
            "q": "Trains in Japan run very ______ (fast) and punctually.",
            "ans": "fast",
            "explain": "'fast' vừa là tính từ vừa là trạng từ (tuyệt đối không có từ 'fastly')."
          }
        ]
      },
      {
        "id": "en_a1_10_adverbs_frequency",
        "tierId": "en_a1",
        "title": "10. Trạng từ chỉ tần suất (Adverbs of frequency: always → never)",
        "tag": "[TỪ LOẠI]",
        "formula": "S + always / usually / often / sometimes / rarely / never + V thường  |  S + am/is/are + Trạng từ tần suất",
        "usageVi": "Chỉ mức độ lặp lại của thói quen từ 100% (always) xuống 0% (never) với quy tắc vị trí bất di bất dịch.",
        "examples": [
          {
            "target": "I usually review twenty-five flashcards right after breakfast.",
            "vi": "Tôi thường ôn hai mươi lăm thẻ từ ngay sau bữa sáng."
          },
          {
            "target": "He is never late for team meetings on Monday mornings.",
            "vi": "Anh ấy không bao giờ đi trễ trong các cuộc họp nhóm sáng thứ Hai."
          }
        ],
        "wrongExample": "She goes always to work by metro.",
        "rightExample": "She always goes to work by metro.",
        "mistakeVi": "Đặt sai vị trí: nhớ quy tắc vàng 'Đứng TRƯỚC động từ thường, đứng SAU động từ to be' ( và không dùng 'not' đi kèm 'never'!).",
        "drills": [
          {
            "q": "Viết đúng cụm (is / always) cho câu 'Our teacher ______ patient':",
            "ans": "is always",
            "explain": "Trạng từ tần suất 'always' đứng SAU động từ to be 'is' → is always."
          },
          {
            "q": "They ______ (never / eat) heavy meals late at night.",
            "ans": "never eat",
            "explain": "Đứng trước động từ thường 'eat'; chủ ngữ 'They' giữ nguyên mẫu → never eat."
          },
          {
            "q": "How ______ do you back up your study notes?",
            "ans": "often",
            "explain": "Hỏi mức độ thường xuyên dùng cụm cố định 'How often...?'."
          }
        ]
      },
      {
        "id": "en_a1_11_prepositions",
        "tierId": "en_a1",
        "title": "11. Giới từ chỉ thời gian & nơi chốn (Prepositions: in, on, at)",
        "tag": "[GIỚI TỪ]",
        "formula": "IN + tháng/năm/mùa/buổi/thành phố  |  ON + thứ/ngày cụ thể/bề mặt/tầng  |  AT + giờ đồng hồ/địa điểm cụ thể (at home/work)",
        "usageVi": "Định vị chính xác mốc thời gian và không gian từ rộng (in) → vừa/bề mặt (on) → điểm cụ thể (at).",
        "examples": [
          {
            "target": "Our online class starts at 8:00 PM on Wednesday in October.",
            "vi": "Lớp học trực tuyến của chúng tôi bắt đầu lúc 8 giờ tối thứ Tư trong tháng Mười."
          },
          {
            "target": "She left her laptop on the desk at the library in Hanoi.",
            "vi": "Cô ấy để máy tính xách tay trên bàn ở thư viện tại Hà Nội."
          }
        ],
        "wrongExample": "The workshop takes place in Friday morning at 9 AM.",
        "rightExample": "The workshop takes place on Friday morning at 9 AM.",
        "mistakeVi": "Khi đã có Thứ hoặc Ngày cụ thể (Monday morning, May 15th) thì BẮT BUỘC dùng ON (on Monday morning), không dùng 'in'!",
        "drills": [
          {
            "q": "My birthday is ______ July 20th.",
            "ans": "on",
            "explain": "Có ngày cụ thể trong tháng (July 20th) → bắt buộc dùng 'on'."
          },
          {
            "q": "Most shops close early ______ night in this quiet town.",
            "ans": "at",
            "explain": "Cụm cố định chỉ ban đêm là 'at night' (khác với in the morning/evening)."
          },
          {
            "q": "Many international tech companies have offices ______ Ho Chi Minh City.",
            "ans": "in",
            "explain": "Trước tên thành phố/quốc gia lớn dùng giới từ 'in'."
          }
        ]
      },
      {
        "id": "en_a1_present_simple",
        "tierId": "en_a1",
        "title": "12. Thì Hiện tại đơn (Present simple — Thói quen, Lịch trình & Chân lý)",
        "tag": "[THÌ]",
        "formula": "(+) S + V(s/es)  |  (-) S + do/does + not + V  |  (?) Do/Does + S + V?",
        "usageVi": "Diễn tả thói quen lặp lại hàng ngày, lịch trình cố định (tàu xe, giờ mở cửa) hoặc chân lý hiển nhiên. Đi kèm: always, usually, often, every day.",
        "examples": [
          {
            "target": "I set an alarm for 11 PM and leave my phone outside the bedroom.",
            "vi": "Tôi đặt báo thức lúc 11 giờ đêm và để điện thoại bên ngoài phòng ngủ."
          },
          {
            "target": "She drinks a cup of black coffee every morning before work.",
            "vi": "Cô ấy uống một tách cà phê đen mỗi sáng trước giờ làm."
          }
        ],
        "mistakeVi": "Người Việt rất hay quên chia -s/-es với chủ ngữ ngôi thứ 3 số ít (he/she/it) hoặc vừa dùng \"is\" vừa dùng động từ thường (SAI: \"I am work here\" → ĐÚNG: \"I work here\").",
        "drills": [
          {
            "q": "My brother ______ (go) to the gym three times a week.",
            "ans": "goes",
            "explain": "Chủ ngữ số ít \"My brother\" + động từ kết thúc bằng -o thêm -es → goes."
          },
          {
            "q": "______ you usually read books before going to sleep?",
            "ans": "Do",
            "explain": "Câu hỏi hiện tại đơn với chủ ngữ \"you\" mượn trợ động từ Do."
          }
        ]
      },
      {
        "id": "en_a1_13_like_ving",
        "tierId": "en_a1",
        "title": "13. Động từ chỉ sở thích + Danh động từ (Like, love, enjoy & hate + V-ing)",
        "tag": "[DẠNG THỨC ĐỘNG TỪ]",
        "formula": "S + like / love / enjoy / hate / don't mind + V-ing  (khác với: would like + to V)",
        "usageVi": "Diễn đạt sở thích lâu dài, niềm vui hoặc sự không thích đối với một hoạt động.",
        "examples": [
          {
            "target": "I really enjoy listening to bilingual podcasts while commuting.",
            "vi": "Tôi thực sự thích nghe podcast song ngữ trong lúc đi làm."
          },
          {
            "target": "She loves cooking traditional dishes, though she hates washing greasy pans.",
            "vi": "Cô ấy rất thích nấu món ăn truyền thống dù ghét rửa chảo dầu mỡ."
          }
        ],
        "wrongExample": "He enjoys to read science articles in the evening.",
        "rightExample": "He enjoys reading science articles in the evening.",
        "mistakeVi": "Sau 'enjoy' và 'mind' CHỈ dùng V-ing (tuyệt đối không có 'enjoy to do'); riêng 'would like' (muốn lịch sự lúc này) thì cộng 'to V'!",
        "drills": [
          {
            "q": "My brother doesn't mind ______ (help) me test my vocabulary.",
            "ans": "helping",
            "explain": "Sau 'don't/doesn't mind' bắt buộc dùng V-ing → helping."
          },
          {
            "q": "Would you like ______ (join) our weekend speaking club?",
            "ans": "to join",
            "explain": "Cấu trúc mời lịch sự 'Would you like + to V' → to join."
          },
          {
            "q": "Many students love ______ (practice) pronunciation with native audio.",
            "ans": "practicing",
            "explain": "love + V-ing (practicing / practising) chỉ sở thích thường xuyên."
          }
        ]
      },
      {
        "id": "en_a1_present_cont",
        "tierId": "en_a1",
        "title": "14. Thì Hiện tại tiếp diễn (Present continuous — Hành động đang diễn ra)",
        "tag": "[THÌ]",
        "formula": "S + am / is / are + V-ing",
        "usageVi": "Diễn tả hành động đang diễn ra ngay lúc nói, xu hướng tạm thời quanh hiện tại, hoặc kế hoạch chắc chắn đã chốt lịch trong tương lai gần.",
        "examples": [
          {
            "target": "More young people are learning a second foreign language this year.",
            "vi": "Ngày càng nhiều người trẻ đang học thêm ngoại ngữ thứ hai trong năm nay."
          },
          {
            "target": "We are meeting the design team at 3 PM this afternoon.",
            "vi": "Chiều nay lúc 3 giờ chúng tôi có lịch họp với nhóm thiết kế."
          }
        ],
        "mistakeVi": "Không chia V-ing với các động từ chỉ nhận thức, sở hữu, cảm xúc tĩnh (know, understand, want, need, belong, prefer).",
        "drills": [
          {
            "q": "Please be quiet! Everyone ______ (focus) on the writing test right now.",
            "ans": "is focusing",
            "explain": "\"Everyone\" luôn chia động từ số ít → is focusing."
          },
          {
            "q": "I ______ (understand) your point clearly now.",
            "ans": "understand",
            "explain": "\"understand\" là động từ trạng thái (stative verb), giữ ở hiện tại đơn."
          }
        ]
      },
      {
        "id": "en_a1_15_word_order",
        "tierId": "en_a1",
        "title": "15. Trật tự từ cơ bản trong câu tiếng Anh (Basic word order: SVOMPT)",
        "tag": "[CẤU TRÚC CÂU]",
        "formula": "Chủ ngữ (S) + Động từ (V) + Tân ngữ (O) + Cách thức (Manner) + Nơi chốn (Place) + Thời gian (Time)",
        "usageVi": "Khung xương sống giúp đặt câu tiếng Anh trôi chảy, không bao giờ chèn trạng ngữ lung tung giữa động từ và tân ngữ.",
        "examples": [
          {
            "target": "She reads bilingual stories quietly in her room every night.",
            "vi": "Cô ấy đọc truyện song ngữ một cách yên tĩnh trong phòng mỗi tối."
          },
          {
            "target": "We discussed the new roadmap carefully at the office yesterday.",
            "vi": "Hôm qua chúng tôi đã thảo luận lộ trình mới một cách kỹ lưỡng tại văn phòng."
          }
        ],
        "wrongExample": "He reviews every morning his flashcards at home.",
        "rightExample": "He reviews his flashcards at home every morning.",
        "mistakeVi": "Lỗi phổ biến: chèn trạng từ/thời gian vào giữa Động từ và Tân ngữ (SAI: 'I speak very well English' → ĐÚNG: 'I speak English very well') hoặc đặt Nơi chốn sau Thời gian.",
        "drills": [
          {
            "q": "Sắp xếp cụm cuối câu chuẩn (every day / to work): She walks ______.",
            "ans": "to work every day",
            "explain": "Nơi chốn (to work) đứng TRƯỚC Thời gian (every day)."
          },
          {
            "q": "Sắp xếp chuẩn (fluent English / speaks / fluently): Minh speaks ______.",
            "ans": "English fluently",
            "explain": "Tân ngữ 'English' đi liền sau động từ 'speaks', rồi mới tới trạng từ 'fluently'."
          },
          {
            "q": "I met my old teacher ______ (yesterday / at the station).",
            "ans": "at the station yesterday",
            "explain": "Place (at the station) đứng trước Time (yesterday)."
          }
        ]
      },
      {
        "id": "en_a1_16_negatives_questions",
        "tierId": "en_a1",
        "title": "16. Câu phủ định & Câu hỏi Yes/No (Negatives & Yes/No questions)",
        "tag": "[CẤU TRÚC CÂU]",
        "formula": "To be: S + am/is/are + not | Am/Is/Are + S...?  |  V thường: S + don't/doesn't + V | Do/Does + S + V?",
        "usageVi": "Quy tắc tách bạch tuyệt đối giữa nhóm động từ 'to be / modal' (tự thêm not, tự đảo) và nhóm 'động từ thường' (phải mượn do/does/did).",
        "examples": [
          {
            "target": "Are you free right now, or do you need ten more minutes?",
            "vi": "Bây giờ bạn có rảnh không, hay bạn cần thêm mười phút nữa?"
          },
          {
            "target": "He isn't tired at all, and he doesn't want to stop practicing.",
            "vi": "Anh ấy chẳng mệt chút nào và cũng không muốn ngừng luyện tập."
          }
        ],
        "wrongExample": "Are you agree with this study plan?",
        "rightExample": "Do you agree with this study plan?",
        "mistakeVi": "Lỗi ghép chồng 'to be' với động từ thường trong câu hỏi/phủ định (SAI: 'Are you agree?' / 'I am not agree' → ĐÚNG: 'Do you agree?' / 'I don't agree').",
        "drills": [
          {
            "q": "______ your laptop have a built-in microphone?",
            "ans": "Does",
            "explain": "'have' là động từ thường + chủ ngữ số ít 'your laptop' → mượn Does."
          },
          {
            "q": "______ the library open on Sunday afternoons?",
            "ans": "Is",
            "explain": "'open' ở đây là tính từ ('mở cửa'), không có động từ thường → dùng Is."
          },
          {
            "q": "She ______ (not / know) the password to the guest Wi-Fi.",
            "ans": "doesn't know",
            "explain": "Động từ thường 'know' + chủ ngữ 'She' → doesn't know."
          }
        ]
      },
      {
        "id": "en_a1_17_wh_questions",
        "tierId": "en_a1",
        "title": "17. Câu hỏi lấy thông tin (Wh-questions: What, Where, When, Who, Why, How)",
        "tag": "[CẤU TRÚC CÂU]",
        "formula": "Wh-word + am/is/are + S?  |  Wh-word + do/does + S + V?  |  Who + V(s/es) + O? (Khi Who làm chủ ngữ)",
        "usageVi": "Khai thác thông tin chi tiết về vật (What), nơi chốn (Where), thời gian (When), lý do (Why), cách thức/mức độ (How long/much/often).",
        "examples": [
          {
            "target": "How long does it take you to finish one 25-word vocabulary unit?",
            "vi": "Bạn mất bao lâu để hoàn thành một bài từ vựng 25 từ?"
          },
          {
            "target": "Who designed this interactive pronunciation studio?",
            "vi": "Ai đã thiết kế phòng luyện phát âm tương tác này?"
          }
        ],
        "wrongExample": "Why she is learning three languages at once?",
        "rightExample": "Why is she learning three languages at once?",
        "mistakeVi": "Quên đảo trợ động từ sau từ để hỏi (SAI: 'Where you live?' → ĐÚNG: 'Where do you live?'); ngược lại khi 'Who/What' làm CHỦ NGỮ thì không mượn do/does ('Who called you?').",
        "drills": [
          {
            "q": "______ time does the last metro train leave?",
            "ans": "What",
            "explain": "Hỏi giờ cụ thể dùng 'What time...'."
          },
          {
            "q": "Where ______ your cousin study graphic design?",
            "ans": "does",
            "explain": "Chủ ngữ số ít 'your cousin' + động từ nguyên mẫu 'study' → does."
          },
          {
            "q": "______ inspires you most in your career?",
            "ans": "Who",
            "explain": "Hỏi 'Ai' đóng vai trò chủ ngữ đứng liền trước động từ số ít 'inspires' → Who."
          }
        ]
      },
      {
        "id": "en_a1_there_modals",
        "tierId": "en_a1",
        "title": "18. Cấu trúc giới thiệu sự tồn tại (There is / There are)",
        "tag": "[CẤU TRÚC CÂU]",
        "formula": "There is + N số ít / không đếm được  |  There are + N số nhiều  |  S + can/should + V nguyên mẫu",
        "usageVi": "Giới thiệu sự tồn tại của sự vật ở một nơi chốn (\"Có...\") và diễn đạt khả năng (can) hoặc lời khuyên nhẹ nhàng (should).",
        "examples": [
          {
            "target": "There is a quiet small cafe near my apartment where I often study.",
            "vi": "Có một quán cà phê nhỏ yên tĩnh gần căn hộ nơi tôi hay ngồi học."
          },
          {
            "target": "You should read the model answer aloud three times to build fluency.",
            "vi": "Bạn nên đọc to bản đáp án mẫu 3 lần để tạo độ trôi chảy."
          }
        ],
        "mistakeVi": "Tránh dịch từng chữ tiếng Việt \"Có nhiều người...\" thành \"Have many people...\" — trong tiếng Anh bắt buộc dùng \"There are many people...\".",
        "drills": [
          {
            "q": "______ there any good bookstores on this street?",
            "ans": "Are",
            "explain": "\"bookstores\" là danh từ số nhiều → đảo Are lên trước there."
          },
          {
            "q": "He should ______ (sleep) earlier to feel more energetic.",
            "ans": "sleep",
            "explain": "Sau động từ khuyết thiếu (can/should/must) luôn là động từ nguyên mẫu không \"to\"."
          }
        ]
      },
      {
        "id": "en_a1_19_can_could_imperatives",
        "tierId": "en_a1",
        "title": "19. Động từ khuyết thiếu Can, Could & Câu mệnh lệnh (Can, could & Imperatives)",
        "tag": "[ĐỘNG TỪ KHUYẾT THIẾU]",
        "formula": "S + can / can't / could + V nguyên mẫu  |  Could you please + V?  |  Mệnh lệnh: V nguyên mẫu! / Don't + V!",
        "usageVi": "Diễn tả năng lực hiện tại (can), khả năng quá khứ hoặc lời nhờ vả lịch sự (could), và hướng dẫn/nhắc nhở trực tiếp (Imperatives).",
        "examples": [
          {
            "target": "Could you speak a little more slowly so I can catch every word?",
            "vi": "Bạn có thể nói chậm hơn một chút để tôi nghe kịp từng từ được không?"
          },
          {
            "target": "Repeat each collocation aloud three times, and don't skip the usage notes!",
            "vi": "Hãy đọc to mỗi cụm từ ba lần và đừng bỏ qua phần lưu ý cách dùng nhé!"
          }
        ],
        "wrongExample": "Please don't to open the exam booklet yet.",
        "rightExample": "Please don't open the exam booklet yet.",
        "mistakeVi": "Thêm 'to' hoặc chia '-s' sau can/could (SAI: 'He cans swim' / 'can to swim' → ĐÚNG: 'He can swim'), hoặc dùng 'No + V' thay vì 'Don't + V' ở câu mệnh lệnh phủ định.",
        "drills": [
          {
            "q": "______ you please send me the PDF worksheet?",
            "ans": "Could",
            "explain": "Lời nhờ lịch sự trong giao tiếp dùng 'Could you please + V?'."
          },
          {
            "q": "______ (not / forget) to review your starred flashcards tonight!",
            "ans": "Don't forget",
            "explain": "Câu mệnh lệnh phủ định bắt đầu bằng Don't + V nguyên mẫu."
          },
          {
            "q": "When my grandfather was young, he ______ swim across that river.",
            "ans": "could",
            "explain": "Khả năng chung trong quá khứ dùng 'could'."
          }
        ]
      },
      {
        "id": "en_a2_past_simple",
        "tierId": "en_a2",
        "title": "Thì Quá Khứ Đơn (Past Simple) — Kể lại trải nghiệm đã qua",
        "tag": "Trọng tâm A2",
        "formula": "(+) S + V2/ed  |  (-) S + did not (didn't) + V nguyên mẫu  |  (?) Did + S + V?",
        "usageVi": "Kể lại sự việc đã xảy ra và chấm dứt hoàn toàn trong quá khứ (yesterday, last week, in 2024, two weeks ago, during my university years).",
        "examples": [
          {
            "target": "For the first two weeks, I tossed and turned for a long time.",
            "vi": "Trong hai tuần đầu tiên, tôi đã nằm trằn trọc rất lâu."
          },
          {
            "target": "I didn't realize how much time I wasted scrolling on my phone.",
            "vi": "Tôi đã không nhận ra mình lãng phí bao nhiêu thời gian chỉ để lướt điện thoại."
          }
        ],
        "mistakeVi": "Khi đã có \"didn't\" hoặc \"Did\", động từ chính phải trả về nguyên mẫu (SAI: \"I didn't went\" → ĐÚNG: \"I didn't go\").",
        "drills": [
          {
            "q": "During my university years, I ______ (have) a habit of staying up late.",
            "ans": "had",
            "explain": "Quá khứ bất quy tắc của \"have\" là \"had\"."
          },
          {
            "q": "We didn't ______ (watch) the movie last night because we were tired.",
            "ans": "watch",
            "explain": "Sau didn't dùng động từ nguyên mẫu \"watch\"."
          }
        ]
      },
      {
        "id": "en_a2_past_continuous",
        "tierId": "en_a2",
        "title": "Thì Quá Khứ Tiếp Diễn vs. Quá Khứ Đơn (Past Continuous & When / While)",
        "tag": "Phối thì A2",
        "formula": "S + was / were + V-ing  |  While + S + was/were V-ing, S + V2/ed (hành động đang diễn ra thì hành động khác cắt ngang)",
        "usageVi": "Mô tả bối cảnh đang diễn ra tại một thời điểm xác định trong quá khứ hoặc hành động nền bị một sự việc ngắn cắt ngang.",
        "examples": [
          {
            "target": "I was taking notes on a grammar lesson when the courier rang the doorbell.",
            "vi": "Tôi đang ghi chép bài học ngữ pháp thì nhân viên giao hàng bấm chuông."
          },
          {
            "target": "While we were waiting at the airport lounge, we practiced twenty German phrases.",
            "vi": "Trong lúc đang đợi ở phòng chờ sân bay, chúng tôi đã luyện hai mươi mẫu câu tiếng Đức."
          }
        ],
        "wrongExample": "When I was walking home, I was seeing an old classmate.",
        "rightExample": "When I was walking home, I saw an old classmate.",
        "mistakeVi": "Chia nhầm 'was' cho 'we/you/they' hoặc chia V-ing cho cả hành động ngắn cắt ngang sau 'when'.",
        "drills": [
          {
            "q": "At 8 PM last night, my sister ______ (prepare) her slides.",
            "ans": "was preparing",
            "explain": "Mốc giờ cụ thể trong quá khứ ('At 8 PM last night') + chủ ngữ số ít → was preparing."
          },
          {
            "q": "What ______ you doing when the power went out?",
            "ans": "were",
            "explain": "Chủ ngữ 'you' ở quá khứ tiếp diễn đi với 'were'."
          },
          {
            "q": "While he was cooking, he accidentally ______ (drop) a spoon.",
            "ans": "dropped",
            "explain": "Hành động ngắn cắt ngang chia Quá khứ đơn → dropped."
          }
        ]
      },
      {
        "id": "en_a2_used_to",
        "tierId": "en_a2",
        "title": "Phân biệt Used to + V • Be used to + V-ing • Get used to + V-ing",
        "tag": "Hay nhầm A2",
        "formula": "used to + V (đã từng)  |  be used to + N/V-ing (đã quen)  |  get used to + N/V-ing (dần quen)",
        "usageVi": "Bộ ba cực kỳ thực dụng khi kể về sự thay đổi thói quen từ quá khứ đến hiện tại.",
        "examples": [
          {
            "target": "I used to stay up until 2 or 3 AM, but gradually my body got used to waking up early.",
            "vi": "Tôi từng thức đến 2, 3 giờ sáng, nhưng dần dần cơ thể đã quen với việc dậy sớm."
          },
          {
            "target": "She is used to working in a fast-paced international team.",
            "vi": "Cô ấy đã quen làm việc trong môi trường quốc tế nhịp độ nhanh."
          }
        ],
        "mistakeVi": "Sau \"be used to\" và \"get used to\", chữ \"to\" là GIỚI TỪ nên bắt buộc cộng Danh từ hoặc V-ing, tuyệt đối không dùng V nguyên mẫu!",
        "drills": [
          {
            "q": "It took me two weeks to get used to ______ (leave) my phone outside the room.",
            "ans": "leaving",
            "explain": "get used to + V-ing → leaving."
          },
          {
            "q": "He ______ to drink three cups of milk tea a day, but he stopped.",
            "ans": "used",
            "explain": "Thói quen trong quá khứ nay đã bỏ → used to + V."
          }
        ]
      },
      {
        "id": "en_a2_future_comparison",
        "tierId": "en_a2",
        "title": "Tương lai (Will vs. Be going to) & Cấu trúc So sánh",
        "tag": "Cốt lõi A2",
        "formula": "be going to + V (kế hoạch có trước)  |  adj-er / more + adj + than (so sánh hơn)",
        "usageVi": "Dùng \"be going to\" cho dự định đã lên kế hoạch hoặc dự đoán có căn cứ rõ rệt; dùng \"will\" cho quyết định tức thời lúc nói. So sánh hơn giúp đối chiếu trước và sau khi thay đổi.",
        "examples": [
          {
            "target": "Now I wake up earlier, my mind is clearer, and I get more work done than before.",
            "vi": "Bây giờ tôi dậy sớm hơn, đầu óc minh mẫn hơn và làm được nhiều việc hơn trước."
          },
          {
            "target": "I am going to start a 30-day English writing challenge next Monday.",
            "vi": "Tôi dự định bắt đầu thử thách viết tiếng Anh 30 ngày vào thứ Hai tới."
          }
        ],
        "mistakeVi": "Tính từ ngắn 1 âm tiết thêm -er (clear → clearer, early → earlier), không dùng \"more clear\" hay \"more early\".",
        "drills": [
          {
            "q": "Working in the morning makes me ______ (productive) than staying up late.",
            "ans": "more productive",
            "explain": "\"productive\" là tính từ dài 3 âm tiết → more productive."
          },
          {
            "q": "Look at those dark clouds! It ______ (rain) very soon.",
            "ans": "is going to rain",
            "explain": "Dự đoán có dấu hiệu thực tế trước mắt dùng be going to."
          }
        ]
      },
      {
        "id": "en_a2_gerunds_infinitives",
        "tierId": "en_a2",
        "title": "Danh Động Từ V-ing & Động Từ Nguyên Mẫu To-V (Gerunds & Infinitives)",
        "tag": "Cốt lõi A2",
        "formula": "decide/plan/hope/promise/want + to V  |  avoid/consider/finish/keep/suggest + V-ing  |  Giới từ + V-ing",
        "usageVi": "Nắm vững nhóm động từ theo sau bởi 'to V', nhóm theo sau bởi 'V-ing' và các động từ đổi nghĩa (remember/stop/try + to V vs V-ing).",
        "examples": [
          {
            "target": "She decided to enroll in an intensive speaking course after finishing her thesis.",
            "vi": "Cô ấy đã quyết định đăng ký khóa luyện nói chuyên sâu sau khi hoàn thành luận văn."
          },
          {
            "target": "Please remember to lock the door, because I clearly remember locking it yesterday.",
            "vi": "Hãy nhớ khóa cửa nhé (việc cần làm), vì tôi nhớ rõ hôm qua mình đã khóa rồi (ký ức)."
          }
        ],
        "wrongExample": "He suggested to take a short break before the test.",
        "rightExample": "He suggested taking a short break before the test.",
        "mistakeVi": "Dùng 'suggest someone to do' (SAI! Phải dùng 'suggest V-ing' hoặc 'suggest that someone (should) do').",
        "drills": [
          {
            "q": "We plan ______ (launch) the mobile study mode next month.",
            "ans": "to launch",
            "explain": "Sau 'plan' dùng động từ nguyên mẫu có 'to' → to launch."
          },
          {
            "q": "You should avoid ______ (translate) word by word in your head.",
            "ans": "translating",
            "explain": "Sau 'avoid' bắt buộc dùng V-ing → translating."
          },
          {
            "q": "Thank you for ______ (share) these detailed study notes.",
            "ans": "sharing",
            "explain": "Sau mọi giới từ (for/in/at/about/without) luôn dùng V-ing → sharing."
          }
        ]
      },
      {
        "id": "en_a2_modals_obligation",
        "tierId": "en_a2",
        "title": "Động Từ Khuyết Thiếu Chỉ Bắt Buộc & Lời Khuyên (Must, Have to, Should)",
        "tag": "Giao tiếp A2",
        "formula": "must + V (bắt buộc chủ quan) | have/has to + V (quy định) | mustn't + V (CẤM) ≠ don't have to + V (KHÔNG CẦN)",
        "usageVi": "Phân biệt rạch ròi sắc thái bắt buộc, lời khuyên và cặp phủ định trái nghĩa hoàn toàn 'mustn't' vs 'don't have to'.",
        "examples": [
          {
            "target": "Candidates mustn't bring phones into the exam hall, and you don't have to print the ticket.",
            "vi": "Thí sinh bị cấm mang điện thoại vào phòng thi, và bạn không cần phải in vé giấy."
          },
          {
            "target": "You ought to rest your eyes for five minutes every hour.",
            "vi": "Bạn nên cho mắt nghỉ ngơi năm phút sau mỗi giờ làm việc."
          }
        ],
        "wrongExample": "Tomorrow is Sunday, so we mustn't wake up early.",
        "rightExample": "Tomorrow is Sunday, so we don't have to wake up early.",
        "mistakeVi": "Bẫy lớn nhất A2: dịch 'don't have to' là 'không được phép' — thực tế 'don't have to' nghĩa là 'không cần thiết phải làm', còn 'cấm' phải là 'mustn't'!",
        "drills": [
          {
            "q": "Visitors ______ smoke inside the hospital building; it is strictly forbidden.",
            "ans": "mustn't",
            "explain": "Cấm đoán tuyệt đối ('strictly forbidden') → mustn't."
          },
          {
            "q": "Because entry is free, students ______ (not / have to) buy tickets.",
            "ans": "don't have to",
            "explain": "Không cần thiết phải mua vé → don't have to."
          },
          {
            "q": "Does she ______ to wear a uniform at her new bank?",
            "ans": "have",
            "explain": "Trong câu hỏi mượn Does, 'has to' trở về nguyên mẫu 'have to' → have."
          }
        ]
      },
      {
        "id": "en_b1_present_perfect",
        "tierId": "en_b1",
        "title": "Thì Hiện Tại Hoàn Thành (Present Perfect) vs. Quá Khứ Đơn",
        "tag": "Trọng tâm B1",
        "formula": "S + have / has + V3/ed  (since + mốc thời gian / for + khoảng thời gian)",
        "usageVi": "Nhấn mạnh hành động bắt đầu trong quá khứ kéo dài đến hiện tại, trải nghiệm sống (ever/never), hoặc kết quả còn lưu lại rõ rệt ở hiện tại.",
        "examples": [
          {
            "target": "My skin and focus have improved significantly since I changed my sleep schedule.",
            "vi": "Làn da và độ tập trung của tôi đã cải thiện rõ rệt kể từ khi tôi đổi giờ giấc ngủ."
          },
          {
            "target": "I have practiced Vietnamese-to-English writing for three months.",
            "vi": "Tôi đã luyện viết dịch Việt – Anh được ba tháng nay."
          }
        ],
        "mistakeVi": "Khi câu có mốc thời gian quá khứ xác định (yesterday, in 2022, last month), BẮT BUỘC dùng Quá khứ đơn, không được dùng Hiện tại hoàn thành.",
        "drills": [
          {
            "q": "She ______ (work) at this tech company since she graduated.",
            "ans": "has worked",
            "explain": "Mệnh đề sau \"since\" chia quá khứ đơn, mệnh đề chính chia hiện tại hoàn thành → has worked."
          },
          {
            "q": "We ______ (complete) 20 lessons so far this month.",
            "ans": "have completed",
            "explain": "\"so far\" (cho tới nay) là dấu hiệu kinh điển của Hiện tại hoàn thành."
          }
        ]
      },
      {
        "id": "en_b1_present_perfect_cont",
        "tierId": "en_b1",
        "title": "Hiện Tại Hoàn Thành Tiếp Diễn (Present Perfect Continuous — have/has been V-ing)",
        "tag": "Chiều sâu B1",
        "formula": "S + have / has + been + V-ing  (nhấn mạnh TÍNH LIÊN TỤC kéo dài; khác HTHT thường nhấn mạnh SỐ LƯỢNG / KẾT QUẢ hoàn tất)",
        "usageVi": "Nhấn mạnh quá trình miệt mài kéo dài từ quá khứ tới hiện tại và còn để lại dấu hiệu trực quan (mệt, ướt mưa, tiến bộ).",
        "examples": [
          {
            "target": "I have been practicing shadowing for forty minutes, and I have mastered three dialogues.",
            "vi": "Tôi đã luyện nói nhại liên tục suốt bốn mươi phút (quá trình), và đã thuộc vững ba đoạn hội thoại (kết quả đếm được)."
          },
          {
            "target": "How long has she been researching renewable energy policies?",
            "vi": "Cô ấy đã nghiên cứu chính sách năng lượng tái tạo liên tục được bao lâu rồi?"
          }
        ],
        "wrongExample": "I have been knowing my best friend for ten years.",
        "rightExample": "I have known my best friend for ten years.",
        "mistakeVi": "Khi nêu CON SỐ ĐẾM ĐƯỢC kết quả hoàn tất (three emails, five chapters) hoặc động từ trạng thái (know, own) thì phải dùng HTHT thường (have written), không dùng been V-ing!",
        "drills": [
          {
            "q": "Your eyes look tired. Have you ______ staring at the screen all afternoon?",
            "ans": "been",
            "explain": "have you been + V-ing nhấn mạnh hành động kéo dài để lại dấu vết ở hiện tại."
          },
          {
            "q": "She ______ (write) four comprehensive reports since Monday morning.",
            "ans": "has written",
            "explain": "Có con số kết quả hoàn tất 'four comprehensive reports' → dùng HTHT đơn has written."
          },
          {
            "q": "It ______ (rain) steadily since dawn, so the streets are wet.",
            "ans": "has been raining",
            "explain": "Mưa kéo dài liên tục từ bình minh tới giờ → has been raining."
          }
        ]
      },
      {
        "id": "en_b1_passive_voice",
        "tierId": "en_b1",
        "title": "Câu Bị Động Qua Các Thì & Khuyết Thiếu (Passive Voice in Context)",
        "tag": "Trọng tâm B1",
        "formula": "S (đối tượng chịu tác động) + be (chia theo thì) + V3/ed + (by O)  |  Modal + be + V3/ed",
        "usageVi": "Chuyển trọng tâm sang sự vật/kết quả công việc hoặc quy trình khách quan khi tác nhân không quan trọng hoặc đã hiển nhiên.",
        "examples": [
          {
            "target": "All user progress is encrypted and backed up automatically across devices.",
            "vi": "Toàn bộ tiến độ của người dùng được mã hóa và sao lưu tự động trên các thiết bị."
          },
          {
            "target": "The community library was renovated last autumn and can be accessed free of charge.",
            "vi": "Thư viện cộng đồng đã được cải tạo vào mùa thu năm ngoái và có thể truy cập miễn phí."
          }
        ],
        "wrongExample": "A sudden power outage was occurred during the storm.",
        "rightExample": "A sudden power outage occurred during the storm.",
        "mistakeVi": "Chia bị động cho nội động từ không có tân ngữ (SAI: 'The accident was happened' / 'was disappeared' → ĐÚNG: 'The accident happened').",
        "drills": [
          {
            "q": "This ancient bridge ______ (build) more than two centuries ago.",
            "ans": "was built",
            "explain": "Bị động quá khứ đơn ('two centuries ago') + chủ ngữ số ít → was built."
          },
          {
            "q": "All applications must ______ (submit) before midnight on Friday.",
            "ans": "be submitted",
            "explain": "Bị động với động từ khuyết thiếu: must + be + V3/ed → be submitted."
          },
          {
            "q": "Over ten thousand trees have ______ planted along the highway.",
            "ans": "been",
            "explain": "Bị động hiện tại hoàn thành: have/has + been + V3/ed → been."
          }
        ]
      },
      {
        "id": "en_b1_conditionals",
        "tierId": "en_b1",
        "title": "Câu Điều Kiện Loại 1 & Loại 2 (Real & Unreal Conditionals)",
        "tag": "Phản xạ B1",
        "formula": "Loại 1: If + S + V(htđ), S + will/can + V  |  Loại 2: If + S + V2/ed (were), S + would/could + V",
        "usageVi": "Loại 1 nêu giả thiết hoàn toàn có thể xảy ra ở hiện tại/tương lai. Loại 2 giả định điều KHÔNG có thật ở hiện tại hoặc dùng \"If I were you\" để khuyên nhủ.",
        "examples": [
          {
            "target": "If you keep your phone away from your bed, you will fall asleep much faster.",
            "vi": "Nếu bạn để điện thoại xa giường ngủ, bạn sẽ chìm vào giấc ngủ nhanh hơn nhiều."
          },
          {
            "target": "If I had more free time on weekdays, I would learn both English and Japanese.",
            "vi": "Nếu ngày thường tôi có nhiều thời gian rảnh hơn, tôi sẽ học cả tiếng Anh lẫn tiếng Nhật."
          }
        ],
        "mistakeVi": "Tuyệt đối không dùng \"will\" hoặc \"would\" ngay bên trong mệnh đề chứa \"If\"!",
        "drills": [
          {
            "q": "If I ______ (be) in your position, I would negotiate a flexible schedule.",
            "ans": "were",
            "explain": "Câu điều kiện loại 2 dùng \"were\" cho mọi ngôi trong văn phong chuẩn."
          },
          {
            "q": "Unless you ______ (review) vocabulary in context, you will forget it quickly.",
            "ans": "review",
            "explain": "Unless = If... not, mệnh đề điều kiện loại 1 chia hiện tại đơn \"review\"."
          }
        ]
      },
      {
        "id": "en_b1_relative_reported",
        "tierId": "en_b1",
        "title": "Mệnh Đề Quan Hệ & Câu Tường Thuật (Relative & Reported Speech)",
        "tag": "Viết đoạn B1",
        "formula": "N + who / which / that / where + mệnh đề  |  S + said/told + O + (that) + S + V(lùi thì)",
        "usageVi": "Giúp nối 2 câu ngắn rời rạc thành câu phức mượt mà (ăn điểm lớn trong IELTS/TOEIC/B1) và thuật lại lời nói/quan điểm của người khác.",
        "examples": [
          {
            "target": "People who read bilingual books daily expand their vocabulary naturally.",
            "vi": "Những người đọc sách song ngữ hàng ngày mở rộng vốn từ một cách tự nhiên."
          },
          {
            "target": "My mentor told me that consistency mattered more than intensity.",
            "vi": "Người hướng dẫn bảo tôi rằng sự đều đặn quan trọng hơn cường độ nhất thời."
          }
        ],
        "mistakeVi": "Phân biệt \"say\" và \"tell\": sau \"tell\" bắt buộc có tân ngữ chỉ người (told me that...), còn \"say\" không đi trực tiếp với tân ngữ người (said that... / said to me that...).",
        "drills": [
          {
            "q": "The app ______ helps me practice translation every morning is very intuitive.",
            "ans": "which",
            "explain": "Bổ nghĩa cho danh từ chỉ vật \"The app\" dùng which hoặc that."
          },
          {
            "q": "He told ______ that he had already submitted the project report.",
            "ans": "me",
            "explain": "Sau \"told\" cần tân ngữ người (VD: me / us)."
          }
        ]
      },
      {
        "id": "en_b1_past_perfect",
        "tierId": "en_b1",
        "title": "Thì Quá Khứ Hoàn Thành (Past Perfect — Tiền quá khứ had + V3/ed)",
        "tag": "Kể chuyện B1",
        "formula": "S + had + V3/ed  (By the time / Before + S + V2/ed, S + had + V3/ed  |  After + S + had + V3/ed, S + V2/ed)",
        "usageVi": "Xác lập trật tự 'quá khứ trước – quá khứ sau': việc xảy ra TRƯỚC một mốc hoặc hành động quá khứ khác lùi về had + V3/ed.",
        "examples": [
          {
            "target": "By the time I arrived at the auditorium, the keynote speaker had already started.",
            "vi": "Vào lúc tôi tới giảng đường, diễn giả chính đã bắt đầu bài nói rồi."
          },
          {
            "target": "She passed the B1 exam smoothly because she had reviewed every mistake in her notebook.",
            "vi": "Cô ấy đỗ kỳ thi B1 suôn sẻ vì trước đó đã ôn kỹ mọi lỗi sai trong sổ tay."
          }
        ],
        "wrongExample": "By the time the train left, we didn't board yet.",
        "rightExample": "By the time the train left, we hadn't boarded yet.",
        "mistakeVi": "Lạm dụng had + V3 cho câu quá khứ đơn lẻ không có mốc đối chiếu trước–sau.",
        "drills": [
          {
            "q": "After they ______ (complete) the safety check, the aircraft took off.",
            "ans": "had completed",
            "explain": "Hành động hoàn tất trước khi máy bay cất cánh ('took off') → had completed."
          },
          {
            "q": "When I opened my bag, I realized I ______ (forget) my passport at home.",
            "ans": "had forgotten",
            "explain": "Quên hộ chiếu xảy ra TRƯỚC lúc mở túi và nhận ra → had forgotten."
          },
          {
            "q": "By 2024, the startup ______ expanded to five Asian countries.",
            "ans": "had",
            "explain": "By + mốc quá khứ (By 2024) chia Quá khứ hoàn thành: had expanded."
          }
        ]
      },
      {
        "id": "en_b2_future_cont_perfect",
        "tierId": "en_b2",
        "title": "Tương Lai Tiếp Diễn & Tương Lai Hoàn Thành (will be V-ing vs. will have V3)",
        "tag": "Chuẩn B2",
        "formula": "At this time tomorrow: S + will be + V-ing  |  By + mốc tương lai: S + will have + V3/ed",
        "usageVi": "Phân biệt hành động sẽ ĐANG diễn ra tại một mốc tương lai (will be V-ing) với hành động sẽ ĐÃ HOÀN TẤT trước một hạn chót tương lai (will have V3).",
        "examples": [
          {
            "target": "At 9 AM tomorrow, I will be flying to Frankfurt; by noon, I will have landed.",
            "vi": "9 giờ sáng mai tôi sẽ đang bay tới Frankfurt; trước buổi trưa tôi sẽ đã hạ cánh xong."
          },
          {
            "target": "By the end of this quarter, you will have mastered over 1,500 academic collocations.",
            "vi": "Tính đến cuối quý này, bạn sẽ đã làm chủ hơn 1.500 cụm từ học thuật."
          }
        ],
        "wrongExample": "By the time you wake up, I will prepare breakfast already.",
        "rightExample": "By the time you wake up, I will have prepared breakfast already.",
        "mistakeVi": "Dùng 'will finish' thay vì 'will have finished' khi câu có cụm hạn chót 'By next month / By the time you arrive'.",
        "drills": [
          {
            "q": "Don't call at 8 PM tonight; we ______ (have) dinner with our grandparents.",
            "ans": "will be having",
            "explain": "Đang diễn ra ngay tại mốc 8 PM tối nay → will be having."
          },
          {
            "q": "By next June, my sister ______ (graduate) from medical university.",
            "ans": "will have graduated",
            "explain": "'By next June' (trước tháng Sáu tới) → Tương lai hoàn thành will have graduated."
          },
          {
            "q": "By the time the guests ______ (arrive), we will have decorated the hall.",
            "ans": "arrive",
            "explain": "Trong mệnh đề trạng ngữ chỉ thời gian 'By the time...', chia Hiện tại đơn 'arrive' (không dùng will)."
          }
        ]
      },
      {
        "id": "en_b2_third_conditional_wish",
        "tierId": "en_b2",
        "title": "Câu Điều Kiện Loại 3 & Cấu Trúc Wish / If Only (Nuối tiếc & Giả định quá khứ)",
        "tag": "Trọng tâm B2",
        "formula": "Loại 3: If + S + had + V3, S + would/could have + V3  |  Wish hiện tại: S + wish + S + V2/ed  |  Wish quá khứ: S + wish + S + had + V3",
        "usageVi": "Diễn đạt giả định trái ngược hoàn toàn với sự việc đã xảy ra trong quá khứ hoặc điều ước ở hiện tại/quá khứ.",
        "examples": [
          {
            "target": "If we had checked the traffic forecast earlier, we wouldn't have missed the opening session.",
            "vi": "Giá như chúng tôi kiểm tra dự báo giao thông sớm hơn thì đã không lỡ phiên khai mạc."
          },
          {
            "target": "I wish I had recorded that inspiring lecture so we could listen to it again.",
            "vi": "Tôi ước gì mình đã thu âm bài giảng truyền cảm hứng đó để chúng ta nghe lại."
          }
        ],
        "wrongExample": "I wish I took more pronunciation practice during high school.",
        "rightExample": "I wish I had taken more pronunciation practice during high school.",
        "mistakeVi": "Đặt 'would have' ngay trong vế If (SAI: 'If I would have known' → ĐÚNG: 'If I had known') hoặc quên lùi thêm 1 bậc thì sau 'wish'.",
        "drills": [
          {
            "q": "If she had double-checked the attachment, she ______ (spot) the typo.",
            "ans": "would have spotted",
            "explain": "Vế chính của câu điều kiện loại 3: would have + V3/ed → would have spotted."
          },
          {
            "q": "If only I ______ (have) a quieter workspace right now!",
            "ans": "had",
            "explain": "Ước trái thực tế ở HIỆN TẠI ('right now') lùi về Quá khứ giả định → had."
          },
          {
            "q": "He wishes he ______ (not / spend) all his savings impulsively last year.",
            "ans": "hadn't spent",
            "explain": "Nuối tiếc sự việc trong QUÁ KHỨ ('last year') sau wish → hadn't spent."
          }
        ]
      },
      {
        "id": "en_b2_modals_deduction",
        "tierId": "en_b2",
        "title": "Động Từ Khuyết Thiếu Suy Đoán & Phê Bình Quá Khứ (Modal + have + V3/ed)",
        "tag": "Sắc thái B2",
        "formula": "must have V3 (chắc hẳn đã)  |  can't/couldn't have V3 (chắc chắn không thể đã)  |  might/may have V3 (có lẽ đã)  |  should(n't) have V3 (đáng lẽ nên/không nên)",
        "usageVi": "Suy luận logic về một việc đã qua dựa trên bằng chứng hiện tại, hoặc rút kinh nghiệm về một quyết định trong quá khứ.",
        "examples": [
          {
            "target": "Her coat is still hanging here, so she can't have left the office yet.",
            "vi": "Áo khoác cô ấy vẫn treo ở đây, nên chắc chắn cô ấy chưa thể rời văn phòng được."
          },
          {
            "target": "We should have backed up the database before running the migration script.",
            "vi": "Đáng lẽ chúng ta nên sao lưu cơ sở dữ liệu trước khi chạy kịch bản di trú."
          }
        ],
        "wrongExample": "He got 10/10 without studying? He mustn't have guessed all twenty answers!",
        "rightExample": "He got 10/10 without studying? He can't have guessed all twenty answers!",
        "mistakeVi": "Nhầm phủ định của 'must have V3' (chắc hẳn đã) là 'mustn't have V3' — thực tế muốn nói 'chắc chắn đã KHÔNG làm' phải dùng 'can't / couldn't have + V3'!",
        "drills": [
          {
            "q": "The pavement is soaked; it ______ have rained heavily last night.",
            "ans": "must",
            "explain": "Suy luận chắc chắn có bằng chứng rõ ràng ('pavement is soaked') → must have rained."
          },
          {
            "q": "You ______ have told me earlier! I could have helped you fix it.",
            "ans": "should",
            "explain": "Trách nhẹ/tiếc nuối 'đáng lẽ bạn nên báo tôi sớm hơn' → should have told."
          },
          {
            "q": "She isn't answering; she ______ have switched her phone to silent mode.",
            "ans": "might",
            "explain": "Dự đoán khả năng không chắc chắn ~50% → might (hoặc may/could) have V3."
          }
        ]
      },
      {
        "id": "en_b2_causative_have_get",
        "tierId": "en_b2",
        "title": "Thể Sai Khiến Chủ Động & Bị Động (Have / Get something done)",
        "tag": "Ứng dụng B2",
        "formula": "Bị động (thuê/nhờ dịch vụ): have / get + O (vật) + V3/ed  |  Chủ động: have + sb + V nguyên mẫu  |  get + sb + to V",
        "usageVi": "Diễn đạt việc thuê chuyên gia/dịch vụ thực hiện một công việc cho mình hoặc thuyết phục ai làm việc gì.",
        "examples": [
          {
            "target": "I need to have my passport renewed before applying for the German exchange program.",
            "vi": "Tôi cần đi làm thủ tục gia hạn hộ chiếu trước khi nộp hồ sơ chương trình trao đổi tại Đức."
          },
          {
            "target": "Our team lead got the designer to simplify the onboarding screen.",
            "vi": "Trưởng nhóm đã thuyết phục nhà thiết kế tinh gọn màn hình chào mừng."
          }
        ],
        "wrongExample": "My manager had the assistant to translate the contract.",
        "rightExample": "My manager had the assistant translate the contract.",
        "mistakeVi": "Nhầm công thức chủ động giữa have và get: 'have someone DO' (V nguyên mẫu không to) nhưng 'get someone TO DO' (có to)!",
        "drills": [
          {
            "q": "We are having the air conditioner ______ (service) this afternoon.",
            "ans": "serviced",
            "explain": "have + vật ('the air conditioner') + V3/ed → serviced."
          },
          {
            "q": "How did you get your younger brother ______ (read) thirty minutes a day?",
            "ans": "to read",
            "explain": "get + người + to V (thuyết phục ai làm gì) → to read."
          },
          {
            "q": "She had her colleague ______ (proofread) the cover letter.",
            "ans": "proofread",
            "explain": "have + người + V nguyên mẫu không to → proofread."
          }
        ]
      },
      {
        "id": "en_b2_contrast_connectors",
        "tierId": "en_b2",
        "title": "Liên Từ Nhượng Bộ & Tương Phản Học Thuật (Although vs. Despite, Whereas, Nevertheless)",
        "tag": "Viết luận B2",
        "formula": "Although / Even though + S + V  |  Despite / In spite of + N / V-ing / the fact that S + V  |  S + V; however / nevertheless, S + V",
        "usageVi": "Xây dựng lập luận đa chiều sắc bén trong IELTS Writing & Speaking mà không bao giờ mắc lỗi câu ghép sai dấu câu.",
        "examples": [
          {
            "target": "Despite facing fierce competition, the local startup doubled its user base within a year.",
            "vi": "Bất chấp việc đối mặt với cạnh tranh khốc liệt, startup nội địa đã nhân đôi lượng người dùng trong một năm."
          },
          {
            "target": "Spoken language evolves rapidly, whereas formal legal prose remains conservative.",
            "vi": "Ngôn ngữ nói biến đổi nhanh chóng, trong khi văn xuôi pháp lý trang trọng vẫn giữ tính bảo thủ."
          }
        ],
        "wrongExample": "Despite of the heavy traffic, everyone arrived on time.",
        "rightExample": "Despite the heavy traffic, everyone arrived on time.",
        "mistakeVi": "Lỗi kinh điển người Việt: dùng 'Although..., but...' trong cùng một câu, hoặc viết 'Despite of + N' (Despite tuyệt đối KHÔNG đi kèm 'of'!).",
        "drills": [
          {
            "q": "______ having limited budget, the students built an impressive prototype.",
            "ans": "Despite",
            "explain": "Trước cụm V-ing ('having limited budget') không có 'of' → Despite."
          },
          {
            "q": "______ the instructions seemed complex at first, the workflow became intuitive.",
            "ans": "Although",
            "explain": "Theo sau là một mệnh đề đầy đủ S + V ('the instructions seemed...') → Although."
          },
          {
            "q": "In ______ of his busy schedule, he practices dictation every evening.",
            "ans": "spite",
            "explain": "Cụm 3 từ tương đương Despite là 'In spite of'."
          }
        ]
      },
      {
        "id": "en_b2_inversion",
        "tierId": "en_c1",
        "title": "Đảo Ngữ Nhấn Mạnh (Inversion in Formal & IELTS Writing)",
        "tag": "Học thuật C1",
        "formula": "Not only + Trợ ĐT + S + V, but S + also...  |  Seldom / Rarely / Little + Trợ ĐT + S + V",
        "usageVi": "Đưa trạng từ phủ định hoặc giới hạn lên đầu câu và đảo trợ động từ lên trước chủ ngữ để tạo sức nặng hùng biện trong bài viết luận và thuyết trình.",
        "examples": [
          {
            "target": "Not only did my concentration drop, but my overall health also deteriorated.",
            "vi": "Không những khả năng tập trung của tôi sụt giảm mà sức khỏe tổng thể cũng xấu đi."
          },
          {
            "target": "Little did I realize that small daily writing drills would transform my fluency.",
            "vi": "Tôi chẳng ngờ rằng những bài tập viết ngắn mỗi ngày lại thay đổi độ trôi chảy của mình đến vậy."
          }
        ],
        "mistakeVi": "Chỉ đảo ngữ ở mệnh đề ngay sau cụm từ phủ định (Not only did I...), mệnh đề thứ hai (but... also) vẫn giữ trật tự S + V bình thường!",
        "drills": [
          {
            "q": "Seldom ______ (do) we encounter such a practical bilingual learning method.",
            "ans": "do",
            "explain": "Trạng từ \"Seldom\" đứng đầu câu → mượn trợ động từ \"do\" trước chủ ngữ \"we\"."
          },
          {
            "q": "Had I ______ (know) about active recall earlier, I would have saved years.",
            "ans": "known",
            "explain": "Đảo ngữ câu điều kiện loại 3: Had + S + V3/ed → known."
          }
        ]
      },
      {
        "id": "en_b2_participle",
        "tierId": "en_c1",
        "title": "Rút Gọn Mệnh Đề Phân Từ (Participle Clauses — V-ing / V3-ed)",
        "tag": "Học thuật C1",
        "formula": "V-ing..., S + V (chủ động)  |  V3/ed..., S + V (bị động)  |  Having + V3/ed..., S + V",
        "usageVi": "Nén câu phức dài có chung chủ ngữ thành câu súc tích, sang trọng chuẩn báo chí quốc tế và IELTS Band 7.5+.",
        "examples": [
          {
            "target": "Having finished all urgent tasks before noon, she spent the afternoon reading.",
            "vi": "Sau khi hoàn thành mọi việc gấp trước buổi trưa, cô dành buổi chiều để đọc sách."
          },
          {
            "target": "Combined with real-world photos, flashcard review becomes far more memorable.",
            "vi": "Khi được kết hợp cùng hình ảnh thực tế, việc ôn thẻ từ trở nên dễ nhớ hơn hẳn."
          }
        ],
        "mistakeVi": "Lỗi phân từ lơ lửng (Dangling Participle): Hai vế bắt buộc phải CÙNG CHỦ NGỮ thực hiện hoặc chịu tác động!",
        "drills": [
          {
            "q": "______ (Exhaust) from staying up until 3 AM, he couldn't focus in the meeting.",
            "ans": "Exhausted",
            "explain": "Anh ấy \"bị làm cho kiệt sức\" → dùng quá khứ phân từ Exhausted."
          },
          {
            "q": "______ (Realize) the problem, I started leaving my phone outside the bedroom.",
            "ans": "Realizing",
            "explain": "Chủ ngữ \"I\" chủ động nhận ra → dùng hiện tại phân từ Realizing."
          }
        ]
      },
      {
        "id": "en_b2_conditionals_subjunctive",
        "tierId": "en_c1",
        "title": "Câu Điều Kiện Hỗn Hợp & Giả Định Thức (Mixed Conditionals & Subjunctive)",
        "tag": "Tinh hoa C1",
        "essence10s": "Điều kiện hỗn hợp nối một nguyên nhân KHÔNG có thật trong quá khứ với kết quả đang diễn ra ngay hiện tại (hoặc ngược lại); Giả định thức dùng V nguyên mẫu không chia sau các động từ/tính từ mang tính yêu cầu cấp thiết.",
        "mnemonic5s": "Quá khứ sai lầm → Hiện tại chịu trận: If + had V3, S + would + V (now)! Gặp insist / suggest / essential that + S + luôn giữ V nguyên mẫu (be)!",
        "formula": "If + S + had + V3, S + would + V (now)  |  It is essential / vital / insisted that + S + (should) + V nguyên mẫu",
        "usageVi": "Dùng trong văn viết học thuật IELTS 7.5+, hợp đồng pháp lý và giao tiếp quản trị cấp cao để nêu giả định trái thực tế xuyên thời gian hoặc yêu cầu bắt buộc.",
        "examples": [
          {
            "target": "If I had taken that scholarship in 2023, I would be studying in Berlin right now.",
            "vi": "Nếu năm 2023 tôi nhận học bổng đó thì ngay lúc này tôi đang học tại Berlin rồi."
          },
          {
            "target": "The board insisted that every security report be reviewed before Friday.",
            "vi": "Hội đồng quản trị yêu cầu mọi báo cáo bảo mật phải được rà soát trước thứ Sáu."
          }
        ],
        "wrongExample": "It is essential that she submits the report on time.",
        "rightExample": "It is essential that she submit the report on time.",
        "mistakeVi": "Người Việt hay chia thêm -s theo ngôi thứ 3 số ít sau \"that\" (SAI: \"essential that she submits\") hoặc chia \"was\" thay vì \"be\" nguyên mẫu trong câu giả định bị động.",
        "drills": [
          {
            "q": "It is vital that confidential data ______ (be) encrypted immediately.",
            "ans": "be",
            "explain": "Giả định thức bị động sau \"It is vital that\": dùng \"be\" nguyên mẫu."
          },
          {
            "q": "If we had backed up the file yesterday, we ______ (not/lose) our work now.",
            "ans": "wouldn't lose",
            "explain": "Mixed Conditional (giả thiết quá khứ → kết quả hiện tại now): wouldn't lose."
          },
          {
            "q": "It is high time you ______ (take) your study deadline seriously.",
            "ans": "took",
            "explain": "Sau \"It is high time + S\", động từ chia ở quá khứ giả định V2/ed → took."
          }
        ]
      },
      {
        "id": "en_c1_cleft_emphasis",
        "tierId": "en_c1",
        "title": "Câu Chẻ Nhấn Mạnh & Cấu Trúc Tiêu Điểm (It-Clefts & Wh-Clefts)",
        "tag": "Hùng biện C1",
        "formula": "It is/was + [Thành phần nhấn mạnh] + that/who + mệnh đề còn lại  |  What + S + V + is/was + (to) V / mệnh đề that",
        "usageVi": "Chiếu đèn tiêu điểm vào đúng tác nhân, nguyên nhân hoặc hành động cốt lõi trong bài thuyết trình và nghị luận học thuật C1.",
        "examples": [
          {
            "target": "It is consistent active recall rather than passive rereading that builds permanent memory.",
            "vi": "Chính việc truy xuất chủ động đều đặn chứ không phải đọc lại thụ động mới xây dựng trí nhớ bền vững."
          },
          {
            "target": "What distinguishes seasoned communicators is their sensitivity to context and tone.",
            "vi": "Điều làm nên sự khác biệt của người giao tiếp lão luyện chính là sự tinh tế với ngữ cảnh và giọng điệu."
          }
        ],
        "wrongExample": "What we need most right now are a clear action plan.",
        "rightExample": "What we need most right now is a clear action plan.",
        "mistakeVi": "Chia sai động từ 'is/was' sau mệnh đề danh ngữ 'What + S + V' hoặc dùng dấu phẩy tách rời mệnh đề 'that' trong câu chẻ.",
        "drills": [
          {
            "q": "It was in Berlin ______ they first launched the multilingual research lab.",
            "ans": "that",
            "explain": "Câu chẻ It-cleft nhấn mạnh trạng ngữ nơi chốn 'in Berlin' → dùng 'that' (không dùng where trong chuẩn It-cleft chặt)."
          },
          {
            "q": "______ matters most in pronunciation is clear stress and natural rhythm.",
            "ans": "What",
            "explain": "Câu chẻ giả (Wh-cleft): What + V + is... → What."
          },
          {
            "q": "All you need to do ______ (be) review twenty-five cards with full focus.",
            "ans": "is",
            "explain": "Mệnh đề 'All you need to do' coi là một chỉnh thể số ít → is."
          }
        ]
      },
      {
        "id": "en_c2_nominalization_hedging",
        "tierId": "en_c2",
        "title": "Danh Từ Hóa Học Thuật & Ngôn Ngữ Rào Đón Tinh Tế (Nominalization & Academic Hedging)",
        "tag": "Học thuật C2",
        "formula": "Động/Tính từ → Cụm Danh từ trung tâm  |  Hedging: appear/tend to V, be likely to, scarcely, arguably, to a large extent",
        "usageVi": "Chuyển câu hội thoại nhiều động từ sang mật độ thông tin cao chuẩn tạp chí khoa học, đồng thời tránh khẳng định tuyệt đối thiếu căn cứ.",
        "examples": [
          {
            "target": "The rapid adoption of neural speech synthesis has reshaped second-language pedagogy.",
            "vi": "Việc ứng dụng nhanh chóng công nghệ tổng hợp giọng nói neural đã định hình lại phương pháp sư phạm ngoại ngữ."
          },
          {
            "target": "Sleep deprivation appears to impair long-term lexical consolidation to a considerable extent.",
            "vi": "Tình trạng thiếu ngủ dường như làm suy giảm đáng kể quá trình củng cố từ vựng dài hạn."
          }
        ],
        "wrongExample": "Remote work definitely solves every productivity issue.",
        "rightExample": "Remote work tends to alleviate certain productivity bottlenecks under structured management.",
        "mistakeVi": "Khẳng định cực đoan kiểu văn nói ('Everybody knows that X always causes Y') làm mất điểm khách quan trong luận văn C1–C2.",
        "drills": [
          {
            "q": "Regular spaced retrieval ______ (tend) to outperform massed cramming.",
            "ans": "tends",
            "explain": "Động từ rào đón học thuật với chủ ngữ số ít 'Regular spaced retrieval' → tends."
          },
          {
            "q": "The ______ (implement) of stricter data safeguards restored public trust.",
            "ans": "implementation",
            "explain": "Danh từ hóa của 'implement' đứng sau 'The ... of' → implementation."
          },
          {
            "q": "This finding is ______ (arguably / arguable) the most significant breakthrough of the decade.",
            "ans": "arguably",
            "explain": "Trạng từ đánh giá thận trọng đứng trước cấu trúc so sánh nhất → arguably."
          }
        ]
      },
      {
        "id": "en_c2_advanced_ellipsis_substitution",
        "tierId": "en_c2",
        "title": "Tỉnh Lược & Thế Từ Tinh Gọn Văn Bản (Advanced Ellipsis & Substitution: so, do so, one)",
        "tag": "Tinh tế C2",
        "formula": "assume/believe/hope/suppose + so / not  |  do so (thay cả cụm V + O)  |  if + Adj/V3 (if necessary, if asked)",
        "usageVi": "Loại bỏ triệt để sự lặp từ nặng nề mà vẫn giữ mạch liên kết chặt chẽ, thanh thoát như biên tập viên bản xứ.",
        "examples": [
          {
            "target": "Many learners intend to practice writing daily, yet relatively few actually do so.",
            "vi": "Nhiều người học dự định luyện viết mỗi ngày, song tương đối ít người thực sự làm điều đó."
          },
          {
            "target": "Update the configuration if necessary, and notify the security lead once done.",
            "vi": "Hãy cập nhật cấu hình nếu cần thiết và thông báo cho trưởng nhóm bảo mật ngay khi hoàn tất."
          }
        ],
        "wrongExample": "Will the policy change soon? I don't hope it.",
        "rightExample": "Will the policy change soon? I hope not.",
        "mistakeVi": "Lặp lại nguyên cả cụm động từ vừa nêu hoặc dùng 'do it' trong văn cảnh trang trọng khi 'do so' chuẩn mực hơn.",
        "drills": [
          {
            "q": "Those wishing to take the skip-level exam may do ______ at any time.",
            "ans": "so",
            "explain": "'do so' thay thế trang trọng cho cả cụm 'take the skip-level exam'."
          },
          {
            "q": "Are all five languages completely isolated? Yes, they appear to be ______.",
            "ans": "so",
            "explain": "Thế từ 'so' tránh lặp lại cụm bổ ngữ tính từ 'completely isolated'."
          },
          {
            "q": "When ______ (view) from a long-term perspective, daily micro-drills yield immense gains.",
            "ans": "viewed",
            "explain": "Tỉnh lược chủ ngữ + to be trong mệnh đề trạng ngữ bị động (When it is viewed → When viewed)."
          }
        ]
      },
      {
        "id": "en_c2_discourse_fronting",
        "tierId": "en_c2",
        "title": "Đảo Cấu Trúc Diễn Ngôn & Nhượng Bộ Nâng Cao (Fronting & Adj/Adv + as/though + S + V)",
        "tag": "Văn chương C2",
        "formula": "Adj / Adv + as / though + S + V, S + V  |  Giới từ nơi chốn / Phân từ V-ing/V3 + V(nội ĐT) + S  |  So + Adj + be + S + that...",
        "usageVi": "Tạo nhịp điệu chuyển câu giàu sức biểu cảm và liên kết thông tin cũ → thông tin mới mượt mà ở trình độ C2.",
        "examples": [
          {
            "target": "Challenging though mastery of five languages may seem, structured daily habits make it attainable.",
            "vi": "Dẫu việc làm chủ năm ngôn ngữ có vẻ đầy thách thức, thói quen có cấu trúc mỗi ngày vẫn biến điều đó thành khả thi."
          },
          {
            "target": "At the heart of effective communication lies the ability to listen with empathy.",
            "vi": "Ở trọng tâm của giao tiếp hiệu quả chính là khả năng lắng nghe bằng sự thấu cảm."
          }
        ],
        "wrongExample": "Although exhausted as he was, he completed the final proofreading.",
        "rightExample": "Exhausted though he was, he completed the final proofreading.",
        "mistakeVi": "Khi đưa Tính từ lên đầu câu trước 'as/though' (Challenging though it seems), TUYỆT ĐỐI không giữ 'Although' ở đầu câu nữa!",
        "drills": [
          {
            "q": "Much ______ I admire her creativity, I cannot endorse this risky timeline.",
            "ans": "as",
            "explain": "Cấu trúc nhượng bộ C2 với động từ: Much as / Much though + S + V ('Dù tôi rất ngưỡng mộ...')."
          },
          {
            "q": "So compelling ______ (be) the evidence that the committee approved the proposal unanimously.",
            "ans": "was",
            "explain": "So + Adj + be (đảo trước chủ ngữ số ít 'the evidence' ở quá khứ) + that... → was."
          },
          {
            "q": "Enclosed with this letter ______ (be) two signed copies of the agreement.",
            "ans": "are",
            "explain": "Đảo phân từ 'Enclosed...' lên đầu → động từ chia theo chủ ngữ thật đứng sau 'two signed copies' → are."
          }
        ]
      },
      {
        "id": "en_c2_idiomatic_academic_register",
        "tierId": "en_c2",
        "title": "Cấu Trúc Tương Quan Cấp Cao & Sắc Thái Thanh Điệu (Be that as it may, Suffice it to say, Were it not for)",
        "tag": "Đỉnh cao C2",
        "formula": "Were it not for / Had it not been for + N (= But for)  |  Suffice (it) to say (that)...  |  No sooner... than / Scarcely... when",
        "usageVi": "Làm chủ những cấu trúc cố định mang tính biểu tượng của tiếng Anh học thuật, ngoại giao và diễn thuyết đỉnh cao.",
        "examples": [
          {
            "target": "Had it not been for rigorous automated testing, subtle edge-case bugs might have gone unnoticed.",
            "vi": "Nếu không nhờ quy trình kiểm thử tự động khắt khe, những lỗi biên tinh vi có lẽ đã bị bỏ sót."
          },
          {
            "target": "Scarcely had the updated studio launched when positive feedback poured in from learners.",
            "vi": "Phòng học nâng cấp vừa mới ra mắt thì phản hồi tích cực từ người học đã đổ về."
          }
        ],
        "wrongExample": "No sooner had I sat down when the phone rang.",
        "rightExample": "No sooner had I sat down than the phone rang.",
        "mistakeVi": "Ghép sai cặp liên từ thời gian tức thì: nhớ 'No sooner... THAN' nhưng 'Hardly / Scarcely / Barely... WHEN (hoặc BEFORE)'!",
        "drills": [
          {
            "q": "______ it not for daily spaced repetition, specialized terms would fade rapidly.",
            "ans": "Were",
            "explain": "Đảo ngữ giả định hiện tại 'Were it not for + N' (= If it were not for)."
          },
          {
            "q": "No sooner had we resolved one bottleneck ______ another challenge emerged.",
            "ans": "than",
            "explain": "'No sooner + had + S + V3' luôn bắt cặp với 'than'."
          },
          {
            "q": "______ it to say, quality always takes precedence over haste.",
            "ans": "Suffice",
            "explain": "Cấu trúc giả định cổ điển cố định C2: 'Suffice it to say (that)...' (Chỉ cần nói ngắn gọn rằng...)."
          }
        ]
      }
    ]
  },
  "zh": {
    "tiers": [
      {
        "id": "zh_hsk1",
        "badge": "Bậc 1 · HSK 1",
        "title": "Nhập Môn Trật Tự Câu & Lượng Từ (HSK 1)",
        "summary": "Trật tự SVO + Thời gian + Địa điểm, câu chữ 是/有 & lượng từ 个/本/杯, câu hỏi 吗/呢/nghi vấn từ, phủ định 不 vs 没 & phó từ mức độ 很"
      },
      {
        "id": "zh_hsk2",
        "badge": "Bậc 2 · HSK 2",
        "title": "Sơ Cấp Phản Xạ Thời Thể (HSK 2)",
        "summary": "Trợ từ động thái 了/过/着, Động từ năng nguyện 会/能/可以/要, Câu kiêm ngữ & Lặp lại động từ, Liên từ 因为…所以 / 虽然…但是"
      },
      {
        "id": "zh_hsk3",
        "badge": "Bậc 3 · HSK 3",
        "title": "Tiền Trung Cấp Bổ Ngữ & Câu Chữ 把 (HSK 3)",
        "summary": "Bổ ngữ kết quả & Bổ ngữ xu hướng, Câu so sánh chữ 比 & Câu chữ 把, Bổ ngữ thời lượng & động lượng, Đại từ nghi vấn phiếm chỉ"
      },
      {
        "id": "zh_hsk4",
        "badge": "Bậc 4 · HSK 4",
        "title": "Trung Cấp Thực Chiến & Giao Tiếp (HSK 4)",
        "summary": "Câu bị động chữ 被 & Cấu trúc nhấn mạnh 是…的, Bổ ngữ khả năng & Bổ ngữ trình độ 得, Hệ liên từ câu phức HSK 4 & Thứ tự đa định ngữ"
      },
      {
        "id": "zh_hsk5",
        "badge": "Bậc 5 · HSK 5",
        "title": "Trung Cao Cấp Văn Viết & Thương Mại (HSK 5)",
        "summary": "Hư từ văn viết (从而/尚且/何况/未免), Cấu trúc hành chính – thương mại (针对/通过/由), Bổ ngữ xu hướng nghĩa bóng & Câu phản vấn nhấn mạnh"
      },
      {
        "id": "zh_hsk6",
        "badge": "Bậc 6 · HSK 6",
        "title": "Tinh Thông Học Thuật & Thành Ngữ 成语 (HSK 6)",
        "summary": "Cú pháp Thành ngữ 4 chữ 成语, Hư từ nghị luận cổ văn – hiện đại (旨在/鉴于/无非/诚然), Cấu trúc điều kiện – nhượng bộ HSK 6 & Tu từ văn chương"
      }
    ],
    "topics": [
      {
        "id": "zh_hsk1_svo_time_place",
        "tierId": "zh_hsk1",
        "title": "Trật Tự Câu SVO & Vị Trí Trạng Ngữ Thời Gian – Nơi Chốn",
        "tag": "Cốt lõi HSK 1",
        "formula": "Chủ ngữ (S) + Thời gian + 在 + Nơi chốn + Động từ (V) + Tân ngữ (O)",
        "usageVi": "Trong tiếng Trung, trạng ngữ chỉ thời gian và cụm giới từ chỉ nơi chốn (在 + địa điểm) BẮT BUỘC đặt trước động từ chính, ngược hoàn toàn với tiếng Việt và tiếng Anh.",
        "examples": [
          {
            "target": "我每天早上七点在家吃早饭。",
            "vi": "Tôi ăn sáng ở nhà lúc 7 giờ mỗi buổi sáng. (S + Thời gian + 在 nhà + 吃早饭)"
          },
          {
            "target": "他在北京图书馆学习汉语。",
            "vi": "Anh ấy học tiếng Trung tại thư viện Bắc Kinh."
          }
        ],
        "mistakeVi": "Người Việt rất hay dịch thuận theo tiếng Việt thành \"我学习汉语在图书馆今天\" (SAI) — phải đưa thời gian và \"在图书馆\" lên trước động từ \"学习\"!",
        "drills": [
          {
            "q": "Sắp xếp đúng vị trí nơi chốn: 我 ______ 看书。(ở thư viện = 在图书馆)",
            "ans": "在图书馆",
            "explain": "Cụm giới từ chỉ địa điểm 在图书馆 đứng ngay trước động từ 看书."
          },
          {
            "q": "Điền từ chỉ thời gian vào vị trí chuẩn: 她 ______ 去上海。(ngày mai = 明天)",
            "ans": "明天",
            "explain": "Trạng ngữ thời gian 明天 đặt trước động từ 去 (hoặc đầu câu)."
          }
        ]
      },
      {
        "id": "zh_hsk1_shi_you_mw",
        "tierId": "zh_hsk1",
        "title": "Câu Chữ 是 / 有 & Hệ Thống Lượng Từ Phổ Biến (个, 本, 杯, 张, 件)",
        "tag": "Cốt lõi HSK 1",
        "formula": "A + 是 + B  |  Nơi chốn / S + 有 + Số từ + Lượng từ + Danh từ",
        "usageVi": "是 dùng nối hai danh từ (là); KHÔNG dùng 是 trước tính từ (dùng 很). Giữa số từ / 这 / 那 / 几 và danh từ bắt buộc phải có Lượng từ phù hợp.",
        "examples": [
          {
            "target": "桌子上有一本书和两杯热茶。",
            "vi": "Trên bàn có một quyển sách và hai tách trà nóng."
          },
          {
            "target": "这件衣服很漂亮，价格也很便宜。",
            "vi": "Chiếc áo này rất đẹp, giá cả cũng rất rẻ."
          }
        ],
        "mistakeVi": "Hai lỗi kinh điển: (1) nói \"我是很忙\" (SAI — tính từ không đi với 是, phải nói \"我很忙\"); (2) bỏ quên lượng từ như \"三书\" (SAI → \"三本书\").",
        "drills": [
          {
            "q": "Điền lượng từ đúng cho sách: 我买了两 ______ 汉语词典。",
            "ans": "本",
            "explain": "Sách, từ điển, tạp chí dùng lượng từ 本 (běn)."
          },
          {
            "q": "Phủ định của động từ 有 luôn dùng trợ từ nào: 我 ______ 有零钱。",
            "ans": "没",
            "explain": "有 chỉ đi với 没 (没有), tuyệt đối không dùng 不有!"
          }
        ]
      },
      {
        "id": "zh_hsk1_questions_bu_mei",
        "tierId": "zh_hsk1",
        "title": "Câu Hỏi (吗 / 呢 / 谁 / 什么) & Phân Biệt Phủ Định 不 vs 没",
        "tag": "Hay nhầm HSK 1",
        "formula": "Câu trần thuật + 吗？  |  不 + V/Adj (hiện tại/tương lai/ý chí)  |  没(有) + V (đã xảy ra / 有)",
        "usageVi": "Thêm 吗 vào cuối câu trần thuật để tạo câu hỏi Yes/No (không đảo trật tự từ). Dùng 不 cho thói quen, tương lai, tính từ; dùng 没(有) để phủ định hành động trong quá khứ.",
        "examples": [
          {
            "target": "昨天我没去公司，因为身体不太舒服。",
            "vi": "Hôm qua tôi đã không đến công ty vì trong người không khỏe lắm."
          },
          {
            "target": "你周末打算去哪儿旅行呢？",
            "vi": "Cuối tuần bạn dự định đi du lịch ở đâu thế?"
          }
        ],
        "mistakeVi": "Khi câu đã có đại từ nghi vấn (什么, 谁, 哪儿, 怎么, 多少) thì TUYỆT ĐỐI KHÔNG thêm 吗 ở cuối câu (SAI: \"你叫什么名字吗？\").",
        "drills": [
          {
            "q": "Chọn 不 hoặc 没: 他昨天晚上 ______ 看电影。",
            "ans": "没",
            "explain": "Có mốc quá khứ 昨天晚上 (tối qua) → phủ định hành động chưa xảy ra bằng 没."
          },
          {
            "q": "Chọn 不 hoặc 没: 我明天 ______ 喝咖啡，我想喝茶。",
            "ans": "不",
            "explain": "Mốc tương lai 明天 và ý muốn chủ quan → dùng 不."
          }
        ]
      },
      {
        "id": "zh_hsk1_hen_adj_de",
        "tierId": "zh_hsk1",
        "title": "Câu Vị Ngữ Tính Từ (很 + Adj) & Trợ Từ Kết Cấu Định Ngữ 的",
        "tag": "Nền tảng HSK 1",
        "formula": "S + 很 / 非常 / 太…了 + Tính từ (KHÔNG dùng 是!)  |  Định ngữ + 的 + Danh từ trung tâm",
        "usageVi": "Mô tả tính chất sự vật bằng vị ngữ tính từ trực tiếp và đảo ngược cụm bổ nghĩa lên trước danh từ qua chữ 的.",
        "examples": [
          {
            "target": "今天天气很好，新买的汉语词典非常实用。",
            "vi": "Thời tiết hôm nay rất đẹp, cuốn từ điển tiếng Trung mới mua vô cùng thiết thực."
          },
          {
            "target": "她是我姐姐的好朋友。",
            "vi": "Cô ấy là bạn tốt của chị gái tôi."
          }
        ],
        "wrongExample": "这个学习软件是很方便。",
        "rightExample": "这个学习软件很方便。",
        "mistakeVi": "Người Việt dịch chữ 'là/thì rất...' thành '是很漂亮' — trong tiếng Trung câu mô tả tính từ bình thường TUYỆT ĐỐI không dùng 是 trước 很!",
        "drills": [
          {
            "q": "Điền phó từ đệm tự nhiên trước tính từ 忙: 他最近工作 ______ 忙。",
            "ans": "很",
            "explain": "Câu vị ngữ tính từ khẳng định dùng 很 + 忙 (không dùng 是)."
          },
          {
            "q": "Điền trợ từ nối định ngữ: 这是老师推荐 ______ 双语书。",
            "ans": "的",
            "explain": "Mệnh đề/cụm từ bổ nghĩa cho danh từ 双语书 đứng trước 的 → 老师推荐的双语书."
          },
          {
            "q": "Phát âm của bạn rất chuẩn: 你的发音 ______ 标准！",
            "ans": "非常",
            "explain": "Phó từ mức độ cao 非常 / 很 / 真 đứng trực tiếp trước tính từ 标准."
          }
        ]
      },
      {
        "id": "zh_hsk2_le_guo_zhe",
        "tierId": "zh_hsk2",
        "title": "Bộ Ba Trợ Từ Động Thái: 了 (Hoàn thành) • 过 (Trải nghiệm) • 着 (Duy trì)",
        "tag": "Trọng tâm HSK 2",
        "formula": "V + 了 (+ Số lượng + O)  |  V + 过 + O (đã từng)  |  V + 着 (+ O) (trạng thái đang duy trì)",
        "usageVi": "了 biểu thị hành động hoàn tất hoặc sự thay đổi trạng thái; 过 nhấn mạnh kinh nghiệm từng trải qua trong đời; 着 miêu tả trạng thái tĩnh đang tiếp diễn.",
        "examples": [
          {
            "target": "我去过两次上海，那里的夜景非常美。",
            "vi": "Tôi từng đi Thượng Hải hai lần, cảnh đêm ở đó vô cùng đẹp."
          },
          {
            "target": "教室的门开着，老师在里面坐着看书。",
            "vi": "Cửa phòng học đang mở, thầy giáo đang ngồi đọc sách bên trong."
          }
        ],
        "mistakeVi": "Khi phủ định câu có 了 (quá khứ), phải thêm 没 trước động từ và BỎ 了 đi (SAI: \"我没去了\" → ĐÚNG: \"我没去\"). Riêng 过 giữ nguyên trong 没 V 过.",
        "drills": [
          {
            "q": "Điền 了, 过 hoặc 着: 你以前吃 ______ 北京烤鸭吗？",
            "ans": "过",
            "explain": "Hỏi về trải nghiệm đã từng trong quá khứ (以前…吗) → dùng 过."
          },
          {
            "q": "Điền 了, 过 hoặc 着: 墙上挂 ______ 一张世界地图。",
            "ans": "着",
            "explain": "Miêu tả trạng thái bức bản đồ đang treo trên tường → dùng 着."
          }
        ]
      },
      {
        "id": "zh_hsk2_modal_verbs",
        "tierId": "zh_hsk2",
        "title": "Phân Biệt Động Từ Năng Nguyện: 会 (Kỹ năng/Dự đoán) • 能 (Điều kiện) • 可以 (Cho phép)",
        "tag": "Hay nhầm HSK 2",
        "formula": "会 + V (biết làm nhờ học tập / sẽ...)  |  能 + V (đủ năng lực, hoàn cảnh cho phép)  |  可以 + V (được phép, gợi ý)",
        "usageVi": "Chọn đúng từ 'có thể / biết' theo từng tình huống giao tiếp mà người Việt thường dịch chung là một từ.",
        "examples": [
          {
            "target": "我学会了骑自行车，周末能跟你一起去公园了。",
            "vi": "Tôi đã học biết đi xe đạp rồi, cuối tuần có thể cùng bạn ra công viên được rồi."
          },
          {
            "target": "这里可以拍照吗？—— 不好意思，馆内不能用闪光灯。",
            "vi": "Ở đây có được chụp ảnh không? — Xin lỗi, trong bảo tàng không được dùng đèn flash."
          }
        ],
        "wrongExample": "我弟弟六岁了，还不能游泳（ý muốn nói chưa học biết bơi）。",
        "rightExample": "我弟弟六岁了，还不会游泳。",
        "mistakeVi": "Nói về kỹ năng phải học mới biết (bơi, lái xe, nói ngoại ngữ) phải dùng 会 (我会说汉语), không nói 我能汉语!",
        "drills": [
          {
            "q": "Điền từ chỉ kỹ năng học được: 她 ______ 说流利的汉语和德语。",
            "ans": "会",
            "explain": "Biết nói ngoại ngữ là kỹ năng qua học tập → dùng 会."
          },
          {
            "q": "Xin phép lịch sự trong phòng họp: 我 ______ 坐在这个位置吗？",
            "ans": "可以",
            "explain": "Xin phép làm gì dùng 可以…吗？"
          },
          {
            "q": "Dự đoán thời tiết tương lai: 看样子今天下午 ______ 下雨。",
            "ans": "会",
            "explain": "Dự đoán khả năng sự việc sẽ xảy ra dùng 会 (sẽ)."
          }
        ]
      },
      {
        "id": "zh_hsk2_verb_reduplication_pivotal",
        "tierId": "zh_hsk2",
        "title": "Lặp Lại Động Từ (V一V / VV) & Câu Kiêm Ngữ (请 / 让 / 叫 + Ai + Làm gì)",
        "tag": "Giao tiếp HSK 2",
        "formula": "1 âm tiết: V(一)V / V了V (看看, 试一试) | 2 âm tiết: ABAB (休息休息, 讨论讨论)  |  请 / 让 / 叫 + O1 + V + O2",
        "usageVi": "Làm mềm giọng điệu gợi ý, thử nghiệm nhẹ nhàng như người bản xứ và diễn đạt cấu trúc mời/nhờ/bảo ai làm việc gì.",
        "examples": [
          {
            "target": "这件衣服颜色不错，你可以试一试。",
            "vi": "Bộ quần áo này màu sắc đẹp đấy, bạn có thể mặc thử xem sao."
          },
          {
            "target": "老师让我们每天大声朗读十分钟课文。",
            "vi": "Thầy giáo bảo chúng tôi mỗi ngày đọc to bài khóa mười phút."
          }
        ],
        "wrongExample": "这个问题我们再讨讨论论吧。",
        "rightExample": "这个问题我们再讨论讨论吧。",
        "mistakeVi": "Lặp động từ 2 âm tiết theo kiểu tính từ AABB (SAI: '休休息息' hoặc '讨讨论论' → ĐÚNG: '休息休息', '讨论讨论'!).",
        "drills": [
          {
            "q": "Lặp lại tự nhiên động từ 2 âm tiết 介绍 (giới thiệu một chút): 请您给我们 ______ 经验。",
            "ans": "介绍介绍",
            "explain": "Động từ 2 âm tiết AB lặp theo mẫu ABAB → 介绍介绍."
          },
          {
            "q": "Câu kiêm ngữ mời khách: 我想 ______ 你今天晚上一起吃火锅。",
            "ans": "请",
            "explain": "请 + bạn + cùng ăn lẩu (mời ai làm gì)."
          },
          {
            "q": "Động từ 正在 diễn ra KHÔNG được lặp lại — chọn từ đúng: 你先坐下 ______ (等一等 / 正在等等) 吧。",
            "ans": "等一等",
            "explain": "Lặp động từ 1 âm tiết thử/nhẹ nhàng: 等一等 (hoặc 等等)."
          }
        ]
      },
      {
        "id": "zh_hsk2_yinwei_suiran",
        "tierId": "zh_hsk2",
        "title": "Cặp Liên Từ Nhân Quả & Chuyển Ngoặt (因为…所以… & 虽然…但是…)",
        "tag": "Câu ghép HSK 2",
        "formula": "因为 + Nguyên nhân，所以 + Kết quả  |  虽然 + Nhượng bộ，但是 / 可是 + Chuyển ý chính",
        "usageVi": "Trong tiếng Trung cặp liên từ hô ứng cả 2 vế là hoàn toàn CHUẨN MỰC (ngược hẳn tiếng Anh cấm dùng Although... but...!).",
        "examples": [
          {
            "target": "因为每天坚持听写，所以他的听力进步得非常快。",
            "vi": "Vì mỗi ngày kiên trì nghe chép chính tả nên kỹ năng nghe của anh ấy tiến bộ rất nhanh."
          },
          {
            "target": "汉字虽然看起来复杂，但是掌握偏旁部首后就容易多了。",
            "vi": "Chữ Hán tuy nhìn có vẻ phức tạp, nhưng sau khi nắm vững bộ thủ thì dễ hơn nhiều."
          }
        ],
        "wrongExample": "虽然今天下雨，所以比赛照常进行。",
        "rightExample": "虽然今天下雨，但是比赛照常进行。",
        "mistakeVi": "Đặt 虽然 sau chủ ngữ vế 2 hoặc quên dấu phẩy ngăn cách hai vế nhân quả.",
        "drills": [
          {
            "q": "Cặp liên từ nhân quả chuẩn: 因为时间太晚了，______ 我们打车回家吧。",
            "ans": "所以",
            "explain": "因为…，所以… (vì..., cho nên...)."
          },
          {
            "q": "Cặp liên từ nhượng bộ chuẩn: ______ 这家店不大，但是菜的味道特别地道。",
            "ans": "虽然",
            "explain": "虽然…，但是… (tuy..., nhưng...)."
          },
          {
            "q": "Liên từ chỉ điều kiện 'chỉ cần... thì...': ______ 你肯努力，就一定能学会。",
            "ans": "只要",
            "explain": "只要…，就… (chỉ cần..., thì nhất định...)."
          }
        ]
      },
      {
        "id": "zh_hsk3_complements_modals",
        "tierId": "zh_hsk3",
        "title": "Bổ Ngữ Kết Quả, Bổ Ngữ Xu Hướng & Động Từ Năng Nguyện (会, 能, 可以)",
        "tag": "Trọng tâm HSK 3",
        "formula": "V + 完/懂/好/到/见  |  V + 来/去 / 上来/进去  |  会 (kỹ năng học được) vs 能/可以 (điều kiện/cho phép)",
        "usageVi": "Tiếng Trung gắn trực tiếp kết quả hoặc hướng di chuyển ngay sau động từ. 会 chỉ kỹ năng qua học tập (biết lái xe, biết nói tiếng Trung) hoặc dự đoán tương lai.",
        "examples": [
          {
            "target": "今天的录音我听懂了，作业也做完了。",
            "vi": "Bản ghi âm hôm nay tôi nghe hiểu rồi, bài tập cũng làm xong rồi."
          },
          {
            "target": "这里不能抽烟，你可以去外面的阳台。",
            "vi": "Ở đây không được hút thuốc, bạn có thể ra ban công bên ngoài."
          }
        ],
        "mistakeVi": "Với bổ ngữ xu hướng kép có tân ngữ chỉ địa điểm, địa điểm PHẢI kẹp giữa động từ xu hướng và 来/去 (ĐÚNG: \"走进教室来\", SAI: \"走进来教室\").",
        "drills": [
          {
            "q": "Chọn 会 hoặc 能: 我学了半年汉语，现在 ______ 说简单的句子了。",
            "ans": "会",
            "explain": "Kỹ năng nắm được thông qua quá trình học tập → dùng 会."
          },
          {
            "q": "Điền bổ ngữ kết quả (nghe hiểu): 老师说得比较慢，大家都听 ______ 了。",
            "ans": "懂",
            "explain": "听懂 (nghe hiểu) là bổ ngữ kết quả kinh điển của HSK 2–3."
          }
        ]
      },
      {
        "id": "zh_hsk3_bi_ba",
        "tierId": "zh_hsk3",
        "title": "Câu So Sánh Chữ 比 & Câu Xử Lý Chữ 把 Cơ Bản",
        "tag": "Cốt lõi HSK 3",
        "formula": "A + 比 + B + Adj (+ 一点儿 / 得多)  |  S + 把 + O (xác định) + V + Thành phần khác (了/Bổ ngữ)",
        "usageVi": "Câu chữ 比 dùng để so sánh hơn; câu chữ 把 đưa tân ngữ xác định lên trước động từ để nhấn mạnh hành động tác động làm thay đổi vị trí/trạng thái của tân ngữ đó.",
        "examples": [
          {
            "target": "坐高铁比坐飞机更准时，也方便得多。",
            "vi": "Đi tàu cao tốc đúng giờ hơn đi máy bay, mà còn tiện hơn nhiều."
          },
          {
            "target": "请把护照和登机牌放在桌子上。",
            "vi": "Xin hãy đặt hộ chiếu và thẻ lên máy bay lên trên bàn."
          }
        ],
        "mistakeVi": "Hai bẫy lớn: (1) Trong câu chữ 比 TUYỆT ĐỐI KHÔNG dùng 很/非常 trước tính từ (SAI: \"今天比昨天很热\" → ĐÚNG: \"今天比昨天热得多\"); (2) Trong câu chữ 把 động từ không bao giờ đứng trơ trọi cuối câu!",
        "drills": [
          {
            "q": "Điền giới từ xử lý đồ vật: 请你 ______ 空调关一下，房间有点儿冷。",
            "ans": "把",
            "explain": "Tác động lên tân ngữ xác định 空调 kèm bổ ngữ 一下 → dùng 把."
          },
          {
            "q": "Sửa từ thừa: 妹妹比姐姐 ______ 高一点儿。(Không điền 很, điền 更 nếu nhấn mạnh)",
            "ans": "更",
            "explain": "Trước tính từ trong câu 比 có thể dùng 更/还, tuyệt đối không dùng 很."
          }
        ]
      },
      {
        "id": "zh_hsk3_duration_frequency",
        "tierId": "zh_hsk3",
        "title": "Bổ Ngữ Thời Lượng & Động Lượng (V + 了 + Thời gian + Tân ngữ / V + 了 + 次/遍)",
        "tag": "Trật tự HSK 3",
        "formula": "V + 了 + [Khoảng thời gian] + (的) + Tân ngữ (学了两年汉语)  |  Có đại từ nhân xưng: V + Đại từ + Thời lượng (等了你半个小时)  |  次 vs 遍",
        "usageVi": "Nói chính xác đã làm việc gì trong bao lâu hoặc bao nhiêu lần/lượt từ đầu đến cuối (遍).",
        "examples": [
          {
            "target": "我已经学了三年汉语了，这篇课文我读了三遍。",
            "vi": "Tôi đã học tiếng Trung được ba năm rồi (2 chữ 了 = vẫn đang học tiếp), bài khóa này tôi đã đọc trọn ba lượt."
          },
          {
            "target": "不好意思，让你在楼下等了我二十分钟。",
            "vi": "Xin lỗi, để bạn phải đợi tôi ở dưới lầu mất hai mươi phút."
          }
        ],
        "wrongExample": "昨天晚上我做作业两个小时。",
        "rightExample": "昨天晚上我做了两个小时作业。",
        "mistakeVi": "Đặt khoảng thời gian ra sau tân ngữ danh từ theo kiểu tiếng Việt (SAI: '我学汉语两年了' thiếu lặp động từ → chuẩn: '我学了两年汉语了' hoặc '我学汉语学了两年了').",
        "drills": [
          {
            "q": "Phân biệt 次 và 遍 (đọc/xem trọn vẹn từ đầu tới cuối 1 lượt): 这部电影太感人了，我从头到尾看了两 ______。",
            "ans": "遍",
            "explain": "Nhấn mạnh quá trình trọn vẹn từ đầu đến cuối ('从头到尾') dùng 遍."
          },
          {
            "q": "Tân ngữ là đại từ 你 đứng TRƯỚC thời lượng: 我在车站找了 ______ 半天。",
            "ans": "你",
            "explain": "Đại từ nhân xưng đặt ngay sau V+了 rồi mới tới thời lượng: 找了你半天."
          },
          {
            "q": "Hành động vẫn đang tiếp diễn đến hiện tại dùng mấy chữ 了: 他在北京住了五年 ______ (vẫn đang sống ở Bắc Kinh).",
            "ans": "了",
            "explain": "V + 了 + Thời lượng + N + 了 (2 chữ 了 báo hiệu hành động vẫn tiếp tục!)."
          }
        ]
      },
      {
        "id": "zh_hsk3_wh_universal_lian",
        "tierId": "zh_hsk3",
        "title": "Đại Từ Nghi Vấn Phiếm Chỉ (谁/什么/哪儿 + 都/也) & Cấu Trúc Nhấn Mạnh 连…也/都…",
        "tag": "Phản xạ HSK 3",
        "formula": "谁 / 什么 / 哪儿 / 怎么 + 都 / 也 + V (ai/cái gì/ở đâu cũng...)  |  连 + [Cực điểm] + 也 / 都 + V (ngay cả... cũng...)",
        "usageVi": "Tạo câu khẳng định hoặc phủ định tuyệt đối cực kỳ tự nhiên trong khẩu ngữ tiếng Trung.",
        "examples": [
          {
            "target": "这个语法规则非常简单，连初学者都能马上听懂。",
            "vi": "Quy tắc ngữ pháp này vô cùng đơn giản, ngay cả người mới bắt đầu cũng hiểu được ngay."
          },
          {
            "target": "周末我哪儿也不想去，只想在家安静地看书。",
            "vi": "Cuối tuần tôi chẳng muốn đi đâu cả, chỉ muốn ở nhà yên tĩnh đọc sách."
          }
        ],
        "wrongExample": "这个问题太难了，连老师回答不出来。",
        "rightExample": "这个问题太难了，连老师都回答不出来。",
        "mistakeVi": "Đặt 都/也 ra trước đại từ nghi vấn hoặc bỏ sót 都/也 sau cấu trúc 连…!",
        "drills": [
          {
            "q": "Điền phó từ bắt buộc đi cặp với 连: 他忙得连午饭 ______ 没顾上吃。",
            "ans": "都",
            "explain": "连 + thành phần nhấn mạnh + 都/也 + phủ định (ngay cả bữa trưa cũng chưa kịp ăn)."
          },
          {
            "q": "Đại từ nghi vấn phủ định toàn bộ ('chẳng nói gì cả'): 他一句话也没说，______ 也没解释。",
            "ans": "什么",
            "explain": "什么也没解释 = chẳng giải thích điều gì cả."
          },
          {
            "q": "Khẳng định bao quát ('lúc nào cũng hoan nghênh'): 你 ______ 时候来我们家都欢迎！",
            "ans": "什么",
            "explain": "什么时候 + 都 = bất cứ lúc nào cũng..."
          }
        ]
      },
      {
        "id": "zh_hsk4_bei_shide",
        "tierId": "zh_hsk4",
        "title": "Câu Bị Động Chữ 被 & Cấu Trúc Nhấn Mạnh 是…的",
        "tag": "Trọng tâm HSK 4",
        "formula": "O (chịu tác động) + 被 (+ Tác nhân) + V + Bổ ngữ/了  |  S + 是 + [Thời gian/Cách thức/Nơi chốn] + V + 的",
        "usageVi": "Câu chữ 被 nhấn mạnh đối tượng chịu tác động. Cấu trúc 是…的 dùng khi sự việc ĐÃ xảy ra rồi và người nói muốn nhấn mạnh vào thời gian, địa điểm hoặc phương thức thực hiện.",
        "examples": [
          {
            "target": "我的自行车被弟弟骑去学校了。",
            "vi": "Xe đạp của tôi bị em trai đạp tới trường mất rồi."
          },
          {
            "target": "我们是在去年的学术会议上认识的。",
            "vi": "Chúng tôi quen nhau là tại hội nghị học thuật năm ngoái."
          }
        ],
        "mistakeVi": "Trạng từ phủ định (没/不) và động từ năng nguyện phải đặt TRƯỚC chữ 被, không đặt ngay trước động từ chính (ĐÚNG: \"没被发现\", SAI: \"被没发现\").",
        "drills": [
          {
            "q": "Điền trợ từ kết câu nhấn mạnh thời gian đã qua: 你是什么时候来中国 ______？",
            "ans": "的",
            "explain": "Cấu trúc 是…的 nhấn mạnh thời điểm của hành động đã xảy ra."
          },
          {
            "q": "Điền giới từ bị động: 桌上的蛋糕 ______ 谁吃完了？",
            "ans": "被",
            "explain": "Chiếc bánh bị ai đó ăn hết → dùng 被."
          }
        ]
      },
      {
        "id": "zh_hsk4_potential_degree",
        "tierId": "zh_hsk4",
        "title": "Bổ Ngữ Khả Năng (V + 得/不 + KQ) & Bổ Ngữ Trạng Thái / Mức Độ (V + 得 + Adj)",
        "tag": "Phân hóa HSK 4",
        "formula": "V + 得 + Bổ ngữ (có thể đạt được)  |  V + 不 + Bổ ngữ (không thể)  |  V + 得 + 很 + Adj",
        "usageVi": "Bổ ngữ khả năng cho biết điều kiện khách quan/năng lực có cho phép đạt kết quả hay không (听得懂/听不懂, 来得及/来不及). Bổ ngữ trạng thái đánh giá hành động diễn ra như thế nào.",
        "examples": [
          {
            "target": "现在出发还来得及，不用那么着急。",
            "vi": "Bây giờ xuất phát vẫn còn kịp, không cần vội vàng thế đâu."
          },
          {
            "target": "她的汉语说得既流利又自然。",
            "vi": "Tiếng Trung của cô ấy nói vừa lưu loát vừa tự nhiên."
          }
        ],
        "mistakeVi": "Khi động từ có tân ngữ đi kèm bổ ngữ trạng thái 得, phải lặp lại động từ hoặc đưa tân ngữ lên trước (ĐÚNG: \"他汉字写得很好\", SAI: \"他写汉字得很好\").",
        "drills": [
          {
            "q": "Điền 得 hoặc 不 (nhiều quá ăn không hết): 菜太多了，我们两个人肯定吃 ______ 完。",
            "ans": "不",
            "explain": "Bổ ngữ khả năng phủ định: 吃不完 (ăn không hết)."
          },
          {
            "q": "Điền trợ từ nối bổ ngữ trạng thái: 你今天起 ______ 真早！",
            "ans": "得",
            "explain": "Động từ 起 + 得 + trạng thái 真早."
          }
        ]
      },
      {
        "id": "zh_hsk4_conjunctions",
        "tierId": "zh_hsk4",
        "title": "Hệ Thống Liên Từ Câu Phức HSK 4 (尽管…还是, 既然…就, 无论…都, 只要…就)",
        "tag": "Ăn điểm HSK 4",
        "formula": "尽管 A，还是 B  |  既然 A，就 B  |  无论 A，都 B  |  只要 A（đủ），就 B  vs  只有 A（cần），才 B",
        "usageVi": "Xương sống của phần Đọc điền từ và Sắp xếp câu HSK 4: nắm chắc cặp hô ứng cố định ở hai vế để bắt mạch logic tức thời.",
        "examples": [
          {
            "target": "无论遇到多大的困难，我们都要坚持到底。",
            "vi": "Bất luận gặp khó khăn lớn đến đâu, chúng ta đều phải kiên trì tới cùng."
          },
          {
            "target": "只有每天反复练习，才能真正掌握这门语言。",
            "vi": "Chỉ có luyện tập lặp đi lặp lại mỗi ngày mới có thể thực sự làm chủ ngôn ngữ này."
          }
        ],
        "mistakeVi": "Tuyệt đối không ghép nhầm cặp \"只要…才…\" hoặc \"只有…就…\" — hãy nhớ khẩu quyết: 只要 đi với 就 (điều kiện đủ), 只有 đi với 才 (điều kiện duy nhất)!",
        "drills": [
          {
            "q": "Điền từ hô ứng với 只有: 只有多听多说，发音 ______ 能越来越标准。",
            "ans": "才",
            "explain": "只有…才… (chỉ khi... thì mới...)."
          },
          {
            "q": "Điền từ hô ứng với 无论: 无论天气好坏，他每天 ______ 去公园跑步。",
            "ans": "都",
            "explain": "无论…都… (bất luận... đều...)."
          }
        ]
      },
      {
        "id": "zh_hsk4_modifier_order_redup_adj",
        "tierId": "zh_hsk4",
        "title": "Trật Tự Đa Định Ngữ Phức Tạp & Lặp Lại Tính Từ (AABB + 的/地)",
        "tag": "Viết câu HSK 4",
        "formula": "Trật tự Định ngữ: Sở hữu → Chỉ định + Số lượng → Động/Mệnh đề + 的 → Tính chất/Màu sắc → Danh từ chính",
        "usageVi": "Sắp xếp chính xác chuỗi 3–4 thành phần bổ nghĩa trước danh từ (dạng bài sắp xếp câu ăn điểm tuyệt đối trong đề thi HSK 4–5).",
        "examples": [
          {
            "target": "那是我朋友送给我的两本非常有用的商务汉语书。",
            "vi": "Đó là hai cuốn sách tiếng Trung thương mại rất hữu ích mà bạn tôi tặng cho tôi."
          },
          {
            "target": "孩子们高高兴兴地走进了宽敞明亮的教室。",
            "vi": "Các em nhỏ vui vẻ bước vào phòng học rộng rãi sáng sủa."
          }
        ],
        "wrongExample": "两本我的新词典都在书包里。",
        "rightExample": "我的两本新词典都在书包里。",
        "mistakeVi": "Đặt số lượng từ ('两本') ra trước cụm sở hữu/động từ mà quên quy tắc: Sở hữu đi đầu, Chỉ định + Số lượng đứng trước Tính từ chất lượng.",
        "drills": [
          {
            "q": "Sắp xếp đúng (一件 / 妈妈买的 / 漂亮的) trước 毛衣: 这是 ______ 毛衣。",
            "ans": "妈妈买的一件漂亮的",
            "explain": "Người sở hữu/mệnh đề + 的 (妈妈买的) → Số lượng (一件) → Tính từ (漂亮的) + Danh từ."
          },
          {
            "q": "Tính từ 2 âm tiết 清楚 lặp lại làm trạng ngữ trước động từ 写: 请把姓名 ______ 地写在纸上。",
            "ans": "清清楚楚",
            "explain": "Tính từ 2 âm tiết AB lặp lại theo mẫu AABB + 地: 清清楚楚地."
          },
          {
            "q": "Trợ từ trạng ngữ đứng giữa tính từ lặp AABB và động từ là (的 / 地 / 得)?",
            "ans": "地",
            "explain": "Bổ nghĩa cho động từ phía sau dùng trợ từ trạng ngữ 地 (土+也)."
          }
        ]
      },
      {
        "id": "zh_hsk5_literary_particles",
        "tierId": "zh_hsk5",
        "title": "Hư Từ Văn Viết Học Thuật (从而, 以至, 尚且, 何况, 未免, 不妨)",
        "tag": "Văn viết HSK 5",
        "formula": "Biện pháp A，从而 + Kết quả tích cực B  |  A (mức cao) 尚且…，何况 B (mức thấp/rõ hơn)",
        "usageVi": "Dùng trong báo chí, bài luận và đề đọc HSK 5–6 để tạo lập luận chặt chẽ, trang trọng và giàu sắc thái.",
        "examples": [
          {
            "target": "公司引进了自动化系统，从而大幅提高了生产效率。",
            "vi": "Công ty đã đưa vào hệ thống tự động hóa, từ đó nâng cao mạnh mẽ hiệu suất sản xuất."
          },
          {
            "target": "如果你拿不定主意，不妨先听听前辈们的建议。",
            "vi": "Nếu bạn chưa quyết định được, chi bằng hãy lắng nghe lời khuyên của các bậc tiền bối trước."
          }
        ],
        "mistakeVi": "Phân biệt 从而 (dẫn tới mục tiêu/kết quả tích cực chủ đích) với 以至/以至于 (dẫn đến hệ quả mức độ lớn, thường ngoài dự tính hoặc tiêu cực).",
        "drills": [
          {
            "q": "Điền liên từ (huống hồ): 专业人士尚且觉得棘手，______ 是刚入行的新人呢？",
            "ans": "何况",
            "explain": "Cặp 尚且…，何况… (ngay cả A còn..., huống hồ là B)."
          },
          {
            "q": "Điền phó từ gợi ý lịch sự (chi bằng/cứ thử): 时间还早，我们 ______ 走路过去吧。",
            "ans": "不妨",
            "explain": "不妨 (bù fáng) dùng để đưa ra gợi ý nhẹ nhàng, lịch thiệp."
          }
        ]
      },
      {
        "id": "zh_hsk5_business_formal",
        "tierId": "zh_hsk5",
        "title": "Cấu Trúc Thương Mại & Hành Chính Trang Trọng (鉴于, 针对, 致力于, 旨在)",
        "tag": "Thương mại HSK 5",
        "formula": "鉴于 + Tình hình，(S) 决定…  |  针对 + Vấn đề，采取措施  |  该项目旨在 + Mục tiêu",
        "usageVi": "Bộ cấu trúc chuẩn mực khi viết email đối tác, biên bản hợp tác kinh doanh, báo cáo thị trường và thông cáo chính thức.",
        "examples": [
          {
            "target": "针对客户反馈的问题，技术团队已经制定了详细的解决方案。",
            "vi": "Nhắm vào vấn đề khách hàng phản hồi, đội kỹ thuật đã xây dựng phương án giải quyết chi tiết."
          },
          {
            "target": "本次合作旨在充分发挥双方优势，实现互利共赢。",
            "vi": "Lần hợp tác này nhằm mục đích phát huy tối đa thế mạnh đôi bên, hiện thực hóa cùng có lợi."
          }
        ],
        "mistakeVi": "旨在 (nhằm mục đích) mang văn phong trang trọng, theo sau luôn là cụm động từ đôi âm tiết trở lên, không dùng trong khẩu ngữ tán gẫu hàng ngày.",
        "drills": [
          {
            "q": "Điền giới từ mở đầu (nhắm vào vấn đề cụ thể): ______ 目前的市场变化，我们需要调整策略。",
            "ans": "针对",
            "explain": "针对 + đối tượng/vấn đề cụ thể để đưa ra giải pháp tương ứng."
          },
          {
            "q": "Điền động từ văn viết (nhằm mục đích): 这项计划 ______ 培养具备国际视野的人才。",
            "ans": "旨在",
            "explain": "旨在 = 目的在于 (nhằm mục đích)."
          }
        ]
      },
      {
        "id": "zh_hsk5_extended_directional",
        "tierId": "zh_hsk5",
        "title": "Bổ Ngữ Xu Hướng Nghĩa Bóng Trừu Tượng (V + 出来 / 起来 / 下去 / 过来)",
        "tag": "Tinh tế HSK 5",
        "formula": "V+起来 (bắt đầu / đánh giá) | V+下去 (tiếp tục việc đang làm) | V+出来 (nhận ra / tạo ra từ không thành có) | V+过来 (xoay xở kịp / tỉnh lại)",
        "usageVi": "Bước ngoặt từ tiếng Trung sách giáo khoa sang tiếng Trung bản xứ sống động: dùng hướng không gian để diễn tả trạng thái tâm lý và tiến trình.",
        "examples": [
          {
            "target": "只要每天坚持练下去，你的口语水平一定会突飞猛进。",
            "vi": "Chỉ cần mỗi ngày kiên trì luyện tiếp, trình độ khẩu ngữ của bạn nhất định sẽ tiến bộ vượt bậc."
          },
          {
            "target": "她的声音一点儿也没变，我一下子就听出来了。",
            "vi": "Giọng cô ấy chẳng thay đổi chút nào, tôi thoáng cái đã nghe và nhận ra ngay."
          }
        ],
        "wrongExample": "我们已经学了一半，一定要坚持学起来。",
        "rightExample": "我们已经学了一半，一定要坚持学下去。",
        "mistakeVi": "Nhầm 起来 (bắt đầu một trạng thái mới: 天冷起来了) với 下去 (duy trì tiếp hành động đã và đang có: 继续学下去)!",
        "drills": [
          {
            "q": "Nhận diện/phân biệt ra được kết quả sau khi nghe/nhìn: 这幅画的作者是谁，你能看 ______ 吗？",
            "ans": "出来",
            "explain": "看出来 / 听出来 / 想出来 = nhìn nhận ra / nghĩ ra được."
          },
          {
            "q": "Công việc quá nhiều xoay xở không xuể: 年底订单太多，我们实在忙不 ______ 了。",
            "ans": "过来",
            "explain": "忙不过来 = bận quá không xoay xở kịp."
          },
          {
            "q": "Đưa ra đánh giá sơ bộ qua vẻ bề ngoài: 这个方案听 ______ 很有可行性。",
            "ans": "起来",
            "explain": "听起来 / 看起来 = nghe có vẻ / nhìn có vẻ..."
          }
        ]
      },
      {
        "id": "zh_hsk5_rhetorical_double_neg",
        "tierId": "zh_hsk5",
        "title": "Câu Phản Vấn Nhấn Mạnh & Phủ Định Kép (难道…吗 • 非…不可 • 未尝不)",
        "tag": "Hùng biện HSK 5",
        "formula": "难道 + S + (不)V + 吗？ | 非 + V/N + 不可 (nhất quyết phải...) | 无不 / 莫不 / 未尝不是 (phủ định kép = khẳng định sâu sắc)",
        "usageVi": "Tăng sức nặng lập luận và biểu đạt thái độ khéo léo trong bài đọc hiểu & viết luận HSK 5.",
        "examples": [
          {
            "target": "要想真正掌握一门外语，非下苦功夫不可。",
            "vi": "Muốn thực sự làm chủ một ngoại ngữ thì nhất định phải bỏ công sức khổ luyện mới được."
          },
          {
            "target": "这次失败对团队来说，未尝不是一次宝贵的提醒。",
            "vi": "Thất bại lần này đối với cả đội suy cho cùng há chẳng phải là một lời nhắc nhở quý giá sao."
          }
        ],
        "wrongExample": "非每天复习才可以记牢生词。",
        "rightExample": "非每天复习不可。",
        "mistakeVi": "Bị đảo ngược nghĩa khi gặp câu phản vấn 难道: nhớ quy tắc 'Phản vấn có 不 = ý Khẳng định; Phản vấn không 不 = ý Phủ định'!",
        "drills": [
          {
            "q": "Hoàn thành cấu trúc bắt buộc 'nhất định phải...': 这份合同今天下午非签 ______。",
            "ans": "不可",
            "explain": "Cấu trúc cố định 非……不可 (không làm không được = bắt buộc phải làm)."
          },
          {
            "q": "Từ mở đầu câu hỏi tu từ phản vấn ('Lẽ nào... sao?'): ______ 你忘了我们明天上午有考试吗？",
            "ans": "难道",
            "explain": "难道……吗？ nhấn mạnh sự ngạc nhiên/nhắc nhở."
          },
          {
            "q": "Phủ định kép 'không ai là không cảm động': 听了他的故事，在场的人 ______ 深受感动。",
            "ans": "无不",
            "explain": "无不 (= 没有人不) = không ai là không..."
          }
        ]
      },
      {
        "id": "zh_hsk6_chengyu_syntax",
        "tierId": "zh_hsk6",
        "title": "Cú Pháp Thành Ngữ Bốn Chữ (成语) & Cấu Trúc Đối Ngẫu HSK 6",
        "tag": "Tinh hoa HSK 6",
        "formula": "Thành ngữ làm Vị ngữ / Định ngữ / Trạng ngữ  |  不可同日而语 • 潜移默化 • 不可或缺",
        "usageVi": "Thành ngữ bốn chữ (成语) cô đọng cả một mệnh đề thành 4 âm tiết cân xứng; hiểu rõ chức năng ngữ pháp của từng 成语 giúp tránh lỗi dùng thừa từ hoặc sai tân ngữ.",
        "examples": [
          {
            "target": "家庭环境对孩子性格的形成有着潜移默化的影响。",
            "vi": "Môi trường gia đình có tác động mưa dầm thấm lâu đối với sự hình thành tính cách của trẻ."
          },
          {
            "target": "良好的沟通能力是现代职场中不可或缺的核心素养。",
            "vi": "Năng lực giao tiếp tốt là tố chất cốt lõi không thể thiếu nơi công sở hiện đại."
          }
        ],
        "mistakeVi": "Nhiều 成语 bản thân đã mang nghĩa nội động hoặc bị động, không được tự ý thêm tân ngữ phía sau (VD: \"显而易见\" không đi kèm tân ngữ trực tiếp).",
        "drills": [
          {
            "q": "Hoàn thành thành ngữ (học một hiểu mười): 掌握规律之后，就能举一 ______ 三。",
            "ans": "反",
            "explain": "举一反三 (jǔ yī fǎn sān): nêu một góc suy ra ba góc."
          },
          {
            "q": "Hoàn thành thành ngữ (không thể thiếu): 信任是合作中不可 ______ 缺的基础。",
            "ans": "或",
            "explain": "不可或缺 (bù kě huò quē): không thể thiếu dù chỉ một chút."
          }
        ]
      },
      {
        "id": "zh_hsk6_formal_academic_markers",
        "tierId": "zh_hsk6",
        "title": "Hư Từ Nghị Luận & Công Văn Cao Cấp (旨在 • 鉴于 • 无非 • 诚然 • 固然)",
        "tag": "Học thuật HSK 6",
        "formula": "旨在 + V (nhằm mục đích) | 鉴于 + N/Mệnh đề (xét thấy...) | 诚然 / 固然 A，但/然而 B | 无非是... (chẳng qua chỉ là...)",
        "usageVi": "Nắm chắc bộ từ khóa xương sống xuất hiện dày đặc trong báo cáo kinh tế, xã luận Tân Hoa Xã và phần Tìm câu bệnh (病句) HSK 6.",
        "examples": [
          {
            "target": "本项国际交流计划旨在培养兼具专业素养与跨文化视野的人才。",
            "vi": "Kế hoạch giao lưu quốc tế này nhằm mục đích bồi dưỡng nhân tài vừa có tố chất chuyên môn vừa có tầm nhìn liên văn hóa."
          },
          {
            "target": "鉴于近期市场环境变化较快，委员会决定暂缓执行原方案。",
            "vi": "Xét thấy môi trường thị trường gần đây biến động khá nhanh, ủy ban quyết định tạm hoãn thực thi phương án cũ."
          }
        ],
        "wrongExample": "这次改革旨在以提高效率为目的。",
        "rightExample": "这次改革旨在提高效率。",
        "mistakeVi": "Lỗi câu bệnh HSK 6 cực hay thi: viết '旨在以……为目的' (lặp nghĩa thừa thãi vì bản thân 旨在 đã có nghĩa là 'lấy... làm mục đích'!).",
        "drills": [
          {
            "q": "Điền động từ văn viết trang trọng 'nhằm mục đích...': 本次研讨会 ______ 促进人工智能与教育的深度融合。",
            "ans": "旨在",
            "explain": "旨在 + Động từ mục tiêu (không thêm 为目的 ở cuối)."
          },
          {
            "q": "Điền giới từ trang trọng mở đầu căn cứ quyết định ('Xét thấy...'): ______ 证据确凿，法院依法作出了公正判决。",
            "ans": "鉴于",
            "explain": "鉴于 + Tình hình/căn cứ khách quan, S + đưa ra quyết định."
          },
          {
            "q": "Cặp nhượng bộ học thuật ('Đành rằng A là đúng, nhưng B...'): 天赋 ______ 重要，然而后天的自律才是决定性因素。",
            "ans": "固然",
            "explain": "固然 / 诚然 ……，然而 / 但是 ……"
          }
        ]
      },
      {
        "id": "zh_hsk6_classical_patterns",
        "tierId": "zh_hsk6",
        "title": "Cấu Trúc Cổ Văn Kết Tinh Trong Hán Ngữ Hiện Đại (以…为… • 为…所… • 何必 / 何不 • 不亚于)",
        "tag": "Văn chương HSK 6",
        "formula": "以 A 为 B (coi/lấy A làm B) | 为 + Tác nhân + 所 + V (bị động trang trọng) | 不亚于 (không hề thua kém) | 与其说 A，不如说 B",
        "usageVi": "Giải mã nhanh các cấu trúc tứ tự và hư từ bán cổ văn giúp đọc hiểu tốc độ cao và viết văn phong sang trọng bậc HSK 6.",
        "examples": [
          {
            "target": "优秀的设计应当始终以用户体验为核心。",
            "vi": "Thiết kế xuất sắc cần luôn luôn lấy trải nghiệm người dùng làm hạt nhân cốt lõi."
          },
          {
            "target": "他严谨治学的精神深为年轻学者所敬佩。",
            "vi": "Tinh thần nghiên cứu nghiêm cẩn của ông được các học giả trẻ hết sức kính phục."
          }
        ],
        "wrongExample": "他的编程水平丝毫不亚比资深工程师。",
        "rightExample": "他的编程水平丝毫不亚于资深工程师。",
        "mistakeVi": "Thiếu chữ 所 trong cấu trúc bị động văn viết '为……所……' hoặc dùng nhầm '不亚于' với nghĩa 'kém hơn' (thực tế 不亚于 = không kém cạnh chút nào!).",
        "drills": [
          {
            "q": "Hoàn thành cấu trúc bị động trang trọng: 大家无不为她坚韧的毅力 ______ 折服。",
            "ans": "所",
            "explain": "为 + Danh từ + 所 + Động từ 2 âm tiết (bị/được... thuyết phục)."
          },
          {
            "q": "Cấu trúc 'lấy A làm nền tảng': 双方合作必须 ______ 相互信任为基础。",
            "ans": "以",
            "explain": "以 A 为 B (lấy sự tin cậy lẫn nhau làm nền tảng)."
          },
          {
            "q": "So sánh ngang ngửa trang trọng ('không hề thua kém'): 这座小城的文化底蕴丝毫 ______ 大都市。",
            "ans": "不亚于",
            "explain": "不亚于 + Đối tượng so sánh = không thua kém gì..."
          }
        ]
      },
      {
        "id": "zh_hsk6_bingju_error_mastery",
        "tierId": "zh_hsk6",
        "title": "Chẩn Đoán 6 Dạng Câu Bệnh Điển Hình HSK 6 (搭配不当 • 成分残缺 • 语序不当 • 否定失当)",
        "tag": "Chiến thuật HSK 6",
        "formula": "通过/经过...使... (khuyết chủ ngữ!) | 避免/防止/切忌 + 不... (thừa phủ định!) | 两面词 (能否/是否) ↔ 一面词 (lệch hai chiều – một chiều!)",
        "usageVi": "Chuyên đề vũ khí tối thượng cho phần thi khó nhất HSK 6: nhận diện tức thì bẫy khuyết chủ ngữ, phủ định chồng chéo và bất cân xứng 是否/能否.",
        "examples": [
          {
            "target": "通过这次系统升级，我们的学习效率得到了显著提升。",
            "vi": "Thông qua đợt nâng cấp hệ thống lần này, hiệu suất học tập của chúng tôi đã được nâng cao rõ rệt."
          },
          {
            "target": "为了防止类似事故再次发生，部门全面更新了检测流程。",
            "vi": "Để ngăn ngừa sự cố tương tự tái diễn, bộ phận đã cập nhật toàn diện quy trình kiểm định."
          }
        ],
        "wrongExample": "为了防止考试不再迟到，他设了三个闹钟。",
        "rightExample": "为了防止考试迟到，他设了三个闹钟。",
        "mistakeVi": "Bẫy kinh điển số 1 HSK 6: '通过这次活动，使我明白了...' (Cả 通过 và 使 đều biến danh từ thành trạng ngữ/tân ngữ khiến câu MẤT CHỦ NGỮ — phải bỏ 通过 HOẶC bỏ 使)!",
        "drills": [
          {
            "q": "Sửa lỗi dư phủ định: '切忌不要死记硬背' → bỏ từ nào để đúng chuẩn HSK 6?",
            "ans": "不要",
            "explain": "切忌 bản thân đã mang nghĩa 'tuyệt đối chớ/đừng', thêm 不要 thành phủ định kép sai nghĩa!"
          },
          {
            "q": "Câu có '能否坚持每天练习' (2 chiều: có hay không) thì vế sau phải có từ 2 chiều tương ứng: 是你 ______ 取得高分的关键。",
            "ans": "能否",
            "explain": "Hai mặt đối hai mặt: 能否……是能否（或是否）……的关键."
          },
          {
            "q": "Trong câu '经过大家共同努力，终于完成了任务', cần bỏ từ '经过' hay thêm chủ ngữ '我们' trước 终于?",
            "ans": "我们",
            "explain": "Thêm chủ ngữ '我们' (经过大家共同努力，我们终于完成了任务) để câu không bị khuyết chủ ngữ."
          }
        ]
      }
    ]
  },
  "ko": {
    "tiers": [
      {
        "id": "ko_t1",
        "badge": "Bậc 1 · TOPIK 1",
        "title": "Nhập Môn Trật Tự SOV & Tiểu Từ (TOPIK 1)",
        "summary": "Trật tự SOV & đuôi lịch sự -아요/-어요/-습니다, hệ thống tiểu từ 은/는·이/가·을/를·에/에서, chia 3 thì cơ bản, phủ định 안/못 & số đếm Hàn"
      },
      {
        "id": "ko_t2",
        "badge": "Bậc 2 · TOPIK 2",
        "title": "Sơ Cấp Hoàn Chỉnh & Bất Quy Tắc (TOPIK 2)",
        "summary": "7 nhóm bất quy tắc (ㅂ/ㄷ/ㄹ/르/ㅅ/ㅎ/으), Định ngữ -(으)ㄴ/는/-(으)ㄹ, Nguyên nhân -아/어서 vs -(으)니까, Nghĩa vụ & Thử nghiệm -아/어 보다"
      },
      {
        "id": "ko_t3",
        "badge": "Bậc 3 · TOPIK 3",
        "title": "Trung Cấp Thực Chiến Mở Đầu TOPIK II (TOPIK 3)",
        "summary": "Trích dẫn gián tiếp 4 kiểu câu (-다고/냐고/자고/라고), Bị động & Sai khiến, Dự đoán -(으)ㄹ 모양이다/텐데 & Biến đổi trạng thái -아/어지다, -게 되다"
      },
      {
        "id": "ko_t4",
        "badge": "Bậc 4 · TOPIK 4",
        "title": "Trung Cao Cấp & Viết Biểu Đồ Câu 53 (TOPIK 4)",
        "summary": "Liên từ sắc thái nhân quả (-는 바람에 / 탓에 / 덕분에), Cấu trúc đối lập & mục đích (-는 반면에 / -기 위해서), Khung mẫu Viết biểu đồ Câu 53 chuẩn điểm tối đa"
      },
      {
        "id": "ko_t5",
        "badge": "Bậc 5 · TOPIK 5",
        "title": "Cao Cấp Kính Ngữ & Nghị Luận Câu 54 (TOPIK 5)",
        "summary": "Hệ thống kính ngữ & khiêm nhường ngữ hoàn chỉnh, Văn phong 해라체 & khung bài luận 700 chữ Câu 54, Cấu trúc điều kiện – giả định cao cấp (-(으)ㄹ지언정 / -건마는)"
      },
      {
        "id": "ko_t6",
        "badge": "Bậc 6 · TOPIK 6",
        "title": "Tinh Thông Học Thuật & Báo Chí Hàn Quốc (TOPIK 6)",
        "summary": "Cấu trúc nhượng bộ & nhấn mạnh học thuật (-음에도 불구하고 / -는바 / -(으)ㄹ 따름이다), Quán dụng ngữ & Tục ngữ TOPIK 6, Cú pháp bình luận báo chí & học thuật"
      }
    ],
    "topics": [
      {
        "id": "ko_t1_sov_endings",
        "tierId": "ko_t1",
        "title": "Trật Tự Câu SOV & Đuôi Câu Lịch Sự -ㅂ/습니다 vs -아/어요",
        "tag": "Cốt lõi TOPIK 1",
        "formula": "Chủ ngữ + (Thời gian) + (Địa điểm) + Tân ngữ + Động từ/Tính từ (-ㅂ/습니다 | -아/어요)",
        "usageVi": "Động từ hoặc tính từ trong tiếng Hàn LUÔN ĐỨNG Ở CUỐI CÂU. Đuôi -ㅂ/습니다 dùng trong bối cảnh trang trọng (họp, phát biểu); đuôi -아/어요 thân thiện, lịch sự trong giao tiếp hàng ngày.",
        "examples": [
          {
            "target": "저는 매일 아침 커피를 마셔요.",
            "vi": "Tôi uống cà phê vào mỗi buổi sáng."
          },
          {
            "target": "한국어 공부가 정말 재미있습니다.",
            "vi": "Việc học tiếng Hàn thực sự rất thú vị."
          }
        ],
        "mistakeVi": "Quy tắc chia -아/어요: thân từ có nguyên âm cuối là ㅏ hoặc ㅗ thì cộng -아요 (가다 → 가요, 보다 → 봐요); nguyên âm khác cộng -어요 (먹다 → 먹어요); 하다 biến thành 해요.",
        "drills": [
          {
            "q": "Chia động từ 먹다 (ăn) sang đuôi lịch sự thân mật -아/어요: 밥을 ______.",
            "ans": "먹어요",
            "explain": "먹 có nguyên âm ㅓ (khác ㅏ/ㅗ) và có Batchim → 먹어요."
          },
          {
            "q": "Chia động từ 공부하다 sang đuôi trang trọng -ㅂ/습니다: 한국어를 ______.",
            "ans": "공부합니다",
            "explain": "공부하 không có Batchim → gắn -ㅂ니다 thành 공부합니다."
          }
        ]
      },
      {
        "id": "ko_t1_particles",
        "tierId": "ko_t1",
        "title": "Hệ Thống Tiểu Từ Cốt Lõi: 은/는 • 이/가 • 을/를 • 에 vs 에서",
        "tag": "Cốt lõi TOPIK 1",
        "formula": "N + 은/는 (Chủ đề/Đối chiếu)  |  N + 이/가 (Chủ ngữ)  |  N + 을/를 (Tân ngữ)  |  에 (tĩnh/đích) vs 에서 (nơi diễn ra hành động)",
        "usageVi": "Tiểu từ gắn liền ngay sau danh từ để chỉ định vai trò ngữ pháp. Có Batchim dùng 은 / 이 / 을; không có Batchim dùng 는 / 가 / 를.",
        "examples": [
          {
            "target": "동생은 도서관에서 한국어 책을 읽어요.",
            "vi": "Em tôi đọc sách tiếng Hàn ở thư viện. (동생은 = chủ đề, 도서관에서 = nơi hành động, 책을 = tân ngữ)"
          },
          {
            "target": "주말에 친구와 같이 영화관에 가요.",
            "vi": "Cuối tuần tôi đi tới rạp chiếu phim cùng với bạn."
          }
        ],
        "mistakeVi": "Rất dễ nhầm 에 và 에서: với động từ chỉ sự tồn tại/di chuyển tới đích (있다, 없다, 가다, 오다) dùng 에; với động từ hành động (공부하다, 일하다, 먹다) phải dùng 에서!",
        "drills": [
          {
            "q": "Chọn 에 hoặc 에서: 저는 조용한 카페 ______ 일해요.",
            "ans": "에서",
            "explain": "일해요 (làm việc) là động từ hành động diễn ra tại địa điểm → dùng 에서."
          },
          {
            "q": "Chọn 을 hoặc 를: 매일 아침 뉴스 ______ 들어요.",
            "ans": "를",
            "explain": "뉴스 kết thúc không có Batchim → dùng tiểu từ tân ngữ 를."
          }
        ]
      },
      {
        "id": "ko_t1_tenses_negation",
        "tierId": "ko_t1",
        "title": "Quá Khứ (-았/었어요), Tương Lai (-(으)ㄹ 거예요), Mong Muốn (-고 싶다) & Phủ Định 안 / 못",
        "tag": "Giao tiếp TOPIK 1",
        "formula": "V/A + 았/었어요  |  V + (으)ㄹ 거예요  |  V + 고 싶어요  |  안 + V (không làm) vs 못 + V (không thể làm)",
        "usageVi": "Diễn đạt trọn vẹn các mốc thời gian, dự định cá nhân và phân biệt rõ phủ định do ý muốn chủ quan (안) hay do năng lực/hoàn cảnh khách quan không cho phép (못).",
        "examples": [
          {
            "target": "어제는 바빠서 운동을 못 했어요.",
            "vi": "Hôm qua vì bận nên tôi đã không thể tập thể dục. (Với N+하다 đặt 못 ngay trước 하다!)"
          },
          {
            "target": "내년 봄에 서울로 여행을 가고 싶어요.",
            "vi": "Mùa xuân năm sau tôi muốn đi du lịch tới Seoul."
          }
        ],
        "mistakeVi": "Với động từ ghép Danh từ + 하다 (공부하다, 운동하다), phải tách danh từ ra và đặt 안/못 ngay trước 하다: \"운동을 못 해요\" (KHÔNG nói \"못 운동해요\").",
        "drills": [
          {
            "q": "Chọn 안 hoặc 못 (bị đau họng nên không thể hát): 목이 아파서 노래를 ______ 불러요.",
            "ans": "못",
            "explain": "Lý do khách quan ngoài ý muốn (đau họng) → dùng 못."
          },
          {
            "q": "Chia quá khứ lịch sự của 만나다 (gặp): 어제 친구를 ______.",
            "ans": "만났어요",
            "explain": "만나 + 았어요 rút gọn nguyên âm trùng ㅏ thành 만났어요."
          }
        ]
      },
      {
        "id": "ko_t1_numbers_counters_requests",
        "tierId": "ko_t1",
        "title": "Hai Hệ Số Đếm (Thuần Hàn vs. Hán Hàn), Đơn Vị Đếm & Đề Nghị Lịch Sự -(으)세요",
        "tag": "Giao tiếp TOPIK 1",
        "formula": "Giờ (Thuần Hàn: 한/두/세 시) + Phút (Hán Hàn: 십오 분)  |  개/명/병/권 + Thuần Hàn  |  V + -(으)세요 / -지 마세요",
        "usageVi": "Nói giờ giấc, gọi món tại quán ăn Hàn Quốc và đưa ra lời đề nghị/khuyên nhủ lịch sự.",
        "examples": [
          {
            "target": "따뜻한 아메리카노 두 잔하고 샌드위치 한 개 주세요.",
            "vi": "Cho tôi hai ly Americano ấm và một chiếc bánh sandwich ạ."
          },
          {
            "target": "수업이 오후 세 시 삼십 분에 시작하니까 늦지 마세요.",
            "vi": "Buổi học bắt đầu lúc 3 giờ 30 phút chiều nên bạn đừng đến muộn nhé."
          }
        ],
        "wrongExample": "커피 둘 잔하고 책 하나 권 주세요.",
        "rightExample": "커피 두 잔하고 책 한 권 주세요.",
        "mistakeVi": "Dùng nguyên dạng 하나/둘/셋/넷 đứng trực tiếp trước danh từ đơn vị mà quên rút gọn thành 한/두/세/네 (한 개, 두 명, 세 시, 네 권)!",
        "drills": [
          {
            "q": "Viết đúng '3 quyển sách' (책 ... 권) dùng số Thuần Hàn rút gọn:",
            "ans": "세",
            "explain": "Trước đơn vị đếm 권, 셋 biến đổi thành 세 → 책 세 권."
          },
          {
            "q": "Nói giờ Hàn Quốc: '2 giờ' viết là (두 시 / 이 시)?",
            "ans": "두 시",
            "explain": "Giờ dùng số Thuần Hàn (한 시, 두 시, 세 시...), còn phút mới dùng Hán Hàn."
          },
          {
            "q": "Đừng lo lắng quá (걱정하다 → -지 마세요): 너무 걱정하______!",
            "ans": "지 마세요",
            "explain": "Cấm đoán/khuyên đừng làm gì lịch sự: gốc V + -지 마세요."
          }
        ]
      },
      {
        "id": "ko_t2_irregulars",
        "tierId": "ko_t2",
        "title": "7 Nhóm Động Từ & Tính Từ Bất Quy Tắc Trọng Tâm (ㅂ, ㄷ, ㄹ, ㅡ, 르)",
        "tag": "Trọng tâm TOPIK 2",
        "formula": "ㅂ → 우 (춥다 → 추워요)  |  ㄷ → ㄹ (듣다 → 들어요)  |  ㅡ lược bỏ (쓰다 → 써요)  |  르 → ㄹㄹ (빠르다 → 빨라요)",
        "usageVi": "Khi thân từ bất quy tắc gặp đuôi câu bắt đầu bằng nguyên âm, phụ âm cuối Batchim biến đổi để phát âm mượt mà hơn.",
        "examples": [
          {
            "target": "한국어 발음이 처음에는 어려웠지만 지금은 쉬워요.",
            "vi": "Phát âm tiếng Hàn lúc đầu khó nhưng bây giờ thì dễ rồi. (어렵다 → 어려웠지만, 쉽다 → 쉬워요)"
          },
          {
            "target": "길을 잘 몰라서 지나가는 분께 물어봤어요.",
            "vi": "Vì không rõ đường nên tôi đã hỏi một người đi ngang qua. (모르다 → 몰라서)"
          }
        ],
        "mistakeVi": "Không phải từ nào có Batchim ㅂ/ㄷ cũng bất quy tắc! Các từ như 입다 (mặc → 입어요), 닫다 (đóng → 닫아요), 믿다 (tin → 믿어요) chia theo quy tắc thông thường.",
        "drills": [
          {
            "q": "Chia bất quy tắc ㄷ của 듣다 (nghe) sang -아/어요: 음악을 자주 ______.",
            "ans": "들어요",
            "explain": "듣다 bất quy tắc ㄷ: gặp nguyên âm ㄷ biến thành ㄹ → 들어요."
          },
          {
            "q": "Chia bất quy tắc ㅂ của 덥다 (nóng) sang -아/어요: 오늘 날씨가 많이 ______.",
            "ans": "더워요",
            "explain": "덥다 bỏ ㅂ cộng 워요 → 더워요."
          }
        ]
      },
      {
        "id": "ko_t2_modifiers",
        "tierId": "ko_t2",
        "title": "Định Ngữ Bổ Nghĩa Danh Từ: -(으)ㄴ • -는 • -(으)ㄹ",
        "tag": "Xương sống TOPIK 2",
        "formula": "Tính từ + (으)ㄴ N  |  Động từ: V-(으)ㄴ N (Quá khứ)  •  V-는 N (Hiện tại)  •  V-(으)ㄹ N (Tương lai)",
        "usageVi": "Trong tiếng Hàn không có đại từ quan hệ who/which đứng sau danh từ — toàn bộ mệnh đề bổ nghĩa phải đặt TRƯỚC danh từ và kết thúc bằng đuôi định ngữ tương ứng với thì.",
        "examples": [
          {
            "target": "어제 읽은 책이 정말 감동적이었어요.",
            "vi": "Cuốn sách mà tôi đọc hôm qua thực sự rất cảm động."
          },
          {
            "target": "내일 만날 친구는 한국 회사에서 일해요.",
            "vi": "Người bạn mà tôi sẽ gặp ngày mai làm việc tại một công ty Hàn Quốc."
          }
        ],
        "mistakeVi": "Cực kỳ chú ý phân biệt Động từ và Tính từ ở hiện tại: Động từ dùng -는 (먹는 음식), còn Tính từ dùng -(으)ㄴ (맛있는 음식, 예쁜 꽃 — tuyệt đối không dùng 예쁘는, trừ 있다/없다 đi với -는)!",
        "drills": [
          {
            "q": "Chia định ngữ hiện tại cho tính từ 친절하다 (thân thiện): ______ 직원 (nhân viên thân thiện)",
            "ans": "친절한",
            "explain": "Tính từ hiện tại không có Batchim gắn -ㄴ → 친절한."
          },
          {
            "q": "Chia định ngữ hiện tại cho động từ 살다 (sống - bất quy tắc ㄹ): 지금 ______ 곳 (nơi đang sống)",
            "ans": "사는",
            "explain": "살다 gặp ㄴ/는 thì lược bỏ Batchim ㄹ → 사는."
          }
        ]
      },
      {
        "id": "ko_t2_cause_condition",
        "tierId": "ko_t2",
        "title": "Liên Kết Nguyên Nhân (-아서/어서 vs -(으)니까 vs -기 때문에) & Điều Kiện -(으)면",
        "tag": "Phân hóa TOPIK 2",
        "formula": "V/A-아서/어서 (không chia quá khứ trước nó, không mệnh lệnh sau nó)  vs  V/A-(으)니까 (đi được với -자 / -(으)세요)",
        "usageVi": "Ba cấu trúc chỉ lý do phổ biến nhất tiếng Hàn, mỗi cấu trúc có ràng buộc ngữ pháp riêng rất hay bị hỏi trong đề thi.",
        "examples": [
          {
            "target": "비가 많이 오니까 지하철을 타고 갑시다.",
            "vi": "Vì trời mưa to nên chúng ta hãy đi tàu điện ngầm nhé."
          },
          {
            "target": "매일 조금씩 연습하면 자연스럽게 말할 수 있어요.",
            "vi": "Nếu luyện tập từng chút một mỗi ngày thì có thể nói một cách tự nhiên."
          }
        ],
        "mistakeVi": "Trước -아서/어서 TUYỆT ĐỐI KHÔNG chia thì quá khứ -았/었- (SAI: \"바빴어서\" → ĐÚNG: \"바빠서\"), và vế sau -아서/어서 không được dùng câu mệnh lệnh -(으)세요 hay rủ rê -읍시다!",
        "drills": [
          {
            "q": "Vế sau là câu rủ rê 출발합시다 (hãy xuất phát thôi), chọn 늦어서 hay 늦었으니까: 시간이 ______ 빨리 출발합시다.",
            "ans": "늦었으니까",
            "explain": "Vế sau là câu rủ rê -읍시다 nên bắt buộc dùng -(으)니까 (và -(으)니까 đi được với quá khứ -었-)."
          },
          {
            "q": "Điền đuôi điều kiện (nếu có thời gian): 시간이 있으______ 같이 차 한잔해요.",
            "ans": "면",
            "explain": "있다 có Batchim → 있으면 (nếu có)."
          }
        ]
      },
      {
        "id": "ko_t2_experience_obligation",
        "tierId": "ko_t2",
        "title": "Trải Nghiệm (-아/어 보다, -(으)ㄴ 적이 있다) & Nghĩa Vụ (-아야/어야 하다)",
        "tag": "Cốt lõi TOPIK 2",
        "formula": "V + -아/어 보다 (thử làm gì)  |  V + -(으)ㄴ 적이 있다/없다 (đã từng / chưa từng)  |  V + -아야/어야 하다 (phải làm gì)",
        "usageVi": "Chia sẻ kinh nghiệm bản thân, rủ thử món ăn/phương pháp mới và diễn đạt trách nhiệm cần hoàn thành.",
        "examples": [
          {
            "target": "한국 드라마를 자막 없이 끝까지 본 적이 있어요?",
            "vi": "Bạn đã từng xem hết một bộ phim Hàn Quốc mà không bật phụ đề chưa?"
          },
          {
            "target": "내일 발표가 있어서 오늘 밤까지 자료를 다 정리해야 해요.",
            "vi": "Ngày mai có buổi thuyết trình nên tối nay tôi phải tổng hợp xong toàn bộ tài liệu."
          }
        ],
        "wrongExample": "작년에 제주도에 갔은 적이 있어요.",
        "rightExample": "작년에 제주도에 간 적이 있어요.",
        "mistakeVi": "Ghép thì quá khứ -았/었- vào trước -(으)ㄴ 적이 있다 (SAI: '갔은 적이 있어요' → ĐÚNG: gốc động từ + -(으)ㄴ 적이 있어요 = '간 적이 있어요')!",
        "drills": [
          {
            "q": "Chia 먹다 sang mẫu 'thử làm gì' (-아/어 보세요): 이 김치찌개를 한번 ______!",
            "ans": "먹어 보세요",
            "explain": "먹다 có nguyên âm 어 → 먹어 보세요 (Hãy nếm thử món canh kim chi này nhé)."
          },
          {
            "q": "Chia 읽다 sang mẫu 'đã từng đọc': 이 소설을 ______ 적이 있어요.",
            "ans": "읽은",
            "explain": "읽다 có Batchim → 읽은 적이 있어요."
          },
          {
            "q": "Phải nộp trước thứ Sáu (제출하다 → -아야/어야 해요): 금요일까지 제출______.",
            "ans": "해야 해요",
            "explain": "하다 + -여야 해요 → 해야 해요."
          }
        ]
      },
      {
        "id": "ko_t3_indirect_speech",
        "tierId": "ko_t3",
        "title": "Câu Tường Thuật Gián Tiếp (-다고 / -냐고 / -자고 / -라고 하다 & Rút Gọn)",
        "tag": "Trọng tâm TOPIK 3",
        "formula": "Trần thuật: -ㄴ/는다고 (-대요) | Hỏi: -냐고 (-냬요) | Rủ: -자고 (-재요) | Mệnh lệnh: -(으)라고 (-래요)",
        "usageVi": "Dùng để truyền đạt lại lời nói, thông tin nghe từ bản tin, đồng nghiệp hoặc bạn bè. Trong hội thoại, người Hàn dùng dạng rút gọn (-대요, -냬요, -재요, -래요) cực kỳ thường xuyên.",
        "examples": [
          {
            "target": "일기예보에서 내일은 날씨가 맑겠다고 했어요.",
            "vi": "Dự báo thời tiết nói rằng ngày mai trời sẽ quang đãng."
          },
          {
            "target": "선생님께서 시험 전에 꼭 복습하라고 하셨어요.",
            "vi": "Thầy giáo đã dặn là nhất định phải ôn tập trước kỳ thi."
          }
        ],
        "mistakeVi": "Với câu trần thuật hiện tại: Động từ thêm -는다고/-ㄴ다고, Tính từ giữ nguyên gốc + -다고 (ĐÚNG: \"바쁘다고 해요\", SAI: \"바쁜다고 해요\"), còn Danh từ dùng -(이)라고 해요!",
        "drills": [
          {
            "q": "Tường thuật tính từ 재미있다 (nói rằng thú vị): 친구가 이 영화가 정말 ______ 했어요.",
            "ans": "재미있다고",
            "explain": "재미있다 kết thúc bằng 있다 dùng -다고 하다 → 재미있다고."
          },
          {
            "q": "Tường thuật câu rủ rê (rủ cùng ăn trưa): 동료가 같이 점심을 먹______ 했어요.",
            "ans": "자고",
            "explain": "Câu đề nghị/rủ rê gián tiếp dùng V + 자고 하다."
          }
        ]
      },
      {
        "id": "ko_t3_passive_causative",
        "tierId": "ko_t3",
        "title": "Thể Bị Động (-이/히/리/기-, -아/어지다, -되다) & Sai Khiến (-게 하다, -시키다)",
        "tag": "Cốt lõi TOPIK 3",
        "formula": "Bị động tiếp vĩ ngữ: 보다→보이다, 닫다→닫히다, 열다→열리다  |  Bị động chung: V-아/어지다, N-되다",
        "usageVi": "Nắm chắc cặp tự động từ / bị động từ và sai khiến để hiểu chính xác chủ thể gây ra hành động trong bài đọc tin tức và báo cáo công việc.",
        "examples": [
          {
            "target": "창밖으로 아름다운 바다 풍경이 잘 보여요.",
            "vi": "Qua khung cửa sổ có thể nhìn thấy rõ khung cảnh biển tuyệt đẹp. (보이다 = được nhìn thấy)"
          },
          {
            "target": "오랜 대화 끝에 마침내 문제가 해결되었습니다.",
            "vi": "Sau cuộc trò chuyện dài, cuối cùng vấn đề đã được giải quyết."
          }
        ],
        "mistakeVi": "Tránh ghép trùng bị động kép (SAI: \"열려지다\" hoặc \"보여지다\" lạm dụng) khi động từ đã có dạng bị động tự thân là 열리다, 보이다.",
        "drills": [
          {
            "q": "Điền dạng bị động lịch sự của 열다 (cửa mở ra): 문이 자동으로 ______.",
            "ans": "열려요",
            "explain": "Bị động của 열다 là 열리다 → chia -어요 thành 열려요."
          },
          {
            "q": "Đổi danh từ+하다 (해결하다) sang bị động trang trọng quá khứ: 문제가 ______.",
            "ans": "해결되었어요",
            "explain": "N-하다 chuyển sang bị động bằng N-되다 → 해결되었어요."
          }
        ]
      },
      {
        "id": "ko_t3_change_habit_state",
        "tierId": "ko_t3",
        "title": "Biến Đổi Trạng Thái & Hoàn Cảnh Khách Quan (-아/어지다 • -게 되다 • -아/어 놓다 / 두다)",
        "tag": "Phản xạ TOPIK 3",
        "formula": "Adj + -아/어지다 (trở nên...)  |  V + -게 되다 (cơ duyên dẫn tới việc...)  |  V + -아/어 놓다/두다 (làm sẵn và lưu giữ kết quả)",
        "usageVi": "Diễn đạt sự chuyển biến mềm mại, khiêm tốn chuẩn phong cách giao tiếp người Hàn thay vì nói thẳng cộc lốc.",
        "examples": [
          {
            "target": "매일 섀도잉을 연습하다 보니까 발음이 훨씬 자연스러워졌어요.",
            "vi": "Nhờ luyện nói nhại mỗi ngày nên phát âm của tôi đã trở nên tự nhiên hơn hẳn."
          },
          {
            "target": "다음 달부터 서울 지사에서 근무하게 되었습니다.",
            "vi": "Từ tháng sau tôi sẽ chuyển sang làm việc tại chi nhánh Seoul (theo sự sắp xếp/cơ duyên)."
          }
        ],
        "wrongExample": "한국 음악을 자주 들어서 한국어를 배우어졌어요.",
        "rightExample": "한국 음악을 자주 듣다가 한국어를 배우게 되었어요.",
        "mistakeVi": "Dùng -아/어지다 cho Động từ để nói 'dần dần làm gì' (SAI: Động từ phải đi với -게 되다; còn Tính từ mới đi với -아/어지다 như 좋아지다, 따뜻해지다!).",
        "drills": [
          {
            "q": "Tính từ 좋다 + -아/어지다 ở quá khứ lịch sự ('trở nên tốt hơn'): 건강이 많이 ______.",
            "ans": "좋아졌어요",
            "explain": "좋다 + -아지다 → 좋아졌어요."
          },
          {
            "q": "Làm sẵn và giữ nguyên trạng thái trước chuyến đi (예약하다 + -아/어 두었어요): 호텔을 미리 ______.",
            "ans": "예약해 두었어요",
            "explain": "예약하다 → 예약해 두었어요 / 예약해 놓았어요."
          },
          {
            "q": "Làm đi làm lại rồi nhận ra điều mới: 매일 읽______ 보니까 속도가 빨라졌어요.",
            "ans": "다",
            "explain": "Cấu trúc V + -다 보니까 (cứ làm mãi rồi nhận ra kết quả mới)."
          }
        ]
      },
      {
        "id": "ko_t3_conjecture_regret",
        "tierId": "ko_t3",
        "title": "Suy Đoán Khách Quan & Tiếc Nuối (-(으)ㄹ 모양이다 • -(으)ㄹ 텐데 • -(으)ㄹ걸 그랬다)",
        "tag": "Sắc thái TOPIK 3",
        "formula": "-(으)ㄹ 모양이다 (quan sát thấy có vẻ...) | -(으)ㄹ 텐데 (chắc là... nên...) | -(으)ㄹ걸 그랬다 (biết thế đã...)",
        "usageVi": "Ba mẫu câu xuất hiện liên tục trong hội thoại Nghe TOPIK II (Câu 1–20) để đoán tình huống và bày tỏ sự tiếc nuối.",
        "examples": [
          {
            "target": "하늘에 먹구름이 잔뜩 낀 걸 보니 곧 소나기가 내릴 모양이에요.",
            "vi": "Nhìn trời kéo đầy mây đen thế kia thì có vẻ sắp có mưa rào rồi."
          },
          {
            "target": "시험에 이렇게 많이 나올 줄 알았더라면 단어를 더 꼼꼼히 외울걸 그랬어요.",
            "vi": "Giá mà biết đề thi ra nhiều thế này thì biết vậy tôi đã học từ vựng kỹ hơn rồi."
          }
        ],
        "wrongExample": "저는 오늘 일찍 퇴근할 모양이에요.",
        "rightExample": "저는 오늘 일찍 퇴근하려고 해요.",
        "mistakeVi": "Dùng -(으)ㄹ 모양이다 để tự nói về dự định chủ quan của chính ngôi thứ nhất 'Tôi' (SAI! -(으)ㄹ 모양이다 chỉ dùng khi QUAN SÁT đối tượng/tình huống bên ngoài!).",
        "drills": [
          {
            "q": "Điền đuôi tiếc nuối 'biết thế tôi đã dậy sớm hơn' (일찍 일어나다): 오늘 아침에 더 일찍 일어______ 그랬어요.",
            "ans": "날걸",
            "explain": "일어나다 không Batchim + -ㄹ걸 그랬어요 → 일어날걸 그랬어요."
          },
          {
            "q": "Dự đoán thông cảm mở lời ('Chắc bạn bận lắm mà...'): 요즘 많이 바쁘______ 도와주셔서 감사합니다.",
            "ans": "실 텐데",
            "explain": "바쁘다 (+ kính ngữ 시) + -ㄹ 텐데 → 바쁘실 텐데 (hoặc 바쁠 텐데)."
          },
          {
            "q": "Suy đoán dựa trên dấu hiệu nhìn thấy: 식당 앞에 줄이 긴 걸 보니 맛집______ 모양이에요.",
            "ans": "인",
            "explain": "Danh từ 맛집 + 인 모양이에요 (có vẻ là quán ngon nổi tiếng)."
          }
        ]
      },
      {
        "id": "ko_t4_nuance_connectors",
        "tierId": "ko_t4",
        "title": "Liên Từ Sắc Thái & Đối Lập (-(으)ㄴ 덕분에, -는 바람에, -느라고, -는 반면에)",
        "tag": "Trọng tâm TOPIK 4",
        "formula": "-(으)ㄴ 덕분에 (kết quả tốt)  |  -는 바람에 (sự cố bất ngờ/xấu)  |  -느라고 (mải làm A nên lỡ B, cùng chủ ngữ)",
        "usageVi": "Nhóm cấu trúc phân loại điểm cao trong phần Ngữ pháp và Viết câu 51–52 của TOPIK II.",
        "examples": [
          {
            "target": "선배가 친절하게 도와준 덕분에 프로젝트가 잘 끝났어요.",
            "vi": "Nhờ tiền bối tận tình giúp đỡ nên dự án đã kết thúc tốt đẹp."
          },
          {
            "target": "갑자기 소나기가 내리는 바람에 옷이 다 젖었어요.",
            "vi": "Tại đột nhiên có cơn mưa rào đổ xuống nên quần áo bị ướt hết."
          }
        ],
        "mistakeVi": "Cấu trúc -느라고 đòi hỏi hai vế CÙNG CHỦ NGỮ, vế trước là hành động có chủ đích và vế sau luôn mang kết quả tiêu cực/bỏ lỡ (không dùng quá khứ trước -느라고).",
        "drills": [
          {
            "q": "Điền 덕분에 hoặc 바람에 (nhờ học đều đặn nên đỗ kỳ thi): 꾸준히 공부한 ______ 시험에 합격했어요.",
            "ans": "덕분에",
            "explain": "Kết quả tích cực đáng biết ơn (합격했어요) → dùng 덕분에."
          },
          {
            "q": "Điền đuôi chỉ vì mải ôn thi nên không nghe điện thoại: 시험 준비를 하______ 전화를 못 받았어요.",
            "ans": "느라고",
            "explain": "Cùng chủ ngữ + mải làm việc A nên không thể làm B → 하느라고."
          }
        ]
      },
      {
        "id": "ko_t4_chart_writing_53",
        "tierId": "ko_t4",
        "title": "Hệ Cấu Trúc Vàng Viết Báo Cáo Biểu Đồ Câu 53 TOPIK II (조사 결과 • 차지하다 • 증가하다)",
        "tag": "Viết Câu 53 TOPIK 4",
        "formula": "...에 대해 조사한 결과, ...로 나타났다 | N이/가 X%로 가장 높은 비율을 차지했다 | A에서 B로 급증하다 / 감소세를 보이다",
        "usageVi": "Nắm trọn bộ khung câu khách quan giúp viết bài phân tích số liệu 200–300 chữ (Câu 53 TOPIK II) đạt 28–30/30 điểm trong 15 phút.",
        "examples": [
          {
            "target": "온라인 학습 만족도에 대해 조사한 결과, 복습 기능이 가장 유용한 것으로 나타났다.",
            "vi": "Kết quả khảo sát về mức độ hài lòng học trực tuyến cho thấy tính năng ôn tập là hữu ích nhất."
          },
          {
            "target": "20대 응답자의 비율은 2022년 35%에서 2025년 58%로 큰 폭으로 증가하였다.",
            "vi": "Tỷ lệ người trả lời ở độ tuổi 20 đã tăng mạnh từ 35% năm 2022 lên 58% năm 2025."
          }
        ],
        "wrongExample": "매출액이 절반으로 감소한 것으로 나타났어요.",
        "rightExample": "매출액이 절반으로 감소한 것으로 나타났다.",
        "mistakeVi": "Trong bài viết Câu 53 tuyệt đối KHÔNG dùng đuôi hội thoại '-아요/-어요' hay đại từ cá nhân '저는 생각합니다' — bắt buộc dùng văn viết khách quan 해라체 (-다 / -ㄴ다)!",
        "drills": [
          {
            "q": "Động từ chuẩn chỉ việc 'chiếm tỷ lệ cao nhất': 1위를 ______ (차지하다 — chia quá khứ văn viết 해라체).",
            "ans": "차지했다",
            "explain": "차지하다 → 차지했다 / 차지하였다."
          },
          {
            "q": "Giới từ chỉ biên độ tăng 'từ 20% lên 45%': 20%______ 45%로 상승하였다.",
            "ans": "에서",
            "explain": "Từ mốc A lên mốc B trong số liệu dùng A에서 B(으)로."
          },
          {
            "q": "Đuôi kết câu khách quan nêu nguyên nhân dự báo trong biểu đồ: 이러한 변화는 기술 발전에 따른 것______ 보인다.",
            "ans": "으로",
            "explain": "N + 인 것으로 보인다 / 따른 것으로 분석된다 (được nhìn nhận là do...)."
          }
        ]
      },
      {
        "id": "ko_t4_contrast_degree",
        "tierId": "ko_t4",
        "title": "Liên Từ Đối Lập, Tỷ Lệ Thuận & Mục Đích (-는 반면에 • -(으)ㄹ수록 • -고자)",
        "tag": "Đọc hiểu TOPIK 4",
        "formula": "V-는 / Adj-(으)ㄴ 반면에 (ngược lại) | -(으)면 -(으)ㄹ수록 (càng... càng...) | V + -고자 / -기 위하여 (nhằm mục đích trang trọng)",
        "usageVi": "Xây dựng câu ghép cân xứng hai chiều trong đọc hiểu báo chí và mở bài nghị luận.",
        "examples": [
          {
            "target": "외국어는 매일 소리 내어 연습하면 연습할수록 자신감이 붙는다.",
            "vi": "Ngoại ngữ càng luyện đọc thành tiếng mỗi ngày thì càng có thêm sự tự tin."
          },
          {
            "target": "본 연구는 효율적인 어휘 암기 전략을 제시하고자 진행되었다.",
            "vi": "Nghiên cứu này được tiến hành nhằm đưa ra chiến lược ghi nhớ từ vựng hiệu quả."
          }
        ],
        "wrongExample": "도시 생활은 편리한 반면에에 물가가 높다.",
        "rightExample": "도시 생활은 편리한 반면에 물가가 높다.",
        "mistakeVi": "Dùng -고자 cho hai vế KHÁC CHỦ NGỮ hoặc đi kèm thì quá khứ -았/었- trước -고자 (SAI: '제시했고자' → ĐÚNG: gốc nguyên mẫu '제시하고자')!",
        "drills": [
          {
            "q": "Cấu trúc 'càng đọc càng thú vị' (읽다 → -(으)ㄹ수록): 이 책은 읽으면 ______ 깊은 의미가 느껴진다.",
            "ans": "읽을수록",
            "explain": "읽다 có Batchim + -을수록 → 읽을수록."
          },
          {
            "q": "Tính từ 작다 trước 반면에 (nhỏ nhưng ngược lại rất mạnh): 이 기기는 크기가 ______ 반면에 성능이 뛰어나다.",
            "ans": "작은",
            "explain": "Tính từ có Batchim 작다 dùng định ngữ -(으)ㄴ 반면에 → 작은 반면에."
          },
          {
            "q": "Liên từ mục đích trang trọng dùng trong thông báo/diễn văn (알리다 + -고자): 새로운 일정을 안내드리______ 연락드렸습니다.",
            "ans": "고자",
            "explain": "Gốc động từ + -고자 (nhằm mục đích thông báo...)."
          }
        ]
      },
      {
        "id": "ko_t4_quotation_shorthand",
        "tierId": "ko_t4",
        "title": "Dạng Rút Gọn Trích Dẫn Gián Tiếp & Nghe Nói Thực Tế (-대요 / -냬요 / -재요 / -래요 & -거든요)",
        "tag": "Khẩu ngữ TOPIK 4",
        "formula": "-다고 해요 → -대요 | -냐고 해요 → -냬요 | -자고 해요 → -재요 | -(으)라고 해요 → -(으)래요  |  -거든요 (giải thích lý do người nghe chưa biết)",
        "usageVi": "Bắt trọn tốc độ nói lướt tự nhiên của người Hàn trong đề Nghe TOPIK II và giao tiếp công sở.",
        "examples": [
          {
            "target": "팀장님께서 오늘 오후 회의가 내일로 연기됐대요.",
            "vi": "Trưởng nhóm báo là cuộc họp chiều nay đã được dời sang ngày mai rồi đấy."
          },
          {
            "target": "우산을 꼭 챙기세요. 저녁부터 비가 많이 온대요.",
            "vi": "Nhớ mang theo ô nhé. Nghe dự báo tối nay mưa to lắm đấy."
          }
        ],
        "wrongExample": "친구가 이 영화가 정말 재미있데요.",
        "rightExample": "친구가 이 영화가 정말 재미있대요.",
        "mistakeVi": "Nhầm -대요 (nghe nói rằng = -다고 해요) với -데요 (đuôi cảm thán/nêu bối cảnh -는데요) khi viết chính tả tiếng Hàn!",
        "drills": [
          {
            "q": "Rút gọn của '가자고 해요' (rủ cùng đi): 민수 씨가 주말에 같이 등산하______.",
            "ans": "재요",
            "explain": "-자고 해요 rút gọn thành -재요 → 등산하재요."
          },
          {
            "q": "Rút gọn của '조심하라고 해요' (dặn hãy cẩn thận): 의사 선생님이 당분간 무리하지 말______.",
            "ans": "래요",
            "explain": "-지 말라고 해요 rút gọn thành -지 말래요."
          },
          {
            "q": "Rút gọn của '언제 오냐고 해요' (hỏi khi nào đến): 어머니께서 언제 집에 오______.",
            "ans": "냬요",
            "explain": "-냐고 해요 rút gọn thành -냬요 → 오냬요."
          }
        ]
      },
      {
        "id": "ko_t5_honorifics",
        "tierId": "ko_t5",
        "title": "Hệ Thống Kính Ngữ Công Sở Toàn Diện (주체 • 객체 • 상대 높임법)",
        "tag": "Kính ngữ TOPIK 5",
        "formula": "Chủ thể: -(으)시-, 계시다, 잡수시다, 말씀하시다  |  Khách thể (khiêm nhường): 드리다, 뵙다, 여쭙다, 모시다",
        "usageVi": "Bắt buộc khi giao tiếp và viết email trong doanh nghiệp Hàn Quốc: tôn kính hành động của cấp trên/khách hàng và hạ khiêm nhường hành động của bản thân hướng tới bề trên.",
        "examples": [
          {
            "target": "부장님, 궁금한 점이 있어서 한 가지 여쭈어보려고 합니다.",
            "vi": "Thưa Trưởng phòng, vì có điểm thắc mắc nên em xin phép được hỏi một điều ạ."
          },
          {
            "target": "보내 주신 기획안을 잘 검토해 보시고 말씀해 주시기 바랍니다.",
            "vi": "Mong anh/chị xem xét kỹ bản kế hoạch đã gửi và cho biết ý kiến ạ."
          }
        ],
        "mistakeVi": "Không dùng -(으)시- cho đồ vật trong văn giao tiếp chuẩn (tránh lỗi 사물 존대 kiểu \"커피가 나오셨습니다\" → chuẩn là \"주문하신 커피 나왔습니다\").",
        "drills": [
          {
            "q": "Dạng khiêm nhường của 묻다 (hỏi bề trên): 선생님께 질문을 ______.",
            "ans": "여쭈었어요",
            "explain": "Khi hỏi người bề trên dùng 여쭙다 (bất quy tắc ㅂ → 여쭈었어요 / 여쭤봤어요)."
          },
          {
            "q": "Tiểu từ chủ ngữ kính ngữ thay cho 이/가 sau 직함/어르신: 사장님______ 회의실에 계십니다.",
            "ans": "께서",
            "explain": "Tiểu từ chủ ngữ kính ngữ của 이/가 là 께서."
          }
        ]
      },
      {
        "id": "ko_t5_essay_writing",
        "tierId": "ko_t5",
        "title": "Cấu Trúc Văn Viết Nghị Luận TOPIK 53–54 (-ㄴ/는다, -(으)ㅁ으로써, -기 마련이다)",
        "tag": "Nghị luận Câu 54",
        "formula": "Đuôi văn viết trung lập: V-ㄴ/는다, A-다, N-(이)다  |  Phương tiện: V-(으)ㅁ으로써  |  Quy luật tất yếu: V-기 마련이다",
        "usageVi": "Trong bài viết nghị luận TOPIK câu 53 và 54, toàn bộ bài BẮT BUỘC thống nhất ở văn phong văn viết thể 해라체 (-ㄴ/는다), tuyệt đối không pha lẫn -아/어요 hay -ㅂ/습니다.",
        "examples": [
          {
            "target": "투명한 소통 문화를 정착시킴으로써 조직의 신뢰도를 높일 수 있다.",
            "vi": "Thông qua việc thiết lập văn hóa giao tiếp minh bạch, có thể nâng cao độ tin cậy của tổ chức."
          },
          {
            "target": "새로운 환경에 적응하려면 누구나 처음에는 어려움을 겪기 마련이다.",
            "vi": "Để thích nghi với môi trường mới, bất kỳ ai ban đầu cũng tất yếu trải qua khó khăn."
          }
        ],
        "mistakeVi": "Tính từ ở văn viết hiện tại giữ nguyên dạng gốc -다 (중요하다, 필요하다), KHÔNG thêm -는다 (SAI: \"중요한다\", \"필요한다\")!",
        "drills": [
          {
            "q": "Chia tính từ 필요하다 sang đuôi văn viết câu 54: 적극적인 대책이 ______.",
            "ans": "필요하다",
            "explain": "Tính từ ở thể văn viết hiện tại giữ nguyên -다 → 필요하다."
          },
          {
            "q": "Chia động từ 증가하다 sang đuôi văn viết hiện tại: 이용자 수가 해마다 ______.",
            "ans": "증가한다",
            "explain": "Động từ không có Batchim gắn -ㄴ다 → 증가한다."
          }
        ]
      },
      {
        "id": "ko_t5_hypothetical_concession",
        "tierId": "ko_t5",
        "title": "Giả Định Trái Thực Tế & Quyết Tâm Cao Cấp (-(으)ㄹ지언정 • -(으)ㄹ망정 • -았/었더라면)",
        "tag": "Văn viết TOPIK 5",
        "formula": "V/Adj + -(으)ㄹ지언정 / -(으)ㄹ망정 (thà... chứ quyết không...)  |  -았/었더라면 ... -(으)ㄹ 텐데 / -았/었을 것이다 (giá như đã...)",
        "usageVi": "Tạo chiều sâu lập luận đanh thép trong bài viết 700 chữ Câu 54 và bài đọc xã luận báo chí.",
        "examples": [
          {
            "target": "속도가 조금 느릴지언정 기초 원리를 정확하게 이해하는 것이 중요하다.",
            "vi": "Dẫu tốc độ có chậm hơn đôi chút thì việc hiểu chính xác nguyên lý nền tảng vẫn là điều quan trọng."
          },
          {
            "target": "사전에 충분히 소통했더라면 이러한 오해는 생기지 않았을 것이다.",
            "vi": "Giá như trao đổi đầy đủ từ trước thì sự hiểu lầm như thế này đã không nảy sinh."
          }
        ],
        "wrongExample": "일찍 출발했더라면 기차를 놓치지 않았다.",
        "rightExample": "일찍 출발했더라면 기차를 놓치지 않았을 것이다.",
        "mistakeVi": "Quên chia quá khứ giả định '-(으)ㄹ 것이다 / -았/었을 것이다' ở vế kết quả khi vế đầu dùng '-았/었더라면'!",
        "drills": [
          {
            "q": "Điền đuôi nhượng bộ quyết tâm ('dẫu có vất vả đi nữa chứ không bỏ cuộc' — 힘들다): 과정이 힘______ 결코 포기하지 않겠다.",
            "ans": "들지언정",
            "explain": "힘들다 có Batchim ㄹ → 힘들지언정."
          },
          {
            "q": "Hoàn thành vế kết quả giả định quá khứ: 조금만 더 신중했더라면 실수를 줄일 수 ______ 것이다.",
            "ans": "있었을",
            "explain": "Giả định trái quá khứ: -았/었더라면 ... -았/었을 것이다 → 있었을 것이다."
          },
          {
            "q": "Cấu trúc 'không những không A mà trái lại còn B' (-기는커녕): 칭찬을 받______ 오히려 주의를 들었다.",
            "ans": "기는커녕",
            "explain": "V + -기는커녕 (đừng nói tới chuyện được khen, trái lại còn...)."
          }
        ]
      },
      {
        "id": "ko_t5_inevitability_emphasis",
        "tierId": "ko_t5",
        "title": "Khẳng Định Tất Yếu & Giới Hạn Duy Nhất (-기 마련이다 • -는 법이다 • -(으)ㄹ 수밖에 없다)",
        "tag": "Lập luận TOPIK 5",
        "formula": "V + -기 마련이다 / -는 법이다 (quy luật tất yếu vốn dĩ...)  |  V/Adj + -(으)ㄹ 수밖에 없다 (không còn cách nào khác ngoài việc / đành phải...)",
        "usageVi": "Khẳng định quy luật khách quan thuyết phục khi mở đầu hoặc chốt luận điểm trong bài nghị luận xã hội.",
        "examples": [
          {
            "target": "꾸준히 노력하는 사람은 언젠가 좋은 결실을 맺기 마련이다.",
            "vi": "Người nỗ lực bền bỉ thì sớm muộn gì tất yếu cũng gặt hái thành quả tốt đẹp."
          },
          {
            "target": "근거가 명확하므로 그 제안을 받아들일 수밖에 없었다.",
            "vi": "Vì căn cứ quá rõ ràng nên không thể không chấp nhận đề xuất đó."
          }
        ],
        "wrongExample": "진실은 언젠가 밝혀지기 마련이었다 (khi nêu chân lý chung mọi thời đại).",
        "rightExample": "진실은 언젠가 밝혀지기 마련이다.",
        "mistakeVi": "Hiểu nhầm '-(으)ㄹ 수밖에 없다' là phủ định 'không thể làm' — thực tế đây là phủ định kép mang nghĩa KHẲNG ĐỊNH MẠNH ('chắc chắn phải / không thể không làm')!",
        "drills": [
          {
            "q": "Nêu quy luật tự nhiên ('có hợp ắt có tan / đầu tư thời gian ắt sẽ tiến bộ'): 시간을 투자하면 실력이 늘______ 마련이다.",
            "ans": "기",
            "explain": "Gốc động từ + -기 마련이다."
          },
          {
            "q": "Cấu trúc 'không thể không đồng ý' (동의하다): 타당한 의견이라 동의______ 수밖에 없다.",
            "ans": "할",
            "explain": "동의하다 → 동의할 수밖에 없다."
          },
          {
            "q": "Tương đương với -기 마련이다 dùng định ngữ hiện tại: 노력한 만큼 결과를 얻______ 법이다.",
            "ans": "는",
            "explain": "Động từ + -는 법이다 (quy luật vốn dĩ là vậy)."
          }
        ]
      },
      {
        "id": "ko_t6_academic_concession",
        "tierId": "ko_t6",
        "title": "Biểu Đạt Nhượng Bộ & Khẳng Định Học Thuật Cấp 6 (-(으)ㄹ지언정, -는 바이다, -(으)ㄹ 따름이다)",
        "tag": "Học thuật TOPIK 6",
        "formula": "V-(으)ㄹ지언정 (thà... chứ quyết không)  |  V-(으)ㄹ 따름이다 (chỉ đơn thuần là...)  |  V-는 바이다 (khẳng định trang trọng)",
        "usageVi": "Xuất hiện trong xã luận báo chí, diễn văn chính thức và các câu đọc hiểu cuối đề (câu 42–50) phân định Cấp 6 TOPIK II.",
        "examples": [
          {
            "target": "속도가 조금 느릴지언정 기본 원칙을 결코 포기해서는 안 된다.",
            "vi": "Dẫu tốc độ có chậm hơn đôi chút cũng tuyệt đối không được từ bỏ nguyên tắc cơ bản."
          },
          {
            "target": "그동안 아낌없이 지원해 주신 모든 분께 깊이 감사드릴 따름입니다.",
            "vi": "Tôi chỉ biết bày tỏ lòng biết ơn sâu sắc tới tất cả những ai đã hỗ trợ hết lòng suốt thời gian qua."
          }
        ],
        "mistakeVi": "Vế sau của -(으)ㄹ지언정 luôn đi kèm phủ định mạnh hoặc quyết tâm đối lập để nhấn mạnh sự kiên định của người nói.",
        "drills": [
          {
            "q": "Điền từ tạo cấu trúc 'chỉ biết... mà thôi': 최선을 다해 결과를 기다릴 ______이다.",
            "ans": "따름",
            "explain": "-(으)ㄹ 따름이다 = -(으)ㄹ 뿐이다 (trang trọng hơn trong văn viết)."
          },
          {
            "q": "Điền danh từ phụ thuộc khẳng định lập trường trang trọng: 본 연구를 통해 다음과 같이 제안하는 ______이다.",
            "ans": "바",
            "explain": "-는 바이다 dùng để tuyên bố hoặc khẳng định quan điểm trang trọng."
          }
        ]
      },
      {
        "id": "ko_t6_literary_connectors",
        "tierId": "ko_t6",
        "title": "Cấu Trúc Văn Viết Hàn Lâm & Pháp Lý (-는바 • -(으)로 미루어 볼 때 • -(으)ㅁ으로써)",
        "tag": "Hàn lâm TOPIK 6",
        "formula": "V + -(으)ㅁ으로써 (thông qua phương tiện/hành động...) | N + -(으)로 미루어 볼 때 (suy xét từ...) | -(으)ㄴ/는바 (vì lẽ... / điều mà...)",
        "usageVi": "Đọc thông suốt văn bản chính sách, hiến pháp, bài diễn văn tổng thống và các câu đọc hiểu cuối cùng (Câu 42–50) của TOPIK II.",
        "examples": [
          {
            "target": "투명한 정보를 공개함으로써 시민들의 신뢰를 회복할 수 있었다.",
            "vi": "Thông qua việc công khai thông tin minh bạch, niềm tin của người dân đã được khôi phục."
          },
          {
            "target": "최근 발표된 지표를 미루어 볼 때 하반기 경기는 점차 회복될 전망이다.",
            "vi": "Suy xét từ các chỉ số vừa công bố gần đây, triển vọng kinh tế nửa cuối năm sẽ dần phục hồi."
          }
        ],
        "wrongExample": "대화를 나누으로서 갈등을 해결했다.",
        "rightExample": "대화를 나눔으로써 갈등을 해결했다.",
        "mistakeVi": "Viết sai danh từ hóa trước -(으)로써: phải biến động từ thành danh từ bằng -(으)ㅁ (공개함 + 으로써 = 공개함으로써) và dùng 로써 (công cụ), KHÔNG dùng 로서 (tư cách)!",
        "drills": [
          {
            "q": "Danh từ hóa động từ 실천하다 + -(으)로써 ('thông qua việc thực hành'): 작은 규칙을 실천______ 큰 변화를 만든다.",
            "ans": "함으로써",
            "explain": "실천하다 → 실천함 + 으로써 = 실천함으로써."
          },
          {
            "q": "Phân biệt 로서 (tư cách/vai trò) và 로써 (phương tiện): 교사______ 학생들에게 모범을 보여야 한다.",
            "ans": "로서",
            "explain": "Chỉ tư cách/vị trí 'với tư cách là giáo viên' → 교사로서."
          },
          {
            "q": "Kết câu triển vọng báo chí chuẩn TOPIK 6: 향후 수요가 지속적으로 늘어날 ______ (전망이다 / 모양새였다).",
            "ans": "전망이다",
            "explain": "-(으)ㄹ 전망이다 = dự báo/triển vọng sẽ..."
          }
        ]
      },
      {
        "id": "ko_t6_idioms_proverbs_syntax",
        "tierId": "ko_t6",
        "title": "Quán Dụng Ngữ Cơ Thể & Tục Ngữ Trọng Tâm Đề Đọc – Nghe TOPIK 5–6 (관용어 & 속담)",
        "tag": "Tinh hoa TOPIK 6",
        "formula": "발이 넓다 (quen biết rộng) | 손을 잡다 (hợp tác) | 눈에 띄다 (nổi bật) | 티끌 모아 태산 (góp gió thành bão) | 금상첨화 (thêm hoa trên gấm)",
        "usageVi": "Giải quyết gọn các câu hỏi ẩn dụ, tiêu đề báo chí và thái độ nhân vật ở ngưỡng điểm Cấp 6 (230+ điểm).",
        "examples": [
          {
            "target": "두 기업이 손을 잡고 친환경 배터리 기술을 공동 개발하기로 했다.",
            "vi": "Hai doanh nghiệp đã bắt tay hợp tác cùng phát triển công nghệ pin thân thiện môi trường."
          },
          {
            "target": "매일 스물다섯 단어씩 외우는 것이 작아 보여도 티끌 모아 태산이다.",
            "vi": "Mỗi ngày học 25 từ tuy nhìn có vẻ nhỏ nhưng đúng là tích tiểu thành đại."
          }
        ],
        "wrongExample": "그 작가는 신작 발표 후 사람들의 눈을 크게 만들었다.",
        "rightExample": "그 작가는 신작 발표 후 단숨에 사람들의 눈에 띄었다.",
        "mistakeVi": "Dịch nghĩa đen từng chữ ('chân rộng', 'mắt đập vào') khiến hiểu sai hoàn toàn tiêu đề bản tin kinh tế – xã hội Hàn Quốc!",
        "drills": [
          {
            "q": "Quán dụng ngữ chỉ 'quen biết giao thiệp rộng': 그분은 업계에서 ______ 넓기로 유명하다.",
            "ans": "발이",
            "explain": "발이 넓다 = quen biết rộng rãi nhiều mối quan hệ."
          },
          {
            "q": "Quán dụng ngữ 'bắt tay hợp tác': 양국이 경제 협력을 위해 ______ 잡았다.",
            "ans": "손을",
            "explain": "손을 잡다 = hợp tác cùng nhau."
          },
          {
            "q": "Thành ngữ Hán Hàn 4 chữ 'đã tốt lại càng thêm tuyệt vời' (錦上添花): 디자인도 예쁜데 가격까지 저렴하니 정말 ______이다.",
            "ans": "금상첨화",
            "explain": "금상첨화 (錦上添花 — thêu hoa trên gấm)."
          }
        ]
      },
      {
        "id": "ko_t6_editorial_nuance_endings",
        "tierId": "ko_t6",
        "title": "Đuôi Kết Luận Xã Luận & Bình Phẩm Sắc Sảo (-(으)ㄹ 따름이다 • -기 그지없다 • -는 데서 비롯되다)",
        "tag": "Đỉnh cao TOPIK 6",
        "formula": "V/Adj + -(으)ㄹ 따름이다 (chỉ biết/chỉ là... mà thôi) | Adj + -기 그지없다 (vô cùng/khôn xiết) | V-는 데서 비롯되다 (bắt nguồn từ việc...)",
        "usageVi": "Nâng tầm câu kết bài luận và bình luận văn học – xã hội lên đúng phong cách học giả bản xứ Hàn Quốc.",
        "examples": [
          {
            "target": "오랜 연구 끝에 얻은 성과이기에 보람차기 그지없다.",
            "vi": "Vì là thành quả đạt được sau thời gian dài nghiên cứu nên cảm thấy tự hào và ý nghĩa khôn xiết."
          },
          {
            "target": "대부분의 의사소통 문제는 상대방의 입장을 경청하지 않는 데서 비롯된다.",
            "vi": "Phần lớn vấn đề giao tiếp đều bắt nguồn từ việc không lắng nghe góc nhìn của đối phương."
          }
        ],
        "wrongExample": "그 소식을 듣고 안타깝기 그지없었다요.",
        "rightExample": "그 소식을 듣고 안타깝기 그지없었다.",
        "mistakeVi": "Dùng '-기 그지없다' với động từ hành động thông thường (SAI! Cấu trúc này chủ yếu kết hợp với TÍNH TỪ chỉ cảm xúc/tính chất như 안타깝기 그지없다, 다행스럽기 그지없다).",
        "drills": [
          {
            "q": "Chỉ nguồn gốc sâu xa của vấn đề ('bắt nguồn từ...'): 혁신은 작은 호기심에서 ______ (비롯되다 — chia hiện tại văn viết).",
            "ans": "비롯된다",
            "explain": "N에서 / V-는 데서 비롯되다 → 현재 해라체: 비롯된다."
          },
          {
            "q": "Cảm thán mức độ tột cùng văn viết ('đáng tiếc khôn xiết' — 유감스럽다): 이번 사고는 유감스럽______ 그지없다.",
            "ans": "기",
            "explain": "Tính từ gốc + -기 그지없다."
          },
          {
            "q": "Khiêm tốn nhấn mạnh mục đích duy nhất ('chỉ mong giúp ích phần nào mà thôi'): 작은 도움이 되기를 바랄 ______.",
            "ans": "따름이다",
            "explain": "-(으)ㄹ 따름이다 = chỉ... mà thôi (trang trọng hơn -(으)ㄹ 뿐이다)."
          }
        ]
      }
    ]
  },
  "de": {
    "tiers": [
      {
        "id": "de_a1",
        "badge": "Bậc 1 · Goethe A1",
        "title": "Nhập Môn & Quy Tắc Vàng V2 (Goethe A1)",
        "summary": "Giống danh từ der/die/das, trật tự động từ V2, cách Akkusativ, phủ định nicht/kein, Modalverben, động từ tách & câu mệnh lệnh"
      },
      {
        "id": "de_a2",
        "badge": "Bậc 2 · Goethe A2",
        "title": "Sơ Cấp Vững Chắc (Goethe A2)",
        "summary": "Thì quá khứ Perfekt (haben/sein), cách Dativ & 9 giới từ hai chiều, mệnh đề phụ weil/dass/wenn & So sánh tính từ"
      },
      {
        "id": "de_b1",
        "badge": "Bậc 3 · Goethe B1",
        "title": "Trung Cấp Thực Chiến (Goethe B1)",
        "summary": "Mệnh đề quan hệ & Chia đuôi tính từ, Động từ phản thân & Infinitiv mit zu, Câu bị động Passiv & Quá khứ kể chuyện Präteritum"
      },
      {
        "id": "de_b2",
        "badge": "Bậc 4 · Goethe B2",
        "title": "Trung Cao Cấp & Công Sở (Goethe B2)",
        "summary": "Giả định thức Konjunktiv II, Giới từ cách Genitiv (trotz/während/wegen), Liên từ đôi (je...desto) & Cụm Nomen-Verb, Động từ + Giới từ cố định"
      },
      {
        "id": "de_c1",
        "badge": "Bậc 5 · Goethe C1",
        "title": "Học Thuật & Báo Chí Đức (Goethe C1)",
        "summary": "Định ngữ phân từ mở rộng & Danh từ hóa (Nominalstil), Tường thuật gián tiếp Konjunktiv I, Modalverben suy đoán chủ quan & Từ nối diễn ngôn C1"
      },
      {
        "id": "de_c2",
        "badge": "Bậc 6 · Goethe C2",
        "title": "Tinh Thông Ngôn Ngữ Học Thuật (Goethe C2)",
        "summary": "Cấu trúc thay thế Bị động (sein...zu / -bar / sich lassen), Phân từ đồng vị & Mệnh đề nhượng bộ văn viết, Phong cách luận văn Đại học Đức C2"
      }
    ],
    "topics": [
      {
        "id": "de_a1_gender_v2",
        "tierId": "de_a1",
        "title": "Giống Danh Từ (der / die / das), Chia Präsens & Quy Tắc Động Từ Vị Trí Số 2 (V2)",
        "tag": "Cốt lõi A1",
        "formula": "[Thành phần 1] + Động từ chia (Vị trí 2) + [Chủ ngữ nếu đảo] + Các thành phần khác",
        "usageVi": "Mọi danh từ tiếng Đức đều viết hoa chữ cái đầu và mang 1 trong 3 giống (der: đực, die: cái, das: trung). Trong câu trần thuật chính, động từ đã chia LUÔN đứng ở vị trí số 2.",
        "examples": [
          {
            "target": "Jeden Morgen trinke ich eine Tasse Kaffee zu Hause.",
            "vi": "Mỗi buổi sáng tôi uống một tách cà phê ở nhà. (Jeden Morgen đứng vị trí 1 → trinke ở vị trí 2 → chủ ngữ ich đứng sau động từ!)"
          },
          {
            "target": "Die Wohnung liegt im Zentrum und das Zimmer ist sehr hell.",
            "vi": "Căn hộ nằm ở trung tâm và căn phòng rất sáng sủa."
          }
        ],
        "mistakeVi": "Lỗi phổ biến nhất của người học Việt: viết \"Heute ich lerne Deutsch\" (SAI vì động từ bị đẩy sang vị trí số 3) — bắt buộc đảo thành \"Heute lerne ich Deutsch\"!",
        "drills": [
          {
            "q": "Điền dạng đúng của động từ sprechen với ngôi er/sie: Sie ______ fließend Deutsch und Englisch.",
            "ans": "spricht",
            "explain": "sprechen là động từ mạnh đổi nguyên âm e → i ở ngôi du (sprichst) và er/sie/es (spricht)."
          },
          {
            "q": "Hoàn thành đảo ngữ V2: Am Wochenende ______ wir unsere Großeltern. (besuchen)",
            "ans": "besuchen",
            "explain": "Am Wochenende chiếm vị trí 1 → động từ besuchen đứng ngay vị trí 2 trước wir."
          }
        ]
      },
      {
        "id": "de_a1_akkusativ_negation",
        "tierId": "de_a1",
        "title": "Biến Cách Nominativ vs Akkusativ & Phủ Định nicht vs kein",
        "tag": "Cốt lõi A1",
        "formula": "Akkusativ chỉ đổi giống Đực: der → den, ein → einen, kein → keinen  |  die / das giữ nguyên!",
        "usageVi": "Tân ngữ trực tiếp chịu tác động của động từ (haben, kaufen, suchen, brauchen, sehen) chuyển sang cách Akkusativ. Dùng kein để phủ định danh từ không xác định; dùng nicht cho động từ, tính từ và danh từ xác định.",
        "examples": [
          {
            "target": "Ich suche einen ruhigen Platz in der Bibliothek.",
            "vi": "Tôi đang tìm một chỗ ngồi yên tĩnh trong thư viện. (der Platz → einen Platz)"
          },
          {
            "target": "Er hat heute leider keine Zeit, aber morgen kommt er bestimmt.",
            "vi": "Tiếc là hôm nay anh ấy không có thời gian, nhưng ngày mai chắc chắn anh ấy sẽ đến."
          }
        ],
        "mistakeVi": "Không dùng \"nicht ein...\" để nói \"không có một...\" — trong tiếng Đức bắt buộc gộp thành kein/keine/keinen (ĐÚNG: \"Ich habe keinen Schlüssel\", SAI: \"Ich habe nicht einen Schlüssel\").",
        "drills": [
          {
            "q": "Điền mạo từ không xác định ở Akkusativ cho der Laptop: Ich brauche ______ neuen Laptop für die Arbeit.",
            "ans": "einen",
            "explain": "der Laptop (giống đực) làm tân ngữ trực tiếp của brauchen → đổi ein thành einen."
          },
          {
            "q": "Chọn kein/keine hoặc nicht: Wir arbeiten am Sonntag ______.",
            "ans": "nicht",
            "explain": "Phủ định toàn bộ động từ arbeiten → đặt nicht ở cuối câu."
          }
        ]
      },
      {
        "id": "de_a1_modals_separable",
        "tierId": "de_a1",
        "title": "Động Từ Khuyết Thiếu (können, müssen, möchten) & Động Từ Tách (Trennbare Verben)",
        "tag": "Khung câu Klammer A1",
        "formula": "S + Modalverb (V2) + … + V nguyên mẫu (Cuối câu)  |  S + Gốc động từ (V2) + … + Tiền tố tách (Cuối câu)",
        "usageVi": "Tạo nên cấu trúc 'khung câu tiếng Đức' (Satzklammer): phần chia đứng ở vị trí 2, còn động từ nguyên mẫu hoặc tiền tố tách (auf-, an-, ein-, mit-, vor-, zu-) bay xuống cuối câu!",
        "examples": [
          {
            "target": "Ich stehe unter der Woche immer um sechs Uhr auf.",
            "vi": "Trong tuần tôi luôn thức dậy lúc 6 giờ. (aufstehen → stehe ... auf)"
          },
          {
            "target": "Wir müssen vor der Reise noch die Fahrkarten buchen.",
            "vi": "Chúng tôi phải đặt vé tàu trước chuyến đi."
          }
        ],
        "mistakeVi": "Các tiền tố be-, ge-, er-, ver-, zer-, ent-, emp-, miss- là tiền tố KHÔNG TÁCH (VD: verstehen → Ich verstehe dich, tuyệt đối không tách thành stehe...ver!).",
        "drills": [
          {
            "q": "Đặt tiền tố tách của einkaufen xuống cuối câu: Am Samstag kauft meine Mutter auf dem Markt ______.",
            "ans": "ein",
            "explain": "einkaufen là động từ tách: kauft ở V2 và tiền tố ein đứng cuối câu."
          },
          {
            "q": "Chia động từ khuyết thiếu können với ngôi ich: Ich ______ dich morgen vom Bahnhof abholen.",
            "ans": "kann",
            "explain": "Ngôi ich và er/sie/es của können chia giống nhau là kann (không có đuôi -e/-t)."
          }
        ]
      },
      {
        "id": "de_a1_imperativ_zeit",
        "tierId": "de_a1",
        "title": "Câu Mệnh Lệnh (Imperativ: Sie / ihr / du) & Giới Từ Thời Gian am / um / im",
        "tag": "Giao tiếp A1",
        "formula": "Sie: Kommen Sie bitte!  |  ihr: Kommt!  |  du: Komm! / Lies! (bỏ -st)  |  um + giờ | am + thứ/buổi | im + tháng/mùa",
        "usageVi": "Đưa ra lời hướng dẫn, chỉ đường lịch sự và hẹn giờ giấc chính xác trong đời sống hàng ngày tại Đức.",
        "examples": [
          {
            "target": "Lesen Sie bitte den Dialog laut vor und wiederholen Sie jeden Satz!",
            "vi": "Xin Ngài vui lòng đọc to đoạn hội thoại và lặp lại từng câu!"
          },
          {
            "target": "Der Deutschkurs beginnt am Montag um neunzehn Uhr im Herbst.",
            "vi": "Khóa học tiếng Đức bắt đầu vào thứ Hai lúc 19 giờ trong mùa thu."
          }
        ],
        "wrongExample": "Nimmst bitte Platz am Fenster!",
        "rightExample": "Nimm bitte Platz am Fenster!",
        "mistakeVi": "Ở ngôi 'du' của câu mệnh lệnh tuyệt đối KHÔNG giữ đuôi '-st' và không kèm đại từ 'du' (SAI: 'Sprichst du langsam!' → ĐÚNG: 'Sprich langsam!').",
        "drills": [
          {
            "q": "______ (sprechen - ngôi du) bitte etwas langsamer!",
            "ans": "Sprich",
            "explain": "Động từ mạnh e→i ở Imperativ ngôi du bỏ -st: du sprichst → Sprich!"
          },
          {
            "q": "Unser Zug fährt ______ 7:45 Uhr ab.",
            "ans": "um",
            "explain": "Trước giờ đồng hồ tiếng Đức bắt buộc dùng giới từ 'um'."
          },
          {
            "q": "______ Montagmorgen trinke ich gern schwarzen Kaffee.",
            "ans": "Am",
            "explain": "Trước các thứ và buổi trong ngày dùng 'am' (= an dem)."
          }
        ]
      },
      {
        "id": "de_a2_perfekt",
        "tierId": "de_a2",
        "title": "Thì Quá Khứ Hội Thoại Perfekt (haben vs sein + Partizip II)",
        "tag": "Trọng tâm A2",
        "formula": "S + haben / sein (V2) + … + Partizip II (ge-...-t / ge-...-en ở cuối câu)",
        "usageVi": "Trong giao tiếp hàng ngày và viết email thân mật, người Đức dùng Perfekt cho hầu hết sự việc quá khứ (riêng sein, haben và Modalverben thường dùng Präteritum: war, hatte, konnte).",
        "examples": [
          {
            "target": "Gestern bin ich früh nach München gefahren und habe Freunde getroffen.",
            "vi": "Hôm qua tôi đã đi München sớm và gặp gỡ bạn bè. (fahren di chuyển → bin gefahren; treffen → habe getroffen)"
          },
          {
            "target": "Hast du den neuen Artikel über künstliche Intelligenz schon gelesen?",
            "vi": "Bạn đã đọc bài báo mới về trí tuệ nhân tạo chưa?"
          }
        ],
        "mistakeVi": "Dùng trợ động từ sein (thay vì haben) khi động từ chỉ sự di chuyển đổi vị trí (gehen, fahren, fliegen, kommen), đổi trạng thái (aufwachen, einschlafen, wachsen) hoặc các động từ sein / bleiben / passieren.",
        "drills": [
          {
            "q": "Chọn bin hoặc habe cho động từ fliegen (bay tới Berlin): Letzte Woche ______ ich nach Berlin geflogen.",
            "ans": "bin",
            "explain": "fliegen chỉ sự di chuyển từ nơi này sang nơi khác → đi với trợ động từ sein (ich bin geflogen)."
          },
          {
            "q": "Viết Partizip II của động từ tách aufräumen: Ich habe mein Zimmer schon ______.",
            "ans": "aufgeräumt",
            "explain": "Với động từ tách, ge- chèn vào giữa tiền tố tách và gốc động từ: auf + ge + räumt."
          }
        ]
      },
      {
        "id": "de_a2_dativ_wechsel",
        "tierId": "de_a2",
        "title": "Cách Dativ & 9 Giới Từ Hai Chiều Wechselpräpositionen (Wo? vs Wohin?)",
        "tag": "Cốt lõi A2",
        "formula": "Dativ: der/das → dem, die → der, Plural → den (+ -n)  |  in, an, auf, neben, hinter, über, unter, vor, zwischen: Wo? (+ Dat) / Wohin? (+ Akk)",
        "usageVi": "Các giới từ cố định mit, nach, bei, seit, von, zu, aus, gegenüber LUÔN đi với Dativ. Riêng 9 giới từ chỉ vị trí dùng Dativ khi trả lời Wo? (ở đâu - tĩnh) và dùng Akkusativ khi trả lời Wohin? (đi đâu - chuyển động hướng đích).",
        "examples": [
          {
            "target": "Das Buch liegt schon auf dem Tisch, aber ich lege das Heft neben das Buch.",
            "vi": "Cuốn sách đang nằm trên bàn (Wo? → dem Tisch), nhưng tôi đặt quyển vở cạnh cuốn sách (Wohin? → das Buch)."
          },
          {
            "target": "Ich fahre jeden Tag mit der U-Bahn zur Arbeit.",
            "vi": "Tôi đi làm mỗi ngày bằng tàu điện ngầm. (mit + der U-Bahn, zu + der = zur)"
          }
        ],
        "mistakeVi": "Ở Dativ số nhiều, ngoài việc đổi mạo từ die → den, bản thân danh từ số nhiều cũng phải cộng thêm -n ở cuối (trừ danh từ số nhiều vốn đã tận cùng bằng -n hoặc -s): \"mit den Kindern\".",
        "drills": [
          {
            "q": "Wo oder Wohin? Điền mạo từ đúng cho die Bibliothek: Heute lerne ich drei Stunden in ______ Bibliothek.",
            "ans": "der",
            "explain": "Học ở đâu (Wo? - trạng thái tĩnh tại chỗ) → Dativ của die Bibliothek là in der Bibliothek."
          },
          {
            "q": "Điền mạo từ sau giới từ mit (der Zug): Wir reisen lieber mit ______ Zug.",
            "ans": "dem",
            "explain": "Giới từ mit luôn đòi hỏi Dativ → der Zug đổi thành dem Zug."
          }
        ]
      },
      {
        "id": "de_a2_nebensatz_basics",
        "tierId": "de_a2",
        "title": "So Sánh (Komparativ / Superlativ) & Mệnh Đề Phụ Cơ Bản (weil, dass, wenn)",
        "tag": "Nền tảng B1",
        "formula": "Adj-er + als (hơn)  |  so + Adj + wie (bằng)  |  …, weil / dass / wenn + S + … + Động từ chia (CUỐI CÂU)",
        "usageVi": "Khi nối câu bằng liên từ phụ thuộc (Subjunktion: weil, dass, wenn, obwohl, als, ob), động từ đã chia bị đẩy xuống vị trí CUỐI CÙNG của mệnh đề phụ (và tách bởi dấu phẩy).",
        "examples": [
          {
            "target": "Ich lerne Deutsch, weil ich nächstes Jahr in München studieren möchte.",
            "vi": "Tôi học tiếng Đức vì năm sau tôi muốn du học tại München."
          },
          {
            "target": "Wenn die Nebensatz-Regel am Anfang steht, beginnt der Hauptsatz direkt mit dem Verb.",
            "vi": "Khi mệnh đề phụ đứng đầu câu, mệnh đề chính bắt đầu ngay bằng động từ (Verb-Verb cạnh dấu phẩy!)."
          }
        ],
        "mistakeVi": "Nếu mệnh đề phụ có động từ tách (VD: aufstehen), khi bị đẩy xuống cuối mệnh đề phụ chúng NHẬP LẠI làm một từ duy nhất: \"..., weil ich früh aufstehe.\"",
        "drills": [
          {
            "q": "Chọn als hoặc wie trong câu so sánh hơn: Der ICE fährt viel schneller ______ der Regionalzug.",
            "ans": "als",
            "explain": "So sánh hơn (Komparativ: schneller) luôn đi với als; so sánh bằng mới dùng so ... wie."
          },
          {
            "q": "Viết dạng động từ tách anrufen ở cuối câu phụ: Es freut mich, dass du mich heute ______ (ngôi du).",
            "ans": "anrufst",
            "explain": "Trong câu phụ với dass, tiền tố tách an- ghép liền lại với động từ chia: du anrufst."
          }
        ]
      },
      {
        "id": "de_a2_komparativ_superlativ",
        "tierId": "de_a2",
        "title": "So Sánh Hơn, So Sánh Nhất & So Sánh Bằng (so ... wie / Komparativ + als / am -sten)",
        "tag": "Trọng tâm A2",
        "formula": "Bằng: genauso + Adj + wie  |  Hơn: Adj-er (+ Umlaut) + als  |  Nhất: am + Adj-(e)sten  (gut → besser → am besten)",
        "usageVi": "Đối chiếu chất lượng, giá cả, tốc độ và sự tiến bộ trong học tập cũng như sinh hoạt.",
        "examples": [
          {
            "target": "Mit Karteikarten lerne ich viel schneller als früher, und Aussprache gefällt mir am besten.",
            "vi": "Nhờ thẻ từ tôi học nhanh hơn trước nhiều, và phần phát âm làm tôi thích nhất."
          },
          {
            "target": "Heute ist das Wetter genauso warm wie gestern.",
            "vi": "Thời tiết hôm nay ấm áp y như hôm qua."
          }
        ],
        "wrongExample": "Berlin ist größer wie München.",
        "rightExample": "Berlin ist größer als München.",
        "mistakeVi": "Dùng nhầm 'wie' cho so sánh hơn hoặc 'als' cho so sánh bằng: nhớ 'Bằng đi với WIE, Hơn đi với ALS'!",
        "drills": [
          {
            "q": "Dieser Laptop ist viel ______ (gut) als mein altes Modell.",
            "ans": "besser",
            "explain": "So sánh hơn bất quy tắc của 'gut' là 'besser'."
          },
          {
            "q": "Mein Bruder läuft genauso schnell ______ ich.",
            "ans": "wie",
            "explain": "So sánh ngang bằng 'genauso ... wie' → điền wie."
          },
          {
            "q": "Im Januar ist es in Norddeutschland oft am ______ (kalt).",
            "ans": "kältesten",
            "explain": "Tính từ ngắn 1 âm tiết 'kalt' thêm Umlaut + -esten sau 'am': am kältesten."
          }
        ]
      },
      {
        "id": "de_b1_relativ_adj",
        "tierId": "de_b1",
        "title": "Mệnh Đề Quan Hệ (Relativsätze) & Chia Đuôi Tính Từ (Adjektivdeklination)",
        "tag": "Trọng tâm B1",
        "formula": "Danh từ (Giống/Số), + [Giới từ] + Đại từ quan hệ (Cách trong câu phụ) + … + V cuối câu",
        "usageVi": "Đại từ quan hệ lấy GIỐNG và SỐ từ danh từ đứng trước, nhưng lấy CÁCH (Nom/Akk/Dat/Gen) theo vai trò ngữ pháp của nó bên trong mệnh đề quan hệ!",
        "examples": [
          {
            "target": "Der Kollege, mit dem ich an diesem Projekt arbeite, kommt aus Wien.",
            "vi": "Người đồng nghiệp mà tôi làm việc cùng trong dự án này đến từ Viên. (der Kollege = đực số ít + sau mit → dem)"
          },
          {
            "target": "Ein gut strukturierter Lernplan spart jeden Tag wertvolle Zeit.",
            "vi": "Một kế hoạch học tập có cấu trúc tốt giúp tiết kiệm thời gian quý giá mỗi ngày."
          }
        ],
        "mistakeVi": "Sau mạo từ xác định (der/die/das/den/dem...), đuôi tính từ chỉ có -e hoặc -en (hầu hết các cách gián tiếp và số nhiều đều là -en!).",
        "drills": [
          {
            "q": "Điền đại từ quan hệ đúng: Das ist die Stadt, in ______ ich vier Jahre gewohnt habe.",
            "ans": "der",
            "explain": "die Stadt (giống cái) + ở trong thành phố (Wo? → Dativ) → in der."
          },
          {
            "q": "Chia đuôi tính từ sau mạo từ xác định Dativ: Wir wohnen in dem neu______ Haus.",
            "ans": "en",
            "explain": "Sau mạo từ xác định ở Dativ (dem), tính từ luôn nhận đuôi yếu -en → neuen."
          }
        ]
      },
      {
        "id": "de_b1_reflexiv_infinitiv",
        "tierId": "de_b1",
        "title": "Động Từ Phản Thân + Giới Từ & Cấu Trúc Nguyên Mẫu um…zu / ohne…zu / statt…zu",
        "tag": "Giao tiếp B1",
        "formula": "sich freuen auf (+Akk: sắp tới) vs über (+Akk: đã/đang có)  |  …, um + … + zu + V nguyên mẫu",
        "usageVi": "Dùng um…zu để chỉ mục đích ('để mà...') khi chủ ngữ hai vế trùng nhau; nếu hai vế khác chủ ngữ thì bắt buộc dùng liên từ damit.",
        "examples": [
          {
            "target": "Sie nutzt jeden Tag Karteikarten, um sich den Wortschatz langfristig zu merken.",
            "vi": "Cô ấy dùng thẻ flashcard mỗi ngày để ghi nhớ từ vựng lâu dài."
          },
          {
            "target": "Ich interessiere mich sehr für erneuerbare Energien und moderne Architektur.",
            "vi": "Tôi rất quan tâm đến năng lượng tái tạo và kiến trúc hiện đại."
          }
        ],
        "mistakeVi": "Với động từ tách trong cấu trúc zu + Infinitiv, chữ 'zu' chen vào giữa tiền tố tách và gốc động từ viết liền một khối: einzukaufen, aufzustehen, mitzunehmen!",
        "drills": [
          {
            "q": "Viết dạng zu + Infinitiv của động từ tách mitnehmen: Vergiss nicht, deinen Reisepass ______!",
            "ans": "mitzunehmen",
            "explain": "Tiền tố tách mit + zu + nehmen viết liền → mitzunehmen."
          },
          {
            "q": "Điền giới từ cố định đi với sich interessieren (quan tâm tới): Er interessiert sich ______ Informatik.",
            "ans": "für",
            "explain": "sich interessieren für + Akkusativ."
          }
        ]
      },
      {
        "id": "de_b1_passiv",
        "tierId": "de_b1",
        "title": "Câu Bị Động Quá Trình & Trạng Thái (Vorgangspassiv & Zustandspassiv)",
        "tag": "Trọng tâm B1–B2",
        "formula": "Vorgangspassiv: werden (chia) + Partizip II  |  Zustandspassiv: sein (chia) + Partizip II  |  Quá khứ Perfekt bị động: ist + Partizip II + worden",
        "usageVi": "Rất phổ biến trong văn bản kỹ thuật, quy trình sản xuất và bản tin thời sự Đức khi trọng tâm nằm ở hành động chứ không phải người thực hiện.",
        "examples": [
          {
            "target": "In diesem Werk werden moderne Elektroautos mit Solarenergie produziert.",
            "vi": "Tại nhà máy này, những chiếc ô tô điện hiện đại được sản xuất bằng năng lượng mặt trời."
          },
          {
            "target": "Alle wichtigen Dokumente sind bereits unterschrieben und versendet.",
            "vi": "Tất cả tài liệu quan trọng đều đã ở trạng thái được ký và gửi đi."
          }
        ],
        "mistakeVi": "Ở thì Perfekt của câu bị động, dùng 'worden' chứ KHÔNG dùng 'geworden' (ĐÚNG: \"Das Haus ist gebaut worden\", SAI: \"ist gebaut geworden\").",
        "drills": [
          {
            "q": "Chia trợ động từ bị động werden ở hiện tại cho die Pakete (số nhiều): Die Pakete ______ heute Nachmittag geliefert.",
            "ans": "werden",
            "explain": "Chủ ngữ số nhiều die Pakete → werden + Partizip II (geliefert)."
          },
          {
            "q": "Điền từ cuối của Perfekt bị động: Die Brücke ist im Jahr 1998 renoviert ______.",
            "ans": "worden",
            "explain": "Perfekt Passiv: sein + Partizip II + worden."
          }
        ]
      },
      {
        "id": "de_b1_praeteritum_als_wenn",
        "tierId": "de_b1",
        "title": "Thì Quá Khứ Kể Chuyện Präteritum & Phân Biệt Liên Từ als / wenn / wann",
        "tag": "Kể chuyện B1",
        "formula": "als (1 lần duy nhất trong quá khứ)  |  wenn (lặp lại nhiều lần / hiện tại–tương lai)  |  wann (câu hỏi trực tiếp/gián tiếp Khi nào)",
        "usageVi": "Viết email kể chuyện, tiểu sử mạch lạc ở B1 và không bao giờ nhầm bộ ba 'khi' (als / wenn / wann) mà người Việt rất dễ dịch chung thành một từ.",
        "examples": [
          {
            "target": "Als ich zum ersten Mal nach Wien kam, konnte ich schon einfache Gespräche führen.",
            "vi": "Khi tôi lần đầu tiên tới Viên (1 sự kiện duy nhất trong quá khứ), tôi đã có thể trò chuyện đơn giản."
          },
          {
            "target": "Immer wenn er Zeit hatte, hörte er deutsche Podcasts.",
            "vi": "Mỗi khi có thời gian (lặp lại nhiều lần), anh ấy lại nghe podcast tiếng Đức."
          }
        ],
        "wrongExample": "Wenn ich ein Kind war, wohnte meine Familie am Meer.",
        "rightExample": "Als ich ein Kind war, wohnte meine Familie am Meer.",
        "mistakeVi": "Dùng 'wenn' cho sự kiện chỉ xảy ra 1 lần trong quá khứ ('Khi tôi lên 6 tuổi...') — bắt buộc phải dùng 'Als'!",
        "drills": [
          {
            "q": "______ ich gestern Abend nach Hause ging, traf ich meinen Lehrer.",
            "ans": "Als",
            "explain": "Sự việc xảy ra 1 lần cụ thể tối hôm qua → Als."
          },
          {
            "q": "Weißt du genau, ______ die Bibliothek am Samstag schließt?",
            "ans": "wann",
            "explain": "Câu hỏi gián tiếp về thời điểm 'khi nào' → wann."
          },
          {
            "q": "Damals ______ (haben) wir noch kein schnelles Internet auf dem Land.",
            "ans": "hatten",
            "explain": "Präteritum của 'haben' đi với chủ ngữ 'wir' → hatten."
          }
        ]
      },
      {
        "id": "de_b2_konjunktiv2_genitiv",
        "tierId": "de_b2",
        "title": "Giả Định Thức Konjunktiv II & Cách Sở Hữu Genitiv (trotz, während, wegen, statt)",
        "tag": "Trọng tâm B2",
        "formula": "Hiện tại giả định/lịch sự: wäre, hätte, würde + V, könnte, sollte  |  Quá khứ giả định: hätte / wäre + Partizip II  |  Genitiv đực/trung: des + N-(e)s",
        "usageVi": "Konjunktiv II dùng để yêu cầu tinh tế nơi công sở, đưa lời khuyên hoặc giả định điều không có thật. Các giới từ học thuật trotz, während, wegen, innerhalb đòi hỏi cách Genitiv.",
        "examples": [
          {
            "target": "Könnten Sie mir bitte die Unterlagen bis Freitag zukommen lassen?",
            "vi": "Ngài có thể vui lòng gửi tài liệu tới cho tôi trước thứ Sáu được không ạ?"
          },
          {
            "target": "Trotz des starken Regens kamen alle Teilnehmer pünktlich zur Konferenz.",
            "vi": "Bất chấp cơn mưa lớn, tất cả người tham dự đều đến hội nghị đúng giờ."
          }
        ],
        "mistakeVi": "Ở Genitiv số ít giống đực và giống trung (des), đừng quên thêm đuôi -s hoặc -es vào cuối danh từ (des Regens, des Jahres, des Studiums)!",
        "drills": [
          {
            "q": "Chia Konjunktiv II của sein với ngôi es (Sẽ thật tuyệt nếu...): Es ______ sehr nett, wenn Sie mir kurz Bescheid geben könnten.",
            "ans": "wäre",
            "explain": "Konjunktiv II của ist là wäre."
          },
          {
            "q": "Điền mạo từ Genitiv cho das Studium sau während: Während ______ Studiums hat sie ein Praktikum absolviert.",
            "ans": "des",
            "explain": "während + Genitiv: das Studium → des Studiums."
          }
        ]
      },
      {
        "id": "de_b2_zweiteilig_nvv",
        "tierId": "de_b2",
        "title": "Liên Từ Đôi (je…desto, sowohl…als auch, zwar…aber) & Cụm Nomen-Verb-Verbindungen",
        "tag": "Công sở B2",
        "formula": "Je + So sánh hơn + … + V cuối, desto + So sánh hơn + V2 + S  |  eine Entscheidung treffen • zur Verfügung stehen",
        "usageVi": "Hai vũ khí nâng điểm trực tiếp cho phần Schreiben & Sprachbausteine B2: cấu trúc liên từ hai vế cân xứng và cụm danh – động từ trang trọng.",
        "examples": [
          {
            "target": "Je regelmäßiger man aktiv Sätze bildet, desto sicherer wird das Sprachgefühl.",
            "vi": "Người ta càng chủ động đặt câu đều đặn bao nhiêu, cảm quan ngôn ngữ càng trở nên vững vàng bấy nhiêu."
          },
          {
            "target": "Unser Kundenservice steht Ihnen jederzeit gerne zur Verfügung.",
            "vi": "Bộ phận chăm sóc khách hàng của chúng tôi luôn sẵn sàng hỗ trợ quý vị bất cứ lúc nào."
          }
        ],
        "mistakeVi": "Chú ý sự đối lập vị trí động từ trong je…desto: vế 'je' là câu phụ (động từ ở CUỐI vế), còn vế 'desto' là câu chính (động từ đứng NGAY SAU cụm tính từ so sánh hơn)!",
        "drills": [
          {
            "q": "Điền động từ đi kèm Nomen-Verb 'eine Entscheidung ______' (đưa ra quyết định, nguyên mẫu):",
            "ans": "treffen",
            "explain": "Cụm cố định: eine Entscheidung treffen (không dùng machen)."
          },
          {
            "q": "Điền từ nối cặp với zwar (tuy... nhưng...): Das Projekt ist zwar anspruchsvoll, ______ es macht großen Spaß.",
            "ans": "aber",
            "explain": "Cặp liên từ nhượng bộ: zwar ..., aber ..."
          }
        ]
      },
      {
        "id": "de_b2_verben_praepositionen",
        "tierId": "de_b2",
        "title": "Động Từ Đi Kèm Giới Từ Cố Định & Đại Từ Trạng Ngữ (worauf / darauf / auf wen)",
        "tag": "Phản xạ B2",
        "formula": "Vật/Sự việc: da(r)- + Giới từ (darüber, darauf) / wo(r)- + Giới từ?  |  Người: Giới từ + Đại từ (auf ihn / auf wen?)",
        "usageVi": "Nắm trọn bộ kết hợp động từ – giới từ B2 (achten auf+A, teilnehmen an+D, abhängen von+D, sich beschäftigen mit+D) cùng đại từ ghép da-/wo-.",
        "examples": [
          {
            "target": "Unser Erfolg hängt stark davon ab, wie konsequent wir jeden Tag wiederholen.",
            "vi": "Thành công của chúng ta phụ thuộc lớn vào việc chúng ta ôn tập kiên trì mỗi ngày ra sao."
          },
          {
            "target": "Worauf freust du dich in diesem Sommer am meisten?",
            "vi": "Mùa hè này bạn mong chờ điều gì nhất?"
          }
        ],
        "wrongExample": "Meine Kollegin kommt gleich; ich warte schon darauf.",
        "rightExample": "Meine Kollegin kommt gleich; ich warte schon auf sie.",
        "mistakeVi": "Dùng 'damit / darauf' để chỉ NGƯỜI (SAI: 'Ich warte darauf' khi chờ bạn Minh → chỉ người phải nói 'Ich warte auf ihn')!",
        "drills": [
          {
            "q": "Wir müssen besonders ______ (auf + mệnh đề phụ → da-wort) achten, keine Flüchtigkeitsfehler zu machen.",
            "ans": "darauf",
            "explain": "achten auf + việc gì ở mệnh đề sau → dùng đại từ mở đường 'darauf'."
          },
          {
            "q": "______ (wo + für) interessierst du dich im Bereich Informatik?",
            "ans": "Wofür",
            "explain": "Hỏi cho vật/lĩnh vực với 'sich interessieren für' → Wofür."
          },
          {
            "q": "Viele Fachkräfte nehmen ______ der internationalen Konferenz teil.",
            "ans": "an",
            "explain": "teilnehmen + an (+ Dativ: der Konferenz) = tham dự vào."
          }
        ]
      },
      {
        "id": "de_b2_zustandspassiv_modal",
        "tierId": "de_b2",
        "title": "Bị Động Trạng Thái (Zustandspassiv: sein + Partizip II) vs. Bị Động Quá Trình",
        "tag": "Chuẩn B2",
        "formula": "Quá trình (Vorgangspassiv): werden + Partizip II  |  Trạng thái kết quả (Zustandspassiv): sein + Partizip II",
        "usageVi": "Phân biệt một hành động đang được tiến hành ('Cửa đang được đóng') với trạng thái kết quả đã hoàn tất ('Cửa đang mở sẵn').",
        "examples": [
          {
            "target": "Alle Prüfungsunterlagen sind bereits sorgfältig geprüft und unterschrieben.",
            "vi": "Toàn bộ hồ sơ thi đều đã ở trạng thái được kiểm tra và ký duyệt kỹ lưỡng."
          },
          {
            "target": "Ab 18 Uhr wird das Haupttor geschlossen, deshalb ist es nachts geschlossen.",
            "vi": "Từ 18 giờ cổng chính được đóng lại (quá trình), vì thế ban đêm nó ở trạng thái đóng (kết quả)."
          }
        ],
        "wrongExample": "Kommen Sie herein, das Büro wird noch bis 20 Uhr geöffnet!",
        "rightExample": "Kommen Sie herein, das Büro ist noch bis 20 Uhr geöffnet!",
        "mistakeVi": "Dùng 'wird geöffnet' khi chỉ muốn mô tả cửa hàng hiện đang mở cửa đón khách ('ist geöffnet').",
        "drills": [
          {
            "q": "Das Formular ______ schon vollständig ausgefüllt; Sie können es sofort abgeben.",
            "ans": "ist",
            "explain": "Trạng thái đã điền xong xuôi ('schon vollständig') → Zustandspassiv 'ist'."
          },
          {
            "q": "Momentan ______ die Brücke von Ingenieuren repariert.",
            "ans": "wird",
            "explain": "Quá trình đang được sửa chữa bởi kỹ sư ('von Ingenieuren') → Vorgangspassiv 'wird'."
          },
          {
            "q": "Alle Plätze im Seminar waren leider schon ______ (reservieren → Partizip II).",
            "ans": "reserviert",
            "explain": "Động từ đuôi -ieren ở Partizip II không có 'ge-' → reserviert."
          }
        ]
      },
      {
        "id": "de_c1_partizipial_nominalstil",
        "tierId": "de_c1",
        "title": "Định Ngữ Phân Từ Mở Rộng (Partizipialattribute), Konjunktiv I & Nominalstil C1",
        "tag": "Học thuật C1",
        "formula": "Partizip I (-d: chủ động đang diễn ra) vs Partizip II (bị động/hoàn tất) vs zu + Partizip I (cần/có thể được làm)",
        "usageVi": "Đặc trưng của báo chí, luật pháp và giáo trình đại học Đức: nén cả một mệnh đề quan hệ dài vào trước danh từ và dùng Konjunktiv I (sei, habe, werde) để trích dẫn khách quan.",
        "examples": [
          {
            "target": "Die in der gestrigen Sitzung besprochenen Maßnahmen treten nächsten Monat in Kraft.",
            "vi": "Các biện pháp đã được thảo luận trong phiên họp hôm qua sẽ có hiệu lực vào tháng tới."
          },
          {
            "target": "Laut dem Bericht sei die Nachfrage nach Fachkräften weiter gestiegen.",
            "vi": "Theo bản báo cáo, nhu cầu về nhân lực chuyên môn được cho là đã tiếp tục tăng lên."
          }
        ],
        "mistakeVi": "Cấu trúc 'zu + Partizip I + đuôi tính từ' luôn mang nghĩa BỊ ĐỘNG CẦN THIẾT / KHẢ NĂNG: 'ein leicht zu lösendes Problem' = 'ein Problem, das leicht gelöst werden kann'.",
        "drills": [
          {
            "q": "Chia Konjunktiv I của sein ngôi thứ 3 số ít (trích dẫn báo chí): Der Sprecher betonte, die Lage ______ stabil.",
            "ans": "sei",
            "explain": "Konjunktiv I của sein ở ngôi er/sie/es là sei."
          },
          {
            "q": "Chuyển sang Partizip I + đuôi tính từ (số lượng ngày càng tăng - steigen): die ständig ______ Zahl der Studierenden",
            "ans": "steigende",
            "explain": "Partizip I của steigen là steigend + đuôi -e sau die → steigende."
          }
        ]
      },
      {
        "id": "de_c1_konjunktiv1_indirekt",
        "tierId": "de_c1",
        "title": "Tường Thuật Gián Tiếp Khách Quan Báo Chí (Indirekte Rede & Konjunktiv I)",
        "tag": "Báo chí C1",
        "formula": "Gốc Infinitiv + -e/-est/-e/-en/-et/-en (er sei, er habe, er komme)  |  Nếu trùng Indikativ (sie haben) → đổi sang Konjunktiv II (sie hätten)",
        "usageVi": "Trích dẫn phát biểu chuyên gia, bản tin thời sự và nguồn tài liệu nghiên cứu với thái độ trung lập hoàn toàn chuẩn Goethe C1 / TestDaF.",
        "examples": [
          {
            "target": "Die Forscherin betonte, regelmäßiges lautes Lesen verbessere das Sprachgefühl erheblich.",
            "vi": "Nhà nghiên cứu nhấn mạnh rằng việc đọc to đều đặn cải thiện cảm thức ngôn ngữ đáng kể."
          },
          {
            "target": "Der Sprecher erklärte, die Unternehmen hätten bereits neue Sicherheitsstandards eingeführt.",
            "vi": "Người phát ngôn giải thích rằng các doanh nghiệp đã áp dụng các tiêu chuẩn an toàn mới."
          }
        ],
        "wrongExample": "Laut dem Bericht ist die Ursache noch ungeklärt und braucht weitere Daten.",
        "rightExample": "Laut dem Bericht sei die Ursache noch ungeklärt und erfordere weitere Daten.",
        "mistakeVi": "Chia Konjunktiv I ngôi thứ 3 số ít thêm '-t' như hiện tại thường (SAI: 'er sagt, er kommt' trong văn báo chí C1 → chuẩn: 'er komme / er sei').",
        "drills": [
          {
            "q": "Der Minister teilte mit, das Projekt ______ (sein — Konjunktiv I ngôi thứ 3 số ít) auf gutem Weg.",
            "ans": "sei",
            "explain": "Konjunktiv I của 'sein' ở ngôi er/sie/es là 'sei' (không có -t)."
          },
          {
            "q": "Die Expertin sagte, der Patient ______ (haben — Konjunktiv I) sich rasch erholt.",
            "ans": "habe",
            "explain": "Konjunktiv I của 'haben' ở ngôi thứ 3 số ít là 'habe'."
          },
          {
            "q": "Zeugen berichteten, viele Anwohner ______ (haben — tránh trùng số nhiều 'haben' → Konjunktiv II) den Lärm gehört.",
            "ans": "hätten",
            "explain": "Khi ngôi số nhiều Konjunktiv I trùng Indikativ ('haben'), tiếng Đức C1 chuyển sang Konjunktiv II 'hätten'."
          }
        ]
      },
      {
        "id": "de_c1_subjektive_modalverben",
        "tierId": "de_c1",
        "title": "Modalverben Mang Nghĩa Suy Đoán Chủ Quan & Nguồn Tin (muss / dürfte / soll / will + gewesen sein)",
        "tag": "Tinh hoa C1",
        "formula": "muss (chắc chắn ~95%) → müsste/dürfte (có lẽ ~75%) → kann/könnte (~50%)  |  soll (nghe đồn rằng) ≠ will (tự nhận rằng) + Infinitiv II",
        "usageVi": "Phân tầng độ tin cậy của suy luận và đánh dấu nguồn tin khách quan chỉ bằng một động từ khuyết thiếu cực kỳ tinh tế.",
        "examples": [
          {
            "target": "Die neue Methode soll die Lernzeit um dreißig Prozent verkürzt haben.",
            "vi": "Nghe nói (theo các báo cáo bên ngoài) phương pháp mới đã rút ngắn 30% thời gian học."
          },
          {
            "target": "Bis morgen Abend dürfte das gesamte Update abgeschlossen sein.",
            "vi": "Tính đến tối mai nhiều khả năng toàn bộ bản cập nhật sẽ hoàn tất."
          }
        ],
        "wrongExample": "Der Zeuge soll nichts gesehen haben (khi ý muốn nói chính nhân chứng tự khai như vậy).",
        "rightExample": "Der Zeuge will nichts gesehen haben.",
        "mistakeVi": "Nhầm lẫn sắc thái C1 giữa 'er soll dort gewesen sein' (người khác đồn rằng anh ấy đã ở đó) và 'er will dort gewesen sein' (chính anh ấy tự khẳng định nhưng người viết hoài nghi)!",
        "drills": [
          {
            "q": "Das Licht brennt noch; sie ______ (95% chắc chắn) noch im Labor arbeiten.",
            "ans": "muss",
            "explain": "Suy đoán gần như chắc chắn dựa trên dấu hiệu đèn còn sáng → muss."
          },
          {
            "q": "Die Verhandlung ______ (ước đoán thận trọng ~75%: dürfte) etwa zwei Stunden dauern.",
            "ans": "dürfte",
            "explain": "Suy đoán lịch sự xác suất khá cao ở C1 dùng Konjunktiv II 'dürfte'."
          },
          {
            "q": "Der Bewerber ______ (tự nhận rằng) fünf Sprachen fließend beherrschen.",
            "ans": "will",
            "explain": "Tường thuật lời tự khẳng định của chính chủ ngữ kèm sắc thái dè dặt → will."
          }
        ]
      },
      {
        "id": "de_c1_konnektoren_wissenschaft",
        "tierId": "de_c1",
        "title": "Hệ Liên Từ Học Thuật & Đảo Cấu Trúc Văn Viết (geschweige denn, insofern als, demgegenüber)",
        "tag": "Luận văn C1",
        "formula": "Vế phủ định/hạn chế, geschweige denn (dass)... (huống hồ là)  |  insofern ..., als ... (xét ở khía cạnh)  |  demgegenüber / infolgedessen (V2)",
        "usageVi": "Kết nối lập luận nhiều tầng trong bài nghị luận Goethe-Zertifikat C1 và DSH với độ chính xác logic tuyệt đối.",
        "examples": [
          {
            "target": "Viele lesen kaum längere Artikel, geschweige denn wissenschaftliche Originaltexte.",
            "vi": "Nhiều người hầu như chẳng đọc bài báo dài, huống hồ là văn bản khoa học nguyên bản."
          },
          {
            "target": "Der Ansatz ist insofern innovativ, als er Aussprache und Kontext nahtlos verbindet.",
            "vi": "Cách tiếp cận này mang tính đột phá ở khía cạnh nó kết nối liền mạch phát âm và ngữ cảnh."
          }
        ],
        "wrongExample": "Infolgedessen die Kosten sanken im zweiten Quartal deutlich.",
        "rightExample": "Infolgedessen sanken die Kosten im zweiten Quartal deutlich.",
        "mistakeVi": "Quên đảo động từ lên vị trí V2 ngay sau các trạng từ liên kết đứng đầu câu như 'demgegenüber, infolgedessen, nichtsdestotrotz'.",
        "drills": [
          {
            "q": "Er hatte keine Zeit für ein kurzes Telefonat, ______ denn für ein langes Treffen.",
            "ans": "geschweige",
            "explain": "Cụm liên từ cấp tiến phủ định C1: 'geschweige denn' (huống hồ là)."
          },
          {
            "q": "Demgegenüber ______ (zeigen) aktuelle Studien ein differenzierteres Bild.",
            "ans": "zeigen",
            "explain": "'Demgegenüber' chiếm vị trí 1 (Vorfeld) → động từ 'zeigen' đứng ngay vị trí 2."
          },
          {
            "q": "Die Lösung überzeugt insofern, ______ sie ohne zusätzliche Hardware funktioniert.",
            "ans": "als",
            "explain": "Cặp tương quan chuẩn C1: 'insofern ..., als ...'."
          }
        ]
      },
      {
        "id": "de_c2_passiversatzformen",
        "tierId": "de_c2",
        "title": "Hệ Thống Cấu Trúc Thay Thế Bị Động Cao Cấp (Passiversatz: sein + zu + Inf / sich lassen / Gerundivum)",
        "tag": "Đỉnh cao C2",
        "formula": "ist/sind + zu + Infinitiv (= kann/muss + Passiv)  |  lässt sich + Infinitiv (= kann + Passiv)  |  ein zu lösendes Problem (Gerundivum)",
        "usageVi": "Biến hóa linh hoạt văn phong học thuật và pháp lý Đức C2 mà không phải lặp lại trợ động từ 'werden' nặng nề.",
        "examples": [
          {
            "target": "Dieses komplexe Phänomen lässt sich nur interdisziplinär erklären.",
            "vi": "Hiện tượng phức tạp này chỉ có thể được lý giải theo hướng liên ngành."
          },
          {
            "target": "Die bis Freitag einzureichenden Unterlagen sind vollständig zu prüfen.",
            "vi": "Bộ hồ sơ cần phải nộp trước thứ Sáu cần được kiểm tra đầy đủ."
          }
        ],
        "wrongExample": "Das ist eine leicht zu beantworten Frage.",
        "rightExample": "Das ist eine leicht zu beantwortende Frage.",
        "mistakeVi": "Quên chia đuôi tính từ cho phân từ Gerundivum đứng sau 'zu' (SAI: 'die zu prüfen Daten' → ĐÚNG: 'die zu prüfenden Daten' = Partizip I + đuôi tính từ!).",
        "drills": [
          {
            "q": "Diese Sicherheitslücke ______ sich durch ein sofortiges Update schließen.",
            "ans": "lässt",
            "explain": "'sich schließen lassen' = 'kann geschlossen werden' → ngôi số ít lässt."
          },
          {
            "q": "Alle Sicherheitsvorschriften sind strengstens ______ beachten.",
            "ans": "zu",
            "explain": "'sein + zu + Infinitiv' diễn tả nghĩa bị động bắt buộc (= müssen beachtet werden)."
          },
          {
            "q": "Ein nicht zu ______ (unterschätzen → Gerundivum giống trung sau 'Ein') Risiko besteht weiterhin.",
            "ans": "unterschätzendes",
            "explain": "Gerundivum: zu + Partizip I (unterschätzend) + đuôi Neutrum Nominativ sau 'Ein' (-es) → unterschätzendes."
          }
        ]
      },
      {
        "id": "de_c2_konzessiv_partizipialsatz",
        "tierId": "de_c2",
        "title": "Mệnh Đề Phân Từ Độc Lập & Nhượng Bộ Cổ Điển Văn Viết (wenngleich, ungeachtet + Genitiv, Partizipialkonstruktionen)",
        "tag": "Hàn lâm C2",
        "formula": "Ungeachtet + Genitiv (bất chấp)  |  wenngleich / obschon + Verb-End  |  Von ... ausgehend, V2 + S (mệnh đề phân từ mở đầu)",
        "usageVi": "Đạt tới độ cô đọng, uyển chuyển của sách chuyên khảo và báo chí triết học – khoa học Đức (FAZ, Die Zeit).",
        "examples": [
          {
            "target": "Ungeachtet zahlreicher technischer Hürden gelang dem Forschungsteam der Durchbruch.",
            "vi": "Bất chấp vô số rào cản kỹ thuật, nhóm nghiên cứu đã đạt được bước đột phá."
          },
          {
            "target": "Auf aktuellen Sprachkorpora basierend, ermöglicht das System eine präzise Stilanalyse.",
            "vi": "Dựa trên các kho ngữ liệu ngôn ngữ hiện đại, hệ thống cho phép phân tích phong cách chuẩn xác."
          }
        ],
        "wrongExample": "Von dieser Annahme ausgehend, wir können folgende These formulieren.",
        "rightExample": "Von dieser Annahme ausgehend, können wir folgende These formulieren.",
        "mistakeVi": "Đặt chủ ngữ lên trước động từ ở mệnh đề chính ngay sau cụm phân từ mở đầu — toàn bộ cụm phân từ đã chiếm vị trí 1 nên động từ chính BẮT BUỘC đứng ngay sau dấu phẩy (V2)!",
        "drills": [
          {
            "q": "______ (Ungeachtet) der hohen Komplexität erwies sich das Modell als äußerst stabil.",
            "ans": "Ungeachtet",
            "explain": "Giới từ học thuật C2 đi với Genitiv ('der hohen Komplexität') mang nghĩa bất chấp → Ungeachtet."
          },
          {
            "q": "In Berlin ______ (ankommen → Partizip II mở đầu câu hoàn tất), begab sie sich direkt zum Institut.",
            "ans": "Angekommen",
            "explain": "Mệnh đề phân từ hoàn tất đứng đầu câu dùng Partizip II viết hoa: Angekommen."
          },
          {
            "q": "Der Entwurf überzeugt, ______ (wenngleich) einzelne Details noch der Klärung bedürfen.",
            "ans": "wenngleich",
            "explain": "Liên từ nhượng bộ trang trọng C2 đẩy động từ 'bedürfen' xuống cuối mệnh đề phụ → wenngleich."
          }
        ]
      },
      {
        "id": "de_c2_verben_genitiv_gehoben",
        "tierId": "de_c2",
        "title": "Động Từ & Tính Từ Đòi Hỏi Tân Ngữ Cách Genitiv Trang Trọng (bedürfen, sich erfreuen, würdig)",
        "tag": "Pháp lý C2",
        "formula": "etwas (Genitiv) bedürfen (= brauchen)  |  sich + Genitiv + erfreuen  |  jemanden + Genitiv + bezichtigen / entheben  |  Genitiv + mächtig / bewusst sein",
        "usageVi": "Dấu ấn phân biệt người dùng tiếng Đức bản xứ trình độ đại học/luật học (Großes Deutsches Sprachdiplom C2).",
        "examples": [
          {
            "target": "Diese weitreichende Reform bedarf einer gründlichen gesellschaftlichen Debatte.",
            "vi": "Cuộc cải cách sâu rộng này đòi hỏi một cuộc thảo luận xã hội thấu đáo."
          },
          {
            "target": "Sie ist sowohl des Deutschen als auch des Japanischen vollkommen mächtig.",
            "vi": "Cô ấy thông thạo hoàn toàn cả tiếng Đức lẫn tiếng Nhật."
          }
        ],
        "wrongExample": "Der Vorschlag bedarf noch einen klaren Nachweis.",
        "rightExample": "Der Vorschlag bedarf noch eines klaren Nachweises.",
        "mistakeVi": "Chia nhầm tân ngữ của 'bedürfen' sang Akkusativ như 'brauchen' (SAI: 'bedarf eine Erklärung' trong chuẩn văn viết C2 → ĐÚNG: 'bedarf einer Erklärung' ở Genitiv).",
        "drills": [
          {
            "q": "Das Projekt erfreut sich ______ (groß — Genitiv Femininum: Beliebtheit) Beliebtheit.",
            "ans": "großer",
            "explain": "'sich erfreuen' + Genitiv; danh từ giống cái không mạo từ 'Beliebtheit' → đuôi -er: großer Beliebtheit."
          },
          {
            "q": "Jeder Forscher muss sich seiner ethischen Verantwortung ______ (bewusst) sein.",
            "ans": "bewusst",
            "explain": "Cấu trúc C2: sich (Dativ) + einer Sache (Genitiv) + bewusst sein (ý thức rõ về...)."
          },
          {
            "q": "Die Hypothese ______ (bedürfen — ngôi thứ 3 số ít hiện tại) weiterer empirischer Prüfung.",
            "ans": "bedarf",
            "explain": "Ngôi er/sie/es hiện tại bất quy tắc của 'bedürfen' là 'bedarf' (không có -t!)."
          }
        ]
      },
      {
        "id": "de_c2_textkohaerenz_metadiskurs",
        "tierId": "de_c2",
        "title": "Cấu Trúc Siêu Diễn Ngôn & Dẫn Luận Học Thuật (Es sei darauf hingewiesen, Nicht zuletzt, Im Folgenden)",
        "tag": "Luận án C2",
        "formula": "Es sei darauf hingewiesen / angemerkt, dass... (Konjunktiv I dẫn luận)  |  Es gilt zu + Infinitiv  |  Nicht zuletzt deshalb, weil...",
        "usageVi": "Điều phối mạch lập luận học thuật dài hơi, nêu giả thuyết, giới hạn phạm vi nghiên cứu và tổng kết sắc sảo.",
        "examples": [
          {
            "target": "Abschließend sei darauf hingewiesen, dass aktive Sprachproduktion unverzichtbar bleibt.",
            "vi": "Để kết luận, cần lưu ý rằng việc sản sinh ngôn ngữ chủ động vẫn là yếu tố không thể thiếu."
          },
          {
            "target": "Es gilt nun zu untersuchen, inwiefern digitale Werkzeuge die Autonomie fördern.",
            "vi": "Vấn đề đặt ra hiện nay là khảo sát xem công cụ số thúc đẩy tính tự chủ đến mức độ nào."
          }
        ],
        "wrongExample": "Jetzt sage ich noch, dass diese Daten begrenzt sind.",
        "rightExample": "Ergänzend sei angemerkt, dass diese Daten bestimmten Grenzen unterliegen.",
        "mistakeVi": "Dùng văn nói cá nhân ('Ich will jetzt sagen, dass...') trong bài luận học thuật C2 thay vì cấu trúc khách quan 'Es sei angemerkt, dass... / Es lässt sich festhalten, dass...'.",
        "drills": [
          {
            "q": "Abschließend ______ (sein — Konjunktiv I dẫn luận trang trọng) betont, dass Qualität Vorrang hat.",
            "ans": "sei",
            "explain": "Cấu trúc dẫn luận học thuật C2 cố định: 'Es sei betont / darauf hingewiesen, dass...'."
          },
          {
            "q": "Es ______ (gelten) zu klären, welche Faktoren den Lernerfolg langfristig sichern.",
            "ans": "gilt",
            "explain": "Mẫu câu đặt vấn đề nghiên cứu C2: 'Es gilt + zu + Infinitiv'."
          },
          {
            "q": "Es lässt sich zweifelsfrei ______ (festhalten), dass Mehrsprachigkeit kognitive Flexibilität stärkt.",
            "ans": "festhalten",
            "explain": "'Es lässt sich festhalten, dass...' = Có thể khẳng định/ghi nhận chắc chắn rằng..."
          }
        ]
      }
    ]
  },
  "ja": {
    "tiers": [
      {
        "id": "ja_n5",
        "badge": "Bậc 1 · JLPT N5",
        "title": "Nhập Môn Trợ Từ & Thể Lịch Sự です・ます (JLPT N5)",
        "summary": "Khung câu は/です, trợ từ địa điểm/thời gian に vs で, chia 4 thời thể ます, tính từ đuôi い vs な, mong muốn 〜たい & từ nối から/が"
      },
      {
        "id": "ja_n4",
        "badge": "Bậc 2 · JLPT N4",
        "title": "Sơ Trung Cấp Biến Thể Động Từ & Điều Kiện (JLPT N4)",
        "summary": "Ba trụ cột Thể て・ない・た, Thể khả năng & 〜ようになる, Động từ cho – nhận (あげる/もらう/くれる), 4 mẫu điều kiện と・ば・たら・なら & Dự định 〜ようと思う"
      },
      {
        "id": "ja_n3",
        "badge": "Bậc 3 · JLPT N3",
        "title": "Trung Cấp Thực Chiến Đọc – Nghe (JLPT N3)",
        "summary": "Thể Bị động & Sai khiến (受身・使役), Mục đích ために vs ように, Suy đoán & Truyền đạt (そうだ/ようだ/らしい), Mệnh đề rút gọn 〜こと/〜もの & Giới từ kép N3"
      },
      {
        "id": "ja_n2",
        "badge": "Bậc 4 · JLPT N2",
        "title": "Trung Cao Cấp & Giao Tiếp Doanh Nghiệp (JLPT N2)",
        "summary": "Kính ngữ cốt lõi 尊敬語・謙譲語, Ngữ pháp văn bản N2 (〜にもかかわらず / 〜ざるを得ない), Phạm vi & Kéo theo (〜にわたって / 〜に伴って), Giả định & Phản đề N2"
      },
      {
        "id": "ja_n1",
        "badge": "Bậc 5 · JLPT N1",
        "title": "Cao Cấp Văn Viết Nghị Luận & Học Thuật (JLPT N1)",
        "summary": "Cấu trúc nghị luận N1 (〜のみならず / 〜にほかならない / 〜たりとも), Văn ngữ cổ điển kết tinh (〜ずにはおかない / 〜禁じ得ない / 〜をもって), Nhượng bộ cực cấp (いかに〜ようとも)"
      },
      {
        "id": "ja_keigo_mastery",
        "badge": "Bậc 6 · N1+ Keigo & Hàn Lâm",
        "title": "Đỉnh Cao Kính Ngữ Thương Mại & Văn Chương Nhật Bản (N1+)",
        "summary": "Kính ngữ thương mại đa tầng (〜させていただく & Bẫy kính ngữ kép 二重敬語), Công hàm & Email đối tác Nhật (〜かねる / 〜次第), Cú pháp bình luận triết học – báo chí Nhật"
      }
    ],
    "topics": [
      {
        "id": "ja_n5_desu_particles1",
        "tierId": "ja_n5",
        "title": "Mẫu Câu Danh Từ です / ではありません & Trợ Từ Cốt Lõi (は • が • を • の • も)",
        "tag": "Cốt lõi N5",
        "formula": "A は B です  |  S が Tính từ/Tự động từ  |  O を Tha động từ  |  N1 の N2 (sở hữu/thuộc tính)",
        "usageVi": "Tiếng Nhật theo trật tự SOV (vị ngữ luôn chốt ở cuối câu). Trợ từ は đánh dấu chủ đề câu (đọc là 'wa'), が nhấn mạnh chủ thể mới/năng lực/sở thích, を đánh dấu tân ngữ trực tiếp.",
        "examples": [
          {
            "target": "私はベトナムから来た留学生です。",
            "vi": "Tôi là du học sinh đến từ Việt Nam."
          },
          {
            "target": "姉は日本の音楽が好きで、ギターも上手です。",
            "vi": "Chị gái tôi thích âm nhạc Nhật Bản và chơi đàn guitar cũng giỏi nữa."
          }
        ],
        "mistakeVi": "Các tính từ/danh từ chỉ sở thích, năng lực, mong muốn (好き, 上手, わかる, ほしい) đi với trợ từ が chứ KHÔNG đi với を (ĐÚNG: \"日本語がわかります\", SAI: \"日本語をわかります\").",
        "drills": [
          {
            "q": "Điền trợ từ đúng trước 好きです: 私は抹茶のアイスクリーム ______ 好きです。",
            "ans": "が",
            "explain": "Đối tượng của 好き (thích) luôn được đánh dấu bằng trợ từ が."
          },
          {
            "q": "Điền trợ từ nối hai danh từ (sách tiếng Nhật): これは日本語 ______ 本です。",
            "ans": "の",
            "explain": "N1 の N2 dùng để bổ nghĩa thuộc tính hoặc sở hữu."
          }
        ]
      },
      {
        "id": "ja_n5_particles_place_time",
        "tierId": "ja_n5",
        "title": "Trợ Từ Địa Điểm, Thời Gian & Phương Tiện (に • で • へ • と • から • まで)",
        "tag": "Hay nhầm N5",
        "formula": "Thời điểm cụ thể + に  |  Nơi tồn tại (あります/います) + に  |  Nơi diễn ra hành động / Phương tiện + で",
        "usageVi": "Phân định rạch ròi vai trò không gian và thời gian: に chỉ điểm thời gian có con số và vị trí tồn tại tĩnh; で chỉ nơi diễn ra hoạt động và công cụ/phương tiện.",
        "examples": [
          {
            "target": "毎朝七時に起きて、電車で会社へ行きます。",
            "vi": "Mỗi sáng tôi thức dậy lúc 7 giờ và đi tới công ty bằng tàu điện."
          },
          {
            "target": "駅の近くに静かなカフェがあります。",
            "vi": "Ở gần nhà ga có một quán cà phê yên tĩnh. (Đồ vật vô tri dùng あります, người/động vật dùng います)"
          }
        ],
        "mistakeVi": "Các từ chỉ thời gian tương đối như 今日 (hôm nay), 明日 (ngày mai), 毎日 (mỗi ngày), 先週 (tuần trước) KHÔNG thêm trợ từ に phía sau!",
        "drills": [
          {
            "q": "Chọn に hoặc で (học ở thư viện): 週末はいつも図書館 ______ 勉強します。",
            "ans": "で",
            "explain": "勉強します là hành động diễn ra tại địa điểm → dùng trợ từ で."
          },
          {
            "q": "Chọn あります hoặc います (có một chú mèo ở trên ghế): いすの上に猫が ______。",
            "ans": "います",
            "explain": "Con người và động vật có sự sống (猫 - mèo) bắt buộc dùng động từ tồn tại います."
          }
        ]
      },
      {
        "id": "ja_n5_masu_adjectives",
        "tierId": "ja_n5",
        "title": "Động Từ Thể ます (Hiện Tại/Quá Khứ) & Hai Nhóm Tính Từ Đuôi -い / Đuôi -な",
        "tag": "Cốt lõi N5",
        "formula": "V-ます / V-ません / V-ました / V-ませんでした  |  A-い → くない / かったです  |  A-な → ではありません / でした",
        "usageVi": "Nền tảng chia câu lịch sự tiếng Nhật: đặc biệt lưu ý tính từ đuôi -い tự biến đổi đuôi để chia phủ định và quá khứ, không ghép trực tiếp với でした.",
        "examples": [
          {
            "target": "昨日の試験はあまり難しくなかったです。",
            "vi": "Bài thi ngày hôm qua đã không khó lắm. (難しい → 難しくなかったです)"
          },
          {
            "target": "京都はとても静かできれいな町でした。",
            "vi": "Kyoto là một thành phố rất yên tĩnh và sạch đẹp. (きれい tuy tận cùng bằng い nhưng là tính từ đuôi -な!)"
          }
        ],
        "mistakeVi": "Ba tính từ bẫy kinh điển: きれい (đẹp/sạch), 有名 (ゆうめい - nổi tiếng), 嫌い (きらい - ghét) nhìn kết thúc bằng chữ い nhưng đều là TÍNH TỪ ĐUÔI -な (bổ nghĩa danh từ phải có な: きれいな部屋)! Và いい (tốt) khi chia phải đổi về gốc よい → よくない / よかったです.",
        "drills": [
          {
            "q": "Chia quá khứ lịch sự của tính từ いい (thời tiết hôm qua rất đẹp): 昨日は天気がとても ______ です。",
            "ans": "よかった",
            "explain": "いい khi chia quá khứ hoặc phủ định phải quay về gốc よい → よかったです."
          },
          {
            "q": "Điền な hoặc bỏ trống sau 有名 (nhà hàng nổi tiếng): ここはとても有名 ______ レストランです。",
            "ans": "な",
            "explain": "有名 (ゆうめい) là tính từ đuôi -な nên đứng trước danh từ phải có な."
          }
        ]
      },
      {
        "id": "ja_n5_tai_kara_counters",
        "tierId": "ja_n5",
        "title": "Mong Muốn Cá Nhân (〜たいです), Nối Lý Do (〜から) & Lượng Từ Cốt Lõi (つ・人・本・枚)",
        "tag": "Giao tiếp N5",
        "formula": "Gốc ます + たいです / たくないです  |  Mệnh đề lý do + から、Mệnh đề chính  |  ひとつ・ふたつ… / ひとり・ふたり・さんにん",
        "usageVi": "Bày tỏ nguyện vọng cá nhân, giải thích nguyên nhân tự nhiên và đếm đồ vật/số người chuẩn xác.",
        "examples": [
          {
            "target": "将来、日本のIT会社で働きたいですから、毎日単語を覚えています。",
            "vi": "Vì tương lai muốn làm việc tại công ty CNTT của Nhật nên mỗi ngày tôi đều học thuộc từ vựng."
          },
          {
            "target": "会議室に椅子が八つと資料が十枚あります。",
            "vi": "Trong phòng họp có tám chiếc ghế và mười tờ tài liệu."
          }
        ],
        "wrongExample": "私は新しいパソコンを買いたいですからお金を貯めます。（Sửa lỗi dùng sai ほしい: 私はパソコンを買いたいです vs 私はパソコンをほしいです）",
        "rightExample": "私は新しいパソコンがほしいです。",
        "mistakeVi": "Dùng trực tiếp 〜たいです để hỏi áp đặt sở thích của cấp trên (SAI: '先生もコーヒーを飲みたいですか' — bất lịch sự! Với cấp trên phải dùng 召し上がりますか / いかがですか).",
        "drills": [
          {
            "q": "Chia động từ 行く sang thể mong muốn lịch sự 'muốn đi': 来年、京都へ ______ です。",
            "ans": "行きたい",
            "explain": "行きます bỏ ます + たいです → 行きたいです."
          },
          {
            "q": "Đếm 2 người trong tiếng Nhật dùng từ đặc biệt nào (ふたり / ににん)?",
            "ans": "ふたり",
            "explain": "1 người là ひとり (一人), 2 người là ふたり (二人); từ 3 người trở lên mới đọc 〜にん."
          },
          {
            "q": "Đơn vị đếm cho vật mỏng phẳng (giấy, vé, áo sơ mi) là (本 / 枚 / 台)?",
            "ans": "枚",
            "explain": "枚 (まい) dùng cho vật mỏng phẳng như tờ giấy, vé, đĩa, áo sơ mi."
          }
        ]
      },
      {
        "id": "ja_n4_te_nai_ta_forms",
        "tierId": "ja_n4",
        "title": "Chia Thể て • ない • た & Chuỗi Mẫu Câu Sống Còn (〜ている, 〜てもいい, 〜なければならない)",
        "tag": "Xương sống N4",
        "formula": "Nhóm I: う・つ・る → って | む・ぶ・ぬ → んで | く → いて (行く→行って)  |  〜ている • 〜てもいい • 〜ないでください",
        "usageVi": "Biết chia thể て, ない, た từ 3 nhóm động từ là chìa khóa mở ra 70% ngữ pháp tiếng Nhật trung cấp: tiếp diễn/trạng thái kết quả, xin phép, cấm đoán, nghĩa vụ và kinh nghiệm (〜たことがある).",
        "examples": [
          {
            "target": "明日は大切な会議があるので、早く寝なければなりません。",
            "vi": "Ngày mai vì có cuộc họp quan trọng nên tôi phải đi ngủ sớm."
          },
          {
            "target": "この美術館ではフラッシュを使って写真を撮ってはいけません。",
            "vi": "Trong bảo tàng mỹ thuật này không được phép dùng đèn flash chụp ảnh."
          }
        ],
        "mistakeVi": "Ngoại lệ của Nhóm I: 行く (đi) chia thể て là 行って (KHÔNG phải 行いて)! Và 知る (biết) ở khẳng định luôn dùng 知っています, nhưng phủ định phải nói 知りません (KHÔNG nói 知っていません).",
        "drills": [
          {
            "q": "Chia thể て của động từ 読む (đọc - nhóm I tận cùng bằng む): この本を ______ ください。",
            "ans": "読んで",
            "explain": "む・ぶ・ぬ chuyển sang âm ん + で → 読んで."
          },
          {
            "q": "Chia thể て ngoại lệ của 行く (đi): 一緒に駅まで ______ もいいですか。",
            "ans": "行って",
            "explain": "行く là ngoại lệ duy nhất của đuôi く: chia thành 行って."
          }
        ]
      },
      {
        "id": "ja_n4_potential_change",
        "tierId": "ja_n4",
        "title": "Động Từ Khả Năng (可能形), Sự Thay Đổi 〜ようになる & Quyết Định 〜ことにする",
        "tag": "Trọng tâm N4",
        "formula": "Nhóm I: cột u → cột e + る (話す→話せる) | Nhóm II: られる | する→できる, 来る→こられる  |  V(khả năng) + ようになる",
        "usageVi": "Diễn đạt năng lực hoặc điều kiện cho phép làm việc gì, kết hợp với 〜ようになる để nói về một khả năng mới đạt được sau quá trình rèn luyện.",
        "examples": [
          {
            "target": "毎日シャドーイングを練習して、自然な日本語が話せるようになりました。",
            "vi": "Nhờ luyện Shadowing mỗi ngày, tôi đã trở nên có thể nói tiếng Nhật tự nhiên."
          },
          {
            "target": "健康のために、エレベーターを使わないで階段で上がることにしました。",
            "vi": "Vì sức khỏe, tôi đã quyết định leo cầu thang bộ thay vì dùng thang máy."
          }
        ],
        "mistakeVi": "Khi động từ chuyển sang Thể khả năng, tân ngữ vốn đi với を thường chuyển sang trợ từ が (日本語を話す → 日本語が話せる). Phân biệt 〜ことにする (tự mình quyết định) với 〜ことになる (tổ chức/hoàn cảnh quyết định).",
        "drills": [
          {
            "q": "Chia thể khả năng dạng lịch sự ます của 書く (viết): 漢字が三百字ぐらい ______。",
            "ans": "書けます",
            "explain": "書く (kaku) đổi cột u → e thành 書ける → lịch sự là 書けます."
          },
          {
            "q": "Phân biệt tự quyết định (ことにする) vs được quyết định (ことになる): 来月、大阪へ出張する ______ になりました。(công ty cử đi)",
            "ans": "こと",
            "explain": "〜ことになりました diễn tả quyết định từ phía công ty/tổ chức."
          }
        ]
      },
      {
        "id": "ja_n4_giving_conditionals",
        "tierId": "ja_n4",
        "title": "Hệ Thống Cho – Nhận (あげる • もらう • くれる) & 4 Cấu Trúc Điều Kiện (と • ば • たら • なら)",
        "tag": "Tinh tế N4",
        "formula": "V-てあげる (làm cho) • V-てもらう (nhận sự giúp đỡ) • V-てくれる (người khác làm cho mình)  |  と (tất yếu) • ば • たら • なら",
        "usageVi": "Người Nhật rất hiếm khi dịch thẳng 'Bạn giúp tôi' mà dùng V-てくれる / V-てもらう để thể hiện sự trân trọng ân huệ. Bốn cấu trúc điều kiện phân chia rõ quy luật tự nhiên (と), giả định chung (ば), giả định/phát hiện linh hoạt nhất (たら) và lời khuyên theo chủ đề người đối thoại nêu (なら).",
        "examples": [
          {
            "target": "わからない文法があったら、先輩がいつも丁寧に教えてくれます。",
            "vi": "Hễ có ngữ pháp nào chưa hiểu là tiền bối luôn tận tình chỉ dạy cho tôi."
          },
          {
            "target": "京都へ旅行に行くなら、紅葉の秋が一番おすすめです。",
            "vi": "Nếu bạn định đi du lịch Kyoto thì mùa thu lá đỏ là đáng gợi ý nhất."
          }
        ],
        "mistakeVi": "Vế sau của điều kiện と KHÔNG ĐƯỢC dùng câu mang ý chí, mệnh lệnh, nhờ vả hay rủ rê (〜たい, 〜てください, 〜ましょう) — trường hợp đó phải dùng 〜たら!",
        "drills": [
          {
            "q": "Chọn くれます hoặc あげます (mẹ làm cơm hộp cho tôi): 母は毎朝おいしいお弁当を作って ______。",
            "ans": "くれます",
            "explain": "Người khác làm hành động hướng về phía người nói (私) → dùng 〜てくれます."
          },
          {
            "q": "Vế sau là hãy gọi điện cho tôi (電話してください), chọn と hay たら: 駅に着い______、電話してください。",
            "ans": "たら",
            "explain": "Vế sau là câu yêu cầu 〜てください nên bắt buộc dùng 〜たら (着いたら), không được dùng と."
          }
        ]
      },
      {
        "id": "ja_n4_volitional_indirect",
        "tierId": "ja_n4",
        "title": "Thể Ý Chí (〜ようと思う), Trích Dẫn (〜と思います / 〜と言っていました) & Câu Hỏi Gián Tiếp (〜か・〜かどうか)",
        "tag": "Trọng tâm N4",
        "formula": "Thể ý chí (書こう / 食べよう / しよう) + と思っています  |  Thể thông thường + か / かどうか + 分かりません",
        "usageVi": "Nêu dự định đã ấp ủ từ trước và lồng câu hỏi phụ vào trong câu dài một cách chuẩn mực.",
        "examples": [
          {
            "target": "今週末から毎日三十分シャドーイングを続けようと思っています。",
            "vi": "Tôi đang dự định từ cuối tuần này sẽ duy trì luyện nói nhại 30 phút mỗi ngày."
          },
          {
            "target": "明日のイベントが予定通り行われるかどうか確認してください。",
            "vi": "Vui lòng xác nhận giúp xem sự kiện ngày mai có diễn ra đúng lịch trình hay không."
          }
        ],
        "wrongExample": "この情報が正確だかどうか分かりません。",
        "rightExample": "この情報が正確かどうか分かりません。",
        "mistakeVi": "Giữ nguyên chữ だ sau Danh từ / Tính từ な trước かどうか hoặc と思います (SAI: '本当だかどうか' → ĐÚNG: bỏ だ thành '本当かどうか'!).",
        "drills": [
          {
            "q": "Chia động từ 勉強する sang thể ý chí trước と思っています ('định sẽ học'): 留学のためにドイツ語も ______ と思っています。",
            "ans": "勉強しよう",
            "explain": "する → しよう + と思っています (dự định kéo dài)."
          },
          {
            "q": "Câu hỏi gián tiếp Yes/No không có từ để hỏi dùng cụm nào trước 分かりません: 彼が来る ______ 分かりません。",
            "ans": "かどうか",
            "explain": "Có đến hay không → 来るかどうか分かりません."
          },
          {
            "q": "Trước と思います, tính từ đuôi な '便利' phải thêm chữ gì ở khẳng định hiện tại: この辞書はとても便利 ______ と思います。",
            "ans": "だ",
            "explain": "Trước 〜と思います ở thể thông thường, Danh từ và Tính từ な BẮT BUỘC có だ (便利だと思います)!"
          }
        ]
      },
      {
        "id": "ja_n3_passive_causative",
        "tierId": "ja_n3",
        "title": "Thể Bị Động (受身形), Sai Khiến (使役形) & Bị Động Sai Khiến (使役受身形)",
        "tag": "Trọng tâm N3",
        "formula": "Bị động: cột a + れる/られる  |  Sai khiến: cột a + せる/させる  |  Bị bắt phải làm: cột a + せられる / される",
        "usageVi": "Phân biệt rõ: bị/được ai tác động (受身), bắt hoặc cho phép ai làm gì (使役), và tâm trạng miễn cưỡng khi bị cấp trên/bố mẹ bắt phải làm việc mình không muốn (使役受身).",
        "examples": [
          {
            "target": "スピーチ大会で先生に発音を褒められて、とても嬉しかったです。",
            "vi": "Được thầy giáo khen phát âm trong cuộc thi hùng biện, tôi đã rất vui."
          },
          {
            "target": "子どもの頃、母に毎日嫌いな野菜を食べさせられました。",
            "vi": "Hồi nhỏ, ngày nào tôi cũng bị mẹ bắt ăn rau mà mình ghét."
          }
        ],
        "mistakeVi": "Trong câu Bị động sai khiến của động từ Nhóm I (trừ đuôi す), dạng rút gọn 〜される tự nhiên hơn nhiều so với 〜せられる (書かせられる → 書かされる, 待たせられる → 待たされる; riêng 話す → 話させられる).",
        "drills": [
          {
            "q": "Chia dạng bị động quá khứ lịch sự của 褒める (được khen): 課長にレポートを ______。",
            "ans": "褒められました",
            "explain": "褒める (nhóm II) → bị động 褒められる → quá khứ lịch sự 褒められました."
          },
          {
            "q": "Điền trợ từ chỉ tác nhân thực hiện hành động lên mình trong câu bị động: 電車の中で誰か ______ 足を踏まれた。",
            "ans": "に",
            "explain": "Người gây ra hành động trong câu bị động được đánh dấu bằng trợ từ に."
          }
        ]
      },
      {
        "id": "ja_n3_purpose_cause",
        "tierId": "ja_n3",
        "title": "Phân Biệt Mục Đích (〜ために vs 〜ように) & Nguyên Nhân Sắc Thái (〜おかげで vs 〜せいで)",
        "tag": "Hay ra thi N3",
        "formula": "V(ý chí)/Nの + ために  vs  V(khả năng/ない/vô ý chí) + ように  |  おかげで (nhờ ơn - tích cực) vs せいで (tại vì - tiêu cực)",
        "usageVi": "Cặp bài trùng xuất hiện gần như trong mọi đề thi JLPT N3 để kiểm tra khả năng phân biệt động từ có ý chí và không có ý chí.",
        "examples": [
          {
            "target": "大切な約束を忘れないように、手帳にメモしておきます。",
            "vi": "Để không quên cuộc hẹn quan trọng, tôi ghi chú sẵn vào sổ tay. (忘れない là dạng phủ định/trạng thái → ように)"
          },
          {
            "target": "新しいアプリのおかげで、毎日の単語復習がとても楽になりました。",
            "vi": "Nhờ có ứng dụng mới mà việc ôn từ vựng mỗi ngày trở nên nhẹ nhàng hơn hẳn."
          }
        ],
        "mistakeVi": "Trước 〜ために phải là động từ có ý chí và cùng chủ ngữ (合格するために勉強する); còn sau động từ thể khả năng hoặc V-ない thì BẮT BUỘC dùng 〜ように (聞こえるように大きく話す)!",
        "drills": [
          {
            "q": "Chọn ために hoặc ように sau thể khả năng 話せる: 日本語が流暢に話せる ______、毎日練習しています。",
            "ans": "ように",
            "explain": "話せる là động từ thể khả năng (trạng thái năng lực, không ý chí) → bắt buộc đi với ように."
          },
          {
            "q": "Chọn おかげで hoặc せいで (tại tàu trễ nên muộn giờ họp): 電車が遅れた ______、会議に遅刻してしまった。",
            "ans": "せいで",
            "explain": "Kết quả đáng tiếc/tiêu cực (遅刻してしまった) → đổ lỗi nguyên nhân bằng せいで."
          }
        ]
      },
      {
        "id": "ja_n3_conjecture_hearsay",
        "tierId": "ja_n3",
        "title": "Biểu Đạt Vẻ Ngoài, Suy Đoán & Truyền Đạt (〜そうだ • 〜ようだ • 〜らしい • 〜ということだ)",
        "tag": "Phân hóa N3",
        "formula": "V(bỏ ます)/A(bỏ い/な) + そうだ (trông sắp...)  vs  Thể thường + そうだ (nghe nói...)  |  〜らしい (suy đoán có căn cứ tin đồn)",
        "usageVi": "Cùng một chữ そうだ nhưng cách nối khác nhau tạo ra 2 nghĩa hoàn toàn khác nhau: bỏ ます/い là nhìn bằng mắt đoán sắp xảy ra; giữ nguyên thể thường là nghe truyền lại từ nguồn khác!",
        "examples": [
          {
            "target": "空が急に暗くなってきましたね。今にも雨が降りそうです。",
            "vi": "Bầu trời đột nhiên tối sầm lại rồi nhỉ. Trông cứ như sắp mưa đến nơi."
          },
          {
            "target": "ニュースによると、来月から電気代がまた上がるそうです。",
            "vi": "Theo bản tin thì nghe nói từ tháng sau tiền điện sẽ lại tăng."
          }
        ],
        "mistakeVi": "Tính từ いい (tốt) và ない (không có) khi ghép với そうだ (trông có vẻ) phải thêm さ ở giữa: よさそうだ (trông có vẻ hay/tốt), なさそうだ (trông có vẻ không có)!",
        "drills": [
          {
            "q": "Chia いい + そうだ (cuốn sách này trông có vẻ hay): この本はとても ______ そうですね。",
            "ans": "よさ",
            "explain": "いい biến thành よさ + そうだ → よさそうですね."
          },
          {
            "q": "Chia 降る + そうだ (trông sắp mưa - nhìn mây đen): 雨が ______ そうです。",
            "ans": "降り",
            "explain": "Nhìn dấu hiệu đoán sắp xảy ra: bỏ ます của 降ります → 降りそうです."
          }
        ]
      },
      {
        "id": "ja_n3_compound_postpositions",
        "tierId": "ja_n3",
        "title": "Hệ Giới Từ Kép Cốt Lõi Đọc Hiểu N3 (〜について • 〜にとって • 〜に対して • 〜によって)",
        "tag": "Đọc hiểu N3",
        "formula": "N + について (về chủ đề) | N + にとって (đối với góc nhìn đánh giá) | N + に対して (hướng tới / trái ngược với) | N + によって (tùy theo / nhờ bởi)",
        "usageVi": "Phân biệt 4 cấu trúc 'về / đối với / tùy theo' xuất hiện trong mọi bài đọc hiểu JLPT N3–N2.",
        "examples": [
          {
            "target": "外国人学習者にとって、敬語の使い分けは最も興味深いテーマの一つだ。",
            "vi": "Đối với người nước ngoài học tiếng Nhật, cách phân biệt kính ngữ là một trong những chủ đề thú vị nhất."
          },
          {
            "target": "兄が理系が得意なのに対して、弟は語学や歴史が好きだ。",
            "vi": "Trái ngược với người anh giỏi khối tự nhiên, người em lại yêu thích ngôn ngữ và lịch sử."
          }
        ],
        "wrongExample": "先生にとって失礼な言葉を使ってはいけません。",
        "rightExample": "先生に対して失礼な言葉を使ってはいけません。",
        "mistakeVi": "Dùng 〜にとって trước động từ hành động trao tặng/thái độ (SAI: 'お客様にとって丁寧に説明する' → hành động hướng tới đối tượng phải dùng 'お客様に対して'!).",
        "drills": [
          {
            "q": "Đưa ra đánh giá 'Đối với tôi, sức khỏe là quan trọng nhất': 私 ______、健康が一番大切です。",
            "ans": "にとって",
            "explain": "Theo sau là tính từ đánh giá (大切/重要/難しい) → dùng にとって."
          },
          {
            "q": "Nghiên cứu/viết luận 'về chủ đề văn hóa Nhật Bản': 日本の食文化 ______ レポートを書きました。",
            "ans": "について",
            "explain": "N + について (+ の + N) = về chủ đề N."
          },
          {
            "q": "Khác biệt tùy theo từng người/quốc gia: 感じ方は人 ______ 違います。",
            "ans": "によって",
            "explain": "N + によって異なる / 違う = khác nhau tùy thuộc vào..."
          }
        ]
      },
      {
        "id": "ja_n2_keigo",
        "tierId": "ja_n2",
        "title": "Hệ Thống Kính Ngữ Doanh Nghiệp (尊敬語 Tôn Kính • 謙譲語 Khiêm Nhường • 丁寧語 Lịch Sự)",
        "tag": "Kính ngữ N2",
        "formula": "Tôn kính: お + V(ます) + になる / いらっしゃる・おっしゃる・ご覧になる  |  Khiêm nhường: お + V(ます) + する / 参る・申し上げる・拝見する",
        "usageVi": "Kỹ năng bắt buộc khi làm việc với khách hàng và cấp trên Nhật Bản: nâng hành động của đối tác lên bằng Tôn kính ngữ và hạ hành động của bản thân/công ty mình xuống bằng Khiêm nhường ngữ.",
        "examples": [
          {
            "target": "先ほどお送りいただいた資料を拝見いたしました。",
            "vi": "Tôi đã xin phép xem kỹ tài liệu mà quý vị vừa gửi lúc nãy rồi ạ. (お送りいただく + 拝見いたす)"
          },
          {
            "target": "社長はただいま会議室にいらっしゃいます。",
            "vi": "Giám đốc hiện đang có mặt tại phòng họp ạ."
          }
        ],
        "mistakeVi": "Lỗi kính ngữ kép hoặc râu ông nọ cắm cằm bà kia cực nặng trong đề N2: 拝見する bản thân đã là Khiêm nhường ngữ của 見る, không nói \"お拝見します\"; và không bao giờ dùng Tôn kính ngữ (ご覧になる) cho hành động của chính mình!",
        "drills": [
          {
            "q": "Động từ Tôn kính ngữ đặc biệt của 言う (ngài ấy nói, dạng lịch sự ます): 部長がそう ______。",
            "ans": "おっしゃいました",
            "explain": "Tôn kính ngữ của 言う là おっしゃる → quá khứ lịch sự là おっしゃいました (hoặc hiện tại おっしゃいます)."
          },
          {
            "q": "Động từ Khiêm nhường ngữ đặc biệt của 見る (tôi xin xem tài liệu - không thêm いたします): 早速、企画書を ______ します。",
            "ans": "拝見",
            "explain": "Khiêm nhường ngữ của 見る là 拝見する (拝見します / 拝見いたします)."
          }
        ]
      },
      {
        "id": "ja_n2_formal_patterns",
        "tierId": "ja_n2",
        "title": "Ngữ Pháp Văn Viết Trọng Tâm JLPT N2 (〜ざるを得ない • 〜に越したことはない • 〜にもかかわらず • 〜を踏まえて)",
        "tag": "Văn bản N2",
        "formula": "V-ない (bỏ ない) + ざるを得ない (する → せざるを得ない)  |  N / Thể thường + にもかかわらず  |  N + を踏まえて",
        "usageVi": "Nhóm mẫu câu tần suất cao nhất trong đề Đọc hiểu và Ngữ pháp N2: diễn đạt tình thế bất đắc dĩ buộc phải làm, lời khuyên tối ưu, sự tương phản mạnh và căn cứ ra quyết định.",
        "examples": [
          {
            "target": "台風が接近しているため、明日のイベントは中止せざるを得ない。",
            "vi": "Vì bão đang tiến gần nên sự kiện ngày mai đành buộc phải hủy bỏ."
          },
          {
            "target": "前回の反省を踏まえて、新しいプロジェクトの計画を見直した。",
            "vi": "Dựa trên cơ sở rút kinh nghiệm lần trước, chúng tôi đã rà soát lại kế hoạch dự án mới."
          }
        ],
        "mistakeVi": "Ngoại lệ cực hay ra thi của 〜ざるを得ない: động từ する chia thành せざるを得ない (KHÔNG nói しざるを得ない)!",
        "drills": [
          {
            "q": "Chia động từ 変更する (thay đổi) với 〜ざるを得ない: 計画を変更 ______ を得ない。",
            "ans": "せざる",
            "explain": "Danh động từ N+する khi đi với ざるを得ない bắt buộc đổi する → せざるを得ない."
          },
          {
            "q": "Điền từ hoàn thành mẫu 'mặc dù mưa lớn vẫn tổ chức': 大雨にも ______、試合は予定通り行われた。",
            "ans": "かかわらず",
            "explain": "〜にもかかわらず (mặc dù, bất chấp)."
          }
        ]
      },
      {
        "id": "ja_n2_scope_accompanying_change",
        "tierId": "ja_n2",
        "title": "Phạm Vi, Tương Tác Kéo Theo & Căn Cứ (〜にわたって • 〜に伴って • 〜に基づいて • 〜をめぐって)",
        "tag": "Báo chí N2",
        "formula": "N + にわたって / にわたり (trải dài suốt) | N/Vる + に伴って (kéo theo đà...) | N + に基づいて (dựa trên căn cứ) | N + をめぐって (xoay quanh tranh luận)",
        "usageVi": "Bốn trụ cột ngữ pháp báo chí và thông báo hành chính giúp đọc nhanh phần Trung văn – Trường văn JLPT N2.",
        "examples": [
          {
            "target": "デジタル化が進むに伴って、働き方や学習スタイルも大きく変化している。",
            "vi": "Cùng với đà số hóa tiến triển, phương thức làm việc và phong cách học tập cũng đang biến đổi lớn."
          },
          {
            "target": "実際の調査データに基づいて、来年度の改善計画を作成した。",
            "vi": "Dựa trên dữ liệu khảo sát thực tế, chúng tôi đã lập kế hoạch cải tiến cho năm tài chính tới."
          }
        ],
        "wrongExample": "夏休みの思い出をめぐって楽しく話しました。",
        "rightExample": "夏休みの思い出について楽しく話しました。",
        "mistakeVi": "Nhầm 〜をめぐって (tranh luận/cạnh tranh đa chiều xung quanh một vấn đề) với 〜について (chỉ đơn thuần nói/tìm hiểu về một chủ đề).",
        "drills": [
          {
            "q": "Trải dài suốt 3 ngày hội nghị: 国際会議は三日間 ______ 開催された。",
            "ans": "にわたって",
            "explain": "Khoảng thời gian/không gian rộng + にわたって (trải dài suốt...)."
          },
          {
            "q": "Kéo theo sự biến đổi song hành ('cùng với sự già hóa dân số'): 高齢化 ______ 医療費が増加している。",
            "ans": "に伴って",
            "explain": "N / Vる + に伴って (hoặc に伴い) = kéo theo sự thay đổi..."
          },
          {
            "q": "Tranh luận nhiều phía xoay quanh dự án tái phát triển: 駅前の再開発計画 ______ 活発な議論が続いている。",
            "ans": "をめぐって",
            "explain": "N + をめぐって = xoay quanh vấn đề có nhiều ý kiến/bên liên quan."
          }
        ]
      },
      {
        "id": "ja_n2_conjecture_negation_nuance",
        "tierId": "ja_n2",
        "title": "Phủ Định Bộ Phận, Lo Ngại & Tất Yếu N2 (〜とは限らない • 〜おそれがある • 〜に違いない • 〜っこない)",
        "tag": "Lập luận N2",
        "formula": "〜とは限らない (chưa chắc đã luôn...) | 〜おそれがある (có nguy cơ...) | 〜に違いない (chắc hẳn là) | 〜わけにはいかない (không thể làm vì lý do đạo lý/xã hội)",
        "usageVi": "Nắm bắt chính xác lập trường thực sự của tác giả ở câu kết bài đọc bình luận JLPT N2.",
        "examples": [
          {
            "target": "高価な教材を使えば必ず語学力が伸びるとは限らない。",
            "vi": "Chưa chắc cứ dùng giáo trình đắt tiền là năng lực ngoại ngữ sẽ luôn tăng lên."
          },
          {
            "target": "大切な試験の前日なので、今夜は夜更かしするわけにはいかない。",
            "vi": "Vì là ngày trước kỳ thi quan trọng nên tối nay tôi không được phép thức khuya."
          }
        ],
        "wrongExample": "来月は売上が大幅に増えるおそれがある。",
        "rightExample": "来月は売上が大幅に落ち込むおそれがある。",
        "mistakeVi": "Dùng 〜おそれがある cho tin vui tích cực (SAI! 〜おそれがある chỉ dùng cho dự báo rủi ro/thiên tai/tác động xấu như 台風のおそれがある!).",
        "drills": [
          {
            "q": "Phản biện định kiến tuyệt đối ('nhiều thông tin chưa chắc đã tốt'): 情報が多ければいい ______ 限らない。",
            "ans": "とは",
            "explain": "〜とは限らない = không hẳn lúc nào cũng..."
          },
          {
            "q": "Không thể nghỉ vì trách nhiệm đã hứa ('không tiện/không được phép'): 自分が担当なので、途中でやめる ______ にはいかない。",
            "ans": "わけ",
            "explain": "Vる + わけにはいかない = vì hoàn cảnh/trách nhiệm nên không thể làm."
          },
          {
            "q": "Cảnh báo rủi ro chính thức trên bản tin ('có nguy cơ mưa lớn'): 今夜遅く、激しい雨が降る ______ があります。",
            "ans": "おそれ",
            "explain": "Vる / Nの + おそれがある = có nguy cơ xảy ra điều xấu."
          }
        ]
      },
      {
        "id": "ja_n1_academic_expressions",
        "tierId": "ja_n1",
        "title": "Cấu Trúc Học Thuật & Trang Trọng JLPT N1 (〜を余儀なくされる • 〜にほかならない • 〜たりとも〜ない)",
        "tag": "Học thuật N1",
        "formula": "N (変化/変更/中止) + を余儀なくされる  |  N / 〜から + にほかならない  |  1 đơn vị nhỏ nhất + たりとも + V-ない",
        "usageVi": "Văn phong báo chí kinh tế, bình luận học thuật và văn bản chính luận N1: sắc bén, cô đọng và giàu sức nặng lập luận.",
        "examples": [
          {
            "target": "今回の成功は、チーム全員のたゆまぬ努力の結果にほかならない。",
            "vi": "Thành công lần này không gì khác chính là kết quả từ nỗ lực không ngừng nghỉ của toàn bộ đội ngũ."
          },
          {
            "target": "締め切り前は、一分たりとも無駄にはできない。",
            "vi": "Trước giờ hạn chót, dù chỉ một phút cũng không thể lãng phí."
          }
        ],
        "mistakeVi": "Trước 〜を余儀なくされる luôn là Danh từ chỉ sự thay đổi/rút lui ngoài ý muốn (変更, 中止, 閉鎖, 避難), không dùng cho các sự việc vui mừng thuận lợi.",
        "drills": [
          {
            "q": "Điền cụm kết khẳng định duy nhất 'chính là vì... chứ không gì khác': 厳しく注意するのは、君の将来を思えばこそに ______ ならない。",
            "ans": "ほか",
            "explain": "〜にほかならない (chẳng gì khác chính là...)."
          },
          {
            "q": "Điền trợ từ/cấu trúc sau 一秒 (dù chỉ 1 giây cũng không lơ là): 一秒 ______ 油断できない状況だ。",
            "ans": "たりとも",
            "explain": "[Số lượng tối thiểu: 一秒/一分/一人] + たりとも + Phủ định."
          }
        ]
      },
      {
        "id": "ja_n1_classical_emotion_inevitable",
        "tierId": "ja_n1",
        "title": "Biểu Đạt Xúc Cảm Không Thể Kìm Nén & Văn Ngữ Cổ Điển (〜を禁じ得ない • 〜ずにはおかない • 〜に堪えない)",
        "tag": "Văn chương N1",
        "formula": "Danh từ cảm xúc (涙/驚き/同情) + を禁じ得ない | Vない(bỏ ない) + ずにはおかない (tác động mãnh liệt) | 感謝/遺憾 + に堪えない",
        "usageVi": "Chinh phục nhóm cấu trúc văn viết cổ điển xuất hiện với tần suất cực cao trong đề Từ vựng – Ngữ pháp JLPT N1.",
        "examples": [
          {
            "target": "被災地の一日も早い復興を願う人々の姿に、感動を禁じ得ない。",
            "vi": "Trước hình ảnh những người dân cầu mong vùng thiên tai sớm phục hồi từng ngày, không khỏi dâng trào niềm xúc động."
          },
          {
            "target": "長年ご支援くださった皆様には、ただただ感謝に堪えません。",
            "vi": "Đối với quý vị đã ủng hộ suốt bao năm qua, tôi chỉ biết bày tỏ lòng biết ơn khôn xiết."
          }
        ],
        "wrongExample": "彼の素晴らしい演奏は聞くに堪えないものだった。",
        "rightExample": "彼の素晴らしい演奏は聴衆を感動させずにはおかないものだった。",
        "mistakeVi": "Chú ý hai nghĩa trái dấu của 〜に堪えない: đi với Động từ (見るに堪えない = tệ đến mức không nỡ/không chịu nổi khi nhìn), nhưng đi với Danh từ Hán (感謝/同情/遺憾に堪えない = biết ơn/lấy làm tiếc KHÔN XIẾT)!",
        "drills": [
          {
            "q": "Cấu trúc 'không kìm được sự kinh ngạc' (驚き): 技術の進化の速さには驚きを ______ 得ない。",
            "ans": "禁じ",
            "explain": "N + を禁じ得ない (không thể kìm nén được cảm xúc...)."
          },
          {
            "q": "Chia động từ する sang mẫu 〜ずにはおかない: する biến thành (しず / せず) にはおかない?",
            "ans": "せず",
            "explain": "Động từ bất quy tắc する trong văn ngữ đi với ず luôn đổi thành せず (せずにはおかない / せずにはいられない)!"
          },
          {
            "q": "Lời cảm tạ trang trọng bậc N1 ('vô cùng biết ơn'): 皆様のご厚意には感謝 ______ 堪えません。",
            "ans": "に",
            "explain": "感謝に堪えない = vô cùng biết ơn."
          }
        ]
      },
      {
        "id": "ja_n1_extreme_concession_condition",
        "tierId": "ja_n1",
        "title": "Nhượng Bộ Cực Cấp & Điều Kiện Tiên Quyết N1 (いかに〜ようとも • 〜ばこそ • 〜なくしては • 〜とあって)",
        "tag": "Nghị luận N1",
        "formula": "いかに / たとえ + Vようとも (dẫu có... đến mấy) | 〜ばこそ (chính vì... nên mới) | N + なくしては…ない (nếu không có N thì không thể) | 〜とあって (vì lý do đặc biệt nên...)",
        "usageVi": "Giải mã nhanh cấu trúc đảo nhấn mạnh nguyên nhân và nhượng bộ trong các bài luận triết học, phê bình văn hóa JLPT N1.",
        "examples": [
          {
            "target": "いかに人工知能が発達しようとも、自ら問いを立てる力は人間に求められる。",
            "vi": "Cho dù trí tuệ nhân tạo có phát triển đến nhường nào đi nữa, năng lực tự đặt câu hỏi vẫn luôn được đòi hỏi ở con người."
          },
          {
            "target": "厳しい言葉をかけるのは、あなたの成長を心から願えばこそだ。",
            "vi": "Tôi nói những lời nghiêm khắc chính là bởi thật lòng mong muốn bạn trưởng thành."
          }
        ],
        "wrongExample": "毎日朝とあって電車が混んでいる。",
        "rightExample": "三連休の初日とあって空港は大変混雑している。",
        "mistakeVi": "Dùng 〜とあって cho thói quen lặp lại bình thường hàng ngày (SAI! 〜とあって chỉ dùng cho hoàn cảnh ĐẶC BIỆT hiếm có như 連休初日とあって = vì đúng vào ngày đầu kỳ nghỉ lễ dài nên...).",
        "drills": [
          {
            "q": "Nhấn mạnh điều kiện không thể thiếu ('nếu không có sự hợp tác của người dân'): 住民の理解と協力 ______ この計画は実現できない。",
            "ans": "なくしては",
            "explain": "N + なくしては + Phủ định (nếu thiếu N thì không thể...)."
          },
          {
            "q": "Nhấn mạnh nguyên nhân duy nhất tích cực ('chính vì tin tưởng nên mới giao phó'): 信頼すれ______ 重要な仕事を任せるのだ。",
            "ans": "ばこそ",
            "explain": "Thể điều kiện 〜ば + こそ (chính vì... nên mới...)."
          },
          {
            "q": "Dẫu khó khăn đến đâu đi nữa (困難だ → 困難であろうとも): ______ 困難であろうとも、最後までやり抜く覚悟だ。",
            "ans": "いかに",
            "explain": "いかに / どれほど + 〜ようとも (cho dù có... đến mức nào)."
          }
        ]
      },
      {
        "id": "ja_n1_formal_time_boundary",
        "tierId": "ja_n1",
        "title": "Mốc Giới Hạn Trang Trọng & Tức Thời (〜をもって • 〜を皮切りに • 〜が早いか / 〜や否や)",
        "tag": "Thông cáo N1",
        "formula": "Ngày giờ + をもって (lấy mốc... kết thúc/bắt đầu) | N + を皮切りに(して) (mở màn bằng N rồi lan rộng) | Vる + や否や / が早いか (vừa mới... thì ngay lập tức)",
        "usageVi": "Hiểu chuẩn xác thông cáo doanh nghiệp, diễn văn lễ tốt nghiệp và các mẫu miêu tả chuỗi sự kiện tức thời trong đề N1.",
        "examples": [
          {
            "target": "本日の営業は午後六時をもちまして終了させていただきます。",
            "vi": "Giờ làm việc hôm nay xin phép được kết thúc vào lúc 6 giờ chiều."
          },
          {
            "target": "東京公演を皮切りに、全国十都市でコンサートツアーが始まった。",
            "vi": "Mở màn bằng buổi diễn tại Tokyo, chuyến lưu diễn qua mười thành phố toàn quốc đã bắt đầu."
          }
        ],
        "wrongExample": "明日家に帰るや否や宿題をしよう。",
        "rightExample": "ベルが鳴るや否や、生徒たちは教室を飛び出した。",
        "mistakeVi": "Dùng 〜が早いか / 〜や否や để nói ý chí/mệnh lệnh tương lai của bản thân (SAI! Chỉ dùng để mô tả sự việc khách quan ĐÃ XẢY RA nối tiếp nhau tức thì!).",
        "drills": [
          {
            "q": "Thông báo lễ bế mạc/hạn chót trang trọng ('kể từ hôm nay'): 本日 ______ 当店のポイントカード制度を終了いたします。",
            "ans": "をもって",
            "explain": "Thời điểm/Phương thức + をもって (lịch sự hơn: をもちまして)."
          },
          {
            "q": "Khởi đầu từ 1 sự kiện rồi mở rộng thành chuỗi lớn: 新製品の発売を ______ 海外展開が一気に加速した。",
            "ans": "皮切りに",
            "explain": "N + を皮切りに(して) = mở đầu từ N rồi tiếp nối hàng loạt..."
          },
          {
            "q": "Vừa mới đặt lưng xuống giường đã ngủ thiếp đi ngay: ベッドに横になる ______ 眠ってしまった。",
            "ans": "や否や",
            "explain": "Động từ nguyên mẫu Vる + や否や (hoặc が早いか) = vừa mới... thì lập tức..."
          }
        ]
      },
      {
        "id": "ja_keigo_01_business_sasete",
        "tierId": "ja_keigo_mastery",
        "title": "Kính Ngữ Thương Mại Đa Tầng: 〜させていただく & Phòng Tránh Bẫy Kính Ngữ Kép (二重敬語)",
        "tag": "Kính ngữ Bậc 6",
        "formula": "Cho phép + Hưởng ân huệ: (さ)せていただきます  |  CẤM 二重敬語: おっしゃられる ❌ → おっしゃる ✅ | ご覧になられる ❌ → ご覧になる ✅",
        "usageVi": "Chuẩn mực giao tiếp email & đàm phán trong tập đoàn Nhật Bản (BJT Business Japanese): dùng 〜させていただく đúng chỗ và triệt tiêu lỗi kính ngữ kép.",
        "examples": [
          {
            "target": "資料の準備が整いましたので、添付にて送付させていただきます。",
            "vi": "Vì tài liệu đã chuẩn bị hoàn tất, tôi xin phép được gửi đính kèm tới Quý vị."
          },
          {
            "target": "先ほど部長がおっしゃった通り、品質管理を最優先いたします。",
            "vi": "Đúng như Trưởng phòng vừa phát biểu lúc nãy, chúng ta sẽ ưu tiên cao nhất cho quản lý chất lượng."
          }
        ],
        "wrongExample": "社長が先ほどおっしゃられた件につきましてご報告いたします。",
        "rightExample": "社長が先ほどおっしゃった件につきましてご報告いたします。",
        "mistakeVi": "Hai lỗi người đi làm tại công ty Nhật hay mắc nhất: (1) Ghép kính ngữ chồng kính ngữ 'おっしゃられました / 伺わせていただきます' (二重敬語) và (2) Lạm dụng 'さ入れ言葉' (thêm さ thừa vào động từ nhóm 1: 読ませていただく ✅, KHÔNG nói 読まさせていただく ❌)!",
        "drills": [
          {
            "q": "Sửa lỗi kính ngữ kép 'ご覧になられましたか' về dạng Tôn kính ngữ chuẩn:",
            "ans": "ご覧になりましたか",
            "explain": "ご覧になる bản thân đã là tôn kính ngữ, không thêm -(ら)れる lần nữa!"
          },
          {
            "q": "Động từ nhóm 1 書く chia sang 〜(さ)せていただく đúng chuẩn (không thừa さ): 一言お礼を ______ いただきます。",
            "ans": "書かせて",
            "explain": "書く nhóm 1 đổi sang thể sai khiến 書かせる → 書かせていただきます (không nói 書かさせて)."
          },
          {
            "q": "Phân biệt 申す và おっしゃる: 'Giám đốc Tanaka nói rằng...' dùng (田中社長が申しました / 田中社長がおっしゃいました)?",
            "ans": "田中社長がおっしゃいました",
            "explain": "申す là Khiêm nhường ngữ hạ mình; nói về hành động của Giám đốc phải dùng Tôn kính ngữ おっしゃいました."
          }
        ]
      },
      {
        "id": "ja_keigo_02_cushion_refusal",
        "tierId": "ja_keigo_mastery",
        "title": "Nghệ Thuật Từ Chối Khéo & Từ Đệm Công Sở (クッション言葉 • 〜かねます • 〜いたしかねます • 〜次第)",
        "tag": "Email Đối tác Bậc 6",
        "formula": "恐れ入りますが / あいにくですが + Vます(bỏ ます) + かねます (khó lòng có thể...)  |  Vます(bỏ ます) + 次第、ご連絡いたします (ngay sau khi...)",
        "usageVi": "Viết email từ chối, xin dời lịch hoặc hẹn phản hồi với khách hàng Nhật Bản một cách lịch thiệp tuyệt đối mà không gây mất lòng.",
        "examples": [
          {
            "target": "誠に恐れ入りますが、個人情報保護の観点よりお答えいたしかねます。",
            "vi": "Thành thật cáo lỗi cùng Quý khách, xét trên phương diện bảo mật thông tin cá nhân chúng tôi khó lòng giải đáp được ạ."
          },
          {
            "target": "日程が確定し次第、改めてメールにてご案内申し上げます。",
            "vi": "Ngay sau khi lịch trình được chốt chính thức, chúng tôi xin phép gửi email thông báo lại tới Quý vị."
          }
        ],
        "wrongExample": "ご希望には添いかねない状況でございます（khi muốn từ chối lịch sự yêu cầu khách hàng）。",
        "rightExample": "ご希望には添いかねますので、何卒ご了承ください。",
        "mistakeVi": "Phân biệt 〜かねる (không thể làm dù rất muốn hỗ trợ khách = lịch sự từ chối) với 〜かねない (e rằng có nguy cơ xảy ra chuyện xấu = cảnh báo rủi ro)!",
        "drills": [
          {
            "q": "Hoàn thành câu từ chối hoàn trả lịch sự trong công sở (応じる → 応じ…): ご要望には応じ______ますのでご了承ください。",
            "ans": "かね",
            "explain": "Gốc ます + かねます = khó lòng đáp ứng được (lịch sự hơn nhiều so với できません)."
          },
          {
            "q": "Ngay khi hàng về kho sẽ gửi đi ngay (入荷します → 入荷し…): 商品が入荷し ______、直ちに発送いたします。",
            "ans": "次第",
            "explain": "Gốc ます + 次第 = ngay sau khi... sẽ lập tức thực hiện hành động tiếp theo."
          },
          {
            "q": "Cụm kính ngữ kết thư nhờ đối tác xem xét ('Kính mong Quý vị xem xét'): ご検討のほど、よろしくお願い ______。",
            "ans": "申し上げます",
            "explain": "よろしくお願(い)申し上げます là mức trang trọng cao nhất trong thư tín thương mại Nhật Bản."
          }
        ]
      },
      {
        "id": "ja_keigo_03_epistolary_clauses",
        "tierId": "ja_keigo_mastery",
        "title": "Ngữ Pháp Công Hàm & Diễn Ngôn Trang Trọng (〜につき • 〜の至り • 〜をおいてほかにない • 〜に先立って)",
        "tag": "Công hàm Bậc 6",
        "formula": "N + につき (do vì lý do... — thông báo) | 光栄/恐縮 + の至り (vinh hạnh tột cùng) | N + に先立って (trước thềm sự kiện lớn) | N + をおいてほかにない",
        "usageVi": "Làm chủ ngôn ngữ nghi lễ, thông cáo chính thức và diễn văn nhậm chức / trao giải ở trình độ N1+ bản xứ.",
        "examples": [
          {
            "target": "新システムの公開に先立ちまして、社内セキュリティ監査を実施いたします。",
            "vi": "Trước thềm ra mắt hệ thống mới, chúng tôi sẽ tiến hành kiểm toán bảo mật nội bộ."
          },
          {
            "target": "このような名誉ある賞を賜り、誠に光栄の至りでございます。",
            "vi": "Được trao tặng giải thưởng danh giá nhường này thực sự là niềm vinh hạnh tột bậc của tôi."
          }
        ],
        "wrongExample": "風邪につき今日の飲み会はパスするね。",
        "rightExample": "改装工事中につき、本日は休業いたします。",
        "mistakeVi": "Dùng 〜につき trong hội thoại tán gẫu với bạn bè (không phù hợp văn cảnh — 〜につき chuyên dùng cho biển báo, thông báo chính thức như 工事中につき立入禁止!).",
        "drills": [
          {
            "q": "Biển thông báo chính thức 'Do đang bảo trì định kỳ nên tạm ngừng dịch vụ': 定期点検中 ______ サービスを一時停止いたします。",
            "ans": "につき",
            "explain": "Danh từ lý do + につき trong thông báo công cộng/công văn."
          },
          {
            "q": "Cụm bày tỏ vinh dự cao nhất trong bài phát biểu ('vinh hạnh tột cùng'): 本日はお招きいただき、光栄 ______ 至りです。",
            "ans": "の",
            "explain": "光栄の至り / 恐縮の至り / 感激の至り."
          },
          {
            "q": "Khẳng định người phù hợp duy nhất ('ngoài người này ra không còn ai khác'): 次期リーダーは彼 ______ ほかにいない。",
            "ans": "をおいて",
            "explain": "N + をおいてほかに(は)ない = ngoài N ra không còn ai/cái gì khác."
          }
        ]
      },
      {
        "id": "ja_keigo_04_philosophical_critique",
        "tierId": "ja_keigo_mastery",
        "title": "Cú Pháp Phê Bình Triết Học & Tạp Chí Học Thuật Nhật Bản (〜たるもの • 〜と言わず〜と言わず • 〜ないものでもない)",
        "tag": "Hàn lâm Bậc 6",
        "formula": "Danh từ vai trò + たるもの (đã là bậc...) | 〜ないものでもない / 〜ないこともない (cũng không hẳn là không thể) | 〜てやまない (luôn cầu chúc/mong mỏi không ngừng)",
        "usageVi": "Thấu hiểu sắc thái lập luận vòng vo tinh tế (婉曲表現) và chuẩn mực đạo đức nghề nghiệp trong tiểu luận học thuật Nhật Bản.",
        "examples": [
          {
            "target": "教育者たるもの、常に自ら学び続ける姿勢を忘れてはならない。",
            "vi": "Đã là nhà giáo dục thì không bao giờ được quên tư thế luôn tự mình học hỏi không ngừng."
          },
          {
            "target": "皆様のご健勝とさらなるご活躍を心よりお祈りしてやみません。",
            "vi": "Từ tận đáy lòng, tôi luôn cầu chúc không ngừng cho sức khỏe và sự thành công rực rỡ hơn nữa của Quý vị."
          }
        ],
        "wrongExample": "この新しい時計たるもの、非常に正確だ。",
        "rightExample": "一国の指導者たるもの、長期的な視野を持つべきだ。",
        "mistakeVi": "Dùng 〜たるもの cho đồ vật hoặc danh từ không mang tư cách/bổn phận xã hội (SAI: 'スマートフォンたるもの...' → chỉ dùng cho vai trò chuẩn mực như 医師たるもの, リーダーたるもの!).",
        "drills": [
          {
            "q": "Chuẩn mực đạo đức nghề nghiệp ('Đã là bậc thầy thuốc...'): 医師 ______ もの、患者の命を最優先に考えるべきだ。",
            "ans": "たる",
            "explain": "Danh từ chỉ danh phận/chức trách cao quý + たるもの."
          },
          {
            "q": "Lời chúc kết thúc diễn văn trang trọng ('luôn mong mỏi/cầu chúc không ngừng' — 願う): 両国の友好が永遠に続くことを願って ______。",
            "ans": "やみません",
            "explain": "Vて + やまない / やみません (luôn mong mỏi khôn nguôi)."
          },
          {
            "q": "Phủ định kép dè dặt tinh tế ('nếu điều kiện phù hợp thì cũng không phải là không thể thương lượng'): 条件次第では検討し______ものでもない。",
            "ans": "ない",
            "explain": "Vない + ものでもない / こともない = cũng không hẳn là không thể..."
          }
        ]
      }
    ]
  }
};

  // Verified English Phrasal Verb roots so nouns/pronouns like "country in", "here in", "it out" are NEVER misclassified
  const VALID_PHRASAL_VERB_STEMS = new Set([
    'ask', 'back', 'blow', 'break', 'bring', 'build', 'burn', 'call', 'calm', 'carry', 'catch', 'check',
    'cheer', 'clean', 'clear', 'close', 'come', 'count', 'cross', 'cut', 'deal', 'die', 'do', 'draw',
    'dress', 'drop', 'eat', 'end', 'fall', 'figure', 'fill', 'find', 'focus', 'follow', 'get', 'give',
    'go', 'grow', 'hand', 'hang', 'head', 'help', 'hold', 'hurry', 'keep', 'kick', 'knock', 'lay',
    'lead', 'leave', 'let', 'lie', 'light', 'line', 'live', 'lock', 'log', 'look', 'make', 'mix',
    'move', 'open', 'pack', 'pass', 'pay', 'pick', 'play', 'point', 'pull', 'push', 'put', 'read',
    'rely', 'reach', 'ring', 'roll', 'run', 'save', 'see', 'send', 'set', 'settle', 'show', 'shut',
    'sign', 'sit', 'slow', 'sort', 'speak', 'speed', 'split', 'stand', 'start', 'stay', 'step', 'stick',
    'stop', 'sum', 'switch', 'take', 'talk', 'tear', 'think', 'throw', 'tidy', 'track', 'try', 'turn',
    'use', 'wait', 'wake', 'walk', 'warm', 'wash', 'watch', 'wear', 'wind', 'wipe', 'work', 'wrap', 'write'
  ]);

  const PHRASAL_PARTICLES_SET = new Set([
    'up', 'down', 'out', 'in', 'on', 'off', 'away', 'back', 'over', 'through',
    'into', 'across', 'along', 'apart', 'around', 'forward', 'aside', 'by'
  ]);

  const FIXED_PREPOSITION_MAP = {
    depend: 'depend on + N/V-ing (phụ thuộc vào)',
    rely: 'rely on + N/V-ing (dựa vào, tin cậy)',
    focus: 'focus on + N/V-ing (tập trung vào)',
    concentrate: 'concentrate on + N/V-ing (tập trung vào)',
    insist: 'insist on + N/V-ing (khăng khăng)',
    interested: 'be interested in + N/V-ing (quan tâm tới)',
    responsible: 'be responsible for + N/V-ing (chịu trách nhiệm về)',
    capable: 'be capable of + N/V-ing (có khả năng)',
    aware: 'be aware of + N (nhận thức về)',
    afraid: 'be afraid of + N/V-ing (sợ điều gì)',
    proud: 'be proud of + N/V-ing (tự hào về)',
    famous: 'be famous for + N (nổi tiếng vì)',
    similar: 'be similar to + N (tương tự với)',
    different: 'be different from + N (khác với)',
    listen: 'listen to + N (lắng nghe — bắt buộc có giới từ "to")',
    belong: 'belong to + sb/sth (thuộc về)',
    apologize: 'apologize to sb for sth/V-ing (xin lỗi ai về việc gì)',
    explain: 'explain sth to sb (giải thích điều gì cho ai)',
    participate: 'participate in + N/V-ing (tham gia vào)',
    contribute: 'contribute to + N/V-ing (đóng góp vào — "to" là giới từ)',
    look: 'look at (nhìn) • look for (tìm kiếm) • look forward to + V-ing (mong đợi)',
    order: 'order + [món ăn/hàng hóa] (không có "for") • place an order for sth (đặt đơn hàng)',
    visit: 'visit + [địa điểm/người] (ngoại động từ, không dùng giới từ "to" phía sau)',
    discuss: 'discuss + [vấn đề] (ngoại động từ, không dùng "about" phía sau)',
    ask: 'ask for sth (xin/gọi món) • ask sb to V (nhờ/yêu cầu ai làm gì)',
    pay: 'pay for sth (trả tiền cho món đồ) • pay by card / in cash (thanh toán bằng thẻ/tiền mặt)'
  };

  const CONTRACTION_NOTES = {
    "i'd": 'Dạng rút gọn của "I would" (theo sau là V nguyên mẫu: I\'d like = I would like) hoặc "I had" (theo sau là V3/ed).',
    "we'd": 'Dạng rút gọn của "we would" (+ V nguyên mẫu, diễn đạt mong muốn lịch sự) hoặc "we had" (+ V3/ed).',
    "you'd": 'Dạng rút gọn của "you would" hoặc "you had".',
    "he'd": 'Dạng rút gọn của "he would" hoặc "he had".',
    "she'd": 'Dạng rút gọn của "she would" hoặc "she had".',
    "they'd": 'Dạng rút gọn của "they would" hoặc "they had".',
    "you're": 'Dạng rút gọn của "you are" (Chủ ngữ "you" + động từ to be "are", thường đi với V-ing ở thì Hiện tại tiếp diễn).',
    "we're": 'Dạng rút gọn của "we are".',
    "they're": 'Dạng rút gọn của "they are".',
    "i'm": 'Dạng rút gọn của "I am".',
    "it's": 'Dạng rút gọn của "it is" hoặc "it has" (khác với tính từ sở hữu "its" không có dấu nháy).',
    "don't": 'Trợ động từ phủ định hiện tại đơn "do not" + V nguyên mẫu.',
    "doesn't": 'Trợ động từ phủ định ngôi thứ 3 số ít "does not" + V nguyên mẫu.',
    "didn't": 'Trợ động từ phủ định quá khứ đơn "did not" + V nguyên mẫu.',
    "can't": 'Động từ khuyết thiếu phủ định "cannot" + V nguyên mẫu.',
    "won't": 'Trợ động từ phủ định tương lai đơn "will not" + V nguyên mẫu.'
  };

  function isGenuinePhrasalVerb(w1Raw, w2Raw) {
    const w1 = String(w1Raw || '').toLowerCase().replace(/[^a-z']/g, '');
    const w2 = String(w2Raw || '').toLowerCase().replace(/[^a-z]/g, '');
    if (!w1 || !w2 || !PHRASAL_PARTICLES_SET.has(w2)) return false;
    const lem = root.TeleCore?.LemmaQuiz?.resolveEnglishLemma
      ? root.TeleCore.LemmaQuiz.resolveEnglishLemma(w1).lemma
      : w1.replace(/(ing|ed|es|s)$/i, '');
    return VALID_PHRASAL_VERB_STEMS.has(w1) || VALID_PHRASAL_VERB_STEMS.has(lem);
  }

  // Strictly analyzes ONLY `selectedText` (using `contextSentence` solely to detect syntactic role)
  function analyzeSelectionGrammarLocally(selectedText, contextSentence = '') {
    if (selectedText && typeof selectedText === 'object') {
      contextSentence = selectedText.contextSentence || selectedText.context || '';
      selectedText = selectedText.selectedText || selectedText.text || '';
    }
    const cleanSel = String(selectedText || '').replace(/\s+/g, ' ').trim();
    const cleanCtx = String(contextSentence || cleanSel).replace(/\s+/g, ' ').trim();
    const normLangFn = root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
    const detectedOrActive = (() => {
      if (/[぀-ヿ]/.test(cleanSel)) return 'ja';
      if (/[가-힯]/.test(cleanSel)) return 'ko';
      if (/[一-鿿]/.test(cleanSel)) return 'zh';
      if (/[äöüßÄÖÜ]/.test(cleanSel)) return 'de';
      return '';
    })();
    if (detectedOrActive === 'zh') {
      const notes = [];
      let formula = 'Chủ ngữ (S) + [Thời gian / 在 + Địa điểm] + Động từ (V) + Tân ngữ (O)';
      if (/不但[\s\S]*而且/.test(cleanSel)) { formula = '不但 A，而且 B'; notes.push('Cấu trúc câu phức tăng tiến «不但…而且…» (không những... mà còn...).'); }
      if (/虽然[\s\S]*(但是|可是)/.test(cleanSel)) { formula = '虽然 A，但是 B'; notes.push('Cấu trúc câu phức chuyển ngoặt nhượng bộ «虽然…但是…» (mặc dù... nhưng...).'); }
      if (/无论[\s\S]*都/.test(cleanSel)) { formula = '无论 A，都 B'; notes.push('Cấu trúc điều kiện vô điều kiện «无论…都…» (bất luận... đều...).'); }
      if (/把/.test(cleanSel)) { formula = 'S + 把 + Tân ngữ xác định + V + Thành phần khác'; notes.push('Câu xử lý chữ «把»: đưa tân ngữ lên trước động từ để nhấn mạnh kết quả/sự thay đổi.'); }
      if (/被/.test(cleanSel)) { formula = 'Chủ thể chịu tác động + 被 (+ Tác nhân) + V + Bổ ngữ'; notes.push('Câu bị động chữ «被»: nhấn mạnh đối tượng chịu tác động và kết quả.'); }
      if (/比/.test(cleanSel)) { formula = 'A + 比 + B + Tính từ (+ 得多 / 一点儿)'; notes.push('Câu so sánh hơn chữ «比» (lưu ý không dùng 很 trước tính từ).'); }
      if (/[了过着]/.test(cleanSel)) { notes.push('Có trợ từ động thái (了 hoàn thành/thay đổi, 过 trải nghiệm, hoặc 着 duy trì trạng thái).'); }
      if (notes.length === 0) notes.push('Câu/cụm tiếng Trung tuân thủ trật tự định ngữ đứng trước danh từ (Định ngữ + 的 + Trung tâm ngữ) và trạng ngữ đứng trước động từ.');
      return { scope: 'selection', focusTarget: cleanSel, sentenceType: `Phân tích cấu trúc Tiếng Trung: «${cleanSel}»`, structureFormula: formula, grammarNotes: notes, chunks: [] };
    }
    if (detectedOrActive === 'ko') {
      const notes = [];
      let formula = 'Chủ ngữ (은/는, 이/가) + Thời gian + Địa điểm (에/에서) + Tân ngữ (을/를) + Động/Tính từ cuối câu';
      if (/기 때문에/.test(cleanSel)) { formula = 'V/A-기 때문에'; notes.push('Cấu trúc nêu nguyên nhân khách quan «-기 때문에» (vì / bởi vì).'); }
      if (/덕분에/.test(cleanSel)) { formula = 'V-(으)ㄴ 덕분에 / N 덕분에'; notes.push('Biểu đạt nguyên nhân mang kết quả tích cực đáng trân trọng «덕분에» (nhờ vào...).'); }
      if (/(어요|아요|해요|습니다|ㅂ니다)/.test(cleanSel)) { notes.push('Vị ngữ chia ở đuôi câu lịch sự chuẩn mực trong giao tiếp tiếng Hàn.'); }
      if (/(은|는|이|가|을|를|에서)/.test(cleanSel)) { notes.push('Các tiểu từ gắn sau danh từ định vị rõ Chủ đề (은/는), Chủ ngữ (이/가), Tân ngữ (을/를) và Nơi hành động (에서).'); }
      if (notes.length === 0) notes.push('Cấu trúc tiếng Hàn đặt động từ/tính từ chốt ở cuối câu (SOV) và mệnh đề định ngữ luôn đứng trước danh từ.');
      return { scope: 'selection', focusTarget: cleanSel, sentenceType: `Phân tích cấu trúc Tiếng Hàn: «${cleanSel}»`, structureFormula: formula, grammarNotes: notes, chunks: [] };
    }
    if (detectedOrActive === 'de') {
      const notes = [];
      let formula = 'Hauptsatz: Vị trí 2 là Động từ chia (V2) | Nebensatz: Động từ chia ở cuối mệnh đề';
      if (/(weil|dass|obwohl|wenn|während)/i.test(cleanSel)) { formula = '…, weil/obwohl/dass + S + … + Verb (am Ende)'; notes.push('Có liên từ phụ thuộc (Nebensatz) đẩy động từ chia xuống cuối mệnh đề phụ.'); }
      if (/(der|die|das|den|dem|des|einen|einem|einer)/i.test(cleanSel)) { notes.push('Mạo từ biến đổi theo Giống (der/die/das) và Cách (Nominativ / Akkusativ / Dativ / Genitiv).'); }
      if (notes.length === 0) notes.push('Cấu trúc tiếng Đức viết hoa mọi danh từ và giữ khung câu Satzklammer chặt chẽ.');
      return { scope: 'selection', focusTarget: cleanSel, sentenceType: `Phân tích cấu trúc Tiếng Đức: «${cleanSel}»`, structureFormula: formula, grammarNotes: notes, chunks: [] };
    }
    if (detectedOrActive === 'ja') {
      const notes = [];
      let formula = 'Chủ đề (は) + Thời gian (に) + Địa điểm (で/に) + Tân ngữ (を) + Vị ngữ cuối câu (です/ます)';
      if (/ようになる|ようになりました/.test(cleanSel)) { formula = 'V(khả năng / ない) + ようになる'; notes.push('Mẫu câu «〜ようになる» diễn tả sự thay đổi năng lực hoặc thói quen theo thời gian.'); }
      if (/なければなりません|なきゃ/.test(cleanSel)) { formula = 'V-なければならない'; notes.push('Mẫu câu biểu thị nghĩa vụ/bắt buộc phải làm việc gì.'); }
      if (/ざるを得ない/.test(cleanSel)) { formula = 'V-ない(bỏ ない) + ざるを得ない'; notes.push('Cấu trúc N2 trang trọng «〜ざるを得ない»: đành buộc phải làm dù không muốn.'); }
      if (/(ます|ました|ません|です)/.test(cleanSel)) { notes.push('Câu chia ở thể lịch sự chuẩn mực (丁寧語 です/ます).'); }
      if (notes.length === 0) notes.push('Cấu trúc tiếng Nhật theo trật tự SOV, dùng trợ từ (は, が, を, に, で) gắn sau danh từ để xác định quan hệ ngữ pháp.');
      return { scope: 'selection', focusTarget: cleanSel, sentenceType: `Phân tích cấu trúc Tiếng Nhật: «${cleanSel}»`, structureFormula: formula, grammarNotes: notes, chunks: [] };
    }

    const words = cleanSel.split(/\s+/).filter(Boolean);
    const lowerSel = cleanSel.toLowerCase();

    const lemmatizer = root.TeleCore?.LemmaQuiz?.resolveEnglishLemma;
    const firstLemmaObj = lemmatizer
      ? lemmatizer(words[0] || '')
      : { raw: words[0] || '', clean: lowerSel, lemma: lowerSel, isInflected: false, inflectionTypeVi: '' };

    const grammarNotes = [];
    const chunks = [];
    let headlineVi = '';
    let structureFormula = '';

    // Locate immediate neighbors in contextSentence to determine syntactic role accurately
    let prevToken = '';
    let nextToken = '';
    if (cleanCtx && cleanCtx.length > cleanSel.length) {
      const esc = cleanSel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const m = cleanCtx.match(new RegExp(`(?:^|\\s)([A-Za-z']+)?[^A-Za-z']*?(${esc})[^A-Za-z']*?([A-Za-z']+)?(?=\\s|[.,!?;:]|$)`, 'i'));
      if (m) {
        prevToken = (m[1] || '').toLowerCase();
        nextToken = (m[3] || '').toLowerCase();
      }
    }

    // 1. Single-word focused grammar analysis
    if (words.length === 1) {
      const wLow = lowerSel.replace(/^[^a-z']+|[^a-z']+$/g, '');
      const baseLemma = firstLemmaObj.lemma || wLow;

      if (CONTRACTION_NOTES[wLow]) {
        headlineVi = `Cấu trúc rút gọn (Contraction): «${cleanSel}»`;
        grammarNotes.push(CONTRACTION_NOTES[wLow]);
      }

      // Determine exact contextual POS & role
      const afterDeterminer = /^(a|an|the|this|that|these|those|my|your|his|her|its|our|their|some|any|each|every|no)$/.test(prevToken);
      const afterAuxBe = /^(am|is|are|was|were|be|been)$/.test(prevToken);
      const afterAuxHave = /^(have|has|had)$/.test(prevToken);
      const afterModalOrTo = /^(to|can|could|will|would|should|must|may|might|do|does|did|don't|doesn't|didn't)$/.test(prevToken);
      const afterSubjectPron = /^(i|you|he|she|it|we|they|who)$/.test(prevToken);
      const beforeDetOrObj = /^(a|an|the|my|your|his|her|our|their|this|that|him|them|me|us|it)$/.test(nextToken);

      if (wLow.endsWith('ing') && afterAuxBe) {
        headlineVi = headlineVi || `Động từ phân từ hiện tại (V-ing): «${cleanSel}» (gốc: ${baseLemma})`;
        grammarNotes.push(`Kết hợp với động từ to be «${prevToken}» phía trước tạo thành thì Tiếp diễn (${prevToken} + ${cleanSel}), diễn tả hành động đang diễn ra.`);
      } else if (wLow.endsWith('ing') && /^(in|on|at|for|of|with|without|by|about|from|after|before|to)$/.test(prevToken)) {
        headlineVi = headlineVi || `Danh động từ (Gerund V-ing): «${cleanSel}» (gốc: ${baseLemma})`;
        grammarNotes.push(`Đứng ngay sau giới từ «${prevToken}» nên động từ «${baseLemma}» bắt buộc chia dạng V-ing.`);
      } else if ((afterSubjectPron || (wLow.endsWith('s') && beforeDetOrObj && firstLemmaObj.isInflected)) && !afterDeterminer) {
        headlineVi = headlineVi || `Động từ vị ngữ trong câu: «${cleanSel}»${baseLemma !== wLow ? ` (nguyên mẫu: ${baseLemma})` : ''}`;
        if (firstLemmaObj.isInflected && firstLemmaObj.inflectionTypeVi) {
          grammarNotes.push(`Dạng chia từ: ${firstLemmaObj.inflectionTypeVi} của động từ gốc «${baseLemma}».`);
        }
        if (beforeDetOrObj) {
          grammarNotes.push(`Vai trò trong câu: Ngoại động từ làm vị ngữ, tác động trực tiếp lên tân ngữ theo sau («${nextToken}...»).`);
        } else {
          grammarNotes.push(`Vai trò trong câu: Động từ chính nối trực tiếp với chủ ngữ phía trước.`);
        }
      } else if (afterModalOrTo) {
        headlineVi = headlineVi || `Động từ nguyên mẫu: «${cleanSel}»`;
        grammarNotes.push(
          prevToken === 'to'
            ? `Đứng sau «to» tạo cụm động từ nguyên mẫu có "to" (to + ${cleanSel}).`
            : `Đứng sau trợ động từ / động từ khuyết thiếu «${prevToken}» nên giữ ở dạng nguyên mẫu không chia.`
        );
      } else if (afterAuxHave) {
        headlineVi = headlineVi || `Quá khứ phân từ (V3/ed): «${cleanSel}» (gốc: ${baseLemma})`;
        grammarNotes.push(`Đi sau trợ động từ «${prevToken}» tạo cấu trúc thì Hoàn thành (${prevToken} + V3/ed).`);
      } else if (afterDeterminer) {
        const isAdjPos = nextToken && !/^(of|in|on|at|for|to|with|by|from|and|or|but|is|was|are|were|that|which|who)$/.test(nextToken);
        if (isAdjPos) {
          headlineVi = headlineVi || `Tính từ / Bổ ngữ danh từ: «${cleanSel}»`;
          grammarNotes.push(`Đứng sau từ hạn định «${prevToken}» và trước «${nextToken}» để bổ nghĩa trực tiếp cho danh từ.`);
        } else {
          headlineVi = headlineVi || `Danh từ hạt nhân: «${cleanSel}»${baseLemma !== wLow ? ` (số ít: ${baseLemma})` : ''}`;
          grammarNotes.push(`Đứng sau từ hạn định «${prevToken}», đóng vai trò hạt nhân của cụm danh từ.`);
        }
      } else if (wLow.endsWith('ly') && wLow.length > 4) {
        headlineVi = headlineVi || `Trạng từ (Adverb -ly): «${cleanSel}»`;
        grammarNotes.push(`Trạng từ đuôi "-ly" dùng để bổ nghĩa mức độ/cách thức cho động từ hoặc tính từ đi kèm.`);
      } else {
        headlineVi = headlineVi || `Phân tích từ «${cleanSel}»${firstLemmaObj.isInflected ? ` (từ gốc: ${baseLemma})` : ''}`;
        if (firstLemmaObj.isInflected && firstLemmaObj.inflectionTypeVi) {
          grammarNotes.push(`Hình thái từ: ${firstLemmaObj.inflectionTypeVi} của «${baseLemma}».`);
        } else {
          grammarNotes.push(`Từ nguyên mẫu «${baseLemma}» đặt trong ngữ cảnh hiện tại.`);
        }
      }

      if (FIXED_PREPOSITION_MAP[baseLemma]) {
        structureFormula = FIXED_PREPOSITION_MAP[baseLemma];
        grammarNotes.push(`Cấu trúc & giới từ đi kèm: ${FIXED_PREPOSITION_MAP[baseLemma]}.`);
      }

      // Check if this single word forms a phrasal verb with immediate next/prev particle in context
      if (nextToken && isGenuinePhrasalVerb(wLow, nextToken)) {
        chunks.push({ phrase: `${cleanSel} ${nextToken}`, tag: 'Phrasal Verb trong câu', cefr: 'B1' });
      } else if (prevToken && isGenuinePhrasalVerb(prevToken, wLow)) {
        chunks.push({ phrase: `${prevToken} ${cleanSel}`, tag: 'Phrasal Verb trong câu', cefr: 'B1' });
      }
    } else {
      // 2. Short phrase / multi-word selection (2+ words): analyze ONLY the selected phrase!
      headlineVi = `Cấu trúc cụm từ được chọn: «${cleanSel}»`;

      for (const tok of words) {
        const lowT = tok.toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
        if (CONTRACTION_NOTES[lowT]) {
          grammarNotes.push(`«${tok}»: ${CONTRACTION_NOTES[lowT]}`);
        }
      }

      if (/\bwould\s+(love|like|prefer)\s+to\s+[a-z]+/i.test(cleanSel) || /\b'd\s+(love|like|prefer)\s+to\s+[a-z]+/i.test(cleanSel)) {
        structureFormula = "S + would ('d) love / like + to V nguyên mẫu";
        grammarNotes.push('Cấu trúc «would love/like + to V» dùng để bày tỏ mong muốn hoặc lời mời một cách lịch sự, tự nhiên hơn "want to".');
      }
      if (/\b(where|what|how|why|when|who|whether|if)\s+[a-z']+\s+(am|is|are|was|were|have|has|can|will|'re|'ve|'ll|[a-z]+)/i.test(cleanSel)) {
        grammarNotes.push('Mệnh đề danh từ gián tiếp (Embedded Wh-Clause): giữ nguyên trật tự khẳng định «Từ để hỏi + S + V» (KHÔNG đảo trợ động từ như câu hỏi trực tiếp).');
      }
      if (/\b(am|is|are|was|were|'m|'re|'s)\s+[a-z]+ing\b/i.test(cleanSel)) {
        grammarNotes.push('Cấu trúc Tiếp diễn (be + V-ing) diễn tả hành động đang diễn ra quanh thời điểm nói.');
      }
      if (/\b(have|has|had|'ve)\s+(been\s+)?[a-z]+(ed|en|wn|nt|pt)\b/i.test(cleanSel)) {
        grammarNotes.push('Cấu trúc Hoàn thành (have/has/had + V3/ed) nhấn mạnh kết quả hoặc quá trình tích lũy.');
      }
      if (/\bto\s+[a-z]{3,}\b/i.test(cleanSel) && !/\blook forward to\b|\bused to\b/i.test(cleanSel)) {
        grammarNotes.push('Cấu trúc động từ nguyên mẫu có "to" (to-infinitive) bổ nghĩa mục đích hoặc làm tân ngữ cho động từ đứng trước.');
      }

      // Detect genuine phrasal verbs strictly INSIDE `cleanSel`
      for (let i = 0; i < words.length - 1; i++) {
        const w1 = words[i].replace(/[^\p{L}']/gu, '');
        const w2 = words[i + 1].replace(/[^\p{L}]/gu, '');
        if (isGenuinePhrasalVerb(w1, w2)) {
          const cand = `${w1} ${w2}`;
          if (!chunks.some((c) => c.phrase.toLowerCase() === cand.toLowerCase())) {
            chunks.push({ phrase: cand, tag: 'Phrasal Verb', cefr: 'B1' });
          }
        }
      }

      // Check fixed preposition rules for stems inside the phrase
      for (const tok of words) {
        const stem = lemmatizer ? lemmatizer(tok).lemma : tok.toLowerCase();
        if (FIXED_PREPOSITION_MAP[stem] && !structureFormula) {
          structureFormula = FIXED_PREPOSITION_MAP[stem];
          grammarNotes.push(`Quy tắc đi kèm của «${stem}»: ${FIXED_PREPOSITION_MAP[stem]}.`);
          break;
        }
      }

      if (grammarNotes.length === 0) {
        if (words.length <= 4 && isGenuinePhrasalVerb(words[0], words[1])) {
          structureFormula = `${firstLemmaObj.lemma || words[0].toLowerCase()} + ${words.slice(1).join(' ')}`;
          grammarNotes.push(`Cụm động từ (Phrasal Verb): kết hợp động từ «${firstLemmaObj.lemma || words[0]}» và tiểu từ «${words[1]}» tạo nét nghĩa giao tiếp tự nhiên.`);
        } else {
          grammarNotes.push(`Cụm từ gồm ${words.length} từ đóng vai trò một đơn vị ngữ nghĩa trực tiếp trong câu.`);
        }
      }
    }

    return {
      scope: 'selection',
      focusTarget: cleanSel,
      sentenceType: headlineVi,
      structureFormula,
      grammarNotes,
      chunks: chunks.slice(0, 4)
    };
  }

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

  // ============================================================================
  // PHÂN HỆ 4: ENRICH 7-BLOCK PEDAGOGY & COMMITTED OUTPUT GRAMMAR CONTROLLER
  // ============================================================================
  const MASTERY_STORAGE_KEY = 'teleGrammarMasteryV1';
  const TOPIC_DEADLINE_MS = 72 * 60 * 60 * 1000;       // 72 hours per topic
  const TIER_DEADLINE_MS = 25 * 24 * 60 * 60 * 1000;   // 25 days per proficiency tier
  const PERIODIC_RECALL_MS = 3 * 24 * 60 * 60 * 1000;  // 3 days periodic recall

  // Curated wrong-vs-right pairs & 5-second mnemonics for high-frequency topics, plus smart language-aware enricher for all 60 topics
  const TOPIC_PEDAGOGY_EXTRAS = {
    en_a1_present_simple: {
      essence10s: 'Dùng khi nói về một "vòng lặp ổn định" (thói quen lặp đi lặp lại, lịch tàu xe cố định) hoặc một sự thật không đổi theo thời gian.',
      mnemonic5s: 'I / You / We / They giữ nguyên V — He / She / It nhớ thêm s/es; hỏi & phủ định gọi ngay Do / Does về đưa V lại nguyên hình!',
      wrongEx: 'She is work in a bank and she don\'t drink coffee.',
      rightEx: 'She works in a bank and she doesn\'t drink coffee.',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'The last metro train leaves at 11:30 PM every night.', vi: 'Chuyến tàu điện cuối cùng rời ga lúc 11:30 mỗi đêm.' },
      extraDrill: { q: 'Water ______ (boil) at 100 degrees Celsius.', ans: 'boils', explain: 'Chân lý khoa học + danh từ không đếm được "Water" chia số ít → boils.' }
    },
    en_a1_present_cont: {
      essence10s: 'Chụp lại một "khung hình đang chuyển động" ngay khoảnh khắc nói hoặc một kế hoạch cá nhân đã chốt giờ/địa điểm.',
      mnemonic5s: 'Đủ bộ đôi "to be (am/is/are) + V-ing" mới thành Tiếp diễn; gặp động từ chỉ cảm xúc/nhận thức (know, want, need) thì đứng yên không thêm -ing!',
      wrongEx: 'I am knowing the answer right now.',
      rightEx: 'I know the answer right now.',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'Hold on, I am sharing my screen with everyone now.', vi: 'Chờ chút nhé, mình đang chia sẻ màn hình với mọi người ngay đây.' },
      extraDrill: { q: 'Listen! Someone ______ (knock) on the front door.', ans: 'is knocking', explain: 'Dấu hiệu "Listen!" + đại từ bất định "Someone" chia số ít → is knocking.' }
    },
    en_a1_there_modals: {
      essence10s: 'Dùng "There is/are" để mở đầu giới thiệu sự xuất hiện của vật/người tại một nơi chốn; dùng "can/should" gắn sắc thái khả năng hoặc lời khuyên trực tiếp trước V nguyên mẫu.',
      mnemonic5s: 'Đầu câu tiếng Việt có chữ "Có..." ở nơi nào → gọi "There is/are" (cấm gọi Have!); sau Can / Should / Must động từ luôn nguyên vẹn!',
      wrongEx: 'Have many students in the library today, so you should to arrive early.',
      rightEx: 'There are many students in the library today, so you should arrive early.',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'There is a power outlet right under your desk — you can plug in there.', vi: 'Có ổ cắm điện ngay dưới bàn của bạn đấy — bạn có thể cắm sạc ở đó.' },
      extraDrill: { q: '______ there enough time to review the slides before 2 PM?', ans: 'Is', explain: '"time" không đếm được → đảo Is lên trước there.' }
    },
    zh_hsk1_svo_time_place: {
      essence10s: 'Tiếng Trung sắp xếp câu theo nguyên tắc "Bối cảnh trước — Hành động sau": Ai + Khi nào + Ở đâu + Làm gì!',
      mnemonic5s: 'Người + Thời gian + 在 (Ở đâu) + Động từ: Cứ nhớ "xếp xong thời gian và địa điểm rồi mới được ra tay hành động"!',
      wrongEx: '我学习汉语在图书馆每天早上。',
      rightEx: '我每天早上在图书馆学习汉语。',
      extraScenario: { role: 'Phản xạ bản xứ', target: '我们明天下午两点在公司会议室见面。', vi: 'Hai giờ chiều mai chúng ta gặp nhau ở phòng họp công ty nhé.' },
      extraDrill: { q: 'Điền cụm địa điểm đúng chỗ: 爸爸每天晚上 ______ 看新闻。(ở nhà = 在家)', ans: '在家', explain: 'Cụm địa điểm 在家 bắt buộc đặt trước động từ 看新闻.' }
    },
    ko_t1_sov_endings: {
      essence10s: 'Tiếng Hàn là ngôn ngữ "Động từ chốt sổ cuối câu (S-O-V)": Chủ ngữ mở đầu, tân ngữ ở giữa, và động từ/tính từ đã chia đuôi lịch sự luôn đứng cuối cùng.',
      mnemonic5s: 'Nguyên âm sáng ㅏ / ㅗ đi với -아요; tất cả nguyên âm còn lại đi với -어요; 하다 luôn biến hình thành 해요!',
      wrongEx: '저는 마셔요 커피를 매일 아침.',
      rightEx: '저는 매일 아침 커피를 마셔요.',
      extraScenario: { role: 'Phản xạ bản xứ', target: '저는 주말마다 공원에서 자전거를 타요.', vi: 'Cứ mỗi cuối tuần tôi lại đạp xe ở công viên.' },
      extraDrill: { q: 'Chia đuôi lịch sự thân mật (-아요/어요) của 공부하다: 매일 한국어를 ______.', ans: '공부해요', explain: 'Động từ đuôi 하다 luôn chia thành 해요 → 공부해요.' }
    },
    de_a1_gender_v2: {
      essence10s: 'Trái tim của câu trần thuật tiếng Đức là quy tắc V2: Dù bạn đưa Thời gian hay Nơi chốn lên đầu câu, Động từ đã chia BẮT BUỘC đóng đinh ở Vị trí số 2!',
      mnemonic5s: 'Động từ là "ngôi sao vị trí số 2" — hễ đẩy trạng ngữ lên số 1 thì Chủ ngữ phải lùi ngay ra số 3 nhường ghế cho Động từ!',
      wrongEx: 'Jeden Morgen ich trinke eine Tasse Kaffee.',
      rightEx: 'Jeden Morgen trinke ich eine Tasse Kaffee.',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'Heute Nachmittag arbeiten wir gemeinsam im Büro.', vi: 'Chiều nay chúng tôi làm việc cùng nhau tại văn phòng.' },
      extraDrill: { q: 'Đặt đúng động từ V2 + chủ ngữ: Am Wochenende ______ (fahren / wir) nach Berlin.', ans: 'fahren wir', explain: 'Am Wochenende ở vị trí 1 → động từ fahren đứng vị trí 2 rồi mới đến chủ ngữ wir.' }
    },
    ja_n5_desu_particles1: {
      essence10s: 'Trong tiếng Nhật, các Trợ từ (は・の・も・を・に・で) đi NGAY SAU danh từ như những chiếc "nhãn dán vai trò" để báo cho người nghe biết từ đó là Chủ đề, Sở hữu hay Tân ngữ.',
      mnemonic5s: 'Danh từ đi trước, Trợ từ khóa đuôi — は nêu chủ đề (đọc là WA), の nối "của" ngược từ lớn tới nhỏ, です lịch sự chốt cuối câu!',
      wrongEx: '私のはベトナムの留学生です。',
      rightEx: '私はベトナムの留学生です。',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'こちらは私の同僚の田中さんです。', vi: 'Vị này là anh Tanaka, đồng nghiệp của tôi.' },
      extraDrill: { q: 'Điền trợ từ sở hữu nối hai danh từ: これは日本語 ______ 辞書です。', ans: 'の', explain: 'Danh từ 1 + の + Danh từ 2 (từ điển tiếng Nhật).' }
    }
  };

  function enrichTopicTo7Blocks(tp, langId) {
    const ex = TOPIC_PEDAGOGY_EXTRAS[tp.id] || {};
    const essence10s = tp.essence10s || ex.essence10s || tp.usageVi || '';

    // Build 5-second mnemonic tailored to the topic formula & mistake warning
    let mnemonic5s = tp.mnemonic5s || ex.mnemonic5s || '';
    if (!mnemonic5s) {
      const shortFormula = String(tp.formula || '').split('|')[0].trim();
      mnemonic5s = `Khóa chặt khung «${shortFormula}» — kiểm tra ngay dấu hiệu ngữ cảnh trước khi đặt bút để không mắc bẫy chuyển ngữ từng từ từ tiếng Việt!`;
    }

    // Build 3 distinct real-world scenarios (Đời sống, Công việc/Học tập, Phản xạ bản xứ)
    const baseEx = Array.isArray(tp.examples) ? tp.examples : [];
    const fallbackThird = ex.extraScenario || (tp.drills?.[0]
      ? {
          role: 'Phản xạ thực chiến',
          target: String(tp.drills[0].q || '').replace(/_{2,}\s*(\([^)]*\))?/, tp.drills[0].ans || '').replace(/^[^:]+:\s*/, '').trim(),
          vi: tp.drills[0].explain || 'Ứng dụng trực tiếp cấu trúc trong phản xạ giao tiếp.'
        }
      : { role: 'Phản xạ bản xứ', target: baseEx[0]?.target || '', vi: baseEx[0]?.vi || '' });

    const scenarios = [
      { role: '🏡 Tình huống 1 · Đời sống thường nhật', target: baseEx[0]?.target || '', vi: baseEx[0]?.vi || '' },
      { role: '💼 Tình huống 2 · Công việc & Học tập', target: baseEx[1]?.target || baseEx[0]?.target || '', vi: baseEx[1]?.vi || baseEx[0]?.vi || '' },
      { role: `⚡ Tình huống 3 · ${fallbackThird.role || 'Phản xạ bản xứ'}`, target: fallbackThird.target, vi: fallbackThird.vi }
    ].filter((s) => s.target);

    // Extract concrete Wrong vs Right pair from mistakeVi or curated extras
    let wrongEx = tp.wrongExample || ex.wrongEx || '';
    let rightEx = tp.rightExample || ex.rightEx || '';
    if (!wrongEx || !rightEx) {
      const mStr = String(tp.mistakeVi || '');
      const saiMatch = mStr.match(/SAI:\s*["“„「]?([^"”‟」→)]+)["”‟」]?/i);
      const dungMatch = mStr.match(/ĐÚNG:\s*["“„「]?([^"”‟」)]+)["”‟」]?/i);
      if (saiMatch && !wrongEx) wrongEx = saiMatch[1].trim();
      if (dungMatch && !rightEx) rightEx = dungMatch[1].trim();
      if (!rightEx) rightEx = baseEx[0]?.target || '';
      if (!wrongEx) wrongEx = `Dịch từng chữ theo trật tự tiếng Việt mà bỏ sót quy tắc: ${String(tp.formula || '').split('|')[0].trim()}`;
    }

    // Ensure at least 3 interactive quick micro-drills
    const baseDrills = Array.isArray(tp.drills) ? [...tp.drills] : [];
    if (baseDrills.length < 3) {
      if (ex.extraDrill) {
        baseDrills.push(ex.extraDrill);
      } else if (baseEx[0]?.target) {
        // Auto-generate a 3rd quick cloze drill from the native example!
        const sent = String(baseEx[0].target).trim();
        if (langId === 'en' || langId === 'de') {
          const toks = sent.replace(/[.!?]+$/, '').split(/\s+/);
          const pickIdx = Math.min(toks.length - 1, Math.max(1, Math.floor(toks.length / 2)));
          const ansWord = toks[pickIdx].replace(/[,;]/g, '');
          const cloze = toks.map((w, i) => (i === pickIdx ? '______' : w)).join(' ') + '.';
          baseDrills.push({
            q: `Hoàn thành câu thực tế (${baseEx[0].vi}): ${cloze}`,
            ans: ansWord,
            explain: `Câu gốc chuẩn bản xứ: «${sent}».`
          });
        } else {
          const cleanCjk = sent.replace(/[。！？.!?]+$/, '');
          const sliceLen = Math.min(2, Math.max(1, Math.floor(cleanCjk.length / 4)));
          const midStart = Math.max(1, Math.floor(cleanCjk.length / 2) - 1);
          const ansChunk = cleanCjk.slice(midStart, midStart + sliceLen);
          const cloze = cleanCjk.slice(0, midStart) + ' ______ ' + cleanCjk.slice(midStart + sliceLen) + '。';
          baseDrills.push({
            q: `Điền từ hoàn thiện câu mẫu (${baseEx[0].vi}): ${cloze}`,
            ans: ansChunk,
            explain: `Câu gốc chuẩn bản xứ: «${sent}».`
          });
        }
      }
    }

    return {
      ...tp,
      essence10s,
      mnemonic5s,
      scenarios,
      wrongExample: wrongEx,
      rightExample: rightEx,
      drills: baseDrills.slice(0, 3)
    };
  }

  function buildColorCodedFormulaDom(formulaStr) {
    const branches = String(formulaStr || '').split(/\s*\|\s*/).filter(Boolean);
    return el('div', { className: 'tele-formula-branches' },
      branches.map((br) => {
        const parts = br.replace(/\(\+\)/g, '__TL_AFF__').replace(/\(±\)/g, '__TL_PM__').split(/\s*\+\s*/).map((s) => s.replace(/__TL_AFF__/g, '(+)').replace(/__TL_PM__/g, '(±)')).filter(Boolean);
        const row = el('div', { className: 'tele-formula-chip-row' });
        parts.forEach((pt, idx) => {
          const clean = pt.trim();
          let tone = 'neutral';
          if (/^(?:\(\+\)|\(\-\)|\(\?\))?\s*(?:S|Chủ ngữ|A|O|Nơi chốn)\b/i.test(clean)) tone = 'subj';
          else if (/\b(?:V|V-ing|V2|V3|am|is|are|do|does|did|have|has|had|will|would|can|should|be|Modal|Động từ|是|有|ます|です|아요|어요)\b/i.test(clean)) tone = 'verb';
          else if (/\b(?:把|被|比|了|过|着|吗|呢|은|는|이|가|을|를|에|에서|は|が|を|に|で|へ|weil|dass|wenn|obwohl|der|die|das|den|dem)\b/i.test(clean)) tone = 'particle';
          else tone = 'comp';
          row.appendChild(el('span', { className: `tele-formula-seg seg-${tone}`, text: clean }));
          if (idx < parts.length - 1) {
            row.appendChild(el('span', { className: 'tele-formula-plus', text: '+' }));
          }
        });
        return row;
      })
    );
  }

  function formatDeadlineRemaining(deadlineMs, nowMs = Date.now()) {
    const diff = Number(deadlineMs || 0) - nowMs;
    if (diff <= 0) return { overdue: true, text: 'Đã quá hạn cam kết!' };
    const totalMins = Math.floor(diff / 60000);
    const days = Math.floor(totalMins / (60 * 24));
    const hours = Math.floor((totalMins % (60 * 24)) / 60);
    const mins = totalMins % 60;
    if (days >= 1) return { overdue: false, text: `Còn ${days} ngày ${hours} giờ` };
    return { overdue: false, text: `Còn ${hours} giờ ${mins} phút` };
  }

  function playHonorVictoryFanfare() {
    try {
      const AudioCtx = root.AudioContext || root.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.24;
      master.connect(ctx.destination);
      const now = ctx.currentTime;
      // Regal polyphonic brass + celesta fanfare arpeggio & grand chord
      const notes = [
        { f: 523.25, t: 0.00, d: 0.16, type: 'triangle', v: 0.55 },
        { f: 659.25, t: 0.11, d: 0.16, type: 'triangle', v: 0.58 },
        { f: 783.99, t: 0.22, d: 0.18, type: 'triangle', v: 0.62 },
        { f: 1046.50, t: 0.34, d: 0.72, type: 'triangle', v: 0.75 },
        { f: 659.25, t: 0.36, d: 0.68, type: 'sine', v: 0.45 },
        { f: 783.99, t: 0.36, d: 0.68, type: 'sine', v: 0.45 },
        { f: 1318.51, t: 0.46, d: 0.65, type: 'sine', v: 0.40 },
        { f: 1567.98, t: 0.56, d: 0.75, type: 'sine', v: 0.36 }
      ];
      notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = n.type;
        osc.frequency.setValueAtTime(n.f, now + n.t);
        g.gain.setValueAtTime(0.0001, now + n.t);
        g.gain.linearRampToValueAtTime(n.v, now + n.t + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0008, now + n.t + n.d);
        osc.connect(g);
        g.connect(master);
        osc.start(now + n.t);
        osc.stop(now + n.t + n.d + 0.04);
      });
      setTimeout(() => { try { ctx.close(); } catch {} }, 1800);
    } catch {}
  }

  function createCertificateFireworksEngine(canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let rafId = 0;
    let running = true;
    const rockets = [];
    const sparks = [];
    const confetti = [];
    const PALETTE = ['#FBBF24', '#F59E0B', '#34D399', '#60A5FA', '#F472B6', '#A78BFA', '#FDE047', '#FB923C'];

    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = window.innerWidth || 1200;
      height = window.innerHeight || 800;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    function spawnBurst(x, y, mainColor) {
      const count = 52 + Math.floor(Math.random() * 20);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 2.2 + Math.random() * 5.6;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.011,
          size: 1.8 + Math.random() * 2.4,
          color: Math.random() < 0.72 ? mainColor : PALETTE[Math.floor(Math.random() * PALETTE.length)]
        });
      }
    }

    function launchSalvo(rocketCount = 5) {
      for (let i = 0; i < rocketCount; i++) {
        setTimeout(() => {
          if (!running) return;
          const sideX = width * (0.12 + Math.random() * 0.76);
          const targetY = height * (0.14 + Math.random() * 0.34);
          rockets.push({
            x: sideX,
            y: height + 10,
            vx: (Math.random() - 0.5) * 1.8,
            vy: -(9.5 + Math.random() * 3.8),
            targetY,
            color: PALETTE[i % PALETTE.length]
          });
        }, i * 190);
      }
      // Golden metallic confetti shower
      for (let c = 0; c < 64; c++) {
        confetti.push({
          x: Math.random() * width,
          y: -20 - Math.random() * 180,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 2.0 + Math.random() * 3.2,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.18,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          alpha: 0.96,
          color: PALETTE[c % PALETTE.length]
        });
      }
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.12;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#FEF08A';
        ctx.fill();
        if (r.y <= r.targetY || r.vy >= -1.2) {
          spawnBurst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.965;
        s.vy = s.vy * 0.965 + 0.085;
        s.alpha -= s.decay;
        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }

      for (let i = confetti.length - 1; i >= 0; i--) {
        const cf = confetti[i];
        cf.x += cf.vx + Math.sin(cf.y * 0.025) * 0.6;
        cf.y += cf.vy;
        cf.rot += cf.vRot;
        if (cf.y > height + 24) {
          confetti.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = cf.alpha;
        ctx.translate(cf.x, cf.y);
        ctx.rotate(cf.rot);
        ctx.fillStyle = cf.color;
        ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, Math.max(1.5, cf.h * Math.abs(Math.cos(cf.rot))));
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(tick);

    return {
      launchSalvo,
      destroy() {
        running = false;
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      }
    };
  }

  function exportCertificateHighResPng({ learnerName, langNameVi, badgeText, tierTitle, scoreStr, issuedDate, onTime, certTypeTitle }) {
    const W = 2200;
    const H = 1556; // A4 landscape high-res ratio
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const c = cv.getContext('2d');

    // Warm archival parchment radial gradient
    const bgGrad = c.createRadialGradient(W / 2, H * 0.25, 80, W / 2, H / 2, W * 0.7);
    bgGrad.addColorStop(0, '#FFFDF5');
    bgGrad.addColorStop(0.65, '#FFFBEB');
    bgGrad.addColorStop(1, '#FEF3C7');
    c.fillStyle = bgGrad;
    c.fillRect(0, 0, W, H);

    // Subtle guilloche corner glow
    c.strokeStyle = 'rgba(217, 119, 6, 0.12)';
    c.lineWidth = 2;
    for (let r = 120; r <= 360; r += 40) {
      c.beginPath(); c.arc(0, 0, r, 0, Math.PI / 2); c.stroke();
      c.beginPath(); c.arc(W, 0, r, Math.PI / 2, Math.PI); c.stroke();
      c.beginPath(); c.arc(W, H, r, Math.PI, Math.PI * 1.5); c.stroke();
      c.beginPath(); c.arc(0, H, r, Math.PI * 1.5, Math.PI * 2); c.stroke();
    }

    // Outer & inner royal gold double border
    c.strokeStyle = '#B45309';
    c.lineWidth = 14;
    c.strokeRect(56, 56, W - 112, H - 112);
    c.strokeStyle = '#F59E0B';
    c.lineWidth = 4;
    c.strokeRect(82, 82, W - 164, H - 164);

    // Top Gold Medal Crest
    c.save();
    c.beginPath();
    c.arc(W / 2, 205, 58, 0, Math.PI * 2);
    const medalGrad = c.createLinearGradient(W / 2 - 55, 150, W / 2 + 55, 260);
    medalGrad.addColorStop(0, '#FDE047');
    medalGrad.addColorStop(0.5, '#F59E0B');
    medalGrad.addColorStop(1, '#B45309');
    c.fillStyle = medalGrad;
    c.fill();
    c.lineWidth = 5;
    c.strokeStyle = '#78350F';
    c.stroke();
    c.fillStyle = '#FFFFFF';
    c.font = 'bold 52px Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('★', W / 2, 207);
    c.restore();

    // Academy Header
    c.textAlign = 'center';
    c.fillStyle = '#B45309';
    c.font = '800 28px "Public Sans", "Segoe UI", sans-serif';
    c.fillText('TELE LANGUAGE ACADEMY  •  CHỨNG NHẬN CAM KẾT ĐẦU RA', W / 2, 326);

    c.fillStyle = '#78350F';
    c.font = 'bold 68px Georgia, "Times New Roman", serif';
    c.fillText(certTypeTitle || 'CHỨNG CHỈ VINH DANH ĐẦU RA', W / 2, 422);

    c.fillStyle = '#64748B';
    c.font = '500 32px "Public Sans", "Segoe UI", sans-serif';
    c.fillText('Trân trọng vinh danh và chứng nhận học viên', W / 2, 505);

    // Personalized Learner Name
    c.fillStyle = '#0F172A';
    c.font = 'bold 84px Georgia, "Times New Roman", serif';
    c.fillText(learnerName, W / 2, 625);

    // Gold underline beneath learner name
    const nameWidth = Math.min(W - 360, Math.max(580, c.measureText(learnerName).width + 120));
    c.strokeStyle = '#F59E0B';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(W / 2 - nameWidth / 2, 660);
    c.lineTo(W / 2 + nameWidth / 2, 660);
    c.stroke();

    // Accomplishment description
    c.fillStyle = '#334155';
    c.font = '500 33px "Public Sans", "Segoe UI", sans-serif';
    c.fillText('Đã hoàn thành xuất sắc chương trình đào tạo & vượt qua kỳ khảo thí chuẩn đầu ra:', W / 2, 748);

    // Course / Tier Banner Pill
    const courseText = `${String(langNameVi || '').toUpperCase()}  —  ${badgeText}: ${tierTitle}`;
    c.font = 'bold 44px "Public Sans", "Segoe UI", sans-serif';
    const pillW = Math.min(W - 260, Math.max(880, c.measureText(courseText).width + 130));
    const pillX = (W - pillW) / 2;
    const pillY = 795;
    c.fillStyle = '#ECFDF5';
    c.strokeStyle = '#10B981';
    c.lineWidth = 4;
    c.beginPath();
    c.roundRect(pillX, pillY, pillW, 108, 24);
    c.fill();
    c.stroke();

    c.fillStyle = '#047857';
    c.fillText(courseText, W / 2, pillY + 68);

    // Score & Discipline Badge
    c.fillStyle = '#B45309';
    c.font = 'bold 38px "Public Sans", "Segoe UI", sans-serif';
    const scoreLine = `🏆 Kết quả Tổng kết: ${scoreStr}${onTime ? '   •   🔥 Chiến Binh Kỷ Luật Đúng Hạn' : ''}`;
    c.fillText(scoreLine, W / 2, 988);

    // Divider line
    c.strokeStyle = '#FDE68A';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(190, 1140);
    c.lineTo(W - 190, 1140);
    c.stroke();

    // Footer Metadata Columns
    const cols = [
      ['NGÀY CẤP CHỨNG CHỈ', issuedDate],
      ['HỆ THỐNG KHẢO THÍ', 'Tele Language Flagship v1.2'],
      ['CHỨNG THỰC BỞI', 'Lee Quang Thang']
    ];
    cols.forEach(([lbl, val], idx) => {
      const cx = 440 + idx * 660;
      c.fillStyle = '#64748B';
      c.font = '700 23px "Public Sans", "Segoe UI", sans-serif';
      c.fillText(lbl, cx, 1218);
      c.fillStyle = '#0F172A';
      c.font = idx === 2 ? 'italic bold 36px Georgia, serif' : 'bold 33px "Public Sans", "Segoe UI", sans-serif';
      c.fillText(val, cx, 1274);
    });

    const certCode = `TL-${new Date().getFullYear()}-${String(badgeText || 'CERT').replace(/[^A-Z0-9]/gi, '').toUpperCase()}`;
    c.fillStyle = '#94A3B8';
    c.font = '600 21px monospace';
    c.fillText(`Mã xác thực: ${certCode}  •  Tele Language Sanctuary`, W / 2, 1412);

    cv.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeSlug = String(learnerName || 'HocVien').replace(/[^\p{L}\p{N}_-]+/gu, '_');
      a.href = url;
      a.download = `Chung_Chi_Tele_Language_${safeSlug}_${String(badgeText || 'Level').replace(/\s+/g, '_')}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 15000);
    }, 'image/png', 1.0);
  }

  async function openHonorCertificateModal({ langMeta, tierObj, certRecord, userProfile, certHeadingTitle = '' }) {
    const existing = document.getElementById('teleHonorCertBackdrop');
    if (existing) existing.remove();

    // Fetch live deskCustomization & cloud account status so we ALWAYS display the learner's real name!
    let liveDesk = null;
    let liveProfile = userProfile || {};
    let liveAuth = null;
    try {
      const stored = await root.TeleCore?.Storage?.safeStorageGet?.(['deskCustomization', 'userLearningProfile']);
      liveDesk = stored?.deskCustomization || null;
      if (stored?.userLearningProfile) liveProfile = { ...stored.userLearningProfile, ...(userProfile || {}) };
      if (root.TeleCore?.AccountSync?.getAccountStatus) {
        liveAuth = await root.TeleCore.AccountSync.getAccountStatus();
      }
    } catch {}

    let learnerName = root.TeleCore?.Schema?.resolveLearnerDisplayName
      ? root.TeleCore.Schema.resolveLearnerDisplayName({ profile: liveProfile, desk: liveDesk, auth: liveAuth })
      : String(liveProfile?.displayName || liveAuth?.displayUsername || liveDesk?.nickname || 'Bạn học').trim();
    if (!learnerName || learnerName.toLowerCase() === 'học viên tele language') {
      learnerName = liveAuth?.displayUsername || liveAuth?.username || 'Bạn học';
    }

    const mascotId = root.TeleCore?.Mascot?.resolveActiveMascotVariant?.(liveProfile) || liveProfile?.mascotId || 'puff';
    const issuedDate = new Date(certRecord?.certifiedAt || Date.now()).toLocaleDateString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric'
    });
    const scoreStr = `${certRecord?.score10 ?? 9.5} / 10`;
    const certTypeTitle = certHeadingTitle || 'CHỨNG CHỈ VINH DANH ĐẦU RA';

    const fireworksCanvas = el('canvas', {
      className: 'tele-cert-fireworks-canvas',
      style: 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:1;'
    });

    const mascotBox = el('div', { className: 'tele-cert-mascot-stage' });
    const triggerCheer = () => {
      if (root.TeleCore?.Mascot?.mountMascot) {
        root.TeleCore.Mascot.mountMascot(mascotBox, {
          variant: mascotId,
          expression: 'happy',
          size: 108,
          outfitId: liveProfile?.equippedOutfit || 'crown',
          bounceOnClick: true,
          soundOnClick: true
        });
        root.TeleCore.Mascot.triggerSquishBounce?.(mascotBox.firstChild, true, false);
      } else {
        mascotBox.textContent = '🏆';
      }
      playHonorVictoryFanfare();
    };

    const nameTextNode = el('span', { text: learnerName });
    const editNameHint = el('button', {
      type: 'button',
      className: 'tele-tiny-link-btn',
      style: 'margin-left:10px;font-size:12px;vertical-align:middle;padding:2px 8px;border-radius:999px;border:1px solid rgba(217,119,6,0.35);background:rgba(254,243,199,0.7);color:#B45309;cursor:pointer;',
      title: 'Bấm để chỉnh sửa họ tên in trên Chứng chỉ',
      text: '✏️ Đổi tên in trên bằng',
      onClick: async (ev) => {
        ev.stopPropagation();
        const entered = window.prompt('Nhập Họ và Tên của bạn để khắc lên Chứng chỉ Vinh danh:', learnerName);
        if (entered && entered.trim()) {
          learnerName = entered.trim().slice(0, 60);
          nameTextNode.textContent = learnerName;
          try {
            const st = await root.TeleCore?.Storage?.safeStorageGet?.(['userLearningProfile', 'deskCustomization']);
            const nextP = { ...(st?.userLearningProfile || liveProfile), displayName: learnerName, updatedAt: Date.now() };
            const nextD = { ...(st?.deskCustomization || liveDesk || {}), nickname: learnerName };
            await root.TeleCore?.Storage?.safeStorageSet?.({ userLearningProfile: nextP, deskCustomization: nextD });
          } catch {}
        }
      }
    });

    const printCertificate = () => {
      const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"/><title>Chứng Chỉ Vinh Danh - ${esc(learnerName)}</title>
      <style>
        @page { size: A4 landscape; margin: 12mm; }
        body { font-family: "Georgia", "Noto Serif", "Segoe UI", serif; background: #FFFDF7; color: #1E293B; display:flex; justify-content:center; align-items:center; min-height:92vh; margin:0; padding:16px; }
        .cert-frame { width: 920px; padding: 44px 54px; border: 9px double #D97706; border-radius: 20px; background: radial-gradient(circle at top, #FFFBEB, #FFFFFF 72%); text-align: center; box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
        .kicker { font-family: sans-serif; font-size: 12.5px; font-weight: 800; letter-spacing: 0.16em; color: #B45309; text-transform: uppercase; }
        h1 { font-size: 32px; color: #92400E; margin: 12px 0 6px; }
        .recipient { font-size: 34px; font-weight: bold; color: #0F172A; border-bottom: 2.5px solid #F59E0B; display: inline-block; padding: 4px 34px; margin: 14px 0; }
        .course { font-size: 21px; font-weight: bold; color: #047857; margin: 12px auto; font-family: sans-serif; background:#ECFDF5; border:1.5px solid #10B981; border-radius:12px; padding:10px 22px; display:inline-block; }
        .meta { display: flex; justify-content: space-around; margin-top: 32px; font-family: sans-serif; font-size: 13.5px; color: #475569; border-top: 1px solid #FDE68A; padding-top: 18px; }
        @media print { body { padding: 0; background: #fff; } .no-print { display: none; } .cert-frame { box-shadow:none; width:100%; } }
      </style></head><body>
        <div class="cert-frame">
          <div class="kicker">TELE LANGUAGE ACADEMY • CHỨNG NHẬN CAM KẾT ĐẦU RA</div>
          <h1>${esc(certTypeTitle)}</h1>
          <p style="font-family:sans-serif;font-size:14px;color:#64748B;">Trân trọng vinh danh và chứng nhận học viên</p>
          <div class="recipient">${esc(learnerName)}</div>
          <p style="font-family:sans-serif;font-size:14.5px;line-height:1.6;">Đã vượt qua hệ thống khảo thí nghiêm ngặt và hoàn thành xuất sắc chương trình:</p>
          <div class="course">${esc((langMeta?.nameVi || 'Ngoại ngữ').toUpperCase())} — ${esc(tierObj.badge)}: ${esc(tierObj.title)}</div>
          <p style="font-family:sans-serif;font-size:15.5px;font-weight:700;color:#B45309;">🏆 Kết quả Tổng kết: ${esc(scoreStr)}${certRecord?.onTime ? ' • 🔥 Chiến Binh Kỷ Luật Đúng Hạn' : ''}</p>
          <div class="meta">
            <div><b>Ngày cấp:</b> ${esc(issuedDate)}</div>
            <div><b>Hệ thống khảo thí:</b> Tele Language Flagship v1.2</div>
            <div><b>Chứng thực:</b> Lee Quang Thang</div>
          </div>
          <div class="no-print" style="margin-top:22px;"><button onclick="window.print()" style="padding:10px 22px;border-radius:10px;border:none;background:#D97706;color:#fff;font-weight:800;cursor:pointer;">🖨️ In hoặc Lưu thành PDF (Khổ ngang A4)</button></div>
        </div>
      </body></html>`;
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank', 'noopener');
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    };

    let fwEngine = null;
    const closeCertModal = () => {
      fwEngine?.destroy?.();
      backdrop.remove();
    };

    const backdrop = el('div', {
      id: 'teleHonorCertBackdrop',
      className: 'tele-honor-cert-backdrop',
      onClick: (ev) => { if (ev.target === backdrop) closeCertModal(); }
    }, [
      fireworksCanvas,
      el('div', { className: 'tele-honor-cert-modal', style: 'position:relative;z-index:2;' }, [
        el('button', {
          type: 'button',
          className: 'tele-cert-close-btn',
          text: '✕',
          onClick: closeCertModal
        }),
        el('div', { className: 'tele-cert-gold-kicker', text: `🎖️ TELE LANGUAGE • ${certTypeTitle}` }),
        mascotBox,
        el('h2', { className: 'tele-cert-heading', text: 'Chúc Mừng Chinh Phục Cấp Độ!' }),
        el('div', { className: 'tele-cert-learner-name' }, [nameTextNode, editNameHint]),
        el('p', { className: 'tele-cert-desc', text: `Đã hoàn thành xuất sắc chương trình đào tạo và chuẩn đầu ra ${langMeta?.nameVi || ''}:` }),
        el('div', { className: 'tele-cert-tier-banner', text: `${tierObj.badge} • ${tierObj.title}` }),
        el('div', { className: 'tele-cert-stats-row' }, [
          el('span', { className: 'pill-badge amber', text: `🏆 Điểm Tổng Kết: ${scoreStr}` }),
          el('span', { className: 'pill-badge emerald', text: `📅 Ngày cấp: ${issuedDate}` }),
          certRecord?.onTime
            ? el('span', { className: 'pill-badge coral', text: '🔥 Chiến Binh Kỷ Luật (Trước Hạn)' })
            : null
        ]),
        el('div', { style: 'display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin-top:16px;position:relative;z-index:3;' }, [
          el('button', {
            type: 'button',
            className: 'emerald-action-btn',
            text: '🖼️ Tải Ảnh Chứng Chỉ HD (.PNG)',
            onClick: () => exportCertificateHighResPng({
              learnerName,
              langNameVi: langMeta?.nameVi || 'Ngoại ngữ',
              badgeText: tierObj.badge,
              tierTitle: tierObj.title,
              scoreStr,
              issuedDate,
              onTime: Boolean(certRecord?.onTime),
              certTypeTitle
            })
          }),
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            text: '🖨️ In / Lưu PDF (A4)',
            onClick: printCertificate
          }),
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            style: 'border-color:#F59E0B;color:#D97706;font-weight:800;',
            text: '🎆 Bắn pháo hoa lại',
            onClick: () => {
              fwEngine?.launchSalvo?.(6);
              triggerCheer();
            }
          })
        ])
      ])
    ]);

    document.body.appendChild(backdrop);
    fwEngine = createCertificateFireworksEngine(fireworksCanvas);
    fwEngine.launchSalvo(6);
    triggerCheer();
  }


  const GRAMMAR_NOTES_STORAGE_KEY = 'teleGrammarNotesV1';

  const TREE_STAGES_6 = Object.freeze([
    { stage: 1, code: '01', name: 'Hạt giống', minPct: 0, desc: 'Khởi đầu hành trình ngôn ngữ mới' },
    { stage: 2, code: '02', name: 'Nảy mầm', minPct: 12, desc: 'Bén rễ những cấu trúc nền tảng đầu tiên' },
    { stage: 3, code: '03', name: 'Phát triển thân', minPct: 28, desc: 'Thân cây ngữ pháp & từ vựng vươn cao vững chãi' },
    { stage: 4, code: '04', name: 'Phân cành', minPct: 48, desc: 'Mở rộng câu phức, liên từ và phản xạ đa ngữ cảnh' },
    { stage: 5, code: '05', name: 'Ra lá', minPct: 72, desc: 'Tán lá xanh dày — diễn đạt tự nhiên, giàu sắc thái' },
    { stage: 6, code: '06', name: 'Kết trái', minPct: 92, desc: 'Chín muồi bản lĩnh học thuật & giao tiếp bản xứ' }
  ]);

  function buildKnowledgeTreeSvgNode(stageNum = 1) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 120 120');
    svg.setAttribute('class', `tele-xp-tree-svg is-stage-${stageNum}`);
    svg.setAttribute('aria-hidden', 'true');

    const mk = (tag, attrs) => {
      const n = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
      return n;
    };

    // Soft glowing aura + warm earth mound
    svg.appendChild(mk('circle', { cx: 60, cy: 56, r: 46, fill: 'var(--accent-soft, rgba(16,185,129,0.12))' }));
    svg.appendChild(mk('ellipse', { cx: 60, cy: 102, rx: 38, ry: 9, fill: '#8B5A2B', opacity: '0.28' }));
    svg.appendChild(mk('path', { d: 'M26 102 Q60 90 94 102 Z', fill: '#7C4D25', opacity: '0.75' }));

    if (stageNum === 1) {
      // 01 Hạt giống
      svg.appendChild(mk('ellipse', { cx: 60, cy: 93, rx: 9, ry: 6.5, fill: '#D97706' }));
      svg.appendChild(mk('path', { d: 'M60 87 Q63 81 67 83', stroke: '#10B981', 'stroke-width': 2.5, fill: 'none', 'stroke-linecap': 'round' }));
      return svg;
    }
    if (stageNum === 2) {
      // 02 Nảy mầm
      svg.appendChild(mk('path', { d: 'M60 98 Q60 80 60 70', stroke: '#15803D', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }));
      svg.appendChild(mk('path', { d: 'M60 76 Q44 64 42 74 Q48 84 60 76 Z', fill: '#22C55E' }));
      svg.appendChild(mk('path', { d: 'M60 72 Q76 58 78 70 Q72 80 60 72 Z', fill: '#10B981' }));
      return svg;
    }
    // Trunk for stages 3..6
    const trunkTop = stageNum === 3 ? 52 : 42;
    svg.appendChild(mk('path', { d: `M55 100 Q58 72 57 ${trunkTop} L63 ${trunkTop} Q62 72 65 100 Z`, fill: '#78350F' }));

    if (stageNum >= 4) {
      // Branches (04 Phân cành)
      svg.appendChild(mk('path', { d: 'M59 64 Q44 54 38 45', stroke: '#78350F', 'stroke-width': 3.6, fill: 'none', 'stroke-linecap': 'round' }));
      svg.appendChild(mk('path', { d: 'M61 60 Q76 50 82 42', stroke: '#78350F', 'stroke-width': 3.6, fill: 'none', 'stroke-linecap': 'round' }));
    }

    if (stageNum === 3) {
      svg.appendChild(mk('circle', { cx: 60, cy: 48, r: 16, fill: '#22C55E' }));
      svg.appendChild(mk('circle', { cx: 50, cy: 54, r: 11, fill: '#16A34A' }));
      svg.appendChild(mk('circle', { cx: 70, cy: 54, r: 11, fill: '#10B981' }));
    } else if (stageNum === 4) {
      svg.appendChild(mk('circle', { cx: 38, cy: 43, r: 13, fill: '#22C55E' }));
      svg.appendChild(mk('circle', { cx: 82, cy: 40, r: 13, fill: '#10B981' }));
      svg.appendChild(mk('circle', { cx: 60, cy: 36, r: 17, fill: '#16A34A' }));
    } else if (stageNum >= 5) {
      // Lush full canopy (05 Ra lá & 06 Kết trái)
      svg.appendChild(mk('circle', { cx: 36, cy: 46, r: 17, fill: '#15803D' }));
      svg.appendChild(mk('circle', { cx: 84, cy: 46, r: 17, fill: '#15803D' }));
      svg.appendChild(mk('circle', { cx: 46, cy: 32, r: 18, fill: '#16A34A' }));
      svg.appendChild(mk('circle', { cx: 74, cy: 32, r: 18, fill: '#10B981' }));
      svg.appendChild(mk('circle', { cx: 60, cy: 27, r: 20, fill: '#22C55E' }));
    }

    if (stageNum >= 6) {
      // Golden/Ruby Knowledge Fruits (06 Kết trái)
      [[42, 43], [60, 24], [76, 39], [52, 49], [69, 51]].forEach(([fx, fy], i) => {
        svg.appendChild(mk('circle', { cx: fx, cy: fy, r: 4.3, fill: i % 2 === 0 ? '#F59E0B' : '#EF4444', stroke: '#FEF3C7', 'stroke-width': 1 }));
      });
    }
    return svg;
  }

  function buildRoadmapHeroStripDom({
    profile = {},
    langNameVi = 'Tiếng Anh',
    totalStars = 0,
    maxStars = 60,
    doneCount = 0,
    totalCount = 1,
    titleKicker = 'BẢN ĐỒ HÀNH TRÌNH & CÂY TRI THỨC 6 GIAI ĐOẠN',
    subtitleVi = ''
  } = {}) {
    const xp = Math.max(0, Number(profile?.xp || 0));
    const progressPct = Math.min(100, Math.max(
      totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0,
      maxStars > 0 ? Math.round((totalStars / maxStars) * 100) : 0
    ));
    let activeStage = TREE_STAGES_6[0];
    for (const st of TREE_STAGES_6) {
      if (progressPct >= st.minPct) activeStage = st;
    }

    const streakDays = Math.max(0, Number(profile?.streakDays ?? profile?.streak ?? 0));
    const jsDay = new Date().getDay(); // 0=CN, 1=T2..6=T7
    const todayIdx = jsDay === 0 ? 6 : jsDay - 1;
    const dayLabels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

    return el('div', { className: 'tele-roadmap-hero-strip' }, [
      el('div', { className: 'tele-tree-card-left' }, [
        buildKnowledgeTreeSvgNode(activeStage.stage),
        el('div', { className: 'tele-tree-meta' }, [
          el('div', { className: 'tele-card-kicker', text: `🌱 ${titleKicker}` }),
          el('h4', { className: 'tele-tree-stage-title', text: `Giai đoạn ${activeStage.code}/06: ${activeStage.name} (${progressPct}% Lộ trình ${langNameVi})` }),
          el('p', { className: 'tele-tree-stage-desc', text: subtitleVi || activeStage.desc }),
          el('div', { className: 'tele-tree-stages-pills' },
            TREE_STAGES_6.map((s) =>
              el('span', {
                className: `tele-tree-step-chip ${s.stage < activeStage.stage ? 'done' : s.stage === activeStage.stage ? 'current' : ''}`,
                text: `${s.code} ${s.name}`
              })
            )
          )
        ])
      ]),
      el('div', { className: 'tele-roadmap-metrics-right' }, [
        el('div', { className: 'tele-rm-stat-row' }, [
          el('div', { className: 'tele-rm-stat-box is-gold' }, [
            el('span', { className: 'tele-rm-stat-lbl', text: 'Sao Thành Thạo' }),
            el('strong', { className: 'tele-rm-stat-val', text: `⭐ ${totalStars} / ${maxStars}★` })
          ]),
          el('div', { className: 'tele-rm-stat-box is-emerald' }, [
            el('span', { className: 'tele-rm-stat-lbl', text: 'Kinh nghiệm & Chặng' }),
            el('strong', { className: 'tele-rm-stat-val', text: `${xp} XP • ${doneCount}/${totalCount}` })
          ])
        ]),
        el('div', { className: 'tele-weekly-streak-box' }, [
          el('div', { className: 'tele-ws-head' }, [
            el('span', { text: '🔥 Chuỗi học tập trong tuần' }),
            el('strong', { text: `${streakDays} ngày liên tiếp` })
          ]),
          el('div', { className: 'tele-ws-days-row' },
            dayLabels.map((lbl, idx) => {
              const distBack = todayIdx - idx;
              const isLit = (distBack === 0 && (streakDays > 0 || doneCount > 0)) || (distBack > 0 && distBack < streakDays);
              return el('div', { className: `tele-ws-day ${isLit ? 'is-lit' : ''} ${idx === todayIdx ? 'is-today' : ''}` }, [
                el('span', { className: 'tele-ws-dot', text: isLit ? '★' : '·' }),
                el('small', { text: lbl })
              ]);
            })
          )
        ])
      ])
    ]);
  }

  function buildStepByStepBreakdownDom(tp, langId = 'en') {
    const sample = tp.rightExample || tp.examples?.[0]?.target || '';
    const sampleVi = tp.examples?.[0]?.vi || 'Câu mẫu chuẩn bản xứ theo đúng công thức chuyên đề.';
    const firstBranch = String(tp.formula || '').split('|')[0].trim();

    let steps = [];
    if (langId === 'de') {
      steps = [
        { step: 'Bước 1 • Định vị khung V2 / Nebensatz', detail: `Xác định vị trí động từ chia theo ngôi (luôn chốt ở vị trí số 2 trong câu chính, hoặc đẩy xuống cuối câu sau liên từ phụ): «${firstBranch}».` },
        { step: 'Bước 2 • Kiểm tra Giống & Cách (Kasus)', detail: 'Đối chiếu mạo từ / đại từ theo đúng chức năng Nominativ (chủ ngữ), Akkusativ (tân ngữ trực tiếp), Dativ hoặc Genitiv.' },
        { step: 'Bước 3 • Khép khung câu (Satzklammer)', detail: `Đặt Partizip II, Infinitiv hoặc tiền tố tách được về đúng cuối câu trong mẫu chuẩn: «${sample}».` }
      ];
    } else if (langId === 'zh') {
      steps = [
        { step: 'Bước 1 • Dựng trục Chủ ngữ + Trạng ngữ (Thời gian / Địa điểm)', detail: 'Trong tiếng Trung, Thời gian và cụm 在/从/对 + Địa điểm/Đối tượng luôn đặt TRƯỚC động từ chính (ngược với tiếng Việt).' },
        { step: 'Bước 2 • Đặt Động từ trung tâm & Bổ ngữ / Trợ từ', detail: `Áp dụng đúng khung cấu trúc «${firstBranch}» (chú ý vị trí 了 / 过 / 得 / 把 / 被).` },
        { step: 'Bước 3 • Hoàn thiện câu chuẩn bản xứ', detail: `Đối chiếu câu mẫu: «${sample}» (${sampleVi}).` }
      ];
    } else if (langId === 'ko') {
      steps = [
        { step: 'Bước 1 • Xếp Chủ ngữ & Tân ngữ kèm đúng Tiểu từ (조사)', detail: 'Đặt Chủ ngữ (+ 은/는, 이/가), Thời gian/Địa điểm (+ 에/에서) và Tân ngữ (+ 을/를) lên phía trước; tuyệt đối giữ Động/Tính từ ở CUỐI CÂU (SOV).' },
        { step: 'Bước 2 • Kiểm tra Bất quy tắc & Kết hợp ngữ pháp', detail: `Ghép gốc Động/Tính từ vào mẫu «${firstBranch}» (lưu ý có/không có Batchim).` },
        { step: 'Bước 3 • Chốt đuôi câu đúng bậc kính ngữ / văn viết', detail: `Kiểm tra câu hoàn chỉnh: «${sample}».` }
      ];
    } else if (langId === 'ja') {
      steps = [
        { step: 'Bước 1 • Xác định Chủ đề (は) & Cụm trợ từ cách (が・を・に・で)', detail: 'Xác lập chủ đề ở đầu câu, gắn đúng trợ từ chỉ nơi chốn/đối tượng/phương tiện cho từng danh từ.' },
        { step: 'Bước 2 • Chia đúng Thể động/tính từ trước mẫu ngữ pháp', detail: `Kiểm tra yêu cầu kết nối (Thể る / た / て / ない / ます bỏ ます) của công thức «${firstBranch}».` },
        { step: 'Bước 3 • Đặt vị ngữ & sắc thái kính ngữ ở cuối câu', detail: `Đọc trôi chảy câu hoàn chỉnh: «${sample}».` }
      ];
    } else {
      steps = [
        { step: 'Bước 1 • Xác định Chủ ngữ (S) & Mốc thời gian / Ngữ cảnh', detail: 'Kiểm tra chủ ngữ là số ít, số nhiều hay không đếm được để chọn đúng dạng động từ / trợ động từ.' },
        { step: 'Bước 2 • Ráp khung Động từ & Cấu trúc trung tâm', detail: `Áp dụng chính xác công thức «${firstBranch}» (kiểm tra V nguyên mẫu, V-ing, To-V hay V3/ed).` },
        { step: 'Bước 3 • Sắp xếp Tân ngữ + Nơi chốn + Thời gian', detail: `Hoàn thiện câu tự nhiên tránh dịch từng chữ tiếng Việt: «${sample}».` }
      ];
    }

    return el('div', { className: 'tele-gram-block7 block-breakdown' }, [
      el('div', { className: 'tele-gram-b7-kicker', text: '🧭 TRÌNH TỰ PHÂN TÍCH & DỰNG CÂU TỪNG BƯỚC (STEP-BY-STEP BREAKDOWN)' }),
      el('div', { className: 'tele-step-breakdown-list' },
        steps.map((s, idx) =>
          el('div', { className: 'tele-step-breakdown-item' }, [
            el('span', { className: 'tele-step-num-badge', text: `0${idx + 1}` }),
            el('div', { className: 'tele-step-body' }, [
              el('strong', { text: s.step }),
              el('p', { text: s.detail })
            ])
          ])
        )
      )
    ]);
  }

  function createGrammarHubController({ getUserProfile, onToggleMastered, onRunSentenceAnalyzer, speakText, onAwardXp, onSaveReviewCard }) {
    let rootMount = null;
    let activeLang = 'en';
    let activeTierId = '';
    let openedTierId = null;
    let searchKeyword = '';

    function scrollGrammarViewportTop() {
      try {
        const scroller = rootMount?.closest?.('.content-scroll') || document.getElementById('mainContentScroll');
        if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {}
    }
    let activeTab = 'curriculum';
    let activeExamSession = null; // { exam, topic, tierObj }
    let activeRunnerHandle = null;
    let cachedExamStore = { attempts: {}, drafts: {}, generatedExams: {} };
    let masteryStore = null;
    let drillInputsState = {};
    let grammarNotes = {};
    let openNotesTopicIds = new Set();
    let savedReviewKeys = new Set();
    let zenFocusMode = false;
    let pendingScrollTopicId = '';

    function resolveLang(p) {
      const normFn = root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
      const id = typeof normFn === 'function' ? normFn(p?.studyLanguage || 'en') : String(p?.studyLanguage || 'en').toLowerCase();
      return GRAMMAR_CURRICULUM[id] ? id : 'en';
    }

    function speakNeural(text, rate = 0.96, lang = 'en') {
      const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(lang);
      const locale = langMeta?.ttsLang || lang;
      if (root.TeleCore?.VoiceStudio?.speak) {
        root.TeleCore.VoiceStudio.speak(text, { lang: locale, rate, allowHumanDictWord: false });
      } else {
        speakText?.(text, rate, locale);
      }
    }

    async function loadMasteryStore() {
      const ensureFn = root.TeleCore?.Schema?.ensureValidGrammarMasteryStore;
      let raw = null;
      if (root.TeleCore?.Storage?.safeStorageGet) {
        const res = await root.TeleCore.Storage.safeStorageGet([MASTERY_STORAGE_KEY]);
        raw = res?.[MASTERY_STORAGE_KEY];
      } else if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        const res = await chrome.storage.local.get([MASTERY_STORAGE_KEY]);
        raw = res?.[MASTERY_STORAGE_KEY];
      }
      masteryStore = ensureFn ? ensureFn(raw) : (raw || { languages: {}, updatedAt: Date.now() });
      try {
        const nRes = root.TeleCore?.Storage?.safeStorageGet
          ? await root.TeleCore.Storage.safeStorageGet([GRAMMAR_NOTES_STORAGE_KEY])
          : (typeof chrome !== 'undefined' && chrome.storage?.local ? await chrome.storage.local.get([GRAMMAR_NOTES_STORAGE_KEY]) : {});
        if (nRes?.[GRAMMAR_NOTES_STORAGE_KEY] && typeof nRes[GRAMMAR_NOTES_STORAGE_KEY] === 'object') {
          grammarNotes = nRes[GRAMMAR_NOTES_STORAGE_KEY];
        }
      } catch {}
      return masteryStore;
    }

    async function saveTopicNote(topicId, textVal) {
      grammarNotes[topicId] = String(textVal || '');
      try {
        if (root.TeleCore?.Storage?.safeStorageSet) {
          await root.TeleCore.Storage.safeStorageSet({ [GRAMMAR_NOTES_STORAGE_KEY]: grammarNotes });
        } else if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          await chrome.storage.local.set({ [GRAMMAR_NOTES_STORAGE_KEY]: grammarNotes });
        }
      } catch {}
    }

    function migrateLegacy6TierSlot(slot, langId) {
      if (!slot || slot.__migrated6TierV6) return;
      const legacyMap = {
        en: { en_b2c1: ['en_b2', 'en_c1'] },
        de: { de_b2c1: ['de_b2', 'de_c1'] },
        zh: { zh_hsk23: ['zh_hsk2', 'zh_hsk3'], zh_hsk56: ['zh_hsk5', 'zh_hsk6'] },
        ko: { ko_t34: ['ko_t3', 'ko_t4'], ko_t56: ['ko_t5', 'ko_t6'] },
        ja: { ja_n2n1: ['ja_n2', 'ja_n1'] }
      }[langId] || {};

      slot.certifiedTiers = slot.certifiedTiers || {};
      for (const [oldTier, newTiers] of Object.entries(legacyMap)) {
        if (slot.certifiedTiers[oldTier]) {
          newTiers.forEach((nt) => {
            slot.certifiedTiers[nt] = slot.certifiedTiers[nt] || { ...slot.certifiedTiers[oldTier] };
          });
        }
      }
      // Adjust unlockedTierIndex smoothly so previously unlocked higher tiers remain accessible
      const tiers = GRAMMAR_CURRICULUM[langId]?.tiers || [];
      const topics = GRAMMAR_CURRICULUM[langId]?.topics || [];
      let maxReachedIdx = Number(slot.unlockedTierIndex || 0);
      tiers.forEach((tr, idx) => {
        if (slot.certifiedTiers[tr.id]) maxReachedIdx = Math.max(maxReachedIdx, Math.min(tiers.length - 1, idx + 1));
        const hasPassedInTier = topics.some((tp) => tp.tierId === tr.id && slot.passedTopics?.[tp.id]?.passed);
        if (hasPassedInTier) maxReachedIdx = Math.max(maxReachedIdx, idx);
      });
      slot.unlockedTierIndex = maxReachedIdx;
      slot.__migrated6TierV6 = true;
    }

    function computeTopicStars(tp, slot) {
      const rec = slot?.passedTopics?.[tp.id];
      if (rec?.passed) {
        const sc = Number(rec.bestScore10 || 0);
        if (sc >= 9.0 || (sc >= 8.5 && rec.onTime)) return 3;
        if (sc >= 7.5) return 2;
        return 1;
      }
      // 1 star if learner solved all 3 inline quick drills for this topic
      const dCount = (tp.drills || []).length || 3;
      let solved = 0;
      for (let i = 0; i < dCount; i++) {
        const st = drillInputsState[`${tp.id}_d${i}`];
        if (st?.checked && tp.drills?.[i] && normalizeDrillAns(st.value) === normalizeDrillAns(tp.drills[i].ans)) {
          solved++;
        }
      }
      return solved >= dCount ? 1 : 0;
    }

    async function saveMasteryStore() {
      if (!masteryStore) return;
      masteryStore.updatedAt = Date.now();
      if (root.TeleCore?.Storage?.safeStorageSet) {
        await root.TeleCore.Storage.safeStorageSet({ [MASTERY_STORAGE_KEY]: masteryStore });
      } else if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        await chrome.storage.local.set({ [MASTERY_STORAGE_KEY]: masteryStore });
      }
      root.TeleCore?.Portability?.syncCoreProgressToCloud?.().catch(() => {});
    }

    function getLangSlot(langId = activeLang) {
      if (!masteryStore) {
        const defFn = root.TeleCore?.Schema?.createDefaultGrammarMasteryStore;
        masteryStore = defFn ? defFn() : { languages: {}, updatedAt: Date.now() };
      }
      if (!masteryStore.languages[langId]) {
        masteryStore.languages[langId] = {
          lang: langId,
          placementCompleted: false,
          placementSkipped: false,
          placementScore: 0,
          placementTotal: 20,
          placementTierIndex: 0,
          unlockedTierIndex: 0,
          certifiedTiers: {},
          unlockedTopicIds: [],
          passedTopics: {},
          topicDeadlines: {},
          tierDeadlines: {},
          disciplineBadges: [],
          overdueResets: {},
          lastPeriodicRecallAt: 0,
          nextPeriodicRecallAt: 0,
          periodicRecallHistory: [],
          updatedAt: Date.now()
        };
      }
      migrateLegacy6TierSlot(masteryStore.languages[langId], langId);
      return masteryStore.languages[langId];
    }

    function ensureUnlockedDeadlinesInitialized(langId = activeLang) {
      const slot = getLangSlot(langId);
      if (!slot.placementCompleted) return false;
      const langData = GRAMMAR_CURRICULUM[langId] || GRAMMAR_CURRICULUM.en;
      const now = Date.now();
      let dirty = false;

      // Ensure Tier 0 and Topic 0 are always unlocked once onboarding is completed
      const firstTier = langData.tiers[0];
      const firstTopic = langData.topics[0];
      if (firstTier && !slot.tierDeadlines[firstTier.id]) {
        slot.tierDeadlines[firstTier.id] = now + TIER_DEADLINE_MS;
        dirty = true;
      }
      if (firstTopic && !slot.unlockedTopicIds.includes(firstTopic.id)) {
        slot.unlockedTopicIds.push(firstTopic.id);
        dirty = true;
      }
      if (firstTopic && !slot.topicDeadlines[firstTopic.id]) {
        slot.topicDeadlines[firstTopic.id] = now + TOPIC_DEADLINE_MS;
        dirty = true;
      }

      // Ensure every unlocked tier has its first topic unlocked & deadline initialized
      for (let tIdx = 0; tIdx <= Math.min(slot.unlockedTierIndex, langData.tiers.length - 1); tIdx++) {
        const tr = langData.tiers[tIdx];
        if (!tr) continue;
        if (!slot.tierDeadlines[tr.id]) {
          slot.tierDeadlines[tr.id] = now + TIER_DEADLINE_MS;
          dirty = true;
        }
        const tierTopics = langData.topics.filter((x) => x.tierId === tr.id);
        if (tierTopics[0] && !slot.unlockedTopicIds.includes(tierTopics[0].id)) {
          slot.unlockedTopicIds.push(tierTopics[0].id);
          dirty = true;
        }
        for (const tp of tierTopics) {
          if (slot.unlockedTopicIds.includes(tp.id) && !slot.topicDeadlines[tp.id]) {
            slot.topicDeadlines[tp.id] = now + TOPIC_DEADLINE_MS;
            dirty = true;
          }
        }
      }

      // Initialize 3-day periodic recall schedule once at least 1 topic is passed
      const passedCount = Object.keys(slot.passedTopics || {}).filter((k) => slot.passedTopics[k]?.passed).length;
      if (passedCount > 0 && !slot.nextPeriodicRecallAt) {
        slot.lastPeriodicRecallAt = now;
        slot.nextPeriodicRecallAt = now + PERIODIC_RECALL_MS;
        dirty = true;
      }
      if (dirty) slot.updatedAt = now;
      return dirty;
    }

    async function grantXpSafe(amount) {
      const xp = Math.max(5, Math.round(Number(amount) || 20));
      if (typeof onAwardXp === 'function') {
        await onAwardXp(xp);
      } else if (root.TeleCore?.Storage?.safeStorageGet && root.TeleCore?.Adaptive?.awardXp) {
        const st = await root.TeleCore.Storage.safeStorageGet(['userLearningProfile']);
        const nextP = root.TeleCore.Adaptive.awardXp(st.userLearningProfile, xp);
        await root.TeleCore.Storage.safeStorageSet({ userLearningProfile: nextP });
      }
    }

    async function syncPassedTopicToProfileMastered(topicId) {
      if (typeof onToggleMastered === 'function') {
        const p = getUserProfile?.() || {};
        const set = new Set(Array.isArray(p.masteredGrammarIds) ? p.masteredGrammarIds : []);
        if (!set.has(topicId)) {
          await onToggleMastered(topicId);
        }
      }
    }

    async function refreshExamStore() {
      if (root.TeleCore?.GrammarExamRunner?.readExamStore) {
        cachedExamStore = await root.TeleCore.GrammarExamRunner.readExamStore();
      }
    }

    function syncDefaultsFromProfile() {
      const p = getUserProfile?.() || {};
      const nextLang = resolveLang(p);
      const langChanged = nextLang !== activeLang;
      activeLang = nextLang;
      const tiers = GRAMMAR_CURRICULUM[activeLang]?.tiers || [];
      const slot = getLangSlot(activeLang);
      if (langChanged) {
        searchKeyword = '';
        activeExamSession = null;
        activeTierId = '';
        openedTierId = null;
      }
      if (!activeTierId || !tiers.some((t) => t.id === activeTierId)) {
        const targetIdx = Math.min(slot.unlockedTierIndex || 0, Math.max(0, tiers.length - 1));
        activeTierId = tiers[targetIdx]?.id || tiers[0]?.id || '';
      }
    }

    async function startFromLessonOneBeginner() {
      const slot = getLangSlot(activeLang);
      const langData = GRAMMAR_CURRICULUM[activeLang] || GRAMMAR_CURRICULUM.en;
      const now = Date.now();
      slot.placementCompleted = true;
      slot.placementSkipped = true;
      slot.placementTierIndex = 0;
      slot.unlockedTierIndex = Math.max(slot.unlockedTierIndex || 0, 0);
      const firstTier = langData.tiers[0];
      const firstTopic = langData.topics[0];
      if (firstTier) {
        slot.tierDeadlines[firstTier.id] = slot.tierDeadlines[firstTier.id] || (now + TIER_DEADLINE_MS);
        activeTierId = firstTier.id;
      }
      if (firstTopic) {
        if (!slot.unlockedTopicIds.includes(firstTopic.id)) slot.unlockedTopicIds.push(firstTopic.id);
        slot.topicDeadlines[firstTopic.id] = slot.topicDeadlines[firstTopic.id] || (now + TOPIC_DEADLINE_MS);
      }
      slot.updatedAt = now;
      await saveMasteryStore();
      render();
    }

    function launchPlacementTest() {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildPlacementExam20) return;
      const exam = Bank.buildPlacementExam20(activeLang);
      activeExamSession = { exam, topic: { id: `placement_${activeLang}`, title: exam.title, lang: activeLang } };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchTopicOutputExam(topic) {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildCommittedTopicOutputExam20) return;
      const exam = Bank.buildCommittedTopicOutputExam20(topic.id, Date.now());
      activeExamSession = { exam, topic: { ...topic, lang: activeLang } };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchDisciplineDrill(topic) {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildDisciplineDrill10) return;
      const exam = Bank.buildDisciplineDrill10(topic.id, Date.now());
      activeExamSession = { exam, topic: { ...topic, lang: activeLang } };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchTierFinalExam(tierObj) {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildCommittedTierFinalExam20) return;
      const exam = Bank.buildCommittedTierFinalExam20(activeLang, tierObj.id, Date.now());
      activeExamSession = { exam, topic: { id: tierObj.id, title: tierObj.title, lang: activeLang }, tierObj };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchTierSkipExam(tierObj) {
      const Bank = root.TeleCore?.GrammarExamBank;
      const buildFn = Bank?.buildTierSkipExam20 || Bank?.buildCommittedTierFinalExam20;
      if (!buildFn) return;
      const exam = buildFn(activeLang, tierObj.id, Date.now());
      exam.committedMode = 'tier_skip';
      activeExamSession = { exam, topic: { id: tierObj.id, title: tierObj.title, lang: activeLang }, tierObj };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchPeriodicRecallQuiz() {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildPeriodicRecallQuiz20) return;
      const slot = getLangSlot(activeLang);
      const learnedIds = Array.from(new Set([
        ...Object.keys(slot.passedTopics || {}).filter((k) => slot.passedTopics[k]?.passed),
        ...(slot.unlockedTopicIds || [])
      ]));
      const exam = Bank.buildPeriodicRecallQuiz20(activeLang, learnedIds, Date.now());
      activeExamSession = { exam, topic: { id: `recall_${activeLang}`, title: exam.title, lang: activeLang } };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function handleGenerateNewExam(topic) {
      const Bank = root.TeleCore?.GrammarExamBank;
      const Runner = root.TeleCore?.GrammarExamRunner;
      if (!Bank || !Runner) return;
      const store = await Runner.readExamStore();
      const existing = Array.isArray(store.generatedExams?.[topic.id]) ? store.generatedExams[topic.id] : [];
      const nextLvl = (existing.length % 3) + 1;
      const nextExamNum = 4 + Math.floor(existing.length / 3);
      const freshExam = Bank.buildStructuredExam(topic.id, nextLvl, nextExamNum, true);
      freshExam.lang = activeLang;
      freshExam.createdAt = Date.now();
      freshExam.updatedAt = Date.now();
      store.generatedExams[topic.id] = [...existing, freshExam];
      await Runner.writeExamStore(store);
      cachedExamStore = store;
      activeExamSession = { exam: freshExam, topic: { ...topic, lang: activeLang } };
      render();
    }

    async function handleCommittedExamGraded({ stats, score10, passed, committedMode, xpEarned, studentName }) {
      const slot = getLangSlot(activeLang);
      const langData = GRAMMAR_CURRICULUM[activeLang] || GRAMMAR_CURRICULUM.en;
      const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(activeLang) || { nameVi: 'Tiếng Anh' };
      const now = Date.now();

      if (committedMode === 'placement') {
        const passedZones = stats.passedZonesSeq || 0;
        // Map 5 diagnostic zones -> 4 curriculum tiers (0..3)
        const targetTierIdx = Math.min(langData.tiers.length - 1, passedZones);
        slot.placementCompleted = true;
        slot.placementSkipped = false;
        slot.placementScore = stats.correct;
        slot.placementTotal = stats.total;
        slot.placementTierIndex = targetTierIdx;
        slot.unlockedTierIndex = Math.max(slot.unlockedTierIndex || 0, targetTierIdx);

        // Unlock & mark prior tiers/topics mastered up to targetTierIdx
        for (let ti = 0; ti < targetTierIdx; ti++) {
          const prTier = langData.tiers[ti];
          if (!prTier) continue;
          slot.certifiedTiers[prTier.id] = slot.certifiedTiers[prTier.id] || {
            score10: Math.max(7.5, score10),
            correct: stats.correct,
            total: stats.total,
            certifiedAt: now,
            viaPlacement: true,
            onTime: true
          };
          const prTopics = langData.topics.filter((x) => x.tierId === prTier.id);
          for (const ptp of prTopics) {
            if (!slot.unlockedTopicIds.includes(ptp.id)) slot.unlockedTopicIds.push(ptp.id);
            slot.passedTopics[ptp.id] = slot.passedTopics[ptp.id] || {
              passed: true,
              bestScore10: Math.max(7.5, score10),
              passedAt: now,
              onTime: true
            };
            await syncPassedTopicToProfileMastered(ptp.id);
          }
        }

        const assignedTier = langData.tiers[targetTierIdx] || langData.tiers[0];
        activeTierId = assignedTier.id;
        slot.tierDeadlines[assignedTier.id] = slot.tierDeadlines[assignedTier.id] || (now + TIER_DEADLINE_MS);
        const assignedTopics = langData.topics.filter((x) => x.tierId === assignedTier.id);
        if (passedZones >= 5) {
          // Mastered all 5 zones -> unlock all topics in highest tier ready for final honor exam!
          for (const atp of assignedTopics) {
            if (!slot.unlockedTopicIds.includes(atp.id)) slot.unlockedTopicIds.push(atp.id);
            slot.topicDeadlines[atp.id] = slot.topicDeadlines[atp.id] || (now + TOPIC_DEADLINE_MS);
          }
        } else if (assignedTopics[0]) {
          if (!slot.unlockedTopicIds.includes(assignedTopics[0].id)) slot.unlockedTopicIds.push(assignedTopics[0].id);
          slot.topicDeadlines[assignedTopics[0].id] = slot.topicDeadlines[assignedTopics[0].id] || (now + TOPIC_DEADLINE_MS);
        }
        if (targetTierIdx > 0 && !slot.nextPeriodicRecallAt) {
          slot.lastPeriodicRecallAt = now;
          slot.nextPeriodicRecallAt = now + PERIODIC_RECALL_MS;
        }
        slot.updatedAt = now;
        await saveMasteryStore();
        await grantXpSafe(40);
        return {
          finalXp: 40,
          placementHeadline: passedZones === 0
            ? `Hệ thống xếp bạn bắt đầu vững chắc từ ${assignedTier.badge}: ${assignedTier.title} (Bài 1).`
            : `Xuất sắc vượt qua ${passedZones}/5 vùng! Hệ thống đã mở khóa thẳng tới ${assignedTier.badge}: ${assignedTier.title}!`
        };
      }

      if (committedMode === 'discipline') {
        const topicId = activeExamSession?.topic?.id;
        if (passed && topicId) {
          slot.topicDeadlines[topicId] = now + TOPIC_DEADLINE_MS;
          slot.overdueResets[topicId] = (Number(slot.overdueResets[topicId]) || 0) + 1;
          slot.updatedAt = now;
          await saveMasteryStore();
          await grantXpSafe(25);
          return { finalXp: 25 };
        }
        await grantXpSafe(10);
        return { finalXp: 10 };
      }

      if (committedMode === 'topic_output') {
        const topicId = activeExamSession?.topic?.id;
        if (!passed || !topicId) {
          await grantXpSafe(10);
          return { finalXp: 10, onTimeBonus: false };
        }
        const deadline = Number(slot.topicDeadlines[topicId]) || (now + TOPIC_DEADLINE_MS);
        const onTime = now <= deadline;
        const prevRec = slot.passedTopics[topicId];
        slot.passedTopics[topicId] = {
          passed: true,
          bestScore10: Math.max(Number(prevRec?.bestScore10) || 0, score10),
          lastScore10: score10,
          passedAt: prevRec?.passedAt || now,
          onTime: Boolean(prevRec?.onTime || onTime)
        };
        if (onTime) {
          const badgeKey = `warrior_${topicId}`;
          if (!slot.disciplineBadges.includes(badgeKey)) slot.disciplineBadges.push(badgeKey);
        }
        await syncPassedTopicToProfileMastered(topicId);

        // Unlock next topic within the same tier
        const curTopicObj = langData.topics.find((x) => x.id === topicId);
        let nextUnlockedTopic = null;
        if (curTopicObj) {
          const sameTierTopics = langData.topics.filter((x) => x.tierId === curTopicObj.tierId);
          const idxInTier = sameTierTopics.findIndex((x) => x.id === topicId);
          if (idxInTier >= 0 && idxInTier + 1 < sameTierTopics.length) {
            nextUnlockedTopic = sameTierTopics[idxInTier + 1];
            if (!slot.unlockedTopicIds.includes(nextUnlockedTopic.id)) {
              slot.unlockedTopicIds.push(nextUnlockedTopic.id);
            }
            if (!slot.topicDeadlines[nextUnlockedTopic.id]) {
              slot.topicDeadlines[nextUnlockedTopic.id] = now + TOPIC_DEADLINE_MS;
            }
          }
        }
        if (!slot.nextPeriodicRecallAt) {
          slot.lastPeriodicRecallAt = now;
          slot.nextPeriodicRecallAt = now + PERIODIC_RECALL_MS;
        }
        slot.updatedAt = now;
        await saveMasteryStore();
        const finalXp = onTime ? 100 : 50;
        await grantXpSafe(finalXp);
        return { finalXp, onTimeBonus: onTime, nextUnlockedTopic };
      }

      if (committedMode === 'tier_skip') {
        const tierObj = activeExamSession?.tierObj || langData.tiers.find((t) => t.id === activeTierId);
        const skipPassed = score10 >= 8.0;
        if (!skipPassed || !tierObj) {
          await grantXpSafe(12);
          return { finalXp: 12, onTimeBonus: false };
        }
        const curTierIdx = Math.max(0, langData.tiers.findIndex((t) => t.id === tierObj.id));
        // Unlock all tiers up to curTierIdx + 1 and certify curTierIdx!
        slot.unlockedTierIndex = Math.max(slot.unlockedTierIndex || 0, Math.min(langData.tiers.length - 1, curTierIdx + 1));
        const certRec = {
          score10: Math.max(Number(slot.certifiedTiers[tierObj.id]?.score10) || 0, score10),
          correct: stats.correct,
          total: stats.total,
          certifiedAt: now,
          viaSkipExam: true,
          onTime: true
        };
        slot.certifiedTiers[tierObj.id] = certRec;
        const tierTopics = langData.topics.filter((x) => x.tierId === tierObj.id);
        for (const ttp of tierTopics) {
          if (!slot.unlockedTopicIds.includes(ttp.id)) slot.unlockedTopicIds.push(ttp.id);
          slot.passedTopics[ttp.id] = {
            passed: true,
            bestScore10: Math.max(Number(slot.passedTopics[ttp.id]?.bestScore10) || 0, score10),
            lastScore10: score10,
            passedAt: now,
            onTime: true
          };
          await syncPassedTopicToProfileMastered(ttp.id);
        }
        let nextTierObj = null;
        if (curTierIdx + 1 < langData.tiers.length) {
          nextTierObj = langData.tiers[curTierIdx + 1];
          slot.tierDeadlines[nextTierObj.id] = slot.tierDeadlines[nextTierObj.id] || (now + TIER_DEADLINE_MS);
          const nextTopics = langData.topics.filter((x) => x.tierId === nextTierObj.id);
          if (nextTopics[0]) {
            if (!slot.unlockedTopicIds.includes(nextTopics[0].id)) slot.unlockedTopicIds.push(nextTopics[0].id);
            slot.topicDeadlines[nextTopics[0].id] = slot.topicDeadlines[nextTopics[0].id] || (now + TOPIC_DEADLINE_MS);
          }
        }
        slot.updatedAt = now;
        await saveMasteryStore();
        await grantXpSafe(120);
        const p = getUserProfile?.() || {};
        const enrichedProfile = studentName ? { ...p, displayName: studentName } : p;
        setTimeout(() => {
          openHonorCertificateModal({ langMeta, tierObj, certRecord: certRec, userProfile: enrichedProfile });
        }, 220);
        return { finalXp: 120, onTimeBonus: true, nextTierObj, certRec };
      }

      if (committedMode === 'tier_final') {
        const tierObj = activeExamSession?.tierObj || langData.tiers.find((t) => t.id === activeTierId);
        if (!passed || !tierObj) {
          await grantXpSafe(10);
          return { finalXp: 10, onTimeBonus: false };
        }
        const tierDeadline = Number(slot.tierDeadlines[tierObj.id]) || (now + TIER_DEADLINE_MS);
        const onTime = now <= tierDeadline;
        const certRec = {
          score10: Math.max(Number(slot.certifiedTiers[tierObj.id]?.score10) || 0, score10),
          correct: stats.correct,
          total: stats.total,
          certifiedAt: now,
          onTime: Boolean(slot.certifiedTiers[tierObj.id]?.onTime || onTime)
        };
        slot.certifiedTiers[tierObj.id] = certRec;
        if (onTime) {
          const tierBadge = `tier_warrior_${tierObj.id}`;
          if (!slot.disciplineBadges.includes(tierBadge)) slot.disciplineBadges.push(tierBadge);
        }

        const curTierIdx = langData.tiers.findIndex((t) => t.id === tierObj.id);
        let nextTierObj = null;
        if (curTierIdx >= 0 && curTierIdx + 1 < langData.tiers.length) {
          slot.unlockedTierIndex = Math.max(slot.unlockedTierIndex || 0, curTierIdx + 1);
          nextTierObj = langData.tiers[curTierIdx + 1];
          slot.tierDeadlines[nextTierObj.id] = slot.tierDeadlines[nextTierObj.id] || (now + TIER_DEADLINE_MS);
          const nextTierTopics = langData.topics.filter((x) => x.tierId === nextTierObj.id);
          if (nextTierTopics[0]) {
            if (!slot.unlockedTopicIds.includes(nextTierTopics[0].id)) slot.unlockedTopicIds.push(nextTierTopics[0].id);
            slot.topicDeadlines[nextTierTopics[0].id] = slot.topicDeadlines[nextTierTopics[0].id] || (now + TOPIC_DEADLINE_MS);
          }
        }
        slot.updatedAt = now;
        await saveMasteryStore();
        const finalXp = onTime ? 160 : 80;
        await grantXpSafe(finalXp);

        const p = getUserProfile?.() || {};
        const enrichedProfile = studentName ? { ...p, displayName: studentName } : p;
        setTimeout(() => {
          openHonorCertificateModal({ langMeta, tierObj, certRecord: certRec, userProfile: enrichedProfile });
        }, 220);

        return { finalXp, onTimeBonus: onTime, nextTierObj, certRec };
      }

      if (committedMode === 'periodic_recall') {
        slot.lastPeriodicRecallAt = now;
        slot.nextPeriodicRecallAt = now + PERIODIC_RECALL_MS;
        slot.periodicRecallHistory = [
          ...(slot.periodicRecallHistory || []).slice(-29),
          { at: now, score10, correct: stats.correct, total: stats.total }
        ];
        slot.updatedAt = now;
        await saveMasteryStore();
        await grantXpSafe(45);
        return { finalXp: 45 };
      }

      await grantXpSafe(xpEarned || 25);
      await refreshExamStore();
      return { finalXp: xpEarned || 25 };
    }

    function normalizeDrillAns(str) {
      return String(str || '')
        .normalize('NFC')
        .replace(/[。！？.!?，、]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
    }

    function render() {
      if (!rootMount) return;
      if (activeRunnerHandle?.destroy) {
        activeRunnerHandle.destroy();
        activeRunnerHandle = null;
      }

      const p = getUserProfile?.() || {};
      const currentProfileLang = resolveLang(p);
      if (currentProfileLang !== activeLang) {
        syncDefaultsFromProfile();
      }
      if (ensureUnlockedDeadlinesInitialized(activeLang)) {
        saveMasteryStore();
      }

      const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(activeLang) || {
        nameVi: 'Tiếng Anh',
        standardName: 'Chuẩn CEFR',
        analyzerPlaceholder: 'Nhập câu bất kỳ để phân tích cấu trúc ngữ pháp...'
      };

      // Active Exam / Committed Test Worksheet View
      if (activeExamSession && root.TeleCore?.GrammarExamRunner) {
        const { exam, topic, tierObj } = activeExamSession;
        exam.lang = activeLang;
        activeRunnerHandle = root.TeleCore.GrammarExamRunner.mountExamWorksheetRunner({
          container: rootMount,
          exam,
          topic: { ...topic, lang: activeLang },
          onBack: async () => {
            activeExamSession = null;
            await refreshExamStore();
            render();
          },
          onExamGraded: (payload) => handleCommittedExamGraded(payload),
          onRetakeCommittedExam: () => {
            if (exam.committedMode === 'topic_output') launchTopicOutputExam(topic);
            else if (exam.committedMode === 'tier_final' && tierObj) launchTierFinalExam(tierObj);
            else if (exam.committedMode === 'tier_skip' && tierObj) launchTierSkipExam(tierObj);
            else if (exam.committedMode === 'discipline') launchDisciplineDrill(topic);
          },
          onContinueAfterPass: (_stats, hookResult) => {
            if (exam.committedMode === 'discipline') {
              launchTopicOutputExam(topic);
              return;
            }
            if ((exam.committedMode === 'tier_final' || exam.committedMode === 'tier_skip') && hookResult?.nextTierObj) {
              activeTierId = hookResult.nextTierObj.id;
            }
            activeExamSession = null;
            render();
            document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
        return;
      }

      const slot = getLangSlot(activeLang);
      const langData = GRAMMAR_CURRICULUM[activeLang] || GRAMMAR_CURRICULUM.en;
      if (!langData.tiers.some((t) => t.id === activeTierId)) {
        activeTierId = langData.tiers[0]?.id || '';
      }

      const totalTopics = (langData.topics || []).length;
      const passedTopicIdsSet = new Set(
        Object.keys(slot.passedTopics || {}).filter((k) => slot.passedTopics[k]?.passed)
      );
      const doneTopics = (langData.topics || []).filter((tp) => passedTopicIdsSet.has(tp.id)).length;
      const warriorBadgesCnt = (slot.disciplineBadges || []).length;
      const certifiedCnt = Object.keys(slot.certifiedTiers || {}).length;

      const progressBadge = el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;' }, [
        el('span', { className: 'pill-badge emerald', text: `${langMeta.nameVi}: Đạt đầu ra ${doneTopics}/${totalTopics} bài` }),
        certifiedCnt > 0
          ? el('span', { className: 'pill-badge amber', text: `🎖️ ${certifiedCnt}/${langData.tiers.length} Chứng chỉ Bậc` })
          : null,
        warriorBadgesCnt > 0
          ? el('span', { className: 'pill-badge coral', text: `🔥 Chiến Binh Kỷ Luật ×${warriorBadgesCnt}` })
          : null
      ]);

      const modeSwitch = el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
        slot.placementCompleted && doneTopics > 0
          ? el('button', {
              type: 'button',
              className: 'outline-action-btn',
              style: 'height:32px;padding:0 11px;font-size:12px;',
              text: '🧠 Ôn định kỳ 20 câu',
              onClick: launchPeriodicRecallQuiz
            })
          : null,
        slot.placementCompleted
          ? el('button', {
              type: 'button',
              className: 'outline-action-btn',
              style: 'height:32px;padding:0 11px;font-size:12px;',
              text: '🧭 Thi xếp lớp lại',
              onClick: launchPlacementTest
            })
          : null,
        el('button', {
          type: 'button',
          className: `outline-action-btn ${zenFocusMode ? 'active' : ''}`,
          style: 'height:32px;padding:0 11px;font-size:12px;',
          title: 'Chế độ Tập trung tối đa (Ẩn nhiễu xung quanh khi đọc lý thuyết)',
          text: zenFocusMode ? '🧘 Thoát Zen' : '🧘 Zen Tập trung',
          onClick: () => {
            zenFocusMode = !zenFocusMode;
            document.body?.classList?.toggle('tele-zen-focus-active', zenFocusMode);
            render();
          }
        }),
        el('div', { className: 'stage-switcher' }, [
          el('button', {
            type: 'button',
            className: `stage-mode-btn ${activeTab === 'curriculum' ? 'active' : ''}`,
            text: 'Khoá học Cam kết Đầu ra',
            onClick: () => { activeTab = 'curriculum'; render(); }
          }),
          el('button', {
            type: 'button',
            className: `stage-mode-btn ${activeTab === 'analyzer' ? 'active' : ''}`,
            text: 'Phân tích câu',
            onClick: () => { activeTab = 'analyzer'; render(); }
          })
        ])
      ]);

      const topBarCard = el('div', { className: 'tele-reader-toolbar-card' }, [
        progressBadge,
        modeSwitch
      ]);

      if (activeTab === 'analyzer') {
        const inp = el('input', {
          type: 'text',
          className: 'search-input',
          style: 'padding-left:14px;flex:1;',
          placeholder: langMeta.analyzerPlaceholder || `Nhập cụm từ hoặc câu ${langMeta.nameVi} bất kỳ để phân tích cấu trúc ngữ pháp...`
        });
        const outBox = el('div', { className: 'struct-output-box hidden', style: 'margin-top:12px;' });
        const runBtn = el('button', {
          type: 'button',
          className: 'emerald-action-btn',
          text: 'Phân tích cấu trúc',
          onClick: () => onRunSentenceAnalyzer?.(inp.value, false, outBox)
        });
        const aiBtn = el('button', {
          type: 'button',
          className: 'outline-action-btn',
          text: 'Phân tích sâu bằng AI',
          onClick: () => onRunSentenceAnalyzer?.(inp.value, true, outBox)
        });
        rootMount.replaceChildren(
          topBarCard,
          el('div', { className: 'tele-panel-card' }, [
            el('h3', { text: `Phân Tích Cấu Trúc Ngữ Pháp ${langMeta.nameVi}` }),
            el('p', { className: 'section-sub', text: `Dán một cụm từ hoặc câu ${langMeta.nameVi} từ bài đọc, sách hay phụ đề video để xem vai trò ngữ pháp, cấu trúc mệnh đề và nghĩa sát ngữ cảnh.` }),
            el('div', { className: 'analyzer-input-row' }, [inp, runBtn, aiBtn]),
            outBox
          ])
        );
        return;
      }

      // 1. FIRST-VISIT DIAGNOSTIC PLACEMENT TEST GATE PER LANGUAGE
      if (!slot.placementCompleted) {
        const onboardingGate = el('div', { className: 'tele-panel-card tele-grammar-onboarding-gate' }, [
          el('div', { className: 'tele-card-kicker', text: `🧭 CỔNG ĐỊNH VỊ ĐẦU VÀO • KHOÁ HỌC NGỮ PHÁP ${langMeta.nameVi.toUpperCase()} CAM KẾT ĐẦU RA` }),
          el('h3', { style: 'font-size:21px;font-weight:800;margin-top:4px;color:var(--text);', text: `Chào mừng bạn đến với Lộ trình Ngữ pháp ${langMeta.nameVi} Thực chiến!` }),
          el('p', { style: 'font-size:14px;color:var(--text-soft);line-height:1.62;margin-top:6px;', text: 'Khoá học được thiết kế theo kỷ luật Cam Kết Đầu Ra: mỗi chuyên đề gồm 7 khối trực quan dễ nhớ, đi kèm thời hạn cam kết 72 giờ và Bài Thi Đầu Ra 20 câu (> 5.0/10 điểm mới mở khóa bài tiếp theo; hoàn thành bậc học nhận Chứng Chỉ Vinh Danh 3D).' }),
          el('div', { className: 'tele-onboarding-choices-grid' }, [
            el('div', { className: 'tele-onboarding-choice-card is-primary' }, [
              el('span', { className: 'pill-badge emerald', text: 'KHUYÊN DÙNG NẾU ĐÃ BIẾT CƠ BẢN' }),
              el('h4', { style: 'font-size:16.5px;font-weight:800;margin-top:8px;', text: '🧭 Làm Bài Kiểm Tra Xếp Lớp Đầu Vào (20 Câu)' }),
              el('p', { style: 'font-size:13px;color:var(--muted);line-height:1.5;margin:6px 0 14px;', text: 'Phân bổ đều qua 5 vùng trình độ (từ Sơ cấp lên Cao cấp) kết hợp Tự điền khuyết, Sửa lỗi, Dựng câu & Trắc nghiệm bẫy. Chấm bậc thang ≥ 75% mỗi vùng để mở khóa đúng trình độ thực của bạn.' }),
              el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                style: 'width:100%;justify-content:center;height:40px;',
                text: '🚀 Bắt Đầu Bài Xếp Lớp 20 Câu (18 Phút)',
                onClick: launchPlacementTest
              })
            ]),
            el('div', { className: 'tele-onboarding-choice-card' }, [
              el('span', { className: 'pill-badge teal', text: 'DÀNH CHO NGƯỜI MẤT GỐC / MỚI BẮT ĐẦU' }),
              el('h4', { style: 'font-size:16.5px;font-weight:800;margin-top:8px;', text: '🌱 Học Bài Bản Từ Bài 1 (Nền Tảng Sơ Cấp)' }),
              el('p', { style: 'font-size:13px;color:var(--muted);line-height:1.5;margin:6px 0 14px;', text: `Bỏ qua bài xếp lớp để xây gốc vững chắc ngay từ Chuyên đề 1 của ${langData.tiers[0]?.title || 'Bậc 1'}, kèm đồng hồ cam kết 72 giờ/bài.` }),
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                style: 'width:100%;justify-content:center;height:40px;',
                text: '🌱 Vào Học Ngay Từ Bài 1 →',
                onClick: startFromLessonOneBeginner
              })
            ])
          ])
        ]);
        rootMount.replaceChildren(topBarCard, onboardingGate);
        return;
      }

      // 2. 3-DAY PERIODIC RECALL QUIZ BANNER (Non-punitive, never locks progress!)
      const now = Date.now();
      const isPeriodicRecallDue = doneTopics > 0 && slot.nextPeriodicRecallAt > 0 && now >= slot.nextPeriodicRecallAt;
      const periodicRecallBanner = isPeriodicRecallDue
        ? el('div', { className: 'tele-panel-card tele-periodic-recall-banner' }, [
            el('div', { style: 'flex:1;min-width:240px;' }, [
              el('div', { className: 'tele-card-kicker', style: 'color:#0D9488;', text: '🧠 CHU KỲ ÔN TẬP ĐỊNH KỲ 3 NGÀY / LẦN' }),
              el('strong', { style: 'font-size:16px;color:var(--text);', text: `Đã đến lịch Gợi Nhớ Dài Hạn 20 câu tổng hợp (${doneTopics} chuyên đề ${langMeta.nameVi} đã học)!` }),
              el('p', { style: 'font-size:12.8px;color:var(--muted);margin-top:3px;', text: 'Bài ôn tập không yêu cầu điểm tối thiểu và không bao giờ khóa lùi tiến độ — giúp não bộ khắc sâu cấu trúc chống quên.' })
            ]),
            el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              text: '🧠 Làm Bài Ôn Định Kỳ 20 Câu (+45 XP)',
              onClick: launchPeriodicRecallQuiz
            })
          ])
        : null;

      const totalEarnedStars = (langData.topics || []).reduce((sum, t) => sum + computeTopicStars(t, slot), 0);
      const maxCurriculumStars = totalTopics * 3;
      const roadmapHeroStrip = zenFocusMode
        ? null
        : buildRoadmapHeroStripDom({
            profile: p,
            langNameVi: langMeta.nameVi,
            totalStars: totalEarnedStars,
            maxStars: maxCurriculumStars,
            doneCount: doneTopics,
            totalCount: totalTopics,
            titleKicker: `BẢN ĐỒ HÀNH TRÌNH NGỮ PHÁP 6 BẬC • ${langMeta.standardName || 'CHUẨN QUỐC TẾ'}`,
            subtitleVi: `Chinh phục ${langData.tiers.length} chặng từ gốc tới đỉnh cao (${totalTopics} chuyên đề) • Tích sao 1★–3★ mỗi bài hoặc Thi vượt cấp chặng (≥ 8.0/10).`
          });

      // 3. PROGRESSIVE 6-STAGE JOURNEY MAP TIER CARDS GRID
      const tierGrid = el('div', { className: 'tele-grammar-tier-grid is-6tier-map' },
        langData.tiers.map((tr, tIdx) => {
          const isTierUnlocked = tIdx <= (slot.unlockedTierIndex || 0);
          const isTierCertified = Boolean(slot.certifiedTiers?.[tr.id]);
          const tierTopics = langData.topics.filter((t) => t.tierId === tr.id);
          const doneCnt = tierTopics.filter((t) => passedTopicIdsSet.has(t.id)).length;
          const tierStars = tierTopics.reduce((acc, t) => acc + computeTopicStars(t, slot), 0);
          const tierMaxStars = tierTopics.length * 3;
          const pct = tierTopics.length ? Math.round((doneCnt / tierTopics.length) * 100) : 0;
          const tierRem = slot.tierDeadlines?.[tr.id] ? formatDeadlineRemaining(slot.tierDeadlines[tr.id], now) : null;

          return el(
            'div',
            {
              role: 'button',
              tabIndex: 0,
              className: `tele-grammar-tier-card ${tr.id === openedTierId && !searchKeyword ? 'active' : ''} ${!isTierUnlocked ? 'is-locked-tier' : ''} ${isTierCertified ? 'is-certified-tier' : ''}`,
              onClick: () => {
                if (!isTierUnlocked) {
                  return;
                }
                searchKeyword = '';
                activeTierId = tr.id;
                openedTierId = tr.id;
                render();
                scrollGrammarViewportTop();
              }
            },
            [
              el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;flex-wrap:wrap;' }, [
                el('span', { className: `pill-badge ${isTierCertified ? 'amber' : isTierUnlocked ? 'emerald' : 'purple'}`, text: `${!isTierUnlocked ? '🔒 ' : isTierCertified ? '🎖️ ' : `Chặng 0${tIdx + 1} • `}${tr.badge}` }),
                el('span', { style: 'font-size:11.5px;font-weight:800;color:#D97706;', text: `⭐ ${tierStars}/${tierMaxStars}★ • ${doneCnt}/${tierTopics.length} bài` })
              ]),
              el('strong', { style: 'font-size:14.8px;color:var(--text);margin-top:4px;', text: tr.title }),
              el('p', { style: 'font-size:12px;color:var(--muted);line-height:1.45;', text: tr.summary }),
              isTierUnlocked && !isTierCertified && tierRem
                ? el('div', { style: `font-size:11px;font-weight:700;margin-top:4px;color:${tierRem.overdue ? '#DC2626' : '#0D9488'};`, text: `📅 Cam kết Bậc: ${tierRem.text}` })
                : isTierCertified
                ? el('div', { style: 'font-size:11px;font-weight:800;margin-top:4px;color:#D97706;', text: `🏆 Đã cấp Chứng chỉ (${slot.certifiedTiers[tr.id].score10}/10)` })
                : null,
              el('div', { className: 'sb-xp-track', style: 'margin-top:auto;' }, [
                el('div', { className: 'sb-xp-fill', style: `width:${pct}%;` })
              ]),
              el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px;flex-wrap:wrap;' }, [
                isTierUnlocked
                  ? el('span', { className: 'tele-folder-open-cue', text: `📂 Mở ${tierTopics.length} bài giảng →` })
                  : el('span', { style: 'font-size:11.2px;color:var(--muted);', text: 'Đang khóa lũy tiến' }),
                !isTierCertified
                  ? el('button', {
                      type: 'button',
                      className: 'outline-action-btn tele-tier-skip-btn',
                      style: 'height:27px;padding:0 9px;font-size:11.2px;',
                      title: 'Đạt ≥ 8.0/10 (16/20 câu) để mở khóa vượt cấp & nhận Chứng chỉ chặng này ngay!',
                      text: '⚡ Thi vượt cấp chặng',
                      onClick: (ev) => {
                        ev.stopPropagation();
                        launchTierSkipExam(tr);
                      }
                    })
                  : null
              ])
            ]
          );
        })
      );

      const activeTierIdx = Math.max(0, langData.tiers.findIndex((t) => t.id === activeTierId));
      if (activeTierIdx > (slot.unlockedTierIndex || 0)) {
        activeTierId = langData.tiers[slot.unlockedTierIndex || 0]?.id || langData.tiers[0].id;
      }
      const activeTierObj = langData.tiers.find((t) => t.id === activeTierId) || langData.tiers[0];

      const kwInp = el('input', {
        type: 'text',
        className: 'search-input',
        style: 'max-width:340px;padding-left:14px;',
        placeholder: `Tìm chuyên đề đã mở khóa (${langMeta.nameVi})...`,
        value: searchKeyword
      });
      kwInp.addEventListener('input', () => {
        const hadQuery = Boolean(searchKeyword.trim());
        searchKeyword = kwInp.value;
        const hasQuery = Boolean(searchKeyword.trim());
        if (!openedTierId && hadQuery !== hasQuery) {
          render();
          const freshInp = rootMount?.querySelector?.('input.search-input');
          if (freshInp) {
            freshInp.focus();
            const len = freshInp.value.length;
            try { freshInp.setSelectionRange(len, len); } catch {}
          }
          return;
        }
        renderTopicsList();
      });

      const topicsContainer = el('div', { className: 'tele-grammar-topics-stack' });

      function isTopicUnlockedInCurriculum(tp) {
        const tIdx = langData.tiers.findIndex((t) => t.id === tp.tierId);
        if (tIdx > (slot.unlockedTierIndex || 0)) return false;
        if (slot.unlockedTopicIds.includes(tp.id) || passedTopicIdsSet.has(tp.id)) return true;
        const sameTier = langData.topics.filter((x) => x.tierId === tp.tierId);
        const pos = sameTier.findIndex((x) => x.id === tp.id);
        if (pos <= 0) return true;
        return passedTopicIdsSet.has(sameTier[pos - 1].id);
      }

      function renderTopicsList() {
        topicsContainer.replaceChildren();
        const q = searchKeyword.trim().toLowerCase();
        const filtered = langData.topics.filter((tp) => {
          if (q) {
            const hay = `${tp.title} ${tp.formula} ${tp.usageVi} ${tp.mistakeVi}`.toLowerCase();
            return hay.includes(q);
          }
          return tp.tierId === activeTierId;
        });

        if (!filtered.length) {
          topicsContainer.appendChild(
            el('div', { className: 'empty-state-box', text: `Không tìm thấy chủ điểm ngữ pháp ${langMeta.nameVi} khớp từ khóa.` })
          );
          return;
        }

        filtered.forEach((rawTp, idx) => {
          const tp = enrichTopicTo7Blocks(rawTp, activeLang);
          const unlocked = isTopicUnlockedInCurriculum(tp);
          const passRec = slot.passedTopics?.[tp.id];
          const isPassed = Boolean(passRec?.passed);

          // LOCKED FUTURE TOPIC CARD (Clean, zero spoiler clutter, clear progressive requirement)
          if (!unlocked) {
            const sameTier = langData.topics.filter((x) => x.tierId === tp.tierId);
            const pos = sameTier.findIndex((x) => x.id === tp.id);
            const prevTitle = pos > 0 ? sameTier[pos - 1].title : 'bài học trước';
            topicsContainer.appendChild(
              el('article', { className: 'tele-grammar-card is-locked-topic' }, [
                el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
                  el('div', {}, [
                    el('div', { style: 'display:flex;gap:8px;align-items:center;margin-bottom:4px;' }, [
                      el('span', { className: 'pill-badge purple', text: `🔒 Chuyên đề ${idx + 1} • Đang khóa` }),
                      el('span', { className: 'pill-badge teal', text: tp.tag })
                    ]),
                    el('h4', { style: 'font-size:16.5px;font-weight:800;color:var(--muted);', text: tp.title }),
                    el('p', { style: 'font-size:12.8px;color:var(--muted);margin-top:4px;', text: `Hoàn thành Bài Thi Đầu Ra 20 câu (> 5.0/10 điểm) của «${prevTitle}» để mở khóa toàn bộ 7 khối bài giảng & bộ đề của chuyên đề này.` })
                  ]),
                  el('span', { className: 'tele-lock-pill-indicator', text: '🔒 Yêu cầu > 5.0/10 bài trước' })
                ])
              ])
            );
            return;
          }

          // UNLOCKED TOPIC: RENDER ALL 7 DISTINCT FUNCTIONAL BLOCKS
          const deadlineMs = slot.topicDeadlines?.[tp.id] || (now + TOPIC_DEADLINE_MS);
          const remInfo = formatDeadlineRemaining(deadlineMs, now);
          const isOverdue = !isPassed && remInfo.overdue;

          // Khối 1: Hiểu bản chất trong 10 giây
          const block1Essence = el('div', { className: 'tele-gram-block7 block-essence' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '1️⃣ 💡 HIỂU BẢN CHẤT TRONG 10 GIÂY' }),
            el('p', { style: 'font-size:14px;color:var(--text);line-height:1.58;font-weight:500;', text: tp.essence10s })
          ]);

          // Khối 2: Công thức tách màu thành phần + Khẩu quyết nhớ lâu 5 giây
          const block2Formula = el('div', { className: 'tele-gram-block7 block-formula' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '2️⃣ 🧩 CÔNG THỨC TÁCH MÀU THÀNH PHẦN & MẸO NHỚ 5 GIÂY' }),
            buildColorCodedFormulaDom(tp.formula),
            el('div', { className: 'tele-gram-mnemonic-strip' }, [
              el('strong', { text: '🔑 Khẩu quyết 5 giây: ' }),
              el('span', { text: tp.mnemonic5s })
            ])
          ]);

          // Khối 3: 3 Tình huống vận dụng thực chiến + Giọng đọc Neural
          const block3Scenarios = el('div', { className: 'tele-gram-block7 block-scenarios' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '3️⃣ 🗣️ 3 TÌNH HUỐNG VẬN DỤNG THỰC CHIẾN (BẤM NGHE GIỌNG NEURAL BẢN XỨ)' }),
            el('div', { className: 'tele-gram-scenarios-grid' },
              tp.scenarios.map((sc) =>
                el('div', { className: 'tele-gram-scenario-card' }, [
                  el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px;' }, [
                    el('span', { style: 'font-size:11.5px;font-weight:800;color:var(--emerald);', text: sc.role }),
                    el('div', { style: 'display:flex;gap:5px;align-items:center;' }, [
                      el('button', {
                        type: 'button',
                        className: 'outline-action-btn',
                        style: 'height:27px;padding:0 8px;font-size:11px;',
                        text: '🔊 Nghe',
                        onClick: () => speakNeural(sc.target, 0.95, activeLang)
                      }),
                      onSaveReviewCard
                        ? el('button', {
                            type: 'button',
                            className: 'outline-action-btn',
                            style: 'height:27px;padding:0 8px;font-size:11px;',
                            text: savedReviewKeys.has(`${tp.id}_${sc.target}`) ? '✓ Đã lưu' : '+ Lưu Ôn Tập',
                            onClick: async () => {
                              savedReviewKeys.add(`${tp.id}_${sc.target}`);
                              await onSaveReviewCard({
                                lang: activeLang,
                                word: sc.target,
                                translation: sc.vi,
                                context: sc.target,
                                contextVi: sc.vi,
                                grammarTag: tp.tag || 'Mẫu câu Ngữ pháp',
                                nuanceNote: `${tp.title} — Công thức: ${tp.formula}`
                              });
                              renderTopicsList();
                            }
                          })
                        : null
                    ])
                  ]),
                  el('div', { style: 'font-weight:700;color:var(--text);font-size:14px;line-height:1.45;', text: sc.target }),
                  el('div', { style: 'font-size:12.5px;color:var(--muted);margin-top:3px;', text: `→ ${sc.vi}` })
                ])
              )
            )
          ]);

          // Khối 4: Bảng đối chiếu 2 cột "❌ Người Việt hay sai" vs "✅ Bản xứ nói chuẩn"
          const block4Contrast = el('div', { className: 'tele-gram-block7 block-contrast' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '4️⃣ ⚖️ BẢNG ĐỐI CHIẾU TRỰC QUAN: LỖI NGƯỜI VIỆT HAY MẮC VS CHUẨN BẢN XỨ' }),
            el('div', { className: 'tele-gram-contrast-2col' }, [
              el('div', { className: 'tele-contrast-col is-wrong' }, [
                el('div', { className: 'tele-contrast-badge wrong', text: '❌ NGƯỜI VIỆT HAY NÓI / VIẾT SAI' }),
                el('div', { style: 'font-weight:700;color:#B91C1C;font-size:13.8px;margin-top:6px;', text: tp.wrongExample }),
                el('p', { style: 'font-size:12.5px;color:var(--text-soft);margin-top:5px;line-height:1.48;', text: tp.mistakeVi })
              ]),
              el('div', { className: 'tele-contrast-col is-right' }, [
                el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:6px;' }, [
                  el('span', { className: 'tele-contrast-badge right', text: '✅ NGƯỜI BẢN XỨ NÓI CHUẨN' }),
                  el('button', {
                    type: 'button',
                    className: 'outline-action-btn',
                    style: 'height:26px;padding:0 8px;font-size:11px;',
                    text: '🔊 Nghe câu chuẩn',
                    onClick: () => speakNeural(tp.rightExample, 0.95, activeLang)
                  })
                ]),
                el('div', { style: 'font-weight:800;color:#047857;font-size:14.2px;margin-top:6px;', text: tp.rightExample }),
                el('p', { style: 'font-size:12.5px;color:var(--muted);margin-top:5px;', text: 'Đúng chuẩn trật tự từ, hình thái chia từ và sắc thái tự nhiên của người bản ngữ.' })
              ])
            ])
          ]);

          // Khối 5: 3 Câu tương tác vận dụng nhanh tại chỗ
          const block5QuickDrills = el('div', { className: 'tele-gram-block7 block-drills' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '5️⃣ ⚡ VẬN DỤNG NHANH TẠI CHỖ (3 CÂU CHẤM TỨC THÌ)' }),
            ...tp.drills.map((dr, dIdx) => {
              const dKey = `${tp.id}_d${dIdx}`;
              const st = drillInputsState[dKey] || { value: '', checked: false };
              const isOk = st.checked && normalizeDrillAns(st.value) === normalizeDrillAns(dr.ans);
              const dInp = el('input', {
                type: 'text',
                className: 'form-control',
                style: 'max-width:190px;height:32px;font-size:12.8px;',
                placeholder: 'Điền đáp án...',
                value: st.value
              });
              const feedbackEl = el('div', {
                style: 'font-size:12.2px;margin-top:5px;',
                className: st.checked ? '' : 'hidden'
              });
              const updateFeedbackDom = (curSt) => {
                if (!curSt.checked) {
                  feedbackEl.classList.add('hidden');
                  return;
                }
                feedbackEl.classList.remove('hidden');
                const right = normalizeDrillAns(curSt.value) === normalizeDrillAns(dr.ans);
                feedbackEl.style.color = right ? 'var(--emerald)' : '#DC2626';
                feedbackEl.textContent = right
                  ? `✅ Chính xác («${dr.ans}»)! ${dr.explain}`
                  : `❌ Đáp án chuẩn: «${dr.ans}» — ${dr.explain}`;
              };
              updateFeedbackDom(st);
              dInp.addEventListener('input', () => {
                drillInputsState[dKey] = { value: dInp.value, checked: false };
                updateFeedbackDom(drillInputsState[dKey]);
              });
              dInp.addEventListener('keydown', (ev) => {
                if (ev.key === 'Enter') {
                  ev.preventDefault();
                  drillInputsState[dKey] = { value: dInp.value, checked: true };
                  updateFeedbackDom(drillInputsState[dKey]);
                }
              });
              const checkBtn = el('button', {
                type: 'button',
                className: isOk ? 'emerald-action-btn' : 'outline-action-btn',
                style: 'height:32px;padding:0 11px;font-size:12px;',
                text: 'Chấm ngay',
                onClick: () => {
                  drillInputsState[dKey] = { value: dInp.value, checked: true };
                  updateFeedbackDom(drillInputsState[dKey]);
                }
              });
              return el('div', { style: 'padding:7px 0;border-top:1px dashed rgba(148,163,184,0.25);' }, [
                el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;' }, [
                  el('span', { style: 'font-size:13px;color:var(--text);flex:1;min-width:200px;', text: `${dIdx + 1}. ${dr.q}` }),
                  el('div', { style: 'display:flex;gap:6px;align-items:center;' }, [dInp, checkBtn])
                ]),
                feedbackEl
              ]);
            })
          ]);

          // Khối 6: Kệ Đề Ôn Tập Tự Do 3 Cấp Độ
          const topicWithLang = { ...tp, lang: activeLang };
          const block6Shelf = root.TeleCore?.GrammarExamRunner?.renderTopicExamShelf
            ? el('div', { className: 'tele-gram-block7 block-shelf' }, [
                el('div', { className: 'tele-gram-b7-kicker', style: 'margin-bottom:8px;', text: '6️⃣ 📚 KỆ ĐỀ ÔN TẬP TỰ DO 3 CẤP ĐỘ (LUYỆN KHÔNG GIỚI HẠN TRƯỚC KHI THI ĐẦU RA)' }),
                root.TeleCore.GrammarExamRunner.renderTopicExamShelf({
                  topic: topicWithLang,
                  examStore: cachedExamStore,
                  onOpenExam: (examObj, topicObj) => {
                    examObj.lang = activeLang;
                    activeExamSession = { exam: examObj, topic: { ...topicObj, lang: activeLang } };
                    render();
                    document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                  onGenerateNewExam: (topicObj) => handleGenerateNewExam(topicObj)
                })
              ])
            : null;

          // Khối 7: Khu vực Cam kết Thời hạn & Thi Đầu Ra 20 Câu
          const block7OutputGate = el('div', {
            className: `tele-gram-block7 block-output-gate ${isPassed ? 'is-passed' : isOverdue ? 'is-overdue' : 'is-active'}`
          }, [
            el('div', { style: 'display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;' }, [
              el('div', { style: 'flex:1;min-width:240px;' }, [
                el('div', { className: 'tele-gram-b7-kicker', text: '7️⃣ 🏅 CAM KẾT THỜI HẠN 72 GIỜ & KỲ THI ĐẦU RA MỞ KHÓA BÀI TIẾP (20 CÂU)' }),
                isPassed
                  ? el('div', {}, [
                      el('strong', { style: 'font-size:15.5px;color:#047857;', text: `✅ ĐÃ ĐẠT CHUẨN ĐẦU RA: ${passRec.bestScore10} / 10 điểm${passRec.onTime ? ' • 🔥 Huy hiệu Chiến Binh Kỷ Luật' : ''}` }),
                      el('p', { style: 'font-size:12.8px;color:var(--muted);margin-top:3px;', text: 'Bạn đã chính thức mở khóa chuyên đề kế tiếp! Bạn vẫn có thể thi lại đề 20 câu mới bất cứ lúc nào để phá kỷ lục điểm số.' })
                    ])
                  : isOverdue
                  ? el('div', {}, [
                      el('strong', { style: 'font-size:15.5px;color:#DC2626;', text: '⚠️ ĐÃ QUÁ HẠN CAM KẾT 72 GIỜ CỦA BÀI HỌC NÀY!' }),
                      el('p', { style: 'font-size:12.8px;color:var(--text-soft);margin-top:3px;', text: 'Để rèn tính kỷ luật tự giác, hãy hoàn thành Bài Rèn Kỷ Luật (10 câu • đạt > 5.0/10) để đặt lại đồng hồ cam kết 72 giờ và mở khóa lại Bài Thi Đầu Ra.' })
                    ])
                  : el('div', {}, [
                      el('strong', { style: 'font-size:15.5px;color:var(--text);', text: `⏱ Thời hạn cam kết chuyên đề: ${remInfo.text}` }),
                      el('p', { style: 'font-size:12.8px;color:var(--text-soft);margin-top:3px;', text: '🔥 Vượt qua Bài Thi Đầu Ra 20 câu (> 5.0 / 10 điểm) trước khi hết hạn để nhận Huy hiệu Chiến Binh Kỷ Luật + Nhân đôi điểm thưởng (x2 XP = +100 XP)!' })
                    ])
              ]),
              el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
                isOverdue
                  ? el('button', {
                      type: 'button',
                      className: 'emerald-action-btn',
                      style: 'background:#DC2626;border-color:#DC2626;',
                      text: '⚡ Làm Bài Rèn Kỷ Luật (10 Câu) Để Gia Hạn →',
                      onClick: () => launchDisciplineDrill(tp)
                    })
                  : el('button', {
                      type: 'button',
                      className: 'emerald-action-btn',
                      text: isPassed ? '🔄 Thi lại Đề Đầu Ra 20 Câu Mới' : '🏅 Vào Thi Đầu Ra 20 Câu (> 5.0/10) →',
                      onClick: () => launchTopicOutputExam(tp)
                    })
              ])
            ])
          ]);

          const topicStars = computeTopicStars(tp, slot);
          const starVisual = '★'.repeat(topicStars) + '☆'.repeat(3 - topicStars);
          const isNoteOpen = openNotesTopicIds.has(tp.id);
          const existingNote = grammarNotes[tp.id] || '';
          const blockStepBreakdown = buildStepByStepBreakdownDom(tp, activeLang);

          const noteStatusEl = el('small', { style: 'color:var(--emerald);font-weight:700;', text: existingNote ? '✓ Đã lưu sổ tay cá nhân' : '' });
          const noteArea = isNoteOpen
            ? el('div', { className: 'tele-gram-block7 block-notebook' }, [
                el('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;' }, [
                  el('div', { className: 'tele-gram-b7-kicker', text: '📒 SỔ TAY GHI CHÚ CÁ NHÂN (TỰ ĐỘNG LƯU CỤC BỘ)' }),
                  noteStatusEl
                ]),
                (() => {
                  const ta = el('textarea', {
                    className: 'form-control',
                    rows: 3,
                    style: 'width:100%;padding:10px;font-size:13px;line-height:1.5;',
                    placeholder: `Ghi lại mẹo nhớ riêng, ví dụ của bạn hoặc lỗi cần tránh cho chuyên đề «${tp.title}»...`,
                    value: existingNote
                  });
                  ta.addEventListener('input', () => {
                    saveTopicNote(tp.id, ta.value);
                    noteStatusEl.textContent = '✓ Đã lưu tự động';
                  });
                  return ta;
                })()
              ])
            : null;

          topicsContainer.appendChild(
            el('article', {
              className: `tele-grammar-card ${isPassed ? 'is-mastered' : ''}`,
              'data-topic-id': tp.id
            }, [
              el('div', { className: 'tele-grammar-card-head', style: 'display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;' }, [
                el('div', {}, [
                  el('div', { style: 'display:flex;gap:8px;align-items:center;margin-bottom:4px;flex-wrap:wrap;' }, [
                    el('span', { className: 'pill-badge emerald', text: `Chuyên đề ${idx + 1}` }),
                    el('span', { className: 'pill-badge teal', text: tp.tag }),
                    el('span', { className: 'pill-badge amber tele-star-pill', title: '1★: Hoàn thành bài tập • 2★: Thi đạt ≥7.5/10 • 3★: Xuất sắc ≥9.0/10', text: `${starVisual} (${topicStars}/3★)` }),
                    isPassed
                      ? el('span', { className: 'pill-badge amber', text: `✓ Đạt đầu ra ${passRec.bestScore10}/10` })
                      : el('span', { className: `pill-badge ${isOverdue ? 'coral' : 'purple'}`, text: isOverdue ? '⚠️ Quá hạn 72h' : `⏱ ${remInfo.text}` })
                  ]),
                  el('h4', { style: 'font-size:18px;font-weight:800;color:var(--text);', text: tp.title })
                ]),
                el('button', {
                  type: 'button',
                  className: `outline-action-btn ${isNoteOpen || existingNote ? 'active' : ''}`,
                  style: 'height:30px;padding:0 11px;font-size:12px;',
                  text: isNoteOpen ? '▴ Đóng Sổ tay' : existingNote ? '📒 Sổ tay (Đã ghi)' : '📒 Sổ tay ghi chú',
                  onClick: () => {
                    if (openNotesTopicIds.has(tp.id)) openNotesTopicIds.delete(tp.id);
                    else openNotesTopicIds.add(tp.id);
                    renderTopicsList();
                  }
                })
              ]),
              noteArea,
              block1Essence,
              block2Formula,
              blockStepBreakdown,
              block3Scenarios,
              block4Contrast,
              block5QuickDrills,
              block6Shelf,
              block7OutputGate
            ])
          );
        });

        // TIER FINAL CERTIFICATION EXAM CARD AT BOTTOM OF ACTIVE TIER (when not searching)
        if (!q) {
          const tierTopics = langData.topics.filter((x) => x.tierId === activeTierObj.id);
          const allTopicsInTierPassed = tierTopics.length > 0 && tierTopics.every((x) => passedTopicIdsSet.has(x.id));
          const certRec = slot.certifiedTiers?.[activeTierObj.id];
          const nextTier = langData.tiers[activeTierIdx + 1] || null;

          topicsContainer.appendChild(
            el('div', {
              className: `tele-panel-card tele-tier-final-cert-card ${certRec ? 'is-certified' : allTopicsInTierPassed ? 'is-ready' : 'is-locked'}`
            }, [
              el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;' }, [
                el('div', { style: 'flex:1;min-width:250px;' }, [
                  el('div', { className: 'tele-card-kicker', text: `🏆 CHỐT CẤP ĐỘ • KỲ THI TỔNG KẾT ${activeTierObj.badge.toUpperCase()}` }),
                  el('h4', { style: 'font-size:18px;font-weight:800;margin-top:3px;color:var(--text);', text: certRec ? `🎖️ Đã Cấp Chứng Chỉ Vinh Danh ${activeTierObj.title} (${certRec.score10}/10)` : `Kỳ Thi Tổng Kết & Cấp Chứng Chỉ: ${activeTierObj.title} (20 Câu)` }),
                  el('p', { style: 'font-size:13px;color:var(--text-soft);margin-top:4px;line-height:1.5;', text: certRec
                    ? `Chúc mừng bạn đã chinh phục trọn vẹn ${activeTierObj.badge}! Bạn có thể mở lại Chứng chỉ Vinh Danh Linh thú 3D hoặc thi nâng điểm bất cứ lúc nào.`
                    : allTopicsInTierPassed
                    ? `Bạn đã vượt qua đầu ra cả ${tierTopics.length}/${tierTopics.length} chuyên đề! Hãy làm Bài Thi Tổng Kết 20 câu (cần > 5.0/10) để nhận Chứng Chỉ Vinh Danh 3D${nextTier ? ` và mở khóa ${nextTier.badge}` : ''}!`
                    : `🔒 Hoàn thành Bài Thi Đầu Ra (> 5.0/10) của đủ ${tierTopics.length} chuyên đề trong bậc này (hiện tại: ${tierTopics.filter((x) => passedTopicIdsSet.has(x.id)).length}/${tierTopics.length}) để mở khóa Kỳ Thi Tổng Kết Cấp Độ.`
                  })
                ]),
                el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
                  certRec
                    ? el('button', {
                        type: 'button',
                        className: 'emerald-action-btn',
                        text: '🎖️ Xem Chứng Chỉ Vinh Danh 3D',
                        onClick: () => openHonorCertificateModal({ langMeta, tierObj: activeTierObj, certRecord: certRec, userProfile: p })
                      })
                    : null,
                  allTopicsInTierPassed
                    ? el('button', {
                        type: 'button',
                        className: certRec ? 'outline-action-btn' : 'emerald-action-btn',
                        text: certRec ? '🔄 Thi lại Tổng kết Bậc' : '🏆 Vào Thi Tổng Kết Cấp Độ (20 Câu) →',
                        onClick: () => launchTierFinalExam(activeTierObj)
                      })
                    : el('span', { className: 'tele-lock-pill-indicator', text: `🔒 Đạt ${tierTopics.filter((x) => passedTopicIdsSet.has(x.id)).length}/${tierTopics.length} chuyên đề` })
                ])
              ])
            ])
          );
        }
      }

      const isShowingInsideTier = Boolean(openedTierId || searchKeyword.trim());
      if (isShowingInsideTier) {
        renderTopicsList();
      }
      const insideHeaderBar = isShowingInsideTier
        ? el('div', { className: 'tele-panel-card', style: 'padding:14px 18px;' }, [
            el('div', { className: 'tele-drilldown-nav-bar', style: 'margin-bottom:10px;padding-bottom:10px;' }, [
              el('button', {
                type: 'button',
                className: 'outline-action-btn tele-drilldown-back-btn',
                text: `← Quay lại tất cả bậc ngữ pháp (${langData.tiers.length})`,
                onClick: () => {
                  openedTierId = null;
                  searchKeyword = '';
                  render();
                  scrollGrammarViewportTop();
                }
              }),
              kwInp
            ]),
            el('div', {}, [
              el('h3', { text: searchKeyword.trim() ? `Kết quả tìm kiếm chuyên đề ${langMeta.nameVi}` : `${activeTierObj.badge} · ${activeTierObj.title}` }),
              el('p', { className: 'section-sub', style: 'margin-top:3px;', text: `${langMeta.standardName} — 7 khối bài giảng trực quan → Cam kết 72h/bài → Thi đầu ra 20 câu (> 5.0/10) mở khóa lũy tiến & Chứng chỉ Vinh danh 3D.` })
            ])
          ])
        : el('div', { className: 'section-head-row', style: 'margin-top:2px;' }, [
            el('div', {}, [
              el('h3', { text: `Chọn Bậc Ngữ Pháp ${langMeta.nameVi} Để Mở Ngay Chuyên Đề` }),
              el('p', { className: 'section-sub', text: 'Bấm trực tiếp vào bất kỳ thư mục cấp độ nào đã mở khóa để vào thẳng danh sách bài giảng & đề thi bên trong.' })
            ]),
            kwInp
          ]);

      rootMount.replaceChildren(
        ...(isShowingInsideTier
          ? [topBarCard, roadmapHeroStrip, periodicRecallBanner, insideHeaderBar, topicsContainer]
          : [topBarCard, roadmapHeroStrip, periodicRecallBanner, insideHeaderBar, tierGrid]
        ).filter(Boolean)
      );

      if (pendingScrollTopicId) {
        const tid = pendingScrollTopicId;
        pendingScrollTopicId = '';
        setTimeout(() => {
          const cardEl = rootMount?.querySelector?.(`[data-topic-id="${tid}"]`);
          if (cardEl) cardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }

    return {
      async mount(container) {
        rootMount = container;
        await loadMasteryStore();
        syncDefaultsFromProfile();
        await refreshExamStore();
        render();
      },
      async syncAndRender() {
        await loadMasteryStore();
        syncDefaultsFromProfile();
        await refreshExamStore();
        render();
      },
      setCefrFilter(lvl) {
        syncDefaultsFromProfile();
        const slot = getLangSlot(activeLang);
        const tiers = GRAMMAR_CURRICULUM[activeLang]?.tiers || [];
        let reqIdx = -1;
        if (lvl === 'A2') reqIdx = 0;
        else if (lvl === 'B1') reqIdx = 2;
        else if (lvl === 'B2') reqIdx = 3;
        else if (lvl === 'C1') reqIdx = 4;
        if (reqIdx >= 0 && reqIdx <= (slot.unlockedTierIndex || 0) && tiers[reqIdx]) {
          activeTierId = tiers[reqIdx].id;
        }
        searchKeyword = '';
        activeExamSession = null;
        render();
      },
      async openTopicDirect(tierId, topicId = '') {
        await loadMasteryStore();
        syncDefaultsFromProfile();
        await refreshExamStore();
        const slot = getLangSlot(activeLang);
        const langData = GRAMMAR_CURRICULUM[activeLang] || GRAMMAR_CURRICULUM.en;
        if (!slot.placementCompleted) {
          slot.placementCompleted = true;
          slot.placementSkipped = true;
        }
        const targetTier = langData.tiers.find((t) => t.id === tierId) || langData.tiers[0];
        const tIdx = Math.max(0, langData.tiers.findIndex((t) => t.id === targetTier?.id));
        if (tIdx > (slot.unlockedTierIndex || 0)) {
          slot.unlockedTierIndex = tIdx;
        }
        if (topicId && !slot.unlockedTopicIds.includes(topicId)) {
          slot.unlockedTopicIds.push(topicId);
        }
        await saveMasteryStore();
        activeTab = 'curriculum';
        activeExamSession = null;
        searchKeyword = '';
        activeTierId = targetTier.id;
        openedTierId = targetTier.id;
        pendingScrollTopicId = topicId || '';
        render();
      }
    };
  }


  function getCurriculumForLanguage(langId = 'en') {
    const norm = root.TeleCore.LearningTracks?.normalizeLanguageId?.(langId) || String(langId || 'en').toLowerCase();
    return GRAMMAR_CURRICULUM[norm] || GRAMMAR_CURRICULUM.en;
  }

  root.TeleCore.GrammarHub = {
    openHonorCertificateModal,
    TREE_STAGES_6,
    buildRoadmapHeroStripDom,
    GRAMMAR_CURRICULUM,
    getCurriculumForLanguage,
    VALID_PHRASAL_VERB_STEMS,
    isGenuinePhrasalVerb,
    analyzeSelectionGrammarLocally,
    createGrammarHubController
  };
})();
