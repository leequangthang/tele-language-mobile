/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :window;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__VIDEO_RECOMMENDER_LOADED__) return;
root.TeleCore.__VIDEO_RECOMMENDER_LOADED__ =true;
const EXPLORE_VIDEO_CATALOG =[
  {
    "videoId": "sJ7sRSK2in4",
    "title": "Talking about daily routines — Real Easy English",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 342,
    "durationLabel": "05:42",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt",
      "toeic"
    ],
    "speechWpm": 108,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Hội thoại đời thường cực dễ nghe về thói quen sinh hoạt, bữa sáng và nhịp sống hàng ngày.",
    "previewPhrases": [
      "daily routine",
      "usually have",
      "on the go"
    ],
    "url": "https://www.youtube.com/watch?v=sJ7sRSK2in4",
    "thumbnail": "https://i.ytimg.com/vi/sJ7sRSK2in4/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "I_tRSrPru94",
    "title": "How to introduce yourself — Easy English Ep 1",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 158,
    "durationLabel": "02:38",
    "levelDeck": "A1_A2",
    "cefr": "A1",
    "cefrBand": "A1",
    "tracks": [
      "communicative",
      "toeic",
      "thpt"
    ],
    "speechWpm": 102,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Mẫu câu chào hỏi, giới thiệu tên tuổi và làm quen tự nhiên khi mới gặp lần đầu.",
    "previewPhrases": [
      "nice to meet you",
      "where are you from",
      "first time"
    ],
    "url": "https://www.youtube.com/watch?v=I_tRSrPru94",
    "thumbnail": "https://i.ytimg.com/vi/I_tRSrPru94/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "bq6GBbh3uhU",
    "title": "What do you do every day? — Easy English Ep 4",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 297,
    "durationLabel": "04:57",
    "levelDeck": "A1_A2",
    "cefr": "A1",
    "cefrBand": "A1",
    "tracks": [
      "communicative",
      "thpt"
    ],
    "speechWpm": 105,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Các động từ cơ bản miêu tả lịch sinh hoạt từ sáng đến tối bằng thì hiện tại đơn.",
    "previewPhrases": [
      "wake up early",
      "get dressed",
      "go to work"
    ],
    "url": "https://www.youtube.com/watch?v=bq6GBbh3uhU",
    "thumbnail": "https://i.ytimg.com/vi/bq6GBbh3uhU/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "kTf0V4HyFtM",
    "title": "What did you do last weekend? — Easy English Ep 13",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 293,
    "durationLabel": "04:53",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt"
    ],
    "speechWpm": 108,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Cách kể lại hoạt động cuối tuần tự nhiên bằng thì quá khứ đơn trong giao tiếp.",
    "previewPhrases": [
      "last weekend",
      "hang out with",
      "have a great time"
    ],
    "url": "https://www.youtube.com/watch?v=kTf0V4HyFtM",
    "thumbnail": "https://i.ytimg.com/vi/kTf0V4HyFtM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "x72gP4HrU58",
    "title": "Talking about family — Real Easy English",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 350,
    "durationLabel": "05:50",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 110,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Trò chuyện gần gũi về các thành viên trong gia đình và cách so sánh tính cách.",
    "previewPhrases": [
      "close family",
      "get along with",
      "look like"
    ],
    "url": "https://www.youtube.com/watch?v=x72gP4HrU58",
    "thumbnail": "https://i.ytimg.com/vi/x72gP4HrU58/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "M_HGq2smydM",
    "title": "Talking about brothers and sisters (Siblings)",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 266,
    "durationLabel": "04:26",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt"
    ],
    "speechWpm": 110,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Từ vựng tự nhiên khi kể về anh chị em ruột, thứ tự sinh và kỷ niệm tuổi thơ.",
    "previewPhrases": [
      "older brother",
      "younger sister",
      "grow up together"
    ],
    "url": "https://www.youtube.com/watch?v=M_HGq2smydM",
    "thumbnail": "https://i.ytimg.com/vi/M_HGq2smydM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "W_yFHgHafKM",
    "title": "How to talk about your family tree in English",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 353,
    "durationLabel": "05:53",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 112,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Mở rộng vốn từ về đại gia đình: ông bà, cô dì chú bác, anh chị em họ và nguồn cội.",
    "previewPhrases": [
      "extended family",
      "family tree",
      "relatives"
    ],
    "url": "https://www.youtube.com/watch?v=W_yFHgHafKM",
    "thumbnail": "https://i.ytimg.com/vi/W_yFHgHafKM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "DjA3naFOTvc",
    "title": "Talking about school & favourite subjects",
    "channel": "BBC Learning English",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 326,
    "durationLabel": "05:26",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 112,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Cách nói về trường lớp, môn học yêu thích và kỷ niệm thời đi học.",
    "previewPhrases": [
      "favourite subject",
      "good at",
      "take exams"
    ],
    "url": "https://www.youtube.com/watch?v=DjA3naFOTvc",
    "thumbnail": "https://i.ytimg.com/vi/DjA3naFOTvc/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "4C4wlOAscvY",
    "title": "Talking about favourite foods — Real Easy English",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 344,
    "durationLabel": "05:44",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt",
      "toeic"
    ],
    "speechWpm": 109,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Từ vựng về món ăn yêu thích, tần suất ăn uống và thói quen nấu nướng.",
    "previewPhrases": [
      "home-cooked meal",
      "eat out",
      "spicy food"
    ],
    "url": "https://www.youtube.com/watch?v=4C4wlOAscvY",
    "thumbnail": "https://i.ytimg.com/vi/4C4wlOAscvY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "_5x_h23rXWE",
    "title": "Talking about lunch & midday meals",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 343,
    "durationLabel": "05:43",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "toeic"
    ],
    "speechWpm": 110,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Hội thoại nhẹ nhàng về bữa trưa văn phòng, đồ ăn mang theo và món ăn nhanh.",
    "previewPhrases": [
      "packed lunch",
      "leftovers",
      "grab a bite"
    ],
    "url": "https://www.youtube.com/watch?v=_5x_h23rXWE",
    "thumbnail": "https://i.ytimg.com/vi/_5x_h23rXWE/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "P3jsDVjil2o",
    "title": "Our favourite sweet foods & desserts",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 397,
    "durationLabel": "06:37",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "ielts"
    ],
    "speechWpm": 112,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Học cụm từ thú vị như 'have a sweet tooth' khi trò chuyện về món tráng miệng.",
    "previewPhrases": [
      "sweet tooth",
      "treat yourself",
      "chocolate lover"
    ],
    "url": "https://www.youtube.com/watch?v=P3jsDVjil2o",
    "thumbnail": "https://i.ytimg.com/vi/P3jsDVjil2o/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "KLf25wR7bNQ",
    "title": "How do you take your tea? British habits",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 433,
    "durationLabel": "07:13",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "ielts"
    ],
    "speechWpm": 114,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Văn hóa thưởng trà tại Anh và các cụm từ mời đồ uống lịch sự hàng ngày.",
    "previewPhrases": [
      "put the kettle on",
      "a cuppa",
      "herbal tea"
    ],
    "url": "https://www.youtube.com/watch?v=KLf25wR7bNQ",
    "thumbnail": "https://i.ytimg.com/vi/KLf25wR7bNQ/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "lHZCWPdQr80",
    "title": "Talking about housemates & sharing a flat",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 348,
    "durationLabel": "05:48",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "ielts",
      "toeic"
    ],
    "speechWpm": 113,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Từ vựng về thuê nhà, sống cùng bạn trọ và phân chia việc nhà hài hòa.",
    "previewPhrases": [
      "share a flat",
      "split the bills",
      "do the dishes"
    ],
    "url": "https://www.youtube.com/watch?v=lHZCWPdQr80",
    "thumbnail": "https://i.ytimg.com/vi/lHZCWPdQr80/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "z0qA_5vDl0g",
    "title": "Are you a tidy or messy person?",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 328,
    "durationLabel": "05:28",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt"
    ],
    "speechWpm": 112,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Cách miêu tả không gian sống gọn gàng hay bừa bộn và thói quen dọn phòng.",
    "previewPhrases": [
      "tidy up",
      "to-do list",
      "cluttered"
    ],
    "url": "https://www.youtube.com/watch?v=z0qA_5vDl0g",
    "thumbnail": "https://i.ytimg.com/vi/z0qA_5vDl0g/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "0UIcwcYrPek",
    "title": "Talking about pets & favourite animals",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 291,
    "durationLabel": "04:51",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 110,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Trò chuyện tự nhiên về thú cưng trong gia đình và cách chăm sóc vật nuôi.",
    "previewPhrases": [
      "look after",
      "take for a walk",
      "loyal companion"
    ],
    "url": "https://www.youtube.com/watch?v=0UIcwcYrPek",
    "thumbnail": "https://i.ytimg.com/vi/0UIcwcYrPek/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "QBddNulwhKo",
    "title": "Talking about the four seasons",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 325,
    "durationLabel": "05:25",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 111,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Miêu tả thời tiết bốn mùa trong năm và cảm nhận khi giao mùa.",
    "previewPhrases": [
      "changing seasons",
      "chilly weather",
      "sunny spells"
    ],
    "url": "https://www.youtube.com/watch?v=QBddNulwhKo",
    "thumbnail": "https://i.ytimg.com/vi/QBddNulwhKo/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "UcfT3qOhyF0",
    "title": "I love autumn! Cosy weather conversations",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 413,
    "durationLabel": "06:53",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "ielts"
    ],
    "speechWpm": 113,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Từ vựng giàu hình ảnh về mùa thu, lá vàng rơi và không khí ấm cúng.",
    "previewPhrases": [
      "crunchy leaves",
      "cosy fireplace",
      "wrap up warm"
    ],
    "url": "https://www.youtube.com/watch?v=UcfT3qOhyF0",
    "thumbnail": "https://i.ytimg.com/vi/UcfT3qOhyF0/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "vx_r_9Z7DrY",
    "title": "What are you doing this summer?",
    "channel": "BBC Learning English",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 337,
    "durationLabel": "05:37",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt",
      "toeic"
    ],
    "speechWpm": 112,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Cách nói về dự định kỳ nghỉ mùa hè và các hoạt động ngoài trời.",
    "previewPhrases": [
      "summer holiday",
      "look forward to",
      "by the sea"
    ],
    "url": "https://www.youtube.com/watch?v=vx_r_9Z7DrY",
    "thumbnail": "https://i.ytimg.com/vi/vx_r_9Z7DrY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "lrTRNbC3BDQ",
    "title": "Talking about weekend plans",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 284,
    "durationLabel": "04:44",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "toeic",
      "thpt"
    ],
    "speechWpm": 111,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Lên lịch hẹn cuối tuần và cách diễn đạt mức độ chắc chắn của kế hoạch.",
    "previewPhrases": [
      "weekend plans",
      "catch up with",
      "take it easy"
    ],
    "url": "https://www.youtube.com/watch?v=lrTRNbC3BDQ",
    "thumbnail": "https://i.ytimg.com/vi/lrTRNbC3BDQ/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "S7mfygW40Cs",
    "title": "Talking about days out & leisure trips",
    "channel": "BBC Learning English",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 363,
    "durationLabel": "06:03",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "toeic",
      "ielts"
    ],
    "speechWpm": 113,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Kể về những chuyến đi chơi trong ngày, dã ngoại và khám phá quanh thành phố.",
    "previewPhrases": [
      "day out",
      "pack a picnic",
      "scenic spot"
    ],
    "url": "https://www.youtube.com/watch?v=S7mfygW40Cs",
    "thumbnail": "https://i.ytimg.com/vi/S7mfygW40Cs/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "JgB6-RWnV9M",
    "title": "Talking about travel & journey to work",
    "channel": "BBC Learning English",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 302,
    "durationLabel": "05:02",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "toeic",
      "thpt"
    ],
    "speechWpm": 112,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Phân biệt trip và journey, cách nói về phương tiện đi học và đi làm mỗi ngày.",
    "previewPhrases": [
      "commute to work",
      "rush hour",
      "by train"
    ],
    "url": "https://www.youtube.com/watch?v=JgB6-RWnV9M",
    "thumbnail": "https://i.ytimg.com/vi/JgB6-RWnV9M/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "Fxi4uYmCrPo",
    "title": "Talking about public transport",
    "channel": "BBC Learning English",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 338,
    "durationLabel": "05:38",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "toeic",
      "thpt"
    ],
    "speechWpm": 114,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Từ vựng thiết yếu khi đi xe buýt, tàu điện ngầm và hỏi đường nơi công cộng.",
    "previewPhrases": [
      "get on the bus",
      "public transport",
      "on time"
    ],
    "url": "https://www.youtube.com/watch?v=Fxi4uYmCrPo",
    "thumbnail": "https://i.ytimg.com/vi/Fxi4uYmCrPo/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "MyWav72LcRg",
    "title": "Talking about visiting new places",
    "channel": "BBC Learning English",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 296,
    "durationLabel": "04:56",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "ielts",
      "toeic"
    ],
    "speechWpm": 112,
    "a2b1CoveragePct": 96,
    "accent": "British / Global Clear",
    "summaryVi": "Chia sẻ sở thích du lịch biển, vùng quê yên bình hay thành phố sôi động.",
    "previewPhrases": [
      "city break",
      "tourist attraction",
      "explore"
    ],
    "url": "https://www.youtube.com/watch?v=MyWav72LcRg",
    "thumbnail": "https://i.ytimg.com/vi/MyWav72LcRg/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "WR9_nsLyaEY",
    "title": "Let's Learn English Lesson 1: Welcome!",
    "channel": "VOA Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 231,
    "durationLabel": "03:51",
    "levelDeck": "A1_A2",
    "cefr": "A1",
    "cefrBand": "A1",
    "tracks": [
      "communicative",
      "toeic"
    ],
    "speechWpm": 98,
    "a2b1CoveragePct": 96,
    "accent": "American Clear",
    "summaryVi": "Hội thoại tiếng Anh Mỹ chậm rãi, rõ từng chữ dành cho người mới bắt đầu.",
    "previewPhrases": [
      "nice to meet you",
      "new apartment",
      "welcome"
    ],
    "url": "https://www.youtube.com/watch?v=WR9_nsLyaEY",
    "thumbnail": "https://i.ytimg.com/vi/WR9_nsLyaEY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "1-U7o9xjWQc",
    "title": "Let's Learn English Lesson 2: Hello, I'm Anna!",
    "channel": "VOA Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 240,
    "durationLabel": "04:00",
    "levelDeck": "A1_A2",
    "cefr": "A1",
    "cefrBand": "A1",
    "tracks": [
      "communicative",
      "toeic"
    ],
    "speechWpm": 100,
    "a2b1CoveragePct": 96,
    "accent": "American Clear",
    "summaryVi": "Luyện nghe nói câu ngắn hỏi thăm nơi ở và công việc bằng giọng Mỹ chuẩn.",
    "previewPhrases": [
      "live in",
      "work at",
      "over there"
    ],
    "url": "https://www.youtube.com/watch?v=1-U7o9xjWQc",
    "thumbnail": "https://i.ytimg.com/vi/1-U7o9xjWQc/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "IEA9LMy-N3M",
    "title": "Let's Learn English Lesson 3: I'm Here!",
    "channel": "VOA Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 301,
    "durationLabel": "05:01",
    "levelDeck": "A1_A2",
    "cefr": "A1",
    "cefrBand": "A1",
    "tracks": [
      "communicative",
      "toeic"
    ],
    "speechWpm": 102,
    "a2b1CoveragePct": 96,
    "accent": "American Clear",
    "summaryVi": "Gọi điện hẹn gặp bạn bè và chỉ vị trí đơn giản ngoài đời thực.",
    "previewPhrases": [
      "right here",
      "on my way",
      "meet up"
    ],
    "url": "https://www.youtube.com/watch?v=IEA9LMy-N3M",
    "thumbnail": "https://i.ytimg.com/vi/IEA9LMy-N3M/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "Z5PF-vJdUdc",
    "title": "Let's Learn English Lesson 4: What is it?",
    "channel": "VOA Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 322,
    "durationLabel": "05:22",
    "levelDeck": "A1_A2",
    "cefr": "A1",
    "cefrBand": "A1",
    "tracks": [
      "communicative",
      "thpt"
    ],
    "speechWpm": 104,
    "a2b1CoveragePct": 96,
    "accent": "American Clear",
    "summaryVi": "Từ vựng về các vật dụng cá nhân mang theo hàng ngày tại quán cà phê.",
    "previewPhrases": [
      "in my bag",
      "coffee shop",
      "borrow"
    ],
    "url": "https://www.youtube.com/watch?v=Z5PF-vJdUdc",
    "thumbnail": "https://i.ytimg.com/vi/Z5PF-vJdUdc/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "Ka33lX-kbMg",
    "title": "Let's Learn English Lesson 7: What Are You Doing?",
    "channel": "VOA Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 474,
    "durationLabel": "07:54",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "toeic",
      "thpt"
    ],
    "speechWpm": 106,
    "a2b1CoveragePct": 96,
    "accent": "American Clear",
    "summaryVi": "Thực hành thì hiện tại tiếp diễn qua tình huống làm việc tại trường quay.",
    "previewPhrases": [
      "right now",
      "working on",
      "busy with"
    ],
    "url": "https://www.youtube.com/watch?v=Ka33lX-kbMg",
    "thumbnail": "https://i.ytimg.com/vi/Ka33lX-kbMg/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "OwTXpZ4H6-8",
    "title": "Where Do You Live? — Everyday Neighbourhoods",
    "channel": "VOA Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 301,
    "durationLabel": "05:01",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 105,
    "a2b1CoveragePct": 96,
    "accent": "American Clear",
    "summaryVi": "Miêu tả khu phố nơi bạn sống, hàng xóm và các tiện ích xung quanh.",
    "previewPhrases": [
      "neighbourhood",
      "next door",
      "across the street"
    ],
    "url": "https://www.youtube.com/watch?v=OwTXpZ4H6-8",
    "thumbnail": "https://i.ytimg.com/vi/OwTXpZ4H6-8/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "v95eemWZ-4s",
    "title": "A1–A2 Listening Practice: Jobs & Careers",
    "channel": "Listening Time",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 277,
    "durationLabel": "04:37",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "toeic",
      "thpt"
    ],
    "speechWpm": 112,
    "a2b1CoveragePct": 96,
    "accent": "American Clear",
    "summaryVi": "Bài luyện nghe giọng Mỹ cực rõ về nghề nghiệp, công việc mơ ước và môi trường làm việc.",
    "previewPhrases": [
      "full-time job",
      "earn a living",
      "career path"
    ],
    "url": "https://www.youtube.com/watch?v=v95eemWZ-4s",
    "thumbnail": "https://i.ytimg.com/vi/v95eemWZ-4s/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "TL61VKkme14",
    "title": "Talking about work meetings — Real Easy English",
    "channel": "BBC Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 351,
    "durationLabel": "05:51",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "toeic",
      "work_tech",
      "communicative"
    ],
    "speechWpm": 120,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Cách đóng góp ý kiến, thảo luận nhóm và chốt quyết định trong cuộc họp công ty.",
    "previewPhrases": [
      "come up with ideas",
      "make decisions",
      "in person"
    ],
    "url": "https://www.youtube.com/watch?v=TL61VKkme14",
    "thumbnail": "https://i.ytimg.com/vi/TL61VKkme14/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "O6h8qq5rBi0",
    "title": "Talking about the modern office",
    "channel": "BBC Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 318,
    "durationLabel": "05:18",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "toeic",
      "work_tech",
      "communicative"
    ],
    "speechWpm": 120,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Từ vựng thực tế về không gian văn phòng, làm việc từ xa và giao tiếp đồng nghiệp.",
    "previewPhrases": [
      "open-plan office",
      "colleague",
      "work from home"
    ],
    "url": "https://www.youtube.com/watch?v=O6h8qq5rBi0",
    "thumbnail": "https://i.ytimg.com/vi/O6h8qq5rBi0/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "9iO29NsoYWw",
    "title": "Setting a meeting agenda — English at Work",
    "channel": "BBC Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 220,
    "durationLabel": "03:40",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "toeic",
      "work_tech"
    ],
    "speechWpm": 124,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Mẫu câu mở đầu cuộc họp, nêu các mục trong agenda và tổng kết chuyên nghiệp.",
    "previewPhrases": [
      "on the agenda",
      "any other business",
      "wrap up"
    ],
    "url": "https://www.youtube.com/watch?v=9iO29NsoYWw",
    "thumbnail": "https://i.ytimg.com/vi/9iO29NsoYWw/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "qR34I4S9qUA",
    "title": "Apologising to clients & solving issues — English at Work",
    "channel": "BBC Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 258,
    "durationLabel": "04:18",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "toeic",
      "work_tech",
      "communicative"
    ],
    "speechWpm": 125,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Cách xin lỗi khách hàng khéo léo khi giao nhầm đơn hàng và cam kết xử lý sự cố.",
    "previewPhrases": [
      "sort this out",
      "make up for",
      "inconvenient"
    ],
    "url": "https://www.youtube.com/watch?v=qR34I4S9qUA",
    "thumbnail": "https://i.ytimg.com/vi/qR34I4S9qUA/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "05sSUfr4NcY",
    "title": "Booking a business hotel room — English at Work",
    "channel": "BBC Learning English",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 322,
    "durationLabel": "05:22",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "toeic",
      "communicative"
    ],
    "speechWpm": 125,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Tình huống chuẩn TOEIC Part 3: kiểm tra phòng trống, giá bao gồm bữa sáng và đặt phòng.",
    "previewPhrases": [
      "check availability",
      "include breakfast",
      "make a reservation"
    ],
    "url": "https://www.youtube.com/watch?v=05sSUfr4NcY",
    "thumbnail": "https://i.ytimg.com/vi/05sSUfr4NcY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "4XaAE5NRHVM",
    "title": "Workplace Drama: Budget Cuts — VOA Level 2",
    "channel": "VOA Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 301,
    "durationLabel": "05:01",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "toeic",
      "communicative"
    ],
    "speechWpm": 122,
    "a2b1CoveragePct": 92,
    "accent": "American Clear",
    "summaryVi": "Hội thoại công sở về cắt giảm ngân sách, tin đồn nơi làm việc và bảo vệ dự án.",
    "previewPhrases": [
      "budget cuts",
      "lay off",
      "keep up"
    ],
    "url": "https://www.youtube.com/watch?v=4XaAE5NRHVM",
    "thumbnail": "https://i.ytimg.com/vi/4XaAE5NRHVM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "tnvj7e1n5xk",
    "title": "B1 Listening Practice: Campus & Universities",
    "channel": "Listening Time",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 307,
    "durationLabel": "05:07",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "ielts",
      "thpt",
      "communicative"
    ],
    "speechWpm": 126,
    "a2b1CoveragePct": 92,
    "accent": "American Clear",
    "summaryVi": "Tìm hiểu đời sống đại học, học phí, chuyên ngành (major) và ký túc xá.",
    "previewPhrases": [
      "tuition fees",
      "major in",
      "graduate from"
    ],
    "url": "https://www.youtube.com/watch?v=tnvj7e1n5xk",
    "thumbnail": "https://i.ytimg.com/vi/tnvj7e1n5xk/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "c1KFqXL0I0Q",
    "title": "Talking about social media habits",
    "channel": "BBC Learning English",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 324,
    "durationLabel": "05:24",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 118,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Thảo luận về thói quen lướt mạng xã hội, thuật toán và kết nối bạn bè.",
    "previewPhrases": [
      "scroll through",
      "stay connected",
      "cut down on"
    ],
    "url": "https://www.youtube.com/watch?v=c1KFqXL0I0Q",
    "thumbnail": "https://i.ytimg.com/vi/c1KFqXL0I0Q/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "qfQ61oYIbxY",
    "title": "Good or bad mood? Expressing emotions",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 336,
    "durationLabel": "05:36",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts",
      "thpt"
    ],
    "speechWpm": 120,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Cách diễn đạt tâm trạng vui buồn tự nhiên và cách tự vực dậy tinh thần.",
    "previewPhrases": [
      "in a good mood",
      "cheer up",
      "grumpy"
    ],
    "url": "https://www.youtube.com/watch?v=qfQ61oYIbxY",
    "thumbnail": "https://i.ytimg.com/vi/qfQ61oYIbxY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "eK5Tsornvng",
    "title": "Talking about mistakes & lessons learned",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 347,
    "durationLabel": "05:47",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 121,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Các cụm từ thừa nhận sai sót nhẹ nhàng và rút kinh nghiệm trong học tập, công việc.",
    "previewPhrases": [
      "mess up",
      "learn the hard way",
      "get something wrong"
    ],
    "url": "https://www.youtube.com/watch?v=eK5Tsornvng",
    "thumbnail": "https://i.ytimg.com/vi/eK5Tsornvng/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "s8YxQkCCwAc",
    "title": "Talking about creativity & taking up hobbies",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 289,
    "durationLabel": "04:49",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts",
      "thpt"
    ],
    "speechWpm": 119,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Trò chuyện về sở thích sáng tạo, nhiếp ảnh, thủ công và khơi nguồn cảm hứng.",
    "previewPhrases": [
      "take up a hobby",
      "come up with",
      "creative outlet"
    ],
    "url": "https://www.youtube.com/watch?v=s8YxQkCCwAc",
    "thumbnail": "https://i.ytimg.com/vi/s8YxQkCCwAc/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "BSABmr8hX7s",
    "title": "Talking about favourite films & plotlines",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 345,
    "durationLabel": "05:45",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts"
    ],
    "speechWpm": 122,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Cách kể tóm tắt nội dung bộ phim yêu thích, nhân vật và cảm nhận điện ảnh.",
    "previewPhrases": [
      "main character",
      "plot twist",
      "worth watching"
    ],
    "url": "https://www.youtube.com/watch?v=BSABmr8hX7s",
    "thumbnail": "https://i.ytimg.com/vi/BSABmr8hX7s/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "I4G9TjlbdtM",
    "title": "Watching films at home vs at the cinema",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 401,
    "durationLabel": "06:41",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts",
      "thpt"
    ],
    "speechWpm": 123,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "So sánh ưu nhược điểm giữa xem phim ngoài rạp và xem trực tuyến tại nhà.",
    "previewPhrases": [
      "big screen",
      "streaming service",
      "atmosphere"
    ],
    "url": "https://www.youtube.com/watch?v=I4G9TjlbdtM",
    "thumbnail": "https://i.ytimg.com/vi/I4G9TjlbdtM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "Z6pHAPhiQqM",
    "title": "City life vs relaxing in the countryside",
    "channel": "BBC Learning English",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 437,
    "durationLabel": "07:17",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "ielts",
      "thpt",
      "communicative"
    ],
    "speechWpm": 123,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Chủ đề kinh điển của IELTS Speaking & THPT: sống ở nông thôn yên bình hay đô thị.",
    "previewPhrases": [
      "green spaces",
      "peace and quiet",
      "public amenities"
    ],
    "url": "https://www.youtube.com/watch?v=Z6pHAPhiQqM",
    "thumbnail": "https://i.ytimg.com/vi/Z6pHAPhiQqM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "z5H_dK2b7K0",
    "title": "Weddings & cultural celebrations",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 398,
    "durationLabel": "06:38",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts",
      "thpt"
    ],
    "speechWpm": 124,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Từ vựng chủ đề lễ cưới, phong tục truyền thống và tiệc mừng thân mật.",
    "previewPhrases": [
      "tie the knot",
      "low-key",
      "tradition"
    ],
    "url": "https://www.youtube.com/watch?v=z5H_dK2b7K0",
    "thumbnail": "https://i.ytimg.com/vi/z5H_dK2b7K0/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "u5AHBqh2Ujs",
    "title": "Setting goals & New Year resolutions",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 360,
    "durationLabel": "06:00",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "thpt",
      "toeic"
    ],
    "speechWpm": 121,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Phân biệt 'will' và 'going to' khi nói về mục tiêu phát triển bản thân trong năm mới.",
    "previewPhrases": [
      "stick to a goal",
      "resolution",
      "make progress"
    ],
    "url": "https://www.youtube.com/watch?v=u5AHBqh2Ujs",
    "thumbnail": "https://i.ytimg.com/vi/u5AHBqh2Ujs/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "af7VzZTzmlg",
    "title": "Keeping kids off smartphones — 6 Minute English",
    "channel": "BBC Learning English",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 382,
    "durationLabel": "06:22",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "thpt",
      "ielts",
      "communicative"
    ],
    "speechWpm": 122,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Thảo luận về thời gian màn hình của trẻ nhỏ và áp lực đồng trang lứa ở trường.",
    "previewPhrases": [
      "screen time",
      "stay in touch",
      "peer pressure"
    ],
    "url": "https://www.youtube.com/watch?v=af7VzZTzmlg",
    "thumbnail": "https://i.ytimg.com/vi/af7VzZTzmlg/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "0R9NLQM4ZKA",
    "title": "Training artificial intelligence — 6 Minute English",
    "channel": "BBC Learning English",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 395,
    "durationLabel": "06:35",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "thpt",
      "ielts",
      "work_tech"
    ],
    "speechWpm": 125,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Con người huấn luyện AI giải quyết vấn đề ra sao từ xe tự lái đến y tế.",
    "previewPhrases": [
      "trial and error",
      "a stroke of luck",
      "problem-solving"
    ],
    "url": "https://www.youtube.com/watch?v=0R9NLQM4ZKA",
    "thumbnail": "https://i.ytimg.com/vi/0R9NLQM4ZKA/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "3yRMbH36HRE",
    "title": "Music as a living language — Victor Wooten",
    "channel": "TED-Ed",
    "category": "music",
    "categoryLabel": "🎵 Âm nhạc & Sáng tạo",
    "durationSec": 300,
    "durationLabel": "05:00",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts",
      "thpt"
    ],
    "speechWpm": 124,
    "a2b1CoveragePct": 92,
    "accent": "American Clear",
    "summaryVi": "Vì sao học âm nhạc giống hệt cách trẻ nhỏ tiếp thu ngôn ngữ một cách tự nhiên.",
    "previewPhrases": [
      "embrace mistakes",
      "express yourself",
      "fluency"
    ],
    "url": "https://www.youtube.com/watch?v=3yRMbH36HRE",
    "thumbnail": "https://i.ytimg.com/vi/3yRMbH36HRE/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "4KcXgXgSxDI",
    "title": "Becoming a musician — 6 Minute English",
    "channel": "BBC Learning English",
    "category": "music",
    "categoryLabel": "🎵 Âm nhạc & Sáng tạo",
    "durationSec": 388,
    "durationLabel": "06:28",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts"
    ],
    "speechWpm": 123,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Hành trình theo đuổi đam mê âm nhạc, sáng tác ca khúc và biểu diễn trực tiếp.",
    "previewPhrases": [
      "make a living",
      "perform live",
      "inspire"
    ],
    "url": "https://www.youtube.com/watch?v=4KcXgXgSxDI",
    "thumbnail": "https://i.ytimg.com/vi/4KcXgXgSxDI/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "X5YjfOKBffU",
    "title": "Songwriting: The secret behind catchy songs",
    "channel": "BBC Learning English",
    "category": "music",
    "categoryLabel": "🎵 Âm nhạc & Sáng tạo",
    "durationSec": 381,
    "durationLabel": "06:21",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts"
    ],
    "speechWpm": 125,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Điều gì tạo nên một giai điệu bắt tai khiến người nghe nhớ mãi không quên.",
    "previewPhrases": [
      "earworm",
      "give and take",
      "catchy tune"
    ],
    "url": "https://www.youtube.com/watch?v=X5YjfOKBffU",
    "thumbnail": "https://i.ytimg.com/vi/X5YjfOKBffU/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "KLz5u2pH-yM",
    "title": "Can music mend a broken heart? — 6 Minute English",
    "channel": "BBC Learning English",
    "category": "music",
    "categoryLabel": "🎵 Âm nhạc & Sáng tạo",
    "durationSec": 372,
    "durationLabel": "06:12",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "thpt"
    ],
    "speechWpm": 127,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Sức mạnh chữa lành cảm xúc của âm nhạc khi vượt qua căng thẳng và nỗi buồn.",
    "previewPhrases": [
      "get over",
      "go for it",
      "emotional support"
    ],
    "url": "https://www.youtube.com/watch?v=KLz5u2pH-yM",
    "thumbnail": "https://i.ytimg.com/vi/KLz5u2pH-yM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "-XcALxwXJVY",
    "title": "Can apps really teach you a language?",
    "channel": "BBC Learning English",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 376,
    "durationLabel": "06:16",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 124,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Bí quyết kết hợp ứng dụng di động với thực hành phản xạ để giỏi ngoại ngữ.",
    "previewPhrases": [
      "learn on the go",
      "commit to",
      "keep a streak"
    ],
    "url": "https://www.youtube.com/watch?v=-XcALxwXJVY",
    "thumbnail": "https://i.ytimg.com/vi/-XcALxwXJVY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "Y681hXWwhQY",
    "title": "The benefits of doing nothing & switching off",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 380,
    "durationLabel": "06:20",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts"
    ],
    "speechWpm": 125,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Tại sao nghỉ ngơi đúng lúc lại giúp não bộ tái tạo năng lượng và làm việc năng suất hơn.",
    "previewPhrases": [
      "kick back",
      "switch off",
      "productive"
    ],
    "url": "https://www.youtube.com/watch?v=Y681hXWwhQY",
    "thumbnail": "https://i.ytimg.com/vi/Y681hXWwhQY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "vq2x7k_nofw",
    "title": "Exercise for busy people — 6 Minute English",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 379,
    "durationLabel": "06:19",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 127,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Cách duy trì vận động thông minh cho người làm văn phòng bận rộn.",
    "previewPhrases": [
      "push yourself",
      "sedentary",
      "trade-off"
    ],
    "url": "https://www.youtube.com/watch?v=vq2x7k_nofw",
    "thumbnail": "https://i.ytimg.com/vi/vq2x7k_nofw/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "26PrgjTboVQ",
    "title": "Are you following your dreams? — 6 Minute English",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 380,
    "durationLabel": "06:20",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 126,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Câu chuyện truyền cảm hứng từ những người dám bước ra khỏi vùng an toàn.",
    "previewPhrases": [
      "struggle with",
      "follow your dreams",
      "humble"
    ],
    "url": "https://www.youtube.com/watch?v=26PrgjTboVQ",
    "thumbnail": "https://i.ytimg.com/vi/26PrgjTboVQ/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "YAsDeXcYyTg",
    "title": "Scared to speak English? Fighting speaking fear",
    "channel": "BBC Learning English",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 408,
    "durationLabel": "06:48",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "ielts",
      "thpt"
    ],
    "speechWpm": 124,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Giải pháp tâm lý thực tế giúp vượt qua nỗi sợ nói sai khi giao tiếp tiếng Anh.",
    "previewPhrases": [
      "step out of comfort zone",
      "build confidence",
      "speak up"
    ],
    "url": "https://www.youtube.com/watch?v=YAsDeXcYyTg",
    "thumbnail": "https://i.ytimg.com/vi/YAsDeXcYyTg/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "2lxvNnGkdTo",
    "title": "Healthy homemade snacks vs packaged food",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 375,
    "durationLabel": "06:15",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "thpt",
      "toeic"
    ],
    "speechWpm": 126,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Từ vựng chủ đề dinh dưỡng, thực phẩm chế biến sẵn và thói quen ăn vặt lành mạnh.",
    "previewPhrases": [
      "homemade",
      "processed food",
      "moderation"
    ],
    "url": "https://www.youtube.com/watch?v=2lxvNnGkdTo",
    "thumbnail": "https://i.ytimg.com/vi/2lxvNnGkdTo/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "-idY8F7LOSE",
    "title": "Stress-free family meals & healthy habits",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 376,
    "durationLabel": "06:16",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "thpt",
      "ielts"
    ],
    "speechWpm": 125,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Làm sao để bữa cơm gia đình luôn ấm cúng và khuyến khích trẻ ăn uống cân bằng.",
    "previewPhrases": [
      "fussy eater",
      "balanced diet",
      "family bond"
    ],
    "url": "https://www.youtube.com/watch?v=-idY8F7LOSE",
    "thumbnail": "https://i.ytimg.com/vi/-idY8F7LOSE/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "_5siHrpPnmw",
    "title": "Nutrition: The health benefits of apples",
    "channel": "BBC Learning English",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 383,
    "durationLabel": "06:23",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "thpt",
      "ielts",
      "communicative"
    ],
    "speechWpm": 126,
    "a2b1CoveragePct": 92,
    "accent": "British / Global Clear",
    "summaryVi": "Khám phá thành ngữ sức khỏe và từ vựng dinh dưỡng thường gặp trong bài đọc.",
    "previewPhrases": [
      "in good shape",
      "versatile",
      "peckish"
    ],
    "url": "https://www.youtube.com/watch?v=_5siHrpPnmw",
    "thumbnail": "https://i.ytimg.com/vi/_5siHrpPnmw/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "tyvMjvvrq74",
    "title": "Artificial Intelligence: Capabilities & Limits",
    "channel": "BBC Learning English",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 373,
    "durationLabel": "06:13",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt",
      "work_tech"
    ],
    "speechWpm": 132,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Phân tích giới hạn thực tế của AI trong tự động hóa công việc và sáng tạo.",
    "previewPhrases": [
      "take for granted",
      "cutting edge",
      "automation"
    ],
    "url": "https://www.youtube.com/watch?v=tyvMjvvrq74",
    "thumbnail": "https://i.ytimg.com/vi/tyvMjvvrq74/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "er3v4PVNQqE",
    "title": "The hidden subsea network behind the Internet",
    "channel": "TED-Ed",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 320,
    "durationLabel": "05:20",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "work_tech",
      "thpt"
    ],
    "speechWpm": 140,
    "a2b1CoveragePct": 86,
    "accent": "American Clear",
    "summaryVi": "Hệ thống cáp quang ngầm dưới đáy biển kết nối toàn bộ dữ liệu toàn cầu như thế nào.",
    "previewPhrases": [
      "fiber-optic cables",
      "backbone",
      "transmit data"
    ],
    "url": "https://www.youtube.com/watch?v=er3v4PVNQqE",
    "thumbnail": "https://i.ytimg.com/vi/er3v4PVNQqE/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "x3c1ih2NJEg",
    "title": "How does the Internet work? 3D Engineering Tour",
    "channel": "Lesics Tech",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 539,
    "durationLabel": "08:59",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "work_tech",
      "ielts"
    ],
    "speechWpm": 138,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Hành trình kỹ thuật 3D của gói tin từ Data Center qua vệ tinh và cáp quang tới thiết bị.",
    "previewPhrases": [
      "data center",
      "ip address",
      "optical signal"
    ],
    "url": "https://www.youtube.com/watch?v=x3c1ih2NJEg",
    "thumbnail": "https://i.ytimg.com/vi/x3c1ih2NJEg/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "m2UD0-IC7iY",
    "title": "Speaking professionally in meetings — Office English",
    "channel": "BBC Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 624,
    "durationLabel": "10:24",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "toeic",
      "work_tech",
      "communicative"
    ],
    "speechWpm": 134,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Cách ngắt lời lịch sự, nêu quan điểm và điều phối cuộc họp chuyên nghiệp bằng tiếng Anh.",
    "previewPhrases": [
      "jump in",
      "see your point",
      "action items"
    ],
    "url": "https://www.youtube.com/watch?v=m2UD0-IC7iY",
    "thumbnail": "https://i.ytimg.com/vi/m2UD0-IC7iY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "MsxcpZr1LpM",
    "title": "English for Developers: Real Daily Stand-up Meeting",
    "channel": "EnglishNotNull",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 450,
    "durationLabel": "07:30",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "work_tech",
      "toeic"
    ],
    "speechWpm": 136,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Luyện nghe cuộc họp Daily Stand-up thực tế của đội kỹ sư phần mềm: báo cáo tiến độ & blocker.",
    "previewPhrases": [
      "blocked by",
      "deploy to production",
      "on track"
    ],
    "url": "https://www.youtube.com/watch?v=MsxcpZr1LpM",
    "thumbnail": "https://i.ytimg.com/vi/MsxcpZr1LpM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "P2jvBE6DiHo",
    "title": "How quickly can you master a new language?",
    "channel": "BBC Learning English",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 392,
    "durationLabel": "06:32",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt",
      "communicative"
    ],
    "speechWpm": 132,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Các yếu tố quyết định tốc độ chinh phục ngoại ngữ: động lực, phương pháp và môi trường.",
    "previewPhrases": [
      "immersed in",
      "expertise",
      "grasp"
    ],
    "url": "https://www.youtube.com/watch?v=P2jvBE6DiHo",
    "thumbnail": "https://i.ytimg.com/vi/P2jvBE6DiHo/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "9ifQ3xRz4hM",
    "title": "Learning multiple languages & brain plasticity",
    "channel": "BBC Learning English",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 423,
    "durationLabel": "07:03",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 133,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Lợi ích nhận thức dài hạn của việc sử dụng song ngữ và đa ngôn ngữ.",
    "previewPhrases": [
      "mother tongue",
      "cognitive benefit",
      "polyglot"
    ],
    "url": "https://www.youtube.com/watch?v=9ifQ3xRz4hM",
    "thumbnail": "https://i.ytimg.com/vi/9ifQ3xRz4hM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "_PIlvBI9rXY",
    "title": "How reading deeply shapes your brain",
    "channel": "BBC Learning English",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 374,
    "durationLabel": "06:14",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 134,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Nghiên cứu thần kinh học về cách thói quen đọc sách thay đổi cấu trúc não bộ.",
    "previewPhrases": [
      "neural pathways",
      "deep reading",
      "comprehension"
    ],
    "url": "https://www.youtube.com/watch?v=_PIlvBI9rXY",
    "thumbnail": "https://i.ytimg.com/vi/_PIlvBI9rXY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "m7IlyBEyi3c",
    "title": "Global policies limiting screen time for youth",
    "channel": "BBC Learning English",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 385,
    "durationLabel": "06:25",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 135,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Chủ đề nóng trong IELTS Writing Task 2: Chính phủ giới hạn mạng xã hội với thanh thiếu niên.",
    "previewPhrases": [
      "online safety",
      "impose limits",
      "excessive use"
    ],
    "url": "https://www.youtube.com/watch?v=m7IlyBEyi3c",
    "thumbnail": "https://i.ytimg.com/vi/m7IlyBEyi3c/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "StEB_wntlZ0",
    "title": "Is technology really harmful to youngsters?",
    "channel": "BBC Learning English",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 383,
    "durationLabel": "06:23",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 136,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Góc nhìn phản biện khoa học về mối liên hệ giữa thiết bị số và sức khỏe tinh thần.",
    "previewPhrases": [
      "digital native",
      "smoking gun",
      "tech-savvy"
    ],
    "url": "https://www.youtube.com/watch?v=StEB_wntlZ0",
    "thumbnail": "https://i.ytimg.com/vi/StEB_wntlZ0/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "g8q-Nq-ajx8",
    "title": "Social media algorithms & teenage health",
    "channel": "BBC Learning English",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 380,
    "durationLabel": "06:20",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt",
      "work_tech"
    ],
    "speechWpm": 136,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Cách thuật toán giữ chân người dùng, doanh thu quảng cáo và trách nhiệm của nền tảng.",
    "previewPhrases": [
      "algorithm",
      "revenue",
      "the onus is on"
    ],
    "url": "https://www.youtube.com/watch?v=g8q-Nq-ajx8",
    "thumbnail": "https://i.ytimg.com/vi/g8q-Nq-ajx8/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "V2eW5jGQe8I",
    "title": "Preventing burnout & achieving work-life balance",
    "channel": "BBC Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 373,
    "durationLabel": "06:13",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "toeic",
      "ielts",
      "work_tech"
    ],
    "speechWpm": 134,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Từ vựng đắt giá chủ đề công việc: kiệt sức (burnout), áp lực deadline và cân bằng cuộc sống.",
    "previewPhrases": [
      "burnout",
      "work-life balance",
      "win-win"
    ],
    "url": "https://www.youtube.com/watch?v=V2eW5jGQe8I",
    "thumbnail": "https://i.ytimg.com/vi/V2eW5jGQe8I/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "Efi9tB75cZs",
    "title": "Global Economics: The story behind coffee trade",
    "channel": "BBC Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 401,
    "durationLabel": "06:41",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "toeic",
      "ielts"
    ],
    "speechWpm": 135,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Chuỗi cung ứng, biến động giá hàng hóa (commodity) và thương mại công bằng toàn cầu.",
    "previewPhrases": [
      "commodity",
      "price fluctuations",
      "labour-intensive"
    ],
    "url": "https://www.youtube.com/watch?v=Efi9tB75cZs",
    "thumbnail": "https://i.ytimg.com/vi/Efi9tB75cZs/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "fi3uJy8KsUU",
    "title": "Supply chains: Should we pay more for chocolate?",
    "channel": "BBC Learning English",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 358,
    "durationLabel": "05:58",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "toeic",
      "ielts",
      "thpt"
    ],
    "speechWpm": 134,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Tác động của luật bảo vệ rừng tới giá thành nông sản và chuỗi cung ứng quốc tế.",
    "previewPhrases": [
      "supply chain",
      "deforestation",
      "ethical consumer"
    ],
    "url": "https://www.youtube.com/watch?v=fi3uJy8KsUU",
    "thumbnail": "https://i.ytimg.com/vi/fi3uJy8KsUU/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "uhfVT5iAtMM",
    "title": "Practical Sustainability: Helping the environment",
    "channel": "BBC Learning English",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 391,
    "durationLabel": "06:31",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "thpt",
      "ielts"
    ],
    "speechWpm": 132,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Chủ đề Môi trường trọng tâm đề thi THPT & IELTS: tái sử dụng, mua số lượng lớn và giảm rác thải.",
    "previewPhrases": [
      "buy in bulk",
      "environmentally friendly",
      "pass on"
    ],
    "url": "https://www.youtube.com/watch?v=uhfVT5iAtMM",
    "thumbnail": "https://i.ytimg.com/vi/uhfVT5iAtMM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "naB_3XYRtew",
    "title": "Energy Debate: How green is nuclear energy?",
    "channel": "BBC Learning English",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 380,
    "durationLabel": "06:20",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 137,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Phân tích ưu nhược điểm giữa năng lượng tái tạo (gió, mặt trời) và điện hạt nhân.",
    "previewPhrases": [
      "renewables",
      "phase out",
      "ingrained"
    ],
    "url": "https://www.youtube.com/watch?v=naB_3XYRtew",
    "thumbnail": "https://i.ytimg.com/vi/naB_3XYRtew/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "4pb-2fpRhgg",
    "title": "Clean Energy Milestone: Solar & wind beat coal",
    "channel": "BBC Learning English",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 380,
    "durationLabel": "06:20",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt",
      "toeic"
    ],
    "speechWpm": 138,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Bản tin kinh tế - môi trường BBC về bước ngoặt chuyển dịch năng lượng sạch toàn cầu.",
    "previewPhrases": [
      "power plant",
      "renewable energy",
      "turning point"
    ],
    "url": "https://www.youtube.com/watch?v=4pb-2fpRhgg",
    "thumbnail": "https://i.ytimg.com/vi/4pb-2fpRhgg/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "npka43vhwNo",
    "title": "Global warming & the cooling paradox",
    "channel": "BBC Learning English",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 374,
    "durationLabel": "06:14",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 136,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Vòng luẩn quẩn (vicious cycle) giữa nắng nóng cực đoan, điều hòa nhiệt độ và lưới điện.",
    "previewPhrases": [
      "vicious cycle",
      "the power grid",
      "passive cooling"
    ],
    "url": "https://www.youtube.com/watch?v=npka43vhwNo",
    "thumbnail": "https://i.ytimg.com/vi/npka43vhwNo/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "LZYCjqAOhEE",
    "title": "Urban Design: Making modern cities quieter",
    "channel": "BBC Learning English",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 376,
    "durationLabel": "06:16",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 135,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Ô nhiễm tiếng ồn đô thị và các giải pháp quy hoạch thành phố xanh, yên tĩnh.",
    "previewPhrases": [
      "noise pollution",
      "constant exposure",
      "urban planning"
    ],
    "url": "https://www.youtube.com/watch?v=LZYCjqAOhEE",
    "thumbnail": "https://i.ytimg.com/vi/LZYCjqAOhEE/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "1niTruE-PNs",
    "title": "Bioethics: Using AI to replace animal testing",
    "channel": "BBC Learning English",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 382,
    "durationLabel": "06:22",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "work_tech"
    ],
    "speechWpm": 136,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Ứng dụng trí tuệ nhân tạo trong nghiên cứu dược phẩm nhằm giảm thử nghiệm trên động vật.",
    "previewPhrases": [
      "clinical trial",
      "breakthrough",
      "ethical dilemma"
    ],
    "url": "https://www.youtube.com/watch?v=1niTruE-PNs",
    "thumbnail": "https://i.ytimg.com/vi/1niTruE-PNs/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "pjFlVc-EDzc",
    "title": "Neuroscience & Nutrition: Eating for deep sleep",
    "channel": "BBC Learning English",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 393,
    "durationLabel": "06:33",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 135,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Mối liên hệ khoa học giữa chế độ dinh dưỡng, vi chất và chất lượng giấc ngủ sâu.",
    "previewPhrases": [
      "nutrients",
      "saturated fats",
      "magic bullet"
    ],
    "url": "https://www.youtube.com/watch?v=pjFlVc-EDzc",
    "thumbnail": "https://i.ytimg.com/vi/pjFlVc-EDzc/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "DsQMLrPdLf8",
    "title": "Public Health: Why sitting all day harms health",
    "channel": "BBC Learning English",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 382,
    "durationLabel": "06:22",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "toeic",
      "thpt"
    ],
    "speechWpm": 135,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Tác hại của lối sống ít vận động nơi công sở và cách thiết kế lại thói quen làm việc.",
    "previewPhrases": [
      "blood circulation",
      "swim against the tide",
      "geared around"
    ],
    "url": "https://www.youtube.com/watch?v=DsQMLrPdLf8",
    "thumbnail": "https://i.ytimg.com/vi/DsQMLrPdLf8/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "MMmOLN5zBLY",
    "title": "The benefits of a bilingual brain — Mia Nacamulli",
    "channel": "TED-Ed",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 304,
    "durationLabel": "05:04",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 146,
    "a2b1CoveragePct": 86,
    "accent": "American Clear",
    "summaryVi": "Bài TED-Ed kinh điển giải thích 3 loại não bộ song ngữ và sự linh hoạt nhận thức.",
    "previewPhrases": [
      "cognitive reserve",
      "executive function",
      "plasticity"
    ],
    "url": "https://www.youtube.com/watch?v=MMmOLN5zBLY",
    "thumbnail": "https://i.ytimg.com/vi/MMmOLN5zBLY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "TjPFZaMe2yw",
    "title": "3 scientifically proven tips to study effectively",
    "channel": "TED-Ed",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 309,
    "durationLabel": "05:09",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt",
      "communicative"
    ],
    "speechWpm": 145,
    "a2b1CoveragePct": 86,
    "accent": "American Clear",
    "summaryVi": "Khoa học về Active Recall & Spaced Practice giúp ghi nhớ kiến thức lâu gấp đôi.",
    "previewPhrases": [
      "spaced repetition",
      "retrieval practice",
      "long-term memory"
    ],
    "url": "https://www.youtube.com/watch?v=TjPFZaMe2yw",
    "thumbnail": "https://i.ytimg.com/vi/TjPFZaMe2yw/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "dItUGF8GdTw",
    "title": "5 tips to improve your critical thinking",
    "channel": "TED-Ed",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 270,
    "durationLabel": "04:30",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "work_tech",
      "thpt"
    ],
    "speechWpm": 144,
    "a2b1CoveragePct": 86,
    "accent": "American Clear",
    "summaryVi": "Quy trình 5 bước rèn tư duy phản biện giúp đánh giá thông tin và lập luận sắc bén.",
    "previewPhrases": [
      "critical thinking",
      "hidden bias",
      "scrutinize"
    ],
    "url": "https://www.youtube.com/watch?v=dItUGF8GdTw",
    "thumbnail": "https://i.ytimg.com/vi/dItUGF8GdTw/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "WuyPuH9ojCE",
    "title": "How chronic stress affects your brain structure",
    "channel": "TED-Ed",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 256,
    "durationLabel": "04:16",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 146,
    "a2b1CoveragePct": 86,
    "accent": "American Clear",
    "summaryVi": "Cơ chế cortisol tác động lên vùng hồi hải mã (hippocampus) và cách bảo vệ não bộ.",
    "previewPhrases": [
      "chronic stress",
      "cortisol",
      "resilience"
    ],
    "url": "https://www.youtube.com/watch?v=WuyPuH9ojCE",
    "thumbnail": "https://i.ytimg.com/vi/WuyPuH9ojCE/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "0rIjFCNay2Q",
    "title": "Psychology of Peak Performance: Entering Flow State",
    "channel": "TED-Ed",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 303,
    "durationLabel": "05:03",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "work_tech",
      "ielts",
      "toeic"
    ],
    "speechWpm": 145,
    "a2b1CoveragePct": 86,
    "accent": "American Clear",
    "summaryVi": "Trạng thái dòng chảy (Flow) là gì và cách thiết lập môi trường tập trung sâu không xao nhãng.",
    "previewPhrases": [
      "flow state",
      "intrinsic motivation",
      "deep focus"
    ],
    "url": "https://www.youtube.com/watch?v=0rIjFCNay2Q",
    "thumbnail": "https://i.ytimg.com/vi/0rIjFCNay2Q/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "OX-XEa50fFw",
    "title": "B2 Listening Practice: Living & Studying Abroad",
    "channel": "Listening Time",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 207,
    "durationLabel": "03:27",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "communicative",
      "thpt"
    ],
    "speechWpm": 142,
    "a2b1CoveragePct": 86,
    "accent": "American Clear",
    "summaryVi": "Trải nghiệm du học và làm việc ở nước ngoài: sốc văn hóa, tự lập và trưởng thành.",
    "previewPhrases": [
      "culture shock",
      "broaden horizons",
      "adapt to"
    ],
    "url": "https://www.youtube.com/watch?v=OX-XEa50fFw",
    "thumbnail": "https://i.ytimg.com/vi/OX-XEa50fFw/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "6BtH39SYTw0",
    "title": "IELTS Speaking Band 7–8+: Leisure & Lifestyle",
    "channel": "Learnivo IELTS",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 562,
    "durationLabel": "09:22",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts",
      "communicative"
    ],
    "speechWpm": 138,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Mẫu câu trả lời mở rộng chuẩn Band 7.5+ cho IELTS Speaking kèm phân tích từ vựng ăn điểm.",
    "previewPhrases": [
      "unwind",
      "hectic schedule",
      "strike a balance"
    ],
    "url": "https://www.youtube.com/watch?v=6BtH39SYTw0",
    "thumbnail": "https://i.ytimg.com/vi/6BtH39SYTw0/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "gfTqr_9BMjs",
    "title": "The Complete IELTS Listening Strategy (Band 7–9)",
    "channel": "IELTS Advantage",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 758,
    "durationLabel": "12:38",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "ielts"
    ],
    "speechWpm": 140,
    "a2b1CoveragePct": 86,
    "accent": "British / Global Clear",
    "summaryVi": "Chiến thuật nhận diện bẫy Paraphrase và phân tích lỗi sai giúp tăng điểm IELTS Listening nhanh nhất.",
    "previewPhrases": [
      "distractor",
      "synonym",
      "predicting answers"
    ],
    "url": "https://www.youtube.com/watch?v=gfTqr_9BMjs",
    "thumbnail": "https://i.ytimg.com/vi/gfTqr_9BMjs/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "RKK7wGAYP6k",
    "title": "How Language Shapes the Way We Think | Lera Boroditsky",
    "channel": "TED",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 853,
    "durationLabel": "14:13",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "communicative"
    ],
    "speechWpm": 158,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Bài diễn thuyết TED lừng danh về cách cấu trúc ngôn ngữ định hình tư duy không gian, thời gian và nhận thức.",
    "previewPhrases": [
      "cognitive universe",
      "linguistic diversity",
      "perceive"
    ],
    "url": "https://www.youtube.com/watch?v=RKK7wGAYP6k",
    "thumbnail": "https://i.ytimg.com/vi/RKK7wGAYP6k/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "o_XVt5rdpFY",
    "title": "The secrets of learning a new language | Lýdia Machová",
    "channel": "TED",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 646,
    "durationLabel": "10:46",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "communicative",
      "ielts"
    ],
    "speechWpm": 154,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Bốn nguyên tắc cốt lõi của các nhà đa ngôn ngữ (polyglots) để chinh phục bất kỳ thứ tiếng nào.",
    "previewPhrases": [
      "self-directed",
      "comprehensible input",
      "systematize"
    ],
    "url": "https://www.youtube.com/watch?v=o_XVt5rdpFY",
    "thumbnail": "https://i.ytimg.com/vi/o_XVt5rdpFY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "H14bBuluwB8",
    "title": "Grit: Passion and Perseverance | Angela Duckworth",
    "channel": "TED",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 373,
    "durationLabel": "06:13",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "thpt",
      "work_tech"
    ],
    "speechWpm": 156,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Tại sao sự bền bỉ (Grit) và tư duy phát triển mới là yếu tố dự báo thành công mạnh mẽ hơn IQ.",
    "previewPhrases": [
      "perseverance",
      "stamina",
      "growth mindset"
    ],
    "url": "https://www.youtube.com/watch?v=H14bBuluwB8",
    "thumbnail": "https://i.ytimg.com/vi/H14bBuluwB8/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "8jPQjjsBbIc",
    "title": "How to stay calm under stress | Daniel Levitin",
    "channel": "TED",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 741,
    "durationLabel": "12:21",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "work_tech",
      "toeic"
    ],
    "speechWpm": 155,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Nhà thần kinh học giải thích phương pháp 'pre-mortem' giúp ra quyết định sáng suốt dưới áp lực.",
    "previewPhrases": [
      "clouded judgment",
      "pre-mortem",
      "rational thinking"
    ],
    "url": "https://www.youtube.com/watch?v=8jPQjjsBbIc",
    "thumbnail": "https://i.ytimg.com/vi/8jPQjjsBbIc/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "P6FORpg0KVo",
    "title": "Making Learning as Engaging as Social Media | Luis von Ahn",
    "channel": "TED",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 775,
    "durationLabel": "12:55",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "work_tech",
      "ielts"
    ],
    "speechWpm": 160,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Nhà sáng lập Duolingo chia sẻ cách ứng dụng tâm lý học hành vi để phổ cập giáo dục toàn cầu.",
    "previewPhrases": [
      "retention",
      "gamification",
      "equal access"
    ],
    "url": "https://www.youtube.com/watch?v=P6FORpg0KVo",
    "thumbnail": "https://i.ytimg.com/vi/P6FORpg0KVo/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "qAC-5hTK-4c",
    "title": "How your brain's executive function works | Sabine Doebel",
    "channel": "TED",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 556,
    "durationLabel": "09:16",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts"
    ],
    "speechWpm": 156,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Khám phá cách bối cảnh xã hội tác động đến khả năng tự kiểm soát và lập kế hoạch của não bộ.",
    "previewPhrases": [
      "impulse control",
      "context-dependent",
      "self-regulation"
    ],
    "url": "https://www.youtube.com/watch?v=qAC-5hTK-4c",
    "thumbnail": "https://i.ytimg.com/vi/qAC-5hTK-4c/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "LpSDuDIaBGk",
    "title": "Why Social Health Is Key to Longevity | Kasley Killam",
    "channel": "TED",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 576,
    "durationLabel": "09:36",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "communicative"
    ],
    "speechWpm": 155,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Khái niệm 'Sức khỏe xã hội' (Social Health) và vai trò của sự gắn kết cộng đồng đối với tuổi thọ.",
    "previewPhrases": [
      "sense of belonging",
      "longevity",
      "meaningful ties"
    ],
    "url": "https://www.youtube.com/watch?v=LpSDuDIaBGk",
    "thumbnail": "https://i.ytimg.com/vi/LpSDuDIaBGk/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "Hu4Yvq-g7_Y",
    "title": "Hyperfocus: How to Get Your Brain to Focus | Chris Bailey",
    "channel": "TEDx Talks",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 957,
    "durationLabel": "15:57",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "work_tech",
      "toeic",
      "ielts"
    ],
    "speechWpm": 158,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Nghệ thuật quản trị sự chú ý (Hyperfocus & Scatterfocus) để tăng hiệu suất và sức sáng tạo.",
    "previewPhrases": [
      "attention span",
      "overstimulation",
      "deliberate focus"
    ],
    "url": "https://www.youtube.com/watch?v=Hu4Yvq-g7_Y",
    "thumbnail": "https://i.ytimg.com/vi/Hu4Yvq-g7_Y/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "yqc9zX04DXs",
    "title": "The history of our world in 18 minutes | David Christian",
    "channel": "TED",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 1061,
    "durationLabel": "17:41",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts"
    ],
    "speechWpm": 160,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Toàn cảnh lịch sử vũ trụ và văn minh nhân loại với kho từ vựng học thuật C1–C2 đồ sộ.",
    "previewPhrases": [
      "collective learning",
      "threshold",
      "complexity"
    ],
    "url": "https://www.youtube.com/watch?v=yqc9zX04DXs",
    "thumbnail": "https://i.ytimg.com/vi/yqc9zX04DXs/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "UBVV8pch1dM",
    "title": "The Science of Thinking (System 1 & System 2)",
    "channel": "Veritasium",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 730,
    "durationLabel": "12:10",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "work_tech"
    ],
    "speechWpm": 162,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Phân tích hai hệ thống tư duy nhanh và chậm của Daniel Kahneman cùng các thiên kiến nhận thức.",
    "previewPhrases": [
      "cognitive bias",
      "effortful",
      "intuition"
    ],
    "url": "https://www.youtube.com/watch?v=UBVV8pch1dM",
    "thumbnail": "https://i.ytimg.com/vi/UBVV8pch1dM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "bSycdIx-C48",
    "title": "How We Make & Recall Memories — Crash Course",
    "channel": "CrashCourse",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 595,
    "durationLabel": "09:55",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts"
    ],
    "speechWpm": 168,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Bài giảng tâm lý học tốc độ cao về trí nhớ ngắn hạn, dài hạn, tiềm thức và kỹ thuật Chunking.",
    "previewPhrases": [
      "working memory",
      "episodic memory",
      "deep processing"
    ],
    "url": "https://www.youtube.com/watch?v=bSycdIx-C48",
    "thumbnail": "https://i.ytimg.com/vi/bSycdIx-C48/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "fKnAJCSGSdk",
    "title": "Urbanization and the future of megacities",
    "channel": "TED-Ed",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 248,
    "durationLabel": "04:08",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 154,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Lịch sử đô thị hóa và những giải pháp kiến trúc bền vững cho các siêu đô thị tương lai.",
    "previewPhrases": [
      "urbanization",
      "food surplus",
      "infrastructure"
    ],
    "url": "https://www.youtube.com/watch?v=fKnAJCSGSdk",
    "thumbnail": "https://i.ytimg.com/vi/fKnAJCSGSdk/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "rEnf_CFoyv0",
    "title": "Macroeconomics: Is economic inequality inevitable?",
    "channel": "TED-Ed",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 410,
    "durationLabel": "06:50",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "toeic"
    ],
    "speechWpm": 156,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Cách các nhà kinh tế đo lường bất bình đẳng thu nhập (hệ số Gini) và vai trò của chính sách công.",
    "previewPhrases": [
      "wealth disparity",
      "progressive tax",
      "inevitable"
    ],
    "url": "https://www.youtube.com/watch?v=rEnf_CFoyv0",
    "thumbnail": "https://i.ytimg.com/vi/rEnf_CFoyv0/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "6MK6tuZ7Rws",
    "title": "Doughnut Economics: Rethinking modern prosperity",
    "channel": "TED-Ed",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 365,
    "durationLabel": "06:05",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "toeic"
    ],
    "speechWpm": 156,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Mô hình kinh tế chiếc bánh vòng cân bằng giữa phúc lợi con người và giới hạn sinh thái Trái Đất.",
    "previewPhrases": [
      "ecological ceiling",
      "thrive",
      "regenerative"
    ],
    "url": "https://www.youtube.com/watch?v=6MK6tuZ7Rws",
    "thumbnail": "https://i.ytimg.com/vi/6MK6tuZ7Rws/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "I5ZR0jMlxX0",
    "title": "Financial History: What causes economic bubbles?",
    "channel": "TED-Ed",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 257,
    "durationLabel": "04:17",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "toeic",
      "ielts"
    ],
    "speechWpm": 155,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Từ cơn sốt hoa Tulip thế kỷ 17 đến bong bóng tài chính hiện đại: tâm lý đầu cơ vận hành ra sao.",
    "previewPhrases": [
      "speculation",
      "plummet",
      "market bubble"
    ],
    "url": "https://www.youtube.com/watch?v=I5ZR0jMlxX0",
    "thumbnail": "https://i.ytimg.com/vi/I5ZR0jMlxX0/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "6a6kbU88wu0",
    "title": "Literature & Philosophy: How to recognize a dystopia",
    "channel": "TED-Ed",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 356,
    "durationLabel": "05:56",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts"
    ],
    "speechWpm": 158,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Giải mã thể loại phản địa đàng (Dystopia) trong văn học và những bài học cảnh tỉnh về xã hội.",
    "previewPhrases": [
      "cautionary tale",
      "utopian",
      "authoritarian"
    ],
    "url": "https://www.youtube.com/watch?v=6a6kbU88wu0",
    "thumbnail": "https://i.ytimg.com/vi/6a6kbU88wu0/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "RzkD_rTEBYs",
    "title": "Future Tech: Building human-compatible AI",
    "channel": "TED-Ed",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 356,
    "durationLabel": "05:56",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "work_tech",
      "ielts"
    ],
    "speechWpm": 156,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Bài toán căn chỉnh mục tiêu (AI Alignment) để trí tuệ nhân tạo phục vụ an toàn cho nhân loại.",
    "previewPhrases": [
      "human-compatible",
      "unintended consequence",
      "autonomy"
    ],
    "url": "https://www.youtube.com/watch?v=RzkD_rTEBYs",
    "thumbnail": "https://i.ytimg.com/vi/RzkD_rTEBYs/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "-T__YWoq45I",
    "title": "Is AI the most pivotal technology of the century?",
    "channel": "TED-Ed",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 320,
    "durationLabel": "05:20",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "work_tech",
      "ielts"
    ],
    "speechWpm": 157,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Tư duy dài hạn về bước nhảy vọt công nghệ thế kỷ 21 và quản trị rủi ro toàn cầu.",
    "previewPhrases": [
      "pivotal",
      "unprecedented",
      "safeguard"
    ],
    "url": "https://www.youtube.com/watch?v=-T__YWoq45I",
    "thumbnail": "https://i.ytimg.com/vi/-T__YWoq45I/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "GK_vRtHJZu4",
    "title": "Ecology: Why biodiversity keeps ecosystems resilient",
    "channel": "TED-Ed",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 259,
    "durationLabel": "04:19",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 152,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Sự kết nối chặt chẽ giữa đa dạng loài, đa dạng nguồn gen và sức chống chịu của sinh quyển.",
    "previewPhrases": [
      "biodiversity",
      "keystone species",
      "vulnerable to"
    ],
    "url": "https://www.youtube.com/watch?v=GK_vRtHJZu4",
    "thumbnail": "https://i.ytimg.com/vi/GK_vRtHJZu4/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "9GMbRG9CZJw",
    "title": "Material Science: A brief history of plastic",
    "channel": "TED-Ed",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 334,
    "durationLabel": "05:34",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 154,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Lịch sử ra đời của vật liệu nhựa và bài toán ô nhiễm đại dương quy mô toàn cầu.",
    "previewPhrases": [
      "synthetic",
      "single-use",
      "usher in"
    ],
    "url": "https://www.youtube.com/watch?v=9GMbRG9CZJw",
    "thumbnail": "https://i.ytimg.com/vi/9GMbRG9CZJw/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "BiSYoeqb_VY",
    "title": "Global Trade: The environmental lifecycle of a T-shirt",
    "channel": "TED-Ed",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 364,
    "durationLabel": "06:04",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "toeic",
      "thpt"
    ],
    "speechWpm": 153,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Hành trình từ cánh đồng bông đến ngành thời trang nhanh và dấu chân carbon toàn cầu.",
    "previewPhrases": [
      "carbon footprint",
      "fast fashion",
      "garment"
    ],
    "url": "https://www.youtube.com/watch?v=BiSYoeqb_VY",
    "thumbnail": "https://i.ytimg.com/vi/BiSYoeqb_VY/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "zarll9bx6FI",
    "title": "Urban Forestry: Why cities cannot survive without trees",
    "channel": "TED-Ed",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 326,
    "durationLabel": "05:26",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "thpt"
    ],
    "speechWpm": 153,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Vai trò sống còn của cây xanh đô thị trong việc giảm đảo nhiệt, lọc bụi mịn và chống ngập.",
    "previewPhrases": [
      "heat island",
      "canopy",
      "stormwater"
    ],
    "url": "https://www.youtube.com/watch?v=zarll9bx6FI",
    "thumbnail": "https://i.ytimg.com/vi/zarll9bx6FI/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "nDgIVseTkuE",
    "title": "Global Civics: Universal human rights explained",
    "channel": "TED-Ed",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 287,
    "durationLabel": "04:47",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts"
    ],
    "speechWpm": 156,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Nguồn gốc, nguyên tắc không thể chia cắt và thách thức thực thi quyền con người trên thế giới.",
    "previewPhrases": [
      "entitled to",
      "inalienable",
      "put into practice"
    ],
    "url": "https://www.youtube.com/watch?v=nDgIVseTkuE",
    "thumbnail": "https://i.ytimg.com/vi/nDgIVseTkuE/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "2K2gB8b7qUw",
    "title": "Green Paradox: Deep-sea mining for clean tech",
    "channel": "BBC Learning English",
    "category": "science",
    "categoryLabel": "🔬 Khoa học & Môi trường",
    "durationSec": 383,
    "durationLabel": "06:23",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "work_tech"
    ],
    "speechWpm": 145,
    "a2b1CoveragePct": 80,
    "accent": "British / Global Clear",
    "summaryVi": "Nghịch lý khai thác khoáng sản đáy biển sâu để sản xuất pin xe điện và hệ lụy sinh thái.",
    "previewPhrases": [
      "paradox",
      "conundrum",
      "silver bullet"
    ],
    "url": "https://www.youtube.com/watch?v=2K2gB8b7qUw",
    "thumbnail": "https://i.ytimg.com/vi/2K2gB8b7qUw/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "EdeZp0n0JHw",
    "title": "Cambridge Speaking Test Analysis — Full 4 Parts",
    "channel": "English with Cambridge",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 863,
    "durationLabel": "14:23",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "communicative"
    ],
    "speechWpm": 150,
    "a2b1CoveragePct": 80,
    "accent": "British / Global Clear",
    "summaryVi": "Xem trọn vẹn 4 phần thi nói quốc tế thực tế: cách tương tác, thương lượng và bảo vệ luận điểm.",
    "previewPhrases": [
      "speculate",
      "reach a consensus",
      "elaborate on"
    ],
    "url": "https://www.youtube.com/watch?v=EdeZp0n0JHw",
    "thumbnail": "https://i.ytimg.com/vi/EdeZp0n0JHw/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "hUFj6sbOiPA",
    "title": "Expressing Daily Life at C1 Advanced Level",
    "channel": "English with Lucy",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 859,
    "durationLabel": "14:19",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "communicative",
      "thpt"
    ],
    "speechWpm": 148,
    "a2b1CoveragePct": 80,
    "accent": "British / Global Clear",
    "summaryVi": "Nâng cấp câu đơn thành câu C1 đẳng cấp bằng Đảo ngữ (Inversion), Câu chẻ và Cụm phân từ.",
    "previewPhrases": [
      "negative inversion",
      "cleft sentence",
      "compound adjective"
    ],
    "url": "https://www.youtube.com/watch?v=hUFj6sbOiPA",
    "thumbnail": "https://i.ytimg.com/vi/hUFj6sbOiPA/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "vqWvqUTHHkM",
    "title": "12 C1 Idioms & Phrases That Transform Fluency",
    "channel": "Interactive English",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 1023,
    "durationLabel": "17:03",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "communicative",
      "ielts",
      "toeic"
    ],
    "speechWpm": 148,
    "a2b1CoveragePct": 80,
    "accent": "American Clear",
    "summaryVi": "Làm chủ 12 thành ngữ & cụm C1 cực sang của người bản xứ: 'first and foremost', 'go hand in hand'...",
    "previewPhrases": [
      "first and foremost",
      "go hand in hand",
      "make ends meet"
    ],
    "url": "https://www.youtube.com/watch?v=vqWvqUTHHkM",
    "thumbnail": "https://i.ytimg.com/vi/vqWvqUTHHkM/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "D6_qpaSxAQc",
    "title": "Connected Speech: Catching Fast Native English",
    "channel": "English Speaking Success",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 1485,
    "durationLabel": "24:45",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "communicative",
      "toeic"
    ],
    "speechWpm": 150,
    "a2b1CoveragePct": 80,
    "accent": "British / Global Clear",
    "summaryVi": "Giải mã hiện tượng nối âm, nuốt âm và dạng yếu (weak forms) khi nghe người bản xứ nói nhanh.",
    "previewPhrases": [
      "connected speech",
      "weak forms",
      "word chunks"
    ],
    "url": "https://www.youtube.com/watch?v=D6_qpaSxAQc",
    "thumbnail": "https://i.ytimg.com/vi/D6_qpaSxAQc/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "UrqMJH6jLi4",
    "title": "Native Debate: Renting vs Owning a Home",
    "channel": "High Level Listening",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 728,
    "durationLabel": "12:08",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "ielts",
      "toeic",
      "communicative"
    ],
    "speechWpm": 156,
    "a2b1CoveragePct": 80,
    "accent": "British / Global Clear",
    "summaryVi": "Tranh luận song ngữ Anh - Mỹ tự nhiên về tài chính cá nhân, mua nhà trả góp và sự tự do.",
    "previewPhrases": [
      "long-term investment",
      "mortgage",
      "peace of mind"
    ],
    "url": "https://www.youtube.com/watch?v=UrqMJH6jLi4",
    "thumbnail": "https://i.ytimg.com/vi/UrqMJH6jLi4/hqdefault.jpg",
    "lang": "en"
  },
  {
    "videoId": "9Rw9wb1Kbp4",
    "title": "C1 Workplace Debate: Remote Work vs Return to Office",
    "channel": "High Level Listening",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 1201,
    "durationLabel": "20:01",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "work_tech",
      "toeic",
      "ielts"
    ],
    "speechWpm": 158,
    "a2b1CoveragePct": 80,
    "accent": "British / Global Clear",
    "summaryVi": "Thảo luận chuyên sâu cấp độ C1 về văn hóa doanh nghiệp, làm việc kết hợp (Hybrid) và năng suất.",
    "previewPhrases": [
      "in principle",
      "push back on",
      "hybrid schedule"
    ],
    "url": "https://www.youtube.com/watch?v=9Rw9wb1Kbp4",
    "thumbnail": "https://i.ytimg.com/vi/9Rw9wb1Kbp4/hqdefault.jpg",
    "lang": "en"
  },
  {
    "lang": "zh",
    "videoId": "McZW0iDsZns",
    "title": "HSK 1 慢速汉语对话：自我介绍与日常问候",
    "channel": "Everyday Chinese",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 385,
    "durationLabel": "06:25",
    "levelDeck": "A1_A2",
    "cefr": "HSK 1",
    "cefrBand": "HSK 1",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 95,
    "a2b1CoveragePct": 97,
    "accent": "普通话标准音",
    "summaryVi": "Hội thoại tiếng Trung tốc độ chậm có Pinyin: chào hỏi, giới thiệu tên, quốc tịch và nghề nghiệp.",
    "previewPhrases": [
      "你好",
      "认识你很高兴",
      "你是哪国人"
    ],
    "url": "https://www.youtube.com/watch?v=McZW0iDsZns",
    "thumbnail": "https://i.ytimg.com/vi/McZW0iDsZns/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "o51Dsn7YTjw",
    "title": "玛丽的生活 — HSK 1–2 日常生活慢速汉语",
    "channel": "Mandarin Click",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 420,
    "durationLabel": "07:00",
    "levelDeck": "A1_A2",
    "cefr": "HSK 1–2",
    "cefrBand": "HSK 1–2",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 98,
    "a2b1CoveragePct": 96,
    "accent": "普通话标准音",
    "summaryVi": "Luyện nghe chậm rãi về nhịp sống sinh hoạt hằng ngày tại Trung Quốc với chữ Hán và Pinyin rõ ràng.",
    "previewPhrases": [
      "起床",
      "吃早饭",
      "日常生活"
    ],
    "url": "https://www.youtube.com/watch?v=o51Dsn7YTjw",
    "thumbnail": "https://i.ytimg.com/vi/o51Dsn7YTjw/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "DfVnbCv8SjM",
    "title": "HSK 1–2 在餐厅点菜与买东西常用句子",
    "channel": "Mandarin Click",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 365,
    "durationLabel": "06:05",
    "levelDeck": "A1_A2",
    "cefr": "HSK 2",
    "cefrBand": "HSK 2",
    "tracks": [
      "communicative",
      "study_culture"
    ],
    "speechWpm": 102,
    "a2b1CoveragePct": 95,
    "accent": "普通话标准音",
    "summaryVi": "Mẫu câu gọi món tại quán ăn, hỏi giá tiền và thanh toán điện tử thông dụng tại Trung Quốc.",
    "previewPhrases": [
      "服务员",
      "多少钱",
      "扫码支付"
    ],
    "url": "https://www.youtube.com/watch?v=DfVnbCv8SjM",
    "thumbnail": "https://i.ytimg.com/vi/DfVnbCv8SjM/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "rbLlUXT72C4",
    "title": "HSK 2 谈论家庭成员、爱好与周末计划",
    "channel": "Everyday Chinese",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 448,
    "durationLabel": "07:28",
    "levelDeck": "A1_A2",
    "cefr": "HSK 2",
    "cefrBand": "HSK 2",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 105,
    "a2b1CoveragePct": 95,
    "accent": "普通话标准音",
    "summaryVi": "Cách giới thiệu gia đình, sở thích cuối tuần và rủ bạn bè đi xem phim bằng câu đơn tự nhiên.",
    "previewPhrases": [
      "周末打算",
      "看电影",
      "一家人"
    ],
    "url": "https://www.youtube.com/watch?v=rbLlUXT72C4",
    "thumbnail": "https://i.ytimg.com/vi/rbLlUXT72C4/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "V-zIW9s4DFQ",
    "title": "HSK 2 问路与乘坐地铁、高铁出行指南",
    "channel": "Mandarin Click",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 390,
    "durationLabel": "06:30",
    "levelDeck": "A1_A2",
    "cefr": "HSK 2",
    "cefrBand": "HSK 2",
    "tracks": [
      "communicative",
      "study_culture"
    ],
    "speechWpm": 104,
    "a2b1CoveragePct": 95,
    "accent": "普通话标准音",
    "summaryVi": "Từ vựng và hội thoại hỏi đường, đổi tuyến tàu điện ngầm và mua vé tàu cao tốc.",
    "previewPhrases": [
      "怎么走",
      "地铁站",
      "往左拐"
    ],
    "url": "https://www.youtube.com/watch?v=V-zIW9s4DFQ",
    "thumbnail": "https://i.ytimg.com/vi/V-zIW9s4DFQ/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "La-EnWetjfk",
    "title": "HSK 1–2 汉语拼音声调与连读变调听力训练",
    "channel": "Grace Mandarin Chinese",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 510,
    "durationLabel": "08:30",
    "levelDeck": "A1_A2",
    "cefr": "HSK 1–2",
    "cefrBand": "HSK 1–2",
    "tracks": [
      "exam_cert",
      "communicative"
    ],
    "speechWpm": 100,
    "a2b1CoveragePct": 96,
    "accent": "普通话标准音",
    "summaryVi": "Luyện phân biệt 4 thanh điệu, thanh nhẹ và quy tắc biến điệu của 不, 一 và hai thanh 3.",
    "previewPhrases": [
      "声调练习",
      "第三声变调",
      "轻声"
    ],
    "url": "https://www.youtube.com/watch?v=La-EnWetjfk",
    "thumbnail": "https://i.ytimg.com/vi/La-EnWetjfk/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "YCIFNPMu0hs",
    "title": "HSK 3 街头采访：年轻人的健康生活与运动习惯",
    "channel": "Mandarin Corner",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 540,
    "durationLabel": "09:00",
    "levelDeck": "B1",
    "cefr": "HSK 3",
    "cefrBand": "HSK 3",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 122,
    "a2b1CoveragePct": 91,
    "accent": "北京/标准普通话",
    "summaryVi": "Phỏng vấn thực tế về thói quen tập thể dục, ăn uống lành mạnh và cân bằng giấc ngủ.",
    "previewPhrases": [
      "锻炼身体",
      "生活习惯",
      "越来越健康"
    ],
    "url": "https://www.youtube.com/watch?v=YCIFNPMu0hs",
    "thumbnail": "https://i.ytimg.com/vi/YCIFNPMu0hs/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "oLHfnK9IVZs",
    "title": "HSK 3 中国留学生活：大学校园与选课体验",
    "channel": "Chinese Zero to Hero",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 495,
    "durationLabel": "08:15",
    "levelDeck": "B1",
    "cefr": "HSK 3",
    "cefrBand": "HSK 3",
    "tracks": [
      "study_culture",
      "exam_cert"
    ],
    "speechWpm": 125,
    "a2b1CoveragePct": 90,
    "accent": "普通话标准音",
    "summaryVi": "Trải nghiệm ngày đầu nhập học tại đại học Trung Quốc: ký túc xá, thư viện và đăng ký môn.",
    "previewPhrases": [
      "留学生",
      "图书馆",
      "选修课"
    ],
    "url": "https://www.youtube.com/watch?v=oLHfnK9IVZs",
    "thumbnail": "https://i.ytimg.com/vi/oLHfnK9IVZs/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "gnCXffOg7T8",
    "title": "HSK 3 职场入门：第一天上班与同事交流",
    "channel": "Everyday Chinese",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 470,
    "durationLabel": "07:50",
    "levelDeck": "B1",
    "cefr": "HSK 3",
    "cefrBand": "HSK 3",
    "tracks": [
      "work_tech",
      "communicative"
    ],
    "speechWpm": 126,
    "a2b1CoveragePct": 90,
    "accent": "普通话标准音",
    "summaryVi": "Giao tiếp nơi công sở: chào đồng nghiệp mới, bàn giao công việc và xin ý kiến quản lý.",
    "previewPhrases": [
      "新同事",
      "加班",
      "发邮件"
    ],
    "url": "https://www.youtube.com/watch?v=gnCXffOg7T8",
    "thumbnail": "https://i.ytimg.com/vi/gnCXffOg7T8/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "rwnyaH6cTDE",
    "title": "HSK 3 旅行故事：成都美食与慢节奏茶馆文化",
    "channel": "Mandarin Corner",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 580,
    "durationLabel": "09:40",
    "levelDeck": "B1",
    "cefr": "HSK 3",
    "cefrBand": "HSK 3",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 128,
    "a2b1CoveragePct": 89,
    "accent": "普通话标准音",
    "summaryVi": "Khám phá ẩm thực Tứ Xuyên, văn hóa thưởng trà và nhịp sống thư thái tại Thành Đô.",
    "previewPhrases": [
      "火锅",
      "茶馆文化",
      "慢节奏"
    ],
    "url": "https://www.youtube.com/watch?v=rwnyaH6cTDE",
    "thumbnail": "https://i.ytimg.com/vi/rwnyaH6cTDE/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "PULnJUnQbac",
    "title": "HSK 3 核心语法精讲：把字句与结果补语实战",
    "channel": "Chinese Zero to Hero",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 615,
    "durationLabel": "10:15",
    "levelDeck": "B1",
    "cefr": "HSK 3",
    "cefrBand": "HSK 3",
    "tracks": [
      "exam_cert",
      "communicative"
    ],
    "speechWpm": 120,
    "a2b1CoveragePct": 92,
    "accent": "普通话标准音",
    "summaryVi": "Hệ thống hóa cách dùng câu chữ 把 và bổ ngữ kết quả qua các tình huống đời sống dễ nhớ.",
    "previewPhrases": [
      "把作业做完",
      "听懂了",
      "放好"
    ],
    "url": "https://www.youtube.com/watch?v=PULnJUnQbac",
    "thumbnail": "https://i.ytimg.com/vi/PULnJUnQbac/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "Bs81p6WMhKA",
    "title": "HSK 3 手机支付与网购快递改变中国生活",
    "channel": "Dashu Mandarin",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 525,
    "durationLabel": "08:45",
    "levelDeck": "B1",
    "cefr": "HSK 3",
    "cefrBand": "HSK 3",
    "tracks": [
      "work_tech",
      "study_culture"
    ],
    "speechWpm": 128,
    "a2b1CoveragePct": 89,
    "accent": "普通话标准音",
    "summaryVi": "Từ vựng thực tế về mua sắm trực tuyến, giao nhận chuyển phát nhanh và ứng dụng di động.",
    "previewPhrases": [
      "网购",
      "收快递",
      "无现金支付"
    ],
    "url": "https://www.youtube.com/watch?v=Bs81p6WMhKA",
    "thumbnail": "https://i.ytimg.com/vi/Bs81p6WMhKA/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "rTOwIJeG7sM",
    "title": "HSK 4 深度对话：如何克服拖延症与管理时间",
    "channel": "Dashu Mandarin",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 690,
    "durationLabel": "11:30",
    "levelDeck": "B2",
    "cefr": "HSK 4",
    "cefrBand": "HSK 4",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 142,
    "a2b1CoveragePct": 85,
    "accent": "普通话标准音",
    "summaryVi": "Thảo luận tự nhiên cấp độ HSK 4 về phương pháp vượt qua sự trì hoãn và lập kế hoạch hiệu quả.",
    "previewPhrases": [
      "拖延症",
      "提高效率",
      "养成习惯"
    ],
    "url": "https://www.youtube.com/watch?v=rTOwIJeG7sM",
    "thumbnail": "https://i.ytimg.com/vi/rTOwIJeG7sM/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "Hvh21Ks2HEg",
    "title": "HSK 4 商务汉语：跨国团队会议与项目进度汇报",
    "channel": "Mandarin Corner",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 640,
    "durationLabel": "10:40",
    "levelDeck": "B2",
    "cefr": "HSK 4",
    "cefrBand": "HSK 4",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 145,
    "a2b1CoveragePct": 84,
    "accent": "普通话标准音",
    "summaryVi": "Cách báo cáo tiến độ dự án, đề xuất phương án giải quyết rủi ro và thương lượng thời hạn.",
    "previewPhrases": [
      "项目进度",
      "解决方案",
      "按时完成"
    ],
    "url": "https://www.youtube.com/watch?v=Hvh21Ks2HEg",
    "thumbnail": "https://i.ytimg.com/vi/Hvh21Ks2HEg/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "V1xjCi-1EKU",
    "title": "HSK 4 科技话题：人工智能如何改变未来职场",
    "channel": "Teatime Chinese",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 665,
    "durationLabel": "11:05",
    "levelDeck": "B2",
    "cefr": "HSK 4",
    "cefrBand": "HSK 4",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 146,
    "a2b1CoveragePct": 84,
    "accent": "普通话标准音",
    "summaryVi": "Bài nghe phân tích tác động của trí tuệ nhân tạo tới năng suất làm việc và kỹ năng tương lai.",
    "previewPhrases": [
      "人工智能",
      "独立思考",
      "竞争力"
    ],
    "url": "https://www.youtube.com/watch?v=V1xjCi-1EKU",
    "thumbnail": "https://i.ytimg.com/vi/V1xjCi-1EKU/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "d7WVcfyJAG0",
    "title": "HSK 4 中国传统节日与现代年轻人的家庭观念",
    "channel": "Mandarin Corner",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 710,
    "durationLabel": "11:50",
    "levelDeck": "B2",
    "cefr": "HSK 4",
    "cefrBand": "HSK 4",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 144,
    "a2b1CoveragePct": 85,
    "accent": "普通话标准音",
    "summaryVi": "So sánh truyền thống đoàn viên dịp lễ Tết với quan niệm sống tự lập của giới trẻ đô thị.",
    "previewPhrases": [
      "传统节日",
      "团圆",
      "价值观念"
    ],
    "url": "https://www.youtube.com/watch?v=d7WVcfyJAG0",
    "thumbnail": "https://i.ytimg.com/vi/d7WVcfyJAG0/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "g3I_yQni6jI",
    "title": "HSK 4 听力与阅读高分技巧：复句关联词全解析",
    "channel": "Chinese Zero to Hero",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 730,
    "durationLabel": "12:10",
    "levelDeck": "B2",
    "cefr": "HSK 4",
    "cefrBand": "HSK 4",
    "tracks": [
      "exam_cert"
    ],
    "speechWpm": 138,
    "a2b1CoveragePct": 86,
    "accent": "普通话标准音",
    "summaryVi": "Bí quyết bắt cặp liên từ (尽管…还是…, 无论…都…, 既然…就…) để làm nhanh phần đọc & nghe HSK 4.",
    "previewPhrases": [
      "尽管如此",
      "无论如何",
      "既然"
    ],
    "url": "https://www.youtube.com/watch?v=g3I_yQni6jI",
    "thumbnail": "https://i.ytimg.com/vi/g3I_yQni6jI/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "l6kBSvtuc_8",
    "title": "HSK 4 城市租房攻略：看房、签合同与押金注意事项",
    "channel": "Dashu Mandarin",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 610,
    "durationLabel": "10:10",
    "levelDeck": "B2",
    "cefr": "HSK 4",
    "cefrBand": "HSK 4",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 145,
    "a2b1CoveragePct": 85,
    "accent": "普通话标准音",
    "summaryVi": "Kinh nghiệm thuê căn hộ tại các thành phố lớn, đọc điều khoản hợp đồng và thương lượng tiền cọc.",
    "previewPhrases": [
      "签合同",
      "押一付三",
      "交通便利"
    ],
    "url": "https://www.youtube.com/watch?v=l6kBSvtuc_8",
    "thumbnail": "https://i.ytimg.com/vi/l6kBSvtuc_8/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "ctR1jrI42uc",
    "title": "HSK 5–6 深度播客：数字时代下的深度阅读与专注力",
    "channel": "Dashu Mandarin",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 920,
    "durationLabel": "15:20",
    "levelDeck": "C1",
    "cefr": "HSK 5",
    "cefrBand": "HSK 5",
    "tracks": [
      "exam_cert",
      "study_culture"
    ],
    "speechWpm": 162,
    "a2b1CoveragePct": 79,
    "accent": "普通话标准音",
    "summaryVi": "Podcast chuyên sâu bàn về sự phân mảnh chú ý trong kỷ nguyên video ngắn và giá trị của đọc sâu.",
    "previewPhrases": [
      "碎片化信息",
      "专注力",
      "独立判断"
    ],
    "url": "https://www.youtube.com/watch?v=ctR1jrI42uc",
    "thumbnail": "https://i.ytimg.com/vi/ctR1jrI42uc/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "ylH-VEO5IbQ",
    "title": "HSK 5–6 商业谈判与跨境供应链合作实务",
    "channel": "Business Chinese Pro",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 860,
    "durationLabel": "14:20",
    "levelDeck": "C1",
    "cefr": "HSK 5–6",
    "cefrBand": "HSK 5–6",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 165,
    "a2b1CoveragePct": 78,
    "accent": "普通话标准音",
    "summaryVi": "Ngôn ngữ đàm phán thương mại cao cấp: điều khoản thanh toán, kiểm soát chất lượng và hợp tác dài hạn.",
    "previewPhrases": [
      "供应链",
      "互利共赢",
      "长期合作"
    ],
    "url": "https://www.youtube.com/watch?v=ylH-VEO5IbQ",
    "thumbnail": "https://i.ytimg.com/vi/ylH-VEO5IbQ/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "G2oPClnoJpg",
    "title": "HSK 5–6 高频四字成语在新闻与演讲中的地道运用",
    "channel": "Chinese Zero to Hero",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 790,
    "durationLabel": "13:10",
    "levelDeck": "C1",
    "cefr": "HSK 5–6",
    "cefrBand": "HSK 5–6",
    "tracks": [
      "exam_cert",
      "communicative"
    ],
    "speechWpm": 158,
    "a2b1CoveragePct": 80,
    "accent": "普通话标准音",
    "summaryVi": "Phân tích 20 thành ngữ bốn chữ (成语) xuất hiện dày đặc trong đề thi HSK 5–6 và bản tin thời sự.",
    "previewPhrases": [
      "潜移默化",
      "显而易见",
      "不可或缺"
    ],
    "url": "https://www.youtube.com/watch?v=G2oPClnoJpg",
    "thumbnail": "https://i.ytimg.com/vi/G2oPClnoJpg/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "VQgEFNyfmtY",
    "title": "HSK 6 科技前沿：新能源汽车与绿色可持续发展",
    "channel": "Tech Mandarin",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 885,
    "durationLabel": "14:45",
    "levelDeck": "C1",
    "cefr": "HSK 6",
    "cefrBand": "HSK 6",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 168,
    "a2b1CoveragePct": 77,
    "accent": "普通话标准音",
    "summaryVi": "Báo cáo phân tích xu hướng xe điện thông minh, năng lượng sạch và chiến lược phát triển bền vững.",
    "previewPhrases": [
      "可持续发展",
      "技术创新",
      "转型升级"
    ],
    "url": "https://www.youtube.com/watch?v=VQgEFNyfmtY",
    "thumbnail": "https://i.ytimg.com/vi/VQgEFNyfmtY/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "rQRUXjFpjvE",
    "title": "HSK 5–6 文化随笔：苏东坡的人生态度与东方美学",
    "channel": "Culture Mandarin",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 940,
    "durationLabel": "15:40",
    "levelDeck": "C1",
    "cefr": "HSK 5–6",
    "cefrBand": "HSK 5–6",
    "tracks": [
      "study_culture",
      "exam_cert"
    ],
    "speechWpm": 160,
    "a2b1CoveragePct": 79,
    "accent": "普通话标准音",
    "summaryVi": "Tản văn văn hóa sâu sắc về triết lý sống điềm tĩnh trước nghịch cảnh và mỹ học phương Đông.",
    "previewPhrases": [
      "豁达从容",
      "审美情趣",
      "人生境界"
    ],
    "url": "https://www.youtube.com/watch?v=rQRUXjFpjvE",
    "thumbnail": "https://i.ytimg.com/vi/rQRUXjFpjvE/hqdefault.jpg"
  },
  {
    "lang": "zh",
    "videoId": "jppHjPIQGis",
    "title": "HSK 6 职场辩论：远程办公与混合办公模式的利与弊",
    "channel": "Dashu Mandarin",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 980,
    "durationLabel": "16:20",
    "levelDeck": "C1",
    "cefr": "HSK 6",
    "cefrBand": "HSK 6",
    "tracks": [
      "work_tech",
      "communicative"
    ],
    "speechWpm": 170,
    "a2b1CoveragePct": 77,
    "accent": "普通话标准音",
    "summaryVi": "Tranh luận tốc độ bản xứ về mô hình làm việc từ xa, văn hóa doanh nghiệp và hiệu suất sáng tạo.",
    "previewPhrases": [
      "混合办公",
      "归属感",
      "权衡利弊"
    ],
    "url": "https://www.youtube.com/watch?v=jppHjPIQGis",
    "thumbnail": "https://i.ytimg.com/vi/jppHjPIQGis/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "sx0yyQqkpqo",
    "title": "TOPIK I 기초 회화: 처음 만났을 때 자연스러운 자기소개",
    "channel": "Talk To Me In Korean",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 360,
    "durationLabel": "06:00",
    "levelDeck": "A1_A2",
    "cefr": "TOPIK 1",
    "cefrBand": "TOPIK 1",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 96,
    "a2b1CoveragePct": 97,
    "accent": "서울 표준어",
    "summaryVi": "Hội thoại nhập môn phát âm chậm: chào hỏi lần đầu, giới thiệu tên, quốc tịch và công việc bằng đuôi -아요/어요.",
    "previewPhrases": [
      "안녕하세요",
      "처음 뵙겠습니다",
      "반갑습니다"
    ],
    "url": "https://www.youtube.com/watch?v=sx0yyQqkpqo",
    "thumbnail": "https://i.ytimg.com/vi/sx0yyQqkpqo/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "wn6T1K-jOAI",
    "title": "TOPIK I 천천히 듣는 한국어: 나의 하루 일과와 아침 습관",
    "channel": "Conversational Korean",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 405,
    "durationLabel": "06:45",
    "levelDeck": "A1_A2",
    "cefr": "TOPIK 1–2",
    "cefrBand": "TOPIK 1–2",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 98,
    "a2b1CoveragePct": 96,
    "accent": "서울 표준어",
    "summaryVi": "Luyện nghe tiếng Hàn chậm rãi có phụ đề Hangul chuẩn về thói quen buổi sáng và lịch trình một ngày.",
    "previewPhrases": [
      "일찍 일어나다",
      "출근하다",
      "커피를 마시다"
    ],
    "url": "https://www.youtube.com/watch?v=wn6T1K-jOAI",
    "thumbnail": "https://i.ytimg.com/vi/wn6T1K-jOAI/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "Jzep8XeOvwY",
    "title": "TOPIK I 한국 카페와 식당에서 주문하기 필수 표현",
    "channel": "Talk To Me In Korean",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 375,
    "durationLabel": "06:15",
    "levelDeck": "A1_A2",
    "cefr": "TOPIK 1–2",
    "cefrBand": "TOPIK 1–2",
    "tracks": [
      "communicative",
      "study_culture"
    ],
    "speechWpm": 102,
    "a2b1CoveragePct": 95,
    "accent": "서울 표준어",
    "summaryVi": "Mẫu câu gọi đồ uống tại quán cà phê, gọi món ăn Hàn Quốc và thanh toán bằng thẻ.",
    "previewPhrases": [
      "주문하시겠어요",
      "포장해 주세요",
      "카드로 계산할게요"
    ],
    "url": "https://www.youtube.com/watch?v=Jzep8XeOvwY",
    "thumbnail": "https://i.ytimg.com/vi/Jzep8XeOvwY/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "H9TBTziKGZc",
    "title": "TOPIK I 주말 계획과 취미 이야기하기 (-고 싶다, -(으)ㄹ 거예요)",
    "channel": "Learn Korean with GO! Billy",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 430,
    "durationLabel": "07:10",
    "levelDeck": "A1_A2",
    "cefr": "TOPIK 2",
    "cefrBand": "TOPIK 2",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 104,
    "a2b1CoveragePct": 95,
    "accent": "서울 표준어",
    "summaryVi": "Cách hỏi và chia sẻ sở thích cá nhân, kế hoạch cuối tuần với cấu trúc mong muốn và tương lai.",
    "previewPhrases": [
      "주말에 뭐 해요",
      "영화를 보다",
      "여행을 가고 싶어요"
    ],
    "url": "https://www.youtube.com/watch?v=H9TBTziKGZc",
    "thumbnail": "https://i.ytimg.com/vi/H9TBTziKGZc/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "bWgKwjOviLA",
    "title": "TOPIK I 서울 지하철과 버스 타기 · 길 찾기 완벽 가이드",
    "channel": "Conversational Korean",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 415,
    "durationLabel": "06:55",
    "levelDeck": "A1_A2",
    "cefr": "TOPIK 2",
    "cefrBand": "TOPIK 2",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 105,
    "a2b1CoveragePct": 95,
    "accent": "서울 표준어",
    "summaryVi": "Hướng dẫn hỏi đường, quẹt thẻ T-money đi tàu điện ngầm và đổi tuyến tại Seoul.",
    "previewPhrases": [
      "지하철역",
      "갈아타다",
      "어디로 가야 돼요"
    ],
    "url": "https://www.youtube.com/watch?v=bWgKwjOviLA",
    "thumbnail": "https://i.ytimg.com/vi/bWgKwjOviLA/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "s5aobqyEaMQ",
    "title": "한글 받침과 연음 법칙: 한국어 발음이 자연스러워지는 비결",
    "channel": "Korean Unnie",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 490,
    "durationLabel": "08:10",
    "levelDeck": "A1_A2",
    "cefr": "TOPIK 1–2",
    "cefrBand": "TOPIK 1–2",
    "tracks": [
      "exam_cert",
      "communicative"
    ],
    "speechWpm": 100,
    "a2b1CoveragePct": 96,
    "accent": "서울 표준어",
    "summaryVi": "Bí quyết nắm chắc 7 âm cuối Batchim và quy tắc nối âm giúp nghe rõ người Hàn nói tự nhiên.",
    "previewPhrases": [
      "받침 발음",
      "연음 법칙",
      "자연스러운 억양"
    ],
    "url": "https://www.youtube.com/watch?v=s5aobqyEaMQ",
    "thumbnail": "https://i.ytimg.com/vi/s5aobqyEaMQ/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "6Y7VwFR5cDg",
    "title": "TOPIK II 3급 브이로그: 한국 대학생의 캠퍼스 생활과 도서관 공부",
    "channel": "Didi의 한국문화 Podcast",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 545,
    "durationLabel": "09:05",
    "levelDeck": "B1",
    "cefr": "TOPIK 3",
    "cefrBand": "TOPIK 3",
    "tracks": [
      "study_culture",
      "exam_cert"
    ],
    "speechWpm": 122,
    "a2b1CoveragePct": 90,
    "accent": "서울 표준어",
    "summaryVi": "Một ngày của du học sinh tại trường đại học Hàn Quốc: nghe giảng, ăn căng-tin và tự học ở thư viện.",
    "previewPhrases": [
      "대학생활",
      "과제를 제출하다",
      "학생 식당"
    ],
    "url": "https://www.youtube.com/watch?v=6Y7VwFR5cDg",
    "thumbnail": "https://i.ytimg.com/vi/6Y7VwFR5cDg/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "CGBxgAjHx-E",
    "title": "TOPIK II 3급 일상 대화: 건강을 지키는 운동과 식습관",
    "channel": "Talk To Me In Korean",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 515,
    "durationLabel": "08:35",
    "levelDeck": "B1",
    "cefr": "TOPIK 3",
    "cefrBand": "TOPIK 3",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 124,
    "a2b1CoveragePct": 90,
    "accent": "서울 표준어",
    "summaryVi": "Hội thoại trung cấp về cách giữ gìn sức khỏe, giảm căng thẳng và duy trì thói quen tập luyện.",
    "previewPhrases": [
      "건강을 챙기다",
      "스트레스를 풀다",
      "규칙적인 생활"
    ],
    "url": "https://www.youtube.com/watch?v=CGBxgAjHx-E",
    "thumbnail": "https://i.ytimg.com/vi/CGBxgAjHx-E/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "bmirKJJ7oW8",
    "title": "TOPIK II 3급 직장 생활 첫걸음: 회사 예절과 이메일 기본 표현",
    "channel": "MasterTOPIK",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 560,
    "durationLabel": "09:20",
    "levelDeck": "B1",
    "cefr": "TOPIK 3",
    "cefrBand": "TOPIK 3",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 126,
    "a2b1CoveragePct": 89,
    "accent": "서울 표준어",
    "summaryVi": "Kính ngữ cơ bản nơi công sở Hàn Quốc, cách chào hỏi cấp trên và mở đầu email công việc.",
    "previewPhrases": [
      "확인 부탁드립니다",
      "수고하셨습니다",
      "회의 준비"
    ],
    "url": "https://www.youtube.com/watch?v=bmirKJJ7oW8",
    "thumbnail": "https://i.ytimg.com/vi/bmirKJJ7oW8/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "yrp5ZJCp2N8",
    "title": "TOPIK II 3급 한국 여행: 경주와 부산의 전통 문화와 바다 풍경",
    "channel": "Didi의 한국문화 Podcast",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 590,
    "durationLabel": "09:50",
    "levelDeck": "B1",
    "cefr": "TOPIK 3",
    "cefrBand": "TOPIK 3",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 126,
    "a2b1CoveragePct": 89,
    "accent": "서울 표준어",
    "summaryVi": "Khám phá cố đô Gyeongju và thành phố biển Busan qua lời kể tiếng Hàn rõ nét, giàu từ vựng văn hóa.",
    "previewPhrases": [
      "문화유산",
      "바다 풍경",
      "인상적이다"
    ],
    "url": "https://www.youtube.com/watch?v=yrp5ZJCp2N8",
    "thumbnail": "https://i.ytimg.com/vi/yrp5ZJCp2N8/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "OgWfQJx0tEA",
    "title": "TOPIK II 3–4급 필수 연결어미 정리 (-느라고, -(으)ㄴ 덕분에, -는 바람에)",
    "channel": "King Sejong Institute",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 620,
    "durationLabel": "10:20",
    "levelDeck": "B1",
    "cefr": "TOPIK 3",
    "cefrBand": "TOPIK 3",
    "tracks": [
      "exam_cert"
    ],
    "speechWpm": 120,
    "a2b1CoveragePct": 91,
    "accent": "서울 표준어",
    "summaryVi": "Phân biệt sắc thái tích cực / tiêu cực của các cấu trúc chỉ nguyên nhân thường ra nhất trong TOPIK II.",
    "previewPhrases": [
      "도와주신 덕분에",
      "늦잠을 자는 바람에",
      "준비하느라고"
    ],
    "url": "https://www.youtube.com/watch?v=OgWfQJx0tEA",
    "thumbnail": "https://i.ytimg.com/vi/OgWfQJx0tEA/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "SFgGbD8tsOo",
    "title": "TOPIK II 3급 한국의 편리한 배달 문화와 모바일 생활 앱",
    "channel": "Conversational Korean",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 505,
    "durationLabel": "08:25",
    "levelDeck": "B1",
    "cefr": "TOPIK 3",
    "cefrBand": "TOPIK 3",
    "tracks": [
      "study_culture",
      "work_tech"
    ],
    "speechWpm": 128,
    "a2b1CoveragePct": 89,
    "accent": "서울 표준어",
    "summaryVi": "Từ vựng đời sống số tại Hàn Quốc: ứng dụng đặt đồ ăn, bản đồ giao thông và ngân hàng trực tuyến.",
    "previewPhrases": [
      "배달 앱",
      "실시간 위치",
      "간편 결제"
    ],
    "url": "https://www.youtube.com/watch?v=SFgGbD8tsOo",
    "thumbnail": "https://i.ytimg.com/vi/SFgGbD8tsOo/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "Md04HdEtn5k",
    "title": "TOPIK II 4급 팟캐스트: 외국어를 포기하지 않고 끝까지 배우는 방법",
    "channel": "Didi의 한국문화 Podcast",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 685,
    "durationLabel": "11:25",
    "levelDeck": "B2",
    "cefr": "TOPIK 4",
    "cefrBand": "TOPIK 4",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 140,
    "a2b1CoveragePct": 85,
    "accent": "서울 표준어",
    "summaryVi": "Podcast chia sẻ kinh nghiệm vượt qua giai đoạn chững lại ở trình độ trung cấp khi học ngoại ngữ.",
    "previewPhrases": [
      "슬럼프를 극복하다",
      "꾸준함의 힘",
      "성취감"
    ],
    "url": "https://www.youtube.com/watch?v=Md04HdEtn5k",
    "thumbnail": "https://i.ytimg.com/vi/Md04HdEtn5k/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "pXOhE7afBTc",
    "title": "TOPIK II 4급 비즈니스 한국어: 프로젝트 회의 진행과 의견 제안하기",
    "channel": "Business Korean Lab",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 650,
    "durationLabel": "10:50",
    "levelDeck": "B2",
    "cefr": "TOPIK 4",
    "cefrBand": "TOPIK 4",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 144,
    "a2b1CoveragePct": 84,
    "accent": "서울 표준어",
    "summaryVi": "Cách trình bày ý kiến khéo léo, phản hồi đề xuất của đối tác và tổng kết biên bản họp tại công ty Hàn.",
    "previewPhrases": [
      "제안 드리다",
      "검토해 보겠습니다",
      "일정을 조율하다"
    ],
    "url": "https://www.youtube.com/watch?v=pXOhE7afBTc",
    "thumbnail": "https://i.ytimg.com/vi/pXOhE7afBTc/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "qL1v3JHuwds",
    "title": "TOPIK II 4급 사회·기술 이슈: 인공지능 시대에 필요한 인간의 능력",
    "channel": "Sebasi Talk (세바시)",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 720,
    "durationLabel": "12:00",
    "levelDeck": "B2",
    "cefr": "TOPIK 4",
    "cefrBand": "TOPIK 4",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 146,
    "a2b1CoveragePct": 84,
    "accent": "서울 표준어",
    "summaryVi": "Bài diễn thuyết ngắn về tư duy sáng tạo, sự thấu cảm và kỹ năng hợp tác trong thời đại AI.",
    "previewPhrases": [
      "인공지능 시대",
      "창의적인 사고",
      "공감 능력"
    ],
    "url": "https://www.youtube.com/watch?v=qL1v3JHuwds",
    "thumbnail": "https://i.ytimg.com/vi/qL1v3JHuwds/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "8eizDk_1-bo",
    "title": "TOPIK II 쓰기 53번·54번 고득점 전략: 그래프 분석과 논설문 구조",
    "channel": "MasterTOPIK",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 760,
    "durationLabel": "12:40",
    "levelDeck": "B2",
    "cefr": "TOPIK 4",
    "cefrBand": "TOPIK 4",
    "tracks": [
      "exam_cert"
    ],
    "speechWpm": 138,
    "a2b1CoveragePct": 86,
    "accent": "서울 표준어",
    "summaryVi": "Công thức viết đoạn mô tả biểu đồ câu 53 và dàn ý nghị luận chuẩn mực ăn điểm cao câu 54 TOPIK II.",
    "previewPhrases": [
      "조사 결과에 따르면",
      "증가하는 추세이다",
      "해결 방안을 마련하다"
    ],
    "url": "https://www.youtube.com/watch?v=8eizDk_1-bo",
    "thumbnail": "https://i.ytimg.com/vi/8eizDk_1-bo/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "Sv-npnxLVe0",
    "title": "TOPIK II 4급 한국에서 집 구하기: 전세·월세 제도와 계약 시 주의점",
    "channel": "Didi의 한국문화 Podcast",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 640,
    "durationLabel": "10:40",
    "levelDeck": "B2",
    "cefr": "TOPIK 4",
    "cefrBand": "TOPIK 4",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 143,
    "a2b1CoveragePct": 85,
    "accent": "서울 표준어",
    "summaryVi": "Giải thích chi tiết chế độ thuê nhà Jeonse và Wolse đặc trưng của Hàn Quốc cùng lưu ý khi ký hợp đồng.",
    "previewPhrases": [
      "보증금",
      "전세와 월세",
      "부동산 계약"
    ],
    "url": "https://www.youtube.com/watch?v=Sv-npnxLVe0",
    "thumbnail": "https://i.ytimg.com/vi/Sv-npnxLVe0/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "EMUpahrg1Dg",
    "title": "TOPIK II 4급 한국의 사계절 축제와 지역 문화 여행기",
    "channel": "King Sejong Institute",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 610,
    "durationLabel": "10:10",
    "levelDeck": "B2",
    "cefr": "TOPIK 4",
    "cefrBand": "TOPIK 4",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 142,
    "a2b1CoveragePct": 85,
    "accent": "서울 표준어",
    "summaryVi": "Hành trình trải nghiệm lễ hội hoa anh đào mùa xuân, mùa thu lá đỏ và văn hóa ẩm thực vùng miền.",
    "previewPhrases": [
      "단풍 명소",
      "지역 특산물",
      "전통과 현대의 조화"
    ],
    "url": "https://www.youtube.com/watch?v=EMUpahrg1Dg",
    "thumbnail": "https://i.ytimg.com/vi/EMUpahrg1Dg/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "Eo2I6voTVnA",
    "title": "TOPIK II 5–6급 강연: 디지털 미니멀리즘과 깊은 집중의 가치",
    "channel": "Sebasi Talk (세바시)",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 890,
    "durationLabel": "14:50",
    "levelDeck": "C1",
    "cefr": "TOPIK 5–6",
    "cefrBand": "TOPIK 5–6",
    "tracks": [
      "exam_cert",
      "study_culture"
    ],
    "speechWpm": 160,
    "a2b1CoveragePct": 79,
    "accent": "서울 표준어",
    "summaryVi": "Bài giảng chuyên sâu tốc độ bản xứ về tối giản hóa kỹ thuật số và khôi phục năng lực tập trung sâu.",
    "previewPhrases": [
      "몰입의 즐거움",
      "본질에 집중하다",
      "주체적인 삶"
    ],
    "url": "https://www.youtube.com/watch?v=Eo2I6voTVnA",
    "thumbnail": "https://i.ytimg.com/vi/Eo2I6voTVnA/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "71PphbHXxxM",
    "title": "TOPIK II 5–6급 경제·비즈니스 뉴스: 글로벌 반도체 산업과 친환경 전환",
    "channel": "Korean News Briefing",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 840,
    "durationLabel": "14:00",
    "levelDeck": "C1",
    "cefr": "TOPIK 5–6",
    "cefrBand": "TOPIK 5–6",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 165,
    "a2b1CoveragePct": 78,
    "accent": "서울 아나운서 표준어",
    "summaryVi": "Bản tin phân tích kinh tế – công nghệ chuẩn phát thanh viên về ngành bán dẫn và chuyển đổi xanh.",
    "previewPhrases": [
      "부가가치를 창출하다",
      "친환경 에너지",
      "경쟁력을 확보하다"
    ],
    "url": "https://www.youtube.com/watch?v=71PphbHXxxM",
    "thumbnail": "https://i.ytimg.com/vi/71PphbHXxxM/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "MXqEBGE1aDY",
    "title": "TOPIK II 5–6급 고급 한자어·관용표현·속담 핵심 총정리",
    "channel": "MasterTOPIK",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 810,
    "durationLabel": "13:30",
    "levelDeck": "C1",
    "cefr": "TOPIK 5–6",
    "cefrBand": "TOPIK 5–6",
    "tracks": [
      "exam_cert"
    ],
    "speechWpm": 156,
    "a2b1CoveragePct": 80,
    "accent": "서울 표준어",
    "summaryVi": "Tổng hợp từ Hán-Hàn học thuật, quán dụng ngữ và tục ngữ phân loại câu điểm cao Đọc & Nghe TOPIK 5–6.",
    "previewPhrases": [
      "일석이조",
      "발을 넓히다",
      "기여도가 높다"
    ],
    "url": "https://www.youtube.com/watch?v=MXqEBGE1aDY",
    "thumbnail": "https://i.ytimg.com/vi/MXqEBGE1aDY/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "9E7W26H6_aM",
    "title": "TOPIK II 6급 직장 토론: 유연근무제와 조직 문화의 미래",
    "channel": "Business Korean Lab",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 930,
    "durationLabel": "15:30",
    "levelDeck": "C1",
    "cefr": "TOPIK 6",
    "cefrBand": "TOPIK 6",
    "tracks": [
      "work_tech",
      "communicative"
    ],
    "speechWpm": 166,
    "a2b1CoveragePct": 78,
    "accent": "서울 표준어",
    "summaryVi": "Thảo luận bàn tròn cấp độ C1 về chế độ làm việc linh hoạt, hiệu suất tổ chức và cân bằng công việc – cuộc sống.",
    "previewPhrases": [
      "유연근무제",
      "워라밸",
      "상호 신뢰"
    ],
    "url": "https://www.youtube.com/watch?v=9E7W26H6_aM",
    "thumbnail": "https://i.ytimg.com/vi/9E7W26H6_aM/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "uadRP12I6rc",
    "title": "TOPIK II 5–6급 인문 에세이: 한옥 건축에 담긴 자연과의 조화 철학",
    "channel": "KBS Culture Documentary",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 875,
    "durationLabel": "14:35",
    "levelDeck": "C1",
    "cefr": "TOPIK 5–6",
    "cefrBand": "TOPIK 5–6",
    "tracks": [
      "study_culture",
      "exam_cert"
    ],
    "speechWpm": 158,
    "a2b1CoveragePct": 79,
    "accent": "서울 표준어",
    "summaryVi": "Phim tài liệu văn hóa phân tích triết lý giao hòa cùng thiên nhiên trong kiến trúc nhà cổ Hanok.",
    "previewPhrases": [
      "자연과의 조화",
      "여백의 미",
      "지혜가 담기다"
    ],
    "url": "https://www.youtube.com/watch?v=uadRP12I6rc",
    "thumbnail": "https://i.ytimg.com/vi/uadRP12I6rc/hqdefault.jpg"
  },
  {
    "lang": "ko",
    "videoId": "igbzMt07buY",
    "title": "TOPIK II 6급 시사 대담: 고령화 사회와 세대 간 소통 해법",
    "channel": "Korean News Briefing",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 950,
    "durationLabel": "15:50",
    "levelDeck": "C1",
    "cefr": "TOPIK 6",
    "cefrBand": "TOPIK 6",
    "tracks": [
      "exam_cert",
      "study_culture"
    ],
    "speechWpm": 168,
    "a2b1CoveragePct": 77,
    "accent": "서울 아나운서 표준어",
    "summaryVi": "Đối thoại thời sự chuyên sâu về biến đổi nhân khẩu học, xã hội già hóa và sự thấu hiểu liên thế hệ.",
    "previewPhrases": [
      "세대 간 갈등",
      "사회적 공감대",
      "지속 가능한 복지"
    ],
    "url": "https://www.youtube.com/watch?v=igbzMt07buY",
    "thumbnail": "https://i.ytimg.com/vi/igbzMt07buY/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "RuGmc662HDg",
    "title": "Super Easy German (A1): Sich vorstellen und über Hobbys sprechen",
    "channel": "Easy German",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 395,
    "durationLabel": "06:35",
    "levelDeck": "A1_A2",
    "cefr": "A1",
    "cefrBand": "A1",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 98,
    "a2b1CoveragePct": 97,
    "accent": "Hochdeutsch Klar",
    "summaryVi": "Hội thoại tiếng Đức cực chậm có phụ đề song ngữ: tự giới thiệu bản thân, nơi sống và sở thích.",
    "previewPhrases": [
      "Wie heißt du",
      "Ich komme aus",
      "Freut mich"
    ],
    "url": "https://www.youtube.com/watch?v=RuGmc662HDg",
    "thumbnail": "https://i.ytimg.com/vi/RuGmc662HDg/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "7zRAEn1qXJ4",
    "title": "Deutsch A1–A2: Mein Tagesablauf vom Morgen bis zum Abend",
    "channel": "Deutsch lernen mit der DW",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 425,
    "durationLabel": "07:05",
    "levelDeck": "A1_A2",
    "cefr": "A1–A2",
    "cefrBand": "A1–A2",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 102,
    "a2b1CoveragePct": 96,
    "accent": "Hochdeutsch Klar",
    "summaryVi": "Kể về lịch sinh hoạt hàng ngày với các động từ tách phổ biến (aufstehen, einkaufen, fernsehen).",
    "previewPhrases": [
      "früh aufstehen",
      "mit dem Zug fahren",
      "einkaufen gehen"
    ],
    "url": "https://www.youtube.com/watch?v=7zRAEn1qXJ4",
    "thumbnail": "https://i.ytimg.com/vi/7zRAEn1qXJ4/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "r8HiWsBe5ko",
    "title": "Im Café und Restaurant bestellen — Alltagsdeutsch A1–A2",
    "channel": "Easy German",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 380,
    "durationLabel": "06:20",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "study_culture"
    ],
    "speechWpm": 105,
    "a2b1CoveragePct": 95,
    "accent": "Hochdeutsch Klar",
    "summaryVi": "Cách gọi đồ ăn thức uống lịch sự với 'Ich hätte gern...', xin hóa đơn và văn hóa tiền tip tại Đức.",
    "previewPhrases": [
      "Ich hätte gern",
      "Zusammen oder getrennt",
      "Stimmt so"
    ],
    "url": "https://www.youtube.com/watch?v=r8HiWsBe5ko",
    "thumbnail": "https://i.ytimg.com/vi/r8HiWsBe5ko/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "D91icSuPYQ4",
    "title": "Einkaufen im Supermarkt & auf dem Wochenmarkt (A1–A2)",
    "channel": "YourGermanTeacher",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 410,
    "durationLabel": "06:50",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "communicative",
      "study_culture"
    ],
    "speechWpm": 104,
    "a2b1CoveragePct": 95,
    "accent": "Hochdeutsch Klar",
    "summaryVi": "Từ vựng thực phẩm kèm giống der/die/das, hỏi giá và mua sắm tại siêu thị Đức.",
    "previewPhrases": [
      "der Supermarkt",
      "frisches Gemüse",
      "mit Karte zahlen"
    ],
    "url": "https://www.youtube.com/watch?v=D91icSuPYQ4",
    "thumbnail": "https://i.ytimg.com/vi/D91icSuPYQ4/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "8ZrbA_NplVc",
    "title": "Unterwegs in Deutschland: Bahnhof, Fahrkarten & nach dem Weg fragen",
    "channel": "Deutsch lernen mit der DW",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 445,
    "durationLabel": "07:25",
    "levelDeck": "A1_A2",
    "cefr": "A2",
    "cefrBand": "A2",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 106,
    "a2b1CoveragePct": 95,
    "accent": "Hochdeutsch Klar",
    "summaryVi": "Hội thoại tại nhà ga Deutsche Bahn: mua vé tàu, kiểm tra sân ga (Gleis) và hỏi đường trong thành phố.",
    "previewPhrases": [
      "der Hauptbahnhof",
      "auf Gleis drei",
      "umsteigen"
    ],
    "url": "https://www.youtube.com/watch?v=8ZrbA_NplVc",
    "thumbnail": "https://i.ytimg.com/vi/8ZrbA_NplVc/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "Yaelm87PTvg",
    "title": "Deutsche Aussprache & Artikel-Tricks: der, die oder das sicher merken",
    "channel": "YourGermanTeacher",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 520,
    "durationLabel": "08:40",
    "levelDeck": "A1_A2",
    "cefr": "A1–A2",
    "cefrBand": "A1–A2",
    "tracks": [
      "exam_cert",
      "communicative"
    ],
    "speechWpm": 100,
    "a2b1CoveragePct": 96,
    "accent": "Hochdeutsch Klar",
    "summaryVi": "Mẹo nhận diện giống danh từ der/die/das qua hậu tố (-ung, -heit, -chen, -ismus) và phát âm Umlaut chuẩn.",
    "previewPhrases": [
      "die Endung",
      "der Artikel",
      "Umlaute ä ö ü"
    ],
    "url": "https://www.youtube.com/watch?v=Yaelm87PTvg",
    "thumbnail": "https://i.ytimg.com/vi/Yaelm87PTvg/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "c_EMcNZR8x4",
    "title": "Easy German B1: Wie sieht ein typischer Tag im Studium & Ausbildung aus?",
    "channel": "Easy German",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 565,
    "durationLabel": "09:25",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "study_culture",
      "exam_cert"
    ],
    "speechWpm": 124,
    "a2b1CoveragePct": 90,
    "accent": "Hochdeutsch",
    "summaryVi": "Phỏng vấn sinh viên và học viên học nghề (Ausbildung) tại Berlin về lịch học, thực tập và đời sống.",
    "previewPhrases": [
      "die Ausbildung",
      "Vorlesung besuchen",
      "Praxiserfahrung"
    ],
    "url": "https://www.youtube.com/watch?v=c_EMcNZR8x4",
    "thumbnail": "https://i.ytimg.com/vi/c_EMcNZR8x4/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "0G_VatoYxps",
    "title": "Gesund leben im Alltag: Sport, Ernährung und Work-Life-Balance (B1)",
    "channel": "Deutsch lernen mit der DW",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 530,
    "durationLabel": "08:50",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 125,
    "a2b1CoveragePct": 90,
    "accent": "Hochdeutsch",
    "summaryVi": "Thảo luận cấp độ B1 về chế độ dinh dưỡng, đạp xe đi làm và thói quen cân bằng sức khỏe tinh thần.",
    "previewPhrases": [
      "gesunde Ernährung",
      "sich bewegen",
      "Stress abbauen"
    ],
    "url": "https://www.youtube.com/watch?v=0G_VatoYxps",
    "thumbnail": "https://i.ytimg.com/vi/0G_VatoYxps/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "CtxKpeYfKvw",
    "title": "Deutsch im Beruf B1: Telefonieren, Termine vereinbaren & E-Mails schreiben",
    "channel": "Goethe-Institut Deutsch",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 550,
    "durationLabel": "09:10",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 126,
    "a2b1CoveragePct": 89,
    "accent": "Hochdeutsch",
    "summaryVi": "Mẫu câu giao tiếp công sở chuẩn lịch sự với ngôi Sie: đặt lịch hẹn, dời lịch và viết email chuyên nghiệp.",
    "previewPhrases": [
      "einen Termin vereinbaren",
      "Sehr geehrte Damen und Herren",
      "Bescheid geben"
    ],
    "url": "https://www.youtube.com/watch?v=CtxKpeYfKvw",
    "thumbnail": "https://i.ytimg.com/vi/CtxKpeYfKvw/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "u8M5d4XyNYQ",
    "title": "Reisen durch Deutschland & Österreich: Kultur, Natur und Städte (B1)",
    "channel": "Easy German",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 595,
    "durationLabel": "09:55",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 128,
    "a2b1CoveragePct": 89,
    "accent": "Hochdeutsch",
    "summaryVi": "Hành trình khám phá München, dãy Alps và văn hóa bảo vệ môi trường trong đời sống người Đức.",
    "previewPhrases": [
      "öffentliche Verkehrsmittel",
      "sehenswert",
      "Mülltrennung"
    ],
    "url": "https://www.youtube.com/watch?v=u8M5d4XyNYQ",
    "thumbnail": "https://i.ytimg.com/vi/u8M5d4XyNYQ/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "8Vmwekr6WN4",
    "title": "Goethe-Zertifikat B1 Training: Nebensätze mit weil, obwohl, dass & wenn",
    "channel": "YourGermanTeacher",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 630,
    "durationLabel": "10:30",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "exam_cert"
    ],
    "speechWpm": 120,
    "a2b1CoveragePct": 91,
    "accent": "Hochdeutsch Klar",
    "summaryVi": "Hệ thống quy tắc đẩy động từ xuống cuối câu phụ (Nebensatz) và cách nối câu ăn điểm phần Schreiben B1.",
    "previewPhrases": [
      "der Nebensatz",
      "obwohl",
      "Verb am Ende"
    ],
    "url": "https://www.youtube.com/watch?v=8Vmwekr6WN4",
    "thumbnail": "https://i.ytimg.com/vi/8Vmwekr6WN4/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "Lg5P2w_Ro1c",
    "title": "Digitaler Alltag in Deutschland: Apps, Datenschutz und Online-Banking (B1)",
    "channel": "Deutsch lernen mit der DW",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 515,
    "durationLabel": "08:35",
    "levelDeck": "B1",
    "cefr": "B1",
    "cefrBand": "B1",
    "tracks": [
      "work_tech",
      "study_culture"
    ],
    "speechWpm": 127,
    "a2b1CoveragePct": 89,
    "accent": "Hochdeutsch",
    "summaryVi": "Từ vựng thực tế về ứng dụng số, thói quen bảo vệ dữ liệu cá nhân (Datenschutz) và dịch vụ trực tuyến.",
    "previewPhrases": [
      "der Datenschutz",
      "herunterladen",
      "digitalisieren"
    ],
    "url": "https://www.youtube.com/watch?v=Lg5P2w_Ro1c",
    "thumbnail": "https://i.ytimg.com/vi/Lg5P2w_Ro1c/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "G-WTBhyoK7o",
    "title": "Easy German B2: Wie lernt man Fremdsprachen effektiv und nachhaltig?",
    "channel": "Easy German",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 695,
    "durationLabel": "11:35",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 140,
    "a2b1CoveragePct": 85,
    "accent": "Hochdeutsch",
    "summaryVi": "Cuộc trò chuyện sâu sắc về phương pháp duy trì động lực học ngoại ngữ và vượt qua nỗi sợ mắc lỗi.",
    "previewPhrases": [
      "Fortschritte machen",
      "dranbleiben",
      "Sprachgefühl"
    ],
    "url": "https://www.youtube.com/watch?v=G-WTBhyoK7o",
    "thumbnail": "https://i.ytimg.com/vi/G-WTBhyoK7o/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "WgmG_I2d5OE",
    "title": "Business Deutsch B2: Vorstellungsgespräch & Projektbesprechung im Team",
    "channel": "Deutsch lernen mit der DW",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 670,
    "durationLabel": "11:10",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 143,
    "a2b1CoveragePct": 84,
    "accent": "Hochdeutsch",
    "summaryVi": "Mô phỏng phỏng vấn tuyển dụng và cuộc họp dự án kỹ thuật tại doanh nghiệp Đức với cụm Nomen-Verb.",
    "previewPhrases": [
      "eine Entscheidung treffen",
      "Verantwortung übernehmen",
      "zur Verfügung stehen"
    ],
    "url": "https://www.youtube.com/watch?v=WgmG_I2d5OE",
    "thumbnail": "https://i.ytimg.com/vi/WgmG_I2d5OE/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "OOOogcObFig",
    "title": "Künstliche Intelligenz und Automatisierung in der deutschen Industrie (B2)",
    "channel": "DW Wissen",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 680,
    "durationLabel": "11:20",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 145,
    "a2b1CoveragePct": 84,
    "accent": "Hochdeutsch",
    "summaryVi": "Phóng sự khoa học công nghệ về ứng dụng AI và robot tự động hóa trong các nhà máy kỹ thuật Đức.",
    "previewPhrases": [
      "künstliche Intelligenz",
      "Automatisierung",
      "Forschung und Entwicklung"
    ],
    "url": "https://www.youtube.com/watch?v=OOOogcObFig",
    "thumbnail": "https://i.ytimg.com/vi/OOOogcObFig/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "j8CNbA765fg",
    "title": "Goethe B2 Schreiben & Sprechen: Argumentieren mit Redemitteln & Konjunktiv II",
    "channel": "Benjamin - Der Deutschlehrer",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 745,
    "durationLabel": "12:25",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "exam_cert"
    ],
    "speechWpm": 138,
    "a2b1CoveragePct": 86,
    "accent": "Hochdeutsch",
    "summaryVi": "Trọn bộ cấu trúc nêu luận điểm, phản biện hai chiều và dùng Konjunktiv II lịch sự trong kỳ thi B2.",
    "previewPhrases": [
      "meiner Ansicht nach",
      "einerseits ... andererseits",
      "es wäre sinnvoll"
    ],
    "url": "https://www.youtube.com/watch?v=j8CNbA765fg",
    "thumbnail": "https://i.ytimg.com/vi/j8CNbA765fg/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "yHaT4zOcvJc",
    "title": "Wohnungssuche & WG-Leben in deutschen Großstädten (B2)",
    "channel": "Easy German",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 640,
    "durationLabel": "10:40",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 144,
    "a2b1CoveragePct": 85,
    "accent": "Hochdeutsch",
    "summaryVi": "Kinh nghiệm tìm thuê căn hộ và phỏng vấn vào nhà ở ghép (WG-Casting) tại Berlin, Hamburg và München.",
    "previewPhrases": [
      "die Wohngemeinschaft",
      "der Mietvertrag",
      "Nebenkosten"
    ],
    "url": "https://www.youtube.com/watch?v=yHaT4zOcvJc",
    "thumbnail": "https://i.ytimg.com/vi/yHaT4zOcvJc/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "JS8AYro4J_o",
    "title": "Erneuerbare Energien & Nachhaltigkeit im europäischen Alltag (B2)",
    "channel": "DW Wissen",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 625,
    "durationLabel": "10:25",
    "levelDeck": "B2",
    "cefr": "B2",
    "cefrBand": "B2",
    "tracks": [
      "study_culture",
      "exam_cert"
    ],
    "speechWpm": 142,
    "a2b1CoveragePct": 85,
    "accent": "Hochdeutsch",
    "summaryVi": "Tìm hiểu quá trình chuyển đổi năng lượng tái tạo (Energiewende) và lối sống xanh tại châu Âu.",
    "previewPhrases": [
      "erneuerbare Energien",
      "Klimaschutz",
      "nachhaltig handeln"
    ],
    "url": "https://www.youtube.com/watch?v=JS8AYro4J_o",
    "thumbnail": "https://i.ytimg.com/vi/JS8AYro4J_o/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "vNkUPfSWxkQ",
    "title": "Easy German Podcast C1: Tiefe Konzentration in einer abgelenkten Welt",
    "channel": "Easy German",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 910,
    "durationLabel": "15:10",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "exam_cert",
      "study_culture"
    ],
    "speechWpm": 158,
    "a2b1CoveragePct": 79,
    "accent": "Hochdeutsch",
    "summaryVi": "Thảo luận chuyên sâu cấp độ C1 về văn hóa làm việc sâu, tư duy phản biện và quản trị sự chú ý.",
    "previewPhrases": [
      "Aufmerksamkeitsspanne",
      "kritisches Denken",
      "sich vertiefen in"
    ],
    "url": "https://www.youtube.com/watch?v=vNkUPfSWxkQ",
    "thumbnail": "https://i.ytimg.com/vi/vNkUPfSWxkQ/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "oCTqoaNss6c",
    "title": "Wirtschaft & Innovation C1: Deutschlands Mittelstand im globalen Wettbewerb",
    "channel": "DW Wirtschaft",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 865,
    "durationLabel": "14:25",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 162,
    "a2b1CoveragePct": 78,
    "accent": "Hochdeutsch",
    "summaryVi": "Phân tích chiến lược đổi mới sáng tạo của khối doanh nghiệp vừa và nhỏ (Mittelstand) Đức trên toàn cầu.",
    "previewPhrases": [
      "Wettbewerbsfähigkeit",
      "Innovationskraft",
      "Wertschöpfungskette"
    ],
    "url": "https://www.youtube.com/watch?v=oCTqoaNss6c",
    "thumbnail": "https://i.ytimg.com/vi/oCTqoaNss6c/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "ty79cvCnA90",
    "title": "C1 & TestDaF Akademisches Deutsch: Nominalstil & Partizipialattribute",
    "channel": "Benjamin - Der Deutschlehrer",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 830,
    "durationLabel": "13:50",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "exam_cert",
      "study_culture"
    ],
    "speechWpm": 154,
    "a2b1CoveragePct": 80,
    "accent": "Hochdeutsch",
    "summaryVi": "Chuyển đổi mệnh đề quan hệ sang định ngữ phân từ mở rộng và phong cách danh từ hóa trong văn bản đại học.",
    "previewPhrases": [
      "Partizipialattribut",
      "Nominalisierung",
      "wissenschaftlicher Stil"
    ],
    "url": "https://www.youtube.com/watch?v=ty79cvCnA90",
    "thumbnail": "https://i.ytimg.com/vi/ty79cvCnA90/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "GvEn68ZUQy4",
    "title": "Zukunftstechnologien C1: Quantencomputer und ethische Fragen der KI",
    "channel": "Terra X Lesch & Co",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 905,
    "durationLabel": "15:05",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 164,
    "a2b1CoveragePct": 78,
    "accent": "Hochdeutsch",
    "summaryVi": "Bài giảng khoa học uy tín bàn về máy tính lượng tử và khung đạo đức cho trí tuệ nhân tạo tại châu Âu.",
    "previewPhrases": [
      "ethische Verantwortung",
      "Quantencomputing",
      "gesellschaftlicher Wandel"
    ],
    "url": "https://www.youtube.com/watch?v=GvEn68ZUQy4",
    "thumbnail": "https://i.ytimg.com/vi/GvEn68ZUQy4/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "JDub9fmIpxE",
    "title": "Kultur & Philosophie C1: Architektur, Bauhaus und modernes Design",
    "channel": "ARTEde Kultur",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 880,
    "durationLabel": "14:40",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "study_culture",
      "exam_cert"
    ],
    "speechWpm": 157,
    "a2b1CoveragePct": 79,
    "accent": "Hochdeutsch",
    "summaryVi": "Khám phá di sản trường phái thiết kế Bauhaus và triết lý tối giản công năng trong kiến trúc hiện đại Đức.",
    "previewPhrases": [
      "Form folgt Funktion",
      "Architekturgeschichte",
      "Ästhetik"
    ],
    "url": "https://www.youtube.com/watch?v=JDub9fmIpxE",
    "thumbnail": "https://i.ytimg.com/vi/JDub9fmIpxE/hqdefault.jpg"
  },
  {
    "lang": "de",
    "videoId": "NLnBxR-qCUE",
    "title": "C1 Debatte: Vier-Tage-Woche, Produktivität und demografischer Wandel",
    "channel": "DW Debatte",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 960,
    "durationLabel": "16:00",
    "levelDeck": "C1",
    "cefr": "C1",
    "cefrBand": "C1",
    "tracks": [
      "work_tech",
      "communicative"
    ],
    "speechWpm": 166,
    "a2b1CoveragePct": 77,
    "accent": "Hochdeutsch",
    "summaryVi": "Tranh luận chuyên gia về tuần làm việc 4 ngày, năng suất lao động và bài toán thiếu hụt nhân lực kỹ thuật.",
    "previewPhrases": [
      "Fachkräftemangel",
      "Produktivitätssteigerung",
      "Arbeitszeitmodell"
    ],
    "url": "https://www.youtube.com/watch?v=NLnBxR-qCUE",
    "thumbnail": "https://i.ytimg.com/vi/NLnBxR-qCUE/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "rGrBHiuPlT0",
    "title": "JLPT N5 やさしい日本語会話：はじめての自己紹介とあいさつ",
    "channel": "Comprehensible Japanese",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 370,
    "durationLabel": "06:10",
    "levelDeck": "A1_A2",
    "cefr": "N5",
    "cefrBand": "N5",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 96,
    "a2b1CoveragePct": 97,
    "accent": "東京標準語",
    "summaryVi": "Hội thoại tiếng Nhật cực chậm cho người mới bắt đầu: chào hỏi, giới thiệu bản thân với です/ます.",
    "previewPhrases": [
      "はじめまして",
      "よろしくお願いします",
      "出身はどこですか"
    ],
    "url": "https://www.youtube.com/watch?v=rGrBHiuPlT0",
    "thumbnail": "https://i.ytimg.com/vi/rGrBHiuPlT0/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "4K10HB3-bdk",
    "title": "JLPT N5 ゆっくり聞く日本語：私の毎日のルーティン（朝から夜まで）",
    "channel": "Easy Japanese Podcast",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 415,
    "durationLabel": "06:55",
    "levelDeck": "A1_A2",
    "cefr": "N5",
    "cefrBand": "N5",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 98,
    "a2b1CoveragePct": 96,
    "accent": "東京標準語",
    "summaryVi": "Luyện nghe chậm kèm phụ đề Kanji – Furigana về các hoạt động từ lúc thức dậy đến khi đi ngủ.",
    "previewPhrases": [
      "朝起きる",
      "電車に乗る",
      "晩ご飯を食べる"
    ],
    "url": "https://www.youtube.com/watch?v=4K10HB3-bdk",
    "thumbnail": "https://i.ytimg.com/vi/4K10HB3-bdk/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "d6OwMhnYg0s",
    "title": "JLPT N5 日本のレストランとコンビニで使える基本フレーズ",
    "channel": "NihongoDekita with Sayaka",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 390,
    "durationLabel": "06:30",
    "levelDeck": "A1_A2",
    "cefr": "N5",
    "cefrBand": "N5",
    "tracks": [
      "communicative",
      "study_culture"
    ],
    "speechWpm": 102,
    "a2b1CoveragePct": 95,
    "accent": "東京標準語",
    "summaryVi": "Mẫu câu thực tế khi vào cửa hàng tiện lợi (Konbini) và gọi món tại quán ăn Nhật Bản.",
    "previewPhrases": [
      "これをください",
      "袋はいりません",
      "お会計お願いします"
    ],
    "url": "https://www.youtube.com/watch?v=d6OwMhnYg0s",
    "thumbnail": "https://i.ytimg.com/vi/d6OwMhnYg0s/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "PFJZdvrghgI",
    "title": "JLPT N5 週末の予定と趣味について話そう（〜たいです・〜ませんか）",
    "channel": "Comprehensible Japanese",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 430,
    "durationLabel": "07:10",
    "levelDeck": "A1_A2",
    "cefr": "N5",
    "cefrBand": "N5",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 102,
    "a2b1CoveragePct": 95,
    "accent": "東京標準語",
    "summaryVi": "Cách nói về sở thích cuối tuần và rủ bạn bè cùng đi chơi lịch sự bằng cấu trúc 〜ませんか.",
    "previewPhrases": [
      "週末は何をしますか",
      "映画を見たいです",
      "一緒に行きませんか"
    ],
    "url": "https://www.youtube.com/watch?v=PFJZdvrghgI",
    "thumbnail": "https://i.ytimg.com/vi/PFJZdvrghgI/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "rVv0Dahau-k",
    "title": "JLPT N5 駅での切符の買い方と道を聞く表現（東京・京都旅行）",
    "channel": "Easy Japanese",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 405,
    "durationLabel": "06:45",
    "levelDeck": "A1_A2",
    "cefr": "N5",
    "cefrBand": "N5",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 104,
    "a2b1CoveragePct": 95,
    "accent": "東京標準語",
    "summaryVi": "Từ vựng và hội thoại hỏi đường đến nhà ga, xem bảng tàu điện và dùng thẻ IC Suica/Pasmo.",
    "previewPhrases": [
      "駅はどこですか",
      "乗り換え",
      "まっすぐ行ってください"
    ],
    "url": "https://www.youtube.com/watch?v=rVv0Dahau-k",
    "thumbnail": "https://i.ytimg.com/vi/rVv0Dahau-k/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "BckC9gXghIc",
    "title": "五十音の発音と長音・促音（っ）・撥音（ん）のリズム練習",
    "channel": "Sambon Juku (三本塾)",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 485,
    "durationLabel": "08:05",
    "levelDeck": "A1_A2",
    "cefr": "N5",
    "cefrBand": "N5",
    "tracks": [
      "exam_cert",
      "communicative"
    ],
    "speechWpm": 100,
    "a2b1CoveragePct": 96,
    "accent": "東京標準語",
    "summaryVi": "Làm chủ nhịp phách Mora tiếng Nhật: phân biệt rõ trường âm, xúc âm (っ) và âm mũi (ん).",
    "previewPhrases": [
      "長音と促音",
      "日本語のリズム",
      "正しい発音"
    ],
    "url": "https://www.youtube.com/watch?v=BckC9gXghIc",
    "thumbnail": "https://i.ytimg.com/vi/BckC9gXghIc/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "q89xqLs-eNY",
    "title": "JLPT N4 日本の留学生ライフ：大学の授業とアルバイト体験",
    "channel": "Easy Japanese",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 540,
    "durationLabel": "09:00",
    "levelDeck": "B1",
    "cefr": "N4",
    "cefrBand": "N4",
    "tracks": [
      "study_culture",
      "exam_cert"
    ],
    "speechWpm": 120,
    "a2b1CoveragePct": 91,
    "accent": "東京標準語",
    "summaryVi": "Câu chuyện thực tế của du học sinh tại Tokyo: lịch học trên giảng đường, làm thêm và kết bạn.",
    "previewPhrases": [
      "留学生活",
      "アルバイト",
      "慣れてきました"
    ],
    "url": "https://www.youtube.com/watch?v=q89xqLs-eNY",
    "thumbnail": "https://i.ytimg.com/vi/q89xqLs-eNY/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "uAgTIfWQ_Xs",
    "title": "JLPT N4 自然な日常会話：健康のために続けている習慣",
    "channel": "YUYUの日本語Podcast",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 520,
    "durationLabel": "08:40",
    "levelDeck": "B1",
    "cefr": "N4",
    "cefrBand": "N4",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 124,
    "a2b1CoveragePct": 90,
    "accent": "東京標準語",
    "summaryVi": "Hội thoại tự nhiên cấp độ N4 về cách giữ sức khỏe, tự nấu bento và đi bộ mỗi ngày.",
    "previewPhrases": [
      "健康のために",
      "お弁当を作る",
      "早寝早起き"
    ],
    "url": "https://www.youtube.com/watch?v=uAgTIfWQ_Xs",
    "thumbnail": "https://i.ytimg.com/vi/uAgTIfWQ_Xs/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "6wtRFRHsxKg",
    "title": "JLPT N4 職場の基本マナー：「ほうれんそう（報連相）」と丁寧な依頼",
    "channel": "Sambon Juku (三本塾)",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 555,
    "durationLabel": "09:15",
    "levelDeck": "B1",
    "cefr": "N4",
    "cefrBand": "N4",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 125,
    "a2b1CoveragePct": 90,
    "accent": "東京標準語",
    "summaryVi": "Văn hóa Báo cáo – Liên lạc – Thảo luận (Hou-Ren-Sou) và cách nhờ đồng nghiệp lịch sự với 〜ていただけますか.",
    "previewPhrases": [
      "報連相",
      "確認していただけますか",
      "お疲れ様です"
    ],
    "url": "https://www.youtube.com/watch?v=6wtRFRHsxKg",
    "thumbnail": "https://i.ytimg.com/vi/6wtRFRHsxKg/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "Ek3HXMOPJOE",
    "title": "JLPT N4 京都・鎌倉の四季と日本の伝統文化めぐり",
    "channel": "Comprehensible Japanese",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 575,
    "durationLabel": "09:35",
    "levelDeck": "B1",
    "cefr": "N4",
    "cefrBand": "N4",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 122,
    "a2b1CoveragePct": 90,
    "accent": "東京標準語",
    "summaryVi": "Khám phá chùa cổ Kyoto, trà đạo và vẻ đẹp bốn mùa Nhật Bản qua giọng kể rõ ràng, ấm áp.",
    "previewPhrases": [
      "紅葉の季節",
      "神社とお寺",
      "伝統文化"
    ],
    "url": "https://www.youtube.com/watch?v=Ek3HXMOPJOE",
    "thumbnail": "https://i.ytimg.com/vi/Ek3HXMOPJOE/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "HAdmKhVjVs8",
    "title": "JLPT N4 文法総まとめ：「あげる・もらう・くれる」と条件表現の使い分け",
    "channel": "Nihongo no Mori (日本語の森)",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 625,
    "durationLabel": "10:25",
    "levelDeck": "B1",
    "cefr": "N4",
    "cefrBand": "N4",
    "tracks": [
      "exam_cert"
    ],
    "speechWpm": 120,
    "a2b1CoveragePct": 91,
    "accent": "東京標準語",
    "summaryVi": "Giải thích trực quan hệ thống động từ Cho – Nhận và 4 cấu trúc điều kiện (と・ば・たら・なら) không bao giờ nhầm.",
    "previewPhrases": [
      "てあげる・てもらう",
      "条件の使い分け",
      "〜ようになる"
    ],
    "url": "https://www.youtube.com/watch?v=HAdmKhVjVs8",
    "thumbnail": "https://i.ytimg.com/vi/HAdmKhVjVs8/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "XcgzoXpi-ms",
    "title": "JLPT N4 日本のキャッシュレス決済と便利なスマホアプリ",
    "channel": "YUYUの日本語Podcast",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 500,
    "durationLabel": "08:20",
    "levelDeck": "B1",
    "cefr": "N4",
    "cefrBand": "N4",
    "tracks": [
      "study_culture",
      "work_tech"
    ],
    "speechWpm": 126,
    "a2b1CoveragePct": 89,
    "accent": "東京標準語",
    "summaryVi": "Từ vựng ứng dụng tra tàu điện (Norikae Annai), thanh toán không tiền mặt và mua sắm trực tuyến tại Nhật.",
    "previewPhrases": [
      "キャッシュレス",
      "乗換案内",
      "便利になる"
    ],
    "url": "https://www.youtube.com/watch?v=XcgzoXpi-ms",
    "thumbnail": "https://i.ytimg.com/vi/XcgzoXpi-ms/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "C9VabhxOPbA",
    "title": "JLPT N3 日本語ポッドキャスト：語学が伸びる人の共通点と勉強法",
    "channel": "YUYUの日本語Podcast",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 680,
    "durationLabel": "11:20",
    "levelDeck": "B2",
    "cefr": "N3",
    "cefrBand": "N3",
    "tracks": [
      "communicative",
      "exam_cert"
    ],
    "speechWpm": 138,
    "a2b1CoveragePct": 85,
    "accent": "東京標準語",
    "summaryVi": "Podcast chia sẻ điểm chung của những người học giỏi ngoại ngữ: tiếp xúc ngữ cảnh thật và lặp lại chủ động.",
    "previewPhrases": [
      "共通点",
      "アウトプット",
      "継続するコツ"
    ],
    "url": "https://www.youtube.com/watch?v=C9VabhxOPbA",
    "thumbnail": "https://i.ytimg.com/vi/C9VabhxOPbA/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "_-BqxkeAckA",
    "title": "JLPT N3 ビジネス日本語＆IT現場：定例ミーティングと進捗報告",
    "channel": "Sambon Juku (三本塾)",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 660,
    "durationLabel": "11:00",
    "levelDeck": "B2",
    "cefr": "N3",
    "cefrBand": "N3",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 142,
    "a2b1CoveragePct": 84,
    "accent": "東京標準語",
    "summaryVi": "Mẫu câu báo cáo tiến độ dự án IT/BrSE, nêu vấn đề phát sinh và đề xuất giải pháp trong cuộc họp với khách Nhật.",
    "previewPhrases": [
      "進捗状況",
      "課題が発生する",
      "対応策を検討する"
    ],
    "url": "https://www.youtube.com/watch?v=_-BqxkeAckA",
    "thumbnail": "https://i.ytimg.com/vi/_-BqxkeAckA/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "YxM_UoHcbDA",
    "title": "JLPT N3 テクノロジーと暮らし：AI翻訳時代に外国語を学ぶ意味",
    "channel": "Sambon Juku (三本塾)",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 690,
    "durationLabel": "11:30",
    "levelDeck": "B2",
    "cefr": "N3",
    "cefrBand": "N3",
    "tracks": [
      "work_tech",
      "communicative"
    ],
    "speechWpm": 142,
    "a2b1CoveragePct": 84,
    "accent": "東京標準語",
    "summaryVi": "Góc nhìn sâu sắc về lý do việc tự mình nói và thấu hiểu văn hóa vẫn không thể thay thế bởi máy dịch AI.",
    "previewPhrases": [
      "AI翻訳",
      "心のつながり",
      "ニュアンスを伝える"
    ],
    "url": "https://www.youtube.com/watch?v=YxM_UoHcbDA",
    "thumbnail": "https://i.ytimg.com/vi/YxM_UoHcbDA/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "gv6Vp1c_vu8",
    "title": "JLPT N3 読解＆聴解スコアアップ：逆接・理由・受身使役の重要文型",
    "channel": "Nihongo no Mori (日本語の森)",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 740,
    "durationLabel": "12:20",
    "levelDeck": "B2",
    "cefr": "N3",
    "cefrBand": "N3",
    "tracks": [
      "exam_cert"
    ],
    "speechWpm": 136,
    "a2b1CoveragePct": 86,
    "accent": "東京標準語",
    "summaryVi": "Chiến thuật nắm bắt mạch logic bài đọc hiểu N3 và phân biệt nhanh thể Bị động – Sai khiến.",
    "previewPhrases": [
      "受身形と使役形",
      "〜にもかかわらず",
      "筆者の主張"
    ],
    "url": "https://www.youtube.com/watch?v=gv6Vp1c_vu8",
    "thumbnail": "https://i.ytimg.com/vi/gv6Vp1c_vu8/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "k48AD9FlqLA",
    "title": "JLPT N3 日本での一人暮らし：部屋探し・賃貸契約とゴミ分別のルール",
    "channel": "YUYUの日本語Podcast",
    "category": "life",
    "categoryLabel": "🌱 Đời sống & Gia đình",
    "durationSec": 635,
    "durationLabel": "10:35",
    "levelDeck": "B2",
    "cefr": "N3",
    "cefrBand": "N3",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 140,
    "a2b1CoveragePct": 85,
    "accent": "東京標準語",
    "summaryVi": "Kinh nghiệm tìm thuê nhà tại Nhật (tiền lễ Reikin, tiền cọc Shikikin) và quy tắc phân loại rác sinh hoạt.",
    "previewPhrases": [
      "敷金と礼金",
      "賃貸契約",
      "ゴミの分別"
    ],
    "url": "https://www.youtube.com/watch?v=k48AD9FlqLA",
    "thumbnail": "https://i.ytimg.com/vi/k48AD9FlqLA/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "dtAvmNUriDY",
    "title": "JLPT N3 日本各地の食文化と温泉旅行の魅力を語る",
    "channel": "Easy Japanese Podcast",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 615,
    "durationLabel": "10:15",
    "levelDeck": "B2",
    "cefr": "N3",
    "cefrBand": "N3",
    "tracks": [
      "study_culture",
      "communicative"
    ],
    "speechWpm": 140,
    "a2b1CoveragePct": 85,
    "accent": "東京標準語",
    "summaryVi": "Trò chuyện tự nhiên về văn hóa tắm suối nước nóng Onsen, lữ quán Ryokan và ẩm thực theo mùa Shun (旬).",
    "previewPhrases": [
      "温泉旅館",
      "旬の食材",
      "おもてなし"
    ],
    "url": "https://www.youtube.com/watch?v=dtAvmNUriDY",
    "thumbnail": "https://i.ytimg.com/vi/dtAvmNUriDY/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "Nqv0xOu-4oM",
    "title": "JLPT N2–N1 教養トーク：情報過多の時代における「深い読書」の力",
    "channel": "Sambon Juku Advanced",
    "category": "school",
    "categoryLabel": "🏫 Trường học & Kỹ năng",
    "durationSec": 900,
    "durationLabel": "15:00",
    "levelDeck": "C1",
    "cefr": "N2–N1",
    "cefrBand": "N2–N1",
    "tracks": [
      "exam_cert",
      "study_culture"
    ],
    "speechWpm": 158,
    "a2b1CoveragePct": 79,
    "accent": "東京標準語",
    "summaryVi": "Bài nói chuyện học thuật về giá trị của tư duy hệ thống và thói quen đọc sách chuyên sâu giữa thời đại số.",
    "previewPhrases": [
      "思考を深める",
      "多角的な視点",
      "本質を見極める"
    ],
    "url": "https://www.youtube.com/watch?v=Nqv0xOu-4oM",
    "thumbnail": "https://i.ytimg.com/vi/Nqv0xOu-4oM/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "SmxSCZzV7j0",
    "title": "JLPT N2–N1 実践ビジネス敬語：取引先との交渉・謝罪・提案メール",
    "channel": "Nihongo no Mori Business",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 855,
    "durationLabel": "14:15",
    "levelDeck": "C1",
    "cefr": "N2–N1",
    "cefrBand": "N2–N1",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 160,
    "a2b1CoveragePct": 78,
    "accent": "東京標準語",
    "summaryVi": "Làm chủ Tôn kính ngữ & Khiêm nhường ngữ nâng cao khi đàm phán hợp đồng và viết email cho đối tác Nhật.",
    "previewPhrases": [
      "ご査収のほど",
      "恐れ入りますが",
      "前向きに検討いたします"
    ],
    "url": "https://www.youtube.com/watch?v=SmxSCZzV7j0",
    "thumbnail": "https://i.ytimg.com/vi/SmxSCZzV7j0/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "dUk38cYzGYo",
    "title": "JLPT N2–N1 硬い表現・複合語・必須文法（〜ざるを得ない・〜に越したことはない）",
    "channel": "Nihongo no Mori (日本語の森)",
    "category": "exam",
    "categoryLabel": "🎓 Chiến thuật Thi cử",
    "durationSec": 820,
    "durationLabel": "13:40",
    "levelDeck": "C1",
    "cefr": "N2–N1",
    "cefrBand": "N2–N1",
    "tracks": [
      "exam_cert"
    ],
    "speechWpm": 155,
    "a2b1CoveragePct": 80,
    "accent": "東京標準語",
    "summaryVi": "Hệ thống các mẫu ngữ pháp văn viết trang trọng và từ ghép Hán tự xuất hiện nhiều nhất trong đề đọc N2–N1.",
    "previewPhrases": [
      "〜ざるを得ない",
      "〜に越したことはない",
      "〜を踏まえて"
    ],
    "url": "https://www.youtube.com/watch?v=dUk38cYzGYo",
    "thumbnail": "https://i.ytimg.com/vi/dUk38cYzGYo/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "-AXyOWX5xBo",
    "title": "JLPT N1 経済・技術ニュース解説：日本のロボティクスと再生可能エネルギー",
    "channel": "ANN/NHK News Explain",
    "category": "tech",
    "categoryLabel": "💻 Công nghệ & AI",
    "durationSec": 870,
    "durationLabel": "14:30",
    "levelDeck": "C1",
    "cefr": "N1",
    "cefrBand": "N1",
    "tracks": [
      "work_tech",
      "exam_cert"
    ],
    "speechWpm": 165,
    "a2b1CoveragePct": 77,
    "accent": "NHKアナウンサー標準語",
    "summaryVi": "Bản tin phân tích công nghệ robot chính xác, bán dẫn và lộ trình năng lượng sạch tại Nhật Bản.",
    "previewPhrases": [
      "最先端技術",
      "少子高齢化対策",
      "持続可能な社会"
    ],
    "url": "https://www.youtube.com/watch?v=-AXyOWX5xBo",
    "thumbnail": "https://i.ytimg.com/vi/-AXyOWX5xBo/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "ewk3mVM4o8Q",
    "title": "JLPT N2–N1 日本文化論：「わび・さび」とミニマリズムの美学",
    "channel": "Japan Culture Essay",
    "category": "travel",
    "categoryLabel": "✈️ Du lịch & Văn hóa",
    "durationSec": 895,
    "durationLabel": "14:55",
    "levelDeck": "C1",
    "cefr": "N2–N1",
    "cefrBand": "N2–N1",
    "tracks": [
      "study_culture",
      "exam_cert"
    ],
    "speechWpm": 156,
    "a2b1CoveragePct": 79,
    "accent": "東京標準語",
    "summaryVi": "Tiểu luận văn hóa chuyên sâu về triết lý mỹ học Wabi-Sabi, nghệ thuật tối giản và tinh thần thủ công Takumi.",
    "previewPhrases": [
      "わび・さび",
      "職人気質",
      "調和の精神"
    ],
    "url": "https://www.youtube.com/watch?v=ewk3mVM4o8Q",
    "thumbnail": "https://i.ytimg.com/vi/ewk3mVM4o8Q/hqdefault.jpg"
  },
  {
    "lang": "ja",
    "videoId": "4EeTnIV05j4",
    "title": "JLPT N1 働き方改革ディスカッション：リモートワークと日本企業の変化",
    "channel": "Sambon Juku Advanced",
    "category": "work",
    "categoryLabel": "💼 Công sở & Kinh doanh",
    "durationSec": 945,
    "durationLabel": "15:45",
    "levelDeck": "C1",
    "cefr": "N1",
    "cefrBand": "N1",
    "tracks": [
      "work_tech",
      "communicative"
    ],
    "speechWpm": 166,
    "a2b1CoveragePct": 77,
    "accent": "東京標準語",
    "summaryVi": "Thảo luận chuyên sâu về cải cách văn hóa làm việc (Hatarakikata Kaikaku), làm việc từ xa và đánh giá theo hiệu quả.",
    "previewPhrases": [
      "働き方改革",
      "生産性の向上",
      "柔軟な働き方"
    ],
    "url": "https://www.youtube.com/watch?v=4EeTnIV05j4",
    "thumbnail": "https://i.ytimg.com/vi/4EeTnIV05j4/hqdefault.jpg"
  }
];
const LEVEL_DECK_META =[
{key:'A1_A2',label:'🌱 Bộ Sơ cấp A1–A2 (30 Video)',shortLabel:'🌱 Bộ A1–A2' },
{key:'B1',label:'⚡ Bộ Trung cấp B1 (30 Video)',shortLabel:'⚡ Bộ B1' },
{key:'B2',label:'🔥 Bộ Trung cao B2 (30 Video)',shortLabel:'🔥 Bộ B2' },
{key:'C1',label:'👑 Bộ Nâng cao C1 (30 Video)',shortLabel:'👑 Bộ C1' },
{key:'all',label:'✨ Tất cả 4 Bộ (120 Video)',shortLabel:'✨ Tất cả (120)' }
];
const TRACK_FILTER_META =[
{key:'all',label:'🎯 Mọi mục tiêu' },
{key:'communicative',label:'💬 Giao tiếp' },
{key:'ielts',label:'🎓 IELTS' },
{key:'toeic',label:'💼 TOEIC' },
{key:'thpt',label:'🏫 Thi THPT' },
{key:'work_tech',label:'🚀 Công sở & IT' }
];
const CATEGORY_META =[
{key:'all',label:'✨ Tất cả chủ đề' },
{key:'life',label:'🌱 Đời sống & Gia đình' },
{key:'school',label:'🏫 Trường học & Kỹ năng' },
{key:'work',label:'💼 Công sở & Kinh doanh' },
{key:'travel',label:'✈️ Du lịch & Văn hóa' },
{key:'tech',label:'💻 Công nghệ & AI' },
{key:'science',label:'🔬 Khoa học & Môi trường' },
{key:'exam',label:'🎓 Chiến thuật Thi cử' },
{key:'music',label:'🎵 Âm nhạc & Sáng tạo' }
];
const DIFFICULTY_FILTERS =LEVEL_DECK_META;

