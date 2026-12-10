/*! Tele Language v5.8.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__DICTATION_STUDIO_LOADED__) return;
  root.TeleCore.__DICTATION_STUDIO_LOADED__ = true;

  const STORAGE_KEYS = {
    PROGRESS: 'dictationProgressV1',
    CUSTOM_DECKS: 'dictationCustomDecksV1',
    MISTAKES: 'dictationMistakeLogV1',
    SHORTCUTS: 'dictationShortcutsV1',
    SKIP_PRETEACH: 'dictationSkipPreteachV1'
  };

  const DEFAULT_DICT_SHORTCUTS = Object.freeze({
    replay: 'F1',
    slow: 'F2',
    hint: 'F3',
    reveal: 'F4',
    speakAnswer: 'S',
    reset: 'Escape'
  });

  const PASTEL_THEMES = ['mint', 'sky', 'cream', 'lavender', 'peach'];

  // High-frequency offline IPA lookup map so common words always display crisp IPA chips immediately
  const COMMON_EN_IPA = Object.freeze({
    a: '/ə/', about: '/əˈbaʊt/', after: '/ˈæf.tər/', again: '/əˈɡen/', airplane: '/ˈer.pleɪn/',
    all: '/ɔːl/', always: '/ˈɔːl.weɪz/', am: '/æm/', an: '/æn/', and: '/ænd/', anna: '/ˈæn.ə/',
    apartment: '/əˈpɑːrt.mənt/', are: '/ɑːr/', around: '/əˈraʊnd/', arrive: '/əˈraɪv/', as: '/æz/',
    ask: '/æsk/', at: '/æt/', away: '/əˈweɪ/', back: '/bæk/', balance: '/ˈbæl.əns/', be: '/biː/',
    because: '/bɪˈkɔːz/', been: '/bɪn/', before: '/bɪˈfɔːr/', better: '/ˈbet.ər/', between: '/bɪˈtwiːn/',
    big: '/bɪɡ/', book: '/bʊk/', both: '/boʊθ/', break: '/breɪk/', bridge: '/brɪdʒ/', bridges: '/ˈbrɪdʒ.ɪz/',
    bring: '/brɪŋ/', budget: '/ˈbʌdʒ.ɪt/', building: '/ˈbɪl.dɪŋ/', busy: '/ˈbɪz.i/', but: '/bʌt/',
    buy: '/baɪ/', by: '/baɪ/', cafe: '/kæˈfeɪ/', call: '/kɔːl/', can: '/kæn/', capitol: '/ˈkæp.ɪ.təl/',
    carved: '/kɑːrvd/', change: '/tʃeɪndʒ/', check: '/tʃek/', city: '/ˈsɪt.i/', clean: '/kliːn/',
    clear: '/klɪr/', close: '/kloʊz/', closest: '/ˈkloʊ.sɪst/', coffee: '/ˈkɔː.fi/', cold: '/koʊld/',
    colleague: '/ˈkɑː.liːɡ/', come: '/kʌm/', commute: '/kəˈmjuːt/', connect: '/kəˈnekt/', could: '/kʊd/',
    cup: '/kʌp/', daily: '/ˈdeɪ.li/', day: '/deɪ/', deadline: '/ˈded.laɪn/', deep: '/diːp/',
    design: '/dɪˈzaɪn/', did: '/dɪd/', different: '/ˈdɪf.ər.ənt/', distraction: '/dɪˈstræk.ʃən/',
    do: '/duː/', does: '/dʌz/', doing: '/ˈduː.ɪŋ/', done: '/dʌn/', down: '/daʊn/', drink: '/drɪŋk/',
    early: '/ˈɜːr.li/', easy: '/ˈiː.zi/', eat: '/iːt/', effective: '/əˈfek.tɪv/', energy: '/ˈen.ər.dʒi/',
    enjoy: '/ɪnˈdʒɔɪ/', enough: '/ɪˈnʌf/', every: '/ˈev.ri/', everyone: '/ˈev.ri.wʌn/', excuse: '/ɪkˈskjuːs/',
    express: '/ɪkˈspres/', family: '/ˈfæm.əl.i/', farmers: '/ˈfɑːr.mərz/', fast: '/fæst/', favorite: '/ˈfeɪ.vər.ɪt/',
    feel: '/fiːl/', few: '/fjuː/', find: '/faɪnd/', finish: '/ˈfɪn.ɪʃ/', first: '/fɜːrst/',
    five: '/faɪv/', flight: '/flaɪt/', focus: '/ˈfoʊ.kəs/', for: '/fɔːr/', free: '/friː/',
    fresh: '/freʃ/', friday: '/ˈfraɪ.deɪ/', friend: '/frend/', friends: '/frendz/', from: '/frʌm/',
    fun: '/fʌn/', future: '/ˈfjuː.tʃər/', get: '/ɡet/', give: '/ɡɪv/', glad: '/ɡlæd/', glass: '/ɡlæs/',
    go: '/ɡoʊ/', going: '/ˈɡoʊ.ɪŋ/', good: '/ɡʊd/', great: '/ɡreɪt/', green: '/ɡriːn/', guide: '/ɡaɪd/',
    gym: '/dʒɪm/', habit: '/ˈhæb.ɪt/', habits: '/ˈhæb.ɪts/', half: '/hæf/', hand: '/hænd/',
    happy: '/ˈhæp.i/', hard: '/hɑːrd/', has: '/hæz/', have: '/hæv/', he: '/hiː/', head: '/hed/',
    heads: '/hedz/', hear: '/hɪr/', hello: '/həˈloʊ/', help: '/help/', her: '/hɜːr/', here: '/hɪr/',
    hey: '/heɪ/', hi: '/haɪ/', high: '/haɪ/', him: '/hɪm/', his: '/hɪz/', home: '/hoʊm/',
    honest: '/ˈɑː.nɪst/', hope: '/hoʊp/', hot: '/hɑːt/', hour: '/aʊər/', hours: '/aʊərz/', house: '/haʊs/',
    how: '/haʊ/', human: '/ˈhjuː.mən/', hundred: '/ˈhʌn.drəd/', hurry: '/ˈhɜːr.i/', i: '/aɪ/',
    "i'm": '/aɪm/', "i've": '/aɪv/', "i'll": '/aɪl/', idea: '/aɪˈdiː.ə/', if: '/ɪf/', important: '/ɪmˈpɔːr.tənt/',
    in: '/ɪn/', inside: '/ɪnˈsaɪd/', into: '/ˈɪn.tuː/', is: '/ɪz/', it: '/ɪt/', "it's": '/ɪts/',
    join: '/dʒɔɪn/', just: '/dʒʌst/', keep: '/kiːp/', kick: '/kɪk/', kitchen: '/ˈkɪtʃ.ən/',
    know: '/noʊ/', late: '/leɪt/', later: '/ˈleɪ.tər/', lawmakers: '/ˈlɔː.meɪ.kərz/', learn: '/lɜːrn/',
    leave: '/liːv/', left: '/left/', let: '/let/', "let's": '/lets/', life: '/laɪf/', light: '/laɪt/',
    like: '/laɪk/', line: '/laɪn/', listen: '/ˈlɪs.ən/', little: '/ˈlɪt.əl/', live: '/lɪv/',
    local: '/ˈloʊ.kəl/', long: '/lɔːŋ/', look: '/lʊk/', love: '/lʌv/', lunch: '/lʌntʃ/',
    make: '/meɪk/', makes: '/meɪks/', many: '/ˈmen.i/', market: '/ˈmɑːr.kɪt/', may: '/meɪ/',
    maybe: '/ˈmeɪ.bi/', me: '/miː/', meet: '/miːt/', meeting: '/ˈmiː.tɪŋ/', memorial: '/məˈmɔːr.i.əl/',
    milk: '/mɪlk/', minute: '/ˈmɪn.ɪt/', minutes: '/ˈmɪn.ɪts/', miss: '/mɪs/', missed: '/mɪst/',
    mistake: '/mɪˈsteɪk/', mistakes: '/mɪˈsteɪks/', moment: '/ˈmoʊ.mənt/', money: '/ˈmʌn.i/',
    morning: '/ˈmɔːr.nɪŋ/', most: '/moʊst/', move: '/muːv/', much: '/mʌtʃ/', must: '/mʌst/',
    my: '/maɪ/', near: '/nɪr/', need: '/niːd/', neighbor: '/ˈneɪ.bər/', neighborhood: '/ˈneɪ.bər.hʊd/',
    never: '/ˈnev.ər/', new: '/nuː/', next: '/nekst/', nice: '/naɪs/', night: '/naɪt/',
    no: '/noʊ/', not: '/nɑːt/', note: '/noʊt/', now: '/naʊ/', oat: '/oʊt/', of: '/ʌv/',
    off: '/ɔːf/', office: '/ˈɔː.fɪs/', often: '/ˈɔː.fən/', oh: '/oʊ/', okay: '/oʊˈkeɪ/',
    old: '/oʊld/', on: '/ɑːn/', once: '/wʌns/', one: '/wʌn/', only: '/ˈoʊn.li/', open: '/ˈoʊ.pən/',
    or: '/ɔːr/', order: '/ˈɔːr.dər/', organic: '/ɔːrˈɡæn.ɪk/', other: '/ˈʌð.ər/', our: '/aʊər/',
    out: '/aʊt/', over: '/ˈoʊ.vər/', own: '/oʊn/', part: '/pɑːrt/', pass: '/pæs/', passing: '/ˈpæs.ɪŋ/',
    past: '/pæst/', people: '/ˈpiː.pəl/', pete: '/piːt/', phone: '/foʊn/', place: '/pleɪs/',
    plan: '/plæn/', platform: '/ˈplæt.fɔːrm/', please: '/pliːz/', point: '/pɔɪnt/', possible: '/ˈpɑː.sə.bəl/',
    practice: '/ˈpræk.tɪs/', prepare: '/prɪˈper/', priority: '/praɪˈɔːr.ə.ti/', project: '/ˈprɑː.dʒekt/',
    public: '/ˈpʌb.lɪk/', put: '/pʊt/', quality: '/ˈkwɑː.lə.ti/', question: '/ˈkwes.tʃən/',
    quick: '/kwɪk/', quiet: '/ˈkwaɪ.ət/', railroad: '/ˈreɪl.roʊd/', ready: '/ˈred.i/', real: '/riːl/',
    really: '/ˈriː.ə.li/', reason: '/ˈriː.zən/', reasons: '/ˈriː.zənz/', remote: '/rɪˈmoʊt/',
    review: '/rɪˈvjuː/', ride: '/raɪd/', riding: '/ˈraɪ.dɪŋ/', right: '/raɪt/', road: '/roʊd/',
    room: '/ruːm/', routine: '/ruːˈtiːn/', run: '/rʌn/', rush: '/rʌʃ/', said: '/sed/',
    same: '/seɪm/', saturday: '/ˈsæt.ər.deɪ/', save: '/seɪv/', say: '/seɪ/', schedule: '/ˈskedʒ.uːl/',
    second: '/ˈsek.ənd/', secret: '/ˈsiː.krət/', see: '/siː/', seven: '/ˈsev.ən/', share: '/ʃer/',
    she: '/ʃiː/', shift: '/ʃɪft/', short: '/ʃɔːrt/', should: '/ʃʊd/', show: '/ʃoʊ/',
    six: '/sɪks/', small: '/smɔːl/', smile: '/smaɪl/', so: '/soʊ/', soft: '/sɔːft/',
    some: '/sʌm/', something: '/ˈsʌm.θɪŋ/', soon: '/suːn/', sorry: '/ˈsɑːr.i/', sound: '/saʊnd/',
    sounds: '/saʊndz/', space: '/speɪs/', speak: '/spiːk/', sprint: '/sprɪnt/', start: '/stɑːrt/',
    station: '/ˈsteɪ.ʃən/', stay: '/steɪ/', step: '/step/', still: '/stɪl/', stone: '/stoʊn/',
    stop: '/stɑːp/', strawberries: '/ˈstrɔː.ber.iz/', street: '/striːt/', study: '/ˈstʌd.i/',
    sugar: '/ˈʃʊɡ.ər/', summer: '/ˈsʌm.ər/', sunlight: '/ˈsʌn.laɪt/', sure: '/ʃʊr/', sustainable: '/səˈsteɪ.nə.bəl/',
    system: '/ˈsɪs.təm/', table: '/ˈteɪ.bəl/', take: '/teɪk/', talk: '/tɔːk/', team: '/tiːm/',
    tell: '/tel/', ten: '/ten/', thank: '/θæŋk/', thanks: '/θæŋks/', that: '/ðæt/', "that's": '/ðæts/',
    the: '/ðə/', their: '/ðer/', them: '/ðem/', then: '/ðen/', there: '/ðer/', these: '/ðiːz/',
    they: '/ðeɪ/', thing: '/θɪŋ/', things: '/θɪŋz/', think: '/θɪŋk/', this: '/ðɪs/', those: '/ðoʊz/',
    three: '/θriː/', through: '/θruː/', ticket: '/ˈtɪk.ɪt/', time: '/taɪm/', tip: '/tɪp/',
    to: '/tuː/', today: '/təˈdeɪ/', together: '/təˈɡeð.ər/', tomorrow: '/təˈmɔːr.oʊ/', too: '/tuː/',
    tour: '/tʊr/', town: '/taʊn/', track: '/træk/', tracks: '/træks/', train: '/treɪn/',
    transit: '/ˈtræn.zɪt/', treasury: '/ˈtreʒ.ər.i/', try: '/traɪ/', tunnels: '/ˈtʌn.əlz/',
    turn: '/tɜːrn/', two: '/tuː/', under: '/ˈʌn.dər/', understand: '/ˌʌn.dərˈstænd/', until: '/ənˈtɪl/',
    up: '/ʌp/', urban: '/ˈɜːr.bən/', us: '/ʌs/', use: '/juːz/', usually: '/ˈjuː.ʒu.ə.li/',
    very: '/ˈver.i/', visit: '/ˈvɪz.ɪt/', wait: '/weɪt/', wake: '/weɪk/', wakes: '/weɪks/',
    walk: '/wɔːk/', walks: '/wɔːks/', wall: '/wɔːl/', want: '/wɑːnt/', warm: '/wɔːrm/',
    was: '/wʌz/', watch: '/wɑːtʃ/', water: '/ˈwɔː.tər/', way: '/weɪ/', we: '/wiː/', "we're": '/wɪr/',
    weekend: '/ˈwiːk.end/', welcome: '/ˈwel.kəm/', well: '/wel/', went: '/went/', were: '/wɜːr/',
    what: '/wʌt/', when: '/wen/', where: '/wer/', which: '/wɪtʃ/', while: '/waɪl/', who: '/huː/',
    why: '/waɪ/', will: '/wɪl/', window: '/ˈwɪn.doʊ/', with: '/wɪð/', without: '/wɪˈðaʊt/',
    word: '/wɜːrd/', work: '/wɜːrk/', working: '/ˈwɜːr.kɪŋ/', world: '/wɜːrld/', would: '/wʊd/',
    write: '/raɪt/', wrong: '/rɔːŋ/', yeah: '/jeə/', year: '/jɪr/', years: '/jɪrz/',
    yellow: '/ˈjel.oʊ/', yes: '/jes/', yesterday: '/ˈjes.tər.deɪ/', yet: '/jet/', you: '/juː/',
    "you'll": '/juːl/', "you're": '/jʊr/', your: '/jʊr/'
  });

  // Curated Multi-Turn Conversational Dialogues across all 5 languages (A1 -> C1)
  const CURATED_DIALOGUE_LESSONS = [
    // ======================= ENGLISH (EN) =======================
    {
      id: 'dict_en_a1_welcome',
      lang: 'en',
      level: 'A1',
      sourceType: 'dialogue',
      title: 'Welcome to the Building',
      titleVi: 'Chào mừng tới khu căn hộ',
      tag: 'Hội thoại VOA',
      vocabNotes: [
        { word: 'welcome', reading: '/ˈwel.kəm/', vi: 'chào mừng', example: 'Welcome to our apartment building!' },
        { word: 'apartment', reading: '/əˈpɑːrt.mənt/', vi: 'căn hộ', example: 'My new apartment is on the third floor.' },
        { word: 'neighbor', reading: '/ˈneɪ.bər/', vi: 'hàng xóm', example: 'It is great to have a friendly neighbor.' },
        { word: 'meet', reading: '/miːt/', vi: 'gặp gỡ, làm quen', example: 'Nice to meet you too, Pete.' },
        { word: 'quiet', reading: '/ˈkwaɪ.ət/', vi: 'yên tĩnh', example: 'This street stays very quiet at night.' }
      ],
      sentences: [
        { speaker: 'PETE', gender: 'male', target: 'Are you Anna?', vi: 'Bạn có phải là Anna không?' },
        { speaker: 'ANNA', gender: 'female', target: 'Yes, I am! Hello, nice to meet you.', vi: 'Đúng rồi! Xin chào, rất vui được gặp bạn.' },
        { speaker: 'PETE', gender: 'male', target: 'Welcome to our apartment building!', vi: 'Chào mừng bạn đến với tòa chung cư của chúng ta!' },
        { speaker: 'ANNA', gender: 'female', target: 'Thank you! I just moved in this morning.', vi: 'Cảm ơn bạn! Mình vừa mới chuyển vào sáng nay.' },
        { speaker: 'PETE', gender: 'male', target: 'Is your new room bright and quiet?', vi: 'Căn phòng mới của bạn có sáng sủa và yên tĩnh không?' },
        { speaker: 'ANNA', gender: 'female', target: 'Yes, sunlight comes through the big window.', vi: 'Có chứ, ánh nắng chiếu qua khung cửa sổ lớn.' },
        { speaker: 'PETE', gender: 'male', target: 'Let me know if you need any help today.', vi: 'Hãy báo mình nếu hôm nay bạn cần giúp đỡ gì nhé.' },
        { speaker: 'ANNA', gender: 'female', target: 'You are a wonderful neighbor, Pete!', vi: 'Bạn đúng là một người hàng xóm tuyệt vời, Pete ạ!' }
      ]
    },
    {
      id: 'dict_en_a1_coffee',
      lang: 'en',
      level: 'A1',
      sourceType: 'dialogue',
      title: 'Morning Coffee Order',
      titleVi: 'Gọi cà phê buổi sáng',
      tag: 'Giao tiếp hàng ngày',
      vocabNotes: [
        { word: 'order', reading: '/ˈɔːr.dər/', vi: 'gọi món, đặt hàng', example: 'Are you ready to order now?' },
        { word: 'oat', reading: '/oʊt/', vi: 'yến mạch', example: 'Can I have warm oat milk, please?' },
        { word: 'fresh', reading: '/freʃ/', vi: 'tươi mới', example: 'We baked fresh bread ten minutes ago.' },
        { word: 'sugar', reading: '/ˈʃʊɡ.ər/', vi: 'đường', example: 'No sugar for me today, thanks.' },
        { word: 'table', reading: '/ˈteɪ.bəl/', vi: 'chiếc bàn', example: 'I will bring it right to your table.' }
      ],
      sentences: [
        { speaker: 'MAYA', gender: 'female', target: 'Good morning! Are you ready to order?', vi: 'Chào buổi sáng! Bạn đã sẵn sàng gọi đồ chưa?' },
        { speaker: 'LIAM', gender: 'male', target: 'Yes, can I get a warm coffee with oat milk?', vi: 'Rồi, cho mình một ly cà phê ấm pha sữa yến mạch nhé?' },
        { speaker: 'MAYA', gender: 'female', target: 'Sure! Would you like any sugar in it?', vi: 'Chắc chắn rồi! Bạn có muốn thêm đường không?' },
        { speaker: 'LIAM', gender: 'male', target: 'No sugar for me today, thank you.', vi: 'Hôm nay mình không dùng đường, cảm ơn bạn.' },
        { speaker: 'MAYA', gender: 'female', target: 'We also have fresh bread from the kitchen.', vi: 'Bên mình cũng có bánh mì mới ra lò từ bếp đấy.' },
        { speaker: 'LIAM', gender: 'male', target: 'That sounds great! Please give me one.', vi: 'Nghe tuyệt quá! Làm ơn lấy cho mình một chiếc nhé.' },
        { speaker: 'MAYA', gender: 'female', target: 'I will bring everything to your table soon.', vi: 'Mình sẽ mang mọi thứ ra bàn cho bạn ngay.' }
      ]
    },
    {
      id: 'dict_en_a2_tour_guide',
      lang: 'en',
      level: 'A2',
      sourceType: 'dialogue',
      title: 'Tip Your Tour Guide',
      titleVi: 'Chuyến tham quan thành phố',
      tag: 'Hội thoại A2',
      vocabNotes: [
        { word: 'lawmakers', reading: '/ˈlɔː.meɪ.kərz/', vi: 'các nhà lập pháp', example: 'They connect the office buildings of lawmakers.' },
        { word: 'railroad', reading: '/ˈreɪl.roʊd/', vi: 'đường sắt', example: 'We ride along these old railroad tracks.' },
        { word: 'tunnels', reading: '/ˈtʌn.əlz/', vi: 'những đường hầm', example: 'There are secret tunnels under the Capitol.' },
        { word: 'carved', reading: '/kɑːrvd/', vi: 'được chạm khắc', example: 'This mistake was carved right in stone!' },
        { word: 'bridges', reading: '/ˈbrɪdʒ.ɪz/', vi: 'những cây cầu', example: 'I always love riding over high bridges.' }
      ],
      sentences: [
        { speaker: 'GUIDE', gender: 'male', target: 'Hold on tight! An airplane is flying right over our heads.', vi: 'Bám chắc nhé! Một chiếc máy bay đang bay ngay trên đầu chúng ta.' },
        { speaker: 'ANNA', gender: 'female', target: 'This is the closest I have ever been to a plane in flight!', vi: 'Đây là lần gần nhất mình được nhìn thấy một chiếc máy bay đang bay!' },
        { speaker: 'GUIDE', gender: 'male', target: 'After we ride along these railroad tracks, look to your left.', vi: 'Sau khi chúng ta đi dọc theo đường ray này, hãy nhìn sang bên trái nhé.' },
        { speaker: 'ANNA', gender: 'female', target: 'I really love riding over bridges in the morning!', vi: 'Mình cực kỳ thích đi qua những cây cầu vào buổi sáng!' },
        { speaker: 'GUIDE', gender: 'male', target: 'Did you know there are tunnels under the Capitol?', vi: 'Bạn có biết có những đường hầm bên dưới tòa Quốc hội không?' },
        { speaker: 'ANNA', gender: 'female', target: 'I bet they built them years ago for secret reasons.', vi: 'Mình cá là họ đã xây chúng từ nhiều năm trước vì những lý do bí mật.' },
        { speaker: 'GUIDE', gender: 'male', target: 'Actually, they connect the office buildings of lawmakers.', vi: 'Thực ra, chúng nối liền các tòa nhà văn phòng của các nhà lập pháp.' },
        { speaker: 'ANNA', gender: 'female', target: 'Well, we all make mistakes, unless they are carved in stone!', vi: 'Chà, ai cũng mắc sai lầm cả, trừ phi sai lầm đó bị khắc lên đá!' }
      ]
    },
    {
      id: 'dict_en_a2_market',
      lang: 'en',
      level: 'A2',
      sourceType: 'dialogue',
      title: 'Weekend Farmers Market',
      titleVi: 'Phiên chợ nông sản cuối tuần',
      tag: 'Đời sống A2',
      vocabNotes: [
        { word: 'organic', reading: '/ɔːrˈɡæn.ɪk/', vi: 'hữu cơ, sạch tự nhiên', example: 'These organic strawberries taste so sweet.' },
        { word: 'strawberries', reading: '/ˈstrɔː.ber.iz/', vi: 'những quả dâu tây', example: 'We picked fresh strawberries at six this morning.' },
        { word: 'local', reading: '/ˈloʊ.kəl/', vi: 'địa phương', example: 'Supporting local farmers helps the whole town.' },
        { word: 'hurry', reading: '/ˈhɜːr.i/', vi: 'vội vàng', example: 'Let us walk early before the crowd arrives.' }
      ],
      sentences: [
        { speaker: 'ANNA', gender: 'female', target: 'Have you ever visited the Saturday farmers market near the river?', vi: 'Bạn đã bao giờ ghé phiên chợ nông sản thứ Bảy gần bờ sông chưa?' },
        { speaker: 'PETE', gender: 'male', target: 'Not yet! What do people usually buy there?', vi: 'Chưa lần nào! Mọi người thường mua gì ở đó vậy?' },
        { speaker: 'ANNA', gender: 'female', target: 'Local families bring organic strawberries, honey, and warm bread.', vi: 'Các gia đình địa phương mang tới dâu tây hữu cơ, mật ong và bánh mì nóng.' },
        { speaker: 'PETE', gender: 'male', target: 'Should we go early before everything sells out?', vi: 'Chúng mình có nên đi sớm trước khi mọi thứ bán hết không?' },
        { speaker: 'ANNA', gender: 'female', target: 'Yes, let us meet at the bus station at half past seven.', vi: 'Có chứ, hẹn nhau ở trạm xe buýt lúc bảy giờ rưỡi nhé.' },
        { speaker: 'PETE', gender: 'male', target: 'Deal! I will bring two reusable bags for our groceries.', vi: 'Chốt nhé! Mình sẽ mang theo hai chiếc túi tái sử dụng để đựng đồ.' }
      ]
    },
    {
      id: 'dict_en_b1_remote_work',
      lang: 'en',
      level: 'B1',
      sourceType: 'dialogue',
      title: 'Dialed In While Working Remotely',
      titleVi: 'Giữ sự tập trung khi làm việc từ xa',
      tag: 'Công sở B1',
      vocabNotes: [
        { word: 'remote', reading: '/rɪˈmoʊt/', vi: 'từ xa', example: 'Remote work gives us two extra hours every day.' },
        { word: 'commute', reading: '/kəˈmjuːt/', vi: 'quãng đường đi làm', example: 'Skipping the morning commute saves so much energy.' },
        { word: 'distraction', reading: '/dɪˈstræk.ʃən/', vi: 'sự xao nhãng', example: 'My phone is my biggest distraction at home.' },
        { word: 'routine', reading: '/ruːˈtiːn/', vi: 'thói quen, nếp sinh hoạt', example: 'A clear morning routine keeps my mind sharp.' },
        { word: 'priority', reading: '/praɪˈɔːr.ə.ti/', vi: 'ưu tiên hàng đầu', example: 'Write down your top priority before opening email.' }
      ],
      sentences: [
        { speaker: 'MAYA', gender: 'female', target: 'How do you stay focused when you work from home all week?', vi: 'Làm sao bạn giữ được sự tập trung khi làm việc ở nhà suốt cả tuần?' },
        { speaker: 'LIAM', gender: 'male', target: 'To be honest, it was pretty hard during the first few months.', vi: 'Thật lòng mà nói, vài tháng đầu tiên cũng khá vất vả đấy.' },
        { speaker: 'MAYA', gender: 'female', target: 'Skipping the long commute is great, but distractions are everywhere.', vi: 'Bỏ được quãng đường đi làm xa thì tuyệt, nhưng sự xao nhãng ở khắp mọi nơi.' },
        { speaker: 'LIAM', gender: 'male', target: 'Exactly, so I leave my phone in another room until noon.', vi: 'Đúng vậy, nên mình để điện thoại ở phòng khác cho tới tận trưa.' },
        { speaker: 'MAYA', gender: 'female', target: 'Do you also plan your top priority the night before?', vi: 'Bạn có lên kế hoạch cho việc ưu tiên số một từ tối hôm trước không?' },
        { speaker: 'LIAM', gender: 'male', target: 'Every single evening! That simple routine changed my workflow completely.', vi: 'Mỗi tối luôn! Thói quen đơn giản đó đã thay đổi hoàn toàn hiệu suất của mình.' }
      ]
    },
    {
      id: 'dict_en_b2_deep_focus',
      lang: 'en',
      level: 'B2',
      sourceType: 'dialogue',
      title: 'Negotiating a Realistic Sprint Deadline',
      titleVi: 'Thương lượng tiến độ dự án hợp lý',
      tag: 'Chuyên sâu B2',
      vocabNotes: [
        { word: 'deadline', reading: '/ˈded.laɪn/', vi: 'hạn chót', example: 'Pushing the deadline by two days protects code quality.' },
        { word: 'sprint', reading: '/sprɪnt/', vi: 'chu kỳ phát triển ngắn', example: 'Our engineering sprint already includes five core tasks.' },
        { word: 'quality', reading: '/ˈkwɑː.lə.ti/', vi: 'chất lượng', example: 'Rushing testing always hurts long-term product quality.' },
        { word: 'balance', reading: '/ˈbæl.əns/', vi: 'sự cân bằng', example: 'We need a smart balance between speed and stability.' }
      ],
      sentences: [
        { speaker: 'ANNA', gender: 'female', target: 'Have you reviewed the updated schedule for Friday\'s product release?', vi: 'Bạn đã xem lại lịch trình cập nhật cho đợt ra mắt sản phẩm thứ Sáu chưa?' },
        { speaker: 'PETE', gender: 'male', target: 'I did, and squeezing three new features into this sprint feels risky.', vi: 'Mình xem rồi, và việc nhồi thêm ba tính năng mới vào chu kỳ này khá rủi ro.' },
        { speaker: 'ANNA', gender: 'female', target: 'If we rush final testing, subtle layout bugs will slip into production.', vi: 'Nếu chúng ta vội vàng khâu kiểm thử cuối, các lỗi giao diện tinh vi sẽ lọt ra bản chính thức.' },
        { speaker: 'PETE', gender: 'male', target: 'Let us propose shipping the core upgrade first and polishing the rest next week.', vi: 'Hãy đề xuất tung ra bản nâng cấp cốt lõi trước và hoàn thiện phần còn lại vào tuần sau.' },
        { speaker: 'ANNA', gender: 'female', target: 'That strikes the right balance between fast delivery and rock-solid quality.', vi: 'Cách đó tạo được sự cân bằng chuẩn xác giữa tiến độ bàn giao và chất lượng vững chắc.' }
      ]
    },
    {
      id: 'dict_en_c1_cities',
      lang: 'en',
      level: 'C1',
      sourceType: 'dialogue',
      title: 'Rethinking Sustainable Urban Transit',
      titleVi: 'Tư duy lại giao thông đô thị bền vững',
      tag: 'Học thuật C1',
      vocabNotes: [
        { word: 'sustainable', reading: '/səˈsteɪ.nə.bəl/', vi: 'bền vững', example: 'Sustainable cities invest heavily in clean public transit.' },
        { word: 'urban', reading: '/ˈɜːr.bən/', vi: 'thuộc về đô thị', example: 'Shaded urban walkways encourage people to walk daily.' },
        { word: 'transit', reading: '/ˈtræn.zɪt/', vi: 'hệ thống giao thông công cộng', example: 'Reliable rail transit reduces downtown traffic congestion.' }
      ],
      sentences: [
        { speaker: 'MAYA', gender: 'female', target: 'Expanding highways rarely solves urban congestion over the long run.', vi: 'Mở rộng đường cao tốc hiếm khi giải quyết được nạn kẹt xe đô thị về lâu dài.' },
        { speaker: 'LIAM', gender: 'male', target: 'Whenever cities add extra lanes, more commuters simply choose to drive alone.', vi: 'Mỗi khi thành phố mở thêm làn xe, càng nhiều người đi làm lại chọn tự lái xe riêng.' },
        { speaker: 'MAYA', gender: 'female', target: 'Investing in frequent rail transit and shaded walkways transforms daily life.', vi: 'Đầu tư vào tàu điện dày chuyến và lối đi bộ rợp bóng cây mới thực sự thay đổi đời sống hàng ngày.' },
        { speaker: 'LIAM', gender: 'male', target: 'Ultimately, sustainable design puts human neighborhoods ahead of traffic speed.', vi: 'Sau cùng, thiết kế bền vững luôn đặt không gian sống của con người lên trên tốc độ xe cộ.' }
      ]
    },

    // ======================= CHINESE (ZH) =======================
    {
      id: 'dict_zh_a1_hello',
      lang: 'zh',
      level: 'A1',
      sourceType: 'dialogue',
      title: '初次见面 · Làm quen bạn mới',
      titleVi: 'Chào hỏi và giới thiệu bản thân (HSK 1–2)',
      tag: 'Hội thoại HSK 1',
      vocabNotes: [
        { word: '认识', reading: 'rèn shi', vi: 'quen biết', example: '很高兴认识你。' },
        { word: '越南', reading: 'Yuè nán', vi: 'Việt Nam', example: '我来自越南河内。' },
        { word: '汉语', reading: 'Hàn yǔ', vi: 'tiếng Trung (Hán ngữ)', example: '我每天都练习汉语。' },
        { word: '一起', reading: 'yì qǐ', vi: 'cùng nhau', example: '我们一起去喝咖啡吧。' }
      ],
      sentences: [
        { speaker: 'LIN', gender: 'female', target: '你好！请问你叫什么名字？', phoneticLine: 'Nǐ hǎo! Qǐng wèn nǐ jiào shén me míng zi?', vi: 'Xin chào! Cho hỏi bạn tên là gì?' },
        { speaker: 'MINH', gender: 'male', target: '你好，我叫阿明，来自越南。', phoneticLine: 'Nǐ hǎo, wǒ jiào Ā Míng, lái zì Yuè nán.', vi: 'Chào bạn, mình tên là Minh, đến từ Việt Nam.' },
        { speaker: 'LIN', gender: 'female', target: '很高兴认识你！你的汉语说得很好。', phoneticLine: 'Hěn gāo xìng rèn shi nǐ! Nǐ de Hàn yǔ shuō de hěn hǎo.', vi: 'Rất vui được làm quen! Tiếng Trung của bạn nói rất tốt.' },
        { speaker: 'MINH', gender: 'male', target: '谢谢，我每天都听录音练习写句子。', phoneticLine: 'Xiè xie, wǒ měi tiān dōu tīng lù yīn liàn xí xiě jù zi.', vi: 'Cảm ơn nhé, mỗi ngày mình đều nghe ghi âm để luyện chép câu.' },
        { speaker: 'LIN', gender: 'female', target: '太棒了，我们一起去喝杯咖啡吧！', phoneticLine: 'Tài bàng le, wǒ men yì qǐ qù hē bēi kā fēi ba!', vi: 'Tuyệt quá, chúng mình cùng đi uống một ly cà phê nhé!' }
      ]
    },
    {
      id: 'dict_zh_b1_weekend',
      lang: 'zh',
      level: 'B1',
      sourceType: 'dialogue',
      title: '周末去爬山 · Kế hoạch leo núi cuối tuần',
      titleVi: 'Rủ bạn đi dã ngoại hít thở không khí (HSK 3–4)',
      tag: 'Hội thoại HSK 3',
      vocabNotes: [
        { word: '周末', reading: 'zhōu mò', vi: 'cuối tuần', example: '这个周末你有什么打算？' },
        { word: '空气', reading: 'kōng qì', vi: 'không khí', example: '山上的空气非常新鲜。' },
        { word: '准备', reading: 'zhǔn bèi', vi: 'chuẩn bị', example: '我准备带一些水果和水。' }
      ],
      sentences: [
        { speaker: 'LIN', gender: 'female', target: '这个周末天气不错，你有什么打算？', phoneticLine: 'Zhè ge zhōu mò tiān qì bú cuò, nǐ yǒu shén me dǎ suàn?', vi: 'Cuối tuần này thời tiết đẹp đấy, bạn có dự định gì không?' },
        { speaker: 'MINH', gender: 'male', target: '我想去郊外爬山，呼吸新鲜空气。', phoneticLine: 'Wǒ xiǎng qù jiāo wài pá shān, hū xī xīn xiān kōng qì.', vi: 'Mình muốn ra ngoại ô leo núi, hít thở không khí trong lành.' },
        { speaker: 'LIN', gender: 'female', target: '好主意！早上七点在地铁站见面怎么样？', phoneticLine: 'Hǎo zhǔ yi! Zǎo shang qī diǎn zài dì tiě zhàn jiàn miàn zěn me yàng?', vi: 'Ý hay đấy! Bảy giờ sáng gặp nhau ở ga tàu điện ngầm thấy sao?' },
        { speaker: 'MINH', gender: 'male', target: '没问题，我来准备水果和矿泉水。', phoneticLine: 'Méi wèn tí, wǒ lái zhǔn bèi shuǐ guǒ hé kuàng quán shuǐ.', vi: 'Không vấn đề gì, để mình chuẩn bị trái cây và nước khoáng.' }
      ]
    },

    // ======================= KOREAN (KO) =======================
    {
      id: 'dict_ko_a1_cafe',
      lang: 'ko',
      level: 'A1',
      sourceType: 'dialogue',
      title: '카페에서 주문하기 · Gọi đồ ở quán cà phê',
      titleVi: 'Hội thoại gọi cà phê tự nhiên tại Seoul (TOPIK I)',
      tag: 'Hội thoại TOPIK 1',
      vocabNotes: [
        { word: '주문', reading: 'ju-mun', vi: 'gọi món, đặt hàng', example: '지금 주문하시겠어요?' },
        { word: '따뜻한', reading: 'tta-tteut-han', vi: 'ấm áp, nóng ấm', example: '따뜻한 아메리카노 한 잔 주세요.' },
        { word: '자리', reading: 'ja-ri', vi: 'chỗ ngồi', example: '창가 자리가 아주 조용해요.' }
      ],
      sentences: [
        { speaker: 'HANA', gender: 'female', target: '어서 오세요! 지금 주문하시겠어요?', phoneticLine: 'Eo-seo o-se-yo! Ji-geum ju-mun-ha-si-ge-sseo-yo?', vi: 'Xin mời vào! Bạn muốn gọi đồ ngay bây giờ chứ?' },
        { speaker: 'MINH', gender: 'male', target: '네, 따뜻한 아메리카노 한 잔 주세요.', phoneticLine: 'Ne, tta-tteut-han a-me-ri-ka-no han jan ju-se-yo.', vi: 'Vâng, cho mình một ly Americano ấm nhé.' },
        { speaker: 'HANA', gender: 'female', target: '매장에서 드시고 가시나요?', phoneticLine: 'Mae-jang-e-seo deu-si-go ga-si-na-yo?', vi: 'Bạn dùng tại quán hay mang đi vậy?' },
        { speaker: 'MINH', gender: 'male', target: '네, 창가 자리에서 책 좀 읽을게요.', phoneticLine: 'Ne, chang-ga ja-ri-e-seo chaek jom il-geul-ge-yo.', vi: 'Mình ngồi uống tại quán và đọc sách một chút ở bàn cạnh cửa sổ.' }
      ]
    },
    {
      id: 'dict_ko_b1_habit',
      lang: 'ko',
      level: 'B1',
      sourceType: 'dialogue',
      title: '매일 조금씩 연습하기 · Luyện tập mỗi ngày một chút',
      titleVi: 'Bí quyết nghe hiểu tiếng Hàn tự nhiên (TOPIK 3)',
      tag: 'Giao tiếp TOPIK 3',
      vocabNotes: [
        { word: '발음', reading: 'bal-eum', vi: 'phát âm', example: '한국어 연음 발음이 조금 어려워요.' },
        { word: '습관', reading: 'seup-gwan', vi: 'thói quen', example: '매일 이십 분씩 듣는 습관이 중요해요.' }
      ],
      sentences: [
        { speaker: 'MINH', gender: 'male', target: '한국어 뉴스를 들을 때 연음 발음이 아직 어려워요.', phoneticLine: 'Han-gu-geo nyu-seu-reul deu-reul ttae yeo-neum ba-reu-mi a-jik eo-ryeo-wo-yo.', vi: 'Khi nghe bản tin tiếng Hàn, phần phát âm nối âm với mình vẫn còn khó.' },
        { speaker: 'HANA', gender: 'female', target: '짧은 대화를 들으면서 한 문장씩 받아쓰기해 보세요.', phoneticLine: 'Jjal-beun dae-hwa-reul deu-reu-myeon-seo han mun-jang-ssik ba-da-sseu-gi-hae bo-se-yo.', vi: 'Bạn hãy thử vừa nghe hội thoại ngắn vừa chép chính tả từng câu một xem.' },
        { speaker: 'MINH', gender: 'male', target: '매일 이십 분씩 꾸준히 하면 확실히 늘겠네요!', phoneticLine: 'Mae-il i-sip bun-ssik kku-jun-hi ha-myeon hwak-sil-hi neul-gen-ne-yo!', vi: 'Nếu đều đặn mỗi ngày hai mươi phút thì chắc chắn sẽ tiến bộ rõ rệt nhỉ!' }
      ]
    },

    // ======================= GERMAN (DE) =======================
    {
      id: 'dict_de_a1_berlin',
      lang: 'de',
      level: 'A1',
      sourceType: 'dialogue',
      title: 'Im Café in Berlin · Quán cà phê ở Berlin',
      titleVi: 'Chào hỏi và gọi bánh buổi sáng (Goethe A1)',
      tag: 'Hội thoại Goethe A1',
      vocabNotes: [
        { word: 'frisch', reading: '/fʁɪʃ/', vi: 'tươi, mới ra lò', example: 'Die Brötchen sind heute ganz frisch.' },
        { word: 'zusammen', reading: '/tsuˈzamən/', vi: 'cùng nhau, gộp chung', example: 'Zahlen Sie zusammen oder getrennt?' },
        { word: 'ruhig', reading: '/ˈʁuːɪç/', vi: 'yên tĩnh', example: 'Der Platz am Fenster ist sehr ruhig.' }
      ],
      sentences: [
        { speaker: 'LUKAS', gender: 'male', target: 'Guten Morgen! Ist dieser Platz am Fenster noch frei?', vi: 'Chào buổi sáng! Chỗ ngồi cạnh cửa sổ này còn trống không ạ?' },
        { speaker: 'ANNA', gender: 'female', target: 'Ja, natürlich! Bitte nehmen Sie Platz.', vi: 'Vâng, tất nhiên rồi! Mời bạn cứ ngồi tự nhiên.' },
        { speaker: 'LUKAS', gender: 'male', target: 'Ich hätte gern einen Kaffee mit Milch und ein frisches Brötchen.', vi: 'Cho mình xin một cà phê sữa và một chiếc bánh mì nhỏ mới ra lò.' },
        { speaker: 'ANNA', gender: 'female', target: 'Sehr gern! Ich bringe es Ihnen sofort.', vi: 'Rất sẵn lòng! Mình sẽ mang ra cho bạn ngay.' }
      ]
    },
    {
      id: 'dict_de_b1_alltag',
      lang: 'de',
      level: 'B1',
      sourceType: 'dialogue',
      title: 'Konzentriert im Homeoffice · Làm việc tại nhà',
      titleVi: 'Thảo luận thói quen làm việc hiệu quả (Goethe B1)',
      tag: 'Công sở Goethe B1',
      vocabNotes: [
        { word: 'Vorteil', reading: '/ˈfɔɐ̯taɪ̯l/', vi: 'lợi thế, ưu điểm', example: 'Das spart jeden Morgen viel Zeit.' },
        { word: 'Pause', reading: '/ˈpaʊ̯zə/', vi: 'giờ nghỉ giải lao', example: 'Eine kurze Pause an der frischen Luft hilft.' }
      ],
      sentences: [
        { speaker: 'ANNA', gender: 'female', target: 'Arbeitest du diese Woche im Büro oder von zu Hause aus?', vi: 'Tuần này bạn làm việc ở văn phòng hay làm từ nhà?' },
        { speaker: 'LUKAS', gender: 'male', target: 'Meistens zu Hause, weil ich dadurch zwei Stunden Arbeitsweg spare.', vi: 'Phần lớn là ở nhà, vì nhờ thế mình tiết kiệm được hai tiếng đi lại.' },
        { speaker: 'ANNA', gender: 'female', target: 'Mir hilft mittags ein kurzer Spaziergang an der frischen Luft.', vi: 'Buổi trưa đi bộ ngắn ngoài trời thoáng đãng giúp mình tỉnh táo lắm.' }
      ]
    },

    // ======================= JAPANESE (JA) =======================
    {
      id: 'dict_ja_a1_morning',
      lang: 'ja',
      level: 'A1',
      sourceType: 'dialogue',
      title: '駅への道 · Hỏi đường ra nhà ga',
      titleVi: 'Giao tiếp lịch sự hàng ngày tại Tokyo (JLPT N5)',
      tag: 'Hội thoại JLPT N5',
      vocabNotes: [
        { word: '駅', reading: 'えき (eki)', vi: 'nhà ga', example: 'さくら駅はどこですか。' },
        { word: 'まっすぐ', reading: 'massugu', vi: 'đi thẳng', example: 'この道をまっすぐ行ってください。' },
        { word: '近く', reading: 'ちかく (chikaku)', vi: 'ở gần', example: '駅の近くにパン屋があります。' }
      ],
      sentences: [
        { speaker: 'MINH', gender: 'male', target: 'すみません、さくら駅はどこですか。', phoneticLine: 'Sumimasen, Sakura-eki wa doko desu ka.', vi: 'Xin lỗi cho mình hỏi, ga Sakura ở đâu vậy ạ?' },
        { speaker: 'YUKI', gender: 'female', target: 'この道をまっすぐ行くと、左にありますよ。', phoneticLine: 'Kono michi o massugu iku to, hidari ni arimasu yo.', vi: 'Bạn cứ đi thẳng con đường này là sẽ thấy nhà ga ở bên tay trái nhé.' },
        { speaker: 'MINH', gender: 'male', target: '歩いて何分ぐらいかかりますか。', phoneticLine: 'Aruite nan-pun gurai kakarimasu ka.', vi: 'Đi bộ thì mất khoảng bao nhiêu phút vậy ạ?' },
        { speaker: 'YUKI', gender: 'female', target: '五分ぐらいです。駅の近くにいいカフェもありますよ。', phoneticLine: 'Go-fun gurai desu. Eki no chikaku ni ii kafe mo arimasu yo.', vi: 'Khoảng năm phút thôi. Gần nhà ga cũng có một quán cà phê dễ thương lắm.' }
      ]
    },
    {
      id: 'dict_ja_b1_habit',
      lang: 'ja',
      level: 'B1',
      sourceType: 'dialogue',
      title: '毎日の小さな習慣 · Thói quen nhỏ mỗi ngày',
      titleVi: 'Luyện nghe và nói đuổi tiếng Nhật tự nhiên (JLPT N4–N3)',
      tag: 'Hội thoại JLPT N4',
      vocabNotes: [
        { word: '習慣', reading: 'しゅうかん (shuukan)', vi: 'thói quen', example: '毎日の習慣が一番大切です。' },
        { word: '発音', reading: 'はつおん (hatsuon)', vi: 'phát âm', example: '自然な発音をまねして練習します。' }
      ],
      sentences: [
        { speaker: 'YUKI', gender: 'female', target: '最近、日本語の聞き取りがとても上手になりましたね。', phoneticLine: 'Saikin, Nihongo no kikitori ga totemo jouzu ni narimashita ne.', vi: 'Dạo này khả năng nghe hiểu tiếng Nhật của bạn giỏi lên nhiều quá nhỉ.' },
        { speaker: 'MINH', gender: 'male', target: '毎朝十五分だけ短い会話を聞いて書き取っています。', phoneticLine: 'Maiasa juugo-fun dake mijikai kaiwa o kiite kakitotte imasu.', vi: 'Mỗi sáng mình đều dành đúng mười lăm phút nghe hội thoại ngắn rồi chép lại.' },
        { speaker: 'YUKI', gender: 'female', target: '少しずつ続けることが一番の近道ですね。', phoneticLine: 'Sukoshi zutsu tsuzukeru koto ga ichiban no chikamichi desu ne.', vi: 'Kiên trì từng chút một đúng là con đường ngắn nhất dẫn tới thành công nhỉ.' }
      ]
    }
  ];

  // Utility DOM builder
  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null) continue;
      if (k === 'className') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k === 'style') node.setAttribute('style', v);
      else if (k === 'dataset' && typeof v === 'object') {
        for (const [dk, dv] of Object.entries(v)) node.dataset[dk] = dv;
      } else if (k.startsWith('on') && typeof v === 'function') {
        node.addEventListener(k.slice(2).toLowerCase(), v);
      } else {
        node.setAttribute(k, String(v));
      }
    }
    const list = Array.isArray(children) ? children : [children];
    for (const c of list) {
      if (c === null || c === undefined || c === false) continue;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return node;
  }

  function isCjkText(str, lang = 'en') {
    return ['zh', 'ja'].includes(lang) || /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(String(str || ''));
  }

  function stripPunct(raw) {
    return String(raw || '')
      .trim()
      .replace(/^[.,!?;:"'“”‘’()[\]{}…—–\-।،؟。、，！？「」『』（）]+|[.,!?;:"'“”‘’()[\]{}…—–\-।،؟。、，！？「」『』（）]+$/g, '');
  }

  function normalizeForCompare(token) {
    return stripPunct(token)
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, '');
  }

  function tokenizeSentence(sentence, lang = 'en') {
    const text = String(sentence || '').trim();
    if (!text) return [];
    if (isCjkText(text, lang)) {
      if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        try {
          const seg = new Intl.Segmenter(lang === 'ja' ? 'ja' : 'zh', { granularity: 'word' });
          const out = [];
          for (const part of seg.segment(text)) {
            const raw = part.segment;
            if (!raw || /^\s+$/.test(raw)) continue;
            const norm = normalizeForCompare(raw);
            if (norm) out.push({ raw, clean: stripPunct(raw) || raw, norm });
          }
          if (out.length > 0) return out;
        } catch {}
      }
      // Character fallback for CJK
      return Array.from(text)
        .filter((ch) => !/\s/.test(ch) && normalizeForCompare(ch))
        .map((ch) => ({ raw: ch, clean: ch, norm: normalizeForCompare(ch) }));
    }
    return text
      .split(/\s+/)
      .filter(Boolean)
      .map((raw) => ({
        raw,
        clean: stripPunct(raw) || raw,
        norm: normalizeForCompare(raw)
      }))
      .filter((t) => t.norm.length > 0);
  }

  // Classify linguistic error category for Smart Mistake Clinic 2.0
  const LINKING_PREP_SET = new Set([
    'a', 'an', 'the', 'in', 'on', 'at', 'to', 'of', 'for', 'from', 'with', 'by', 'as', 'into', 'over', 'under',
    'are', 'is', 'am', 'was', 'were', 'have', 'has', 'had', 'will', 'would', 'can', 'could',
    'im', 'ive', 'ill', 'youre', 'your', 'youll', 'its', 'theyre', 'their', 'were', 'lets',
    "i'm", "i've", "i'll", "you're", "you'll", "it's", "they're", "we're", "let's"
  ]);

  function classifyTokenMistake(expectedNorm, typedNorm, lang = 'en') {
    const exp = String(expectedNorm || '');
    const got = String(typedNorm || '');
    if (lang === 'en' || lang === 'de') {
      const suffixes = ['s', 'es', 'ed', 'd', 'ing', 'er', 'est', 'en'];
      for (const sfx of suffixes) {
        if (exp === got + sfx || got === exp + sfx) {
          return 'ending_s_ed';
        }
        // e.g. try -> tried, study -> studies
        if (exp.endsWith('i' + sfx) && got.endsWith('y') && exp.slice(0, -1 - sfx.length) === got.slice(0, -1)) {
          return 'ending_s_ed';
        }
      }
      if (LINKING_PREP_SET.has(exp) || LINKING_PREP_SET.has(got)) {
        return 'linking_prep';
      }
    }
    return 'spelling';
  }

  // Word-level LCS alignment so user keeps all right words and sees exact wrong/missing tokens
  function computeWordLevelDiff(targetText, userText, lang = 'en') {
    const expTokens = tokenizeSentence(targetText, lang);
    const usrTokens = tokenizeSentence(userText, lang);
    const n = expTokens.length;
    const m = usrTokens.length;

    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        if (expTokens[i].norm === usrTokens[j].norm) {
          dp[i][j] = 1 + dp[i + 1][j + 1];
        } else {
          dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }

    const userDiff = [];
    const targetDiff = [];
    const mistakes = [];

    let i = 0;
    let j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && expTokens[i].norm === usrTokens[j].norm) {
        userDiff.push({ text: usrTokens[j].raw, status: 'ok' });
        targetDiff.push({ text: expTokens[i].raw, status: 'ok' });
        i++;
        j++;
      } else if (i < n && j < m && dp[i + 1][j + 1] >= dp[i + 1][j] && dp[i + 1][j + 1] >= dp[i][j + 1]) {
        const cat = classifyTokenMistake(expTokens[i].norm, usrTokens[j].norm, lang);
        userDiff.push({ text: usrTokens[j].raw, status: 'wrong', category: cat });
        targetDiff.push({ text: expTokens[i].raw, status: 'fix', category: cat });
        mistakes.push({
          expected: expTokens[i].clean,
          typed: usrTokens[j].clean,
          category: cat
        });
        i++;
        j++;
      } else if (j < m && (i === n || dp[i][j + 1] >= dp[i + 1][j])) {
        userDiff.push({ text: usrTokens[j].raw, status: 'extra' });
        mistakes.push({
          expected: '',
          typed: usrTokens[j].clean,
          category: 'linking_prep'
        });
        j++;
      } else if (i < n) {
        const cat = LINKING_PREP_SET.has(expTokens[i].norm) ? 'linking_prep' : 'spelling';
        targetDiff.push({ text: expTokens[i].raw, status: 'missing', category: cat });
        mistakes.push({
          expected: expTokens[i].clean,
          typed: '',
          category: cat
        });
        i++;
      }
    }

    const isExact = n > 0 && mistakes.length === 0 && userDiff.every((u) => u.status === 'ok') && targetDiff.every((t) => t.status === 'ok');
    let tipVi = '';
    if (!isExact) {
      if (mistakes.some((x) => x.category === 'ending_s_ed')) {
        tipVi = '💡 Chú ý âm đuôi (-s / -ed / -ing)! Hãy bấm sửa trực tiếp từ bị lệch ở ô trên rồi nhấn Enter.';
      } else if (mistakes.some((x) => x.category === 'linking_prep')) {
        tipVi = '💡 Chú ý từ nối âm, mạo từ hoặc giới từ ngắn! Sửa trực tiếp ngay trên ô nhập mà không cần xóa cả câu.';
      } else {
        tipVi = '💡 Đã giữ lại toàn bộ các từ bạn gõ đúng — chỉ cần bấm vào ô trên sửa từ tô đỏ rồi nhấn Enter!';
      }
    }

    return {
      isExact,
      expCount: n,
      matchedCount: targetDiff.filter((t) => t.status === 'ok').length,
      userDiff,
      targetDiff,
      mistakes,
      tipVi
    };
  }

  // Generate first-letter progressive mask: level 1 -> "A•• y•• A•••?", level 2 -> unmasks 1st stuck word, etc.
  function buildHintMask(targetText, lang = 'en', revealCount = 0) {
    const tokens = tokenizeSentence(targetText, lang);
    const joiner = isCjkText(targetText, lang) ? ' ' : ' ';
    const masked = tokens.map((tok, idx) => {
      if (idx < revealCount) return tok.raw;
      const clean = tok.clean;
      if (!clean) return tok.raw;
      if (clean.length === 1) {
        return isCjkText(clean, lang) ? '•' : clean;
      }
      const firstChar = Array.from(clean)[0];
      const restLen = Math.max(1, Array.from(clean).length - 1);
      const trailingPunct = tok.raw.slice(tok.raw.lastIndexOf(clean) + clean.length);
      return `${firstChar}${'•'.repeat(Math.min(6, restLen))}${trailingPunct}`;
    });
    return {
      wordCount: tokens.length,
      maskText: masked.join(joiner)
    };
  }

  // Resolve phonetic/IPA for any word chip synchronously using lesson vocabNotes -> DeepDict -> COMMON_EN_IPA
  function resolveWordPhoneticSync(rawWord, lang = 'en', lessonVocabMap = null) {
    const clean = stripPunct(rawWord);
    if (!clean) return '';
    const lower = clean.toLowerCase();
    if (lessonVocabMap && lessonVocabMap.has(lower)) {
      return lessonVocabMap.get(lower).reading || '';
    }
    const ml = root.TeleCore?.DeepDict?.lookupMultilangCoreEntry?.(clean, lang);
    if (ml?.phonetic) {
      return ml.phonetic.startsWith('/') || lang !== 'en' ? ml.phonetic : `/${ml.phonetic}/`;
    }
    if (lang === 'en') {
      const curated = root.TeleCore?.DeepDict?.CURATED_DEEP_LEXICON?.[lower];
      if (curated?.ipa) return curated.ipa;
      if (COMMON_EN_IPA[lower]) return COMMON_EN_IPA[lower];
      // Strip simple plural/past to synthesize approximate stem lookup if exact missing
      if (lower.endsWith('s') && COMMON_EN_IPA[lower.slice(0, -1)]) {
        return COMMON_EN_IPA[lower.slice(0, -1)].replace(/\/$/, 'z/');
      }
      if (lower.endsWith('ed') && COMMON_EN_IPA[lower.slice(0, -2)]) {
        return COMMON_EN_IPA[lower.slice(0, -2)].replace(/\/$/, 'd/');
      }
      if (lower.endsWith('ing') && COMMON_EN_IPA[lower.slice(0, -3)]) {
        return COMMON_EN_IPA[lower.slice(0, -3)].replace(/\/$/, 'ɪŋ/');
      }
    }
    return '';
  }

  // Convert BUILTIN_BOOKS into bite-sized Story Dictation lessons for the active language
  function buildStoryLessonsFromBooks(lang = 'en') {
    const books = root.TeleCore?.BilingualReader?.BUILTIN_BOOKS || [];
    const filtered = books.filter((b) => (b.lang || 'en') === lang);
    return filtered.map((book) => {
      const sentences = [];
      for (const ch of (book.chapters || [])) {
        for (const p of (ch.paragraphs || [])) {
          const rawEn = String(p.en || '').trim();
          const rawVi = String(p.vi || '').trim();
          if (!rawEn) continue;
          const enParts = rawEn.match(/[^.!?。！？]+[.!?。！？]?/g)?.map((s) => s.trim()).filter(Boolean) || [rawEn];
          const viParts = rawVi.match(/[^.!?。！？]+[.!?。！？]?/g)?.map((s) => s.trim()).filter(Boolean) || [rawVi];
          enParts.forEach((seg, idx) => {
            if (sentences.length < 18 && seg.length >= 4) {
              sentences.push({
                speaker: 'STORY',
                gender: idx % 2 === 0 ? 'female' : 'male',
                target: seg,
                vi: viParts[idx] || (enParts.length === 1 ? rawVi : rawVi)
              });
            }
          });
        }
      }
      return {
        id: `book_dict_${book.id}`,
        lang: book.lang || 'en',
        level: book.cefr || 'A2',
        sourceType: 'story',
        title: book.title,
        titleVi: book.titleVi || book.genre || 'Truyện ngắn song ngữ',
        tag: 'Truyện Song Ngữ',
        vocabNotes: Array.isArray(book.vocabNotes) ? book.vocabNotes.map((v) => ({
          word: v.word,
          reading: v.reading || '',
          vi: v.vi || '',
          example: sentences.find((s) => s.target.toLowerCase().includes(String(v.word || '').toLowerCase()))?.target || sentences[0]?.target || ''
        })) : [],
        sentences
      };
    }).filter((ls) => ls.sentences.length >= 2);
  }

  // Parse .SRT / .VTT files cleanly for the 1-Click Media Slicer
  function parseSubtitleTextToSentences(rawContent, lang = 'en') {
    const lines = String(rawContent || '').replace(/\r\n/g, '\n').split('\n');
    const extracted = [];
    const timeRe = /(\d{1,2}:)?\d{2}:\d{2}[.,]\d{3}\s*-->\s*(\d{1,2}:)?\d{2}:\d{2}[.,]\d{3}/;
    let isSubFormat = lines.some((l) => timeRe.test(l));

    if (isSubFormat) {
      let buf = [];
      const flush = () => {
        const txt = buf.join(' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        buf = [];
        if (txt && txt.length >= 2) extracted.push(txt);
      };
      for (const rawLine of lines) {
        const l = rawLine.trim();
        if (!l || l === 'WEBVTT' || /^\d+$/.test(l)) {
          if (!l) flush();
          continue;
        }
        if (timeRe.test(l)) {
          flush();
          continue;
        }
        buf.push(l);
      }
      flush();
    } else {
      for (const rawLine of lines) {
        const clean = rawLine.trim();
        if (!clean) continue;
        // Support "English || Tiếng Việt" or "English \t Tiếng Việt"
        if (clean.includes('||') || clean.includes('\t')) {
          const delim = clean.includes('||') ? '||' : '\t';
          const [src, vi] = clean.split(delim).map((s) => s.trim());
          if (src) extracted.push({ target: src, vi: vi || '' });
        } else {
          const parts = clean.match(/[^.!?。！？]+[.!?。！？]?/g)?.map((s) => s.trim()).filter(Boolean) || [clean];
          parts.forEach((p) => {
            if (p.length >= 2) extracted.push(p);
          });
        }
      }
    }

    return extracted.slice(0, 80).map((item, idx) => {
      if (typeof item === 'object' && item.target) {
        return {
          speaker: `CÂU ${idx + 1}`,
          gender: idx % 2 === 0 ? 'female' : 'male',
          target: item.target,
          vi: item.vi || ''
        };
      }
      return {
        speaker: `CÂU ${idx + 1}`,
        gender: idx % 2 === 0 ? 'female' : 'male',
        target: String(item),
        vi: ''
      };
    });
  }

  function formatKeyBadge(keyName) {
    if (!keyName) return '';
    if (keyName === 'Escape') return 'Esc';
    if (keyName === ' ') return 'Space';
    return String(keyName);
  }

  function createDictationStudioController(hostOpts = {}) {
    const {
      getActiveLang = () => 'en',
      getActiveLangMeta = () => ({ id: 'en', nameVi: 'Tiếng Anh', shortNameVi: 'Anh', ttsLang: 'en-US' }),
      getVocabList = () => [],
      getSavedVideos = () => [],
      onSaveWordToSm2 = null,
      onOpenDeepLookup = null,
      onAwardXp = null,
      onMistakeLogChanged = null,
      onOpenModal = null
    } = hostOpts;

    const { safeStorageGet, safeStorageSet } = root.TeleCore?.Storage || {};

    let mountEl = null;
    let progressMap = {}; // { [lessonId]: { completedIndices: [0, 1], lastIndex: 1, updatedAt } }
    let customDecks = [];
    let mistakeLog = [];
    let shortcuts = { ...DEFAULT_DICT_SHORTCUTS };
    let skipPreteachPref = false;

    // UI state
    let viewState = 'browse'; // 'browse' | 'preteach' | 'practice'
    let sourceFilter = 'all'; // 'all' | 'dialogue' | 'story' | 'custom'
    let levelFilter = 'ALL'; // 'ALL' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1'
    let queryFilter = '';

    let activeLesson = null;
    let practiceMode = 'dictation'; // 'dictation' | 'shadowing'
    let currentIdx = 0;
    let playbackRate = 1.0;
    let isSpeakingNow = false;
    let hintRevealLevel = 0; // 0 = hidden, 1 = first-letter mask, 2+ = progressive words
    let currentDraftText = '';
    let lastDiffResult = null;
    let isCurrentRevealed = false;
    let isCurrentSolved = false;
    let activeChipWordObj = null; // opened inline dictionary popover state
    let rightNavCollapsed = false;

    // Shadowing audio recorder state
    let mediaRecorder = null;
    let recordedChunks = [];
    let isRecordingMic = false;
    let recordedAudioUrl = '';
    let recordingStatusMsg = '';

    let keydownBound = false;
    let imeComposing = false;

    async function hydrateState() {
      if (!safeStorageGet) return;
      try {
        const res = await safeStorageGet([
          STORAGE_KEYS.PROGRESS,
          STORAGE_KEYS.CUSTOM_DECKS,
          STORAGE_KEYS.MISTAKES,
          STORAGE_KEYS.SHORTCUTS,
          STORAGE_KEYS.SKIP_PRETEACH
        ]);
        if (res?.[STORAGE_KEYS.PROGRESS] && typeof res[STORAGE_KEYS.PROGRESS] === 'object') {
          progressMap = res[STORAGE_KEYS.PROGRESS];
        }
        if (Array.isArray(res?.[STORAGE_KEYS.CUSTOM_DECKS])) {
          customDecks = res[STORAGE_KEYS.CUSTOM_DECKS];
        }
        if (Array.isArray(res?.[STORAGE_KEYS.MISTAKES])) {
          mistakeLog = res[STORAGE_KEYS.MISTAKES];
        }
        if (res?.[STORAGE_KEYS.SHORTCUTS] && typeof res[STORAGE_KEYS.SHORTCUTS] === 'object') {
          shortcuts = { ...DEFAULT_DICT_SHORTCUTS, ...res[STORAGE_KEYS.SHORTCUTS] };
        }
        skipPreteachPref = Boolean(res?.[STORAGE_KEYS.SKIP_PRETEACH]);
      } catch {}
    }

    async function persistProgress() {
      if (safeStorageSet) {
        try { await safeStorageSet({ [STORAGE_KEYS.PROGRESS]: progressMap }); } catch {}
      }
    }

    async function persistMistakes() {
      if (safeStorageSet) {
        try { await safeStorageSet({ [STORAGE_KEYS.MISTAKES]: mistakeLog }); } catch {}
      }
      if (typeof onMistakeLogChanged === 'function') {
        try { onMistakeLogChanged(mistakeLog); } catch {}
      }
    }

    function getAllLessonsForActiveLang() {
      const lang = getActiveLang();
      const dialogues = CURATED_DIALOGUE_LESSONS.filter((d) => d.lang === lang);
      const stories = buildStoryLessonsFromBooks(lang);
      const customs = customDecks.filter((c) => (c.lang || 'en') === lang);
      return [...customs, ...dialogues, ...stories];
    }

    function getLessonProgress(lessonId, totalCount) {
      const rec = progressMap[lessonId];
      const doneSet = new Set(Array.isArray(rec?.completedIndices) ? rec.completedIndices.filter((i) => i >= 0 && i < totalCount) : []);
      return {
        doneSet,
        doneCount: doneSet.size,
        lastIndex: typeof rec?.lastIndex === 'number' ? Math.min(totalCount - 1, Math.max(0, rec.lastIndex)) : 0
      };
    }

    function speakLine(text, rateOverride = null, gender = 'female') {
      const clean = String(text || '').trim();
      if (!clean) return;
      const lang = activeLesson?.lang || getActiveLang();
      const effRate = rateOverride !== null ? rateOverride : playbackRate;
      isSpeakingNow = true;
      updateWaveformVisualState(true);

      const finishWave = () => {
        isSpeakingNow = false;
        updateWaveformVisualState(false);
      };

      if (root.TeleCore?.VoiceStudio?.speakUnified) {
        try {
          const prefs = root.TeleCore.VoiceStudio.getPrefs?.() || {};
          Promise.resolve(
            root.TeleCore.VoiceStudio.speakUnified({
              text: clean,
              lang,
              mode: effRate <= 0.8 ? 'shadowing' : 'sentence',
              rate: effRate,
              gender: gender || prefs.gender || 'female',
              onEnd: finishWave
            })
          ).finally(() => {
            setTimeout(finishWave, 250);
          });
          return;
        } catch {}
      }
      setTimeout(finishWave, 900);
    }

    function stopAllAudioAndMic() {
      isSpeakingNow = false;
      try { root.TeleCore?.VoiceStudio?.stopSpeaking?.(); } catch {}
      if (mediaRecorder && isRecordingMic) {
        try { mediaRecorder.stop(); } catch {}
        isRecordingMic = false;
      }
    }

    function updateWaveformVisualState(playing) {
      const orb = mountEl?.querySelector('.tele-dict-wave-orb');
      const statusLbl = mountEl?.querySelector('.tele-dict-wave-status');
      if (orb) orb.classList.toggle('is-playing', Boolean(playing));
      if (statusLbl) {
        statusLbl.textContent = playing
          ? `Đang phát (${playbackRate}x)...`
          : 'Bấm để nghe câu thoại';
      }
    }

    function openLesson(lesson, forceDirectPractice = false) {
      stopAllAudioAndMic();
      activeLesson = lesson;
      const prog = getLessonProgress(lesson.id, lesson.sentences.length);
      // Jump to first unfinished sentence or 0
      let nextIdx = 0;
      for (let k = 0; k < lesson.sentences.length; k++) {
        if (!prog.doneSet.has(k)) {
          nextIdx = k;
          break;
        }
      }
      currentIdx = nextIdx;
      resetSentenceWorkingState(prog.doneSet.has(currentIdx));

      const hasVocab = Array.isArray(lesson.vocabNotes) && lesson.vocabNotes.length > 0;
      if (!forceDirectPractice && !skipPreteachPref && hasVocab && !lesson.isMistakeDrill) {
        viewState = 'preteach';
        render();
      } else {
        viewState = 'practice';
        render();
        setTimeout(() => {
          speakCurrentSentence();
          focusDictationInput();
        }, 80);
      }
    }

    function resetSentenceWorkingState(alreadySolved = false) {
      const sent = activeLesson?.sentences?.[currentIdx];
      hintRevealLevel = 0;
      lastDiffResult = null;
      isCurrentRevealed = false;
      isCurrentSolved = Boolean(alreadySolved);
      currentDraftText = alreadySolved && sent ? sent.target : '';
      activeChipWordObj = null;
      if (recordedAudioUrl) {
        try { URL.revokeObjectURL(recordedAudioUrl); } catch {}
        recordedAudioUrl = '';
      }
      recordingStatusMsg = '';
    }

    function speakCurrentSentence(customRate = null) {
      const sent = activeLesson?.sentences?.[currentIdx];
      if (!sent) return;
      if (customRate !== null) {
        playbackRate = customRate;
      }
      speakLine(sent.target, playbackRate, sent.gender || 'female');
    }

    function focusDictationInput() {
      const inp = mountEl?.querySelector('#teleDictMainInput');
      if (inp) {
        try {
          inp.focus();
          const len = inp.value.length;
          inp.setSelectionRange(len, len);
        } catch {}
      }
    }

    async function recordMistakesFromDiff(sent, diffObj) {
      if (!activeLesson || !sent || !diffObj?.mistakes?.length) return;
      const lang = activeLesson.lang || getActiveLang();
      let changed = false;

      for (const m of diffObj.mistakes) {
        const focusWord = m.expected || m.typed;
        if (!focusWord || focusWord.length < 1) continue;
        const key = `${lang}::${focusWord.toLowerCase()}::${sent.target.slice(0, 60)}`;
        const existing = mistakeLog.find((x) => x.key === key);
        if (existing) {
          existing.errorCount = (Number(existing.errorCount) || 1) + 1;
          existing.category = m.category || existing.category || 'spelling';
          existing.lastTyped = m.typed || existing.lastTyped || '';
          existing.resolved = false;
          existing.cleanStreak = 0;
          existing.updatedAt = Date.now();
        } else {
          mistakeLog.unshift({
            id: `dm_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            key,
            lang,
            word: m.expected || focusWord,
            lastTyped: m.typed || '',
            category: m.category || 'spelling',
            sentence: sent.target,
            vi: sent.vi || '',
            lessonId: activeLesson.id,
            lessonTitle: activeLesson.title,
            errorCount: 1,
            cleanStreak: 0,
            resolved: false,
            updatedAt: Date.now()
          });
        }
        changed = true;
      }

      if (mistakeLog.length > 160) mistakeLog = mistakeLog.slice(0, 160);
      if (changed) {
        await persistMistakes();
      }
    }

    async function markCurrentSentenceCompleted(awardPoints = true) {
      if (!activeLesson) return;
      const sent = activeLesson.sentences[currentIdx];
      isCurrentSolved = true;

      if (!activeLesson.isMistakeDrill) {
        const rec = progressMap[activeLesson.id] || { completedIndices: [], lastIndex: 0 };
        const set = new Set(Array.isArray(rec.completedIndices) ? rec.completedIndices : []);
        const isFirstTime = !set.has(currentIdx);
        set.add(currentIdx);
        progressMap[activeLesson.id] = {
          completedIndices: Array.from(set).sort((a, b) => a - b),
          lastIndex: currentIdx,
          updatedAt: Date.now()
        };
        await persistProgress();
        if (awardPoints && isFirstTime && typeof onAwardXp === 'function') {
          try { onAwardXp(15, 'dictation_sentence'); } catch {}
        }
      } else if (sent?.mistakeId) {
        // Mistake Clinic 2.0 graduation check (2 consecutive clean solves -> resolved!)
        const item = mistakeLog.find((x) => x.id === sent.mistakeId);
        if (item) {
          item.cleanStreak = (Number(item.cleanStreak) || 0) + 1;
          if (item.cleanStreak >= 2) {
            item.resolved = true;
          }
          item.updatedAt = Date.now();
          await persistMistakes();
        }
        if (awardPoints && typeof onAwardXp === 'function') {
          try { onAwardXp(20, 'mistake_clinic_fix'); } catch {}
        }
      }
    }

    async function handleCheckOrNext() {
      if (!activeLesson) return;
      const sent = activeLesson.sentences[currentIdx];
      if (!sent) return;

      // If already solved or answer revealed -> advance to next sentence!
      if (isCurrentSolved || isCurrentRevealed) {
        goToSentenceIndex(currentIdx + 1);
        return;
      }

      const inp = mountEl?.querySelector('#teleDictMainInput');
      if (inp) currentDraftText = inp.value;

      if (!String(currentDraftText || '').trim()) {
        hintRevealLevel = Math.max(1, hintRevealLevel);
        render();
        focusDictationInput();
        return;
      }

      const diff = computeWordLevelDiff(sent.target, currentDraftText, activeLesson.lang || getActiveLang());
      lastDiffResult = diff;

      if (diff.isExact) {
        await markCurrentSentenceCompleted(true);
        render();
      } else {
        await recordMistakesFromDiff(sent, diff);
        render();
        focusDictationInput();
      }
    }

    function goToSentenceIndex(nextIdx) {
      if (!activeLesson) return;
      if (nextIdx >= activeLesson.sentences.length) {
        // Lesson completed! Return to browse with celebration
        if (typeof onAwardXp === 'function') {
          try { onAwardXp(30, 'dictation_lesson_complete'); } catch {}
        }
        viewState = 'browse';
        render();
        return;
      }
      const clamped = Math.max(0, Math.min(activeLesson.sentences.length - 1, nextIdx));
      currentIdx = clamped;
      const prog = getLessonProgress(activeLesson.id, activeLesson.sentences.length);
      resetSentenceWorkingState(prog.doneSet.has(currentIdx));
      render();
      setTimeout(() => {
        speakCurrentSentence();
        focusDictationInput();
      }, 60);
    }

    function triggerHintStep() {
      if (!activeLesson) return;
      const sent = activeLesson.sentences[currentIdx];
      if (!sent) return;
      const totalWords = tokenizeSentence(sent.target, activeLesson.lang || getActiveLang()).length;
      hintRevealLevel = Math.min(totalWords + 1, hintRevealLevel + 1);
      render();
      focusDictationInput();
    }

    function triggerRevealAnswer() {
      if (!activeLesson) return;
      isCurrentRevealed = true;
      render();
    }

    function triggerResetCurrent() {
      if (!activeLesson) return;
      currentDraftText = '';
      lastDiffResult = null;
      isCurrentRevealed = false;
      isCurrentSolved = false;
      hintRevealLevel = 0;
      activeChipWordObj = null;
      render();
      focusDictationInput();
    }

    // Build lesson-specific vocab map for fast phonetic/meaning lookup
    function buildLessonVocabMap(lesson) {
      const map = new Map();
      for (const v of (lesson?.vocabNotes || [])) {
        if (v?.word) map.set(String(v.word).toLowerCase(), v);
      }
      return map;
    }

    function isWordSavedInSm2(wordStr, lang) {
      const clean = stripPunct(wordStr).toLowerCase();
      if (!clean) return false;
      const list = getVocabList() || [];
      return list.some((v) => (v.lang || 'en') === lang && String(v.word || '').toLowerCase() === clean);
    }

    function openInlineWordChipCard(rawWord, sentenceObj) {
      const clean = stripPunct(rawWord);
      if (!clean) return;
      const lang = activeLesson?.lang || getActiveLang();
      const vMap = buildLessonVocabMap(activeLesson);
      const vNote = vMap.get(clean.toLowerCase());
      const localOverride = root.TeleCore?.DeepDict?.resolveEverydayOverride?.(clean, clean.toLowerCase(), sentenceObj?.target || '', lang);
      const curated = lang === 'en' ? root.TeleCore?.DeepDict?.CURATED_DEEP_LEXICON?.[clean.toLowerCase()] : null;

      const phonetic = resolveWordPhoneticSync(clean, lang, vMap);
      const meaningVi = vNote?.vi
        || localOverride?.primaryMeaning
        || curated?.primaryVi
        || 'Đang tra nghĩa ngữ cảnh...';
      const pos = localOverride?.pos || curated?.pos || 'Từ vựng';
      const exampleEn = vNote?.example || curated?.examples?.[0]?.en || sentenceObj?.target || '';
      const exampleVi = curated?.examples?.[0]?.vi || sentenceObj?.vi || '';

      activeChipWordObj = {
        word: clean,
        lang,
        phonetic,
        pos,
        meaningVi,
        exampleEn,
        exampleVi,
        synonyms: Array.isArray(curated?.synonyms) ? curated.synonyms.slice(0, 3).map((s) => s.word || s) : []
      };
      render();
      speakLine(clean, 0.95, 'female');

      // Async enrich meaning via background translator if not in offline lexicon
      if (meaningVi === 'Đang tra nghĩa ngữ cảnh...' && typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
        try {
          chrome.runtime.sendMessage(
            { type: 'TRANSLATE_TEXT', text: clean, context: sentenceObj?.target || clean, targetLang: 'vi' },
            (resp) => {
              if (resp?.ok && activeChipWordObj && activeChipWordObj.word === clean) {
                activeChipWordObj.meaningVi = resp.translatedText || resp.rankedGroups?.[0]?.meanings?.[0] || 'Từ vựng trong câu';
                if (resp.phonetic && !activeChipWordObj.phonetic) {
                  activeChipWordObj.phonetic = resp.phonetic.startsWith('/') ? resp.phonetic : `/${resp.phonetic}/`;
                }
                render();
              }
            }
          );
        } catch {}
      }
    }

    // Shadowing Microphone Recording
    async function toggleShadowingMic() {
      if (isRecordingMic && mediaRecorder) {
        try { mediaRecorder.stop(); } catch {}
        isRecordingMic = false;
        render();
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        recordingStatusMsg = 'Thiết bị hiện tại không hỗ trợ thu âm trực tiếp — bạn vẫn có thể nghe mẫu và nhại theo từng nhịp.';
        render();
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recordedChunks = [];
        const rec = new MediaRecorder(stream);
        mediaRecorder = rec;
        isRecordingMic = true;
        recordingStatusMsg = '🔴 Đang thu giọng nói đuổi của bạn... Nhấn lần nữa để dừng.';
        rec.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) recordedChunks.push(e.data);
        };
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          isRecordingMic = false;
          if (recordedChunks.length > 0) {
            if (recordedAudioUrl) {
              try { URL.revokeObjectURL(recordedAudioUrl); } catch {}
            }
            const blob = new Blob(recordedChunks, { type: rec.mimeType || 'audio/webm' });
            recordedAudioUrl = URL.createObjectURL(blob);
            recordingStatusMsg = '✓ Đã thu xong! Bấm "Nghe giọng bạn" hoặc "Đối chiếu Mẫu → Bạn".';
          }
          render();
        };
        rec.start();
        render();
      } catch {
        isRecordingMic = false;
        recordingStatusMsg = 'Chưa cấp quyền Micro — hãy cho phép quyền Micro trên trình duyệt để thu âm đối chiếu.';
        render();
      }
    }

    // =========================================================================
    // MODAL 1: CUSTOM SHORTCUT REMAPPER (⌨️ Phím tắt)
    // =========================================================================
    function openShortcutRemapperModal() {
      const renderModalContent = (container, closeFn) => {
        let listeningKey = null;
        const rowsSpec = [
          ['replay', 'Nghe lại câu gốc', 'Phát lại câu hiện tại ở tốc độ đang chọn'],
          ['slow', 'Nghe chậm rõ âm (0.5x)', 'Tự chuyển về 0.5x và phát lại ngay lập tức'],
          ['hint', 'Mở gợi ý ký tự đầu', 'Hiện số lượng từ và mở dần từng từ bị kẹt'],
          ['reveal', 'Hiện đáp án & phiên âm IPA', 'Mở dòng đáp án chuẩn kèm chip phiên âm từng từ'],
          ['speakAnswer', 'Đọc lại câu đáp án', 'Phát âm lại câu khi đang xem đáp án'],
          ['reset', 'Làm lại / Xóa ô nhập', 'Làm sạch câu hiện tại để gõ lại từ đầu']
        ];

        const draw = () => {
          container.replaceChildren(
            el('p', {
              className: 'section-sub',
              style: 'margin-bottom:14px;',
              text: 'Bấm vào ô phím bất kỳ rồi nhấn phím mới trên bàn phím để gán theo thói quen của bạn. Cấu hình được lưu tự động và cập nhật trực tiếp xuống thanh thao tác đáy.'
            }),
            el('div', { className: 'tele-dict-sc-list' },
              rowsSpec.map(([actKey, title, desc]) => {
                const isRec = listeningKey === actKey;
                return el('div', { className: 'tele-dict-sc-row' }, [
                  el('div', { className: 'tele-dict-sc-copy' }, [
                    el('strong', { text: title }),
                    el('small', { text: desc })
                  ]),
                  el('button', {
                    type: 'button',
                    className: `tele-dict-sc-keybtn ${isRec ? 'recording' : ''}`,
                    text: isRec ? 'Nhấn phím mới...' : formatKeyBadge(shortcuts[actKey]),
                    onClick: () => {
                      listeningKey = isRec ? null : actKey;
                      draw();
                    }
                  })
                ]);
              })
            ),
            el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:18px;flex-wrap:wrap;' }, [
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                text: '↺ Khôi phục Mặc định (F1–F4)',
                onClick: async () => {
                  shortcuts = { ...DEFAULT_DICT_SHORTCUTS };
                  listeningKey = null;
                  if (safeStorageSet) await safeStorageSet({ [STORAGE_KEYS.SHORTCUTS]: shortcuts });
                  draw();
                  render();
                }
              }),
              el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                text: '✓ Hoàn tất',
                onClick: () => {
                  cleanupKey();
                  closeFn();
                }
              })
            ])
          );
        };

        const onCaptureKey = async (ev) => {
          if (!listeningKey) return;
          ev.preventDefault();
          ev.stopPropagation();
          if (['Shift', 'Control', 'Alt', 'Meta'].includes(ev.key)) return;
          const newKey = ev.key.length === 1 ? ev.key.toUpperCase() : ev.key;
          shortcuts[listeningKey] = newKey;
          listeningKey = null;
          if (safeStorageSet) await safeStorageSet({ [STORAGE_KEYS.SHORTCUTS]: shortcuts });
          draw();
          render();
        };

        const cleanupKey = () => window.removeEventListener('keydown', onCaptureKey, true);
        window.addEventListener('keydown', onCaptureKey, true);
        draw();
        return cleanupKey;
      };

      if (typeof onOpenModal === 'function') {
        onOpenModal('⌨️ Tùy chỉnh Phím tắt Nghe chép & Luyện viết', renderModalContent);
      }
    }

    // =========================================================================
    // MODAL 2: 1-CLICK VIDEO / .SRT / TEXT SLICER (🎬 Tách câu Nghe chép)
    // =========================================================================
    function openMediaSlicerModal(preset = null) {
      const renderSlicer = (container, closeFn) => {
        const lang = preset?.lang || getActiveLang();
        const langMeta = getActiveLangMeta();
        const savedVids = getSavedVideos() || [];

        const titleInput = el('input', {
          type: 'text',
          className: 'form-control',
          placeholder: `Tên bài luyện (VD: Hội thoại YouTube ${langMeta.nameVi} hôm nay)...`,
          value: preset?.title || ''
        });

        const textArea = el('textarea', {
          className: 'form-control',
          rows: '6',
          style: 'font-family:inherit;line-height:1.55;resize:vertical;',
          placeholder: 'Dán nội dung phụ đề YouTube, lời thoại .SRT / .VTT hoặc bất kỳ đoạn văn bản nào vào đây (mỗi câu sẽ được tự động tách gọn để luyện Nghe chép & Shadowing)...'
        });
        if (preset?.rawText) textArea.value = preset.rawText;

        const statusNote = el('div', {
          style: 'font-size:12.5px;color:var(--muted);min-height:18px;',
          text: 'Hỗ trợ nạp trực tiếp tệp .SRT / .VTT, lấy câu từ Video YouTube đã lưu hoặc dán đoạn hội thoại song ngữ (Câu gốc || Nghĩa Việt).'
        });

        const srtInput = el('input', { type: 'file', accept: '.srt,.vtt,.txt', className: 'hidden' });
        srtInput.addEventListener('change', async () => {
          const file = srtInput.files?.[0];
          if (!file) return;
          const txt = await file.text();
          textArea.value = txt;
          if (!titleInput.value.trim()) {
            titleInput.value = file.name.replace(/\.(srt|vtt|txt)$/i, '');
          }
          const previewCnt = parseSubtitleTextToSentences(txt, lang).length;
          statusNote.textContent = `📂 Đã đọc tệp «${file.name}» — phát hiện ${previewCnt} câu sẵn sàng tách bài!`;
        });

        let videoSelectRow = null;
        if (savedVids.length > 0) {
          const vidSelect = el('select', { className: 'form-control', style: 'flex:1;min-width:180px;' }, [
            el('option', { value: '', text: `🎬 Chọn nhanh từ ${savedVids.length} Video ngữ cảnh bạn đã lưu...` }),
            ...savedVids.slice(0, 30).map((v, i) =>
              el('option', { value: String(i), text: `${v.title || 'YouTube Video'} (${v.savedCount || 1} câu/cụm)` })
            )
          ]);
          vidSelect.addEventListener('change', () => {
            const idx = Number(vidSelect.value);
            if (Number.isNaN(idx) || !savedVids[idx]) return;
            const chosen = savedVids[idx];
            const vocabMatches = (getVocabList() || []).filter(
              (card) => (card.videoId && card.videoId === chosen.videoId) || (card.sourceUrl && card.sourceUrl === chosen.url)
            );
            const lines = vocabMatches
              .map((c) => {
                const ctx = String(c.context || c.example || c.word || '').trim();
                const vi = String(c.contextVi || c.meaning || '').trim();
                return ctx ? (vi ? `${ctx} || ${vi}` : ctx) : '';
              })
              .filter(Boolean);
            if (lines.length > 0) {
              titleInput.value = chosen.title || 'Bài nghe chép từ Video đã lưu';
              textArea.value = Array.from(new Set(lines)).join('\n');
              statusNote.textContent = `✓ Đã trích xuất ${lines.length} câu ngữ cảnh từ video «${chosen.title}»!`;
            }
          });
          videoSelectRow = el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [vidSelect]);
        }

        const createAndLaunch = async (targetPracticeMode) => {
          const raw = textArea.value.trim();
          const parsedSentences = parseSubtitleTextToSentences(raw, lang);
          if (parsedSentences.length === 0) {
            statusNote.style.color = '#EF4444';
            statusNote.textContent = '⚠️ Vui lòng dán ít nhất 1 câu hội thoại hoặc chọn tệp .SRT / .VTT trước khi tách bài.';
            return;
          }

          // Translate missing Vietnamese lines via background batch if available
          const needViIndices = parsedSentences
            .map((s, idx) => (!s.vi ? idx : -1))
            .filter((idx) => idx >= 0);

          if (needViIndices.length > 0 && typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
            statusNote.textContent = `⏳ Đang tách ${parsedSentences.length} câu và đồng bộ bản dịch tiếng Việt...`;
            try {
              const texts = needViIndices.map((i) => parsedSentences[i].target);
              const batchResp = await new Promise((resolve) => {
                let settled = false;
                const timer = setTimeout(() => { if (!settled) { settled = true; resolve(null); } }, 2200);
                chrome.runtime.sendMessage(
                  { type: 'TRANSLATE_BATCH', texts, sourceLang: lang, targetLang: 'vi' },
                  (r) => {
                    if (!settled) {
                      settled = true;
                      clearTimeout(timer);
                      resolve(r);
                    }
                  }
                );
              });
              if (Array.isArray(batchResp?.translations)) {
                needViIndices.forEach((sIdx, k) => {
                  if (batchResp.translations[k]) parsedSentences[sIdx].vi = batchResp.translations[k];
                });
              }
            } catch {}
          }

          const newDeck = {
            id: `custom_dict_${Date.now()}`,
            lang,
            level: 'B1',
            sourceType: 'custom',
            title: titleInput.value.trim() || `Bài cắt tự chọn (${parsedSentences.length} câu)`,
            titleVi: 'Tách từ Video / Phụ đề cá nhân',
            tag: 'Video · Tự tạo',
            vocabNotes: [],
            sentences: parsedSentences
          };

          customDecks.unshift(newDeck);
          if (customDecks.length > 40) customDecks = customDecks.slice(0, 40);
          if (safeStorageSet) {
            await safeStorageSet({ [STORAGE_KEYS.CUSTOM_DECKS]: customDecks });
          }

          practiceMode = targetPracticeMode;
          closeFn();
          openLesson(newDeck, true);
        };

        container.replaceChildren(
          el('div', { style: 'display:flex;flex-direction:column;gap:12px;' }, [
            videoSelectRow,
            el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
              el('div', { style: 'flex:1;min-width:200px;' }, [titleInput]),
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                text: '📂 Nạp file .SRT / .VTT',
                onClick: () => srtInput.click()
              }),
              srtInput
            ]),
            textArea,
            statusNote,
            el('div', { style: 'display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:4px;' }, [
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                text: '🎙️ Tách câu & Vào Shadowing',
                onClick: () => createAndLaunch('shadowing')
              }),
              el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                text: '✍️ Import & Bắt đầu Nghe chép →',
                onClick: () => createAndLaunch('dictation')
              })
            ])
          ])
        );
      };

      if (typeof onOpenModal === 'function') {
        onOpenModal('🎬 Tách Câu Từ Video YouTube, Phụ Đề .SRT/.VTT & Văn Bản', renderSlicer);
      }
    }

    // =========================================================================
    // VIEW 1: BROWSE 5-TONE PASTEL BENTO GRID
    // =========================================================================
    function renderBrowseView() {
      const lang = getActiveLang();
      const langMeta = getActiveLangMeta();
      const allLessons = getAllLessonsForActiveLang();

      const levelPillsSpec = [
        { key: 'ALL', label: 'Tất cả' },
        { key: 'A1', label: lang === 'zh' ? 'HSK 1' : lang === 'ko' ? 'TOPIK 1' : lang === 'ja' ? 'JLPT N5' : 'A1' },
        { key: 'A2', label: lang === 'zh' ? 'HSK 2' : lang === 'ko' ? 'TOPIK 2' : lang === 'ja' ? 'JLPT N4' : 'A2' },
        { key: 'B1', label: lang === 'zh' ? 'HSK 3' : lang === 'ko' ? 'TOPIK 3' : lang === 'ja' ? 'JLPT N3' : 'B1' },
        { key: 'B2', label: lang === 'zh' ? 'HSK 4' : lang === 'ko' ? 'TOPIK 4' : lang === 'ja' ? 'JLPT N2' : 'B2' },
        { key: 'C1', label: lang === 'zh' ? 'HSK 5–6' : lang === 'ko' ? 'TOPIK 5–6' : lang === 'ja' ? 'JLPT N1' : 'C1' }
      ];

      const filtered = allLessons.filter((ls) => {
        if (sourceFilter !== 'all' && ls.sourceType !== sourceFilter) return false;
        if (levelFilter !== 'ALL' && !String(ls.level || '').toUpperCase().includes(levelFilter)) return false;
        if (queryFilter.trim()) {
          const q = queryFilter.trim().toLowerCase();
          const hay = `${ls.title} ${ls.titleVi} ${ls.tag} ${ls.level}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const totalCompletedSentences = allLessons.reduce((acc, ls) => acc + getLessonProgress(ls.id, ls.sentences.length).doneCount, 0);

      // 1. Slicer Banner (EngDailyStreak YouTube Banner inspired + Tele Video Power)
      const slicerBanner = el('div', { className: 'tele-dict-youtube-banner' }, [
        el('div', { className: 'tele-dict-yt-left' }, [
          el('span', { className: 'tele-dict-yt-badge', text: '🎬 VIDEO & PHỤ ĐỀ TỰ CHỌN' }),
          el('div', { className: 'tele-dict-yt-copy' }, [
            el('strong', { text: `Luyện với Video YouTube, tệp .SRT/.VTT hoặc truyện ${langMeta.nameVi} bạn thích` }),
            el('span', { text: 'Tự động cắt thành từng câu ngắn → Luyện nghe chép chấm từng từ hoặc thu âm Shadowing nói đuổi.' })
          ])
        ]),
        el('div', { className: 'tele-dict-yt-actions' }, [
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            text: '⌨️ Phím tắt',
            onClick: () => openShortcutRemapperModal()
          }),
          el('button', {
            type: 'button',
            className: 'tele-dict-yt-cta',
            text: '✂️ Import & Tách câu ngay →',
            onClick: () => openMediaSlicerModal()
          })
        ])
      ]);

      // 2. Filter Toolbar (Source Tabs + Level Pills + Search)
      const sourceTabs = [
        { id: 'all', label: `Tất cả (${allLessons.length})` },
        { id: 'dialogue', label: '💬 Hội thoại thực tế' },
        { id: 'story', label: '📖 Truyện song ngữ' },
        { id: 'custom', label: `🎬 Bài tự cắt (${customDecks.filter((c) => (c.lang || 'en') === lang).length})` }
      ];

      const filterBar = el('div', { className: 'tele-dict-filter-bar' }, [
        el('div', { className: 'tele-dict-level-pills' },
          levelPillsSpec.map((lv) =>
            el('button', {
              type: 'button',
              className: `tele-dict-lv-pill lv-${lv.key.toLowerCase()} ${levelFilter === lv.key ? 'active' : ''}`,
              text: lv.label,
              onClick: () => {
                levelFilter = lv.key;
                render();
              }
            })
          )
        ),
        el('div', { className: 'tele-dict-source-pills' },
          sourceTabs.map((st) =>
            el('button', {
              type: 'button',
              className: `tele-dict-src-chip ${sourceFilter === st.id ? 'active' : ''}`,
              text: st.label,
              onClick: () => {
                sourceFilter = st.id;
                render();
              }
            })
          )
        ),
        el('div', { className: 'tele-dict-mini-search-wrap' }, [
          el('input', {
            type: 'text',
            className: 'tele-dict-mini-search',
            placeholder: 'Lọc nhanh tên bài học...',
            value: queryFilter,
            onInput: (e) => {
              queryFilter = e.target.value;
              render();
            }
          }),
          el('span', { className: 'tele-dict-kpi-chip', text: `✓ Đã chép ${totalCompletedSentences} câu` })
        ])
      ]);

      // 3. 5-Column Alternating Pastel Bento Lesson Grid
      const cardsGrid = el('div', { className: 'tele-dict-bento-grid' },
        filtered.length === 0
          ? [el('div', { className: 'empty-state-box', style: 'grid-column: 1 / -1;', text: 'Không tìm thấy bài nghe chép phù hợp bộ lọc hiện tại. Hãy chọn "Tất cả" hoặc bấm "Import & Tách câu ngay" để tạo bài mới!' })]
          : filtered.map((lesson, idx) => {
              const tone = PASTEL_THEMES[idx % PASTEL_THEMES.length];
              const total = lesson.sentences.length;
              const prog = getLessonProgress(lesson.id, total);
              const pct = total > 0 ? Math.round((prog.doneCount / total) * 100) : 0;
              const orderStr = String(idx + 1).padStart(2, '0');

              return el('article', {
                className: `tele-dict-lesson-card pastel-${tone} ${prog.doneCount >= total && total > 0 ? 'is-completed' : ''}`,
                onClick: () => openLesson(lesson, false)
              }, [
                el('div', { className: 'tele-dict-card-top' }, [
                  el('span', { className: 'tele-dict-cefr-tag', text: lesson.level || 'A2' }),
                  el('button', {
                    type: 'button',
                    className: 'tele-dict-play-orb',
                    title: 'Bắt đầu nghe chép bài này',
                    'aria-label': `Mở bài ${lesson.title}`,
                    text: prog.doneCount >= total && total > 0 ? '✓' : '▶',
                    onClick: (ev) => {
                      ev.stopPropagation();
                      openLesson(lesson, false);
                    }
                  })
                ]),
                el('div', { className: 'tele-dict-card-mid' }, [
                  el('h4', { className: 'tele-dict-card-title', text: lesson.title }),
                  el('p', { className: 'tele-dict-card-sub', text: lesson.titleVi }),
                  el('div', { className: 'tele-dict-card-badges' }, [
                    el('span', { className: 'tele-dict-count-chip', text: `${total} câu` }),
                    el('span', { className: 'tele-dict-type-chip', text: lesson.tag || 'Hội thoại' })
                  ])
                ]),
                el('div', { className: 'tele-dict-card-foot' }, [
                  el('div', { className: 'tele-dict-foot-meta' }, [
                    el('span', { className: 'tele-dict-order-num', text: orderStr }),
                    el('strong', { className: 'tele-dict-ratio-txt', text: `${prog.doneCount}/${total}` })
                  ]),
                  el('div', { className: 'tele-dict-prog-track' }, [
                    el('div', { className: 'tele-dict-prog-fill', style: `width:${pct}%;` })
                  ])
                ])
              ]);
            })
      );

      // 4. Quick 3-Step Pedagogical Guide Strip at bottom
      const guideStrip = el('div', { className: 'tele-dict-guide-strip' }, [
        el('div', { className: 'tele-dict-guide-item' }, [
          el('strong', { text: '1. Nghe nắm nhịp câu' }),
          el('span', { text: 'Nghe 1–2 lượt ở tốc độ 1x hoặc F2 (0.5x) để bắt từ khóa chính.' })
        ]),
        el('div', { className: 'tele-dict-guide-item' }, [
          el('strong', { text: '2. Gõ & sửa trực tiếp chỗ lệch' }),
          el('span', { text: 'Từ gõ đúng được giữ nguyên màu xanh; chỉ sửa từ gạch đỏ mà không phải gõ lại cả câu.' })
        ]),
        el('div', { className: 'tele-dict-guide-item' }, [
          el('strong', { text: '3. Bấm chip IPA & lưu SM-2' }),
          el('span', { text: 'Đối chiếu âm đuôi -s/-ed, bấm vào bất kỳ từ nào để mở từ điển và lưu vào kho thẻ.' })
        ])
      ]);

      mountEl.replaceChildren(
        el('div', { className: 'tele-dict-studio-shell' }, [
          slicerBanner,
          filterBar,
          cardsGrid,
          guideStrip
        ])
      );
    }

    // =========================================================================
    // VIEW 2: STEP 1 · PRE-TEACHING VOCABULARY WARM-UP
    // =========================================================================
    function renderPreteachView() {
      if (!activeLesson) {
        viewState = 'browse';
        renderBrowseView();
        return;
      }
      const lang = activeLesson.lang || getActiveLang();
      const notes = activeLesson.vocabNotes || [];
      const prog = getLessonProgress(activeLesson.id, activeLesson.sentences.length);

      const headerBar = el('div', { className: 'tele-dict-room-topbar' }, [
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          text: '← Danh sách Nghe chép',
          onClick: () => {
            stopAllAudioAndMic();
            viewState = 'browse';
            render();
          }
        }),
        el('div', { className: 'tele-dict-room-titlebox' }, [
          el('span', { className: 'pill-badge emerald', text: `${activeLesson.level} · ${activeLesson.tag || 'Nghe chép'}` }),
          el('strong', { text: `${activeLesson.title} — ${activeLesson.titleVi}` })
        ]),
        el('div', { style: 'display:flex;gap:8px;align-items:center;' }, [
          el('span', { className: 'fc-progress-pill', text: `${prog.doneCount}/${activeLesson.sentences.length} câu` }),
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            text: '⌨️ Phím tắt',
            onClick: () => openShortcutRemapperModal()
          })
        ])
      ]);

      const preteachCard = el('div', { className: 'tele-dict-preteach-card' }, [
        el('div', { className: 'tele-dict-preteach-head' }, [
          el('div', {}, [
            el('span', { className: 'tele-card-kicker', text: 'BƯỚC 1 · HỌC TỪ MỒI TRƯỚC KHI NGHE' }),
            el('h3', { text: `Làm quen ${notes.length} từ vựng trọng tâm trong bài` }),
            el('p', { className: 'section-sub', text: 'Nghe phát âm và nhớ mặt chữ trước sẽ giúp tai bạn bắt âm nối và đuôi từ nhạy hơn rất nhiều khi chép chính tả.' })
          ]),
          el('div', { className: 'tele-dict-preteach-ctas' }, [
            el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              text: 'Đã học · Bắt đầu nghe chép →',
              onClick: () => {
                viewState = 'practice';
                render();
                setTimeout(() => {
                  speakCurrentSentence();
                  focusDictationInput();
                }, 70);
              }
            }),
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: 'Bỏ qua, vào luyện luôn',
              onClick: () => {
                viewState = 'practice';
                render();
                setTimeout(() => {
                  speakCurrentSentence();
                  focusDictationInput();
                }, 70);
              }
            })
          ])
        ]),
        el('div', { className: 'tele-dict-preteach-grid' },
          notes.map((item, idx) => {
            const saved = isWordSavedInSm2(item.word, lang);
            return el('div', { className: 'tele-dict-preword-item' }, [
              el('div', { className: 'tele-dict-preword-top' }, [
                el('span', { className: 'tele-dict-preword-idx', text: String(idx + 1) }),
                el('div', { className: 'tele-dict-preword-main' }, [
                  el('strong', { className: 'tele-dict-preword-term', text: item.word }),
                  item.reading ? el('span', { className: 'tele-dict-preword-ipa', text: item.reading }) : null
                ]),
                el('div', { style: 'margin-left:auto;display:flex;gap:6px;' }, [
                  el('button', {
                    type: 'button',
                    className: 'tele-dict-mini-iconbtn',
                    title: 'Nghe phát âm 24kHz',
                    text: '🔊',
                    onClick: () => speakLine(item.word, 0.95, 'female')
                  }),
                  el('button', {
                    type: 'button',
                    className: `tele-dict-mini-savebtn ${saved ? 'saved' : ''}`,
                    text: saved ? '★ Đã lưu' : '☆ Lưu',
                    onClick: async () => {
                      if (!saved && typeof onSaveWordToSm2 === 'function') {
                        await onSaveWordToSm2({
                          word: item.word,
                          phonetic: item.reading || '',
                          meaning: item.vi || '',
                          context: item.example || '',
                          cefrLevel: activeLesson.level || 'B1',
                          lang
                        });
                        render();
                      }
                    }
                  })
                ])
              ]),
              el('div', { className: 'tele-dict-preword-vi', text: item.vi }),
              item.example ? el('div', { className: 'tele-dict-preword-ex', text: `VD: "${item.example}"` }) : null
            ]);
          })
        ),
        el('div', { className: 'tele-dict-preteach-foot' }, [
          el('label', { style: 'display:inline-flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted);cursor:pointer;' }, [
            el('input', {
              type: 'checkbox',
              ...(skipPreteachPref ? { checked: 'checked' } : {}),
              onChange: async (e) => {
                skipPreteachPref = Boolean(e.target.checked);
                if (safeStorageSet) await safeStorageSet({ [STORAGE_KEYS.SKIP_PRETEACH]: skipPreteachPref });
              }
            }),
            el('span', { text: 'Tự động bỏ qua màn hình Học từ mồi ở các bài tiếp theo' })
          ]),
          el('button', {
            type: 'button',
            className: 'emerald-action-btn',
            text: '▶ Vào phòng Nghe chép ngay',
            onClick: () => {
              viewState = 'practice';
              render();
              setTimeout(() => {
                speakCurrentSentence();
                focusDictationInput();
              }, 70);
            }
          })
        ])
      ]);

      mountEl.replaceChildren(
        el('div', { className: 'tele-dict-studio-shell' }, [
          headerBar,
          preteachCard
        ])
      );
    }

    // =========================================================================
    // VIEW 3: FOCUSED 2-COLUMN PRACTICE WORKSPACE + STICKY KEYBOARD BAR
    // =========================================================================
    function renderWordChipsBlock(sent) {
      const lang = activeLesson.lang || getActiveLang();
      const vMap = buildLessonVocabMap(activeLesson);
      const tokens = tokenizeSentence(sent.target, lang);

      const chipsRow = el('div', { className: 'tele-dict-ipa-chips-wrap' },
        tokens.map((tok) => {
          const ipa = resolveWordPhoneticSync(tok.raw, lang, vMap);
          const isSelected = activeChipWordObj && activeChipWordObj.word.toLowerCase() === tok.clean.toLowerCase();
          return el('button', {
            type: 'button',
            className: `tele-dict-word-chip ${isSelected ? 'active' : ''}`,
            title: 'Bấm để mở từ điển chi tiết & lưu thẻ SM-2',
            onClick: () => openInlineWordChipCard(tok.raw, sent)
          }, [
            el('span', { className: 'tele-dict-chip-word', text: tok.raw }),
            ipa ? el('span', { className: 'tele-dict-chip-ipa', text: ipa }) : null
          ]);
        })
      );

      let inlineDictCard = null;
      if (activeChipWordObj) {
        const saved = isWordSavedInSm2(activeChipWordObj.word, lang);
        inlineDictCard = el('div', { className: 'tele-dict-inline-dict-card' }, [
          el('div', { className: 'tele-dict-idict-head' }, [
            el('div', { style: 'display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;' }, [
              el('strong', { className: 'tele-dict-idict-word', text: activeChipWordObj.word }),
              activeChipWordObj.phonetic ? el('span', { className: 'tele-dict-idict-ipa', text: activeChipWordObj.phonetic }) : null,
              el('span', { className: 'pill-badge', text: activeChipWordObj.pos })
            ]),
            el('div', { style: 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;' }, [
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                style: 'height:30px;padding:0 10px;font-size:12px;',
                text: '🔊 Nghe phát âm',
                onClick: () => speakLine(activeChipWordObj.word, 0.92, 'female')
              }),
              el('button', {
                type: 'button',
                className: saved ? 'outline-action-btn' : 'emerald-action-btn',
                style: 'height:30px;padding:0 11px;font-size:12px;',
                text: saved ? '★ Đã lưu SM-2' : '☆ Lưu từ SM-2',
                onClick: async () => {
                  if (!saved && typeof onSaveWordToSm2 === 'function') {
                    await onSaveWordToSm2({
                      word: activeChipWordObj.word,
                      phonetic: activeChipWordObj.phonetic || '',
                      meaning: activeChipWordObj.meaningVi || '',
                      context: activeChipWordObj.exampleEn || sent.target,
                      contextVi: activeChipWordObj.exampleVi || sent.vi || '',
                      cefrLevel: activeLesson.level || 'B1',
                      lang
                    });
                    render();
                  }
                }
              }),
              typeof onOpenDeepLookup === 'function'
                ? el('button', {
                    type: 'button',
                    className: 'outline-action-btn',
                    style: 'height:30px;padding:0 10px;font-size:12px;',
                    text: 'Tra chuyên sâu ↗',
                    onClick: () => onOpenDeepLookup(activeChipWordObj.word, sent.target)
                  })
                : null,
              el('button', {
                type: 'button',
                className: 'tele-dict-mini-iconbtn',
                title: 'Đóng hộp từ điển',
                text: '✕',
                onClick: () => {
                  activeChipWordObj = null;
                  render();
                }
              })
            ])
          ]),
          el('div', { className: 'tele-dict-idict-meaning', text: `Nghĩa: ${activeChipWordObj.meaningVi}` }),
          activeChipWordObj.exampleEn
            ? el('div', { className: 'tele-dict-idict-ex', text: `Ngữ cảnh: "${activeChipWordObj.exampleEn}"` })
            : null,
          activeChipWordObj.synonyms?.length
            ? el('div', { className: 'tele-dict-idict-syn', text: `Từ đồng nghĩa: ${activeChipWordObj.synonyms.join(', ')}` })
            : null
        ]);
      }

      return el('div', { className: 'tele-dict-answer-showcase' }, [
        el('div', { className: 'tele-dict-ans-header' }, [
          el('span', {
            className: `tele-dict-ans-badge ${isCurrentSolved ? 'solved' : 'revealed'}`,
            text: isCurrentSolved ? '✓ Chính xác! Bấm vào từng thẻ từ để nghe & lưu SM-2' : 'Đáp án & Phiên âm từng từ (Bấm vào từ để tra nghĩa)'
          }),
          el('button', {
            type: 'button',
            className: 'tele-dict-mini-speakbtn',
            text: `🔊 Nghe đáp án (${formatKeyBadge(shortcuts.speakAnswer)})`,
            onClick: () => speakCurrentSentence()
          })
        ]),
        chipsRow,
        sent.phoneticLine
          ? el('div', { className: 'tele-dict-cjk-phonetic', text: `Phiên âm câu: ${sent.phoneticLine}` })
          : null,
        sent.vi
          ? el('div', { className: 'tele-dict-vi-translation', text: `🇻🇳 ${sent.vi}` })
          : null,
        inlineDictCard
      ]);
    }

    function renderPracticeView() {
      if (!activeLesson || !activeLesson.sentences?.length) {
        viewState = 'browse';
        renderBrowseView();
        return;
      }

      const total = activeLesson.sentences.length;
      const sent = activeLesson.sentences[currentIdx] || activeLesson.sentences[0];
      const prog = getLessonProgress(activeLesson.id, total);
      const pct = Math.round((prog.doneCount / total) * 100);
      const hasPreteach = Array.isArray(activeLesson.vocabNotes) && activeLesson.vocabNotes.length > 0;

      // Top Room Bar
      const roomTopBar = el('div', { className: 'tele-dict-room-topbar' }, [
        el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;' }, [
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            text: '← Nghe chép',
            onClick: () => {
              stopAllAudioAndMic();
              viewState = 'browse';
              render();
            }
          }),
          el('span', { className: 'pill-badge emerald', text: activeLesson.level || 'A2' }),
          el('strong', { className: 'tele-dict-room-heading', text: activeLesson.title })
        ]),
        el('div', { className: 'tele-dict-room-tools' }, [
          el('div', { className: 'tele-dict-mode-switch' }, [
            el('button', {
              type: 'button',
              className: `tele-dict-mode-btn ${practiceMode === 'dictation' ? 'active' : ''}`,
              text: '✍️ Nghe chép',
              onClick: () => {
                practiceMode = 'dictation';
                render();
                focusDictationInput();
              }
            }),
            el('button', {
              type: 'button',
              className: `tele-dict-mode-btn ${practiceMode === 'shadowing' ? 'active' : ''}`,
              text: '🎙️ Shadowing',
              onClick: () => {
                practiceMode = 'shadowing';
                render();
              }
            })
          ]),
          hasPreteach
            ? el('button', {
                type: 'button',
                className: 'outline-action-btn',
                text: `📖 Từ mồi (${activeLesson.vocabNotes.length})`,
                onClick: () => {
                  viewState = 'preteach';
                  render();
                }
              })
            : null,
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            text: '⌨️ Phím tắt',
            onClick: () => openShortcutRemapperModal()
          }),
          el('button', {
            type: 'button',
            className: 'outline-action-btn tele-dict-toggle-list-btn',
            title: 'Ẩn / Hiện danh sách câu bên phải',
            text: rightNavCollapsed ? '☰ Hiện DS câu' : '◫ DS câu',
            onClick: () => {
              rightNavCollapsed = !rightNavCollapsed;
              render();
            }
          })
        ])
      ]);

      // Top slim progress bar across the lesson
      const slimProgStrip = el('div', { className: 'tele-dict-slim-prog' }, [
        el('div', { className: 'tele-dict-slim-prog-fill', style: `width:${pct}%;` })
      ]);

      // Audio Waveform & Speed Pills Block
      const speeds = [0.5, 0.75, 1, 1.25, 1.5];
      const audioPlayerBox = el('div', { className: 'tele-dict-player-card' }, [
        el('div', { className: 'tele-dict-step-row' }, [
          el('span', { className: 'tele-dict-step-kicker', text: `CÂU ${currentIdx + 1} / ${total}` }),
          el('span', { className: 'tele-dict-speaker-pill', text: `🎙️ ${sent.speaker || 'VOICE'} · Giọng AI 24kHz` })
        ]),
        el('button', {
          type: 'button',
          className: `tele-dict-wave-orb ${isSpeakingNow ? 'is-playing' : ''}`,
          onClick: () => speakCurrentSentence()
        }, [
          el('span', { className: 'tele-dict-wave-icon', text: '🔊' }),
          el('div', { className: 'tele-dict-wave-bars', 'aria-hidden': 'true' }, [
            el('span'), el('span'), el('span'), el('span'), el('span')
          ]),
          el('span', {
            className: 'tele-dict-wave-status',
            text: isSpeakingNow ? `Đang phát (${playbackRate}x)...` : 'Bấm để nghe câu thoại'
          })
        ]),
        el('div', { className: 'tele-dict-speed-row' },
          speeds.map((spd) =>
            el('button', {
              type: 'button',
              className: `tele-dict-speed-pill ${playbackRate === spd ? 'active' : ''}`,
              text: `${spd}x`,
              onClick: () => {
                playbackRate = spd;
                render();
                speakCurrentSentence(spd);
                if (practiceMode === 'dictation') focusDictationInput();
              }
            })
          )
        )
      ]);

      // Progressive Hint Mask Box
      let hintBannerNode = null;
      if (hintRevealLevel > 0 && practiceMode === 'dictation') {
        const maskInfo = buildHintMask(sent.target, activeLesson.lang || getActiveLang(), Math.max(0, hintRevealLevel - 1));
        hintBannerNode = el('div', { className: 'tele-dict-hint-box' }, [
          el('div', { className: 'tele-dict-hint-lbl', text: `💡 GỢI Ý · ${maskInfo.wordCount} TỪ (Bấm ${formatKeyBadge(shortcuts.hint)} lần nữa để mở thêm từ)` }),
          el('div', { className: 'tele-dict-hint-mask', text: maskInfo.maskText })
        ]);
      }

      // Main Interactive Body: Dictation Mode vs Shadowing Mode
      let interactiveBodyNode = null;
      if (practiceMode === 'dictation') {
        const textarea = el('textarea', {
          id: 'teleDictMainInput',
          className: `tele-dict-input ${isCurrentSolved ? 'is-correct' : lastDiffResult && !lastDiffResult.isExact ? 'has-diff' : ''}`,
          rows: '2',
          placeholder: `Nghe và gõ lại câu bằng ${getActiveLangMeta().nameVi}... (Nhấn Enter để chấm từng từ)`,
          value: currentDraftText
        });
        textarea.value = currentDraftText;

        textarea.addEventListener('compositionstart', () => { imeComposing = true; });
        textarea.addEventListener('compositionend', () => {
          imeComposing = false;
          currentDraftText = textarea.value;
        });
        textarea.addEventListener('input', () => {
          currentDraftText = textarea.value;
        });
        textarea.addEventListener('keydown', (ev) => {
          if (ev.isComposing || imeComposing || ev.keyCode === 229) return;
          if (ev.key === 'Enter' && !ev.shiftKey) {
            ev.preventDefault();
            handleCheckOrNext();
          }
        });

        let diffPanelNode = null;
        if (lastDiffResult && !lastDiffResult.isExact && !isCurrentSolved) {
          diffPanelNode = el('div', { className: 'tele-dict-diff-card' }, [
            el('div', { className: 'tele-dict-diff-row' }, [
              el('span', { className: 'tele-dict-diff-tag user', text: 'BẠN VIẾT' }),
              el('div', { className: 'tele-dict-diff-tokens' },
                lastDiffResult.userDiff.map((tok) =>
                  el('span', {
                    className: `tele-diff-tok ${tok.status === 'ok' ? 'ok' : 'wrong'}`,
                    text: tok.text
                  })
                )
              )
            ]),
            el('div', { className: 'tele-dict-diff-row' }, [
              el('span', { className: 'tele-dict-diff-tag ans', text: `${sent.speaker || 'ĐÁP ÁN'} · ĐỐI CHIẾU` }),
              el('div', { className: 'tele-dict-diff-tokens' },
                lastDiffResult.targetDiff.map((tok) =>
                  el('span', {
                    className: `tele-diff-tok ${tok.status === 'ok' ? 'ok-muted' : 'target-fix'}`,
                    text: tok.text
                  })
                )
              )
            ]),
            el('div', { className: 'tele-dict-diff-tip', text: lastDiffResult.tipVi })
          ]);
        }

        const showChips = isCurrentSolved || isCurrentRevealed;
        interactiveBodyNode = el('div', { className: 'tele-dict-work-area' }, [
          textarea,
          diffPanelNode,
          showChips ? renderWordChipsBlock(sent) : null
        ]);
      } else {
        // SHADOWING MODE
        interactiveBodyNode = el('div', { className: 'tele-dict-shadow-area' }, [
          renderWordChipsBlock(sent),
          el('div', { className: 'tele-dict-shadow-controls' }, [
            el('button', {
              type: 'button',
              className: isRecordingMic ? 'outline-action-btn tele-mic-rec-active' : 'emerald-action-btn',
              text: isRecordingMic ? '⏹ Dừng thu âm' : '🎙️ Thu âm nói đuổi theo câu này',
              onClick: () => toggleShadowingMic()
            }),
            recordedAudioUrl
              ? el('button', {
                  type: 'button',
                  className: 'outline-action-btn',
                  text: '▶ Nghe giọng bạn',
                  onClick: () => {
                    const a = new Audio(recordedAudioUrl);
                    a.play().catch(() => {});
                  }
                })
              : null,
            recordedAudioUrl
              ? el('button', {
                  type: 'button',
                  className: 'outline-action-btn',
                  text: '🔀 Đối chiếu Mẫu → Bạn',
                  onClick: () => {
                    speakCurrentSentence(1.0);
                    setTimeout(() => {
                      if (recordedAudioUrl) new Audio(recordedAudioUrl).play().catch(() => {});
                    }, Math.max(1800, sent.target.length * 65));
                  }
                })
              : null,
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: isCurrentSolved ? '✓ Đã hoàn thành câu → Câu tiếp' : '✓ Đánh dấu đã luyện nói xong',
              onClick: async () => {
                if (!isCurrentSolved) {
                  await markCurrentSentenceCompleted(true);
                  render();
                } else {
                  goToSentenceIndex(currentIdx + 1);
                }
              }
            })
          ]),
          recordingStatusMsg
            ? el('div', { className: 'tele-dict-shadow-msg', text: recordingStatusMsg })
            : null
        ]);
      }

      // Sticky Bottom Keyboard Action Bar
      const readyNext = isCurrentSolved || isCurrentRevealed;
      const stickyBar = el('div', { className: 'tele-dict-sticky-bar' }, [
        el('div', { className: 'tele-dict-sticky-left' }, [
          el('button', {
            type: 'button',
            className: 'tele-kbd-action-btn',
            onClick: () => speakCurrentSentence()
          }, [
            el('kbd', { text: formatKeyBadge(shortcuts.replay) }),
            el('span', { text: 'Nghe lại' })
          ]),
          el('button', {
            type: 'button',
            className: 'tele-kbd-action-btn',
            onClick: () => {
              playbackRate = 0.5;
              render();
              speakCurrentSentence(0.5);
            }
          }, [
            el('kbd', { text: formatKeyBadge(shortcuts.slow) }),
            el('span', { text: 'Nghe chậm' })
          ]),
          practiceMode === 'dictation'
            ? el('button', {
                type: 'button',
                className: 'tele-kbd-action-btn',
                onClick: () => triggerHintStep()
              }, [
                el('kbd', { text: formatKeyBadge(shortcuts.hint) }),
                el('span', { text: 'Gợi ý' })
              ])
            : null,
          practiceMode === 'dictation'
            ? el('button', {
                type: 'button',
                className: 'tele-kbd-action-btn',
                onClick: () => triggerRevealAnswer()
              }, [
                el('kbd', { text: formatKeyBadge(shortcuts.reveal) }),
                el('span', { text: 'Hiện đáp án' })
              ])
            : null,
          practiceMode === 'dictation'
            ? el('button', {
                type: 'button',
                className: 'tele-kbd-action-btn',
                onClick: () => triggerResetCurrent()
              }, [
                el('kbd', { text: formatKeyBadge(shortcuts.reset) }),
                el('span', { text: 'Làm lại' })
              ])
            : null
        ]),
        el('div', { className: 'tele-dict-sticky-right' }, [
          el('button', {
            type: 'button',
            className: 'tele-kbd-nav-arrow',
            title: 'Câu trước',
            disabled: currentIdx === 0 ? 'disabled' : null,
            text: '‹',
            onClick: () => goToSentenceIndex(currentIdx - 1)
          }),
          el('button', {
            type: 'button',
            className: `tele-kbd-primary-btn ${readyNext ? 'next-ready' : ''}`,
            onClick: () => handleCheckOrNext()
          }, [
            el('kbd', { text: 'Enter' }),
            el('span', { text: readyNext ? (currentIdx + 1 >= total ? 'Hoàn thành bài ✓' : 'Câu tiếp →') : 'Kiểm tra' })
          ]),
          el('button', {
            type: 'button',
            className: 'tele-kbd-nav-arrow',
            title: 'Câu kế tiếp',
            text: '›',
            onClick: () => goToSentenceIndex(currentIdx + 1)
          })
        ])
      ]);

      // Right Column: Sentence Progress Navigator
      const rightSentencePanel = rightNavCollapsed
        ? null
        : el('aside', { className: 'tele-dict-sent-panel' }, [
            el('div', { className: 'tele-dict-sent-head' }, [
              el('strong', { text: 'Danh sách câu' }),
              el('span', { className: 'pill-badge emerald', text: `${prog.doneCount}/${total} hoàn thành` })
            ]),
            el('div', { className: 'tele-dict-sent-list' },
              activeLesson.sentences.map((sItem, sIdx) => {
                const isDone = prog.doneSet.has(sIdx) || (sIdx === currentIdx && isCurrentSolved);
                const isActive = sIdx === currentIdx;
                return el('button', {
                  type: 'button',
                  className: `tele-dict-sent-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`,
                  onClick: () => goToSentenceIndex(sIdx)
                }, [
                  el('div', { className: 'tele-dict-sent-rowtop' }, [
                    el('span', { className: 'tele-dict-sent-num', text: `#${String(sIdx + 1).padStart(2, '0')}` }),
                    el('span', {
                      className: `tele-dict-sent-state ${isDone ? 'done' : isActive ? 'doing' : 'pending'}`,
                      text: isDone ? '✓ Đã xong' : isActive ? 'ĐANG LÀM' : 'Chưa làm'
                    })
                  ]),
                  el('div', {
                    className: 'tele-dict-sent-preview',
                    text: isDone ? sItem.target : `${sItem.speaker || 'Câu thoại'} · •••• ••• •••••`
                  })
                ]);
              })
            )
          ]);

      const twoColWorkspace = el('div', {
        className: `tele-dict-2col-layout ${rightNavCollapsed ? 'single-col' : ''}`
      }, [
        el('div', { className: 'tele-dict-left-stage' }, [
          audioPlayerBox,
          hintBannerNode,
          interactiveBodyNode,
          stickyBar
        ]),
        rightSentencePanel
      ]);

      mountEl.replaceChildren(
        el('div', { className: 'tele-dict-studio-shell is-practice' }, [
          roomTopBar,
          slimProgStrip,
          twoColWorkspace
        ])
      );
    }

    function render() {
      if (!mountEl) return;
      if (viewState === 'preteach') renderPreteachView();
      else if (viewState === 'practice') renderPracticeView();
      else renderBrowseView();
    }

    function bindGlobalPracticeShortcuts() {
      if (keydownBound) return;
      keydownBound = true;
      window.addEventListener('keydown', (ev) => {
        if (!mountEl || mountEl.offsetParent === null || viewState !== 'practice') return;
        // Ignore if a modal is open on top
        const modalEl = document.getElementById('actionModal');
        if (modalEl && !modalEl.classList.contains('hidden')) return;
        if (ev.isComposing || imeComposing || ev.keyCode === 229) return;

        const pressed = ev.key.length === 1 ? ev.key.toUpperCase() : ev.key;
        const activeTag = document.activeElement?.tagName?.toLowerCase() || '';
        const inInput = activeTag === 'textarea' || activeTag === 'input';

        // Single-letter shortcuts (like 'S' or 'A' or 'R') should NOT fire while user is typing letters inside the dictation input unless answer is already solved/revealed
        const matchKey = (cfgKey) => {
          const target = String(cfgKey || '');
          if (!target) return false;
          if (target.length === 1 && inInput && !isCurrentSolved && !isCurrentRevealed) return false;
          return pressed.toLowerCase() === target.toLowerCase();
        };

        if (matchKey(shortcuts.replay)) {
          ev.preventDefault();
          speakCurrentSentence();
        } else if (matchKey(shortcuts.slow)) {
          ev.preventDefault();
          playbackRate = 0.5;
          render();
          speakCurrentSentence(0.5);
        } else if (matchKey(shortcuts.hint) && practiceMode === 'dictation') {
          ev.preventDefault();
          triggerHintStep();
        } else if (matchKey(shortcuts.reveal) && practiceMode === 'dictation') {
          ev.preventDefault();
          triggerRevealAnswer();
        } else if (matchKey(shortcuts.speakAnswer)) {
          ev.preventDefault();
          speakCurrentSentence();
        } else if (matchKey(shortcuts.reset) && practiceMode === 'dictation') {
          ev.preventDefault();
          triggerResetCurrent();
        }
      });
    }

    return {
      async mount(container) {
        mountEl = container;
        bindGlobalPracticeShortcuts();
        await hydrateState();
        render();
      },
      render,
      stop() {
        stopAllAudioAndMic();
      },
      openShortcutRemapperModal,
      openMediaSlicerModal,
      openBookAsDictation(bookObj) {
        if (!bookObj) return;
        const stories = buildStoryLessonsFromBooks(bookObj.lang || getActiveLang());
        const found = stories.find((s) => s.id === `book_dict_${bookObj.id}`) || stories[0];
        if (found) openLesson(found, false);
      },
      getMistakeLog() {
        return mistakeLog.slice();
      },
      getUnresolvedMistakesCount(langFilter = '') {
        return mistakeLog.filter((m) => !m.resolved && (!langFilter || m.lang === langFilter)).length;
      },
      async startMistakeClinicDrill(langFilter = '') {
        await hydrateState();
        const lang = langFilter || getActiveLang();
        const unresolved = mistakeLog.filter((m) => !m.resolved && (m.lang || 'en') === lang).slice(0, 10);
        if (unresolved.length === 0) {
          // Fallback to first dialogue lesson if 0 mistakes yet
          const fallback = getAllLessonsForActiveLang()[0];
          if (fallback) openLesson(fallback, true);
          return false;
        }
        const drillDeck = {
          id: `mistake_clinic_${lang}`,
          lang,
          level: 'ÔN LỖI',
          sourceType: 'custom',
          isMistakeDrill: true,
          title: `Sổ lỗi thông minh · Khắc phục ${unresolved.length} câu hay nhầm`,
          titleVi: 'Làm đúng 2 lần liên tiếp để xóa dứt điểm lỗi sai',
          tag: 'Phòng Khám Lỗi 3 Phút',
          vocabNotes: [],
          sentences: unresolved.map((m, i) => ({
            speaker: `LỖI #${i + 1}`,
            gender: i % 2 === 0 ? 'female' : 'male',
            target: m.sentence,
            vi: m.vi || `Từ trọng tâm cần sửa: ${m.word}`,
            mistakeId: m.id
          }))
        };
        practiceMode = 'dictation';
        openLesson(drillDeck, true);
        return true;
      }
    };
  }

  root.TeleCore.DictationStudio = {
    STORAGE_KEYS,
    DEFAULT_DICT_SHORTCUTS,
    CURATED_DIALOGUE_LESSONS,
    computeWordLevelDiff,
    buildHintMask,
    parseSubtitleTextToSentences,
    resolveWordPhoneticSync,
    createDictationStudioController
  };
})();
