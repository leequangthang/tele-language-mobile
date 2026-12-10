/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :window;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__BILINGUAL_READER_LOADED__) return;
root.TeleCore.__BILINGUAL_READER_LOADED__ =true;
const BUILTIN_BOOKS = [
  {
    "id": "en_a1_morning_coffee",
    "lang": "en",
    "title": "A Warm Cup at Seven in the Morning",
    "titleVi": "Tách Cà Phê Ấm Lúc Bảy Giờ Sáng",
    "author": "Tele Starter Classics",
    "cefr": "A1",
    "topicTag": "daily",
    "genre": "Đời Sống Nhập Môn",
    "coverGradient": "linear-gradient(135deg, #92400E 0%, #D97706 55%, #FDE68A 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "quiet",
        "reading": "/ˈkwaɪ.ət/",
        "vi": "yên tĩnh"
      },
      {
        "word": "neighbor",
        "reading": "/ˈneɪ.bər/",
        "vi": "người hàng xóm"
      },
      {
        "word": "fresh",
        "reading": "/freʃ/",
        "vi": "tươi mới, mới pha"
      },
      {
        "word": "smile",
        "reading": "/smaɪl/",
        "vi": "mỉm cười"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Hello, New Day",
        "titleVi": "Chương 1: Xin chào ngày mới",
        "paragraphs": [
          {
            "en": "Every morning, Anna wakes up at half past six. Her small apartment is very quiet, and soft yellow sunlight comes through the clean glass window.",
            "vi": "Mỗi buổi sáng, Anna thức dậy lúc sáu giờ rưỡi. Căn hộ nhỏ của cô rất yên tĩnh, và ánh nắng vàng dịu nhẹ chiếu qua khung cửa kính sạch sẽ."
          },
          {
            "en": "She walks into the kitchen and makes a cup of fresh coffee with warm milk. She also puts two slices of bread into the toaster and washes three red strawberries.",
            "vi": "Cô bước vào bếp và pha một tách cà phê mới với sữa ấm. Cô cũng cho hai lát bánh mì vào máy nướng và rửa ba quả dâu tây đỏ mọng."
          },
          {
            "en": "At seven o'clock, she opens her balcony door and sees her kind neighbor, Mr. Clark. He is watering his green plants and wearing a blue wool hat.",
            "vi": "Đúng bảy giờ, cô mở cửa ban công và nhìn thấy người hàng xóm tốt bụng là bác Clark. Bác đang tưới những chậu cây xanh và đội một chiếc mũ len màu xanh dương."
          },
          {
            "en": "\"Good morning, Anna! Have a wonderful day at work,\" Mr. Clark says with a big smile. Anna waves back happily because a friendly greeting makes every morning bright.",
            "vi": "\"Chào buổi sáng nhé Anna! Chúc cháu một ngày làm việc thật tuyệt vời,\" bác Clark nói với nụ cười tươi. Anna vui vẻ vẫy tay đáp lại vì một lời chào thân thiện khiến mọi buổi sáng đều rạng rỡ."
          }
        ]
      }
    ]
  },
  {
    "id": "en_a1_sunday_market",
    "lang": "en",
    "title": "Colors of the Sunday Street Market",
    "titleVi": "Sắc Màu Phiên Chợ Phố Ngày Chủ Nhật",
    "author": "Tele Cultural Starters",
    "cefr": "A1",
    "topicTag": "culture",
    "genre": "Văn Hóa & Đời Thường",
    "coverGradient": "linear-gradient(135deg, #065F46 0%, #10B981 55%, #A7F3D0 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "market",
        "reading": "/ˈmɑːr.kɪt/",
        "vi": "phiên chợ"
      },
      {
        "word": "flower",
        "reading": "/ˈflaʊ.ər/",
        "vi": "bông hoa"
      },
      {
        "word": "sweet",
        "reading": "/swiːt/",
        "vi": "ngọt ngào"
      },
      {
        "word": "basket",
        "reading": "/ˈbæs.kɪt/",
        "vi": "chiếc giỏ"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Apples, Flowers, and Music",
        "titleVi": "Chương 1: Táo chín, hoa tươi và tiếng nhạc",
        "paragraphs": [
          {
            "en": "On Sunday morning, Leo rides his bicycle to the old street market near the river. Many families walk slowly between the white tents and talk happily together.",
            "vi": "Vào sáng Chủ nhật, Leo đạp xe tới phiên chợ phố cổ gần bờ sông. Nhiều gia đình thong thả dạo bước giữa những gian lều trắng và trò chuyện vui vẻ cùng nhau."
          },
          {
            "en": "A farmer in a brown apron sells sweet red apples, yellow pears, and jars of golden honey. Leo tastes a small piece of apple and buys six apples for his mother.",
            "vi": "Một bác nông dân đeo tạp dề nâu bán táo đỏ ngọt, lê vàng và những hũ mật ong óng ánh. Leo nếm thử một miếng táo nhỏ rồi mua sáu quả táo biếu mẹ."
          },
          {
            "en": "Next to the fruit table, a young woman sells bright sunflowers and purple lavender. Near the fountain, an old man plays a gentle song on his wooden guitar.",
            "vi": "Ngay cạnh quầy trái cây, một cô gái trẻ bán hoa hướng dương rực rỡ và hoa oải hương tím. Gần đài phun nước, một cụ già gảy bản nhạc êm dịu trên cây đàn ghi-ta gỗ."
          },
          {
            "en": "Leo puts the apples and two sunflowers into his bicycle basket. He loves Sunday markets because everyone has time to smile and listen.",
            "vi": "Leo đặt túi táo và hai bông hướng dương vào giỏ xe đạp. Cậu rất yêu những phiên chợ Chủ nhật vì ai cũng có thời gian để mỉm cười và lắng nghe."
          }
        ]
      }
    ]
  },
  {
    "id": "en_a1_ant_and_dove",
    "lang": "en",
    "title": "The Little Ant and the White Dove",
    "titleVi": "Kiến Nhỏ Và Chim Bồ Câu Trắng",
    "author": "Aesop’s Fables (A1 Edition)",
    "cefr": "A1",
    "topicTag": "story",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #1E40AF 0%, #3B82F6 55%, #BFDBFE 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "thirsty",
        "reading": "/ˈθɜːr.sti/",
        "vi": "khát nước"
      },
      {
        "word": "leaf",
        "reading": "/liːf/",
        "vi": "chiếc lá"
      },
      {
        "word": "safe",
        "reading": "/seɪf/",
        "vi": "an toàn"
      },
      {
        "word": "kindness",
        "reading": "/ˈkaɪnd.nəs/",
        "vi": "lòng tốt"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: A Small Leaf on the River",
        "titleVi": "Chương 1: Chiếc lá nhỏ trên dòng sông",
        "paragraphs": [
          {
            "en": "One hot summer day, a little ant feels very thirsty. He walks down to a clear river to drink water, but the water moves fast and pulls him in.",
            "vi": "Vào một ngày hè nóng nực, một chú kiến nhỏ cảm thấy rất khát. Chú bò xuống dòng sông trong vắt để uống nước, nhưng dòng nước chảy xiết đã cuốn chú trôi đi."
          },
          {
            "en": "High up in a green tree, a white dove sees the little ant in danger. Quickly, the dove drops a wide green leaf onto the water right next to the ant.",
            "vi": "Trên cành cây xanh cao, một chú chim bồ câu trắng nhìn thấy kiến nhỏ đang gặp nguy hiểm. Nhanh trí, bồ câu thả một chiếc lá xanh to xuống mặt nước ngay sát bên chú kiến."
          },
          {
            "en": "The ant climbs onto the leaf like a tiny boat and reaches the dry grass safely. A few minutes later, a hunter comes quietly under the tree with a big net.",
            "vi": "Chú kiến trèo lên chiếc lá như một con thuyền tí hon và dạt vào bãi cỏ khô an toàn. Ít phút sau, một người thợ săn lặng lẽ tiến lại dưới gốc cây cùng tấm lưới lớn."
          },
          {
            "en": "The brave ant runs to the hunter's shoe and bites his ankle hard. The hunter shouts loudly, and the white dove hears him and flies safely into the blue sky. Good kindness always comes back.",
            "vi": "Chú kiến dũng cảm chạy nhanh tới giày người thợ săn và cắn mạnh vào cổ chân ông ta. Người thợ săn kêu lên, nhờ vậy bồ câu trắng nghe tiếng động liền tung cánh bay an toàn lên bầu trời xanh. Lòng tốt trao đi luôn quay trở lại."
          }
        ]
      }
    ]
  },
  {
    "id": "en_a1_first_desk_day",
    "lang": "en",
    "title": "My First Morning at the Design Desk",
    "titleVi": "Buổi Sáng Đầu Tiên Ở Bàn Thiết Kế",
    "author": "Tele Workplace Starters",
    "cefr": "A1",
    "topicTag": "career",
    "genre": "Công Việc & Tư Duy",
    "coverGradient": "linear-gradient(135deg, #3730A3 0%, #6366F1 55%, #C7D2FE 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "notebook",
        "reading": "/ˈnoʊt.bʊk/",
        "vi": "sổ ghi chép"
      },
      {
        "word": "colleague",
        "reading": "/ˈkɑː.liːɡ/",
        "vi": "đồng nghiệp"
      },
      {
        "word": "question",
        "reading": "/ˈkwes.tʃən/",
        "vi": "câu hỏi"
      },
      {
        "word": "clear",
        "reading": "/klɪr/",
        "vi": "rõ ràng"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: One Step at a Time",
        "titleVi": "Chương 1: Chậm mà chắc từng bước một",
        "paragraphs": [
          {
            "en": "Today is Minh's first day at a small design office. He arrives fifteen minutes early and wears a clean white shirt.",
            "vi": "Hôm nay là ngày làm việc đầu tiên của Minh tại một văn phòng thiết kế nhỏ. Cậu đến sớm mười lăm phút và mặc một chiếc áo sơ mi trắng tinh tươm."
          },
          {
            "en": "On his wooden desk, there is a silver laptop, a black pen, and a green notebook. His colleague Sara brings him a glass of water and shows him the team calendar.",
            "vi": "Trên chiếc bàn gỗ của cậu có một máy tính xách tay màu bạc, một cây bút đen và cuốn sổ tay bìa xanh lá. Đồng nghiệp Sara mang cho cậu một ly nước và chỉ cho cậu xem lịch làm việc chung của nhóm."
          },
          {
            "en": "\"Do not worry if everything looks new today,\" Sara says kindly. \"Write down your questions in your notebook and ask us anytime.\"",
            "vi": "\"Đừng lo lắng nếu hôm nay mọi thứ đều mới mẻ nhé,\" Sara ân cần nói. \"Cứ ghi các câu hỏi vào sổ tay và hỏi tụi mình bất cứ lúc nào.\""
          },
          {
            "en": "At noon, Minh finishes his first small poster and checks every word carefully. He feels calm and proud because clear notes make a new job much easier.",
            "vi": "Đến buổi trưa, Minh hoàn thành tấm áp phích nhỏ đầu tiên và kiểm tra cẩn thận từng chữ. Cậu cảm thấy bình tĩnh và tự hào vì việc ghi chép rõ ràng giúp công việc mới dễ dàng hơn rất nhiều."
          }
        ]
      }
    ]
  },
  {
    "id": "en_a1_sunset_sky",
    "lang": "en",
    "title": "Why the Evening Sky Turns Orange and Pink",
    "titleVi": "Vì Sao Bầu Trời Chiều Chuyển Màu Cam Hồng",
    "author": "Tele Junior Science",
    "cefr": "A1",
    "topicTag": "science",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #9D174D 0%, #F43F5E 55%, #FECDD3 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "sunlight",
        "reading": "/ˈsʌn.laɪt/",
        "vi": "ánh sáng mặt trời"
      },
      {
        "word": "travel",
        "reading": "/ˈtræv.əl/",
        "vi": "di chuyển, đi qua"
      },
      {
        "word": "air",
        "reading": "/er/",
        "vi": "không khí"
      },
      {
        "word": "color",
        "reading": "/ˈkʌl.ər/",
        "vi": "màu sắc"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Light Hidden Inside White Sunbeams",
        "titleVi": "Chương 1: Sắc màu ẩn giấu trong tia nắng trắng",
        "paragraphs": [
          {
            "en": "Sunlight looks white to our eyes, but it actually holds all the colors of a rainbow inside it. Blue light travels in short waves, while red and orange light travel in longer waves.",
            "vi": "Ánh sáng mặt trời trông có vẻ màu trắng trước mắt ta, nhưng thực ra nó chứa tất cả các sắc màu cầu vồng bên trong. Ánh sáng xanh lam đi theo bước sóng ngắn, còn ánh sáng đỏ và cam đi theo bước sóng dài hơn."
          },
          {
            "en": "At noon, the sun is high above our heads. Sunlight travels a short path through the air, and tiny air particles scatter blue light across the whole sky.",
            "vi": "Vào buổi trưa, mặt trời ở tít trên cao. Ánh nắng chỉ đi một quãng ngắn qua bầu khí quyển, và các hạt không khí nhỏ li ti tán xạ ánh sáng xanh lam ra khắp bầu trời."
          },
          {
            "en": "In the evening, the sun drops low near the horizon. Now the light must travel through much more air before it reaches our eyes.",
            "vi": "Khi chiều buông, mặt trời hạ thấp xuống gần đường chân trời. Lúc này ánh sáng phải đi xuyên qua lớp không khí dày hơn nhiều trước khi chạm tới mắt chúng ta."
          },
          {
            "en": "Most of the blue light scatters away early, so warm orange, gold, and pink waves shine straight toward us. Every sunset is a quiet science lesson painted across the clouds.",
            "vi": "Phần lớn ánh sáng xanh đã tán xạ hết từ sớm, nên những dải sóng màu cam ấm, vàng óng và hồng dịu chiếu thẳng tới mắt ta. Mỗi buổi hoàng hôn đều là một bài học khoa học êm đềm được vẽ lên tầng mây."
          }
        ]
      }
    ]
  },
  {
    "id": "book_little_prince",
    "title": "The Little Prince — The Fox & The Secret",
    "titleVi": "Hoàng Tử Bé — Cáo Nhỏ & Bí Mật Trái Tim",
    "author": "Antoine de Saint-Exupéry (Adapted)",
    "cefr": "A2",
    "genre": "Truyện Kinh Điển",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 55%, #93C5FD 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "Chapter 1: What Does \"Tame\" Mean?",
        "titleVi": "Chương 1: \"Cảm hóa\" nghĩa là gì?",
        "paragraphs": [
          {
            "en": "It was then that the fox appeared. \"Good morning,\" said the fox. \"Good morning,\" the little prince responded politely, although when he turned around he saw nothing.",
            "vi": "Đúng lúc ấy, chú cáo xuất hiện. \"Chào buổi sáng,\" cáo nói. \"Chào buổi sáng,\" hoàng tử bé lịch sự đáp lời, dù khi quay lại cậu chẳng nhìn thấy ai cả."
          },
          {
            "en": "\"I am right here,\" the voice said, \"under the apple tree.\" The little prince looked at him carefully. \"Who are you?\" he asked. \"You are very pretty to look at.\"",
            "vi": "\"Mình ở ngay đây,\" giọng nói vang lên, \"dưới gốc cây táo này.\" Hoàng tử bé ngắm nhìn chú thật kỹ. \"Bạn là ai thế?\" cậu hỏi. \"Trông bạn thật dễ thương.\""
          },
          {
            "en": "\"I am a fox,\" the fox said. \"Come and play with me,\" proposed the little prince. \"I am so unhappy.\" \"I cannot play with you,\" the fox replied. \"I am not tamed.\"",
            "vi": "\"Mình là cáo,\" chú cáo đáp. \"Lại đây chơi với mình đi,\" hoàng tử bé rủ. \"Mình đang buồn lắm.\" \"Mình không thể chơi với bạn được,\" cáo trả lời. \"Mình chưa được cảm hóa.\""
          },
          {
            "en": "\"What does that mean — tame?\" asked the little prince. \"It is an act too often neglected,\" said the fox. \"It means to establish ties. To me, you are still nothing more than a little boy who is just like a hundred thousand other little boys.\"",
            "vi": "\"Thế nghĩa là sao — cảm hóa ấy?\" hoàng tử bé hỏi. \"Đó là điều mà người ta thường hay lãng quên,\" cáo nói. \"Nó có nghĩa là tạo dựng những mối gắn kết. Với mình lúc này, bạn mới chỉ là một cậu bé giống như hàng trăm nghìn cậu bé khác.\""
          },
          {
            "en": "\"But if you tame me, then we shall need each other. To me, you will be unique in all the world. To you, I shall be unique in all the world.\"",
            "vi": "\"Nhưng nếu bạn cảm hóa mình, tụi mình sẽ cần đến nhau. Với mình, bạn sẽ trở thành duy nhất trên đời. Và với bạn, mình cũng sẽ là duy nhất trên thế gian này.\""
          }
        ]
      },
      {
        "title": "Chapter 2: We Only See Clearly with the Heart",
        "titleVi": "Chương 2: Chỉ nhìn bằng trái tim mới thấy rõ",
        "paragraphs": [
          {
            "en": "So the little prince tamed the fox. And when the hour of his departure drew near, the fox sighed softly. \"Ah,\" said the fox, \"I shall cry.\"",
            "vi": "Vậy là hoàng tử bé đã cảm hóa chú cáo. Và khi giờ chia tay đến gần, chú cáo khẽ thở dài. \"Chao ôi,\" cáo nói, \"mình sẽ bật khóc mất thôi.\""
          },
          {
            "en": "\"Then it has done you no good at all!\" said the little prince. \"It has done me good,\" said the fox, \"because of the color of the wheat fields. Now every time the wind blows through the golden wheat, I will remember your golden hair.\"",
            "vi": "\"Vậy thì việc đó chẳng mang lại điều gì tốt đẹp cho bạn cả!\" hoàng tử bé thốt lên. \"Có chứ,\" cáo đáp, \"nhờ màu vàng óng của những cánh đồng lúa mì. Giờ đây mỗi khi gió lướt qua đồng lúa vàng, mình sẽ nhớ đến mái tóc vàng của bạn.\""
          },
          {
            "en": "\"Goodbye,\" said the fox. \"And now here is my secret, a very simple secret: It is only with the heart that one can see rightly; what is essential is invisible to the eye.\"",
            "vi": "\"Tạm biệt nhé,\" cáo nói. \"Và đây là bí mật của mình, một bí mật rất đỗi giản dị: Người ta chỉ nhìn thấy thật rõ bằng trái tim; những điều cốt lõi nhất thì đôi mắt thường không thể nhìn thấy được.\""
          },
          {
            "en": "\"It is the time you have wasted for your rose that makes your rose so important. Men have forgotten this truth, but you must not forget it. You become responsible, forever, for what you have tamed.\"",
            "vi": "\"Chính khoảng thời gian bạn đã dành cho bông hồng của mình mới làm bông hồng ấy trở nên quan trọng đến thế. Con người đã quên mất chân lý này, nhưng bạn thì đừng quên nhé. Bạn có trách nhiệm mãi mãi với những gì mình đã cảm hóa.\""
          }
        ]
      }
    ],
    "lang": "en",
    "vocabNotes": [
      {
        "word": "appeared",
        "reading": "A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "morning",
        "reading": "A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "little",
        "reading": "A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "prince",
        "reading": "A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "responded",
        "reading": "A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "book_kyoto_bakery",
    "title": "The Rainy Night Bakery in Kyoto",
    "titleVi": "Tiệm Bánh Đêm Mưa Ở Kyoto",
    "author": "Tele Studio Originals",
    "cefr": "A2-B1",
    "genre": "Đời Sống Chữa Lành",
    "coverGradient": "linear-gradient(135deg, #0F766E 0%, #14B8A6 55%, #99F6E4 100%)",
    "estMins": 5,
    "chapters": [
      {
        "title": "Chapter 1: Warm Bread at Midnight",
        "titleVi": "Chương 1: Mùi bánh nướng lúc nửa đêm",
        "paragraphs": [
          {
            "en": "At the end of a narrow cobblestone alley in Kyoto, a tiny wooden lantern flickers on only after ten at night. Most tourists walk right past the corner without noticing the warm scent of roasted chestnuts and butter.",
            "vi": "Ở cuối con hẻm nhỏ lát đá cuội tại Kyoto, một chiếc đèn lồng gỗ nhỏ xíu chỉ khẽ sáng lên sau mười giờ đêm. Hầu hết du khách đều lướt ngang qua góc phố mà chẳng nhận ra hương thơm ấm áp của hạt dẻ rang và bơ chín."
          },
          {
            "en": "Kenji opened this late-night bakery five years ago for people who finish work after the last train slows down. Nurses, young illustrators, and tired graduate students drop by to warm their hands around a ceramic mug of barley tea.",
            "vi": "Kenji mở tiệm bánh đêm này cách đây năm năm dành cho những người tan làm khi chuyến tàu cuối đã thưa khách. Những y tá trực ca, họa sĩ minh họa trẻ và nghiên cứu sinh mệt nhoài thường ghé lại ủ ấm đôi tay bên cốc sứ trà lúa mạch."
          },
          {
            "en": "\"You do not need to say much when you are exhausted,\" Kenji often remarks with a calm smile. \"Sometimes a crisp loaf straight from the oven speaks better than well-meaning advice.\"",
            "vi": "\"Bạn chẳng cần phải nói nhiều khi đang kiệt sức,\" Kenji thường mỉm cười điềm tĩnh chia sẻ. \"Đôi khi một ổ bánh giòn rụm vừa ra lò còn vỗ về tốt hơn cả những lời khuyên đầy thiện ý.\""
          },
          {
            "en": "One rainy Tuesday, an architect named Hana stepped inside, soaking wet and carrying a tube of rejected blueprints. She sat quietly by the foggy window, listening to the rain tap steadily against the cedar roof.",
            "vi": "Vào một tối thứ Ba mưa tầm tã, nữ kiến trúc sư tên Hana bước vào tiệm, ướt sũng và ôm theo ống bản vẽ vừa bị từ chối. Cô lặng lẽ ngồi cạnh khung cửa kính mờ sương, lắng nghe tiếng mưa gõ đều đặn lên mái gỗ tuyết tùng."
          },
          {
            "en": "Before she could figure out how to start over, Kenji placed a slice of honey toast beside her sketchbook. Looking at the golden crust, Hana realized that even setbacks need patience and gentle heat to rise.",
            "vi": "Trước khi cô kịp nghĩ ra cách bắt đầu lại từ đầu, Kenji đã đặt một lát bánh mì nướng mật ong cạnh cuốn sổ phác thảo của cô. Nhìn lớp vỏ bánh vàng ươm, Hana chợt nhận ra rằng ngay cả những vấp ngã cũng cần sự kiên nhẫn và hơi ấm dịu dàng để nở hoa."
          }
        ]
      }
    ],
    "lang": "en",
    "vocabNotes": [
      {
        "word": "narrow",
        "reading": "A2-B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "cobblestone",
        "reading": "A2-B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "wooden",
        "reading": "A2-B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "lantern",
        "reading": "A2-B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "flickers",
        "reading": "A2-B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "book_sherlock_holmes",
    "title": "Sherlock Holmes — The Art of Observation",
    "titleVi": "Sherlock Holmes — Nghệ Thuật Quan Sát Tinh Vi",
    "author": "Arthur Conan Doyle (Curated Edition)",
    "cefr": "B1",
    "genre": "Trinh Thám Kinh Điển",
    "coverGradient": "linear-gradient(135deg, #312E81 0%, #4F46E5 55%, #A5B4FC 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "Chapter 1: Seeing Versus Observing",
        "titleVi": "Chương 1: Khác biệt giữa Nhìn thấy và Quan sát",
        "paragraphs": [
          {
            "en": "When I called upon my friend Sherlock Holmes on the second morning after Christmas, he was lounging upon the sofa in a purple dressing-gown, examining a worn felt hat through a magnifying lens.",
            "vi": "Khi tôi ghé thăm người bạn Sherlock Holmes vào buổi sáng thứ hai sau lễ Giáng sinh, anh ấy đang tựa lưng trên ghế sofa trong chiếc áo choàng tím, chăm chú soi một chiếc mũ phớt cũ sờn qua kính lúp."
          },
          {
            "en": "\"You see, Watson, but you do not observe,\" Holmes said, setting the lens aside. \"The distinction is clear. For example, you have frequently seen the steps which lead up from the hall to this room.\"",
            "vi": "\"Anh có nhìn đấy, Watson ạ, nhưng anh không hề quan sát,\" Holmes vừa nói vừa đặt chiếc kính sang bên. \"Sự khác biệt rất rõ ràng. Chẳng hạn, anh đã vô số lần nhìn thấy những bậc cầu thang dẫn từ sảnh lên căn phòng này.\""
          },
          {
            "en": "\"Frequently,\" I answered. \"How often?\" \"Well, some hundreds of times.\" \"Then how many steps are there?\" \"How many? I have no idea!\"",
            "vi": "\"Thường xuyên là đằng khác,\" tôi đáp. \"Bao nhiêu lần rồi?\" \"Chắc cũng vài trăm lần.\" \"Vậy có tất cả bao nhiêu bậc thang?\" \"Bao nhiêu bậc ư? Tôi chịu chẳng biết!\""
          },
          {
            "en": "\"Quite so! You have not observed. And yet you have seen. That is just my point. Now, I know that there are seventeen steps, because I have both seen and observed.\"",
            "vi": "\"Đúng thế đấy! Anh chưa hề quan sát, dù mắt anh vẫn nhìn thấy. Ý tôi chính là ở chỗ đó. Còn tôi biết chắc có mười bảy bậc, bởi vì tôi vừa nhìn vừa quan sát.\""
          },
          {
            "en": "In everyday life, people jump to conclusions before gathering sufficient evidence. It is a capital mistake to theorize before one has data; insensibly one begins to twist facts to suit theories, instead of theories to suit facts.",
            "vi": "Trong đời sống thường nhật, người ta hay vội vã kết luận trước khi thu thập đủ bằng chứng. Thật là một sai lầm nghiêm trọng khi lập giả thuyết trước khi có dữ liệu; vô hình trung ta sẽ bắt đầu bóp méo sự thật để khớp với giả thuyết, thay vì điều chỉnh giả thuyết theo sự thật."
          }
        ]
      }
    ],
    "lang": "en",
    "vocabNotes": [
      {
        "word": "called",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "friend",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Sherlock",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Holmes",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "second",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "book_deep_focus",
    "title": "Calm Focus in an Age of Distraction",
    "titleVi": "Sự Tập Trung Tĩnh Tại Giữa Thời Đại Xao Nhãng",
    "author": "Tele Non-Fiction Library",
    "cefr": "B1-B2",
    "genre": "Kỹ Năng & Tư Duy",
    "coverGradient": "linear-gradient(135deg, #1E293B 0%, #334155 55%, #64748B 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "Chapter 1: Why Small Daily Sessions Beat Marathon Cramming",
        "titleVi": "Chương 1: Vì sao phiên học ngắn mỗi ngày thắng thế việc nhồi nhét?",
        "paragraphs": [
          {
            "en": "Most ambitious learners start a new skill with overwhelming enthusiasm, promising themselves two hours of intense study every night. Within ten days, fatigue sets in, schedules collide, and the habit quietly falls apart.",
            "vi": "Hầu hết những người học giàu tham vọng đều bắt đầu một kỹ năng mới với sự hào hứng tràn trề, tự hứa sẽ học cật lực hai tiếng mỗi tối. Chỉ trong mười ngày, sự mệt mỏi ập đến, lịch trình chồng chéo và thói quen ấy âm thầm tan vỡ."
          },
          {
            "en": "Cognitive scientists have demonstrated that memory consolidation relies far more on spaced repetition and emotional engagement than on sheer duration. Twelve focused minutes each morning outperform three exhausted hours on Sunday night.",
            "vi": "Các nhà khoa học nhận thức đã chứng minh rằng quá trình củng cố trí nhớ dựa vào sự lặp lại ngắt quãng và sự kết nối cảm xúc nhiều hơn hẳn so với tổng thời lượng ngồi bàn. Mười hai phút tập trung sâu mỗi sáng vượt xa ba tiếng đồng hồ rệu rã vào tối Chủ nhật."
          },
          {
            "en": "When you read a passage in English without translating every single preposition in your head, your brain begins recognizing natural phrase chunks. Over time, expressions like \"keep up with\" or \"make sense\" become second nature.",
            "vi": "Khi bạn đọc một đoạn văn tiếng Anh mà không dịch ngầm từng giới từ nhỏ trong đầu, não bộ sẽ bắt đầu nhận diện các cụm từ tự nhiên theo khối. Theo thời gian, những cách diễn đạt như \"keep up with\" hay \"make sense\" sẽ trở thành phản xạ bản năng."
          },
          {
            "en": "To protect your attention, remove unnecessary friction from your environment. Close noisy tabs, pick one meaningful chapter, and allow curiosity rather than pressure to guide your pace.",
            "vi": "Để bảo vệ sự chú tâm của bạn, hãy loại bỏ những lực cản không cần thiết khỏi không gian làm việc. Đóng bớt các tab ồn ào, chọn một chương sách ý nghĩa và để sự tò mò thay vì áp lực dẫn dắt nhịp độ của bạn."
          }
        ]
      }
    ],
    "lang": "en",
    "vocabNotes": [
      {
        "word": "ambitious",
        "reading": "B1-B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "learners",
        "reading": "B1-B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "overwhelming",
        "reading": "B1-B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "enthusiasm",
        "reading": "B1-B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "promising",
        "reading": "B1-B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "book_clear_thinking",
    "title": "The Psychology of Everyday Decisions",
    "titleVi": "Tâm Lý Học Đằng Sau Những Quyết Định Thường Ngày",
    "author": "Behavioral Insights Press",
    "cefr": "B2",
    "genre": "Tâm Lý & IELTS",
    "coverGradient": "linear-gradient(135deg, #3B0764 0%, #6D28D9 55%, #A78BFA 100%)",
    "estMins": 8,
    "chapters": [
      {
        "title": "Chapter 1: The Sunk Cost Trap",
        "titleVi": "Chương 1: Chiếc bẫy Chi phí Chìm",
        "paragraphs": [
          {
            "en": "Imagine buying a non-refundable ticket to an outdoor concert, only to wake up to freezing rain and fierce wind. Rational logic suggests staying warm at home, since the ticket money is gone regardless of what you choose.",
            "vi": "Hãy tưởng tượng bạn đã mua một tấm vé không hoàn tiền cho buổi hòa nhạc ngoài trời, nhưng sáng hôm đó trời lại đổ mưa lạnh buốt kèm gió giật. Tư duy hợp lý khuyên bạn nên ở nhà cho ấm, bởi số tiền mua vé đằng nào cũng đã mất dù bạn chọn thế nào."
          },
          {
            "en": "Yet millions of people drag themselves into the storm simply so the ticket does not \"go to waste.\" Economists call this cognitive bias the sunk cost fallacy: our tendency to continue an endeavor once we have invested time, money, or effort into it.",
            "vi": "Thế nhưng hàng triệu người vẫn cố lê bước ra giữa cơn bão chỉ để tấm vé không bị \"lãng phí\". Các nhà kinh tế học gọi thiên kiến nhận thức này là ngụy biện chi phí chìm: xu hướng tiếp tục bám víu vào một việc chỉ vì ta đã trót đầu tư thời gian, tiền bạc hay công sức vào đó."
          },
          {
            "en": "This subtle trap shapes career paths, corporate projects, and personal relationships. People reluctant to admit an initial misjudgment often pour substantial resources into a failing strategy rather than cutting their losses early.",
            "vi": "Chiếc bẫy tinh vi này định hình cả con đường sự nghiệp, các dự án doanh nghiệp lẫn những mối quan hệ cá nhân. Những người ngại thừa nhận phán đoán sai ban đầu thường đổ thêm nguồn lực khổng lồ vào một chiến lược thất bại thay vì dứt khoát cắt lỗ sớm."
          },
          {
            "en": "Whenever you face a tough crossroads, ask yourself one clarifying question: \"If I were starting from scratch today with zero prior investment, would I still choose this path?\" That single shift in perspective restores clarity.",
            "vi": "Bất cứ khi nào đứng trước ngã rẽ khó khăn, hãy tự hỏi mình một câu làm sáng tỏ vấn đề: \"Nếu hôm nay mình bắt đầu từ con số không mà chưa từng đầu tư gì trước đó, liệu mình có còn chọn con đường này không?\" Chỉ một sự dịch chuyển góc nhìn ấy thôi cũng đủ khôi phục sự sáng suốt."
          }
        ]
      }
    ],
    "lang": "en",
    "vocabNotes": [
      {
        "word": "Imagine",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "buying",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "refundable",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "ticket",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "outdoor",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "book_digital_mind",
    "title": "Architects of Tomorrow’s Intelligence",
    "titleVi": "Những Kiến Trúc Sư Của Trí Tuệ Tương Lai",
    "author": "Academic & Tech Review",
    "cefr": "C1",
    "genre": "Khoa Học & Học Thuật",
    "coverGradient": "linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #38BDF8 100%)",
    "estMins": 9,
    "chapters": [
      {
        "title": "Chapter 1: Human Judgment in an Automated Era",
        "titleVi": "Chương 1: Phán đoán con người trong kỷ nguyên tự động hóa",
        "paragraphs": [
          {
            "en": "The rapid proliferation of generative models has fundamentally transformed how knowledge workers synthesize information, write software, and explore scientific hypotheses.",
            "vi": "Sự bùng nổ nhanh chóng của các mô hình tạo sinh đã làm biến đổi tận gốc rễ cách những người lao động tri thức tổng hợp thông tin, viết phần mềm và khám phá các giả thuyết khoa học."
          },
          {
            "en": "Nevertheless, fluency on the surface should never be conflated with genuine comprehension. Algorithmic systems excel at statistical pattern matching, yet they lack lived experience, moral accountability, and contextual intuition.",
            "vi": "Tuy nhiên, sự trôi chảy trên bề mặt ngôn từ không bao giờ nên bị đánh đồng với sự thấu hiểu thực thụ. Các hệ thống thuật toán xuất sắc trong việc đối khớp quy luật thống kê, song chúng thiếu đi trải nghiệm sống, trách nhiệm đạo đức và trực giác ngữ cảnh."
          },
          {
            "en": "Consequently, the most resilient professionals of the coming decade will not be passive consumers of automated outputs, but discerning editors capable of scrutinizing assumptions and asking penetrating questions.",
            "vi": "Hệ quả là, những chuyên gia bản lĩnh và bền bỉ nhất trong thập kỷ tới sẽ không phải là người tiêu thụ thụ động các kết quả tự động, mà là những người biên tập sắc sảo có khả năng thẩm định giả định và đặt ra những câu hỏi đi xuyên bản chất."
          },
          {
            "en": "Mastering a global language empowers thinkers to cross cultural boundaries, corroborate primary sources directly, and articulate nuanced arguments with unmistakable precision.",
            "vi": "Làm chủ một ngôn ngữ toàn cầu trao quyền cho người tư duy vượt qua ranh giới văn hóa, kiểm chứng trực tiếp các nguồn tài liệu gốc và diễn đạt những lập luận tinh tế với độ chuẩn xác không thể nhầm lẫn."
          }
        ]
      }
    ],
    "lang": "en",
    "vocabNotes": [
      {
        "word": "proliferation",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "generative",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "models",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "fundamentally",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "transformed",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "zh_book_morning_tea",
    "lang": "zh",
    "title": "胡同清晨的一杯热茶",
    "titleVi": "Tách Trà Nóng Buổi Sớm Trong Ngõ Nhỏ Bắc Kinh",
    "author": "Tele Hán Ngữ Originals",
    "cefr": "HSK 1–2",
    "genre": "Đời Sống Sơ Cấp",
    "coverGradient": "linear-gradient(135deg, #991B1B 0%, #DC2626 55%, #FCA5A5 100%)",
    "estMins": 5,
    "chapters": [
      {
        "title": "第一章：慢下来的早晨",
        "titleVi": "Chương 1: Buổi sáng sống chậm lại",
        "paragraphs": [
          {
            "en": "每天早上六点半，北京的小胡同里非常安静。林爷爷总是准时打开院子的木门，先给门口的花浇水，然后泡一壶茉莉花茶。",
            "vi": "Mỗi sáng lúc sáu giờ rưỡi, trong con ngõ nhỏ ở Bắc Kinh vô cùng yên tĩnh. Ông Lâm luôn mở cánh cửa gỗ của sân nhà đúng giờ, trước tiên tưới nước cho hoa trước cửa, sau đó pha một ấm trà hoa nhài."
          },
          {
            "en": "住在隔壁的越南留学生小安起床后，常常笑着跟林爷爷打招呼：“林爷爷，早上好！今天天气真暖和。”",
            "vi": "Cậu du học sinh Việt Nam tên Tiểu An sống ở sát vách sau khi thức dậy thường mỉm cười chào ông Lâm: “Cháu chào ông Lâm buổi sáng ạ! Thời tiết hôm nay ấm áp thật.”"
          },
          {
            "en": "林爷爷每次都会请小安坐下来喝一杯热茶。虽然小安刚学了半年汉语，但是他不怕说错，每天都认真地听林爷爷讲北京的故事。",
            "vi": "Lần nào ông Lâm cũng mời Tiểu An ngồi xuống uống một chén trà nóng. Tuy Tiểu An mới học tiếng Trung được nửa năm, nhưng cậu không sợ nói sai, ngày nào cũng chăm chú nghe ông Lâm kể chuyện Bắc Kinh."
          },
          {
            "en": "小安发现，学习一门语言最好的方法，不是只坐在房间里背单词，而是走出门去，和身边的人真诚地聊天。",
            "vi": "Tiểu An nhận ra rằng, cách tốt nhất để học một ngôn ngữ không phải chỉ ngồi trong phòng học thuộc lòng từ đơn, mà là bước ra khỏi cửa và trò chuyện chân thành với những người xung quanh."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "每天早上",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "六点半",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "北京的小",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "胡同里非",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "常安静",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "zh_book_chengdu_rain",
    "lang": "zh",
    "title": "成都雨夜的小书店",
    "titleVi": "Hiệu Sách Nhỏ Đêm Mưa Thành Đô",
    "author": "Tele Hán Ngữ Originals",
    "cefr": "HSK 3",
    "genre": "Chữa Lành & Văn Hóa",
    "coverGradient": "linear-gradient(135deg, #065F46 0%, #10B981 55%, #A7F3D0 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "第一章：灯光下的书香",
        "titleVi": "Chương 1: Hương sách dưới ánh đèn vàng",
        "paragraphs": [
          {
            "en": "在成都一条种满竹子的老街尽头，有一家营业到深夜十一点的独立书店。每当下雨的夜晚，暖黄色的灯光就会透过玻璃窗照在石板路上。",
            "vi": "Ở cuối một con phố cổ trồng đầy trúc tại Thành Đô, có một hiệu sách độc lập mở cửa đến tận mười một giờ đêm. Mỗi đêm trời đổ mưa, ánh đèn vàng ấm áp lại xuyên qua khung cửa kính chiếu lên mặt đường lát đá."
          },
          {
            "en": "店主陈姐以前在一家大公司做项目管理，天天加班到很晚。后来她决定把节奏放慢，用积蓄开了这家既有好书又有手冲咖啡的小店。",
            "vi": "Chị Trần chủ tiệm trước đây làm quản lý dự án tại một công ty lớn, ngày nào cũng tăng ca đến rất muộn. Sau này chị quyết định sống chậm lại, dùng khoản tiền tiết kiệm mở tiệm nhỏ vừa có sách hay vừa có cà phê pha tay này."
          },
          {
            "en": "不管是准备考试的大学生，还是刚下班的年轻人，只要推开门走进来，就能把一天的压力暂时留在门外。",
            "vi": "Bất kể là sinh viên đại học đang ôn thi hay những người trẻ vừa tan ca, chỉ cần đẩy cửa bước vào trong là có thể tạm gác lại mọi áp lực của một ngày ở bên ngoài cánh cửa."
          },
          {
            "en": "如果你有机会去成都旅行，不妨在一个微雨的傍晚走进老街，选一本喜欢的散文集，感受这座城市特有的从容与温暖。",
            "vi": "Nếu bạn có dịp đi du lịch Thành Đô, chi bằng vào một chiều mưa bụi hãy ghé vào phố cổ, chọn một tập tản văn yêu thích và cảm nhận sự ung dung, ấm áp rất riêng của thành phố này."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "在成都一",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "条种满竹",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "子的老街",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "尽头",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "有一家营",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "zh_book_habit_power",
    "lang": "zh",
    "title": "微习惯的力量：每天进步百分之一",
    "titleVi": "Sức Mạnh Của Thói Quen Nhỏ: Tiến Bộ 1% Mỗi Ngày",
    "author": "Thư Viện Kỹ Năng HSK 4",
    "cefr": "HSK 4",
    "genre": "Tư Duy & Học Tập",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #93C5FD 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "第一章：为什么坚持十五分钟胜过周末突击",
        "titleVi": "Chương 1: Vì sao kiên trì 15 phút thắng thế việc học dồn cuối tuần",
        "paragraphs": [
          {
            "en": "许多人在制定新年计划时，总喜欢定下非常宏大的目标，比如每天背一百个生词或者练习两个小时听力。然而不到两个星期，疲惫感就会让人想要放弃。",
            "vi": "Rất nhiều người khi lập kế hoạch năm mới luôn thích đặt ra những mục tiêu thật đồ sộ, chẳng hạn mỗi ngày học thuộc một trăm từ mới hoặc luyện nghe suốt hai tiếng. Thế nhưng chưa đầy hai tuần, cảm giác kiệt sức đã khiến người ta muốn bỏ cuộc."
          },
          {
            "en": "心理学研究表明，大脑更擅长通过高频、短时间的重复来建立长期记忆。每天早晨专注学习十五分钟，效果远远好于周末熬夜突击三个小时。",
            "vi": "Nghiên cứu tâm lý học chỉ ra rằng não bộ giỏi thiết lập trí nhớ dài hạn thông qua sự lặp lại tần suất cao trong thời gian ngắn hơn nhiều. Mỗi sáng tập trung học mười lăm phút mang lại hiệu quả vượt xa việc thức khuya học dồn ba tiếng dịp cuối tuần."
          },
          {
            "en": "当你把阅读汉语文章和朗读例句变成像刷牙一样自然的日常习惯时，语感就会在不知不觉中慢慢培养起来。",
            "vi": "Khi bạn biến việc đọc bài viết tiếng Trung và đọc to câu ví dụ thành thói quen thường nhật tự nhiên như đánh răng, cảm quan ngôn ngữ sẽ âm thầm được bồi đắp tự lúc nào không hay."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "许多人在",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "制定新年",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "计划时",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "总喜欢定",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "下非常宏",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "zh_book_ai_humanity",
    "lang": "zh",
    "title": "人工智能时代的深度思考与人文素养",
    "titleVi": "Tư Duy Chiều Sâu & Tố Chất Nhân Văn Trong Kỷ Nguyên AI",
    "author": "Bình Luận Học Thuật HSK 5–6",
    "cefr": "HSK 5–6",
    "genre": "Khoa Học & Học Thuật",
    "coverGradient": "linear-gradient(135deg, #312E81 0%, #4F46E5 55%, #C7D2FE 100%)",
    "estMins": 8,
    "chapters": [
      {
        "title": "第一章：算法之外的洞察力",
        "titleVi": "Chương 1: Năng lực thấu thị nằm ngoài thuật toán",
        "paragraphs": [
          {
            "en": "随着人工智能技术的飞速发展，信息检索与基础翻译的门槛正以前所未有的速度降低。然而，工具的便捷并不意味着人类可以放弃独立思考的能力。",
            "vi": "Cùng với sự phát triển thần tốc của công nghệ trí tuệ nhân tạo, rào cản trong tra cứu thông tin và dịch thuật cơ bản đang hạ thấp với tốc độ chưa từng có. Tuy nhiên, sự tiện lợi của công cụ không đồng nghĩa với việc con người có thể từ bỏ năng lực tư duy độc lập."
          },
          {
            "en": "在跨文化合作与商务谈判中，真正决定成败的往往不是字面意思的转换，而是对彼此文化背景、价值观念以及言外之意的深刻洞察。",
            "vi": "Trong hợp tác đa văn hóa và đàm phán thương mại, điều thực sự quyết định thành bại thường không nằm ở việc chuyển đổi nghĩa bề mặt câu chữ, mà ở sự thấu hiểu sâu sắc bối cảnh văn hóa, hệ giá trị và hàm ý ẩn sau lời nói của nhau."
          },
          {
            "en": "因此，系统地掌握一门外语并坚持深度阅读，不仅能拓宽我们的视野，更能在潜移默化中塑造出不可替代的判断力与创造力。",
            "vi": "Do đó, làm chủ một ngoại ngữ một cách có hệ thống và kiên trì đọc sâu không chỉ mở rộng tầm nhìn, mà còn mưa dầm thấm lâu hun đúc nên năng lực phán đoán và sức sáng tạo không thể thay thế."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "随着人工",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "智能技术",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "的飞速发",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "信息检索",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "与基础翻",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ko_book_han_river",
    "lang": "ko",
    "title": "한강 공원의 따뜻한 오후",
    "titleVi": "Buổi Chiều Ấm Áp Bên Công Viên Sông Hàn",
    "author": "Tele Hàn Ngữ Originals",
    "cefr": "TOPIK 1–2",
    "genre": "Đời Sống Sơ Cấp",
    "coverGradient": "linear-gradient(135deg, #1D4ED8 0%, #3B82F6 55%, #BAE6FD 100%)",
    "estMins": 5,
    "chapters": [
      {
        "title": "제1장: 자전거와 따뜻한 커피",
        "titleVi": "Chương 1: Xe đạp và ly cà phê ấm",
        "paragraphs": [
          {
            "en": "토요일 오후에 날씨가 정말 맑고 따뜻했어요. 민준 씨와 베트남에서 온 유학생 하린 씨는 한강 공원에서 만나기로 했어요.",
            "vi": "Chiều thứ Bảy thời tiết thực sự quang đãng và ấm áp. Minjun và Harin — cô du học sinh đến từ Việt Nam — đã hẹn gặp nhau ở công viên sông Hàn."
          },
          {
            "en": "두 사람은 먼저 자전거를 빌려서 강변을 따라 천천히 달렸어요. 시원한 바람이 불어서 기분이 아주 상쾌했어요.",
            "vi": "Hai người trước tiên thuê xe đạp rồi chầm chậm đạp dọc theo bờ sông. Làn gió mát lành thổi qua khiến tâm trạng vô cùng sảng khoái."
          },
          {
            "en": "운동을 한 후에 두 사람은 벤치에 앉아서 따뜻한 커피를 마시고 한국어와 베트남어로 재미있게 이야기했어요.",
            "vi": "Sau khi vận động xong, hai người ngồi trên ghế dài uống cà phê ấm và trò chuyện vui vẻ bằng cả tiếng Hàn lẫn tiếng Việt."
          },
          {
            "en": "하린 씨는 수첩에 오늘 새로 배운 표현들을 적었어요. 좋은 친구와 함께 대화하니까 한국어가 훨씬 더 친근하게 느껴졌어요.",
            "vi": "Harin ghi chép lại những biểu đạt mới học được hôm nay vào sổ tay. Vì được trò chuyện cùng người bạn tốt nên tiếng Hàn trở nên gần gũi hơn hẳn."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "토요일",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "오후에",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "날씨가",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "정말",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "맑고",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ko_book_jeonju_hanok",
    "lang": "ko",
    "title": "전주 한옥마을의 조용한 찻집",
    "titleVi": "Quán Trà Yên Bình Ở Làng Cổ Hanok Jeonju",
    "author": "Tele Hàn Ngữ Originals",
    "cefr": "TOPIK 3",
    "genre": "Du Lịch & Văn Hóa",
    "coverGradient": "linear-gradient(135deg, #0F766E 0%, #14B8A6 55%, #99F6E4 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "제1장: 나무 향기와 유자차",
        "titleVi": "Chương 1: Hương gỗ trầm và chén trà thanh yên",
        "paragraphs": [
          {
            "en": "가을 단풍이 아름답게 물든 주말에 저는 기차를 타고 전주 한옥마을로 혼자 짧은 여행을 떠났습니다.",
            "vi": "Vào một dịp cuối tuần khi lá phong mùa thu nhuộm màu tuyệt đẹp, tôi đã lên tàu thực hiện một chuyến du lịch ngắn một mình tới làng cổ Hanok Jeonju."
          },
          {
            "en": "사람들로 붐비는 큰길을 벗어나 작은 골목으로 들어가자, 오래된 소나무가 있는 아담한 전통 찻집이 눈에 띄었습니다.",
            "vi": "Vừa rời khỏi con đường lớn đông đúc để rẽ vào một con hẻm nhỏ, một quán trà truyền thống xinh xắn có cây thông già đã đập vào mắt tôi."
          },
          {
            "en": "창가 자리에 앉아 향긋한 유자차를 마시며 처마 끝으로 비치는 가을 햇살을 바라보니, 그동안 쌓였던 피로가 눈 녹듯 사라졌습니다.",
            "vi": "Ngồi bên khung cửa sổ nhâm nhi chén trà thanh yên thơm dịu và ngắm nắng thu chiếu qua hiên mái ngói, mọi mệt mỏi tích tụ bấy lâu bỗng tan biến như tuyết gặp nắng."
          },
          {
            "en": "가끔은 바쁜 일상에서 잠시 멈추어 서서 나만의 속도를 되찾는 시간이 꼭 필요하다는 것을 다시 한번 깨달았습니다.",
            "vi": "Tôi một lần nữa nhận ra rằng đôi khi ta thật sự cần khoảng thời gian tạm dừng lại giữa nhịp sống bận rộn để tìm lại tốc độ của riêng mình."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "가을",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "단풍이",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "아름답게",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "물든",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "주말에",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ko_book_slump_overcome",
    "lang": "ko",
    "title": "외국어 슬럼프를 넘어서는 작은 습관",
    "titleVi": "Thói Quen Nhỏ Vượt Qua Ngưỡng Chững Khi Học Ngoại Ngữ",
    "author": "Thư Viện Kỹ Năng TOPIK 4",
    "cefr": "TOPIK 4",
    "genre": "Phương Pháp Học",
    "coverGradient": "linear-gradient(135deg, #4338CA 0%, #6366F1 55%, #C7D2FE 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "제1장: 실력이 보이지 않게 자라는 시간",
        "titleVi": "Chương 1: Khoảng thời gian năng lực âm thầm lớn lên",
        "paragraphs": [
          {
            "en": "외국어를 중급 단계까지 배우다 보면 누구나 한 번쯤 열심히 공부하는데도 실력이 제자리에 머물러 있는 것 같은 답답함을 느낍니다.",
            "vi": "Khi học ngoại ngữ đến giai đoạn trung cấp, bất kỳ ai cũng ít nhất một lần cảm thấy bức bối vì dù học chăm chỉ nhưng năng lực dường như vẫn giẫm chân tại chỗ."
          },
          {
            "en": "하지만 언어학자들은 이 시기가 성장이 멈춘 것이 아니라, 머릿속에 흩어져 있던 어휘와 문법이 하나의 탄탄한 체계로 연결되는 과정이라고 설명합니다.",
            "vi": "Thế nhưng các nhà ngôn ngữ học giải thích rằng giai đoạn này không phải sự phát triển bị ngừng lại, mà là quá trình từ vựng và ngữ pháp vốn rời rạc trong đầu đang kết nối thành một hệ thống vững chắc."
          },
          {
            "en": "조급한 마음을 내려놓고 매일 정해진 시간에 소리 내어 읽기와 짧은 문장 쓰기를 이어 간다면, 어느 날 문득 자막 없이도 자연스럽게 이해되는 순간을 맞이하게 될 것입니다.",
            "vi": "Nếu buông bỏ tâm lý nóng vội và tiếp tục đọc to cùng viết câu ngắn vào khung giờ cố định mỗi ngày, một ngày nào đó bạn sẽ bất chợt đón nhận khoảnh khắc hiểu tự nhiên mà chẳng cần phụ đề."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "외국어를",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "중급",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "단계까지",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "배우다",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "보면",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ko_book_work_harmony",
    "lang": "ko",
    "title": "디지털 시대의 깊은 몰입과 소통의 품격",
    "titleVi": "Sự Đắm Chìm Sâu & Phẩm Cách Giao Tiếp Thời Đại Số",
    "author": "Chuyên San Học Thuật TOPIK 5–6",
    "cefr": "TOPIK 5–6",
    "genre": "Xã Luận & Học Thuật",
    "coverGradient": "linear-gradient(135deg, #1E293B 0%, #334155 55%, #94A3B8 100%)",
    "estMins": 8,
    "chapters": [
      {
        "title": "제1장: 본질에 집중하는 힘",
        "titleVi": "Chương 1: Sức mạnh của việc tập trung vào bản chất",
        "paragraphs": [
          {
            "en": "수많은 알림과 짧은 영상이 끊임없이 주의를 분산시키는 현대 사회에서, 한 가지 주제에 깊이 몰입하는 능력은 그 어느 때보다 희소하고 가치 있는 역량이 되었다.",
            "vi": "Trong xã hội hiện đại nơi vô số thông báo và video ngắn không ngừng làm phân tán sự chú ý, năng lực đắm chìm sâu vào một chủ đề đã trở thành phẩm chất quý hiếm và giá trị hơn bao giờ hết."
          },
          {
            "en": "더 나아가 글로벌 업무 환경에서는 단순히 정보를 빠르게 전달하는 것을 넘어, 상대방의 문화적 맥락을 존중하며 논리적으로 설득하는 소통의 품격이 요구된다.",
            "vi": "Xa hơn nữa, trong môi trường làm việc toàn cầu, vượt lên trên việc chỉ truyền đạt thông tin nhanh chóng, người ta đòi hỏi phẩm cách giao tiếp biết tôn trọng ngữ cảnh văn hóa của đối phương và thuyết phục một cách logic."
          },
          {
            "en": "결국 깊이 있는 독서와 성찰을 통해 다져진 언어 능력만이 자동화된 기술이 대체할 수 없는 인간 고유의 통찰을 빛나게 해 줄 것이다.",
            "vi": "Sau cùng, chỉ có năng lực ngôn ngữ được tôi luyện qua việc đọc sâu và chiêm nghiệm mới làm tỏa sáng sự thấu suốt đặc trưng của con người mà công nghệ tự động không thể thay thế."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "수많은",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "알림과",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "짧은",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "영상이",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "끊임없이",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "de_book_berlin_sunday",
    "lang": "de",
    "title": "Ein ruhiger Sonntagmorgen in Berlin",
    "titleVi": "Buổi Sáng Chủ Nhật Yên Bình Tại Berlin",
    "author": "Tele Deutsch Originals",
    "cefr": "A1–A2",
    "genre": "Đời Sống Sơ Cấp",
    "coverGradient": "linear-gradient(135deg, #78350F 0%, #D97706 55%, #FDE68A 100%)",
    "estMins": 5,
    "chapters": [
      {
        "title": "Kapitel 1: Frische Brötchen und Sonnenschein",
        "titleVi": "Chương 1: Bánh mì nướng giòn và nắng sớm",
        "paragraphs": [
          {
            "en": "Am Sonntag sind in Deutschland fast alle Supermärkte geschlossen, aber die kleine Bäckerei an der Ecke öffnet schon um sieben Uhr.",
            "vi": "Vào ngày Chủ nhật ở Đức hầu như tất cả các siêu thị đều đóng cửa, nhưng tiệm bánh mì nhỏ ở góc phố đã mở cửa từ lúc bảy giờ sáng."
          },
          {
            "en": "Lukas zieht seine warme Jacke an und geht zu Fuß zur Bäckerei. Schon auf der Straße riecht es wunderbar nach frischem Brot und Kaffee.",
            "vi": "Lukas mặc chiếc áo khoác ấm vào và đi bộ tới tiệm bánh. Ngay từ ngoài phố đã tỏa hương bánh mì mới nướng và cà phê thơm phức."
          },
          {
            "en": "„Guten Morgen! Ich hätte gern vier knusprige Brötchen und zwei Croissants, bitte“, sagt Lukas freundlich zur Verkäuferin.",
            "vi": "“Chào buổi sáng! Cho tôi lấy bốn chiếc bánh mì nhỏ giòn và hai bánh sừng bò nhé,” Lukas thân thiện nói với cô bán hàng."
          },
          {
            "en": "Zu Hause deckt er mit seiner Schwester den Tisch auf dem Balkon. Sie frühstücken langsam in der Morgensonne und planen einen Spaziergang im Park.",
            "vi": "Về đến nhà, cậu cùng em gái bày bàn ăn ngoài ban công. Họ thong thả ăn sáng dưới ánh nắng mai và lên kế hoạch đi dạo trong công viên."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "Sonntag",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Deutschland",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Supermärkte",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "geschlossen",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "kleine",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "de_book_heidelberg_train",
    "lang": "de",
    "title": "Mit dem Zug nach Heidelberg",
    "titleVi": "Chuyến Tàu Tới Thành Phố Cổ Heidelberg",
    "author": "Tele Deutsch Originals",
    "cefr": "B1",
    "genre": "Du Lịch & Du Học",
    "coverGradient": "linear-gradient(135deg, #065F46 0%, #059669 55%, #6EE7B7 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "Kapitel 1: Die Alte Brücke am Neckar",
        "titleVi": "Chương 1: Cây cầu cổ bên dòng sông Neckar",
        "paragraphs": [
          {
            "en": "Als Minh sein erstes Semester in Frankfurt beendet hatte, beschloss er, am Wochenende mit dem Regionalzug nach Heidelberg zu fahren.",
            "vi": "Khi Minh vừa hoàn thành học kỳ đầu tiên tại Frankfurt, cậu quyết định đi tàu vùng tới Heidelberg vào dịp cuối tuần."
          },
          {
            "en": "Während der Fahrt schaute er aus dem Fenster auf grüne Hügel und kleine Dörfer. Neben ihm saß eine ältere Dame, mit der er schnell ins Gespräch kam.",
            "vi": "Trong suốt chuyến đi, cậu nhìn qua khung cửa sổ ngắm những ngọn đồi xanh mướt và các ngôi làng nhỏ. Ngồi cạnh cậu là một bác gái lớn tuổi mà cậu nhanh chóng bắt chuyện làm quen."
          },
          {
            "en": "Sie empfahl ihm einen schmalen Weg, den sogenannten Philosophenweg, von dem aus man einen herrlichen Blick auf das Schloss und den Fluss Neckar hat.",
            "vi": "Bác ấy gợi ý cho cậu một lối đi nhỏ mang tên Con đường Triết gia (Philosophenweg), nơi có tầm nhìn tuyệt đẹp hướng ra tòa lâu đài và dòng sông Neckar."
          },
          {
            "en": "Oben auf dem Hügel merkte Minh, wie sehr sich das tägliche Deutschlernen gelohnt hatte: Jedes echte Gespräch machte das fremde Land ein Stück vertrauter.",
            "vi": "Đứng trên ngọn đồi, Minh cảm nhận rõ việc học tiếng Đức mỗi ngày xứng đáng biết bao: mỗi cuộc trò chuyện thực tế lại làm đất nước xa lạ trở nên thân thuộc hơn một chút."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "erstes",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Semester",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Frankfurt",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "beendet",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "beschloss",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "de_book_deep_learning",
    "lang": "de",
    "title": "Die Kunst der Beständigkeit beim Sprachenlernen",
    "titleVi": "Nghệ Thuật Của Sự Bền Bỉ Khi Chinh Phục Ngoại Ngữ",
    "author": "Goethe B2 Lesebibliothek",
    "cefr": "B2",
    "genre": "Tư Duy & Học Tập",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 55%, #93C5FD 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "Kapitel 1: Warum Regelmäßigkeit wichtiger ist als Perfektion",
        "titleVi": "Chương 1: Vì sao sự đều đặn quan trọng hơn chủ nghĩa hoàn hảo",
        "paragraphs": [
          {
            "en": "Viele Lernende zögern im Alltag zu sprechen, weil sie befürchten, den falschen Artikel zu wählen oder eine Endung im Nebensatz zu verwechseln.",
            "vi": "Nhiều người học ngần ngại mở lời trong đời sống thường nhật vì lo sợ chọn sai mạo từ hoặc nhầm lẫn một đuôi từ trong mệnh đề phụ."
          },
          {
            "en": "Doch Sprachwissenschaftler betonen immer wieder, dass Fehler kein Zeichen des Scheiterns sind, sondern eine notwendige Voraussetzung für echten Lernfortschritt.",
            "vi": "Thế nhưng các nhà ngôn ngữ học luôn nhấn mạnh rằng lỗi sai không phải dấu hiệu của thất bại, mà là điều kiện tiên quyết tất yếu cho sự tiến bộ thực chất."
          },
          {
            "en": "Je häufiger man neue Strukturen in eigenen Sätzen ausprobiert und laut vorliest, desto schneller entwickeln sich sichere Automatismen im Gehirn.",
            "vi": "Người ta càng thường xuyên thử nghiệm các cấu trúc mới trong câu văn của chính mình và đọc thành tiếng, các phản xạ tự động vững chắc trong não bộ càng hình thành nhanh hơn."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "Lernende",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "zögern",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Alltag",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "sprechen",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "befürchten",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "de_book_sustainability_tech",
    "lang": "de",
    "title": "Verantwortung und Innovation im Zeitalter der KI",
    "titleVi": "Trách Nhiệm & Đổi Mới Sáng Tạo Trong Kỷ Nguyên Trí Tuệ Nhân Tạo",
    "author": "Akademische Lesetexte C1",
    "cefr": "C1",
    "genre": "Khoa Học & Học Thuật",
    "coverGradient": "linear-gradient(135deg, #0F172A 0%, #334155 55%, #94A3B8 100%)",
    "estMins": 8,
    "chapters": [
      {
        "title": "Kapitel 1: Menschliches Urteilsvermögen in einer vernetzten Welt",
        "titleVi": "Chương 1: Năng lực phán đoán con người trong thế giới kết nối",
        "paragraphs": [
          {
            "en": "Die fortschreitende Digitalisierung und der Einsatz leistungsfähiger Algorithmen stellen sowohl Unternehmen als auch Hochschulen vor völlig neue Herausforderungen.",
            "vi": "Quá trình số hóa ngày càng sâu rộng cùng việc ứng dụng các thuật toán hiệu năng cao đang đặt cả doanh nghiệp lẫn các trường đại học trước những thách thức hoàn toàn mới."
          },
          {
            "en": "Während automatisierte Systeme große Datenmengen in Sekundenschnelle auswerten können, bleibt das kritische Abwägen ethischer und gesellschaftlicher Folgen eine unverzichtbare Aufgabe des Menschen.",
            "vi": "Trong khi các hệ thống tự động có thể phân tích khối lượng dữ liệu khổng lồ chỉ trong tích tắc, việc cân nhắc phản biện các hệ quả đạo đức và xã hội vẫn là nhiệm vụ không thể thiếu của con người."
          },
          {
            "en": "Eine präzise Sprachbeherrschung erweist sich dabei als Schlüsselkompetenz, um komplexe Zusammenhänge differenziert darzustellen und tragfähige Lösungen im internationalen Dialog zu erarbeiten.",
            "vi": "Khả năng làm chủ ngôn ngữ chuẩn xác qua đó chứng tỏ là năng lực then chốt để trình bày thấu đáo các mối liên hệ phức tạp và xây dựng những giải pháp bền vững trong đối thoại quốc tế."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "fortschreitende",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Digitalisierung",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Einsatz",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "leistungsfähiger",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Algorithmen",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ja_book_kamakura_cafe",
    "lang": "ja",
    "title": "鎌倉の海辺の小さな喫茶店",
    "titleVi": "Quán Cà Phê Nhỏ Bên Bờ Biển Kamakura",
    "author": "Tele Nhật Ngữ Originals",
    "cefr": "N5",
    "genre": "Đời Sống Sơ Cấp",
    "coverGradient": "linear-gradient(135deg, #9D174D 0%, #EC4899 55%, #FBCFE8 100%)",
    "estMins": 5,
    "chapters": [
      {
        "title": "第一話：朝の海と温かい紅茶",
        "titleVi": "Chương 1: Biển sớm và tách hồng trà ấm",
        "paragraphs": [
          {
            "en": "日曜日の朝、私は小さい電車に乗って、鎌倉の海へ行きました。空はとても青くて、涼しい風が吹いていました。",
            "vi": "Sáng Chủ nhật, tôi lên chuyến tàu điện nhỏ đi ra bờ biển Kamakura. Bầu trời xanh ngắt và có làn gió mát lành đang thổi."
          },
          {
            "en": "駅の近くに、白い壁の静かな喫茶店があります。店の中には優しい音楽が流れていて、木のテーブルが五つ並んでいます。",
            "vi": "Ở gần nhà ga có một quán nước yên tĩnh với bức tường trắng. Bên trong quán vang lên tiếng nhạc dịu dàng và có năm chiếc bàn gỗ xếp ngay ngắn."
          },
          {
            "en": "私は窓のそばに座って、温かい紅茶とたまごサンドを注文しました。マスターは「ゆっくりどうぞ」と言って、にっこり笑いました。",
            "vi": "Tôi ngồi cạnh cửa sổ, gọi một tách hồng trà ấm và bánh sandwich trứng. Bác chủ quán nói “Mời cháu cứ thong thả thưởng thức nhé” rồi mỉm cười hiền hậu."
          },
          {
            "en": "海を見ながら日本語の日記を少し書きました。とても楽しくて穏やかな週末の朝でした。",
            "vi": "Tôi vừa ngắm biển vừa viết một đoạn nhật ký ngắn bằng tiếng Nhật. Đó là một buổi sáng cuối tuần thật vui và bình yên."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "日曜日",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "電車",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "鎌倉",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "喫茶店",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "音楽",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ja_book_tokyo_seasons",
    "lang": "ja",
    "title": "東京の留学生と四季の楽しみ",
    "titleVi": "Du Học Sinh Ở Tokyo & Niềm Vui Bốn Mùa",
    "author": "Tele Nhật Ngữ Originals",
    "cefr": "N4",
    "genre": "Du Học & Văn Hóa",
    "coverGradient": "linear-gradient(135deg, #065F46 0%, #10B981 55%, #A7F3D0 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "第一話：少しずつ慣れてきた毎日",
        "titleVi": "Chương 1: Những ngày dần trở nên thân thuộc",
        "paragraphs": [
          {
            "en": "日本へ留学に来たばかりの頃は、電車の乗り換えが複雑で、お店の人の話すスピードも速く感じられました。",
            "vi": "Hồi mới sang Nhật du học, việc đổi tuyến tàu điện thật phức tạp, mà tốc độ nói của nhân viên cửa hàng tôi cũng cảm thấy rất nhanh."
          },
          {
            "en": "しかし、アルバイト先の先輩が分からない表現をいつも丁寧に教えてくれたおかげで、三ヶ月後には自信を持って会話できるようになりました。",
            "vi": "Tuy nhiên, nhờ anh chị tiền bối ở chỗ làm thêm luôn tận tình chỉ dạy những cách diễn đạt chưa hiểu, sau ba tháng tôi đã trở nên có thể trò chuyện đầy tự tin."
          },
          {
            "en": "春には公園で桜を見て、秋には京都のお寺へ紅葉を見に行く予定です。季節ごとの美しい景色が、毎日の勉強の大きな励みになっています。",
            "vi": "Mùa xuân tôi ngắm hoa anh đào trong công viên, còn mùa thu dự định đi chùa ở Kyoto ngắm lá đỏ. Phong cảnh tươi đẹp theo từng mùa đang trở thành nguồn động viên lớn cho việc học mỗi ngày."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "日本",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "留学",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "電車",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "複雑",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "先輩",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ja_book_craftsman_spirit",
    "lang": "ja",
    "title": "「継続は力なり」——毎日の小さな工夫",
    "titleVi": "“Kiên Trì Là Sức Mạnh” — Những Cải Tiến Nhỏ Mỗi Ngày",
    "author": "Thư Viện Đọc Hiểu JLPT N3",
    "cefr": "N3",
    "genre": "Tư Duy & Kỹ Năng",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #93C5FD 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "第一話：完璧を目指しすぎない勇気",
        "titleVi": "Chương 1: Dũng khí không cầu toàn quá mức",
        "paragraphs": [
          {
            "en": "新しい言語を学ぶとき、最初から完璧に話そうとすると、かえって緊張して言葉が出てこなくなることがよくあります。",
            "vi": "Khi học một ngôn ngữ mới, nếu ngay từ đầu đã cố nói thật hoàn hảo thì trái lại người ta thường bị căng thẳng đến mức không thốt ra lời được."
          },
          {
            "en": "日本の伝統的な職人たちの世界でも、特別な近道があるわけではなく、昨日よりほんの少しだけ良くしようという日々の工夫が大切にされています。",
            "vi": "Ngay trong thế giới của những nghệ nhân truyền thống Nhật Bản cũng chẳng có đường tắt đặc biệt nào, mà người ta luôn trân trọng những cải tiến nhỏ mỗi ngày để làm tốt hơn hôm qua một chút."
          },
          {
            "en": "たとえ一日十五分でも、声に出して読み、自分の気持ちを一文ずつ書いてみることが、確かな語学力を身につける一番の近道なのです。",
            "vi": "Dẫu chỉ mười lăm phút mỗi ngày, việc đọc thành tiếng và thử viết cảm nghĩ của mình từng câu một chính là con đường ngắn nhất để nắm vững năng lực ngoại ngữ thực chất."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "言語",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "最初",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "完璧",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "緊張",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "言葉",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ja_book_wabi_sabi_ai",
    "lang": "ja",
    "title": "情報過多の時代における「余白」と深い思考",
    "titleVi": "“Khoảng Trống Tinh Tế” & Tư Duy Chiều Sâu Giữa Thời Đại Quá Tải Thông Tin",
    "author": "Tiểu Luận Học Thuật JLPT N2–N1",
    "cefr": "N2–N1",
    "genre": "Văn Hóa & Học Thuật",
    "coverGradient": "linear-gradient(135deg, #312E81 0%, #4338CA 55%, #A5B4FC 100%)",
    "estMins": 8,
    "chapters": [
      {
        "title": "第一話：立ち止まって考える価値",
        "titleVi": "Chương 1: Giá trị của việc dừng lại và suy ngẫm",
        "paragraphs": [
          {
            "en": "スマートフォンを開けば瞬時に膨大な情報が手に入る現代において、私たちは知らず知らずのうちに「速さ」ばかりを追い求めがちである。",
            "vi": "Trong thời đại mà chỉ cần mở điện thoại thông minh là tức khắc chạm tới lượng thông tin khổng lồ, chúng ta vô tình rất dễ chỉ mải mê chạy theo “tốc độ”."
          },
          {
            "en": "日本文化には古くから、あえて全てを埋め尽くさず、静かな「余白」を残すことで想像力や心のゆとりを生み出す美学が息づいている。",
            "vi": "Trong văn hóa Nhật Bản từ xa xưa vẫn luôn hiện hữu mỹ học chủ động không lấp kín mọi thứ, mà để lại “khoảng trống” tĩnh lặng nhằm khơi mở trí tưởng tượng và sự thư thái trong tâm hồn."
          },
          {
            "en": "AI技術がどれほど進歩しようとも、言葉の奥にある相手の心情を汲み取り、多角的な視点から本質を見極める力は、人間自身の深い読書と対話によってこそ養われるに違いない。",
            "vi": "Cho dù công nghệ AI có tiến bộ đến nhường nào, năng lực thấu cảm tâm tư đối phương ẩn sâu sau ngôn từ và nhìn thấu bản chất từ góc nhìn đa chiều chắc chắn vẫn chỉ có thể được nuôi dưỡng thông qua việc đọc sâu và đối thoại của chính con người."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "瞬時",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "膨大",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "情報",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "現代",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "日本文化",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "zh_book_horse_fable",
    "lang": "zh",
    "topicTag": "story",
    "title": "塞翁失马：福与祸的智慧",
    "titleVi": "Tái Ông Thất Mã: Trí Tuệ Về Họa Và Phúc",
    "author": "Ngụ Ngôn Kinh Điển Trung Hoa",
    "cefr": "HSK 3",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #92400E 0%, #D97706 55%, #FDE68A 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "第一章：跑丢的骏马",
        "titleVi": "Chương 1: Con tuấn mã chạy lạc",
        "paragraphs": [
          {
            "en": "古时候，在北方边塞附近住着一位很有智慧的老人，大家都叫他“塞翁”。他家里养了许多好马。",
            "vi": "Ngày xưa, ở gần vùng biên ải phương Bắc có một cụ già rất thông thái, mọi người đều gọi cụ là “Tái Ông”. Nhà cụ nuôi rất nhiều ngựa tốt."
          },
          {
            "en": "有一天，他家最好的一匹马突然跑丢了。邻居们听说以后，都纷纷过来安慰他，觉得这是一件很倒霉的事。",
            "vi": "Một hôm, con ngựa quý nhất của nhà cụ đột nhiên chạy mất. Hàng xóm nghe tin liền kéo sang an ủi cụ, cho rằng đây là một chuyện thật xui xẻo."
          },
          {
            "en": "可是老人却微笑着说：“丢了一匹马，怎么知道这不是一件好事呢？”大家听了都觉得很奇怪。",
            "vi": "Thế nhưng cụ già lại mỉm cười nói: “Mất một con ngựa, sao biết được đó chẳng phải là chuyện tốt?” Mọi người nghe xong đều thấy rất kỳ lạ."
          }
        ]
      },
      {
        "title": "第二章：转机与平常心",
        "titleVi": "Chương 2: Bước ngoặt và tâm thế bình thản",
        "paragraphs": [
          {
            "en": "过了几个月，那匹丢了的马竟然自己跑回来了，而且还带回来一匹非常强壮的野马。邻居们又赶来祝贺他。",
            "vi": "Vài tháng trôi qua, con ngựa bị mất ấy không ngờ lại tự chạy về, hơn nữa còn dẫn theo một con ngựa hoang vô cùng khỏe mạnh. Hàng xóm lại kéo tới chúc mừng cụ."
          },
          {
            "en": "老人依然很平静地说：“白白得到一匹好马，谁知道会不会带来麻烦呢？”果然不久后，他的儿子骑这匹野马时不小心摔断了腿，但也因此躲过了不久后的战乱征兵。",
            "vi": "Cụ già vẫn điềm tĩnh nói: “Tự dưng có thêm ngựa quý, ai biết liệu có kéo theo rắc rối hay không?” Quả nhiên ít lâu sau, con trai cụ cưỡi con ngựa hoang ấy chẳng may ngã gãy chân, nhưng cũng nhờ vậy mà tránh được đợt bắt lính thời loạn lạc ngay sau đó."
          },
          {
            "en": "这个故事告诉我们，生活中的得与失常常会互相转化，遇到困难时保持乐观和冷静才是最重要的。",
            "vi": "Câu chuyện này nhắn nhủ chúng ta rằng được và mất trong cuộc sống thường chuyển hóa lẫn nhau; giữ vững sự lạc quan và bình tĩnh khi gặp khó khăn mới là điều quan trọng nhất."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "古时候",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "在北方边",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "塞附近住",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "着一位很",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "有智慧的",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "zh_book_hangzhou_tea",
    "lang": "zh",
    "topicTag": "culture",
    "title": "西湖春色与龙井茶香",
    "titleVi": "Sắc Xuân Tây Hồ & Hương Trà Long Tỉnh",
    "author": "Văn Hóa & Đất Nước Trung Hoa",
    "cefr": "HSK 3",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #065F46 0%, #059669 55%, #6EE7B7 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "第一章：漫步苏堤与茶园清风",
        "titleVi": "Chương 1: Dạo bước đê Tô và làn gió đồi trà",
        "paragraphs": [
          {
            "en": "每年三月到四月，杭州西湖两旁的柳树刚刚长出嫩绿的新芽，正是品尝明前龙井茶最好的季节。",
            "vi": "Mỗi năm từ tháng Ba đến tháng Tư, khi hàng liễu đôi bờ Tây Hồ Hàng Châu vừa nhú những mầm non xanh biếc cũng là mùa đẹp nhất để thưởng thức trà Long Tỉnh trước tiết Thanh Minh."
          },
          {
            "en": "清晨的龙井村笼罩在一层薄薄的晨雾中，采茶人背着竹篓，用手指轻轻采下最鲜嫩的两片茶叶。",
            "vi": "Làng Long Tỉnh buổi sớm mai bao phủ trong lớp sương mỏng, những người hái trà đeo gùi tre trên lưng, khéo léo dùng đầu ngón tay ngắt lấy hai búp lá non tươi nhất."
          },
          {
            "en": "对中国茶文化来说，喝茶不仅是为了解渴，更是一种让内心安静下来、欣赏自然四季变化的生活艺术。",
            "vi": "Đối với văn hóa trà Trung Hoa, uống trà không chỉ để giải khát, mà còn là một nghệ thuật sống giúp tâm hồn lắng dịu và thưởng ngoạn sự chuyển mình của bốn mùa thiên nhiên."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "每年三月",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "到四月",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "杭州西湖",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "两旁的柳",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "树刚刚长",
        "reading": "HSK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "zh_book_shanghai_subway",
    "lang": "zh",
    "topicTag": "daily",
    "title": "上海租房与周末菜市场的生活气息",
    "titleVi": "Hơi Thở Đời Sống: Thuê Nhà & Chợ Sáng Cuối Tuần Ở Thượng Hải",
    "author": "Tele Hán Ngữ Đời Sống",
    "cefr": "HSK 1–2",
    "genre": "Đời Sống Thường Nhật",
    "coverGradient": "linear-gradient(135deg, #B45309 0%, #F59E0B 55%, #FDE68A 100%)",
    "estMins": 5,
    "chapters": [
      {
        "title": "第一章：热闹的周末菜市场",
        "titleVi": "Chương 1: Khu chợ thực phẩm cuối tuần nhộn nhịp",
        "paragraphs": [
          {
            "en": "刚搬到上海工作的时候，我每天都点外卖。两个月以后，我决定周末自己去附近的菜市场买菜做饭。",
            "vi": "Hồi mới chuyển tới Thượng Hải làm việc, ngày nào tôi cũng đặt đồ ăn giao tận nơi. Hai tháng sau, tôi quyết định cuối tuần tự đi chợ gần nhà mua rau nấu cơm."
          },
          {
            "en": "菜市场里的阿姨非常热情。买西红柿和鸡蛋的时候，她还送了我两根小葱，并教我怎么做家常汤最好喝。",
            "vi": "Cô bán hàng trong chợ vô cùng nhiệt tình. Khi tôi mua cà chua và trứng gà, cô còn tặng thêm cho tôi hai nhánh hành lá rồi chỉ tôi cách nấu món canh gia đình ngon nhất."
          },
          {
            "en": "回到小厨房亲手做一顿热腾腾的午饭，让我在陌生的城市里也感受到了家的温暖。",
            "vi": "Trở về căn bếp nhỏ tự tay nấu một bữa trưa nóng hổi giúp tôi cảm nhận được hơi ấm gia đình ngay giữa thành phố xa lạ."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "刚搬到上",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "海工作的",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "时候",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "我每天都",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "点外卖",
        "reading": "HSK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "zh_book_cross_cultural_work",
    "lang": "zh",
    "topicTag": "career",
    "title": "跨国团队沟通的艺术：清晰与尊重",
    "titleVi": "Nghệ Thuật Giao Tiếp Nhóm Đa Quốc Gia: Rõ Ràng & Tôn Trọng",
    "author": "Thư Viện Sự Nghiệp HSK 4",
    "cefr": "HSK 4",
    "genre": "Công Việc & Phát Triển",
    "coverGradient": "linear-gradient(135deg, #1E40AF 0%, #3B82F6 55%, #93C5FD 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "第一章：把复杂问题讲明白",
        "titleVi": "Chương 1: Trình bày rõ ràng những vấn đề phức tạp",
        "paragraphs": [
          {
            "en": "在现代职场中，很多项目都需要不同国家的同事共同配合完成。由于语言习惯不同，邮件里的模糊表达很容易引起误会。",
            "vi": "Trong môi trường công sở hiện đại, rất nhiều dự án đòi hỏi đồng nghiệp từ các quốc gia khác nhau cùng phối hợp hoàn thành. Do thói quen ngôn ngữ khác biệt, cách diễn đạt mơ hồ trong email rất dễ gây hiểu lầm."
          },
          {
            "en": "高效的沟通高手在汇报进度时，总会先用一句话说明核心结论，再列出具体的时间节点和需要协助的事项。",
            "vi": "Những người giao tiếp hiệu quả khi báo cáo tiến độ luôn mở đầu bằng một câu nêu rõ kết luận cốt lõi, sau đó mới liệt kê các mốc thời gian cụ thể và những hạng mục cần hỗ trợ."
          },
          {
            "en": "学会换位思考、在确认细节时多问一句，不仅能减少返工时间，更能建立长期稳固的职业信任。",
            "vi": "Học cách đặt mình vào vị trí đối phương và hỏi xác nhận thêm một câu khi chốt chi tiết không chỉ giúp giảm thời gian làm lại, mà còn xây dựng được niềm tin nghề nghiệp bền vững lâu dài."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "在现代职",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "场中",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "很多项目",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "都需要不",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "同国家的",
        "reading": "HSK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "zh_book_green_cities",
    "lang": "zh",
    "topicTag": "science",
    "title": "未来绿色城市与可持续生活方式",
    "titleVi": "Đô Thị Xanh Tương Lai & Lối Sống Bền Vững",
    "author": "Chuyên San Khoa Học HSK 5–6",
    "cefr": "HSK 5–6",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #064E3B 0%, #0D9488 55%, #5EEAD4 100%)",
    "estMins": 8,
    "chapters": [
      {
        "title": "第一章：科技如何让大都市更宜居",
        "titleVi": "Chương 1: Công nghệ giúp các đại đô thị đáng sống hơn như thế nào",
        "paragraphs": [
          {
            "en": "面对全球气候变化的挑战，越来越多的现代都市开始通过智慧交通系统、屋顶花园与清洁能源网络来降低碳排放。",
            "vi": "Trước thách thức của biến đổi khí hậu toàn cầu, ngày càng nhiều đô thị hiện đại bắt đầu giảm phát thải carbon thông qua hệ thống giao thông thông minh, vườn trên mái và mạng lưới năng lượng sạch."
          },
          {
            "en": "例如，“海绵城市”的设计理念利用透水路面与城市湿地收集雨水，既缓解了夏季暴雨带来的内涝，又改善了社区微气候。",
            "vi": "Chẳng hạn, triết lý thiết kế “thành phố bọt biển” tận dụng mặt đường thấm nước và vùng ngập nước đô thị để thu gom nước mưa, vừa giảm ngập úng mùa mưa bão, vừa cải thiện vi khí hậu khu dân cư."
          },
          {
            "en": "当然，真正的绿色转型离不开每一位市民的日常选择——从减少一次性塑料制品到优先选择公共交通，微小行动汇聚起来便是改变未来的力量。",
            "vi": "Tất nhiên, quá trình chuyển đổi xanh thực thụ không thể tách rời lựa chọn hằng ngày của mỗi người dân — từ việc giảm đồ nhựa dùng một lần đến ưu tiên giao thông công cộng, những hành động nhỏ hợp lại chính là sức mạnh thay đổi tương lai."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "面对全球",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "气候变化",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "的挑战",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "越来越多",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "的现代都",
        "reading": "HSK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "de_book_town_musicians",
    "lang": "de",
    "topicTag": "story",
    "title": "Die Bremer Stadtmusikanten: Mut für einen Neuanfang",
    "titleVi": "Những Nhạc Công Thành Bremen: Lòng Dũng Cảm Bắt Đầu Lại",
    "author": "Anh Em Nhà Grimm (Biên Soạn B1)",
    "cefr": "B1",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #7C2D12 0%, #EA580C 55%, #FDBA74 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "Kapitel 1: Vier ungewöhnliche Freunde auf dem Weg",
        "titleVi": "Chương 1: Bốn người bạn đặc biệt trên đường hành trình",
        "paragraphs": [
          {
            "en": "Es war einmal ein alter Esel, der viele Jahre lang fleißig schwere Säcke zur Mühle getragen hatte. Als seine Kräfte nachließen, beschloss er, nicht aufzugeben, sondern nach Bremen zu ziehen und dort Stadtmusikant zu werden.",
            "vi": "Ngày xửa ngày xưa có một chú lừa già đã chăm chỉ thồ những bao tải nặng tới cối xay suốt bao năm ròng. Khi sức lực yếu dần, chú quyết định không bỏ cuộc mà lên đường tới Bremen để trở thành nhạc công thành phố."
          },
          {
            "en": "Unterwegs traf der Esel einen müden Jagdhund, eine traurige Katze und einen lauten Hahn. Alle drei fühlten sich nutzlos, doch der Esel lud sie herzlich ein: „Kommt mit mir! Etwas Besseres als Traurigkeit finden wir überall.“",
            "vi": "Trên đường đi, chú lừa gặp một chú chó săn mệt mỏi, một cô mèo buồn bã và một chú gà trống gáy vang. Cả ba đều cảm thấy mình vô dụng, nhưng chú lừa niềm nở rủ: “Hãy đi cùng tôi! Ở bất cứ đâu chúng ta cũng sẽ tìm thấy điều tốt đẹp hơn nỗi buồn.”"
          }
        ]
      },
      {
        "title": "Kapitel 2: Gemeinsam sind wir stark",
        "titleVi": "Chương 2: Đoàn kết tạo nên sức mạnh",
        "paragraphs": [
          {
            "en": "Am Abend entdeckten sie im dunklen Wald ein hell erleuchtetes Haus, in dem Räuber saßen. Mit einem klugen Plan stellten sich die vier Tiere aufeinander und machten gemeinsam so kräftige Musik, dass die Räuber erschrocken davonliefen.",
            "vi": "Buổi tối, họ phát hiện giữa khu rừng tối một ngôi nhà sáng đèn nơi bọn cướp đang ngồi. Bằng một kế hoạch thông minh, bốn con vật đứng chồng lên nhau và cùng tấu lên bản nhạc vang dội đến mức bọn cướp hoảng sợ bỏ chạy."
          },
          {
            "en": "Das berühmte Märchen erinnert uns bis heute daran, dass echte Freundschaft und Zusammenhalt selbst in schwierigen Zeiten völlig neue Türen öffnen können.",
            "vi": "Câu chuyện cổ tích nổi tiếng này cho đến tận ngày nay vẫn nhắc nhở chúng ta rằng tình bạn chân thành và sự gắn kết có thể mở ra những cánh cửa hoàn toàn mới ngay cả trong thời điểm khó khăn."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "einmal",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "fleißig",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "schwere",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "getragen",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Kräfte",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "de_book_christmas_market",
    "lang": "de",
    "topicTag": "culture",
    "title": "Lichterzauber auf dem Nürnberger Weihnachtsmarkt",
    "titleVi": "Ánh Đèn Kỳ Diệu Tại Chợ Giáng Sinh Truyền Thống Nürnberg",
    "author": "Văn Hóa Đức – Áo – Thụy Sĩ",
    "cefr": "A1–A2",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #991B1B 0%, #DC2626 55%, #FCA5A5 100%)",
    "estMins": 5,
    "chapters": [
      {
        "title": "Kapitel 1: Lebkuchen und winterliche Wärme",
        "titleVi": "Chương 1: Bánh gừng mật ong và hơi ấm mùa đông",
        "paragraphs": [
          {
            "en": "Im Dezember wird es in Deutschland schon am Nachmittag gegen vier Uhr dunkel. Doch genau dann erwachen die historischen Marktplätze in vielen Städten mit tausenden warmen Lichtern zum Leben.",
            "vi": "Vào tháng Mười Hai ở Đức, trời đã bắt đầu tối ngay từ khoảng bốn giờ chiều. Nhưng đúng vào khoảnh khắc ấy, những quảng trường cổ kính tại nhiều thành phố lại bừng sáng sức sống với hàng ngàn ánh đèn ấm áp."
          },
          {
            "en": "Aus kleinen Holzhütten duftet es nach gebrannten Mandeln, Zimt und frischen Nürnberger Lebkuchen. Familien und Freunde stehen in warmen Mänteln zusammen und trinken heißen Kinderpunsch oder Tee.",
            "vi": "Từ những gian nhà gỗ nhỏ tỏa ra hương thơm của hạnh nhân rang đường, quế và bánh gừng Nürnberg mới ra lò. Gia đình và bạn bè mặc áo khoác ấm đứng quây quần bên nhau thưởng thức cốc nước trái cây nóng hoặc trà thơm."
          },
          {
            "en": "Diese Tradition zeigt eine besonders herzliche Seite der deutschen Kultur: Trotz Kälte draußen schafft man gemeinsam eine gemütliche Atmosphäre voller Gespräche.",
            "vi": "Truyền thống này cho thấy một nét vô cùng ấm áp của văn hóa Đức: bất chấp cái lạnh bên ngoài, mọi người vẫn cùng nhau tạo nên bầu không khí sum vầy tràn ngập những cuộc trò chuyện."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "Dezember",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Deutschland",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Nachmittag",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "dunkel",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "erwachen",
        "reading": "A1–A2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "de_book_cycling_daily",
    "lang": "de",
    "topicTag": "daily",
    "title": "Alltag auf zwei Rädern in Münster",
    "titleVi": "Nhịp Sống Thường Nhật Trên Hai Bánh Xe Đạp Ở Münster",
    "author": "Tele Deutsch Alltag",
    "cefr": "B1",
    "genre": "Đời Sống Thường Nhật",
    "coverGradient": "linear-gradient(135deg, #047857 0%, #10B981 55%, #A7F3D0 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "Kapitel 1: Bei jedem Wetter mit dem Fahrrad unterwegs",
        "titleVi": "Chương 1: Đạp xe trong mọi thời tiết",
        "paragraphs": [
          {
            "en": "In der Universitätsstadt Münster gibt es fast doppelt so viele Fahrräder wie Einwohner. Ob Studierende, Ärztinnen oder Professoren – morgens fahren fast alle auf breiten roten Radwegen zur Arbeit.",
            "vi": "Tại thành phố đại học Münster, số lượng xe đạp gần như nhiều gấp đôi số dân. Dù là sinh viên, bác sĩ hay giáo sư — mỗi sáng hầu như tất cả mọi người đều đạp xe trên những làn đường màu đỏ rộng rãi để đi làm."
          },
          {
            "en": "Am Anfang wunderte sich Lan aus Vietnam darüber, dass ihre Nachbarn sogar bei leichtem Regen mit dem Rad zum Einkaufen fuhren. „Es gibt kein schlechtes Wetter, nur unpassende Kleidung“, lachte ihre Mitbewohnerin.",
            "vi": "Ban đầu, Lan đến từ Việt Nam rất ngạc nhiên khi thấy hàng xóm của mình vẫn đạp xe đi mua sắm ngay cả dưới cơn mưa nhẹ. “Chẳng có thời tiết xấu đâu, chỉ có trang phục chưa phù hợp thôi,” cô bạn cùng phòng cười nói."
          },
          {
            "en": "Nach wenigen Monaten kaufte sich Lan ebenfalls ein gebrauchtes Stadtrad und genoss die frische Luft sowie die Freiheit, jederzeit flexibel durch die grüne Promenade zu radeln.",
            "vi": "Chỉ sau vài tháng, Lan cũng tự mua một chiếc xe đạp thành phố đã qua sử dụng và tận hưởng bầu không khí trong lành cùng sự tự do linh hoạt đạp xe qua con đường rợp bóng cây bất cứ lúc nào."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "Universitätsstadt",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Münster",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "doppelt",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Fahrräder",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Einwohner",
        "reading": "B1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "de_book_ausbildung_journey",
    "lang": "de",
    "topicTag": "career",
    "title": "Duale Ausbildung: Theorie und Praxis Hand in Hand",
    "titleVi": "Đào Tạo Nghề Kép Tại Đức: Lý Thuyết Song Hành Thực Tiễn",
    "author": "Cẩm Nang Sự Nghiệp B2",
    "cefr": "B2",
    "genre": "Công Việc & Phát Triển",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #93C5FD 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "Kapitel 1: Lernen direkt im Betrieb",
        "titleVi": "Chương 1: Học tập trực tiếp ngay tại doanh nghiệp",
        "paragraphs": [
          {
            "en": "Das deutsche System der dualen Berufsausbildung genießt weltweit großes Ansehen, weil Auszubildende ihr Fachwissen nicht nur im Klassenzimmer erwerben, sondern unmittelbar im realen Arbeitsalltag anwenden.",
            "vi": "Hệ thống đào tạo nghề kép của Đức được đánh giá rất cao trên toàn thế giới, bởi học viên không chỉ tiếp thu kiến thức chuyên môn trong lớp học mà còn ứng dụng trực tiếp ngay vào thực tế công việc hàng ngày."
          },
          {
            "en": "Zwei Tage pro Woche besucht man die Berufsschule, während man an den übrigen Tagen im Unternehmen oder Krankenhaus von erfahrenen Ausbildern begleitet wird und bereits eine monatliche Vergütung erhält.",
            "vi": "Hai ngày mỗi tuần học viên theo học tại trường nghề, trong khi những ngày còn lại được các người hướng dẫn giàu kinh nghiệm đồng hành tại doanh nghiệp hoặc bệnh viện và đã nhận được mức lương thực tập hàng tháng."
          },
          {
            "en": "Wer neugierig nachfragt, sorgfältig dokumentiert und im Team zuverlässig mitarbeitet, legt damit ein stabiles Fundament für eine langfristige Karriere in Europa.",
            "vi": "Những ai chủ động học hỏi, ghi chép cẩn trọng và phối hợp đáng tin cậy trong tập thể sẽ xây dựng được nền tảng vững chắc cho sự nghiệp lâu dài tại châu Âu."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "deutsche",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "System",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "dualen",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Berufsausbildung",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "genießt",
        "reading": "B2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "de_book_energiewende",
    "lang": "de",
    "topicTag": "science",
    "title": "Erneuerbare Energien und die Gesellschaft von morgen",
    "titleVi": "Năng Lượng Tái Tạo & Xã Hội Của Ngày Mai",
    "author": "Wissenschaft & Gesellschaft C1",
    "cefr": "C1",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #134E4A 0%, #0F766E 55%, #5EEAD4 100%)",
    "estMins": 8,
    "chapters": [
      {
        "title": "Kapitel 1: Zwischen technologischem Fortschritt und Alltagspraxis",
        "titleVi": "Chương 1: Giữa tiến bộ công nghệ và thực tiễn đời sống",
        "paragraphs": [
          {
            "en": "Der Übergang von fossilen Brennstoffen zu Wind-, Solar- und Speichertechnologien zählt zu den anspruchsvollsten Infrastrukturprojekten Europas im einundzwanzigsten Jahrhundert.",
            "vi": "Quá trình chuyển dịch từ nhiên liệu hóa thạch sang công nghệ điện gió, điện mặt trời và lưu trữ năng lượng nằm trong số những dự án hạ tầng giàu thách thức nhất của châu Âu thế kỷ XXI."
          },
          {
            "en": "Entscheidend für das Gelingen ist jedoch nicht allein die Effizienz moderner Solaranlagen, sondern vor allem der Ausbau intelligenter Stromnetze sowie die breite Akzeptanz innerhalb der Bevölkerung.",
            "vi": "Tuy nhiên, yếu tố quyết định thành công không chỉ nằm ở hiệu suất của các tấm pin mặt trời hiện đại, mà trước hết ở việc mở rộng lưới điện thông minh cùng sự đồng thuận rộng rãi trong cộng đồng dân cư."
          },
          {
            "en": "Wo Wissenschaft, Kommunen und Bürger transparent zusammenwirken, entstehen zukunftsfähige Modelle, die wirtschaftliche Stabilität mit konsequentem Umweltschutz verbinden.",
            "vi": "Ở nơi nào giới khoa học, chính quyền địa phương và người dân phối hợp minh bạch, nơi đó sẽ hình thành những mô hình bền vững gắn kết sự ổn định kinh tế với bảo vệ môi trường nhất quán."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "Übergang",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "fossilen",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Brennstoffen",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "Speichertechnologien",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "anspruchsvollsten",
        "reading": "C1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ja_book_bamboo_sparrow",
    "lang": "ja",
    "topicTag": "story",
    "title": "小さな竹と春の嵐：しなやかな強さ",
    "titleVi": "Cây Tre Nhỏ & Cơn Bão Mùa Xuân: Sức Mạnh Của Sự Mềm Dẻo",
    "author": "Truyện Ngụ Ngôn Nhật Bản (N4)",
    "cefr": "N4",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #065F46 0%, #10B981 55%, #A7F3D0 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "第一話：硬い大木と柔らかい竹",
        "titleVi": "Chương 1: Cây cổ thụ cứng rắn và thân tre mềm mại",
        "paragraphs": [
          {
            "en": "山のふもとに、百年以上生きた大きな木と、細くて緑色の竹が並んで立っていました。大きな木はいつも「君は風が吹くたびに揺れて、本当に弱そうだね」と竹に言っていました。",
            "vi": "Dưới chân núi có một cây cổ thụ sống hơn trăm năm và một khóm tre xanh mảnh mai đứng cạnh nhau. Cây cổ thụ luôn bảo tre rằng: “Cậu cứ hễ gió thổi là lại đung đưa, trông thật yếu ớt làm sao.”"
          },
          {
            "en": "ある春の夜、これまでにないほど強い嵐が山を襲いました。大きな木は風に対して真っすぐ逆らい続けましたが、ついに太い枝が折れてしまいました。",
            "vi": "Vào một đêm mùa xuân, cơn bão mạnh chưa từng thấy ập tới ngọn núi. Cây cổ thụ cứ đứng cứng đơ chống chọi trực diện với sức gió, nhưng cuối cùng những cành to đã bị gãy gục."
          }
        ]
      },
      {
        "title": "第二話：折れない心の秘密",
        "titleVi": "Chương 2: Bí mật của trái tim không gãy gục",
        "paragraphs": [
          {
            "en": "一方、細い竹は強い風が吹くと深く頭を下げて風を受け流し、嵐が過ぎ去った翌朝には、また青空に向かってまっすぐ立ち上がりました。",
            "vi": "Ngược lại, khóm tre mảnh mai khi gió lớn thổi tới liền cúi thấp mình để nương theo luồng gió; sáng hôm sau khi cơn bão đi qua, tre lại vươn thẳng mình hướng lên bầu trời xanh."
          },
          {
            "en": "本当の強さとは、決して曲がらないことではなく、困難な状況に柔軟に対応しながら自分の根をしっかり守ることなのだと、竹は静かに教えてくれます。",
            "vi": "Cây tre lặng lẽ dạy chúng ta rằng sức mạnh thực sự không nằm ở việc chẳng bao giờ uốn mình, mà ở khả năng thích ứng linh hoạt trước nghịch cảnh trong khi vẫn giữ chặt bộ rễ của chính mình."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "百年以上",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "緑色",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "本当",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "一方",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "翌朝",
        "reading": "N4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ja_book_konbini_seasons",
    "lang": "ja",
    "topicTag": "daily",
    "title": "日本の四季を感じる町の商店街",
    "titleVi": "Cảm Nhận Bốn Mùa Nhật Bản Qua Khu Phố Mua Sắm Nhỏ",
    "author": "Tele Nhật Ngữ Đời Sống",
    "cefr": "N5",
    "genre": "Đời Sống Thường Nhật",
    "coverGradient": "linear-gradient(135deg, #B45309 0%, #F59E0B 55%, #FDE68A 100%)",
    "estMins": 5,
    "chapters": [
      {
        "title": "第一話：八百屋さんの元気な挨拶",
        "titleVi": "Chương 1: Lời chào rạng rỡ ở tiệm rau quả",
        "paragraphs": [
          {
            "en": "私のアパートから歩いて五分のところに、昔から続く小さな商店街があります。夕方になると、仕事帰りの人や学生でとても賑やかになります。",
            "vi": "Cách căn hộ của tôi năm phút đi bộ có một khu phố mua sắm nhỏ lâu đời. Cứ đến chiều tối, khu phố lại trở nên vô cùng nhộn nhịp với người đi làm về và học sinh."
          },
          {
            "en": "春には甘いイチゴ、夏には冷たいスイカ、秋には焼き芋のいい香りが通りいっぱいに広がります。お店のおじさんはいつも「おかえり！今日も頑張ったね」と声をかけてくれます。",
            "vi": "Mùa xuân có dâu tây ngọt lành, mùa hè có dưa hấu mát lạnh, còn mùa thu hương khoai nướng thơm lừng lan tỏa khắp con phố. Bác chủ tiệm lúc nào cũng cất lời chào: “Cháu về rồi đấy à! Hôm nay cũng cố gắng lắm rồi nhỉ.”"
          },
          {
            "en": "その温かい一言を聞くだけで、一日の疲れがすっと消えて、明日もまた日本語の勉強を頑張ろうという気持ちになります。",
            "vi": "Chỉ cần nghe một câu nói ấm áp ấy thôi, bao mệt mỏi suốt một ngày bỗng nhẹ nhàng tan biến, tiếp thêm cho tôi động lực ngày mai lại cố gắng học tiếng Nhật."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "五分",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "商店街",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "夕方",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "仕事帰",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "学生",
        "reading": "N5",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ja_book_hourensou_career",
    "lang": "ja",
    "topicTag": "career",
    "title": "信頼を築く日本の仕事術：「報・連・相」の本質",
    "titleVi": "Nghệ Thuật Làm Việc Xây Dựng Tín Nhiệm Tại Nhật: Bản Chất Hou-Ren-Sou",
    "author": "Thư Viện Kỹ Năng Công Sở N3",
    "cefr": "N3",
    "genre": "Công Việc & Phát Triển",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 55%, #BFDBFE 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "第一話：問題が小さいうちに相談する勇気",
        "titleVi": "Chương 1: Dũng khí trao đổi sớm ngay khi vấn đề còn nhỏ",
        "paragraphs": [
          {
            "en": "日本の企業で働く際によく耳にする「報連相」とは、「報告・連絡・相談」の頭文字を取った言葉であり、チーム全体の安心感を支える基本ルールです。",
            "vi": "“Hou-Ren-Sou” — cụm từ rất hay nghe khi làm việc tại doanh nghiệp Nhật Bản — được ghép từ chữ đầu của “Báo cáo – Liên lạc – Thảo luận”, là nguyên tắc nền tảng nâng đỡ sự an tâm của cả tập thể."
          },
          {
            "en": "特に大切なのは、ミスや遅れが発生しそうなとき、一人で抱え込まずに早い段階で上司や同僚に状況を共有することです。",
            "vi": "Điều đặc biệt quan trọng là khi có nguy cơ phát sinh sai sót hay chậm tiến độ, đừng ôm một mình mà hãy chia sẻ tình hình với cấp trên và đồng nghiệp ngay từ giai đoạn sớm."
          },
          {
            "en": "完璧な結果だけを後から報告するよりも、途中の経過を丁寧に伝える姿勢こそが、職場での強い信頼関係を生み出します。",
            "vi": "Hơn cả việc chỉ báo cáo kết quả hoàn hảo về sau, chính thái độ truyền đạt chu đáo tiến trình giữa chừng mới tạo nên mối quan hệ tin cậy bền chặt nơi công sở."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "日本",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "企業",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "報連相",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "報告",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "連絡",
        "reading": "N3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ja_book_disaster_tech",
    "lang": "ja",
    "topicTag": "science",
    "title": "自然と共生する日本の防災科学と地域社会",
    "titleVi": "Khoa Học Phòng Chống Thiên Tai & Cộng Đồng Sống Hài Hòa Với Tự Nhiên",
    "author": "Chuyên San Khoa Học & Xã Hội N2–N1",
    "cefr": "N2–N1",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #7DD3FC 100%)",
    "estMins": 8,
    "chapters": [
      {
        "title": "第一話：最新技術と日常の備えが命を守る",
        "titleVi": "Chương 1: Công nghệ tiên tiến cùng sự chuẩn bị thường nhật bảo vệ sinh mạng",
        "paragraphs": [
          {
            "en": "地震や台風などの自然災害が多い日本においては、建物の免震構造や緊急地震速報といった高度な防災技術が長年にわたり研究開発されてきた。",
            "vi": "Tại Nhật Bản — quốc gia thường xuyên đối mặt với thiên tai như động đất và bão lớn — các công nghệ phòng chống thiên tai tiên tiến như kết cấu cách chấn tòa nhà hay hệ thống cảnh báo động đất khẩn cấp đã được nghiên cứu phát triển suốt nhiều thập kỷ."
          },
          {
            "en": "例えば、新幹線はわずかな初期微動を検知した瞬間に自動で電源を遮断し、乗客の安全を最優先に確保する仕組みを備えている。",
            "vi": "Chẳng hạn, tàu cao tốc Shinkansen được trang bị cơ chế tự động ngắt nguồn điện ngay khoảnh khắc phát hiện rung chấn sơ khởi nhỏ nhất nhằm bảo đảm an toàn tối đa cho hành khách."
          },
          {
            "en": "しかし、どれほど優れたシステムがあっても、最終的に被害を最小限に抑えるのは、日頃の防災訓練と地域住民同士の助け合いの意識にほかならない。",
            "vi": "Tuy nhiên, dù hệ thống kỹ thuật có ưu việt đến đâu, yếu tố cuối cùng giúp giảm thiểu thiệt hại xuống mức thấp nhất vẫn chính là các buổi diễn tập thường ngày và ý thức tương trợ lẫn nhau giữa người dân trong cộng đồng."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "地震",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "台風",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "自然災害",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "日本",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "建物",
        "reading": "N2–N1",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ko_book_persimmon_fable",
    "lang": "ko",
    "topicTag": "story",
    "title": "까치밥으로 남겨 둔 홍시 하나",
    "titleVi": "Quả Hồng Chín Để Dành Cho Chim Ác Là Trên Cành Cao",
    "author": "Truyện Kể Dân Gian Hàn Quốc (TOPIK 3)",
    "cefr": "TOPIK 3",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #9A3412 0%, #EA580C 55%, #FDBA74 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "제1장: 할아버지의 감나무",
        "titleVi": "Chương 1: Cây hồng trong sân nhà ông ngoại",
        "paragraphs": [
          {
            "en": "늦가을이 되면 시골 할아버지 댁 마당에는 주황빛 감이 주렁주렁 열렸습니다. 온 가족이 모여 달콤한 감을 수확할 때마다 할아버지는 꼭 가장 높은 가지에 감 서너 개를 남겨 두셨습니다.",
            "vi": "Mỗi độ cuối thu, trên sân nhà ông ở quê lại trĩu trịt những trái hồng chín màu cam rực rỡ. Mỗi khi cả nhà quây quần thu hoạch hồng ngọt, ông luôn chừa lại ba bốn quả trên cành cao nhất."
          },
          {
            "en": "어린 손자가 “할아버지, 저 위에 있는 감도 다 따야지요!”라고 묻자, 할아버지는 환하게 웃으며 말씀하셨습니다. “저건 추운 겨울을 보내야 하는 산새들을 위한 까치밥이란다.”",
            "vi": "Khi đứa cháu nhỏ thắc mắc: “Ông ơi, mình phải hái hết cả mấy quả trên cao kia nữa chứ ạ!”, ông hiền từ mỉm cười đáp: “Mấy quả ấy là phần cơm để dành cho chim rừng vượt qua mùa đông giá lạnh đấy cháu ạ.”"
          }
        ]
      },
      {
        "title": "제2장: 나눔이 만드는 따뜻한 겨울",
        "titleVi": "Chương 2: Sự sẻ chia làm nên mùa đông ấm áp",
        "paragraphs": [
          {
            "en": "하얀 눈이 내린 겨울 아침, 정말로 까치 두 마리가 날아와 빨갛게 익은 홍시를 맛있게 쪼아 먹는 모습을 보며 손자는 큰 감동을 받았습니다.",
            "vi": "Vào một sáng mùa đông tuyết trắng rơi, tận mắt nhìn thấy hai chú chim ác là bay tới mổ ăn ngon lành trái hồng chín đỏ, cậu cháu nhỏ đã vô cùng xúc động."
          },
          {
            "en": "내 것을 끝까지 다 채우기보다 주변과 조금씩 나누어 가질 때 세상이 훨씬 더 따뜻해진다는 옛 어른들의 지혜는 오늘날 우리에게도 깊은 울림을 줍니다.",
            "vi": "Trí tuệ của người xưa — rằng thế gian sẽ ấm áp hơn biết bao khi ta biết chừa lại một phần nhỏ để sẻ chia với xung quanh thay vì gom hết cho riêng mình — đến hôm nay vẫn để lại dư âm sâu lắng."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "늦가을이",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "되면",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "시골",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "할아버지",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "마당에는",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ko_book_convenience_night",
    "lang": "ko",
    "topicTag": "daily",
    "title": "시험 기간 밤을 밝혀 주는 학교 앞 작은 식당",
    "titleVi": "Quán Ăn Nhỏ Trước Cổng Trường Thắp Sáng Đêm Mùa Thi",
    "author": "Tele Hàn Ngữ Đời Sống",
    "cefr": "TOPIK 1–2",
    "genre": "Đời Sống Thường Nhật",
    "coverGradient": "linear-gradient(135deg, #1D4ED8 0%, #60A5FA 55%, #DBEAFE 100%)",
    "estMins": 5,
    "chapters": [
      {
        "title": "제1장: 따뜻한 순두부찌개 한 그릇",
        "titleVi": "Chương 1: Một thố canh đậu phụ non nóng hổi",
        "paragraphs": [
          {
            "en": "대학교 도서관에서 밤 아홉 시까지 시험공부를 하고 나오면 배가 아주 고파요. 그럴 때마다 저는 학교 정문 앞에 있는 작은 한식당에 자주 가요.",
            "vi": "Mỗi khi ngồi ôn thi ở thư viện trường đại học đến chín giờ tối rồi bước ra, bụng tôi đói cồn cào. Những lúc như thế tôi rất hay ghé vào quán ăn Hàn Quốc nhỏ ngay trước cổng chính của trường."
          },
          {
            "en": "식당 아주머니는 학생들에게 늘 밥을 가득 담아 주시고 따뜻한 보리차도 내어 주세요. 보글보글 끓는 순두부찌개를 먹으면 추위가 금방 사라져요.",
            "vi": "Cô chủ quán lúc nào cũng xới đầy ắp cơm cho sinh viên và mang ra cả trà lúa mạch ấm. Thưởng thức thố canh đậu phụ non sôi sùng sục là cái lạnh tan biến ngay tức khắc."
          },
          {
            "en": "비록 고향에서 멀리 떨어져 지내고 있지만, 이렇게 정이 넘치는 동네 식당 덕분에 유학 생활이 외롭지 않아요.",
            "vi": "Mặc dù đang sống xa quê hương, nhưng nhờ có quán ăn xóm nhỏ chan chứa tình người như vậy mà cuộc sống du học của tôi chẳng hề cô đơn."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "대학교",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "도서관에서",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "아홉",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "시까지",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "시험공부를",
        "reading": "TOPIK 1–2",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ko_book_jeju_haenyeo",
    "lang": "ko",
    "topicTag": "culture",
    "title": "제주 푸른 바다와 해녀들의 공동체 정신",
    "titleVi": "Biển Xanh Đảo Jeju & Tinh Thần Cộng Đồng Của Các Hải Nữ Haenyeo",
    "author": "Văn Hóa & Di Sản Hàn Quốc (TOPIK 3)",
    "cefr": "TOPIK 3",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #0369A1 0%, #0EA5E9 55%, #BAE6FD 100%)",
    "estMins": 6,
    "chapters": [
      {
        "title": "제1장: 바다를 아끼며 함께 숨 쉬는 삶",
        "titleVi": "Chương 1: Cuộc sống trân quý đại dương và cùng nhau hít thở",
        "paragraphs": [
          {
            "en": "유네스코 인류무형문화유산으로 등재된 제주 해녀들은 산소통 없이 오직 자신의 호흡만으로 바닷속에 들어가 해산물을 채취합니다.",
            "vi": "Các Hải nữ (Haenyeo) đảo Jeju — di sản văn hóa phi vật thể của nhân loại được UNESCO công nhận — lặn xuống lòng biển thu hoạch hải sản chỉ bằng hơi thở của chính mình mà không dùng bình dưỡng khí."
          },
          {
            "en": "해녀들은 바다의 생태계를 지키기 위해 너무 작은 전복이나 소라는 절대 잡지 않으며, 항상 여럿이 함께 바다에 나가 서로의 안전을 보살핍니다.",
            "vi": "Để bảo vệ hệ sinh thái biển, các Hải nữ tuyệt đối không bao giờ bắt những con bào ngư hay ốc biển còn quá nhỏ, và luôn ra khơi theo nhóm để chăm lo an toàn cho nhau."
          },
          {
            "en": "물 위로 올라올 때 내쉬는 ‘숨비소리’에는 자연과 조화를 이루며 강인하게 살아온 제주 여성들의 지혜와 생명력이 담겨 있습니다.",
            "vi": "Trong tiếng huýt thở “Sumbisori” vang lên mỗi khi trồi lên mặt nước ẩn chứa trí tuệ và sức sống mãnh liệt của những người phụ nữ Jeju sống hài hòa cùng thiên nhiên."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "유네스코",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "인류무형문화유산으로",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "등재된",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "제주",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "해녀들은",
        "reading": "TOPIK 3",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ko_book_teamwork_feedback",
    "lang": "ko",
    "topicTag": "career",
    "title": "직장에서 신뢰를 얻는 경청과 피드백 기술",
    "titleVi": "Kỹ Năng Lắng Nghe & Phản Hồi Xây Dựng Tín Nhiệm Nơi Công Sở",
    "author": "Thư Viện Phát Triển Sự Nghiệp TOPIK 4",
    "cefr": "TOPIK 4",
    "genre": "Công Việc & Phát Triển",
    "coverGradient": "linear-gradient(135deg, #3730A3 0%, #6366F1 55%, #C7D2FE 100%)",
    "estMins": 7,
    "chapters": [
      {
        "title": "제1장: 사람을 움직이는 부드러운 말 한마디",
        "titleVi": "Chương 1: Một lời nói khéo léo lay động lòng người",
        "paragraphs": [
          {
            "en": "많은 직장인이 업무 능력만 뛰어나면 자연스럽게 인정받을 것이라고 생각하지만, 실제 프로젝트의 성패는 팀원 간의 원활한 의사소통에서 결정되는 경우가 많습니다.",
            "vi": "Nhiều người đi làm cho rằng chỉ cần năng lực chuyên môn xuất sắc thì tự khắc sẽ được ghi nhận, nhưng trên thực tế thành bại của dự án phần lớn được quyết định bởi sự giao tiếp trôi chảy giữa các thành viên."
          },
          {
            "en": "동료의 기획안에 수정이 필요할 때 단점부터 지적하기보다 먼저 잘된 부분을 구체적으로 인정해 주면, 상대방도 열린 마음으로 개선 의견을 받아들이게 됩니다.",
            "vi": "Khi bản kế hoạch của đồng nghiệp cần chỉnh sửa, thay vì chỉ trích khuyết điểm ngay từ đầu, nếu ta ghi nhận cụ thể những điểm làm tốt trước thì đối phương cũng sẽ cởi mở đón nhận góp ý cải thiện."
          },
          {
            "en": "상대의 말을 끝까지 경청하고 핵심을 요약해 확인하는 작은 습관이야말로 조직 내에서 대체 불가능한 리더로 성장하는 지름길입니다.",
            "vi": "Thói quen nhỏ lắng nghe trọn vẹn lời đối phương và tóm tắt xác nhận lại ý cốt lõi chính là con đường ngắn nhất để trưởng thành thành người dẫn dắt không thể thay thế trong tổ chức."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "많은",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "직장인이",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "업무",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "능력만",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "뛰어나면",
        "reading": "TOPIK 4",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "ko_book_smart_society",
    "lang": "ko",
    "topicTag": "science",
    "title": "초연결 사회에서의 디지털 리터러시와 인간다움",
    "titleVi": "Năng Lực Thẩm Định Số & Giá Trị Nhân Bản Trong Xã Hội Siêu Kết Nối",
    "author": "Chuyên San Khoa Học & Xã Hội TOPIK 5–6",
    "cefr": "TOPIK 5–6",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #0F172A 0%, #1E40AF 55%, #60A5FA 100%)",
    "estMins": 8,
    "chapters": [
      {
        "title": "제1장: 정보의 홍수 속에서 진실을 분별하는 눈",
        "titleVi": "Chương 1: Đôi mắt phân định sự thật giữa cơn lũ thông tin",
        "paragraphs": [
          {
            "en": "알고리즘이 개인의 취향에 맞춘 정보만을 선별하여 제공하는 초연결 시대에는 확증 편향에 빠지지 않도록 스스로 다양한 관점을 탐색하려는 노력이 필수적이다.",
            "vi": "Trong kỷ nguyên siêu kết nối nơi thuật toán chỉ chọn lọc cung cấp những thông tin hợp thị hiếu cá nhân, nỗ lực chủ động tìm kiếm các góc nhìn đa dạng để không rơi vào thiên kiến xác nhận là điều thiết yếu."
          },
          {
            "en": "디지털 리터러시란 단순히 새로운 기기를 능숙하게 다루는 기술을 넘어, 출처의 신뢰성을 검증하고 타인의 권리를 존중하며 책임감 있게 정보를 활용하는 태도를 뜻한다.",
            "vi": "Năng lực hiểu biết số vượt lên trên kỹ năng sử dụng thành thạo thiết bị mới; nó hàm ý thái độ kiểm chứng độ tin cậy của nguồn tin, tôn trọng quyền lợi người khác và khai thác thông tin có trách nhiệm."
          },
          {
            "en": "기술이 고도화될수록 비판적 사고력과 따뜻한 공동체 의식을 겸비한 시민의 역할이 미래 사회의 건강성을 좌우하게 될 것이다.",
            "vi": "Công nghệ càng phát triển tinh vi bao nhiêu thì vai trò của những công dân hội tụ cả tư duy phản biện lẫn ý thức cộng đồng ấm áp sẽ càng quyết định sự lành mạnh của xã hội tương lai bấy nhiêu."
          }
        ]
      }
    ],
    "vocabNotes": [
      {
        "word": "알고리즘이",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "개인의",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "취향에",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "맞춘",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      },
      {
        "word": "정보만을",
        "reading": "TOPIK 5–6",
        "vi": "Bấm để nghe & tra nghĩa sâu"
      }
    ]
  },
  {
    "id": "en_a2_train_ride_home",
    "lang": "en",
    "title": "The Last Local Train Through the Valley",
    "titleVi": "Chuyến Tàu Địa Phương Cuối Ngày Qua Thung Lũng",
    "author": "Tele Studio Originals",
    "cefr": "A2",
    "topicTag": "daily",
    "genre": "Đời Sống Chữa Lành",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #0284C7 55%, #BAE6FD 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "platform",
        "reading": "/ˈplæt.fɔːrm/",
        "vi": "sân ga"
      },
      {
        "word": "scenery",
        "reading": "/ˈsiː.nər.i/",
        "vi": "khung cảnh"
      },
      {
        "word": "peaceful",
        "reading": "/ˈpiːs.fəl/",
        "vi": "bình yên"
      },
      {
        "word": "reflection",
        "reading": "/rɪˈflek.ʃən/",
        "vi": "hình ảnh phản chiếu / sự suy ngẫm"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Watching Lights Come On",
        "titleVi": "Chương 1: Ngắm những ánh đèn thắp sáng",
        "paragraphs": [
          {
            "en": "Every Friday evening, Daniel skips the crowded express train and waits ten extra minutes on Platform Four for the slow local train.",
            "vi": "Mỗi tối thứ Sáu, Daniel đều bỏ qua chuyến tàu tốc hành đông đúc và đợi thêm mười phút ở Sân ga số Bốn để bắt chuyến tàu địa phương chạy chậm."
          },
          {
            "en": "Inside the wooden carriage, there is always an empty seat beside the wide window. As the train leaves the city behind, tall glass buildings slowly give way to apple orchards and quiet streams.",
            "vi": "Bên trong toa tàu ốp gỗ luôn có một chỗ trống cạnh ô cửa sổ rộng. Khi con tàu bỏ lại thành phố phía sau, những tòa nhà kính cao tầng dần nhường chỗ cho vườn táo và những con suối tĩnh lặng."
          },
          {
            "en": "Daniel puts his phone inside his backpack and listens to the steady rhythm of the wheels on the steel tracks. In small village kitchens along the hill, warm yellow lamps turn on one by one.",
            "vi": "Daniel cất điện thoại vào ba lô và lắng nghe nhịp bánh sắt lăn đều đặn trên đường ray. Trong những căn bếp nhỏ nơi làng quê dọc sườn đồi, từng ngọn đèn vàng ấm áp lần lượt sáng lên."
          },
          {
            "en": "By the time the train reaches his hometown station, his shoulders feel light and his mind is clear. Slowing down for thirty minutes gives him back his whole weekend.",
            "vi": "Đến khi con tàu chạm ga quê nhà, đôi vai anh đã nhẹ nhõm và tâm trí hoàn toàn thư thái. Sống chậm lại ba mươi phút đã trả lại cho anh trọn vẹn ngày cuối tuần."
          }
        ]
      }
    ]
  },
  {
    "id": "en_a2_vietnam_lanterns_dawn",
    "lang": "en",
    "title": "Lanterns of Hoi An and Dawn Over Ha Long Bay",
    "titleVi": "Đèn Lồng Hội An Và Bình Minh Trên Vịnh Hạ Long",
    "author": "Tele Heritage Stories",
    "cefr": "A2",
    "topicTag": "culture",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #0F766E 0%, #0D9488 55%, #99F6E4 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "lantern",
        "reading": "/ˈlæn.tərn/",
        "vi": "đèn lồng"
      },
      {
        "word": "limestone",
        "reading": "/ˈlaɪm.stoʊn/",
        "vi": "đá vôi"
      },
      {
        "word": "horizon",
        "reading": "/həˈraɪ.zən/",
        "vi": "đường chân trời"
      },
      {
        "word": "hospitality",
        "reading": "/ˌhɑː.spɪˈtæl.ə.ti/",
        "vi": "lòng hiếu khách"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: From Silk Glow to Emerald Waters",
        "titleVi": "Chương 1: Từ ánh lụa lung linh tới làn nước ngọc bích",
        "paragraphs": [
          {
            "en": "When Clara visited Vietnam for the first time, she kept a small watercolor journal to remember every color she saw along the coast.",
            "vi": "Khi Clara ghé thăm Việt Nam lần đầu tiên, cô mang theo một cuốn sổ màu nước nhỏ để lưu giữ từng sắc màu cô bắt gặp dọc miền biển."
          },
          {
            "en": "In the ancient town of Hoi An, hundreds of silk lanterns glowed above the Hoai River at dusk. Elderly artisans showed her how bamboo frames are bent carefully by hand so each lantern lasts for years.",
            "vi": "Tại phố cổ Hội An, hàng trăm chiếc đèn lồng lụa tỏa sáng rực rỡ trên dòng sông Hoài lúc chiều tà. Các nghệ nhân lớn tuổi chỉ cho cô xem cách uốn khung tre khéo léo bằng tay để mỗi chiếc đèn bền đẹp suốt nhiều năm."
          },
          {
            "en": "Three days later, she stood on the wooden deck of a boat in Ha Long Bay just before sunrise. Thousands of emerald limestone islands rose quietly out of the morning mist.",
            "vi": "Ba ngày sau, cô đứng trên boong tàu gỗ giữa Vịnh Hạ Long ngay trước lúc mặt trời mọc. Hàng nghìn hòn đảo đá vôi xanh màu ngọc bích uy nghi nhô lên giữa làn sương sớm."
          },
          {
            "en": "Looking out toward the vast East Sea, where fishermen have sailed toward Hoang Sa and Truong Sa for generations, Clara understood why Vietnamese people speak of their sea and islands with such deep love and pride.",
            "vi": "Phóng tầm mắt ra Biển Đông mênh mông, nơi bao thế hệ ngư dân đã vươn khơi hướng về Hoàng Sa và Trường Sa, Clara thấu hiểu vì sao người Việt Nam luôn nhắc đến biển đảo quê hương bằng tình yêu và niềm tự hào sâu nặng đến vậy."
          }
        ]
      }
    ]
  },
  {
    "id": "en_a2_stone_soup",
    "lang": "en",
    "title": "The Traveler and the Pot of Stone Soup",
    "titleVi": "Người Lữ Hành Và Nồi Súp Đá Kỳ Diệu",
    "author": "European Folk Tales",
    "cefr": "A2",
    "topicTag": "story",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #7C2D12 0%, #EA580C 55%, #FED7AA 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "curious",
        "reading": "/ˈkjʊr.i.əs/",
        "vi": "tò mò, hiếu kỳ"
      },
      {
        "word": "share",
        "reading": "/ʃer/",
        "vi": "chia sẻ"
      },
      {
        "word": "generous",
        "reading": "/ˈdʒen.ər.əs/",
        "vi": "hào phóng, rộng lượng"
      },
      {
        "word": "feast",
        "reading": "/fiːst/",
        "vi": "bữa tiệc ấm cúng"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: How Sharing Turned Water into a Feast",
        "titleVi": "Chương 1: Sự sẻ chia biến nước lã thành bữa tiệc",
        "paragraphs": [
          {
            "en": "After a hard winter, the people in a mountain village grew worried and kept their doors locked. Every family hid their small supply of food and spoke very little to their neighbors.",
            "vi": "Sau một mùa đông khắc nghiệt, người dân trong ngôi làng trên núi trở nên lo âu và luôn khóa chặt cửa. Gia đình nào cũng giấu kỹ chút lương thực ít ỏi của mình và hiếm khi trò chuyện với hàng xóm."
          },
          {
            "en": "One afternoon, a cheerful traveler walked into the village square carrying only an empty iron pot. He filled the pot with river water, built a small fire, and dropped a smooth white stone inside with a smile.",
            "vi": "Chiều nọ, một người lữ hành vui tính bước vào quảng trường làng chỉ mang theo chiếc nồi sắt rỗng. Anh múc đầy nước sông vào nồi, nhóm một đống lửa nhỏ rồi mỉm cười thả vào trong một viên đá trắng nhẵn bóng."
          },
          {
            "en": "Curious villagers gathered around to watch. \"Stone soup tastes wonderful,\" the traveler said, \"though a single carrot and a pinch of salt would make it fit for a king!\" Soon one neighbor brought carrots, another brought potatoes, and a baker added fresh herbs and bread.",
            "vi": "Dân làng hiếu kỳ xúm lại xem. \"Súp đá ngon tuyệt vời,\" người lữ hành nói, \"nhưng nếu có thêm một củ cà rốt và chút muối thì đúng là mỹ vị cung đình!\" Chẳng mấy chốc, một người hàng xóm mang cà rốt tới, người khác góp khoai tây, còn bác thợ làm bánh thêm rau thơm và bánh mì mới."
          },
          {
            "en": "That evening, the whole village laughed and ate warm soup together under the stars. The magic was never inside the stone; it lived in the moment everyone decided to share.",
            "vi": "Tối hôm ấy, cả ngôi làng cùng cười vang và thưởng thức nồi súp nóng hổi dưới bầu trời sao. Phép màu vốn chẳng nằm ở viên đá; nó nảy nở ngay khoảnh khắc mọi người quyết định sẻ chia."
          }
        ]
      }
    ]
  },
  {
    "id": "en_a2_honeybee_dance",
    "lang": "en",
    "title": "The Secret Map Inside a Honeybee’s Dance",
    "titleVi": "Tấm Bản Đồ Bí Mật Trong Vũ Điệu Của Loài Ong Mật",
    "author": "Nature & Discovery Series",
    "cefr": "A2",
    "topicTag": "science",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #854D0E 0%, #EAB308 55%, #FEF08A 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "nectar",
        "reading": "/ˈnek.tər/",
        "vi": "mật hoa"
      },
      {
        "word": "direction",
        "reading": "/dəˈrek.ʃən/",
        "vi": "phương hướng"
      },
      {
        "word": "distance",
        "reading": "/ˈdɪs.təns/",
        "vi": "khoảng cách"
      },
      {
        "word": "communicate",
        "reading": "/kəˈmjuː.nə.keɪt/",
        "vi": "giao tiếp, truyền tin"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Talking Without Voice",
        "titleVi": "Chương 1: Trò chuyện không cần tiếng nói",
        "paragraphs": [
          {
            "en": "When a scout bee discovers a field full of blooming wildflowers, she does not keep the treasure to herself. She flies straight back to the dark hive to tell thousands of her sisters.",
            "vi": "Khi một chú ong trinh sát phát hiện ra cánh đồng ngập tràn hoa dại đang nở rộ, nó không giữ kho báu ấy cho riêng mình. Nó bay thẳng về tổ tối để báo tin cho hàng nghìn chị em trong đàn."
          },
          {
            "en": "Because the inside of a beehive is completely dark, bees cannot simply point with their wings. Instead, the scout bee performs a clever figure-eight movement called the waggle dance.",
            "vi": "Vì bên trong tổ ong tối đen như mực, loài ong không thể chỉ hướng bằng đôi cánh. Thay vào đó, ong trinh sát thực hiện một vũ điệu hình số tám khéo léo gọi là điệu nhảy lắc bụng."
          },
          {
            "en": "The angle of her dance compared to straight up tells the other bees the exact direction of the flowers relative to the sun. Even more amazingly, the number of seconds she shakes her body shows the exact distance!",
            "vi": "Góc nghiêng của điệu nhảy so với phương thẳng đứng cho những con ong khác biết chính xác hướng của vườn hoa so với mặt trời. Kỳ diệu hơn nữa, số giây nó rung mình cho biết chính xác khoảng cách xa bao nhiêu!"
          },
          {
            "en": "Austrian scientist Karl von Frisch spent years observing this tiny miracle and won the Nobel Prize. Nature proves that even the smallest creatures can communicate complex ideas with elegance.",
            "vi": "Nhà khoa học người Áo Karl von Frisch đã dành nhiều năm quan sát kỳ tích nhỏ bé này và giành giải Nobel. Thiên nhiên chứng minh rằng ngay cả những sinh vật nhỏ bé nhất cũng có thể truyền đạt thông tin phức tạp đầy tinh tế."
          }
        ]
      }
    ]
  },
  {
    "id": "en_b1_digital_detox",
    "lang": "en",
    "title": "Forty-Eight Hours Without aGlowing Screen",
    "titleVi": "Bốn Mươi Tám Giờ Rời Xa Màn Hình Phát Sáng",
    "author": "Tele Modern Living",
    "cefr": "B1",
    "topicTag": "daily",
    "genre": "Đời Sống & Tỉnh Thức",
    "coverGradient": "linear-gradient(135deg, #064E3B 0%, #059669 55%, #6EE7B7 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "notification",
        "reading": "/ˌnoʊ.t̬ə.fəˈkeɪ.ʃən/",
        "vi": "thông báo"
      },
      {
        "word": "restless",
        "reading": "/ˈrest.ləs/",
        "vi": "bồn chồn, không yên"
      },
      {
        "word": "attentive",
        "reading": "/əˈten.tɪv/",
        "vi": "chú tâm, trọn vẹn"
      },
      {
        "word": "recharge",
        "reading": "/ˌriːˈtʃɑːrdʒ/",
        "vi": "nạp lại năng lượng"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Reclaiming Quiet Weekends",
        "titleVi": "Chương 1: Tìm lại những ngày cuối tuần tĩnh lặng",
        "paragraphs": [
          {
            "en": "For months, Elena noticed that even during dinner with close friends, her hand reached automatically for her smartphone every few minutes. Hundreds of short videos and instant notifications had fragmented her patience.",
            "vi": "Suốt nhiều tháng liền, Elena nhận ra rằng ngay cả trong bữa tối cùng bạn thân, tay cô vẫn tự động với lấy điện thoại sau mỗi vài phút. Hàng trăm video ngắn và thông báo tức thời đã băm nhỏ sự kiên nhẫn của cô."
          },
          {
            "en": "One Friday night, she placed her phone inside a wooden drawer, bought a paper map, and took a morning bus to a pine forest cabin with an old leather-bound novel.",
            "vi": "Tối thứ Sáu nọ, cô cất điện thoại vào ngăn kéo gỗ, mua một tấm bản đồ giấy rồi bắt chuyến xe buýt sớm lên căn nhà gỗ giữa rừng thông cùng một cuốn tiểu thuyết bìa da cũ."
          },
          {
            "en": "During the first three hours, her mind felt strangely restless, as if she were missing an urgent message. By Saturday afternoon, however, time seemed to stretch out in the best possible way.",
            "vi": "Trong ba tiếng đầu tiên, tâm trí cô bồn chồn kỳ lạ như thể đang bỏ lỡ một tin nhắn khẩn cấp nào đó. Thế nhưng đến chiều thứ Bảy, thời gian dường như giãn rộng ra theo cách tuyệt vời nhất."
          },
          {
            "en": "She read seventy pages without interruption, noticed the scent of damp pine needles after rain, and slept nine deep hours. Returning on Sunday night, she realized technology makes a brilliant servant, provided we never let it become our master.",
            "vi": "Cô đọc liền bảy mươi trang sách không gián đoạn, nhận ra mùi lá thông ẩm sau cơn mưa và ngủ sâu suốt chín tiếng. Khi trở về vào tối Chủ nhật, cô hiểu rằng công nghệ là một người phục vụ xuất sắc, miễn là ta đừng bao giờ để nó trở thành ông chủ của mình."
          }
        ]
      }
    ]
  },
  {
    "id": "en_b1_hallstatt_alpine",
    "lang": "en",
    "title": "Letters from an Alpine Lake in Hallstatt",
    "titleVi": "Những Lá Thư Từ Hồ Núi Hallstatt Nước Áo",
    "author": "Tele World Postcards",
    "cefr": "B1",
    "topicTag": "culture",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #93C5FD 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "heritage",
        "reading": "/ˈher.ɪ.t̬ɪdʒ/",
        "vi": "di sản"
      },
      {
        "word": "preserve",
        "reading": "/prɪˈzɜːrv/",
        "vi": "gìn giữ, bảo tồn"
      },
      {
        "word": "craftsmanship",
        "reading": "/ˈkræfts.mən.ʃɪp/",
        "vi": "tay nghề thủ công tinh xảo"
      },
      {
        "word": "harmony",
        "reading": "/ˈhɑːr.mə.ni/",
        "vi": "sự hài hòa"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Where Mountains Meet Mirror Water",
        "titleVi": "Chương 1: Nơi vách núi soi bóng mặt hồ gương",
        "paragraphs": [
          {
            "en": "Nestled between steep Alpine peaks and a glass-clear lake in Austria, the village of Hallstatt looks like an oil painting brought to life. Wooden boathouses cling gracefully to the rocky shore.",
            "vi": "Nằm nép mình giữa những đỉnh núi Alps dốc đứng và mặt hồ trong vắt như gương ở nước Áo, ngôi làng Hallstatt hiện lên như một bức tranh sơn dầu bước ra đời thực. Những nhà thuyền bằng gỗ bám duyên dáng dọc bờ đá."
          },
          {
            "en": "Long before photographers arrived, generations of villagers mined precious salt deep inside the surrounding mountains. Salt once carried such immense value across Europe that locals called it white gold.",
            "vi": "Từ rất lâu trước khi các nhiếp ảnh gia tìm tới, nhiều thế hệ dân làng đã khai thác muối quý sâu trong lòng những ngọn núi bao quanh. Muối từng mang giá trị lớn khắp châu Âu đến mức người dân bản địa gọi đó là vàng trắng."
          },
          {
            "en": "Walking along the narrow lakeside path at six in the morning, before day-trippers step off the ferry, you hear only church bells echoing across the valley and swans gliding across mist.",
            "vi": "Dạo bước dọc lối nhỏ ven hồ lúc sáu giờ sáng, trước khi khách tham quan trong ngày bước xuống phà, bạn chỉ nghe tiếng chuông nhà thờ ngân vang khắp thung lũng và tiếng thiên nga lướt nhẹ qua màn sương."
          },
          {
            "en": "What makes historic towns unforgettable is not merely pretty architecture, but the quiet respect with which residents preserve harmony between human craftsmanship and wild nature.",
            "vi": "Điều làm nên sức hút khó quên của những thị trấn cổ không chỉ nằm ở kiến trúc đẹp mắt, mà ở sự trân trọng bền bỉ của cư dân trong việc gìn giữ nét hài hòa giữa bàn tay con người và thiên nhiên hoang sơ."
          }
        ]
      }
    ]
  },
  {
    "id": "en_b1_prague_clockmaker",
    "lang": "en",
    "title": "The Apprentice Clockmaker of Old Prague",
    "titleVi": "Người Học Việc Chế Tác Đồng Hồ Ở Prague Cổ Kính",
    "author": "Tele Historical Tales",
    "cefr": "B1",
    "topicTag": "story",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #4C1D95 0%, #7C3AED 55%, #DDD6FE 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "apprentice",
        "reading": "/əˈpren.t̬ɪs/",
        "vi": "người học việc"
      },
      {
        "word": "precision",
        "reading": "/prɪˈsɪʒ.ən/",
        "vi": "độ chính xác"
      },
      {
        "word": "invisible",
        "reading": "/ɪnˈvɪz.ə.bəl/",
        "vi": "vô hình, khuất tầm mắt"
      },
      {
        "word": "integrity",
        "reading": "/ɪnˈteɡ.rə.t̬i/",
        "vi": "sự chính trực"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Polishing the Hidden Gear",
        "titleVi": "Chương 1: Đánh bóng bánh răng khuất sau mặt số",
        "paragraphs": [
          {
            "en": "In a quiet workshop near Prague's cobblestone square, seventeen-year-old Tomas spent three whole days filing and polishing a tiny brass gear no larger than a walnut.",
            "vi": "Trong một xưởng thợ yên tĩnh gần quảng trường lát đá cuội của Prague, chàng trai mười bảy tuổi Tomas dành trọn ba ngày để dũa và đánh bóng một bánh răng đồng nhỏ không quá quả óc chó."
          },
          {
            "en": "On the third afternoon, Tomas sighed and asked his elderly master, \"Sir, this gear sits deep behind the iron dial. No citizen looking up at the tower will ever see it. Why polish the back side so carefully?\"",
            "vi": "Đến chiều ngày thứ ba, Tomas thở dài hỏi người thầy già: \"Thưa thầy, bánh răng này nằm sâu phía sau mặt đồng hồ sắt. Chẳng người dân nào ngước nhìn lên tháp mà thấy nó cả. Sao ta phải đánh bóng cả mặt sau kỹ đến vậy ạ?\""
          },
          {
            "en": "Master Karel set down his spectacles and pointed toward the cathedral spires outside. \"Rough edges collect dust, Tomas. Dust creates friction, and friction steals a second every week until the whole town arrives late.\"",
            "vi": "Thầy Karel đặt kính xuống và chỉ ra những ngọn tháp nhà thờ bên ngoài. \"Cạnh nhám sẽ bám bụi, Tomas ạ. Bụi sinh ra ma sát, và ma sát đánh cắp mỗi tuần một giây cho tới khi cả thị trấn đều trễ hẹn.\""
          },
          {
            "en": "\"More importantly,\" the old craftsman added gently, \"you and I will know it is there. True mastery begins the day you care just as deeply about the invisible parts of your work.\"",
            "vi": "\"Quan trọng hơn cả,\" người thợ già hiền từ nói thêm, \"thầy và con đều biết nó ở đó. Sự tinh thông đích thực bắt đầu từ ngày con chăm chút sâu sắc cho cả những phần khuất lấp trong công việc của mình.\""
          }
        ]
      }
    ]
  },
  {
    "id": "en_b1_respectful_emails",
    "lang": "en",
    "title": "The Craft of Clear and Kind Workplace Writing",
    "titleVi": "Nghệ Thuật Viết Email Rõ Ràng Và Tử Tế Nơi Công Sở",
    "author": "Tele Global Career Lab",
    "cefr": "B1",
    "topicTag": "career",
    "genre": "Công Việc & Tư Duy",
    "coverGradient": "linear-gradient(135deg, #1E293B 0%, #0F766E 55%, #5EEAD4 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "concise",
        "reading": "/kənˈsaɪs/",
        "vi": "ngắn gọn, súc tích"
      },
      {
        "word": "ambiguous",
        "reading": "/æmˈbɪɡ.ju.əs/",
        "vi": "mơ hồ, tối nghĩa"
      },
      {
        "word": "courteous",
        "reading": "/ˈkɜːr.t̬i.əs/",
        "vi": "lịch thiệp, nhã nhặn"
      },
      {
        "word": "deadline",
        "reading": "/ˈded.laɪn/",
        "vi": "thời hạn hoàn thành"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Clarity Is a Form of Respect",
        "titleVi": "Chương 1: Sự rõ ràng chính là một cách tôn trọng",
        "paragraphs": [
          {
            "en": "In international teams working across three time zones, written messages carry far more weight than we often realize. A vague five-paragraph email at midnight can delay an entire project by twenty-four hours.",
            "vi": "Trong các nhóm quốc tế làm việc xuyên ba múi giờ, tin nhắn văn bản mang sức nặng lớn hơn ta tưởng rất nhiều. Một email dài năm đoạn mơ hồ gửi lúc nửa đêm có thể làm chậm cả dự án suốt hai mươi tư tiếng."
          },
          {
            "en": "Effective communicators follow a simple golden rule: state your main purpose in the very first sentence, separate background details into three short bullet points, and specify a clear deadline.",
            "vi": "Những người giao tiếp hiệu quả tuân theo một nguyên tắc vàng giản dị: nêu rõ mục đích chính ngay câu đầu tiên, tách thông tin bối cảnh thành ba ý gạch đầu dòng ngắn và ghi rõ thời hạn cụ thể."
          },
          {
            "en": "Being concise, however, never means sounding cold or abrupt. Replacing \"Send me the report today\" with \"Could you share the draft by 4 PM so we can review it before Friday's client call?\" gives context and warmth.",
            "vi": "Tuy nhiên, ngắn gọn không bao giờ đồng nghĩa với lạnh lùng hay cụt lủn. Thay câu \"Gửi báo cáo cho tôi hôm nay\" bằng \"Bạn có thể chia sẻ bản nháp trước 4 giờ chiều để mình kịp rà soát trước cuộc gọi khách hàng thứ Sáu không?\" vừa đủ bối cảnh vừa ấm áp."
          },
          {
            "en": "Before pressing send, read your message aloud once. When you save your reader three minutes of confusion, you build lasting trust across every border.",
            "vi": "Trước khi bấm nút gửi, hãy đọc nhẩm lại tin nhắn một lần. Khi bạn tiết kiệm cho người đọc ba phút bối rối, bạn đang xây dựng niềm tin bền vững vượt qua mọi biên giới."
          }
        ]
      }
    ]
  },
  {
    "id": "en_b2_vietnam_maritime_culinary",
    "lang": "en",
    "title": "Salt of the East Sea: Maritime Memory and Vietnamese Cuisine",
    "titleVi": "Vị Muối Biển Đông: Ký Ức Hàng Hải Và Tinh Hoa Ẩm Thực Việt",
    "author": "Southeast Asian Cultural Review",
    "cefr": "B2",
    "topicTag": "culture",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #991B1B 0%, #D97706 55%, #FDE68A 100%)",
    "estMins": 7,
    "vocabNotes": [
      {
        "word": "archipelago",
        "reading": "/ˌɑːr.kəˈpel.ə.ɡoʊ/",
        "vi": "quần đảo"
      },
      {
        "word": "sovereignty",
        "reading": "/ˈsɑːv.rən.ti/",
        "vi": "chủ quyền"
      },
      {
        "word": "fermentation",
        "reading": "/ˌfɜːr.menˈteɪ.ʃən/",
        "vi": "quá trình ủ lên men"
      },
      {
        "word": "resilient",
        "reading": "/rɪˈzɪl.jənt/",
        "vi": "kiên cường, bền bỉ"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Geography in Every Drop of Flavor",
        "titleVi": "Chương 1: Bóng dáng địa lý trong từng giọt hương vị",
        "paragraphs": [
          {
            "en": "With more than three thousand kilometers of coastline curving along the East Sea, Vietnam has been shaped for centuries by tides, monsoon winds, and seafaring communities.",
            "vi": "Với hơn ba nghìn cây số đường bờ biển uốn lượn dọc Biển Đông, Việt Nam suốt nhiều thế kỷ đã được hun đúc bởi thủy triều, gió mùa và những cộng đồng cư dân bám biển."
          },
          {
            "en": "From coastal provinces looking out toward the historic Vietnamese archipelagos of Hoang Sa and Truong Sa, resilient fishermen developed extraordinary patience, reading starlight, currents, and seasonal fish migrations.",
            "vi": "Từ những tỉnh ven biển hướng tầm mắt ra hai quần đảo lịch sử thuộc chủ quyền Việt Nam là Hoàng Sa và Trường Sa, những ngư dân kiên cường đã rèn nên lòng bền bỉ phi thường, biết đọc ánh sao, hải lưu và mùa cá di cư."
          },
          {
            "en": "That maritime heritage lives directly on every Vietnamese dining table. Traditional amber fish sauce, fermented slowly in wooden barrels with sea salt for over twelve months, balances fresh herbs, lime, and chili with remarkable subtlety.",
            "vi": "Di sản biển cả ấy hiện diện sống động ngay trên mỗi mâm cơm gia đình Việt. Nước mắm truyền thống màu hổ phách, ủ chượp chậm rãi trong thùng gỗ cùng muối biển suốt hơn mười hai tháng, cân bằng hoàn hảo với rau thơm tươi, chanh và ớt."
          },
          {
            "en": "To taste authentic regional dishes from Hai Phong to Phu Quoc is to read an unwritten history book—one celebrating endurance, maritime sovereignty, and deep gratitude toward the ocean.",
            "vi": "Thưởng thức những món ăn bản địa đích thực từ Hải Phòng tới Phú Quốc chính là đang đọc một cuốn sử không lời—cuốn sử tôn vinh sức bền bỉ, chủ quyền biển đảo và lòng biết ơn sâu sắc trước đại dương."
          }
        ]
      }
    ]
  },
  {
    "id": "en_b2_lighthouse_ledger",
    "lang": "en",
    "title": "The Lighthouse Keeper’s Midnight Ledger",
    "titleVi": "Cuốn Sổ Trực Đêm Của Người Gác Hải Đăng",
    "author": "Tele Literary Short Fiction",
    "cefr": "B2",
    "topicTag": "story",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #0F172A 0%, #1E40AF 55%, #93C5FD 100%)",
    "estMins": 7,
    "vocabNotes": [
      {
        "word": "vigilance",
        "reading": "/ˈvɪdʒ.ə.ləns/",
        "vi": "sự cảnh giác, túc trực"
      },
      {
        "word": "gale",
        "reading": "/ɡeɪl/",
        "vi": "cơn gió bão lớn"
      },
      {
        "word": "solitary",
        "reading": "/ˈsɑː.lə.ter.i/",
        "vi": "đơn độc, tĩnh lặng"
      },
      {
        "word": "gratitude",
        "reading": "/ˈɡræt̬.ə.tuːd/",
        "vi": "lòng biết ơn"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Ships That Never Knew His Name",
        "titleVi": "Chương 1: Những con tàu chưa từng biết tên ông",
        "paragraphs": [
          {
            "en": "For thirty-four winters, Arthur climbed one hundred and forty spiral stone steps every evening to inspect the revolving Fresnel lens perched above jagged granite cliffs.",
            "vi": "Suốt ba mươi tư mùa đông, chiều nào ông Arthur cũng bước lên một trăm bốn mươi bậc đá xoắn ốc để kiểm tra thấu kính Fresnel xoay tròn trên vách đá hoa cương hiểm trở."
          },
          {
            "en": "When automated satellite beacons finally arrived to replace manual keepers, a young journalist asked Arthur whether he regretted spending his youth in solitary vigilance for captains who never even knew his name.",
            "vi": "Khi các trạm đèn hiệu vệ tinh tự động cuối cùng được lắp đặt thay thế người gác thủ công, một nhà báo trẻ đã hỏi ông Arthur liệu ông có tiếc nuối khi dành cả tuổi trẻ túc trực thầm lặng vì những vị thuyền trưởng thậm chí chẳng biết tên ông."
          },
          {
            "en": "Arthur opened a weathered canvas ledger filled with dates, barometer readings, and fierce November gales. \"Count the shipwrecks recorded along this reef before 1988,\" he said quietly, \"and then count how many occurred during my watch: zero.\"",
            "vi": "Ông Arthur mở cuốn sổ bìa vải sờn cũ ghi kín ngày tháng, chỉ số khí áp và những trận bão tháng Mười Một dữ dội. \"Hãy đếm số vụ đắm tàu dọc rặng đá ngầm này trước năm 1988,\" ông điềm đạm nói, \"rồi đếm xem có bao nhiêu vụ xảy ra trong ca trực của tôi: con số không.\""
          },
          {
            "en": "\"A meaningful life is rarely measured by applause,\" Arthur concluded, closing the brass clasp. \"Sometimes your finest contribution is the disaster that never happened because your lamp stayed lit.\"",
            "vi": "\"Một cuộc đời ý nghĩa hiếm khi được đo bằng tiếng vỗ tay,\" ông Arthur kết lời khi cài chốt đồng cuốn sổ. \"Đôi khi đóng góp đẹp đẽ nhất của bạn chính là tai họa đã không bao giờ xảy ra bởi ngọn đèn bạn giữ luôn sáng.\""
          }
        ]
      }
    ]
  },
  {
    "id": "en_b2_sleep_architecture",
    "lang": "en",
    "title": "Circadian Rhythms and the Hidden Architecture of Memory",
    "titleVi": "Nhịp Sinh Học Và Kiến Trúc Ngầm Của Trí Nhớ Khi Ngủ",
    "author": "Neuroscience & Learning Digest",
    "cefr": "B2",
    "topicTag": "science",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #312E81 0%, #4338CA 55%, #A5B4FC 100%)",
    "estMins": 8,
    "vocabNotes": [
      {
        "word": "circadian",
        "reading": "/sɜːrˈkeɪ.di.ən/",
        "vi": "thuộc nhịp sinh học 24 giờ"
      },
      {
        "word": "consolidate",
        "reading": "/kənˈsɑː.lə.deɪt/",
        "vi": "củng cố, kết tinh"
      },
      {
        "word": "hippocampus",
        "reading": "/ˌhɪp.əˈkæm.pəs/",
        "vi": "hồi hải mã (vùng nhớ não bộ)"
      },
      {
        "word": "deprivation",
        "reading": "/ˌdep.rəˈveɪ.ʃən/",
        "vi": "sự thiếu hụt"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Why the Brain Studies While You Sleep",
        "titleVi": "Chương 1: Vì sao não bộ vẫn ôn bài khi bạn say giấc",
        "paragraphs": [
          {
            "en": "Many dedicated students treat sleep as an unfortunate tax on productivity, sacrificing two hours of rest before an examination to review vocabulary lists one final time.",
            "vi": "Nhiều học viên chăm chỉ coi giấc ngủ như một thứ thuế đáng tiếc đánh vào năng suất, sẵn sàng hy sinh hai tiếng nghỉ ngơi trước kỳ thi để nhẩm lại danh sách từ vựng lần cuối."
          },
          {
            "en": "Modern neuroimaging reveals precisely the opposite truth. During daytime study, new vocabulary and grammar patterns are stored temporarily inside the hippocampus, which acts like a fast but limited USB drive.",
            "vi": "Kỹ thuật chụp ảnh thần kinh hiện đại tiết lộ sự thật hoàn toàn ngược lại. Trong lúc học ban ngày, từ vựng và cấu trúc ngữ pháp mới chỉ được lưu tạm thời tại hồi hải mã—nơi hoạt động giống như chiếc USB nhanh nhưng giới hạn dung lượng."
          },
          {
            "en": "Only during deep slow-wave sleep does the brain replay those neural firing sequences at high speed, transferring fragile short-term traces into durable long-term storage across the neocortex.",
            "vi": "Chỉ trong giai đoạn ngủ sâu sóng chậm, não bộ mới phát lại các chuỗi xung thần kinh ấy ở tốc độ cao, chuyển những dấu vết ngắn hạn mong manh sang kho lưu trữ dài hạn bền vững trên vỏ não mới."
          },
          {
            "en": "Protecting seven to eight hours of consistent sleep—anchored by morning daylight and dim evening lamps—is therefore not laziness; it is the biological save button of human learning.",
            "vi": "Vì thế, bảo vệ bảy đến tám tiếng ngủ đều đặn—được neo nhịp bởi ánh nắng ban mai và ánh đèn dịu buổi tối—không hề là sự lười biếng; đó chính là nút lưu sinh học của quá trình học tập ở con người."
          }
        ]
      }
    ]
  },
  {
    "id": "en_c1_solitude_cities",
    "lang": "en",
    "title": "Creative Solitude Versus Loneliness in Hyperconnected Cities",
    "titleVi": "Sự Tĩnh Tại Sáng Tạo Và Nỗi Cô Đơn Giữa Đô Thị Siêu Kết Nối",
    "author": "Contemporary Essays C1",
    "cefr": "C1",
    "topicTag": "daily",
    "genre": "Đời Sống & Triết Lý",
    "coverGradient": "linear-gradient(135deg, #1E293B 0%, #475569 55%, #CBD5E1 100%)",
    "estMins": 8,
    "vocabNotes": [
      {
        "word": "paradox",
        "reading": "/ˈpær.ə.dɑːks/",
        "vi": "nghịch lý"
      },
      {
        "word": "solitude",
        "reading": "/ˈsɑː.lə.tuːd/",
        "vi": "sự tĩnh tại một mình tích cực"
      },
      {
        "word": "introspection",
        "reading": "/ˌɪn.trəˈspek.ʃən/",
        "vi": "sự chiêm nghiệm nội tâm"
      },
      {
        "word": "replenish",
        "reading": "/rɪˈplen.ɪʃ/",
        "vi": "bồi đắp, làm đầy lại"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Cultivating an Inner Sanctuary",
        "titleVi": "Chương 1: Nuôi dưỡng khoảng lặng nội tâm",
        "paragraphs": [
          {
            "en": "One of the defining paradoxes of twenty-first-century urban life is that individuals surrounded by millions of neighbors and instantaneous messaging feeds frequently report unprecedented emotional exhaustion.",
            "vi": "Một trong những nghịch lý điển hình của đời sống đô thị thế kỷ hai mươi mốt là việc những cá nhân được vây quanh bởi hàng triệu láng giềng cùng luồng tin nhắn tức thời lại thường xuyên cảm thấy kiệt quệ cảm xúc chưa từng có."
          },
          {
            "en": "Psychologists draw a vital distinction between loneliness and solitude. Loneliness is the painful perception of social disconnection, whereas deliberate solitude is a restorative state in which the mind converses freely with itself.",
            "vi": "Các nhà tâm lý học vạch ra ranh giới sống còn giữa nỗi cô đơn và sự tĩnh tại độc cư. Cô đơn là cảm giác đau đớn khi đứt gãy kết nối xã hội, trong khi sự độc cư chủ đích là trạng thái phục hồi nơi tâm trí tự do đối thoại với chính mình."
          },
          {
            "en": "When every spare thirty seconds in an elevator or café queue is reflexively filled with external stimulation, we inadvertently starve our capacity for deep introspection and original synthesis.",
            "vi": "Khi mỗi ba mươi giây rảnh rỗi trong thang máy hay lúc xếp hàng quán cà phê đều bị lấp đầy theo phản xạ bằng kích thích ngoại lai, ta vô tình bỏ đói năng lực chiêm nghiệm sâu và tổng hợp ý tưởng nguyên bản."
          },
          {
            "en": "Ironically, learning to inhabit quiet solitude without anxiety does not alienate us from others; rather, it replenishes the empathy and presence required for genuinely meaningful relationships.",
            "vi": "Thú vị thay, học cách an trú trong khoảng tĩnh tại một mình mà không âu lo chẳng những không tách ta khỏi tha nhân, mà trái lại còn bồi đắp lòng thấu cảm và sự hiện diện trọn vẹn cần thiết cho những mối gắn kết sâu sắc."
          }
        ]
      }
    ]
  },
  {
    "id": "en_c1_translation_diplomacy",
    "lang": "en",
    "title": "Translation as Cultural Diplomacy: Beyond Literal Equivalence",
    "titleVi": "Dịch Thuật Như Ngoại Giao Văn Hóa: Vượt Lên Sự Tương Đương Câu Chữ",
    "author": " Comparative Linguistics Quarterly",
    "cefr": "C1",
    "topicTag": "culture",
    "genre": "Văn Hóa & Ngôn Ngữ Học",
    "coverGradient": "linear-gradient(135deg, #3B0764 0%, #7E22CE 55%, #E9D5FF 100%)",
    "estMins": 9,
    "vocabNotes": [
      {
        "word": "nuance",
        "reading": "/ˈnuː.ɑːns/",
        "vi": "sắc thái tinh tế"
      },
      {
        "word": "idiomatic",
        "reading": "/ˌɪd.i.əˈmæt̬.ɪk/",
        "vi": "tự nhiên chuẩn bản xứ"
      },
      {
        "word": "worldview",
        "reading": "/ˈwɜːrld.vjuː/",
        "vi": "thế giới quan"
      },
      {
        "word": "bridge",
        "reading": "/brɪdʒ/",
        "vi": "nhịp cầu kết nối"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Carrying Resonance Across Borders",
        "titleVi": "Chương 1: Chuyên chở âm vang văn hóa qua biên giới",
        "paragraphs": [
          {
            "en": "Novices often imagine translation as a mechanical substitution of dictionary tokens from one tongue into another, as though languages were merely different codes labeling an identical inventory of concepts.",
            "vi": "Người mới học thường hình dung dịch thuật như phép thế cơ học các mục từ điển từ thứ tiếng này sang thứ tiếng khác, cứ như thể các ngôn ngữ chỉ là những bộ mã khác nhau dán nhãn lên cùng một kho khái niệm y hệt."
          },
          {
            "en": "In reality, every natural language encodes centuries of historical memory, kinship structures, and aesthetic priorities—evident in Vietnamese kinship pronouns, Japanese honorifics, or German compound philosophical nouns.",
            "vi": "Trên thực tế, mỗi ngôn ngữ tự nhiên đều mã hóa hàng thế kỷ ký ức lịch sử, cấu trúc thân tộc và ưu tiên thẩm mỹ—thể hiện rõ qua hệ đại từ xưng hô tiếng Việt, kính ngữ tiếng Nhật hay danh từ ghép triết học tiếng Đức."
          },
          {
            "en": "A master translator therefore acts as a cultural diplomat, negotiating what must be preserved in idiomatic rhythm and where subtle contextual scaffolding lets a foreign reader inhabit an unfamiliar worldview.",
            "vi": "Bởi vậy, một dịch giả bậc thầy đóng vai trò như nhà ngoại giao văn hóa, khéo léo cân đối điều gì cần giữ trong nhịp điệu bản ngữ và nơi nào cần điểm tựa ngữ cảnh tinh tế để độc giả nước ngoài bước vào thế giới quan mới lạ."
          },
          {
            "en": "To study languages deeply is thus an ethical education: it cures intellectual provincialism by revealing how richly human experience resists reduction to a single template.",
            "vi": "Học sâu các ngôn ngữ vì thế còn là một sự giáo dục nhân văn: nó chữa lành tầm nhìn cục bộ khi mở ra trước mắt ta sự phong phú của trải nghiệm nhân sinh không thể quy giản về một khuôn mẫu đơn độc."
          }
        ]
      }
    ]
  },
  {
    "id": "en_c1_first_principles",
    "lang": "en",
    "title": "First-Principles Reasoning Under High Uncertainty",
    "titleVi": "Tư Duy Từ Nguyên Lý Gốc Giữa Bối Cảnh Bất Định Cao",
    "author": "Executive Strategy & Epistemology",
    "cefr": "C1",
    "topicTag": "career",
    "genre": "Công Việc & Tư Duy",
    "coverGradient": "linear-gradient(135deg, #0F172A 0%, #0369A1 55%, #7DD3FC 100%)",
    "estMins": 9,
    "vocabNotes": [
      {
        "word": "analogy",
        "reading": "/əˈnæl.ə.dʒi/",
        "vi": "phép loại suy / bắt chước tiền lệ"
      },
      {
        "word": "premise",
        "reading": "/ˈprem.ɪs/",
        "vi": "tiền đề cốt lõi"
      },
      {
        "word": "obsolete",
        "reading": "/ˌɑːb.səˈliːt/",
        "vi": "lỗi thời"
      },
      {
        "word": "rigorous",
        "reading": "/ˈrɪɡ.ər.əs/",
        "vi": "chặt chẽ, nghiêm ngặt"
      }
    ],
    "chapters": [
      {
        "title": "Chapter 1: Deconstructing Inherited Assumptions",
        "titleVi": "Chương 1: Giải cấu trúc những giả định kế thừa",
        "paragraphs": [
          {
            "en": "During stable eras, reasoning by analogy—copying industry conventions with incremental refinements—offers an efficient heuristic for navigating routine operational decisions.",
            "vi": "Trong những giai đoạn ổn định, tư duy theo lối loại suy—sao chép thông lệ ngành kèm vài tinh chỉnh nhỏ—là phương pháp tiết kiệm công sức để xử lý các quyết định vận hành thường nhật."
          },
          {
            "en": "When technological paradigms shift abruptly, however, inherited playbooks often preserve constraints that have quietly become obsolete. Leaders who optimize outdated assumptions merely accelerate movement in the wrong direction.",
            "vi": "Thế nhưng khi mô thức công nghệ dịch chuyển đột ngột, những cẩm nang kế thừa thường giữ lại các rào cản vốn đã âm thầm lỗi thời. Người lãnh đạo tối ưu hóa những giả định cũ kỹ chỉ càng tăng tốc đi sai hướng."
          },
          {
            "en": "First-principles thinking demands decomposing a problem down to its indisputable physical, economic, or human truths, then reconstructing novel solutions from the ground up with rigorous intellectual honesty.",
            "vi": "Tư duy nguyên lý gốc đòi hỏi bóc tách vấn đề xuống tận những sự thật vật lý, kinh tế hoặc con người không thể chối cãi, rồi kiến thiết giải pháp mới từ nền móng bằng sự trung thực trí tuệ nghiêm ngặt."
          },
          {
            "en": "Paired with clear multilingual communication, this analytical discipline equips builders not merely to adapt to the future, but to architect institutions worthy of enduring trust.",
            "vi": "Khi kết hợp cùng năng lực giao tiếp đa ngữ sắc bén, kỷ luật phân tích này trang bị cho những người kiến tạo không chỉ khả năng thích ứng với tương lai, mà cả bản lĩnh xây dựng những giá trị xứng đáng với niềm tin bền lâu."
          }
        ]
      }
    ]
  },
  {
    "id": "zh_book_family_dinner_hsk1",
    "lang": "zh",
    "title": "星期天晚上的家庭晚餐",
    "titleVi": "Bữa Tối Gia Đình Ấm Áp Tối Chủ Nhật",
    "author": "Tele Hán Ngữ Nhập Môn",
    "cefr": "HSK 1",
    "topicTag": "daily",
    "genre": "Đời Sống Nhập Môn",
    "coverGradient": "linear-gradient(135deg, #B91C1C 0%, #EF4444 55%, #FECACA 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "星期天",
        "reading": "xīngqītiān",
        "vi": "Chủ nhật"
      },
      {
        "word": "准备",
        "reading": "zhǔnbèi",
        "vi": "chuẩn bị"
      },
      {
        "word": "好吃",
        "reading": "hǎochī",
        "vi": "ngon miệng"
      },
      {
        "word": "一起",
        "reading": "yīqǐ",
        "vi": "cùng nhau"
      }
    ],
    "chapters": [
      {
        "title": "第一章：妈妈做的热汤",
        "titleVi": "Chương 1: Bát canh nóng mẹ nấu",
        "paragraphs": [
          {
            "en": "今天是星期天，爸爸和妈妈今天都不去公司工作。下午五点，我们一家人在厨房里一起准备晚饭。",
            "vi": "Hôm nay là Chủ nhật, hôm nay bố và mẹ đều không tới công ty làm việc. Năm giờ chiều, cả nhà chúng tôi cùng nhau chuẩn bị bữa tối trong bếp."
          },
          {
            "en": "爸爸洗了新鲜的青菜和西红柿，妈妈做了一锅热气腾腾的鸡蛋汤。我把四个白碗和四双筷子放在桌子上。",
            "vi": "Bố rửa rau xanh tươi và cà chua, còn mẹ nấu một nồi canh trứng nóng hổi nghi ngút khói. Tôi bày bốn chiếc bát trắng và bốn đôi đũa lên bàn."
          },
          {
            "en": "弟弟刚从学校图书馆回来，他一进门就高兴地说：“真香啊！我今天学了二十个新汉字。”",
            "vi": "Em trai vừa từ thư viện trường trở về, vừa bước vào cửa em đã vui vẻ reo lên: “Thơm quá đi mất! Hôm nay em học được hai mươi chữ Hán mới đấy.”"
          },
          {
            "en": "大家坐在一起吃饭、聊天，屋子里充满了笑声。对我来说，和家人一起吃晚饭就是最幸福的时刻。",
            "vi": "Mọi người ngồi quây quần ăn cơm và trò chuyện, căn phòng ngập tràn tiếng cười. Đối với tôi, được ăn tối cùng gia đình chính là khoảnh khắc hạnh phúc nhất."
          }
        ]
      }
    ]
  },
  {
    "id": "zh_book_lantern_festival_hsk2",
    "lang": "zh",
    "title": "元宵节夜晚的花灯与汤圆",
    "titleVi": "Đèn Hoa Và Bánh Trôi Đêm Tết Nguyên Tiêu",
    "author": "Tele Văn Hóa Trung Hoa",
    "cefr": "HSK 2",
    "topicTag": "culture",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #9A3412 0%, #F97316 55%, #FED7AA 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "传统",
        "reading": "chuántǒng",
        "vi": "truyền thống"
      },
      {
        "word": "团圆",
        "reading": "tuányuán",
        "vi": "đoàn viên, sum họp"
      },
      {
        "word": "热闹",
        "reading": "rènao",
        "vi": "nhộn nhịp, náo nhiệt"
      },
      {
        "word": "祝福",
        "reading": "zhùfú",
        "vi": "lời chúc phúc"
      }
    ],
    "chapters": [
      {
        "title": "第一章：满月下的灯谜",
        "titleVi": "Chương 1: Câu đố đèn lồng dưới ánh trăng tròn",
        "paragraphs": [
          {
            "en": "农历正月十五是传统的元宵节，也是新年里的第一个满月之夜。天刚黑，公园和老街上就挂满了五颜六色的花灯。",
            "vi": "Rằm tháng Giêng âm lịch là Tết Nguyên Tiêu truyền thống, cũng là đêm trăng tròn đầu tiên của năm mới. Trời vừa sẩm tối, trong công viên và phố cổ đã treo kín những chiếc đèn hoa rực rỡ sắc màu."
          },
          {
            "en": "有的花灯像可爱的兔子，有的像金色的鲤鱼。许多灯笼下面还挂着一张小纸条，上面写着有趣的汉字灯谜。",
            "vi": "Có chiếc đèn hoa trông như chú thỏ đáng yêu, có chiếc lại giống cá chép vàng. Phía dưới nhiều chiếc đèn lồng còn treo mảnh giấy nhỏ viết những câu đố chữ Hán thú vị."
          },
          {
            "en": "我和朋友们一边散步，一边猜灯谜。猜对的时候，店主微笑着送给我们一张漂亮的书签作为礼物。",
            "vi": "Tôi cùng nhóm bạn vừa đi dạo vừa đoán câu đố đèn. Khi đoán trúng, chủ tiệm mỉm cười tặng chúng tôi một chiếc thẻ đánh dấu sách xinh xắn làm quà."
          },
          {
            "en": "回家以后，大家一起吃甜甜的黑芝麻汤圆。圆圆的汤圆代表着团圆与平安，也寄托着对新一年的美好祝福。",
            "vi": "Sau khi về nhà, mọi người cùng ăn bánh trôi nhân mè đen ngọt bùi. Những viên bánh trôi tròn trịa tượng trưng cho sự đoàn viên bình an và gửi gắm lời chúc tốt đẹp cho năm mới."
          }
        ]
      }
    ]
  },
  {
    "id": "zh_book_bamboo_painter_hsk3",
    "lang": "zh",
    "title": "画竹子的老画家：慢功夫的秘密",
    "titleVi": "Lão Họa Sĩ Vẽ Trúc: Bí Mật Của Công Phu Tích Lũy",
    "author": "Truyện Kể & Ngụ Ngôn HSK 3",
    "cefr": "HSK 3",
    "topicTag": "story",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #065F46 0%, #059669 55%, #A7F3D0 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "羡慕",
        "reading": "xiànmù",
        "vi": "ngưỡng mộ"
      },
      {
        "word": "观察",
        "reading": "guānchá",
        "vi": "quan sát"
      },
      {
        "word": "基础",
        "reading": "jīchǔ",
        "vi": "nền tảng cơ bản"
      },
      {
        "word": "胸有成竹",
        "reading": "xiōng yǒu chéng zhú",
        "vi": "đã có sẵn hình hài cây trúc trong tim (nắm chắc phần thắng)"
      }
    ],
    "chapters": [
      {
        "title": "第一章：三分钟与三十年",
        "titleVi": "Chương 1: Ba phút cầm bút và ba mươi năm rèn luyện",
        "paragraphs": [
          {
            "en": "江南有一位著名的老画家，最擅长画风中的翠竹。每次他拿起毛笔，不到三分钟就能在宣纸上画出一棵生动挺拔的竹子。",
            "vi": "Ở vùng Giang Nam có một lão họa sĩ trứ danh, giỏi nhất là vẽ trúc xanh trong gió. Mỗi lần ông cầm bút lông lên, chưa đầy ba phút đã họa xong trên giấy tuyên một khóm trúc sống động hiên ngang."
          },
          {
            "en": "一位年轻的学生非常羡慕，忍不住问道：“老师，您只用三分钟就画得这么好，能不能教我快速成功的秘诀？”",
            "vi": "Một học trò trẻ vô cùng ngưỡng mộ, không kìm được liền hỏi: “Thưa thầy, thầy chỉ mất ba phút đã vẽ đẹp đến thế, thầy có thể dạy con bí quyết thành công nhanh chóng được không ạ?”"
          },
          {
            "en": "老画家没有立刻回答，而是带他走进后院，打开了三个大木箱。箱子里整整齐齐地放着几千张画满竹叶和竹节的旧纸。",
            "vi": "Lão họa sĩ không trả lời ngay mà dẫn cậu ra sân sau, mở ba chiếc rương gỗ lớn. Bên trong rương xếp ngay ngắn hàng nghìn tờ giấy cũ vẽ kín lá trúc và đốt trúc."
          },
          {
            "en": "老画家温和地说：“为了今天的三分钟，我不管是刮风还是下雨，整整观察和练习了三十年。所谓胸有成竹，靠的正是日复一日的扎实基础。”",
            "vi": "Lão họa sĩ ôn tồn nói: “Để có ba phút hôm nay, bất kể ngày gió hay ngày mưa, thầy đã quan sát và luyện tập ròng rã ba mươi năm. Cái gọi là trong ngực có sẵn cây trúc chính là nhờ nền tảng vững chắc bồi đắp ngày qua ngày.”"
          }
        ]
      }
    ]
  },
  {
    "id": "zh_book_first_job_notes_hsk2",
    "lang": "zh",
    "title": "职场新人的小笔记本",
    "titleVi": "Cuốn Sổ Tay Nhỏ Của Người Mới Đi Làm",
    "author": "Tele Hán Ngữ Công Sở",
    "cefr": "HSK 2",
    "topicTag": "career",
    "genre": "Công Việc & Tư Duy",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 55%, #BFDBFE 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "按时",
        "reading": "ànshí",
        "vi": "đúng giờ"
      },
      {
        "word": "清楚",
        "reading": "qīngchu",
        "vi": "rõ ràng"
      },
      {
        "word": "进步",
        "reading": "jìnbù",
        "vi": "tiến bộ"
      },
      {
        "word": "放心",
        "reading": "fàngxīn",
        "vi": "yên tâm"
      }
    ],
    "chapters": [
      {
        "title": "第一章：好记性不如烂笔头",
        "titleVi": "Chương 1: Trí nhớ tốt không bằng nét mực ghi chép",
        "paragraphs": [
          {
            "en": "明兰大学毕业以后，进了一家跨国贸易公司工作。她每天早上八点半按时到办公室，先把当天要做的三件事写在笔记本上。",
            "vi": "Sau khi tốt nghiệp đại học, Minh Lan vào làm việc tại một công ty thương mại đa quốc gia. Mỗi sáng tám giờ rưỡi cô đến văn phòng đúng giờ, trước tiên ghi ba việc cần làm trong ngày vào sổ tay."
          },
          {
            "en": "开会的时候，经理讲的重点和截止时间，她都会记下来，不明白的地方就礼貌地请教前辈。",
            "vi": "Khi họp, những trọng tâm và thời hạn hoàn thành mà quản lý nêu ra cô đều ghi chép lại, chỗ nào chưa hiểu liền lễ phép xin chỉ dẫn từ tiền bối."
          },
          {
            "en": "每天下班以前，明兰会花五分钟检查今天的工作，再用红笔标出明天上午最重要的任务。",
            "vi": "Mỗi ngày trước lúc tan làm, Minh Lan đều dành năm phút rà soát lại công việc hôm nay rồi dùng bút đỏ đánh dấu nhiệm vụ quan trọng nhất của sáng hôm sau."
          },
          {
            "en": "三个月后，经理表扬她说：“把小事做得清楚可靠，别人和你合作就会特别放心。”明兰听了心里非常温暖。",
            "vi": "Ba tháng sau, quản lý khen ngợi cô: “Làm những việc nhỏ rõ ràng và đáng tin cậy thì người khác hợp tác với em sẽ vô cùng yên tâm.” Minh Lan nghe xong trong lòng thấy thật ấm áp."
          }
        ]
      }
    ]
  },
  {
    "id": "zh_book_highspeed_astronomy_hsk4",
    "lang": "zh",
    "title": "夜空中的北斗导航与日常生活",
    "titleVi": "Định Vị Vệ Tinh Trên Bầu Trời Đêm Và Đời Sống Thường Nhật",
    "author": "Khoa Học Phổ Thông HSK 4",
    "cefr": "HSK 4",
    "topicTag": "science",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #93C5FD 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "导航",
        "reading": "dǎoháng",
        "vi": "dẫn đường, định vị"
      },
      {
        "word": "精准",
        "reading": "jīngzhǔn",
        "vi": "chuẩn xác"
      },
      {
        "word": "救援",
        "reading": "jiùyuán",
        "vi": "cứu hộ"
      },
      {
        "word": "探索",
        "reading": "tànsuǒ",
        "vi": "khám phá, thám hiểm"
      }
    ],
    "chapters": [
      {
        "title": "第一章：从仰望星空到精准定位",
        "titleVi": "Chương 1: Từ ngước nhìn sao trời đến định vị chuẩn xác",
        "paragraphs": [
          {
            "en": "几千年前，远航的水手在茫茫大海上依靠观察夜晚的星辰来辨别方向，才能平安回到熟悉的港口。",
            "vi": "Hàng nghìn năm trước, những thủy thủ đi biển xa giữa đại dương mênh mông đã dựa vào việc quan sát sao trời ban đêm để phân biệt phương hướng, nhờ đó mới trở về bến cảng thân thuộc bình an."
          },
          {
            "en": "如今，运行在地球轨道上的卫星网络二十四小时不间断地发送信号，哪怕在偏远的山区或海上，也能提供厘米级的精准定位。",
            "vi": "Ngày nay, mạng lưới vệ tinh vận hành trên quỹ đạo Trái Đất phát tín hiệu liên tục hai mươi tư giờ không nghỉ, dù ở vùng núi hẻo lánh hay ngoài khơi xa cũng có thể cung cấp định vị chính xác tới từng xăng-ti-mét."
          },
          {
            "en": "这项技术不仅方便了我们平时叫车、骑行和查看公交车到站时间，还在森林防火、海洋救援和现代农业中发挥着关键作用。",
            "vi": "Công nghệ này không chỉ giúp ích cho việc gọi xe, đạp xe và xem giờ xe buýt đến trạm hằng ngày, mà còn đóng vai trò then chốt trong phòng cháy rừng, cứu hộ trên biển và nông nghiệp hiện đại."
          },
          {
            "en": "人类对星空的每一次好奇与探索，最终都化作了守护地球家园的温暖力量。",
            "vi": "Mỗi niềm hiếu kỳ và cuộc khám phá bầu trời sao của nhân loại rốt cuộc đều hóa thành nguồn sức mạnh ấm áp chở che ngôi nhà Trái Đất."
          }
        ]
      }
    ]
  },
  {
    "id": "zh_book_craft_patience_hsk5",
    "lang": "zh",
    "title": "长期主义：在喧嚣时代守住内心的节奏",
    "titleVi": "Chủ Nghĩa Dài Hạn: Giữ Nhịp Điệu Nội Tâm Giữa Thời Đại Ồn Ào",
    "author": "Tản Văn Triết Lý HSK 5–6",
    "cefr": "HSK 5–6",
    "topicTag": "career",
    "genre": "Công Việc & Tư Duy",
    "coverGradient": "linear-gradient(135deg, #1E293B 0%, #4338CA 55%, #A5B4FC 100%)",
    "estMins": 8,
    "vocabNotes": [
      {
        "word": "浮躁",
        "reading": "fúzào",
        "vi": "nóng vội, xốc nổi"
      },
      {
        "word": "沉淀",
        "reading": "chéndiàn",
        "vi": "lắng đọng, tích lũy chiều sâu"
      },
      {
        "word": "厚积薄发",
        "reading": "hòu jī bó fā",
        "vi": "tích lũy dày sâu để bứt phá vững vàng"
      },
      {
        "word": "从容",
        "reading": "cóngróng",
        "vi": "ung dung, điềm tĩnh"
      }
    ],
    "chapters": [
      {
        "title": "第一章：慢即是快的智慧",
        "titleVi": "Chương 1: Trí tuệ của sự chậm mà nhanh",
        "paragraphs": [
          {
            "en": "在信息爆炸与即时反馈无处不在的时代，人们很容易陷入“速成”的焦虑之中，总希望在短短几天内看到立竿见影的成果。",
            "vi": "Trong thời đại bùng nổ thông tin và phản hồi tức thì hiện diện khắp nơi, con người rất dễ rơi vào nỗi âu lo “cấp tốc”, luôn mong thấy kết quả tức thời chỉ trong vài ngày ngắn ngủi."
          },
          {
            "en": "然而，无论是掌握一门外语、精通一项专业技能，还是建立深厚的信任关系，本质上都遵循着复利与沉淀的自然规律。",
            "vi": "Thế nhưng, dù là làm chủ một ngoại ngữ, tinh thông một kỹ năng chuyên môn hay gây dựng mối quan hệ tin cậy bền chặt, về bản chất đều tuân theo quy luật tự nhiên của lãi kép và sự lắng đọng."
          },
          {
            "en": "真正的长期主义者并不是盲目地延长工作时间，而是懂得屏蔽无关紧要的干扰，把有限的精力持续投入到最具核心价值的行动上。",
            "vi": "Người theo đuổi chủ nghĩa dài hạn đích thực không kéo dài giờ làm việc một cách mù quáng, mà biết gạt bỏ những nhiễu loạn vụn vặt để dồn nguồn năng lượng hữu hạn vào các hành động mang giá trị cốt lõi nhất."
          },
          {
            "en": "当我们学会接纳成长的周期，不因一时的停滞而否定自己，终将在厚积薄发中迎来从容而笃定的未来。",
            "vi": "Khi ta học được cách đón nhận chu kỳ trưởng thành và không phủ nhận bản thân chỉ vì một giai đoạn chững lại tạm thời, ta ắt sẽ đón chào tương lai ung dung, vững chãi sau quá trình tích lũy sâu dày."
          }
        ]
      }
    ]
  },
  {
    "id": "ko_book_morning_bakery_topik1",
    "lang": "ko",
    "title": "동네 작은 빵집의 아침 향기",
    "titleVi": "Hương Thơm Buổi Sớm Ở Tiệm Bánh Nhỏ Khu Phố",
    "author": "Tele Hàn Ngữ Nhập Môn",
    "cefr": "TOPIK 1",
    "topicTag": "daily",
    "genre": "Đời Sống Nhập Môn",
    "coverGradient": "linear-gradient(135deg, #92400E 0%, #F59E0B 55%, #FDE68A 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "고소하다",
        "reading": "gosohada",
        "vi": "thơm bùi"
      },
      {
        "word": "따뜻하다",
        "reading": "ttatteuthada",
        "vi": "ấm áp"
      },
      {
        "word": "인사하다",
        "reading": "insahada",
        "vi": "chào hỏi"
      },
      {
        "word": "행복하다",
        "reading": "haengbokada",
        "vi": "hạnh phúc"
      }
    ],
    "chapters": [
      {
        "title": "제1장: 갓 구운 우유 식빵",
        "titleVi": "Chương 1: Bánh mì sữa vừa ra lò",
        "paragraphs": [
          {
            "en": "우리 집 앞에는 작고 예쁜 빵집이 하나 있어요. 매일 아침 일곱 시가 되면 고소한 빵 냄새가 골목 가득 퍼져요.",
            "vi": "Trước nhà tôi có một tiệm bánh nhỏ và xinh xắn. Mỗi sáng cứ đến bảy giờ là hương bánh thơm bùi lại lan tỏa khắp con ngõ."
          },
          {
            "en": "저는 학교에 가기 전에 자주 그 빵집에 들러요. 친절한 사장님은 언제나 밝은 목소리로 “어서 오세요! 오늘 날씨 참 좋지요?” 하고 인사해요.",
            "vi": "Trước khi đến trường tôi thường ghé qua tiệm bánh ấy. Bác chủ tiệm thân thiện lúc nào cũng cất giọng tươi vui chào: “Chào mừng cháu! Thời tiết hôm nay đẹp quá nhỉ?”"
          },
          {
            "en": "저는 갓 구운 따뜻한 우유 식빵과 딸기 우유를 하나 샀어요. 빵이 아주 부드럽고 맛있어서 기분이 금방 좋아졌어요.",
            "vi": "Tôi mua một ổ bánh mì sữa ấm nóng vừa ra lò và một hộp sữa dâu. Bánh vô cùng mềm và ngon khiến tâm trạng tôi vui hẳn lên ngay."
          },
          {
            "en": "교실에 도착해서 옆자리 친구와 빵을 나누어 먹었어요. 작은 나눔 덕분에 하루의 시작이 더욱 행복해졌어요.",
            "vi": "Khi tới lớp học, tôi chia bánh cùng ăn với người bạn ngồi cạnh. Nhờ sự sẻ chia nhỏ bé ấy mà khởi đầu ngày mới càng thêm hạnh phúc."
          }
        ]
      }
    ]
  },
  {
    "id": "ko_book_busan_sea_train_topik2",
    "lang": "ko",
    "title": "부산 바다를 달리는 파란 해변 열차",
    "titleVi": "Chuyến Tàu Ven Biển Màu Xanh Chạy Dọc Biển Busan",
    "author": "Tele Văn Hóa Hàn Quốc",
    "cefr": "TOPIK 2",
    "topicTag": "culture",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #0369A1 0%, #0EA5E9 55%, #BAE6FD 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "풍경",
        "reading": "punggyeong",
        "vi": "phong cảnh"
      },
      {
        "word": "파도",
        "reading": "pado",
        "vi": "sóng biển"
      },
      {
        "word": "추억",
        "reading": "chueok",
        "vi": "kỷ niệm"
      },
      {
        "word": "여유롭다",
        "reading": "yeoyuropda",
        "vi": "thong thả, thư thái"
      }
    ],
    "chapters": [
      {
        "title": "제1장: 창밖으로 펼쳐진 푸른 수평선",
        "titleVi": "Chương 1: Đường chân trời xanh biếc trải dài ngoài khung cửa",
        "paragraphs": [
          {
            "en": "여름 방학에 저는 친구들과 함께 기차를 타고 항구 도시 부산으로 여행을 갔어요.",
            "vi": "Kỳ nghỉ hè vừa qua, tôi cùng những người bạn đi tàu tới thành phố cảng Busan du lịch."
          },
          {
            "en": "해운대 근처에서 바다 바로 옆을 천천히 달리는 파란색 해변 열차에 탔어요. 모든 좌석이 바다를 향해 있어서 창밖 풍경이 한눈에 보였어요.",
            "vi": "Ở gần bãi biển Haeundae, chúng tôi lên chuyến tàu ven biển màu xanh chạy chầm chậm ngay sát mép biển. Tất cả ghế ngồi đều hướng ra biển nên khung cảnh bên ngoài thu trọn vào tầm mắt."
          },
          {
            "en": "햇빛을 받아 반짝이는 하얀 파도와 갈매기들을 보면서 우리는 사진을 많이 찍고 좋아하는 음악도 들었어요.",
            "vi": "Vừa ngắm những con sóng trắng lấp lánh dưới nắng và đàn hải âu, chúng tôi vừa chụp thật nhiều ảnh và nghe những bản nhạc yêu thích."
          },
          {
            "en": "저녁에는 바닷가 시장에서 따뜻한 어묵 국물을 마시며 여유로운 시간을 보냈어요. 부산의 푸른 바다는 오래도록 잊지 못할 소중한 추억이 되었어요.",
            "vi": "Buổi tối, chúng tôi thưởng thức nước súp chả cá nóng hổi ở khu chợ ven biển và tận hưởng khoảng thời gian thư thái. Biển xanh Busan đã trở thành kỷ niệm quý giá khó quên suốt thời gian dài."
          }
        ]
      }
    ]
  },
  {
    "id": "ko_book_good_brothers_rice_topik2",
    "lang": "ko",
    "title": "달밤에 볏단을 나른 의좋은 형제",
    "titleVi": "Hai Anh Em Thuận Hòa Gánh Lúa Đêm Trăng",
    "author": "Truyện Dân Gian Hàn Quốc",
    "cefr": "TOPIK 2",
    "topicTag": "story",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #78350F 0%, #D97706 55%, #FDE68A 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "추수",
        "reading": "chusu",
        "vi": "vụ thu hoạch lúa"
      },
      {
        "word": "걱정하다",
        "reading": "geokjeonghada",
        "vi": "lo lắng, quan tâm"
      },
      {
        "word": "몰래",
        "reading": "mollae",
        "vi": "âm thầm, lặng lẽ"
      },
      {
        "word": "마주치다",
        "reading": "majuchida",
        "vi": "bắt gặp nhau"
      }
    ],
    "chapters": [
      {
        "title": "제1장: 줄어들지 않는 볏단",
        "titleVi": "Chương 1: Đống lúa không hề vơi đi",
        "paragraphs": [
          {
            "en": "옛날 어느 조용한 시골 마을에 서로를 무척 아끼는 형과 동생이 나란히 농사를 지으며 살고 있었어요.",
            "vi": "Ngày xưa tại một ngôi làng quê yên bình, có hai anh em vô cùng thương yêu nhau cùng sống và cày cấy sát cạnh nhau."
          },
          {
            "en": "가을 추수가 끝난 밤, 형은 식구가 많은 동생네를 걱정하며 자기 마당의 볏단을 몰래 동생네 창고에 옮겨 놓았어요.",
            "vi": "Đêm sau vụ gặt mùa thu, người anh lo cho gia đình em đông miệng ăn nên âm thầm gánh những bó lúa ở sân nhà mình sang xếp vào kho nhà em."
          },
          {
            "en": "같은 날 밤늦게 동생도 새로 결혼한 형을 생각하며 자기 볏단을 형네 마당으로 조용히 옮겨 두었어요. 아침에 일어나 보니 두 집의 볏단 수가 어제와 똑같았어요!",
            "vi": "Cũng đêm muộn hôm ấy, người em nghĩ thương anh mới lập gia đình nên lặng lẽ gánh lúa của mình sang sân nhà anh. Sáng thức dậy, số bó lúa của cả hai nhà vẫn y nguyên như hôm qua!"
          },
          {
            "en": "사흘째 되는 달 밝은 밤, 등에 볏단을 진 형과 동생은 마을 길 한가운데서 딱 마주쳤어요. 두 사람은 서로를 꼭 안으며 환하게 웃었답니다.",
            "vi": "Đến đêm trăng sáng ngày thứ ba, hai anh em lưng vác bó lúa bất ngờ chạm mặt nhau ngay giữa đường làng. Hai người ôm chặt lấy nhau và bật cười rạng rỡ."
          }
        ]
      }
    ]
  },
  {
    "id": "ko_book_morning_note_habit_topik3",
    "lang": "ko",
    "title": "하루 십 분, 손글씨 일기가 바꾸는 생각의 깊이",
    "titleVi": "Mười Phút Viết Nhật Ký Tay Mỗi Ngày Thay Đổi Chiều Sâu Tư Duy",
    "author": "Tele Kỹ Năng & Tư Duy TOPIK 3",
    "cefr": "TOPIK 3",
    "topicTag": "career",
    "genre": "Công Việc & Tư Duy",
    "coverGradient": "linear-gradient(135deg, #312E81 0%, #4F46E5 55%, #C7D2FE 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "정리하다",
        "reading": "jeongnihada",
        "vi": "sắp xếp, hệ thống hóa"
      },
      {
        "word": "우선순위",
        "reading": "useonsunwi",
        "vi": "thứ tự ưu tiên"
      },
      {
        "word": "성찰",
        "reading": "seongchal",
        "vi": "sự nhìn lại, tự chiêm nghiệm"
      },
      {
        "word": "꾸준히",
        "reading": "kkujunhi",
        "vi": "đều đặn, kiên trì"
      }
    ],
    "chapters": [
      {
        "title": "제1장: 복잡한 마음을 맑게 비우는 기록",
        "titleVi": "Chương 1: Trang viết thanh lọc tâm trí bộn bề",
        "paragraphs": [
          {
            "en": "업무와 공부가 한꺼번에 몰려올 때 머릿속으로만 걱정하면 해야 할 일들이 실제보다 훨씬 더 크고 막막하게 느껴집니다.",
            "vi": "Khi công việc và học tập dồn dập kéo tới cùng lúc, nếu chỉ lo lắng trong đầu thì những việc cần làm sẽ có cảm giác khổng lồ và mịt mờ hơn thực tế rất nhiều."
          },
          {
            "en": "이럴 때 노트 한 페이지를 펼쳐 오늘 가장 중요한 일 세 가지를 손으로 천천히 적어 보면 마음의 속도가 차분하게 정돈됩니다.",
            "vi": "Những lúc như vậy, mở một trang sổ ra và thong thả viết tay ba việc quan trọng nhất trong ngày sẽ giúp nhịp độ tâm trí được sắp xếp điềm tĩnh lại."
          },
          {
            "en": "저녁에는 그날 배운 외국어 표현 두세 문장으로 짧은 하루 일기를 써 보세요. 내 감정과 연결된 문장은 단어장만 외울 때보다 기억에 훨씬 오래 남습니다.",
            "vi": "Buổi tối, hãy thử viết vài dòng nhật ký ngắn bằng hai ba cấu trúc ngoại ngữ vừa học trong ngày. Những câu văn gắn liền với cảm xúc cá nhân sẽ lưu lại trong trí nhớ lâu hơn hẳn so với việc chỉ học vẹt sổ từ."
          },
          {
            "en": "하루 십 분의 꾸준한 기록은 어제의 실수를 내일의 지혜로 바꾸어 주는 가장 든든한 나침반입니다.",
            "vi": "Mười phút ghi chép đều đặn mỗi ngày chính là chiếc la bàn vững chãi nhất biến sai sót hôm qua thành trí tuệ của ngày mai."
          }
        ]
      }
    ]
  },
  {
    "id": "ko_book_urban_forest_science_topik4",
    "lang": "ko",
    "title": "도시의 온도를 낮추는 작은 숲의 과학",
    "titleVi": "Khoa Học Về Những Khu Rừng Nhỏ Hạ Nhiệt Đô Thị",
    "author": "Khoa Học & Môi Trường TOPIK 4",
    "cefr": "TOPIK 4",
    "topicTag": "science",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #065F46 0%, #10B981 55%, #A7F3D0 100%)",
    "estMins": 7,
    "vocabNotes": [
      {
        "word": "열섬 현상",
        "reading": "yeolseom hyeonsang",
        "vi": "hiệu ứng đảo nhiệt đô thị"
      },
      {
        "word": "흡수하다",
        "reading": "heupsuhada",
        "vi": "hấp thụ"
      },
      {
        "word": "생태계",
        "reading": "saengtaegye",
        "vi": "hệ sinh thái"
      },
      {
        "word": "회복력",
        "reading": "hoebongnyeok",
        "vi": "khả năng phục hồi"
      }
    ],
    "chapters": [
      {
        "title": "제1장: 아스팔트 사이로 불어오는 바람길",
        "titleVi": "Chương 1: Hành lang gió mát thổi giữa những con đường nhựa",
        "paragraphs": [
          {
            "en": "여름철 고층 빌딩과 아스팔트 도로로 둘러싸인 대도시는 주변 외곽 지역보다 기온이 수 도 이상 높아지는 열섬 현상을 겪곤 합니다.",
            "vi": "Vào mùa hè, các đại đô thị bị bao quanh bởi cao ốc và đường nhựa thường trải qua hiệu ứng đảo nhiệt khiến nhiệt độ cao hơn vùng ngoại ô lân cận tới vài độ."
          },
          {
            "en": "환경 과학자들의 측정에 따르면 도심 곳곳에 조성된 작은 숲과 수변 공원은 수분이 증발할 때 주변 열을 흡수하여 체감 온도를 최대 사 도까지 낮추어 줍니다.",
            "vi": "Theo đo đạc của các nhà khoa học môi trường, những khu rừng nhỏ và công viên ven sông giữa lòng phố thị hấp thụ nhiệt xung quanh khi hơi nước bốc hơi, giúp giảm nhiệt độ cảm nhận tới bốn độ."
          },
          {
            "en": "또한 다양한 수종의 나무들은 미세먼지를 걸러 내고 새와 곤충이 머무는 건강한 도시 생태계를 복원하는 데 핵심적인 역할을 담당합니다.",
            "vi": "Bên cạnh đó, các tầng cây đa dạng còn lọc bụi mịn và đóng vai trò hạt nhân trong việc khôi phục hệ sinh thái đô thị lành mạnh cho chim chóc cùng côn trùng trú ngụ."
          },
          {
            "en": "회색 건물 사이에 초록빛 숨통을 틔우는 일은 미래 세대의 삶의 질과 심리적 회복력을 지키는 가장 지혜로운 투자입니다.",
            "vi": "Mở ra những khoảng thở xanh mát giữa rừng bê tông xám chính là khoản đầu tư khôn ngoan nhất bảo vệ chất lượng sống và sức phục hồi tinh thần cho thế hệ tương lai."
          }
        ]
      }
    ]
  },
  {
    "id": "ko_book_art_of_listening_topik5",
    "lang": "ko",
    "title": "경청의 미학: 말하기보다 먼저 마음을 여는 기술",
    "titleVi": "Mỹ Học Của Sự Lắng Nghe: Nghệ Thuật Mở Lòng Trước Khi Lên Tiếng",
    "author": "Nhân Văn & Giao Tiếp TOPIK 5–6",
    "cefr": "TOPIK 5–6",
    "topicTag": "daily",
    "genre": "Đời Sống & Nhân Văn",
    "coverGradient": "linear-gradient(135deg, #1E293B 0%, #475569 55%, #CBD5E1 100%)",
    "estMins": 8,
    "vocabNotes": [
      {
        "word": "경청",
        "reading": "gyeongcheong",
        "vi": "sự lắng nghe chăm chú, thấu cảm"
      },
      {
        "word": "선입견",
        "reading": "seonipgyeon",
        "vi": "định kiến sẵn có"
      },
      {
        "word": "공감",
        "reading": "gonggam",
        "vi": "sự đồng cảm"
      },
      {
        "word": "신뢰",
        "reading": "silloe",
        "vi": "sự tin cậy"
      }
    ],
    "chapters": [
      {
        "title": "제1장: 침묵 속에 담긴 존중",
        "titleVi": "Chương 1: Sự tôn trọng hàm chứa trong khoảng lặng",
        "paragraphs": [
          {
            "en": "많은 사람이 유창한 화술을 소통의 핵심으로 여기지만, 실제로 깊은 신뢰를 형성하는 대화의 출발점은 언제나 진심 어린 경청에 있다.",
            "vi": "Nhiều người coi tài ăn nói lưu loát là cốt lõi của giao tiếp, nhưng trên thực tế điểm khởi đầu của mọi cuộc trò chuyện gây dựng niềm tin sâu sắc luôn nằm ở sự lắng nghe chân thành."
          },
          {
            "en": "상대방의 말이 끝나기도 전에 반박할 논리를 준비하거나 섣부른 조언을 건네는 태도는 대화의 문을 조용히 닫아 버리게 만든다.",
            "vi": "Thái độ chuẩn bị sẵn lý lẽ phản bác hoặc vội vàng đưa lời khuyên khi đối phương còn chưa dứt lời sẽ âm thầm khép chặt cánh cửa đối thoại."
          },
          {
            "en": "선입견을 잠시 내려놓고 상대의 표정과 말의 행간에 담긴 감정까지 온전히 헤아릴 때, 비로소 표면적인 의견 차이를 넘어서는 진정한 공감이 이루어진다.",
            "vi": "Chỉ khi tạm đặt định kiến sang một bên để thấu cảm trọn vẹn nét mặt cùng cảm xúc ẩn giữa những dòng lời nói của người đối diện, sự đồng cảm đích thực vượt qua bất đồng bề mặt mới hình thành."
          },
          {
            "en": "외국어를 배운다는 것 역시 타인의 세계를 겸허히 경청하는 법을 익히는 성숙한 인격 수양의 과정이라 할 수 있다.",
            "vi": "Học một ngoại ngữ suy cho cùng cũng chính là quá trình tu dưỡng nhân cách trưởng thành—học cách khiêm nhường lắng nghe thế giới của người khác."
          }
        ]
      }
    ]
  },
  {
    "id": "de_book_first_cafe_order_a1",
    "lang": "de",
    "title": "Im gemütlichen Café am Marktplatz",
    "titleVi": "Trong Quán Cà Phê Ấm Cúng Ở Quảng Trường Chợ",
    "author": "Tele Deutsch A1 Starter",
    "cefr": "A1",
    "topicTag": "daily",
    "genre": "Đời Sống Nhập Môn",
    "coverGradient": "linear-gradient(135deg, #92400E 0%, #D97706 55%, #FDE68A 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "gemütlich",
        "reading": "/ɡəˈmyːtlɪç/",
        "vi": "ấm cúng, dễ chịu"
      },
      {
        "word": "bestellen",
        "reading": "/bəˈʃtɛlən/",
        "vi": "gọi món, đặt hàng"
      },
      {
        "word": "der Apfelkuchen",
        "reading": "/ˈapfəlˌkuːxn̩/",
        "vi": "bánh táo nướng"
      },
      {
        "word": "zusammen",
        "reading": "/tsuˈzamən/",
        "vi": "cùng nhau"
      }
    ],
    "chapters": [
      {
        "title": "Kapitel 1: Ein Stück Apfelkuchen am Nachmittag",
        "titleVi": "Chương 1: Miếng bánh táo buổi chiều",
        "paragraphs": [
          {
            "en": "Es ist Samstag um fünfzehn Uhr und die Sonne scheint warm auf den alten Marktplatz. Mai trifft ihre Freundin Clara vor einem kleinen, gemütlichen Café.",
            "vi": "Hôm nay là thứ Bảy lúc mười lăm giờ và nắng chiếu ấm áp xuống quảng trường chợ cổ. Mai gặp cô bạn Clara trước một quán cà phê nhỏ ấm cúng."
          },
          {
            "en": "Sie setzen sich an einen runden Holztisch am Fenster. Auf dem Tisch steht eine kleine Vase mit gelben Blumen.",
            "vi": "Hai người ngồi vào chiếc bàn gỗ tròn cạnh cửa sổ. Trên bàn có đặt một lọ hoa nhỏ cắm những bông hoa vàng."
          },
          {
            "en": "Der Kellner kommt mit einem Lächeln. „Guten Tag! Was möchten Sie bestellen?“, fragt er höflich. Mai sagt auf Deutsch: „Ich nehme bitte einen Milchkaffee und ein Stück warmen Apfelkuchen.“",
            "vi": "Anh phục vụ mỉm cười bước tới. “Xin chào! Hai bạn muốn gọi món gì ạ?” anh lịch sự hỏi. Mai nói bằng tiếng Đức: “Cho mình một cà phê sữa và một miếng bánh táo ấm nhé.”"
          },
          {
            "en": "Der Kuchen schmeckt wunderbar nach Zimt und frischen Äpfeln. Mai freut sich sehr, weil ihr erstes Gespräch im Café ganz natürlich geklappt hat.",
            "vi": "Miếng bánh dậy hương quế và táo tươi ngon tuyệt vời. Mai vui lắm vì cuộc trò chuyện đầu tiên ở quán cà phê của cô đã diễn ra hoàn toàn tự nhiên."
          }
        ]
      }
    ]
  },
  {
    "id": "de_book_office_punctuality_a1",
    "lang": "de",
    "title": "Mein Arbeitsplatz und ein klarer Tagesplan",
    "titleVi": "Góc Làm Việc Của Tôi Và Kế Hoạch Ngày Rõ Ràng",
    "author": "Tele Deutsch Beruf A1",
    "cefr": "A1",
    "topicTag": "career",
    "genre": "Công Việc & Tư Duy",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 55%, #BFDBFE 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "pünktlich",
        "reading": "/ˈpʏŋktlɪç/",
        "vi": "đúng giờ"
      },
      {
        "word": "die Aufgabe",
        "reading": "/ˈaʊ̯fˌɡaːbə/",
        "vi": "nhiệm vụ, đầu việc"
      },
      {
        "word": "freundlich",
        "reading": "/ˈfʁɔʏ̯ntlɪç/",
        "vi": "thân thiện"
      },
      {
        "word": "die Pause",
        "reading": "/ˈpaʊ̯zə/",
        "vi": "giờ nghỉ giải lao"
      }
    ],
    "chapters": [
      {
        "title": "Kapitel 1: Ordnung macht den Tag leicht",
        "titleVi": "Chương 1: Sự ngăn nắp giúp ngày làm việc nhẹ nhàng",
        "paragraphs": [
          {
            "en": "Nam arbeitet als Praktikant in einem modernen Büro in München. Jeden Morgen kommt er pünktlich um acht Uhr dreißig an.",
            "vi": "Nam làm thực tập sinh tại một văn phòng hiện đại ở München. Mỗi buổi sáng cậu đều đến đúng giờ lúc tám giờ ba mươi phút."
          },
          {
            "en": "Zuerst öffnet er sein Notizbuch und schreibt drei wichtige Aufgaben für den Tag auf. Sein Kollege Herr Weber hilft ihm immer freundlich bei neuen deutschen Wörtern.",
            "vi": "Trước tiên cậu mở sổ tay và ghi ra ba nhiệm vụ quan trọng trong ngày. Đồng nghiệp của cậu là anh Weber luôn thân thiện giúp đỡ cậu với những từ tiếng Đức mới."
          },
          {
            "en": "Um zwölf Uhr machen alle Kollegen zusammen eine ruhige Mittagspause in der Küche. Sie essen warme Suppe, trinken Tee und sprechen über ihre Hobbys.",
            "vi": "Đúng mười hai giờ, tất cả đồng nghiệp cùng nhau nghỉ trưa yên tĩnh trong khu bếp. Họ ăn súp nóng, uống trà và trò chuyện về sở thích của mình."
          },
          {
            "en": "Am Abend ist Nams Schreibtisch wieder sauber und ordentlich. Mit einem klaren Plan fühlt sich jeder Arbeitstag ruhig und erfolgreich an.",
            "vi": "Đến chiều tối, bàn làm việc của Nam lại sạch sẽ và gọn gàng. Nhờ có kế hoạch rõ ràng, mỗi ngày đi làm đều mang lại cảm giác bình tâm và hiệu quả."
          }
        ]
      }
    ]
  },
  {
    "id": "de_book_star_money_fable_a2",
    "lang": "de",
    "title": "Die Sterntaler — Das Mädchen mit dem warmen Herzen",
    "titleVi": "Những Đồng Tiền Sao — Cô Bé Có Trái Tim Nhân Hậu",
    "author": "Brüder Grimm (A2 Edition)",
    "cefr": "A2",
    "topicTag": "story",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #312E81 0%, #6366F1 55%, #E0E7FF 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "schenken",
        "reading": "/ˈʃɛŋkn̩/",
        "vi": "tặng, trao tặng"
      },
      {
        "word": "frieren",
        "reading": "/ˈfʁiːʁən/",
        "vi": "lạnh cóng"
      },
      {
        "word": "der Stern",
        "reading": "/ʃtɛʁn/",
        "vi": "ngôi sao"
      },
      {
        "word": "das Mitgefühl",
        "reading": "/ˈmɪtɡəˌfyːl/",
        "vi": "lòng trắc ẩn"
      }
    ],
    "chapters": [
      {
        "title": "Kapitel 1: Licht im dunklen Winterwald",
        "titleVi": "Chương 1: Ánh sáng giữa rừng đông tối",
        "paragraphs": [
          {
            "en": "Es war einmal ein kleines Mädchen, das hatte nur noch ein Stück Brot in der Tasche und einen warmen Wollmantel am Leib. Trotzdem ging es mutig und freundlich hinaus in die Welt.",
            "vi": "Ngày xưa có một cô bé chỉ còn vỏn vẹn một mẩu bánh mì trong túi và chiếc áo khoác len ấm trên người. Dù vậy, cô bé vẫn dũng cảm và hiền hậu bước ra thế giới."
          },
          {
            "en": "Unterwegs traf das Mädchen einen hungrigen alten Mann. Ohne zu zögern schenkte es ihm sein ganzes Stück Brot und wünschte ihm alles Gute.",
            "vi": "Trên đường đi, cô bé gặp một cụ già đang đói bụng. Không chút do dự, cô tặng cụ cả mẩu bánh mì của mình và chúc cụ mọi điều bình an."
          },
          {
            "en": "Ein Stück weiter am Waldrand saß ein kleines Kind und fror im kalten Abendwind. Da gab das Mädchen ihm auch seine warme Mütze und seinen Mantel.",
            "vi": "Đi thêm một đoạn tới bìa rừng, có một em nhỏ đang ngồi co ro trong gió chiều lạnh buốt. Thế là cô bé cởi luôn chiếc mũ ấm cùng áo khoác của mình trao cho em."
          },
          {
            "en": "Als die Nacht ganz dunkel wurde, fielen plötzlich helle Sterne vom Himmel und verwandelten sich in glänzende Taler. Das alte Märchen erinnert uns daran, dass echtes Mitgefühl die dunkelste Nacht hell macht.",
            "vi": "Khi màn đêm buông xuống tối mịt, bỗng nhiên những vì sao sáng từ bầu trời rơi xuống hóa thành những đồng tiền lấp lánh. Câu chuyện cổ tích xưa nhắc chúng ta rằng lòng trắc ẩn chân thành luôn thắp sáng cả đêm tối nhất."
          }
        ]
      }
    ]
  },
  {
    "id": "de_book_library_culture_a2",
    "lang": "de",
    "title": "Öffentliche Bibliotheken: Wohnzimmer einer ganzen Stadt",
    "titleVi": "Thư Viện Công Cộng Ở Đức: Phòng Khách Chung Của Cả Thành Phố",
    "author": "Tele Kultur & Alltag A2",
    "cefr": "A2",
    "topicTag": "culture",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #0F766E 0%, #14B8A6 55%, #99F6E4 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "kostenlos",
        "reading": "/ˈkɔstn̩loːs/",
        "vi": "miễn phí"
      },
      {
        "word": "ausleihen",
        "reading": "/ˈaʊ̯sˌlaɪ̯ən/",
        "vi": "mượn (sách, đồ)"
      },
      {
        "word": "die Atmosphäre",
        "reading": "/atmoˈsfɛːʁə/",
        "vi": "bầu không khí"
      },
      {
        "word": "begegnen",
        "reading": "/bəˈɡeːɡnən/",
        "vi": "gặp gỡ"
      }
    ],
    "chapters": [
      {
        "title": "Kapitel 1: Mehr als nur stille Bücherregale",
        "titleVi": "Chương 1: Hơn cả những kệ sách tĩnh lặng",
        "paragraphs": [
          {
            "en": "Wer neu in eine deutsche Stadt zieht, entdeckt schnell einen besonderen Ort im Zentrum: die Stadtbibliothek. Mit einem günstigen Ausweis darf jeder Bürger tausende Bücher, Hörbücher und Zeitschriften ausleihen.",
            "vi": "Ai mới chuyển tới một thành phố ở Đức cũng sớm khám phá ra một nơi đặc biệt ngay trung tâm: thư viện thành phố. Chỉ với tấm thẻ chi phí rất nhỏ, mọi người dân đều được mượn hàng nghìn cuốn sách, sách nói và tạp chí."
          },
          {
            "en": "Moderne Bibliotheken in Städten wie Stuttgart oder Hamburg sind heute offene Treffpunkte für alle Generationen. Neben hellen Lesesälen gibt es Musikräume mit Klavieren und gemütliche Leseecken für Kinder.",
            "vi": "Các thư viện hiện đại tại những thành phố như Stuttgart hay Hamburg ngày nay là điểm hẹn mở cho mọi thế hệ. Bên cạnh phòng đọc ngập nắng còn có phòng âm nhạc đặt đàn dương cầm và góc đọc sách ấm áp cho trẻ nhỏ."
          },
          {
            "en": "Viele internationale Studierende besuchen dort einmal pro Woche kostenlose Sprachcafés, um bei einer Tasse Tee entspannt Deutsch mit Einheimischen zu üben.",
            "vi": "Nhiều sinh viên quốc tế ghé tới các buổi cà phê ngôn ngữ miễn phí mỗi tuần một lần tại đây để vừa nhâm nhi tách trà vừa thoải mái luyện tiếng Đức cùng người bản xứ."
          },
          {
            "en": "Ein Ort, an dem niemand etwas kaufen muss und Bildung für alle offensteht, macht eine Stadt erst wirklich lebenswert.",
            "vi": "Một không gian nơi không ai bị buộc phải mua sắm và tri thức rộng mở với tất cả mọi người chính là điều làm nên một thành phố thực sự đáng sống."
          }
        ]
      }
    ]
  },
  {
    "id": "de_book_bionics_nature_b1",
    "lang": "de",
    "title": "Bionik: Was Ingenieure vom Lotusblatt lernen",
    "titleVi": "Sinh Học Mô Phỏng: Điều Các Kỹ Sư Học Từ Chiếc Lá Sen",
    "author": "Wissenschaft Verständlich B1",
    "cefr": "B1",
    "topicTag": "science",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #065F46 0%, #10B981 55%, #A7F3D0 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "das Vorbild",
        "reading": "/ˈfoːɐ̯ˌbɪlt/",
        "vi": "hình mẫu"
      },
      {
        "word": "die Oberfläche",
        "reading": "/ˈoːbɐˌflɛçə/",
        "vi": "bề mặt"
      },
      {
        "word": "abperlen",
        "reading": "/ˈapˌpɛʁlən/",
        "vi": "lăn tròn trôi đi như hạt ngọc"
      },
      {
        "word": "nachhaltig",
        "reading": "/ˈnaːxˌhaltɪç/",
        "vi": "bền vững"
      }
    ],
    "chapters": [
      {
        "title": "Kapitel 1: Millionen Jahre Forschung in der Natur",
        "titleVi": "Chương 1: Hàng triệu năm nghiên cứu của thiên nhiên",
        "paragraphs": [
          {
            "en": "Obwohl die Lotospflanze oft in schlammigen Teichen wächst, bleiben ihre grünen Blätter nach jedem Regenschauer makellos sauber. Lange Zeit rätselten Forscher über dieses Geheimnis.",
            "vi": "Mặc dù cây sen thường mọc trong đầm bùn, những tán lá xanh của nó vẫn sạch tinh tươm sau mỗi cơn mưa rào. Suốt thời gian dài, các nhà nghiên cứu từng trăn trở trước bí mật này."
          },
          {
            "en": "Unter dem Elektronenmikroskop entdeckte der deutsche Botaniker Wilhelm Barthlott winzige Wachskristalle auf der Blattoberfläche. Wassertropfen finden dort keinen Halt, perlen sofort ab und nehmen jedes Staubkorn mit.",
            "vi": "Dưới kính hiển vi điện tử, nhà thực vật học người Đức Wilhelm Barthlott đã phát hiện những tinh thể sáp siêu nhỏ trên bề mặt lá. Giọt nước không tìm được điểm bám liền lăn tròn trôi đi ngay và cuốn sạch mọi hạt bụi."
          },
          {
            "en": "Nach diesem natürlichen Vorbild entwickelten Ingenieure schmutzabweisende Fassadenfarben und Beschichtungen für Solarmodule, die viel weniger Wasser und Reinigungsmittel benötigen.",
            "vi": "Dựa trên hình mẫu tự nhiên ấy, các kỹ sư đã phát triển sơn mặt tiền chống bám bẩn và lớp phủ tấm pin mặt trời giúp tiết kiệm đáng kể nước cùng hóa chất tẩy rửa."
          },
          {
            "en": "Die Bionik zeigt eindrucksvoll, dass die klügsten technischen Innovationen oft dort entstehen, wo Wissenschaftler der Natur aufmerksam zuhören.",
            "vi": "Ngành sinh học mô phỏng cho thấy đầy thuyết phục rằng những sáng tạo kỹ thuật thông minh nhất thường ra đời ở nơi các nhà khoa học biết chăm chú lắng nghe thiên nhiên."
          }
        ]
      }
    ]
  },
  {
    "id": "de_book_abendbrot_ritual_b2",
    "lang": "de",
    "title": "Feierabend und die leise Kunst der Entschleunigung",
    "titleVi": "Feierabend Và Nghệ Thuật Sống Chậm Lại Sau Giờ Tan Ca",
    "author": "Gesellschaft & Kultur B2",
    "cefr": "B2",
    "topicTag": "daily",
    "genre": "Đời Sống & Văn Hóa",
    "coverGradient": "linear-gradient(135deg, #1E293B 0%, #0F766E 55%, #5EEAD4 100%)",
    "estMins": 7,
    "vocabNotes": [
      {
        "word": "der Feierabend",
        "reading": "/ˈfaɪ̯ɐˌʔaːbn̩t/",
        "vi": "khoảng thời gian thư giãn sau giờ làm"
      },
      {
        "word": "die Entschleunigung",
        "reading": "/ɛntˈʃlɔʏ̯nɪɡʊŋ/",
        "vi": "sự giảm tốc, sống chậm lại"
      },
      {
        "word": "abschalten",
        "reading": "/ˈapˌʃaltn̩/",
        "vi": "tắt máy / thư giãn đầu óc"
      },
      {
        "word": "das Gleichgewicht",
        "reading": "/ˈɡlaɪ̯çɡəˌvɪçt/",
        "vi": "sự cân bằng"
      }
    ],
    "chapters": [
      {
        "title": "Kapitel 1: Eine bewusste Grenze zwischen Beruf und Privatleben",
        "titleVi": "Chương 1: Ranh giới có ý thức giữa công việc và đời tư",
        "paragraphs": [
          {
            "en": "Kaum ein deutsches Wort beschreibt gesunde Arbeitskultur so treffend wie der Begriff „Feierabend“. Er bezeichnet nicht bloß die Uhrzeit, zu der man das Büro verlässt, sondern einen geschützten Raum der Erholung.",
            "vi": "Hiếm có từ tiếng Đức nào khắc họa văn hóa làm việc lành mạnh xác đáng như khái niệm “Feierabend”. Từ này không chỉ gọi tên thời điểm rời văn phòng, mà còn chỉ một không gian nghỉ ngơi được trân trọng bảo vệ."
          },
          {
            "en": "Während konzentriertes und verlässliches Arbeiten tagsüber hoch geschätzt wird, gilt es in vielen Teams als Zeichen guter Organisation, abends dienstliche E-Mails bewusst ruhen zu lassen.",
            "vi": "Trong khi sự làm việc tập trung và đáng tin cậy ban ngày được đánh giá rất cao, tại nhiều tập thể, việc chủ động gác lại email công việc vào buổi tối được xem là biểu hiện của kỹ năng tổ chức tốt."
          },
          {
            "en": "Ob bei einem gemeinsamen Abendbrot mit Vollkornbrot und Kräutertee, einer Radtour am Flussufer oder im Sportverein: Erst wer geistig wirklich abschaltet, schöpft frische Kreativität für den nächsten Morgen.",
            "vi": "Dù là bên bữa tối giản dị với bánh mì nguyên cám và trà thảo mộc, chuyến đạp xe ven sông hay sinh hoạt câu lạc bộ thể thao: chỉ người thực sự cho tâm trí nghỉ ngơi mới tái tạo được sức sáng tạo tươi mới cho sáng hôm sau."
          },
          {
            "en": "In einer grenzenlos vernetzten Arbeitswelt erinnert uns diese Tradition daran, dass nachhaltige Leistung immer auf innerem Gleichgewicht beruht.",
            "vi": "Giữa thế giới công việc kết nối không biên giới, truyền thống ấy nhắc nhở chúng ta rằng hiệu suất bền vững luôn đặt nền tảng trên sự cân bằng nội tâm."
          }
        ]
      }
    ]
  },
  {
    "id": "ja_book_bento_park_n5",
    "lang": "ja",
    "title": "春の公園と手作りのお弁当",
    "titleVi": "Công Viên Mùa Xuân Và Hộp Cơm Bento Tự Làm",
    "author": "Tele Nhật Ngữ N5",
    "cefr": "N5",
    "topicTag": "daily",
    "genre": "Đời Sống Nhập Môn",
    "coverGradient": "linear-gradient(135deg, #BE185D 0%, #F472B6 55%, #FCE7F3 100%)",
    "estMins": 4,
    "vocabNotes": [
      {
        "word": "お弁当",
        "reading": "おべんとう (obentou)",
        "vi": "hộp cơm mang theo"
      },
      {
        "word": "桜",
        "reading": "さくら (sakura)",
        "vi": "hoa anh đào"
      },
      {
        "word": "手作り",
        "reading": "てづくり (tezukuri)",
        "vi": "tự tay làm"
      },
      {
        "word": "気持ちがいい",
        "reading": "きもちがいい",
        "vi": "dễ chịu, sảng khoái"
      }
    ],
    "chapters": [
      {
        "title": "第一話：桜の木の下で",
        "titleVi": "Chương 1: Dưới tán hoa anh đào",
        "paragraphs": [
          {
            "en": "土曜日の朝、私は早く起きて台所で昼ごはんのお弁当を作りました。甘い卵焼きとおにぎりと赤いミニトマトを入れました。",
            "vi": "Sáng thứ Bảy, tôi dậy sớm vào bếp chuẩn bị hộp cơm trưa. Tôi xếp vào hộp món trứng cuộn ngọt, cơm nắm và những quả cà chua bi đỏ mọng."
          },
          {
            "en": "十時半に友達のリンさんと駅の改札で会って、歩いて近くの大きな公園へ行きました。",
            "vi": "Lúc mười giờ rưỡi, tôi gặp bạn Linh ở cửa soát vé nhà ga rồi cùng đi bộ tới công viên lớn gần đó."
          },
          {
            "en": "公園にはきれいなピンク色の桜がたくさん咲いていました。私たちは広い木の下にシートを敷いて、温かい緑茶を飲みながらお弁当を食べました。",
            "vi": "Trong công viên có rất nhiều hoa anh đào màu hồng phấn tuyệt đẹp đang nở rộ. Chúng tôi trải tấm thảm dưới tán cây rộng, vừa uống trà xanh ấm vừa thưởng thức hộp cơm bento."
          },
          {
            "en": "春の風はとても気持ちがよくて、リンさんと日本語でいろいろな話をしました。楽しくて穏やかな週末になりました。",
            "vi": "Làn gió mùa xuân vô cùng dễ chịu, tôi và Linh đã trò chuyện đủ thứ bằng tiếng Nhật. Đó thực sự là một ngày cuối tuần vui vẻ và bình yên."
          }
        ]
      }
    ]
  },
  {
    "id": "ja_book_kyoto_matcha_rain_n4",
    "lang": "ja",
    "title": "京都の路地裏と雨上がりの抹茶",
    "titleVi": "Con Hẻm Nhỏ Kyoto Và Chén Trà Matcha Sau Cơn Mưa",
    "author": "Tele Văn Hóa Nhật Bản N4",
    "cefr": "N4",
    "topicTag": "culture",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #14532D 0%, #16A34A 55%, #BBF7D0 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "雨上がり",
        "reading": "あめあがり (ameagari)",
        "vi": "sau khi tạnh mưa"
      },
      {
        "word": "丁寧",
        "reading": "ていねい (teinei)",
        "vi": "tỉ mỉ, chu đáo"
      },
      {
        "word": "香り",
        "reading": "かおり (kaori)",
        "vi": "hương thơm"
      },
      {
        "word": "季節",
        "reading": "きせつ (kisetsu)",
        "vi": "mùa trong năm"
      }
    ],
    "chapters": [
      {
        "title": "第一話：苔の庭を眺めながら",
        "titleVi": "Chương 1: Ngắm khu vườn rêu xanh",
        "paragraphs": [
          {
            "en": "午後の短い雨がやんだあと、私は京都の静かな石畳の路地をゆっくり散歩しました。濡れた木の門や緑の苔が光って、とても美しかったです。",
            "vi": "Sau khi cơn mưa ngắn buổi chiều tạnh hẳn, tôi thong thả dạo bước trên con hẻm lát đá tĩnh lặng ở Kyoto. Những cánh cổng gỗ ướt mưa và lớp rêu xanh ánh lên tuyệt đẹp."
          },
          {
            "en": "角にある古い茶屋に入ると、店主のおばあさんが優しい笑顔で迎えてくれました。窓の外には小さな日本庭園が見えます。",
            "vi": "Khi bước vào quán trà cổ nơi góc phố, bà cụ chủ quán đón tôi bằng nụ cười hiền hậu. Phía ngoài khung cửa sổ mở ra một khu vườn Nhật nhỏ xinh."
          },
          {
            "en": "おばあさんが目の前で丁寧に点ててくれた抹茶は、深い香りとほのかな甘みがありました。一緒に出てきた季節の和菓子は紫陽花の形をしていました。",
            "vi": "Chén trà matcha bà cụ tỉ mỉ khuấy ngay trước mắt tôi dậy hương thơm sâu lắng cùng vị ngọt thanh dịu. Chiếc bánh wagashi theo mùa dọn kèm mang hình dáng đóa hoa cẩm tú cầu."
          },
          {
            "en": "お茶を一杯味わう時間の中にも、季節を大切にする日本の文化が息づいていると感じました。",
            "vi": "Tôi cảm nhận được rằng ngay trong khoảnh khắc thưởng thức một chén trà cũng có hơi thở của nét văn hóa Nhật Bản luôn nâng niu từng mùa đi qua."
          }
        ]
      }
    ]
  },
  {
    "id": "ja_book_crane_gratitude_n4",
    "lang": "ja",
    "title": "雪の夜の鶴と心の恩返し",
    "titleVi": "Chim Hạc Đêm Tuyết Và Tấm Lòng Báo Ân",
    "author": "Truyện Kể Dân Gian Nhật N4",
    "cefr": "N4",
    "topicTag": "story",
    "genre": "Truyện Kể & Ngụ Ngôn",
    "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #60A5FA 55%, #DBEAFE 100%)",
    "estMins": 5,
    "vocabNotes": [
      {
        "word": "助ける",
        "reading": "たすける (tasukeru)",
        "vi": "cứu giúp"
      },
      {
        "word": "恩返し",
        "reading": "おんがえし (ongaeshi)",
        "vi": "sự đền ơn, báo ân"
      },
      {
        "word": "約束",
        "reading": "やくそく (yakusoku)",
        "vi": "lời hứa"
      },
      {
        "word": "優しさ",
        "reading": "やさしさ (yasashisa)",
        "vi": "sự dịu dàng, lòng nhân hậu"
      }
    ],
    "chapters": [
      {
        "title": "第一話：白い羽のぬくもり",
        "titleVi": "Chương 1: Hơi ấm của chiếc lông vũ trắng",
        "paragraphs": [
          {
            "en": "むかしむかし、雪の深い山村に、貧しくても心の優しい若い木こりが一人で暮らしていました。",
            "vi": "Ngày xửa ngày xưa, tại một xóm núi tuyết phủ dày, có chàng tiều phu trẻ tuy nghèo khó nhưng giàu lòng nhân hậu sống một mình."
          },
          {
            "en": "ある寒い夕方、木こりは罠にかかって動けなくなった一羽の白い鶴を見つけました。彼はそっと罠を外し、傷の手当てをして空へ逃がしてあげました。",
            "vi": "Chiều đông lạnh giá nọ, chàng tiều phu bắt gặp một con chim hạc trắng mắc bẫy không cử động được. Chàng nhẹ nhàng tháo bẫy, chăm sóc vết thương rồi thả chim bay về bầu trời."
          },
          {
            "en": "その夜、吹雪の中で道に迷った旅の娘が家の戸を叩きました。娘は温かい囲炉裏のそばで木こりの仕事を手伝い、雲のように美しい布を織ってくれました。",
            "vi": "Đêm ấy, một cô gái lữ hành lạc đường giữa bão tuyết gõ cửa ngôi nhà. Bên bếp lửa ấm, cô gái phụ giúp công việc cho chàng tiều phu và dệt nên tấm vải đẹp tựa mây trời."
          },
          {
            "en": "見返りを求めない小さな優しさが人と人の心をつなぐというこの昔話は、今も世代を超えて語り継がれています。",
            "vi": "Câu chuyện xưa về lòng tốt nhỏ bé không cầu báo đáp gắn kết trái tim này đến nay vẫn được truyền kể qua bao thế hệ."
          }
        ]
      }
    ]
  },
  {
    "id": "ja_book_kaizen_desk_n3",
    "lang": "ja",
    "title": "毎日の小さな改善（カイゼン）が仕事を変える",
    "titleVi": "Những Cải Tiến Nhỏ Mỗi Ngày (Kaizen) Thay Đổi Công Việc",
    "author": "Tele Tư Duy & Công Sở N3",
    "cefr": "N3",
    "topicTag": "career",
    "genre": "Công Việc & Tư Duy",
    "coverGradient": "linear-gradient(135deg, #0F766E 0%, #14B8A6 55%, #99F6E4 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "改善",
        "reading": "かいぜん (kaizen)",
        "vi": "cải tiến liên tục"
      },
      {
        "word": "工夫",
        "reading": "くふう (kufuu)",
        "vi": "sự khéo léo tìm tòi cách làm hay"
      },
      {
        "word": "効率",
        "reading": "こうりつ (kouritsu)",
        "vi": "hiệu suất"
      },
      {
        "word": "積み重ね",
        "reading": "つみかさね (tsumikasane)",
        "vi": "sự tích lũy từng bước"
      }
    ],
    "chapters": [
      {
        "title": "第一話：一日一分の見直し",
        "titleVi": "Chương 1: Một phút rà soát mỗi ngày",
        "paragraphs": [
          {
            "en": "日本の職場でよく使われる「カイゼン」という言葉は、一度に大きな改革をするのではなく、日々の作業を少しずつ良くしていく姿勢を表しています。",
            "vi": "Từ “Kaizen” thường dùng nơi công sở Nhật Bản không chỉ một cuộc cải cách lớn làm một lần, mà thể hiện thái độ cải thiện công việc hằng ngày tốt lên từng chút một."
          },
          {
            "en": "例えば、よく使う資料のフォルダ名を分かりやすく整理したり、会議の前にアジェンダを三行で共有したりするだけでも、チーム全体の時間の無駄が減ります。",
            "vi": "Chẳng hạn, chỉ riêng việc sắp xếp lại tên thư mục tài liệu hay dùng cho dễ hiểu, hoặc chia sẻ chương trình họp gói gọn trong ba dòng trước giờ họp cũng đã giảm đáng kể thời gian lãng phí của cả nhóm."
          },
          {
            "en": "失敗したときも「誰が悪いか」を責めるのではなく、「どの手順を工夫すれば次は防げるか」を冷静に話し合うことが信頼につながります。",
            "vi": "Khi xảy ra sai sót, thay vì trách móc “lỗi tại ai”, việc bình tĩnh bàn bạc “cần tinh chỉnh bước nào để lần sau phòng tránh được” sẽ thắt chặt sự tin cậy."
          },
          {
            "en": "語学の勉強も同じように、昨日より一つだけ自然な表現を覚える積み重ねが、一年後に驚くほど大きな成長をもたらします。",
            "vi": "Việc học ngoại ngữ cũng giống hệt như vậy: sự tích lũy mỗi ngày nhớ thêm chỉ một cách diễn đạt tự nhiên hơn hôm qua sẽ mang lại bước trưởng thành đáng kinh ngạc sau một năm."
          }
        ]
      }
    ]
  },
  {
    "id": "ja_book_shinkansen_kingfisher_n3",
    "lang": "ja",
    "title": "カワセミのくちばしと新幹線の科学",
    "titleVi": "Chiếc Mỏ Chim Bói Cá Và Khoa Học Tàu Cao Tốc Shinkansen",
    "author": "Khoa Học & Thiết Kế Nhật Bản N3",
    "cefr": "N3",
    "topicTag": "science",
    "genre": "Khoa Học & Xã Hội",
    "coverGradient": "linear-gradient(135deg, #1D4ED8 0%, #3B82F6 55%, #BFDBFE 100%)",
    "estMins": 6,
    "vocabNotes": [
      {
        "word": "空気抵抗",
        "reading": "くうきていこう (kuuki teikou)",
        "vi": "lực cản không khí"
      },
      {
        "word": "観察",
        "reading": "かんさつ (kansatsu)",
        "vi": "sự quan sát"
      },
      {
        "word": "騒音",
        "reading": "そうおん (souon)",
        "vi": "tiếng ồn"
      },
      {
        "word": "ヒント",
        "reading": "hinto",
        "vi": "gợi ý, cảm hứng giải pháp"
      }
    ],
    "chapters": [
      {
        "title": "第一話：水しぶきを立てない鳥",
        "titleVi": "Chương 1: Loài chim lao xuống nước không bắn bọt sóng",
        "paragraphs": [
          {
            "en": "日本の新幹線がさらに速く走れるように改良されたとき、技術者たちはトンネルを出る瞬間に発生する大きな空気の音に悩んでいました。",
            "vi": "Khi tàu cao tốc Shinkansen của Nhật được cải tiến để chạy nhanh hơn nữa, đội ngũ kỹ sư từng đau đầu trước tiếng nổ không khí rất lớn phát ra khoảnh khắc tàu lao ra khỏi đường hầm."
          },
          {
            "en": "開発リーダーの一人だった野鳥観察が好きな技術者は、川辺で魚を捕るカワセミという小さな鳥の姿にヒントを得ました。",
            "vi": "Một trưởng nhóm phát triển vốn yêu thích quan sát chim hoang dã đã tìm thấy gợi ý từ dáng hình loài chim bói cá nhỏ bé bắt mồi bên bờ sông."
          },
          {
            "en": "カワセミは細長く流線形のくちばしを持っているため、空中から水中へ猛スピードで飛び込んでもほとんど水しぶきを立てません。",
            "vi": "Nhờ sở hữu chiếc mỏ thon dài khí động học, chim bói cá dù lao từ không trung xuống mặt nước ở tốc độ cực cao vẫn hầu như không làm bắn tia nước nào."
          },
          {
            "en": "この形を新幹線の先頭車両に応用した結果、騒音が劇的に減っただけでなく、空気抵抗が下がって電力の節約にも成功したのです。",
            "vi": "Kết quả của việc ứng dụng hình dáng này vào toa đầu tàu Shinkansen không chỉ giúp giảm mạnh tiếng ồn, mà còn hạ lực cản không khí và tiết kiệm điện năng thành công."
          }
        ]
      }
    ]
  },
  {
    "id": "ja_book_wooden_architecture_n2",
    "lang": "ja",
    "title": "千年を生き抜く日本の木造建築と柔軟さの哲学",
    "titleVi": "Kiến Trúc Gỗ Nhật Bản Trường Tồn Ngàn Năm Và Triết Lý Của Sự Mềm Dẻo",
    "author": "Văn Hóa & Kiến Trúc N2",
    "cefr": "N2",
    "topicTag": "culture",
    "genre": "Văn Hóa & Đất Nước",
    "coverGradient": "linear-gradient(135deg, #78350F 0%, #B45309 55%, #FDE68A 100%)",
    "estMins": 7,
    "vocabNotes": [
      {
        "word": "耐震",
        "reading": "たいしん (taishin)",
        "vi": "chống chịu động đất"
      },
      {
        "word": "柔軟",
        "reading": "じゅうなん (juunan)",
        "vi": "mềm dẻo, linh hoạt"
      },
      {
        "word": "吸収する",
        "reading": "きゅうしゅうする",
        "vi": "hấp thụ"
      },
      {
        "word": "調和",
        "reading": "ちょうわ (chouwa)",
        "vi": "sự hài hòa"
      }
    ],
    "chapters": [
      {
        "title": "第一話：揺れることで倒れない五重塔",
        "titleVi": "Chương 1: Bảo tháp năm tầng không đổ nhờ biết đung đưa",
        "paragraphs": [
          {
            "en": "地震の多い日本列島において、奈良の法隆寺をはじめとする古い木造の五重塔が一千年以上も倒れずに残っている事実は、世界の建築家を驚かせてきた。",
            "vi": "Trên quần đảo Nhật Bản vốn nhiều động đất, sự thật rằng những bảo tháp gỗ năm tầng cổ kính như ở chùa Horyuji vùng Nara vẫn đứng vững suốt hơn một thiên niên kỷ đã làm giới kiến trúc sư thế giới kinh ngạc."
          },
          {
            "en": "その秘密は、釘を使わずに木材同士を精巧に組み合わせる伝統技法と、建物の中央を貫く「心柱」が揺れのエネルギーを柳のように吸収する構造にある。",
            "vi": "Bí mật ấy nằm ở kỹ thuật truyền thống ghép nối các cấu kiện gỗ tinh xảo không dùng đinh sắt, cùng kết cấu cột trụ tâm “Shinbashira” xuyên dọc tòa tháp giúp hấp thụ năng lượng chấn động mềm mại như cành liễu."
          },
          {
            "en": "自然の力に硬さで真っ向から逆らうのではなく、適度な遊びと柔軟さを持たせることで全体の均衡を守るという発想は、現代の超高層ビルの制震設計にも受け継がれている。",
            "vi": "Tư duy không dùng sự cứng nhắc chống chọi trực diện với sức mạnh tự nhiên, mà chừa độ co giãn linh hoạt vừa phải để giữ cân bằng tổng thể đã được kế thừa ngay trong thiết kế giảm chấn của các tòa nhà chọc trời hiện đại."
          },
          {
            "en": "変化の激しい時代を生きる私たちの心にも、折れないためのしなやかな余白こそが求められているのではないだろうか。",
            "vi": "Phải chăng trong tâm hồn mỗi chúng ta khi sống giữa thời đại biến động dồn dập cũng rất cần một khoảng dư linh hoạt, mềm dẻo để không bao giờ gãy gục."
          }
        ]
      }
    ]
  },
  {
    "id": "ja_book_reading_depth_n1",
    "lang": "ja",
    "title": "要約の時代における「遅読」の価値と創造的思考",
    "titleVi": "Giá Trị Của Việc “Đọc Chậm” Và Tư Duy Sáng Tạo Giữa Thời Đại Tóm Tắt",
    "author": "Bình Luận Học Thuật JLPT N1",
    "cefr": "N1",
    "topicTag": "daily",
    "genre": "Đời Sống & Học Thuật",
    "coverGradient": "linear-gradient(135deg, #0F172A 0%, #334155 55%, #94A3B8 100%)",
    "estMins": 8,
    "vocabNotes": [
      {
        "word": "効率至上主義",
        "reading": "こうりつしじょうしゅぎ",
        "vi": "chủ nghĩa tôn sùng hiệu suất"
      },
      {
        "word": "葛藤",
        "reading": "かっとう (kattou)",
        "vi": "sự trăn trở, giằng xé nội tâm"
      },
      {
        "word": "咀嚼する",
        "reading": "そしゃくする (soshaku suru)",
        "vi": "nghiền ngẫm thấu đáo"
      },
      {
        "word": "洞察",
        "reading": "どうさつ (dousatsu)",
        "vi": "sự thấu thị, nhìn sâu bản chất"
      }
    ],
    "chapters": [
      {
        "title": "第一話：結論だけでは届かない思考の旅路",
        "titleVi": "Chương 1: Hành trình tư duy không thể chạm tới chỉ bằng dòng kết luận",
        "paragraphs": [
          {
            "en": "あらゆる書籍や講義が数行の箇条書きに要約され、結論だけを最短距離で消費することが賢明だとみなされがちな現代において、あえて時間をかけて原文と向き合う「遅読」の意義が見直されている。",
            "vi": "Giữa thời đại khi mọi cuốn sách hay bài giảng đều bị tóm lược thành vài dòng gạch đầu dòng, và việc tiêu thụ mỗi kết luận theo đường ngắn nhất thường được xem là khôn ngoan, ý nghĩa của lối “đọc chậm” dám dành thời gian đối diện nguyên tác đang được nhìn nhận lại."
          },
          {
            "en": "優れた著述の真価は、最終的な主張そのものよりも、そこに至るまでの問いの立て方や反証との誠実な葛藤のプロセスにこそ宿っているからだ。",
            "vi": "Bởi lẽ giá trị đích thực của một tác phẩm xuất sắc không chỉ nằm ở luận điểm cuối cùng, mà kết tinh ngay trong cách đặt câu hỏi và quá trình trăn trở trung thực với các phản chứng để đi tới kết luận ấy."
          },
          {
            "en": "未知の語彙や複雑な文脈を一つひとつ自分の頭で咀嚼するとき、読者の内部では既成概念が揺さぶられ、借り物ではない独自の洞察が芽生え始める。",
            "vi": "Khi tự mình nghiền ngẫm từng từ vựng mới hay mạch văn phức tạp, những định kiến sẵn có bên trong người đọc được lay động, để từ đó nảy mầm sự thấu thị độc lập chứ không phải tri thức vay mượn."
          },
          {
            "en": "効率至上主義の潮流から一歩身を引き、言葉の奥行きを味わう静謐な読書習慣こそが、人間の創造性を最も豊かに耕す土壌となるのである。",
            "vi": "Lùi một bước khỏi dòng chảy tôn sùng tốc độ để thưởng thức chiều sâu ngôn từ qua thói quen đọc tĩnh tại chính là mảnh đất màu mỡ nhất vun bồi sức sáng tạo của con người."
          }
        ]
      }
    ]
  }
];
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
function splitTextIntoParagraphs(rawText) {
return String(rawText || '')
.replace(/\r\n/g,'\n')
.split(/\n{2,}|\n(?=[A-Z"“])/)
.map((p) => p.replace(/\s+/g,' ').trim())
.filter((p) => p.length >=6)
.slice(0,800);
}
function createBilingualReaderController({
getUserProfile,
speakText,
onWordClickLookup
}) {
let container =null;
let customBooks =[];
let readerPrefs ={
activeBookId:BUILTIN_BOOKS[0].id,
activeChapterIdx:0,
mode:'bilingual_stack',
fontSize:17,
serifFont:true,
cefrFilter:'ALL',
topicFilter:'ALL',
langFilter:'ACTIVE',
bookmarks:{} 
};
let revealedParagraphSet =new Set();
let readingAloudIdx =-1;
let isReadingChapter =false;
async function loadPersistedState() {
const stored =await root.TeleCore?.Storage?.safeStorageGet?.(['bilingualReaderPrefs']);
if (stored?.bilingualReaderPrefs && typeof stored.bilingualReaderPrefs ==='object') {
readerPrefs ={...readerPrefs,...stored.bilingualReaderPrefs };
}
const savedCustom =await root.TeleCore?.IDB?.idbGetAll?.('custom_books',30);
customBooks =Array.isArray(savedCustom) ? savedCustom :[];
}
async function savePersistedPrefs() {
await root.TeleCore?.Storage?.safeStorageSet?.({bilingualReaderPrefs:readerPrefs });
}
function getAllBooks() {
return [...customBooks,...BUILTIN_BOOKS];
}
function getActiveBook() {
const all =getAllBooks();
return all.find((b) => b.id ===readerPrefs.activeBookId) || all[0];
}
function resolveReaderTtsLocale(bkLang = 'en') {
  const VS = root.TeleCore?.VoiceStudio;
  const prefs = VS?.getPrefs ? VS.getPrefs() : {};
  if (bkLang === 'en' && prefs.accent && String(prefs.accent).startsWith('en-')) {
    return prefs.accent;
  }
  const ttsMap = {
    en: 'en-US', vi: 'vi-VN', zh: 'zh-CN', ko: 'ko-KR', ja: 'ja-JP',
    fr: 'fr-FR', de: 'de-DE', es: 'es-ES', it: 'it-IT', ru: 'ru-RU',
    pt: 'pt-BR', th: 'th-TH', id: 'id-ID', ar: 'ar-SA'
  };
  return ttsMap[bkLang] || 'en-US';
}
function speakReaderUnified(text, { lang = 'en-US', mode = 'sentence', nextTexts = [], onStart = null, onEnd = null } = {}) {
  const clean = String(text || '').trim();
  if (!clean) return Promise.resolve(false);
  const VS = root.TeleCore?.VoiceStudio;
  if (VS?.speakUnified) {
    return VS.speakUnified({
      text: clean,
      lang,
      mode,
      nextTexts,
      allowHumanDictWord: false,
      onStart,
      onEnd
    });
  }
  speakText?.(clean, null, lang);
  return Promise.resolve(true);
}
function stopChapterReadAloud() {
  isReadingChapter = false;
  readingAloudIdx = -1;
  root.TeleCore?.VoiceStudio?.stopSpeaking?.();
}
function playChapterReadAloud(paragraphs, startIdx = 0) {
  if (!Array.isArray(paragraphs) || !paragraphs.length) return;
  stopChapterReadAloud();
  isReadingChapter = true;
  let idx = startIdx;
  const speakNext = async () => {
    if (!isReadingChapter || idx >= paragraphs.length) {
      isReadingChapter = false;
      readingAloudIdx = -1;
      render();
      return;
    }
    readingAloudIdx = idx;
    render();
    const bkLang = getActiveBook()?.lang || 'en';
    const langTag = resolveReaderTtsLocale(bkLang);
    const nextParaTexts = paragraphs.slice(idx + 1, idx + 3).map((p) => p?.en).filter(Boolean);
    try {
      const ok = await speakReaderUnified(paragraphs[idx].en, {
        lang: langTag,
        mode: 'paragraph',
        nextTexts: nextParaTexts
      });
      if (!isReadingChapter || !ok) {
        if (!isReadingChapter) return;
      }
      idx += 1;
      setTimeout(() => { if (isReadingChapter) speakNext(); }, 280);
    } catch {
      isReadingChapter = false;
      readingAloudIdx = -1;
      render();
    }
  };
  speakNext();
}
function splitIntoReadableSentences(rawText) {
  const str = String(rawText || '').trim();
  if (!str) return [];
  const parts = str.match(/[^.!?。！？]+[.!?。！？]+["”’)]*|[^.!?。！？]+$/g);
  return (parts || [str]).map((s) => s.trim()).filter(Boolean);
}
function appendInteractiveTokensToNode(containerNode, sentenceText, fullContext, bkLang) {
  const isCjkNoSpace = /[\u3040-\u30ff\u3400-\u9fff]/.test(sentenceText) && !sentenceText.includes(' ');
  if (isCjkNoSpace) {
    let segs = [];
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      const seg = new Intl.Segmenter(bkLang === 'ja' ? 'ja' : 'zh', { granularity: 'word' });
      segs = Array.from(seg.segment(sentenceText)).map((s) => ({ text: s.segment, isWord: s.isWordLike }));
    } else {
      segs = Array.from(sentenceText).map((ch) => ({ text: ch, isWord: /[\p{L}\p{N}]/u.test(ch) }));
    }
    segs.forEach((s) => {
      if (!s.isWord) {
        containerNode.appendChild(document.createTextNode(s.text));
        return;
      }
      const span = el('span', {
        className: 'tele-book-word',
        text: s.text,
        title: 'Bấm để tra nghĩa chuyên sâu từ này',
        onClick: (ev) => {
          ev.stopPropagation();
          onWordClickLookup?.({ word: s.text, context: fullContext, anchorRect: span.getBoundingClientRect() });
        }
      });
      containerNode.appendChild(span);
    });
    return;
  }
  const tokens = sentenceText.split(/(\s+)/);
  tokens.forEach((tok) => {
    if (!tok.trim()) {
      containerNode.appendChild(document.createTextNode(tok));
      return;
    }
    const match = tok.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}'’-]+)([^\p{L}\p{N}]*)$/u);
    if (!match) {
      containerNode.appendChild(document.createTextNode(tok));
      return;
    }
    const [, prefix, coreWord, suffix] = match;
    if (prefix) containerNode.appendChild(document.createTextNode(prefix));
    const span = el('span', {
      className: 'tele-book-word',
      text: coreWord,
      title: 'Bấm để tra nghĩa & xem chi tiết từ này',
      onClick: (ev) => {
        ev.stopPropagation();
        const sel = window.getSelection?.()?.toString?.()?.trim?.() || '';
        const queryTerm = sel.length >= 2 && sel.includes(' ') ? sel : coreWord;
        onWordClickLookup?.({
          word: queryTerm,
          context: fullContext,
          anchorRect: span.getBoundingClientRect()
        });
      }
    });
    containerNode.appendChild(span);
    if (suffix) containerNode.appendChild(document.createTextNode(suffix));
  });
}
function buildInteractiveEnglishParagraph(enText, ttsLangCode = 'en-US', bkLang = 'en') {
  const pNode = el('p', { className: 'tele-book-en-p' });
  const rawStr = String(enText || '');
  const sentences = splitIntoReadableSentences(rawStr);
  sentences.forEach((sent, sIdx) => {
    const sentWrap = el('span', { className: 'tele-book-sentence-unit' });
    appendInteractiveTokensToNode(sentWrap, sent, rawStr, bkLang);
    const sentTtsBtn = el('button', {
      type: 'button',
      className: 'tele-sent-tts-inline-btn',
      title: 'Nghe phát âm từng câu này (Neural TTS)',
      'aria-label': 'Nghe câu này',
      text: '🔊',
      onClick: (ev) => {
        ev.stopPropagation();
        stopChapterReadAloud();
        root.TeleCore?.StreakEngine?.recordRealStudyActivity?.('bilingual_sentence_tts')?.catch?.(() => {});
        const resolvedLoc = resolveReaderTtsLocale(bkLang);
        const upcoming = sentences.slice(sIdx + 1, sIdx + 3);
        sentWrap.classList.add('is-speaking');
        speakReaderUnified(sent, {
          lang: resolvedLoc,
          mode: 'sentence',
          nextTexts: upcoming,
          onEnd: () => sentWrap.classList.remove('is-speaking')
        }).finally(() => sentWrap.classList.remove('is-speaking'));
      }
    });
    sentWrap.appendChild(sentTtsBtn);
    pNode.appendChild(sentWrap);
    if (sIdx < sentences.length - 1) {
      pNode.appendChild(document.createTextNode(' '));
    }
  });
  pNode.addEventListener('mouseup', (ev) => {
    const sel = window.getSelection?.();
    const raw = sel ? sel.toString().replace(/🔊/g, '').replace(/\s+/g, ' ').trim() : '';
    if (raw.includes(' ') && raw.length >= 3 && raw.length <= 140) {
      ev.stopPropagation();
      let rect = pNode.getBoundingClientRect();
      try {
        if (sel.rangeCount > 0) rect = sel.getRangeAt(0).getBoundingClientRect();
      } catch {}
      onWordClickLookup?.({
        word: raw,
        context: enText,
        anchorRect: rect
      });
    }
  });
  return pNode;
}
function openImportBookModal() {
const modalBackdrop =document.getElementById('actionModal');
const modalTitle =document.getElementById('modalTitle');
const modalBody =document.getElementById('modalBody');
if (!modalBackdrop || !modalBody) return;
const curLang = root.TeleCore?.LearningTracks?.normalizeLanguageId ? root.TeleCore.LearningTracks.normalizeLanguageId(getUserProfile?.()?.studyLanguage || 'en') : 'en';
const curMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(curLang) || { nameVi: 'Tiếng Anh', code: 'EN' };
modalTitle.textContent = `📚 Nhập Sách / Bài Đọc ${curMeta.nameVi} Của Riêng Bạn`;
const titleInp =el('input',{
type:'text',
className:'form-control',
placeholder:'Tên sách hoặc bài đọc (VD: Chapter 1 - Atomic Habits)...'
});
const cefrSel =el('select',{className:'form-control' },[
el('option',{value:'A1',text:'Cấp độ ước lượng: A1 (Nhập môn)' }),
el('option',{value:'A2',text:'Cấp độ ước lượng: A2 (Sơ cấp)' }),
el('option',{value:'B1',text:'Cấp độ ước lượng: B1 (Trung cấp)' }),
el('option',{value:'B2',text:'Cấp độ ước lượng: B2 (Trung cao cấp)' }),
el('option',{value:'C1',text:'Cấp độ ước lượng: C1 (Nâng cao)' })
]);
cefrSel.value ='B1';
const fileUploadInp =el('input',{type:'file',accept:'.txt,.md',className:'hidden' });
const textArea =el('textarea',{
className:'form-control',
rows:'7',
style:'resize:vertical;min-height:150px;line-height:1.55;',
placeholder:`Dán nội dung truyện, chương sách hoặc bài báo ${curMeta.nameVi} vào đây (mỗi đoạn cách nhau 1 dòng trống)...`
});
fileUploadInp.addEventListener('change',async () => {
const f =fileUploadInp.files?.[0];
if (!f) return;
const txt =await f.text();
textArea.value =txt.slice(0,35000);
if (!titleInp.value.trim()) {
titleInp.value =f.name.replace(/\.(txt|md)$/i,'');
}
});
const statusLine =el('div',{className:'feedback-line' });
const createBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:'✨ Tạo Sách Song Ngữ & Mở Đọc Ngay',
onClick:async () => {
const rawParagraphs =splitTextIntoParagraphs(textArea.value);
if (rawParagraphs.length ===0) {
statusLine.style.color ='#EF4444';
statusLine.textContent = `⚠️ Vui lòng dán ít nhất 1 đoạn văn ${curMeta.nameVi}.`;
return;
}
createBtn.disabled =true;
statusLine.style.color ='var(--teal)';
statusLine.textContent =`⏳ Đang dịch song ngữ chuẩn xác ${rawParagraphs.length} đoạn văn...`;
const translations =[];
const CHUNK =24;
for (let i =0;i < rawParagraphs.length;i +=CHUNK) {
const slice =rawParagraphs.slice(i,i + CHUNK);
const resp =await root.TeleCore?.Storage?.safeSendMessage?.({
type:'TRANSLATE_BATCH',
texts:slice,
targetLang:'vi'
});
if (resp?.ok && Array.isArray(resp.translations)) {
translations.push(...resp.translations);
} else {
translations.push(...slice.map(() => ''));
}
}
const newBook ={
id:`custom_book_${Date.now()}`,
isCustom:true,
lang:curLang,
title:titleInp.value.trim() || `Sách cá nhân (${new Date().toLocaleDateString('vi-VN')})`,
titleVi:'Tủ sách cá nhân của bạn',
author:'Tự thêm',
cefr:cefrSel.value || 'B1',
genre:'Tủ Sách Riêng',
coverGradient:'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)',
estMins:Math.max(2,Math.round(rawParagraphs.join(' ').split(/\s+/).length / 160)),
createdAt:new Date().toISOString(),
chapters:[
{
title:titleInp.value.trim() || 'Full Reading',
titleVi:'Bản đọc song ngữ tự động',
paragraphs:rawParagraphs.map((en,idx) => ({
en,
vi:translations[idx] || ''
}))
}
]
};
await root.TeleCore?.IDB?.idbPut?.('custom_books',newBook);
customBooks.unshift(newBook);
readerPrefs.activeBookId =newBook.id;
readerPrefs.activeChapterIdx =0;
await savePersistedPrefs();
modalBackdrop.classList.add('hidden');
render();
}
});
modalBody.replaceChildren(
el('div',{style:'display:flex;gap:8px;align-items:center;justify-content:space-between;' },[
el('span',{className:'section-sub',text:'Dán văn bản hoặc tải file .TXT / .MD từ máy tính:' }),
el('button',{type:'button',className:'outline-action-btn',text:'📂 Chọn file .TXT/.MD',onClick:() => fileUploadInp.click() }),
fileUploadInp
]),
titleInp,
cefrSel,
textArea,
statusLine,
createBtn
);
modalBackdrop.classList.remove('hidden');
}
function render() {
if (!container) return;
const studyLang =root.TeleCore?.LearningTracks?.normalizeLanguageId
  ? root.TeleCore.LearningTracks.normalizeLanguageId(getUserProfile?.()?.studyLanguage || 'en')
  :String(getUserProfile?.()?.studyLanguage || 'en').toLowerCase();
const langMeta =root.TeleCore?.LearningTracks?.getLanguageMeta?.(studyLang) || {nameVi:'Tiếng Anh',code:'EN',ttsLang:'en-US' };
const curLangName =langMeta.nameVi;
if (readerPrefs._lastLang && readerPrefs._lastLang !==studyLang) {
  stopChapterReadAloud();
  readerPrefs.cefrFilter ='ALL';
  readerPrefs.topicFilter ='ALL';
  revealedParagraphSet.clear();
}
readerPrefs._lastLang =studyLang;
// CÔ LẬP TUYỆT ĐỐI 100%: Chỉ lấy sách thuộc đúng ngôn ngữ studyLang
const allBooks =getAllBooks().filter((b) => (b.lang || 'en') ===studyLang);
if (!allBooks.some((b) => b.id ===readerPrefs.activeBookId) && allBooks[0]) {
  readerPrefs.activeBookId =allBooks[0].id;
  readerPrefs.activeChapterIdx =0;
}
const levelPillsByLang ={
  en:['ALL','A1','A2','B1','B2','C1'],
  zh:['ALL','HSK 1','HSK 2','HSK 3','HSK 4','HSK 5–6'],
  ko:['ALL','TOPIK 1','TOPIK 2','TOPIK 3','TOPIK 4','TOPIK 5–6'],
  de:['ALL','A1','A2','B1','B2','C1'],
  ja:['ALL','N5','N4','N3','N2','N1']
}[studyLang] || ['ALL','A1','A2','B1','B2','C1'];
if (!levelPillsByLang.includes(readerPrefs.cefrFilter)) {
  readerPrefs.cefrFilter ='ALL';
}
const resolveBookTopicTag =(b) => {
  if (b.topicTag) return b.topicTag;
  const g =String(b.genre || '').toLowerCase();
  if (g.includes('khoa học') || g.includes('xã luận') || g.includes('học thuật')) return 'science';
  if (g.includes('kỹ năng') || g.includes('tư duy') || g.includes('phương pháp') || g.includes('công việc')) return 'career';
  if (g.includes('truyện') || g.includes('trinh thám') || g.includes('ngụ ngôn')) return 'story';
  if (g.includes('văn hóa') || g.includes('du lịch')) return 'culture';
  return 'daily';
};
const TOPIC_TABS =[
  ['ALL','Tất cả chủ đề'],
  ['daily','Đời sống'],
  ['culture','Văn hóa & Đất nước'],
  ['story','Truyện kể & Ngụ ngôn'],
  ['career','Công việc & Tư duy'],
  ['science','Khoa học & Xã hội']
];
if (!TOPIC_TABS.some(([tk]) => tk ===readerPrefs.topicFilter)) {
  readerPrefs.topicFilter ='ALL';
}
const matchesLevelPill =(bookCefrRaw,pill) => {
  if (!pill || pill ==='ALL') return true;
  const c =String(bookCefrRaw || '').trim();
  if (c ===pill || c.includes(pill)) return true;
  if ((pill ==='HSK 1' || pill ==='HSK 2') && c.includes('HSK 1–2')) return true;
  if ((pill ==='TOPIK 1' || pill ==='TOPIK 2') && c.includes('TOPIK 1–2')) return true;
  if ((pill ==='A1' || pill ==='A2') && c.includes('A1–A2')) return true;
  if ((pill ==='N2' || pill ==='N1') && c.includes('N2–N1')) return true;
  return false;
};
const filteredBooks =allBooks.filter((b) => {
  const matchLvl =matchesLevelPill(b.cefr,readerPrefs.cefrFilter);
  const matchTopic =readerPrefs.topicFilter ==='ALL' || resolveBookTopicTag(b) ===readerPrefs.topicFilter;
  return matchLvl && matchTopic;
});
const activeBook =filteredBooks.find((b) => b.id ===readerPrefs.activeBookId) || filteredBooks[0] || allBooks[0];
const chIdx =Math.min(
Math.max(0,Number(readerPrefs.activeChapterIdx) || 0),
Math.max(0,(activeBook?.chapters?.length || 1) - 1)
);
const chapter =activeBook?.chapters?.[chIdx] || activeBook?.chapters?.[0];
const modeSwitchGroup =el('div',{className:'tele-reader-mode-group',role:'tablist','aria-label':'Chế độ đọc sách' },[
el('button',{
type:'button',
className:`tele-reader-mode-btn ${readerPrefs.mode === 'bilingual_stack' ? 'active' : ''}`,
text:'📖 Song ngữ',
onClick:() => {
readerPrefs.mode ='bilingual_stack';
savePersistedPrefs();
render();
}
}),
el('button',{
type:'button',
className:`tele-reader-mode-btn tele-reader-split-mode-btn ${readerPrefs.mode === 'bilingual_split' ? 'active' : ''}`,
text:'▥ Song ngữ 2 cột',
onClick:() => {
readerPrefs.mode ='bilingual_split';
savePersistedPrefs();
render();
}
}),
el('button',{
type:'button',
className:`tele-reader-mode-btn ${readerPrefs.mode === 'english_only' ? 'active' : ''}`,
text:`📖 Nguyên bản (${langMeta.code})`,
onClick:() => {
readerPrefs.mode ='english_only';
revealedParagraphSet.clear();
savePersistedPrefs();
render();
}
})
]);
const typographyControls =el('div',{className:'tele-reader-typo-bar' },[
el('button',{
type:'button',
className:`outline-action-btn ${isReadingChapter ? 'active-tts' : ''}`,
text:isReadingChapter ? '⏹ Dừng đọc' :'🔊 Đọc cả chương',
onClick:() => {
if (isReadingChapter) {
stopChapterReadAloud();
render();
} else if (chapter?.paragraphs) {
playChapterReadAloud(chapter.paragraphs,0);
}
}
}),
el('button',{
type:'button',
className:'outline-action-btn',
title:'Chuyển truyện này sang Phòng Nghe chép & Shadowing 2 cột',
text:'✍️ Nghe chép truyện',
onClick:() => {
stopChapterReadAloud();
const bk = getActiveBook();
if (bk && typeof window !== 'undefined') {
window.dispatchEvent(new CustomEvent('tele:open-book-dictation', { detail: { book: bk, chapterIdx: readerPrefs.activeChapterIdx || 0 } }));
}
}
}),
el('button',{
type:'button',
className:'outline-action-btn',
title:'Đổi phông chữ Sách in Serif / Không chân Sans',
text:readerPrefs.serifFont ? 'Aa Serif' :'Aa Sans',
onClick:() => {
readerPrefs.serifFont =!readerPrefs.serifFont;
savePersistedPrefs();
render();
}
}),
el('button',{
type:'button',
className:'outline-action-btn',
title:'Giảm cỡ chữ',
text:'A−',
onClick:() => {
readerPrefs.fontSize =Math.max(14,(readerPrefs.fontSize || 17) - 1);
savePersistedPrefs();
render();
}
}),
el('span',{className:'tele-reader-sz-lbl',text:`${readerPrefs.fontSize || 17}px` }),
el('button',{
type:'button',
className:'outline-action-btn',
title:'Tăng cỡ chữ',
text:'A+',
onClick:() => {
readerPrefs.fontSize =Math.min(24,(readerPrefs.fontSize || 17) + 1);
savePersistedPrefs();
render();
}
}),
el('button',{
type:'button',
className:'emerald-action-btn',
text:'+ Nhập sách riêng',
onClick:openImportBookModal
})
]);
const toolbarCard =el('div',{className:'tele-reader-toolbar-card' },[
modeSwitchGroup,
typographyControls
]);
const cefrPills =el('div',{className:'tele-reader-cefr-strip' });
levelPillsByLang.forEach((lvl) => {
cefrPills.appendChild(
el('button',{
type:'button',
className:`tele-filter-pill ${readerPrefs.cefrFilter === lvl ? 'active' : ''}`,
text:lvl ==='ALL' ? 'Tất cả' :lvl,
onClick:() => {
readerPrefs.cefrFilter =lvl;
savePersistedPrefs();
render();
}
})
);
});
const shelfList =el('div',{className:'tele-bookshelf-list' });
filteredBooks.forEach((bk) => {
const isCurrent =bk.id ===activeBook?.id;
const card =el('div',{
className:`tele-book-shelf-item ${isCurrent ? 'active' : ''}`,
onClick:() => {
stopChapterReadAloud();
readerPrefs.activeBookId =bk.id;
readerPrefs.activeChapterIdx =readerPrefs.bookmarks?.[bk.id] || 0;
revealedParagraphSet.clear();
savePersistedPrefs();
render();
requestAnimationFrame(() => {
  const pageEl = container?.querySelector?.('.tele-reader-page-card');
  if (pageEl && (window.innerWidth || 1280) <= 960) {
    pageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
}
},[
el('div',{className:'tele-book-spine',style:`background:${bk.coverGradient};` },[
el('span',{text:bk.cefr })
]),
el('div',{className:'tele-book-shelf-meta' },[
el('strong',{className:'tele-book-shelf-title',text:bk.title }),
el('span',{className:'tele-book-shelf-vi',text:bk.titleVi }),
el('div',{className:'tele-book-shelf-tags' },[
el('span',{text:bk.genre }),
el('span',{text:`• ${bk.estMins} phút đọc` })
])
]),
bk.isCustom
? el('button',{
type:'button',
className:'tele-book-del-btn',
title:'Xóa sách tự thêm',
text:'✕',
onClick:async (ev) => {
ev.stopPropagation();
await root.TeleCore?.IDB?.idbDelete?.('custom_books',bk.id);
customBooks =customBooks.filter((x) => x.id !==bk.id);
if (readerPrefs.activeBookId ===bk.id) {
readerPrefs.activeBookId =BUILTIN_BOOKS[0].id;
readerPrefs.activeChapterIdx =0;
}
render();
}
})
:null
]);
shelfList.appendChild(card);
});
const topicPills =el('div',{className:'tele-reader-cefr-strip',style:'margin-top:6px;' },
TOPIC_TABS.map(([tk,tlbl]) =>
  el('button',{
    type:'button',
    className:`tele-filter-pill ${readerPrefs.topicFilter === tk ? 'active' : ''}`,
    style:'font-size:11.5px;padding:4px 9px;',
    text:tlbl,
    onClick:() => {
      readerPrefs.topicFilter =tk;
      savePersistedPrefs();
      render();
    }
  })
)
);
const leftShelfCol =el('aside',{className:'tele-reader-shelf-col' },[
el('div',{className:'tele-shelf-head' },[
el('strong',{text:`Thư viện ${curLangName} (${filteredBooks.length}/${allBooks.length} tác phẩm)` }),
cefrPills,
topicPills
]),
shelfList
]);
const chapterTabs =el('div',{className:'tele-chapter-tabs' });
if ((activeBook?.chapters?.length || 0) > 1) {
activeBook.chapters.forEach((ch,idx) => {
chapterTabs.appendChild(
el('button',{
type:'button',
className:`tele-filter-pill ${idx === chIdx ? 'active' : ''}`,
text:`Chương ${idx + 1}`,
onClick:() => {
stopChapterReadAloud();
readerPrefs.activeChapterIdx =idx;
readerPrefs.bookmarks ={...(readerPrefs.bookmarks || {}),[activeBook.id]:idx };
revealedParagraphSet.clear();
savePersistedPrefs();
render();
}
})
);
});
}
const isNarrowPhoneReader = typeof window !== 'undefined' && (window.innerWidth || 1280) < 768;
const effectiveReaderMode = (isNarrowPhoneReader && readerPrefs.mode === 'bilingual_split') ? 'bilingual_stack' : readerPrefs.mode;
const paragraphsContainer =el('div',{
className:`tele-book-paragraphs mode-${effectiveReaderMode} ${isNarrowPhoneReader ? 'is-mobile-interleaved' : ''} ${readerPrefs.serifFont ? 'font-serif-book' : ''}`,
style:`--book-font-size: ${isNarrowPhoneReader ? Math.max(16, Math.min(20, readerPrefs.fontSize || 16.5)) : (readerPrefs.fontSize || 17)}px;`
});
(chapter?.paragraphs || []).forEach((para,pIdx) => {
const pKey =`${activeBook.id}_${chIdx}_${pIdx}`;
const isPeekRevealed =revealedParagraphSet.has(pKey);
const showVi =readerPrefs.mode !=='english_only' || isPeekRevealed;
const enBlock =el('div',{className:'tele-para-en-col' },[
buildInteractiveEnglishParagraph(para.en, langMeta.ttsLang || studyLang, studyLang),
el('div',{className:'tele-para-actions' },[
el('button',{
type:'button',
className:`tele-para-mini-btn ${readingAloudIdx === pIdx && !isReadingChapter ? 'active' : ''}`,
'data-testid':`reader-listen-para-${pIdx}`,
title:'Nghe phát âm đoạn này bằng giọng Neural Phòng Thu',
text:'🔊 Nghe đoạn',
onClick:() => {
stopChapterReadAloud();
const nextParas = (chapter?.paragraphs || []).slice(pIdx + 1, pIdx + 2).map((x) => x?.en).filter(Boolean);
const resolvedLoc = resolveReaderTtsLocale(studyLang);
readingAloudIdx = pIdx;
render();
speakReaderUnified(para.en, {
  lang: resolvedLoc,
  mode: 'paragraph',
  nextTexts: nextParas,
  onEnd: () => {
    if (readingAloudIdx === pIdx && !isReadingChapter) {
      readingAloudIdx = -1;
      render();
    }
  }
});
}
}),
readerPrefs.mode ==='english_only' && para.vi
? el('button',{
type:'button',
className:`tele-para-mini-btn ${isPeekRevealed ? 'active' : ''}`,
text:isPeekRevealed ? '🙈 Ẩn dịch đoạn' :'👁 Xem nghĩa đoạn này',
onClick:() => {
if (isPeekRevealed) revealedParagraphSet.delete(pKey);
else revealedParagraphSet.add(pKey);
render();
}
})
:null
])
]);
const viBlock =showVi && para.vi
? el('div',{className:'tele-para-vi-col' },[
el('p',{className:'tele-book-vi-p',text:para.vi })
])
:null;
paragraphsContainer.appendChild(
el('article',{
className:`tele-book-para-row ${readingAloudIdx === pIdx ? 'is-speaking' : ''}`
},[enBlock,viBlock])
);
});
const pageCanvasCol =el('div',{className:'tele-reader-page-card' },[
el('header',{className:'tele-book-page-header' },[
el('div',{},[
el('div',{className:'tele-book-meta-badges' },[
el('span',{className:'pill-badge emerald',text:(studyLang === 'en' || studyLang === 'de') ? `CEFR ${activeBook.cefr}` : activeBook.cefr }),
el('span',{className:'pill-badge teal',text:activeBook.genre }),
el('span',{className:'tele-book-author-lbl',text:`Tác giả: ${activeBook.author}` })
]),
el('h2',{className:'tele-book-main-title',text:activeBook.title }),
readerPrefs.mode !=='english_only'
? el('p',{className:'tele-book-sub-vi',text:`${activeBook.titleVi} — ${chapter?.titleVi || ''}` })
:el('p',{className:'tele-book-sub-vi',text:`${chapter?.title || ''} • Chế độ Đọc Nguyên Bản ${curLangName} (Bấm vào từ bất kỳ để tra nghĩa sâu)` })
]),
chapterTabs.childNodes.length > 0 ? chapterTabs :null
]),
el('div',{className:'tele-book-tip-strip' },[
el('span',{
text:'💡 Mẹo đọc hiệu quả: Bấm 🔊 cuối từng câu để luyện nghe – nhại chuẩn bản xứ, hoặc bấm trực tiếp vào bất kỳ từ nào để mở Thẻ Từ Điển Chuyên Sâu.'
})
]),
Array.isArray(activeBook?.vocabNotes) && activeBook.vocabNotes.length > 0
  ? el('div',{className:'tele-book-vocab-notes-bar',style:'display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;margin-bottom:12px;border-radius:12px;background:var(--bg-elevated);border:1px solid var(--border);' },[
      el('strong',{style:'font-size:12px;color:var(--emerald);margin-right:4px;',text:'📌 Từ vựng trọng tâm:' }),
      ...activeBook.vocabNotes.map((vn) =>
        el('button',{
          type:'button',
          className:'tele-filter-pill',
          style:'display:inline-flex;align-items:center;gap:5px;font-size:12px;padding:4px 10px;',
          title:'Bấm để nghe phát âm & mở tra cứu chuyên sâu',
          onClick:(ev) => {
            ev.stopPropagation();
            stopChapterReadAloud();
            speakReaderUnified(vn.word, { lang: resolveReaderTtsLocale(studyLang), mode: 'word' });
            onWordClickLookup?.({
              word: vn.word,
              context: chapter?.paragraphs?.[0]?.en || vn.word,
              anchorRect: ev.currentTarget.getBoundingClientRect()
            });
          }
        },[
          el('strong',{text:`🔊 ${vn.word}` }),
          vn.reading ? el('span',{style:'opacity:0.75;font-size:11px;',text:`(${vn.reading})` }) : null,
          vn.vi && vn.vi !== 'Bấm để nghe & tra nghĩa sâu' ? el('span',{style:'color:var(--teal);font-weight:700;',text:`• ${vn.vi}` }) : null
        ])
      )
    ])
  : null,
paragraphsContainer
]);
const splitGrid =el('div',{className:'tele-reader-layout-grid' },[
leftShelfCol,
pageCanvasCol
]);
container.replaceChildren(toolbarCard,splitGrid);
}
async function mount(targetNode) {
container =targetNode;
await loadPersistedState();
render();
}
return {
mount,
render,
setCefrFilter:(lvl) => {
readerPrefs.cefrFilter =lvl || 'ALL';
savePersistedPrefs();
render();
},
stopAudio:stopChapterReadAloud
};
}
function createWebPageBilingualEngine({ safeSendMessage, onProgressToast } = {}) {
  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'KBD', 'SAMP',
    'SVG', 'CANVAS', 'VIDEO', 'AUDIO', 'IFRAME', 'OBJECT', 'EMBED',
    'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'BUTTON', 'NAV', 'HEAD', 'META', 'LINK', 'HEADER', 'FOOTER'
  ]);
  const TARGET_TAGS = new Set([
    'P', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6',
    'BLOCKQUOTE', 'TD', 'TH', 'FIGCAPTION', 'DT', 'DD', 'SUMMARY',
    'ARTICLE', 'SECTION', 'DIV', 'YT-FORMATTED-STRING', 'YTD-TEXT-INLINE-EXPANDER'
  ]);
  const BLOCK_CHILD_SELECTOR = 'p, li, h1, h2, h3, h4, h5, h6, blockquote, td, th, figcaption, dt, dd, summary, ul, ol, table, pre, yt-formatted-string';
  const EXCLUDED_ANCESTOR_SELECTOR = [
    '#halow-global-shadow-host',
    '#halow-media-shadow-host',
    '#tele-yt-studio-host',
    '.halow-bilingual-block',
    'nav',
    'header nav',
    '[role="navigation"]',
    '[role="menubar"]',
    '[role="menu"]',
    '[role="toolbar"]',
    '[aria-hidden="true"]',
    '[contenteditable="true"]',
    'code',
    'pre',
    '#movie_player',
    '.watch-video',
    '#masthead-container',
    'ytd-masthead',
    'ytd-mini-guide-renderer',
    'ytd-guide-renderer',
    '#chips-wrapper',
    '.tele-exam-section-card',
    '.quiz-stage-wrap'
  ].join(', ');

  let isActive = false;
  let activeRunId = 0;
  let targetLang = 'vi';
  let intersectionObs = null;
  let mutationObs = null;
  let mutationTimer = null;
  let healInterval = null;
  let spaNavHandler = null;

  const viewportQueue = [];
  const backgroundQueue = [];
  let queuedSet = new WeakSet();
  const elementSourceTextMap = new WeakMap();
  const healThrottleMap = new WeakMap();
  const pageMemCache = new Map();

  function hasLiveBilingualChild(element) {
    if (!element || !element.children) return false;
    for (let i = 0; i < element.children.length; i++) {
      if (element.children[i].classList?.contains('halow-bilingual-block')) return true;
    }
    return false;
  }
  let activeWorkers = 0;
  let totalDiscovered = 0;
  let totalCompleted = 0;

  function detectDarkText(element) {
    try {
      const color = getComputedStyle(element).color || '';
      const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!m) return true;
      const lum = Number(m[1]) * 0.299 + Number(m[2]) * 0.587 + Number(m[3]) * 0.114;
      return lum < 145;
    } catch {
      return true;
    }
  }

  function extractCleanOwnBlockText(element) {
    if (!element) return '';
    const clone = element.cloneNode(true);
    clone.querySelectorAll('.halow-bilingual-block, ul, ol, script, style, code, pre, svg, button, [aria-hidden="true"]').forEach((n) => n.remove());
    return (clone.innerText || clone.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function isQuizOrInteractiveControl(node) {
    if (!node || !node.querySelector) return false;
    if (node.tagName === 'LABEL') return true;
    if (node.querySelector('input[type="radio"], input[type="checkbox"], input[type="text"], select, textarea')) return true;
    return false;
  }

  function isElementTranslatable(node) {
    if (!node || node.nodeType !== 1) return false;
    const tag = node.tagName;
    const isDescExpander = node.id === 'description-inline-expander';
    if (!TARGET_TAGS.has(tag) && !isDescExpander) return false;
    if (node.getAttribute('data-halow-bilingual-skip') === '1') return false;
    if (node.getAttribute('data-halow-bilingual-done') === '1' && hasLiveBilingualChild(node)) return false;
    if (queuedSet.has(node) && (node.getAttribute('data-halow-bilingual-done') !== '1' || hasLiveBilingualChild(node))) return false;
    if (node.classList.contains('halow-bilingual-block')) return false;
    if (node.closest(EXCLUDED_ANCESTOR_SELECTOR)) return false;
    if (isQuizOrInteractiveControl(node)) return false;

    try {
      const style = getComputedStyle(node);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
        return false;
      }
    } catch {}

    // Special handling for YouTube rich text blocks (comments, descriptions, community posts)
    if (tag === 'YT-FORMATTED-STRING') {
      const id = node.id || '';
      const isCommentOrDesc =
        id === 'content-text' ||
        id === 'description-text' ||
        node.closest('#description-inline-expander, ytd-comment-view-model, ytd-comment-renderer, ytd-backstage-post-renderer');
      if (!isCommentOrDesc && (node.textContent || '').trim().length < 28) {
        return false;
      }
      if (node.parentElement?.closest('yt-formatted-string, #description-inline-expander[data-halow-bilingual-done="1"]')) {
        return false;
      }
    } else if (isDescExpander || tag === 'YTD-TEXT-INLINE-EXPANDER') {
      if (node.querySelector('yt-formatted-string#content-text')) return false;
    } else if (tag === 'DIV' || tag === 'SECTION' || tag === 'ARTICLE') {
      // Accept leaf text containers (including multi-span/rich-text divs in articles, descriptions & comments)
      // while skipping layout wrappers that contain inner block paragraphs or sub-divs with substantial text
      if (node.querySelector(BLOCK_CHILD_SELECTOR)) return false;
      const childBlockDiv = Array.from(node.children).some((ch) => {
        if (ch.classList?.contains('halow-bilingual-block')) return false;
        if (ch.tagName === 'DIV' || ch.tagName === 'SECTION' || ch.tagName === 'ARTICLE') {
          return (ch.textContent || '').trim().length >= 12;
        }
        return false;
      });
      if (childBlockDiv) return false;
    } else if (tag === 'LI') {
      if (node.querySelector('p, h1, h2, h3, h4, h5, h6, blockquote')) return false;
    } else if (tag === 'TD' || tag === 'TH') {
      if (node.querySelector('p, li, div, table')) return false;
    }

    const text = extractCleanOwnBlockText(node);
    const minLen = (tag === 'DIV' || tag === 'SECTION' || tag === 'ARTICLE' || tag === 'YT-FORMATTED-STRING') ? 14 : 4;
    if (text.length < minLen || text.length > 4200) return false;
    if ((tag === 'DIV' || tag === 'SPAN') && text.split(/\s+/).length < 3 && !/[\u3040-\u9fff]/.test(text)) {
      return false;
    }
    if (!/[\p{L}]{2,}/u.test(text)) return false;
    if (/^https?:\/\/\S+$/i.test(text)) return false;
    if (/^(\d+\s*(views|lượt xem|likes|comments|bình luận|subscribers|followers|ago|trước)|reply|phản hồi|show more|ẩn bớt|chia sẻ|share|save|lưu)$/i.test(text)) {
      return false;
    }
    return true;
  }

  function scanRootWithTreeWalker(rootNode) {
    if (!rootNode || typeof document === 'undefined') return [];
    const discovered = [];
    if (rootNode.nodeType === 1 && isElementTranslatable(rootNode)) {
      discovered.push(rootNode);
      if (rootNode.id === 'description-inline-expander' || rootNode.tagName === 'YT-FORMATTED-STRING') {
        return discovered;
      }
    }
    const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_ELEMENT, {
      acceptNode(node) {
        if (SKIP_TAGS.has(node.tagName)) return NodeFilter.FILTER_REJECT;
        if (
          node.id === 'halow-global-shadow-host' ||
          node.id === 'halow-media-shadow-host' ||
          node.id === 'tele-yt-studio-host' ||
          node.classList?.contains('halow-bilingual-block') ||
          node.getAttribute?.('aria-hidden') === 'true' ||
          node.getAttribute?.('role') === 'navigation'
        ) {
          return NodeFilter.FILTER_REJECT;
        }
        if (isElementTranslatable(node)) {
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_SKIP;
      }
    });

    let cur;
    while ((cur = walker.nextNode())) {
      // Avoid translating a child if an accepted ancestor in `discovered` already encloses it
      if (cur.parentElement?.closest('[data-halow-bilingual-done="1"]')) continue;
      if (discovered.some((anc) => anc !== cur && anc.contains(cur))) continue;
      discovered.push(cur);
    }
    return discovered;
  }

  function injectTranslationIntoBlock(element, translatedStr, originalStr) {
    if (!element || !element.isConnected) return false;
    if (hasLiveBilingualChild(element)) return true;
    const cleanTrans = String(translatedStr || '').replace(/\[\[#?TL_\d+#?\]\]/gi, '').trim();
    if (!cleanTrans || cleanTrans.toLowerCase() === String(originalStr || '').trim().toLowerCase()) {
      element.setAttribute('data-halow-bilingual-skip', '1');
      return false;
    }
    const surfaceClass = detectDarkText(element) ? 'halow-bilingual-on-light' : 'halow-bilingual-on-dark';
    const isHeading = /^H[1-6]$/.test(element.tagName);
    const span = el('span', {
      className: `halow-bilingual-block ${surfaceClass}${isHeading ? ' halow-bilingual-heading' : ''}`,
      text: cleanTrans
    });
    if (originalStr) elementSourceTextMap.set(element, originalStr);
    element.setAttribute('data-halow-bilingual-done', '1');
    const nestedList = element.tagName === 'LI' ? element.querySelector(':scope > ul, :scope > ol') : null;
    if (nestedList) {
      element.insertBefore(span, nestedList);
    } else {
      element.appendChild(span);
    }
    return true;
  }

  function allowElementSelfHeal(element) {
    const now = Date.now();
    const rec = healThrottleMap.get(element);
    if (!rec || now - rec.windowStart > 2000) {
      healThrottleMap.set(element, { windowStart: now, count: 1 });
      return true;
    }
    if (rec.count < 6) {
      rec.count += 1;
      return true;
    }
    return false;
  }

  function healElementFromCache(element, runId) {
    if (!isActive || runId !== activeRunId || !element || !element.isConnected) return false;
    if (hasLiveBilingualChild(element)) return true;
    if (!allowElementSelfHeal(element)) return false;

    const liveText = extractCleanOwnBlockText(element);
    const prevText = elementSourceTextMap.get(element) || '';
    const candidateText = (liveText && pageMemCache.has(`${targetLang}::${liveText}`))
      ? liveText
      : (prevText && (!liveText || liveText === prevText) ? prevText : liveText);

    if (candidateText) {
      const cached = pageMemCache.get(`${targetLang}::${candidateText}`);
      if (cached) {
        return injectTranslationIntoBlock(element, cached, candidateText);
      }
    }

    element.removeAttribute('data-halow-bilingual-done');
    queuedSet.delete(element);
    if (isElementTranslatable(element)) {
      registerDiscoveredElements([element], runId);
    }
    return false;
  }

  function sweepAndHealTranslatedBlocks(runId) {
    if (!isActive || runId !== activeRunId || typeof document === 'undefined') return;
    const marked = document.querySelectorAll('[data-halow-bilingual-done="1"]');
    for (let i = 0; i < marked.length; i++) {
      const node = marked[i];
      if (!hasLiveBilingualChild(node)) {
        healElementFromCache(node, runId);
      }
    }
  }

  async function translateBatchWithRetry(texts, tl, runId, maxAttempts = 3) {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      if (!isActive || runId !== activeRunId) return null;
      try {
        const resp = await safeSendMessage?.({
          type: 'TRANSLATE_BATCH',
          texts,
          targetLang: tl
        });
        if (resp?.ok && Array.isArray(resp.translations) && resp.translations.length === texts.length) {
          return resp.translations;
        }
      } catch {}
      const backoffMs = 350 * Math.pow(2, attempt);
      await new Promise((r) => setTimeout(r, backoffMs));
    }
    return null;
  }

  function dequeueNextBatch(batchSize = 10) {
    const batch = [];
    const pickFrom = (arr) => {
      while (arr.length > 0 && batch.length < batchSize) {
        const item = arr.shift();
        if (!item?.el || !item.el.isConnected) continue;
        if (item.el.getAttribute('data-halow-bilingual-done') === '1' && hasLiveBilingualChild(item.el)) continue;
        batch.push(item);
      }
    };
    pickFrom(viewportQueue);
    if (batch.length < batchSize) pickFrom(backgroundQueue);
    return batch;
  }

  async function pumpQueueWorkers(runId) {
    const MAX_CONCURRENT = 3;
    while (isActive && runId === activeRunId && activeWorkers < MAX_CONCURRENT) {
      const nextBatch = dequeueNextBatch(10);
      if (nextBatch.length === 0) break;
      activeWorkers += 1;
      (async (batchItems) => {
        try {
          const toTranslate = [];
          const pendingItems = [];
          for (const it of batchItems) {
            const cached = pageMemCache.get(`${targetLang}::${it.text}`);
            if (cached) {
              injectTranslationIntoBlock(it.el, cached, it.text);
              totalCompleted += 1;
            } else {
              toTranslate.push(it.text);
              pendingItems.push(it);
            }
          }
          if (toTranslate.length > 0) {
            const translations = await translateBatchWithRetry(toTranslate, targetLang, runId, 3);
            if (!isActive || runId !== activeRunId) return;
            if (Array.isArray(translations)) {
              pendingItems.forEach((it, idx) => {
                const tr = String(translations[idx] || '').trim();
                if (tr) pageMemCache.set(`${targetLang}::${it.text}`, tr);
                injectTranslationIntoBlock(it.el, tr, it.text);
                totalCompleted += 1;
              });
            }
          }
          if (isActive && runId === activeRunId && totalDiscovered > 0 && totalCompleted === totalDiscovered) {
            onProgressToast?.({
              title: 'Đã dịch song ngữ toàn trang',
              message: `Hoàn tất ${totalCompleted} đoạn văn bản • Tự dịch tiếp khi bạn cuộn trang`,
              badge: 'DONE',
              tone: 'emerald'
            });
          }
        } finally {
          activeWorkers = Math.max(0, activeWorkers - 1);
          if (isActive && runId === activeRunId && (viewportQueue.length > 0 || backgroundQueue.length > 0)) {
            pumpQueueWorkers(runId);
          }
        }
      })(nextBatch);
    }
  }

  function registerDiscoveredElements(elements, runId) {
    if (!elements.length || !isActive || runId !== activeRunId) return 0;
    let added = 0;
    const winH = typeof window !== 'undefined' ? window.innerHeight || 800 : 800;

    for (const elem of elements) {
      if (elem.getAttribute('data-halow-bilingual-skip') === '1') continue;
      if (elem.getAttribute('data-halow-bilingual-done') === '1' && hasLiveBilingualChild(elem)) continue;
      if (queuedSet.has(elem) && hasLiveBilingualChild(elem)) continue;
      const text = extractCleanOwnBlockText(elem);
      if (!text || text.length < 4) continue;
      queuedSet.add(elem);

      // 0ms Instant Cache Hit (Zero API Call on SPA re-render or toggle re-enable)
      const instantCached = pageMemCache.get(`${targetLang}::${text}`);
      if (instantCached) {
        injectTranslationIntoBlock(elem, instantCached, text);
        totalDiscovered += 1;
        totalCompleted += 1;
        continue;
      }

      const item = { el: elem, text };
      totalDiscovered += 1;
      added += 1;

      let inInitialViewport = false;
      try {
        const r = elem.getBoundingClientRect();
        inInitialViewport = r.bottom >= -260 && r.top <= winH + 520;
      } catch {}

      if (inInitialViewport) {
        viewportQueue.push(item);
      } else {
        backgroundQueue.push(item);
        intersectionObs?.observe(elem);
      }
    }
    if (added > 0) {
      pumpQueueWorkers(runId);
    }
    return added;
  }

  async function start(tl = 'vi') {
    stop(false);
    isActive = true;
    activeRunId += 1;
    const runId = activeRunId;
    targetLang = tl || 'vi';
    totalDiscovered = 0;
    totalCompleted = 0;

    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObs = new IntersectionObserver(
        (entries) => {
          if (!isActive || runId !== activeRunId) return;
          let promoted = false;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const targetEl = entry.target;
            intersectionObs?.unobserve(targetEl);
            const idx = backgroundQueue.findIndex((x) => x.el === targetEl);
            if (idx >= 0) {
              const [picked] = backgroundQueue.splice(idx, 1);
              viewportQueue.push(picked);
              promoted = true;
            }
          }
          if (promoted) pumpQueueWorkers(runId);
        },
        { rootMargin: '520px 0px 520px 0px', threshold: 0.01 }
      );
    }

    const initialElements = scanRootWithTreeWalker(document.body);
    if (initialElements.length === 0) {
      stop(false);
      return { ok: false, count: 0, error: 'Không tìm thấy đoạn văn bản phù hợp trên trang.' };
    }

    registerDiscoveredElements(initialElements, runId);

    if (typeof MutationObserver !== 'undefined' && document.body) {
      const pendingMutatedRoots = new Set();
      mutationObs = new MutationObserver((mutations) => {
        if (!isActive || runId !== activeRunId) return;
        for (const m of mutations) {
          if (m.type === 'childList') {
            const targetEl = m.target?.nodeType === 1 ? m.target : null;

            // Self-Healing in 0ms if SPA framework removed `.halow-bilingual-block` from a translated block
            if (m.removedNodes && m.removedNodes.length > 0 && targetEl && targetEl.isConnected) {
              let lostBilingualChild = targetEl.getAttribute('data-halow-bilingual-done') === '1' && !hasLiveBilingualChild(targetEl);
              if (!lostBilingualChild) {
                for (const rem of m.removedNodes) {
                  if (rem.nodeType === 1 && (rem.classList?.contains('halow-bilingual-block') || rem.querySelector?.('.halow-bilingual-block'))) {
                    lostBilingualChild = true;
                    break;
                  }
                }
              }
              if (lostBilingualChild && targetEl.getAttribute('data-halow-bilingual-done') === '1') {
                healElementFromCache(targetEl, runId);
              }
            }

            for (const added of m.addedNodes) {
              if (added.nodeType === 1) {
                if (
                  added.classList?.contains('halow-bilingual-block') ||
                  added.id === 'halow-global-shadow-host' ||
                  added.id === 'halow-media-shadow-host' ||
                  added.closest?.('.halow-bilingual-block')
                ) {
                  continue;
                }
                pendingMutatedRoots.add(added);
              } else if (added.nodeType === 3 && targetEl && !targetEl.closest?.('.halow-bilingual-block')) {
                if (targetEl.getAttribute('data-halow-bilingual-done') === '1' && !hasLiveBilingualChild(targetEl)) {
                  healElementFromCache(targetEl, runId);
                } else {
                  pendingMutatedRoots.add(targetEl);
                }
              }
            }
          }
        }
        if (pendingMutatedRoots.size === 0) return;
        clearTimeout(mutationTimer);
        mutationTimer = setTimeout(() => {
          if (!isActive || runId !== activeRunId) return;
          sweepAndHealTranslatedBlocks(runId);
          const roots = Array.from(pendingMutatedRoots);
          pendingMutatedRoots.clear();
          const fresh = [];
          for (const r of roots) {
            if (r.isConnected) fresh.push(...scanRootWithTreeWalker(r));
          }
          if (fresh.length > 0) registerDiscoveredElements(fresh, runId);
        }, 200);
      });
      mutationObs.observe(document.body, { childList: true, subtree: true });
    }

    // Lightweight periodic self-healing sweep for aggressive Virtual-DOM exam timers (e.g. yourhomework.net)
    healInterval = setInterval(() => {
      if (!isActive || runId !== activeRunId) return;
      if (typeof document !== 'undefined' && !document.hidden) {
        sweepAndHealTranslatedBlocks(runId);
      }
    }, 1000);

    spaNavHandler = () => {
      if (!isActive || runId !== activeRunId) return;
      setTimeout(() => {
        if (!isActive || runId !== activeRunId || !document.body) return;
        sweepAndHealTranslatedBlocks(runId);
        const fresh = scanRootWithTreeWalker(document.body);
        if (fresh.length > 0) registerDiscoveredElements(fresh, runId);
      }, 650);
    };
    window.addEventListener('yt-navigate-finish', spaNavHandler);
    window.addEventListener('popstate', spaNavHandler);

    return { ok: true, translated: true, count: initialElements.length };
  }

  function stop(removeDomBlocks = true) {
    isActive = false;
    activeRunId += 1;
    clearTimeout(mutationTimer);
    if (healInterval) {
      clearInterval(healInterval);
      healInterval = null;
    }
    try { intersectionObs?.disconnect(); } catch {}
    try { mutationObs?.disconnect(); } catch {}
    if (spaNavHandler) {
      window.removeEventListener('yt-navigate-finish', spaNavHandler);
      window.removeEventListener('popstate', spaNavHandler);
      spaNavHandler = null;
    }
    intersectionObs = null;
    mutationObs = null;
    viewportQueue.length = 0;
    backgroundQueue.length = 0;
    queuedSet = new WeakSet();
    activeWorkers = 0;

    if (removeDomBlocks && typeof document !== 'undefined') {
      document.querySelectorAll('.halow-bilingual-block').forEach((n) => n.remove());
      document.querySelectorAll('[data-halow-bilingual-done], [data-halow-bilingual-skip]').forEach((n) => {
        n.removeAttribute('data-halow-bilingual-done');
        n.removeAttribute('data-halow-bilingual-skip');
      });
    }
  }

  return {
    start,
    stop,
    isActive: () => isActive,
    getStats: () => ({ discovered: totalDiscovered, completed: totalCompleted })
  };
}

root.TeleCore.BilingualReader = {
  BUILTIN_BOOKS,
  createBilingualReaderController,
  createWebPageBilingualEngine
};
})();