function normalizeVideoLang(raw) {
const normFn =root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
if (typeof normFn ==='function') return normFn(raw);
const s =String(raw || '').trim().toLowerCase();
if (s ==='zh' || s.startsWith('zh-')) return 'zh';
if (s ==='ko' || s.startsWith('ko-')) return 'ko';
if (s ==='de' || s.startsWith('de-')) return 'de';
if (s ==='ja' || s.startsWith('ja-')) return 'ja';
return 'en';
}

function getLevelDeckMetaForLang(langId ='en') {
const lg =normalizeVideoLang(langId);
const langVideos =EXPLORE_VIDEO_CATALOG.filter((v) => (v.lang || 'en') ===lg);
const cnt =(deck) => langVideos.filter((v) => v.levelDeck ===deck).length;
const tot =langVideos.length;
const scales ={
en:{A1_A2:'A1–A2',B1:'B1',B2:'B2',C1:'C1–C2' },
zh:{A1_A2:'HSK 1–2',B1:'HSK 3',B2:'HSK 4',C1:'HSK 5–6' },
ko:{A1_A2:'TOPIK I (1–2)',B1:'TOPIK II (Cấp 3)',B2:'TOPIK II (Cấp 4)',C1:'TOPIK II (5–6)' },
de:{A1_A2:'Goethe A1–A2',B1:'Goethe B1',B2:'Goethe B2',C1:'Goethe C1' },
ja:{A1_A2:'JLPT N5',B1:'JLPT N4',B2:'JLPT N3',C1:'JLPT N2–N1' }
}[lg] || {A1_A2:'A1–A2',B1:'B1',B2:'B2',C1:'C1' };
const compactScales ={
en:{A1_A2:'A1–A2',B1:'B1',B2:'B2',C1:'C1–C2' },
zh:{A1_A2:'HSK 1–2',B1:'HSK 3',B2:'HSK 4',C1:'HSK 5–6' },
ko:{A1_A2:'TOPIK 1–2',B1:'TOPIK 3',B2:'TOPIK 4',C1:'TOPIK 5–6' },
de:{A1_A2:'A1–A2',B1:'B1',B2:'B2',C1:'C1' },
ja:{A1_A2:'N5',B1:'N4',B2:'N3',C1:'N2–N1' }
}[lg] || scales;
return [
{key:'A1_A2',count:cnt('A1_A2'),label:`🌱 Sơ cấp ${scales.A1_A2} (${cnt('A1_A2')})`,shortLabel:`🌱 ${compactScales.A1_A2}` },
{key:'B1',count:cnt('B1'),label:`⚡ Trung cấp ${scales.B1} (${cnt('B1')})`,shortLabel:`⚡ ${compactScales.B1}` },
{key:'B2',count:cnt('B2'),label:`🔥 Trung cao ${scales.B2} (${cnt('B2')})`,shortLabel:`🔥 ${compactScales.B2}` },
{key:'C1',count:cnt('C1'),label:`👑 Nâng cao ${scales.C1} (${cnt('C1')})`,shortLabel:`👑 ${compactScales.C1}` },
{key:'all',count:tot,label:`✨ Tất cả (${tot})`,shortLabel:'✨ Tất cả' }
];
}

function getTrackFilterMetaForLang(langId ='en') {
const lg =normalizeVideoLang(langId);
if (lg ==='en') return TRACK_FILTER_META;
const langMeta =root.TeleCore?.LearningTracks?.getLanguageMeta?.(lg);
if (langMeta && Array.isArray(langMeta.goals)) {
const icons ={communicative:'💬',exam_cert:'🎓',study_culture:'🌏',work_tech:'💼' };
return [
{key:'all',label:'🎯 Mọi mục tiêu' },
...langMeta.goals.map((g) => ({
key:g.id,
label:`${icons[g.id] || '📌'} ${g.shortLabel}`
}))
];
}
return [
{key:'all',label:'🎯 Mọi mục tiêu' },
{key:'communicative',label:'💬 Giao tiếp' },
{key:'exam_cert',label:'🎓 Luyện thi chứng chỉ' },
{key:'study_culture',label:'🌏 Du học & Văn hóa' },
{key:'work_tech',label:'💼 Công sở & Thương mại' }
];
}

function getCategoryMetaForLang(langId ='en') {
const lg =normalizeVideoLang(langId);
const usedCats =new Set(
EXPLORE_VIDEO_CATALOG.filter((v) => (v.lang || 'en') ===lg).map((v) => v.category)
);
return CATEGORY_META.filter((c) => c.key ==='all' || usedCats.has(c.key));
}

function resolveUserLevelDeck(profile ={}) {
if (profile?.levelTier && ['A1_A2','B1','B2','C1'].includes(profile.levelTier)) {
return profile.levelTier;
}
const normTierFn =root.TeleCore?.LearningTracks?.normalizeLevelTier;
if (typeof normTierFn ==='function') {
return normTierFn(profile?.levelTier,profile?.targetBand || profile?.currentCefr);
}
const cefr =String(profile?.targetBand || profile?.currentCefr || '').toUpperCase();
if (cefr.includes('C1') || cefr.includes('C2') || cefr.includes('HSK 5') || cefr.includes('TOPIK 5') || cefr.includes('N2') || cefr.includes('N1')) return 'C1';
if (cefr.includes('B2') || cefr.includes('HSK 4') || cefr.includes('TOPIK 4') || cefr.includes('N3')) return 'B2';
if ((cefr.includes('B1') && !cefr.includes('A2')) || cefr.includes('HSK 3') || cefr.includes('TOPIK 3') || cefr.includes('N4')) return 'B1';
return 'A1_A2';
}

function computeProfileMatchScore(video,profile ={}) {
const activeLang =normalizeVideoLang(profile?.studyLanguage || 'en');
const userDeck =resolveUserLevelDeck(profile);
const normTrackFn =root.TeleCore?.LearningTracks?.normalizeTrackId;
const userTrack =typeof normTrackFn ==='function'
? normTrackFn(profile?.learningTrack,activeLang)
:(profile?.learningTrack || 'communicative');
const deckOrder =['A1_A2','B1','B2','C1'];
const dist =Math.abs(deckOrder.indexOf(userDeck) - deckOrder.indexOf(video.levelDeck));
const levelBonus =dist ===0 ? 12 :dist ===1 ? 3 :-8;
const trackBonus =Array.isArray(video.tracks) && video.tracks.includes(userTrack) ? 9 :0;
const weakMap =profile?.weakWords || {};
const hasWeakOverlap =(video.previewPhrases || []).some((p) => Boolean(weakMap[String(p).toLowerCase()]));
const weakBonus =hasWeakOverlap ? 4 :0;
return Math.max(72,Math.min(99,78 + levelBonus + trackBonus + weakBonus));
}

function getRecommendedVideos({
lang ='',
category ='all',
levelDeck ='',
cefrFilter ='',
trackFilter ='all',
strictDuration5to10 =false,
keyword ='',
profile ={},
rotationSeed =0
} ={}) {
// BƯỚC 1 BẮT BUỘC: LỌC CỨNG v.lang === activeLang (ZERO CROSS-LANGUAGE LEAKAGE)
const activeLang =normalizeVideoLang(lang || profile?.studyLanguage || 'en');
const langPool =EXPLORE_VIDEO_CATALOG.filter((v) => normalizeVideoLang(v.lang || 'en') ===activeLang);

const kw =String(keyword || '').trim().toLowerCase();
let activeDeck =levelDeck || cefrFilter || resolveUserLevelDeck(profile);
if (activeDeck ==='a2_b1_all') activeDeck =resolveUserLevelDeck(profile);
if (activeDeck ==='A2' || activeDeck ==='A2-B1') activeDeck ='A1_A2';

let normTrack =trackFilter || 'all';
if (normTrack !=='all' && activeLang !=='en' && ['ielts','toeic','thpt'].includes(normTrack)) {
normTrack ='all';
}

const filtered =langPool.filter((v) => {
if (strictDuration5to10 && (v.durationSec < 150 || v.durationSec > 660)) {
return false;
}
if (activeDeck && activeDeck !=='all' && v.levelDeck !==activeDeck) {
return false;
}
if (normTrack && normTrack !=='all' && !(v.tracks || []).includes(normTrack)) {
return false;
}
if (category && category !=='all' && v.category !==category) {
return false;
}
if (kw) {
const hay =`${v.title} ${v.channel} ${v.summaryVi} ${v.categoryLabel} ${(v.previewPhrases || []).join(' ')}`.toLowerCase();
if (!hay.includes(kw)) return false;
}
return true;
}).map((v) => ({
...v,
lang:activeLang,
matchScore:computeProfileMatchScore(v,profile)
}));

filtered.sort((a,b) => {
if (rotationSeed > 0) {
const c0a =a.videoId.charCodeAt(0) || 65;
const c2a =a.videoId.charCodeAt(2) || 67;
const c0b =b.videoId.charCodeAt(0) || 65;
const c2b =b.videoId.charCodeAt(2) || 67;
const hashA =(c0a * 13 + c2a * 5 + rotationSeed * 7) % 29;
const hashB =(c0b * 13 + c2b * 5 + rotationSeed * 7) % 29;
if (hashA !==hashB) return hashB - hashA;
}
return b.matchScore - a.matchScore;
});
return filtered;
}

function analyzeSubtitleSuitability({cues =[],durationSeconds =0,videoTitle ='',lang ='en' } ={}) {
const activeLang =normalizeVideoLang(lang);
const langMeta =root.TeleCore?.LearningTracks?.getLanguageMeta?.(activeLang) || {nameVi:'Tiếng Anh' };
const safeCues =Array.isArray(cues) ? cues :[];
if (safeCues.length ===0) {
return {
ok:false,
hasSubtitles:false,
messageVi:`Video chưa bật hoặc không có phụ đề ${langMeta.nameVi} (CC). Hãy ưu tiên chọn từ kho video ${langMeta.nameVi} chuẩn phụ đề bên dưới!`
};
}
const fullText =safeCues.map((c) => String(c.text || '')).join(' ');
const isCjk =activeLang ==='zh' || activeLang ==='ja';
let totalUnits =1;
let complexUnits =0;
if (isCjk) {
const chars =fullText.replace(/\s+/g,'');
totalUnits =Math.max(1,Math.round(chars.length * 0.55));
complexUnits =Math.round((chars.match(/[一-鿿]/g) || []).length * 0.08);
} else {
const tokens =fullText
.toLowerCase()
.replace(/[^\p{L}\p{N}\s']/gu,' ')
.split(/\s+/)
.filter(Boolean);
totalUnits =tokens.length || 1;
for (const w of tokens) {
if (w.length >=9 || /(ification|ibility|ological|aneously|ominantly|istically|phenomen)/.test(w)) {
complexUnits +=1;
}
}
}
const inferredDur =durationSeconds > 0
? durationSeconds
:Math.max(60,Math.round(safeCues[safeCues.length - 1]?.end || 300));
const speakingMinutes =Math.max(0.8,inferredDur / 60);
const speechWpm =Math.round(totalUnits / speakingMinutes);
const avgWordsPerCue =Number((totalUnits / safeCues.length).toFixed(1));
const complexRatio =complexUnits / totalUnits;
const a2b1CoveragePct =Math.max(65,Math.min(99,Math.round((1 - complexRatio * 1.45) * 100)));
let tierKey ='B1';
if (speechWpm <=118 && complexRatio < 0.065) tierKey ='A1_A2';
else if (speechWpm <=140 && complexRatio < 0.095) tierKey ='B1';
else if (speechWpm <=162) tierKey ='B2';
else tierKey ='C1';
const lvMeta =root.TeleCore?.LearningTracks?.getLevelMeta?.(tierKey,null,activeLang);
const estimatedCefr =lvMeta?.badge || (tierKey ==='A1_A2' ? 'A2' :tierKey);
const recommendedSpeed =speechWpm > 158 ? 0.85 :1.0;
return {
ok:true,
hasSubtitles:true,
videoTitle,
durationSec:inferredDur,
isDurationIdeal:inferredDur >=180 && inferredDur <=900,
isLevelIdeal:true,
estimatedCefr,
speechWpm,
avgWordsPerCue,
a2b1CoveragePct,
recommendedSpeed,
badgeTone:'emerald',
verdictVi:`✅ Độ khó phụ đề ${langMeta.nameVi} tương đương mức ${estimatedCefr} (${speechWpm} WPM • ${a2b1CoveragePct}% từ cốt lõi).`
};
}

root.TeleCore.VideoRecommender ={
EXPLORE_VIDEO_CATALOG,
LEVEL_DECK_META,
TRACK_FILTER_META,
CATEGORY_META,
DIFFICULTY_FILTERS,
getLevelDeckMetaForLang,
getTrackFilterMetaForLang,
getCategoryMetaForLang,
resolveUserLevelDeck,
computeProfileMatchScore,
getRecommendedVideos,
analyzeSubtitleSuitability
};
})();
