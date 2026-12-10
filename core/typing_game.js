/*! Tele Language v5.7.1 Flagship Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__TYPING_GAME_LOADED__) return;
  root.TeleCore.__TYPING_GAME_LOADED__ = true;

  /* ============================================================================
   * 1. CURATED MULTILINGUAL QUOTES & LONG ZEN MEDITATION PASSAGES (5 LANGUAGES)
   * ============================================================================ */
  const CURATED_LITERATURE_QUOTES_BY_LANG = {
    en: [
      { word: 'discover', phrase: 'discover new perspectives', text: 'To travel is to discover that everyone is wrong about other countries.', vi: 'Đi du lịch là để nhận ra định kiến của ta về những vùng đất khác đều chưa đúng.' },
      { word: 'imagination', phrase: 'inspire the imagination', text: 'The ocean stirs the heart, inspires the imagination and brings eternal joy to the soul.', vi: 'Đại dương lay động trái tim, khơi nguồn trí tưởng tượng và mang niềm vui bất tận cho tâm hồn.' },
      { word: 'corridor', phrase: 'open every door', text: 'One language sets you in a corridor for life. Two languages open every door along the way.', vi: 'Một ngôn ngữ đặt bạn vào hành lang cuộc đời. Hai ngôn ngữ mở toang mọi cánh cửa trên đường đi.' },
      { word: 'figure out', phrase: 'figure out what works best', text: 'We can figure out what works best in the long run when we take small steps daily.', vi: 'Chúng ta có thể tìm ra cách hiệu quả nhất về lâu dài khi bước từng bước nhỏ mỗi ngày.' },
      { word: 'second nature', phrase: 'become second nature', text: 'Once you get the hang of listening to natural rhythm, speaking becomes second nature.', vi: 'Một khi bạn quen nhịp điệu nghe tự nhiên, việc cất lời sẽ trở thành phản xạ bản năng.' },
      { word: 'consistency', phrase: 'building lasting fluency', text: 'Consistency beats intensity when it comes to building lasting fluency from scratch.', vi: 'Sự đều đặn luôn thắng sự bốc đồng nhất thời khi xây dựng độ trôi chảy bền vững từ đầu.' },
      { word: 'curiosity', phrase: 'follow genuine curiosity', text: 'Genuine curiosity turns ordinary practice into an effortless daily sanctuary.', vi: 'Sự tò mò chân thật biến việc luyện tập bình thường thành khoảng lặng thư thái mỗi ngày.' },
      { word: 'resilience', phrase: 'quiet daily resilience', text: 'Quiet resilience is built in the moments when nobody is watching yet you keep going.', vi: 'Bản lĩnh bền bỉ được hun đúc trong những khoảnh khắc không ai dõi theo nhưng bạn vẫn bước tiếp.' }
    ],
    zh: [
      { word: '千里之行', phrase: '始于足下', text: '千里之行，始于足下。', pinyin: 'qiān lǐ zhī xíng, shǐ yú zú xià.', vi: 'Hành trình vạn dặm bắt đầu từ một bước chân.' },
      { word: '温故知新', phrase: '温故而知新', text: '温故而知新，可以为师矣。', pinyin: 'wēn gù ér zhī xīn, kě yǐ wéi shī yǐ.', vi: 'Ôn lại điều cũ mà hiểu thêm điều mới thì có thể làm thầy.' },
      { word: '坚持', phrase: '每天坚持积累', text: '每天坚持积累一点点，流利的中文自然水到渠成。', pinyin: 'měi tiān jiān chí jī lěi yī diǎn diǎn, liú lì de zhōng wén zì rán shuǐ dào qú chéng.', vi: 'Mỗi ngày kiên trì tích lũy một chút, tiếng Trung trôi chảy ắt tự nhiên thành.' },
      { word: '阅读', phrase: '养成阅读习惯', text: '读书破万卷，下笔如有神。', pinyin: 'dú shū pò wàn juàn, xià bǐ rú yǒu shén.', vi: 'Đọc sách thông vạn quyển, đặt bút viết như có thần.' },
      { word: '勇气', phrase: '开口表达的勇气', text: '学习语言最重要的不是完美，而是敢于开口表达的勇气。', pinyin: 'xué xí yǔ yán zuì zhòng yào de bú shì wán měi, ér shì gǎn yú kāi kǒu biǎo dá de yǒng qì.', vi: 'Điều quan trọng nhất khi học ngôn ngữ không phải sự hoàn hảo mà là dũng khí mở lời.' },
      { word: '习惯', phrase: '良好的学习习惯', text: '良好的学习习惯比一时的热情更能决定长远的进步。', pinyin: 'liáng hǎo de xué xí xí guàn bǐ yī shí de rè qíng gèng néng jué dìng cháng yuǎn de jìn bù.', vi: 'Thói quen học tốt quyết định sự tiến bộ lâu dài hơn nhiệt huyết nhất thời.' }
    ],
    ko: [
      { word: '시작', phrase: '시작이 반이다', text: '천 리 길도 한 걸음부터 시작된다.', vi: 'Đường xa ngàn dặm cũng bắt đầu từ một bước chân.' },
      { word: '꾸준함', phrase: '매일 꾸준한 연습', text: '매일 조금씩 꾸준히 연습하면 어느새 자연스럽게 말할 수 있어요.', vi: 'Mỗi ngày luyện tập đều đặn từng chút một, chẳng mấy chốc bạn sẽ nói thật tự nhiên.' },
      { word: '언어', phrase: '새로운 세상을 여는 열쇠', text: '새로운 언어를 배우는 것은 또 하나의 세상을 여는 열쇠입니다.', vi: 'Học một ngôn ngữ mới là chiếc chìa khóa mở ra thêm một thế giới mới.' },
      { word: '자신감', phrase: '자신감 있게 말하기', text: '실수를 두려워하지 말고 자신감 있게 한국어로 이야기해 보세요.', vi: 'Đừng sợ mắc lỗi, hãy tự tin trò chuyện bằng tiếng Hàn.' },
      { word: '습관', phrase: '작은 습관의 힘', text: '작은 습관이 모여서 흔들리지 않는 실력을 만듭니다.', vi: 'Những thói quen nhỏ góp lại tạo nên năng lực vững vàng.' },
      { word: '독서', phrase: '깊이 있는 독서', text: '좋은 글을 소리 내어 읽으면 어휘력과 발음이 함께 좋아집니다.', vi: 'Đọc to những câu văn hay giúp vốn từ và phát âm cùng tiến bộ.' }
    ],
    de: [
      { word: 'Übung', phrase: 'Übung macht den Meister', text: 'Übung macht den Meister, besonders beim täglichen Sprachenlernen.', vi: 'Có công mài sắt có ngày nên kim, nhất là khi học ngoại ngữ mỗi ngày.' },
      { word: 'Sprache', phrase: 'Grenzen meiner Sprache', text: 'Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.', vi: 'Giới hạn ngôn ngữ của tôi cũng là giới hạn thế giới của tôi.' },
      { word: 'Schritt', phrase: 'Schritt für Schritt', text: 'Wer jeden Tag einen kleinen Schritt macht, erreicht sicher sein Ziel.', vi: 'Người bước từng bước nhỏ mỗi ngày chắc chắn sẽ tới đích.' },
      { word: 'Gewohnheit', phrase: 'eine gute Gewohnheit', text: 'Beständigkeit schlägt kurzfristige Intensität beim Aufbau echter Sprachsicherheit.', vi: 'Sự bền bỉ luôn thắng cường độ bốc đồng ngắn hạn khi xây dựng năng lực ngôn ngữ.' },
      { word: 'Geduld', phrase: 'mit Geduld und Freude', text: 'Mit Geduld und täglicher Neugier wird jede neue Struktur vertraut.', vi: 'Với lòng kiên nhẫn và sự tò mò mỗi ngày, mọi cấu trúc mới đều trở nên quen thuộc.' },
      { word: 'Mut', phrase: 'Mut zum Sprechen', text: 'Hab keine Angst vor kleinen Fehlern, sondern sprich mutig drauflos.', vi: 'Đừng ngại những lỗi nhỏ, hãy mạnh dạn cất lời.' }
    ],
    ja: [
      { word: 'けいぞく', phrase: 'けいぞくはちからなり', text: 'けいぞくはちからなり。まいにちのちいさないっぽがおおきなじしんになる。', kanjiNote: '継続は力なり。毎日の小さな一歩が大きな自信になる。', vi: 'Kiên trì chính là sức mạnh. Bước nhỏ mỗi ngày tạo nên sự tự tin lớn.' },
      { word: 'せんりのみち', phrase: 'せんりのみちもいっぽから', text: 'せんりのみちもいっぽからはじまる。あせらずにすすもう。', kanjiNote: '千里の道も一歩から始まる。焦らずに進もう。', vi: 'Con đường ngàn dặm cũng bắt đầu từ một bước chân. Đừng vội vàng, hãy cứ tiến bước.' },
      { word: 'しゅうかん', phrase: 'まいにちのおんどく', text: 'まいにちじゅうごふんずつこえにだしてよむと、しぜんなにほんごがみににつく。', kanjiNote: '毎日十五分ずつ声に出して読むと、自然な日本語が身につく。', vi: 'Mỗi ngày đọc to 15 phút sẽ giúp bạn thấm tiếng Nhật tự nhiên.' },
      { word: 'ちょうせん', phrase: 'あたらしいことばへのちょうせん', text: 'まちがいをおそれずにはなすことが、じょうたつへのいちばんのちかみちです。', kanjiNote: '間違いを恐れずに話すことが、上達への一番の近道です。', vi: 'Không sợ sai và mạnh dạn nói chính là con đường ngắn nhất để tiến bộ.' },
      { word: 'どくしょ', phrase: 'こころをゆたかにする', text: 'よいぶんしょうにふれることで、ひょうげんのはばがすこしずつひろがっていく。', kanjiNote: '良い文章に触れることで、表現の幅が少しずつ広がっていく。', vi: 'Tiếp xúc với văn hay giúp biên độ diễn đạt mở rộng từng chút một.' },
      { word: 'くふう', phrase: 'ひびのちいさなくふう', text: 'ふくしゅうのじかんをくふうすれば、おぼえたことばがながくきおくにのこる。', kanjiNote: '復習の時間を工夫すれば、覚えた言葉が長く記憶に残る。', vi: 'Khéo léo sắp xếp thời gian ôn tập sẽ giúp từ vựng lưu lại thật lâu.' }
    ]
  };

  const ZEN_PASSAGES_BY_LANG = {
    en: [
      {
        text: 'Breathe in slowly and let the noise of the day settle like dust in morning sunlight. Learning a language is not a race against the clock; it is a quiet conversation with another way of seeing the world. Every sentence you type with calm attention strengthens the bridge between thought and expression.',
        vi: 'Hít vào thật chậm và để những ồn ào trong ngày lắng xuống như hạt bụi dưới nắng sớm. Học một ngôn ngữ không phải cuộc chạy đua với đồng hồ, mà là cuộc trò chuyện tĩnh tại với một góc nhìn mới về thế giới. Mỗi câu bạn gõ bằng sự chú tâm bình thản đều bồi đắp nhịp cầu nối giữa suy nghĩ và lời nói.'
      },
      {
        text: 'At the edge of an alpine lake, the water reflects the mountains only when the surface grows still. Our memory works in the exact same way. When we release the fear of making mistakes and enjoy the tactile rhythm of each word, fluency arrives quietly like dawn over calm water.',
        vi: 'Bên bờ hồ trên núi cao, mặt nước chỉ phản chiếu rõ rệt bóng núi khi sóng đã lặng yên. Trí nhớ của chúng ta cũng vận hành theo đúng quy luật ấy. Khi ta buông bỏ nỗi sợ mắc lỗi và tận hưởng nhịp gõ êm ái của từng con chữ, sự trôi chảy sẽ tìm đến nhẹ nhàng như ánh bình minh trên mặt hồ phẳng lặng.'
      },
      {
        text: 'Small rituals shape extraordinary lives. Fifteen unhurried minutes with a warm cup of tea, a thoughtful paragraph, and steady fingers on the keyboard will carry you further than bursts of exhausting effort. Trust the quiet compound interest of showing up today.',
        vi: 'Những nghi thức nhỏ bé kiến tạo nên cuộc đời phi thường. Mười lăm phút thong thả bên tách trà ấm, một đoạn văn sâu sắc và những ngón tay đều đặn trên bàn phím sẽ đưa bạn đi xa hơn mọi nỗ lực bốc đồng mệt nhoài. Hãy tin vào lãi kép thầm lặng của sự hiện diện hôm nay.'
      }
    ],
    zh: [
      {
        text: '清晨的阳光轻轻洒在书桌上，泡一杯热茶，让心情慢慢安静下来。学习语言就像在花园里种下一颗种子，不需要着急，只要每天用心浇水，时间自然会让它开出温暖的花朵。',
        vi: 'Ánh nắng ban mai khẽ trải nhẹ lên bàn học, pha một tách trà nóng và để tâm hồn chầm chậm lắng lại. Học ngôn ngữ giống như gieo một hạt mầm trong khu vườn, chẳng cần vội vã, chỉ cần mỗi ngày tận tâm tưới nước, thời gian ắt sẽ khiến hạt mầm nở ra đóa hoa ấm áp.'
      },
      {
        text: '在快节奏的生活里，能够专注地读一段文字、敲下每一个汉字，是一种难得的宁静。当我们放下对完美的焦虑，享受指尖与键盘碰撞的节奏，每一个词语都会在记忆里留下清晰的温度。',
        vi: 'Giữa nhịp sống hối hả, có thể chuyên tâm đọc một đoạn văn và gõ xuống từng chữ Hán là một sự tĩnh lặng quý giá. Khi ta buông xuống nỗi âu lo về sự hoàn hảo và tận hưởng nhịp điệu nơi đầu ngón tay chạm phím, mỗi từ ngữ đều sẽ lưu lại hơi ấm rõ nét trong ký ức.'
      }
    ],
    ko: [
      {
        text: '창밖으로 부드러운 바람이 불어오는 조용한 시간에 천천히 숨을 고르며 자판 위에 손을 올려 보세요. 언어를 배우는 일은 서두르지 않고 매일 나만의 리듬을 찾아가는 따뜻한 여행입니다. 한 글자씩 마음을 담아 입력하다 보면 어느새 생각이 자연스러운 문장으로 피어납니다.',
        vi: 'Trong khoảnh khắc tĩnh lặng khi làn gió dịu nhẹ thổi qua khung cửa sổ, hãy thong thả điều hòa nhịp thở và đặt tay lên bàn phím. Học ngôn ngữ là chuyến hành trình ấm áp không vội vã để tìm ra nhịp điệu của riêng mình mỗi ngày. Khi đặt trọn tâm ý gõ từng chữ một, suy nghĩ sẽ tự nhiên nở hoa thành câu văn mượt mà.'
      },
      {
        text: '잔잔한 호수가 하늘과 구름을 가장 맑게 비추듯이 우리의 마음도 평온할 때 새로운 표현을 가장 깊이 받아들입니다. 실수를 걱정하기보다 손끝에 전해지는 타건의 울림을 즐기며 오늘의 작은 성장을 기쁘게 맞이해 보세요.',
        vi: 'Giống như mặt hồ phẳng lặng phản chiếu bầu trời và mây trắng trong trẻo nhất, tâm trí ta cũng đón nhận những cách diễn đạt mới sâu sắc nhất khi bình yên. Thay vì lo lắng về lỗi sai, hãy tận hưởng âm vang nơi đầu ngón tay và vui vẻ đón nhận sự trưởng thành nhỏ bé của ngày hôm nay.'
      }
    ],
    de: [
      {
        text: 'Atme ruhig ein und lass die Hektik des Alltags für einen Moment draußen vor der Tür. Eine neue Sprache zu lernen gleicht einem morgendlichen Spaziergang durch einen stillen Wald: Jeder bewusste Satz schärft den Blick, stärkt das Vertrauen und schenkt dir ein Stück innere Klarheit.',
        vi: 'Hãy hít thở thật êm và tạm gác lại sự hối hả thường nhật bên ngoài cánh cửa. Học một ngôn ngữ mới giống như cuộc dạo bước buổi sớm xuyên qua khu rừng tĩnh lặng: mỗi câu văn có ý thức đều mài sắc góc nhìn, bồi đắp niềm tin và trao cho bạn sự sáng suốt nội tâm.'
      },
      {
        text: 'Wahre Meisterschaft entsteht selten unter Zeitdruck, sondern aus ruhiger Beständigkeit und echter Freude am Detail. Wenn deine Finger gleichmäßig über die Tasten gleiten und jeder Klang wie Regentropfen fällt, verbindet sich Geduld ganz natürlich mit bleibender Sprachsicherheit.',
        vi: 'Sự tinh thông đích thực hiếm khi ra đời dưới áp lực thời gian, mà nảy nở từ sự bền bỉ tĩnh tại và niềm vui chân thành với từng chi tiết. Khi ngón tay bạn lướt đều trên mặt phím và mỗi âm thanh rơi xuống êm như hạt mưa, lòng kiên nhẫn sẽ tự nhiên hòa quyện thành bản lĩnh ngôn ngữ vững bền.'
      }
    ],
    ja: [
      {
        text: 'しずかなあさのひかりのなかで、ゆっくりとしんこきゅうをしてこころをととのえましょう。ことばをまなぶことは、とけいときそうことではなく、あたらしいせかいとやさしくたいわすることです。ひとつひとつのもじをていねいにうつたびに、こころのなかにあたたかいちからがそだっていきます。',
        kanjiNote: '静かな朝の光の中で、ゆっくりと深呼吸をして心を整えましょう。言葉を学ぶことは、時計と競うことではなく、新しい世界と優しく対話することです。一つ一つの文字を丁寧に打つたびに、心の中に温かい力が育っていきます。',
        vi: 'Giữa ánh nắng sớm tĩnh lặng, hãy thong thả hít thở sâu để điều hòa tâm trí. Học ngôn ngữ không phải là chạy đua với đồng hồ, mà là cuộc đối thoại dịu dàng với một thế giới mới. Mỗi lần bạn nắn nót gõ từng con chữ, một nguồn năng lượng ấm áp lại lớn dần lên trong tim.'
      },
      {
        text: 'あめのおとやちゃわんのぬくもりをかんじるように、ゆびさきからひびくここちよいおとをたのしんでみてください。あせらずにまいにちすこしずつかさねたじかんは、やがてゆるぎないじしんとなってあなたのみらいをてらしてくれます。',
        kanjiNote: '雨の音や茶碗の温もりを感じるように、指先から響く心地よい音を楽しんでみてください。焦らずに毎日少しずつ重ねた時間は、やがて揺るぎない自信となってあなたの未来を照らしてくれます。',
        vi: 'Như khi cảm nhận tiếng mưa rơi hay hơi ấm của chén trà, hãy thử tận hưởng âm thanh dễ chịu ngân lên từ đầu ngón tay. Khoảng thời gian bạn kiên nhẫn gom góp từng chút mỗi ngày rồi sẽ trở thành sự tự tin vững chãi soi sáng tương lai của bạn.'
      }
    ]
  };

  /* ============================================================================
   * 2. PHONETIC & INPUT HELPERS FOR ZH (PINYIN), JA (ROMAJI), KO (HANGUL), DE
   * ============================================================================ */
  // Comprehensive high-frequency Hanzi -> [tonelessPinyin, toneMarkedPinyin] map
  // Covers all quotes, Zen passages, HSK 1-6 core characters & vocab practice
  const HANZI_PINYIN_RAW =
    '千:qian:qiān|里:li:lǐ|之:zhi:zhī|行:xing:xíng|始:shi:shǐ|于:yu:yú|足:zu:zú|下:xia:xià|' +
    '温:wen:wēn|故:gu:gù|而:er:ér|知:zhi:zhī|新:xin:xīn|可:ke:kě|以:yi:yǐ|为:wei:wéi|师:shi:shī|矣:yi:yǐ|' +
    '每:mei:měi|天:tian:tiān|坚:jian:jiān|持:chi:chí|积:ji:jī|累:lei:lěi|一:yi:yī|点:dian:diǎn|' +
    '流:liu:liú|利:li:lì|的:de:de|中:zhong:zhōng|文:wen:wén|自:zi:zì|然:ran:rán|水:shui:shuǐ|到:dao:dào|渠:qu:qú|成:cheng:chéng|' +
    '读:du:dú|书:shu:shū|破:po:pò|万:wan:wàn|卷:juan:juàn|笔:bi:bǐ|如:ru:rú|有:you:yǒu|神:shen:shén|' +
    '学:xue:xué|习:xi:xí|语:yu:yǔ|言:yan:yán|最:zui:zuì|重:zhong:zhòng|要:yao:yào|不:bu:bù|是:shi:shì|完:wan:wán|美:mei:měi|' +
    '敢:gan:gǎn|开:kai:kāi|口:kou:kǒu|表:biao:biǎo|达:da:dá|勇:yong:yǒng|气:qi:qì|' +
    '良:liang:liáng|好:hao:hǎo|惯:guan:guàn|比:bi:bǐ|时:shi:shí|热:re:rè|情:qing:qíng|更:geng:gèng|能:neng:néng|决:jue:jué|定:ding:dìng|长:chang:cháng|远:yuan:yuǎn|进:jin:jìn|步:bu:bù|' +
    '清:qing:qīng|晨:chen:chén|阳:yang:yáng|光:guang:guāng|轻:qing:qīng|洒:sa:sǎ|在:zai:zài|桌:zhuo:zhuō|上:shang:shàng|' +
    '泡:pao:pào|杯:bei:bēi|茶:cha:chá|让:rang:ràng|心:xin:xīn|慢:man:màn|安:an:ān|静:jing:jìng|来:lai:lái|' +
    '就:jiu:jiù|像:xiang:xiàng|花:hua:huā|园:yuan:yuán|种:zhong:zhòng|颗:ke:kē|子:zi:zǐ|需:xu:xū|着:zhao:zháo|急:ji:jí|' +
    '只:zhi:zhǐ|用:yong:yòng|浇:jiao:jiāo|间:jian:jiān|会:hui:huì|它:ta:tā|出:chu:chū|暖:nuan:nuǎn|朵:duo:duǒ|' +
    '快:kuai:kuài|节:jie:jié|奏:zou:zòu|生:sheng:shēng|活:huo:huó|够:gou:gòu|专:zhuan:zhuān|注:zhu:zhù|地:de:de|段:duan:duàn|字:zi:zì|' +
    '敲:qiao:qiāo|个:ge:gè|汉:han:hàn|难:nan:nán|得:de:dé|宁:ning:níng|当:dang:dāng|我:wo:wǒ|们:men:men|放:fang:fàng|对:dui:duì|' +
    '焦:jiao:jiāo|虑:lv:lǜ|享:xiang:xiǎng|受:shou:shòu|指:zhi:zhǐ|尖:jian:jiān|与:yu:yǔ|键:jian:jiàn|盘:pan:pán|碰:peng:pèng|撞:zhuang:zhuàng|' +
    '词:ci:cí|都:dou:dōu|记:ji:jì|忆:yi:yì|留:liu:liú|晰:xi:xī|度:du:dù|' +
    '你:ni:nǐ|他:ta:tā|她:ta:tā|常:chang:cháng|日:ri:rì|交:jiao:jiāo|经:jing:jīng|楚:chu:chǔ|想:xiang:xiǎng|法:fa:fǎ|运:yun:yùn|' +
    '人:ren:rén|大:da:dà|小:xiao:xiǎo|多:duo:duō|少:shao:shǎo|去:qu:qù|看:kan:kàn|听:ting:tīng|说:shuo:shuō|写:xie:xiě|' +
    '今:jin:jīn|明:ming:míng|年:nian:nián|月:yue:yuè|星:xing:xīng|期:qi:qī|工:gong:gōng|作:zuo:zuò|家:jia:jiā|朋:peng:péng|友:you:yǒu|' +
    '欢:huan:huān|喜:xi:xǐ|爱:ai:ài|和:he:hé|同:tong:tóng|事:shi:shì|世:shi:shì|界:jie:jiè|城:cheng:chéng|市:shi:shì|' +
    '旅:lv:lǚ|女:nv:nǚ|绿:lv:lǜ|努:nu:nǔ|力:li:lì|高:gao:gāo|兴:xing:xìng|谢:xie:xiè|再:zai:zài|见:jian:jiàn|' +
    '问:wen:wèn|题:ti:tí|方:fang:fāng|法:fa:fǎ|机:ji:jī|会:hui:huì|发:fa:fā|展:zhan:zhǎn|变:bian:biàn|化:hua:huà|' +
    '文:wen:wén|化:hua:huà|科:ke:kē|技:ji:jì|未:wei:wèi|知:zhi:zhī|识:shi:shí|经:jing:jīng|验:yan:yàn|环:huan:huán|境:jing:jìng';

  const HANZI_PINYIN_MAP = new Map();
  HANZI_PINYIN_RAW.split('|').forEach((entry) => {
    const [hz, plain, marked] = entry.split(':');
    if (hz && plain) HANZI_PINYIN_MAP.set(hz, { plain, marked: marked || plain });
  });

  function lookupHanziPinyin(ch) {
    if (!ch) return null;
    if (HANZI_PINYIN_MAP.has(ch)) return HANZI_PINYIN_MAP.get(ch);
    return null;
  }

  // Hangul Dubeolsik Jamo Decomposition & Direct Automata Assembler
  const KO_CHO_LIST = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const KO_JUNG_LIST = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
  const KO_JONG_LIST = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

  const KO_COMPOUND_JUNG_SPLIT = {
    'ㅘ': ['ㅗ', 'ㅏ'], 'ㅙ': ['ㅗ', 'ㅐ'], 'ㅚ': ['ㅗ', 'ㅣ'],
    'ㅝ': ['ㅜ', 'ㅓ'], 'ㅞ': ['ㅜ', 'ㅔ'], 'ㅟ': ['ㅜ', 'ㅣ'],
    'ㅢ': ['ㅡ', 'ㅣ']
  };
  const KO_COMPOUND_JONG_SPLIT = {
    'ㄳ': ['ㄱ', 'ㅅ'], 'ㄵ': ['ㄴ', 'ㅈ'], 'ㄶ': ['ㄴ', 'ㅎ'],
    'ㄺ': ['ㄹ', 'ㄱ'], 'ㄻ': ['ㄹ', 'ㅁ'], 'ㄼ': ['ㄹ', 'ㅂ'], 'ㄽ': ['ㄹ', 'ㅅ'],
    'ㄾ': ['ㄹ', 'ㅌ'], 'ㄿ': ['ㄹ', 'ㅍ'], 'ㅀ': ['ㄹ', 'ㅎ'], 'ㅄ': ['ㅂ', 'ㅅ']
  };
  const KO_JAMO_TO_KEY = {
    'ㅂ': { code: 'KeyQ', shift: false }, 'ㅃ': { code: 'KeyQ', shift: true },
    'ㅈ': { code: 'KeyW', shift: false }, 'ㅉ': { code: 'KeyW', shift: true },
    'ㄷ': { code: 'KeyE', shift: false }, 'ㄸ': { code: 'KeyE', shift: true },
    'ㄱ': { code: 'KeyR', shift: false }, 'ㄲ': { code: 'KeyR', shift: true },
    'ㅅ': { code: 'KeyT', shift: false }, 'ㅆ': { code: 'KeyT', shift: true },
    'ㅛ': { code: 'KeyY', shift: false }, 'ㅕ': { code: 'KeyU', shift: false },
    'ㅑ': { code: 'KeyI', shift: false },
    'ㅐ': { code: 'KeyO', shift: false }, 'ㅒ': { code: 'KeyO', shift: true },
    'ㅔ': { code: 'KeyP', shift: false }, 'ㅖ': { code: 'KeyP', shift: true },
    'ㅁ': { code: 'KeyA', shift: false }, 'ㄴ': { code: 'KeyS', shift: false },
    'ㅇ': { code: 'KeyD', shift: false }, 'ㄹ': { code: 'KeyF', shift: false },
    'ㅎ': { code: 'KeyG', shift: false }, 'ㅗ': { code: 'KeyH', shift: false },
    'ㅓ': { code: 'KeyJ', shift: false }, 'ㅏ': { code: 'KeyK', shift: false },
    'ㅣ': { code: 'KeyL', shift: false },
    'ㅋ': { code: 'KeyZ', shift: false }, 'ㅌ': { code: 'KeyX', shift: false },
    'ㅊ': { code: 'KeyC', shift: false }, 'ㅍ': { code: 'KeyV', shift: false },
    'ㅠ': { code: 'KeyB', shift: false }, 'ㅜ': { code: 'KeyN', shift: false },
    'ㅡ': { code: 'KeyM', shift: false }
  };
  const KEY_TO_KO_JAMO = {};
  Object.entries(KO_JAMO_TO_KEY).forEach(([jamo, info]) => {
    const k = `${info.code}:${info.shift ? 1 : 0}`;
    KEY_TO_KO_JAMO[k] = jamo;
  });

  function decomposeHangulToKeystrokes(ch) {
    if (!ch) return [];
    const code = ch.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      const offset = code - 0xAC00;
      const cho = KO_CHO_LIST[Math.floor(offset / 588)];
      const jung = KO_JUNG_LIST[Math.floor((offset % 588) / 28)];
      const jong = KO_JONG_LIST[offset % 28];
      const strokes = [cho];
      if (KO_COMPOUND_JUNG_SPLIT[jung]) strokes.push(...KO_COMPOUND_JUNG_SPLIT[jung]);
      else strokes.push(jung);
      if (jong) {
        if (KO_COMPOUND_JONG_SPLIT[jong]) strokes.push(...KO_COMPOUND_JONG_SPLIT[jong]);
        else strokes.push(jong);
      }
      return strokes;
    }
    if (KO_JAMO_TO_KEY[ch]) return [ch];
    return [];
  }

  function composeHangulPreviewFromJamos(jamos) {
    if (!jamos || !jamos.length) return '';
    if (jamos.length === 1) return jamos[0];
    const choIdx = KO_CHO_LIST.indexOf(jamos[0]);
    if (choIdx < 0) return jamos.join('');
    let jungStr = jamos[1] || '';
    let idx = 2;
    if (jamos[2]) {
      const pairJung = Object.entries(KO_COMPOUND_JUNG_SPLIT).find(([, p]) => p[0] === jungStr && p[1] === jamos[2]);
      if (pairJung) {
        jungStr = pairJung[0];
        idx = 3;
      }
    }
    const jungIdx = KO_JUNG_LIST.indexOf(jungStr);
    if (jungIdx < 0) return jamos.join('');
    let jongStr = jamos[idx] || '';
    if (jongStr && jamos[idx + 1]) {
      const pairJong = Object.entries(KO_COMPOUND_JONG_SPLIT).find(([, p]) => p[0] === jongStr && p[1] === jamos[idx + 1]);
      if (pairJong) jongStr = pairJong[0];
    }
    const jongIdx = jongStr ? Math.max(0, KO_JONG_LIST.indexOf(jongStr)) : 0;
    return String.fromCharCode(0xAC00 + choIdx * 588 + jungIdx * 28 + jongIdx);
  }

  // Japanese Kana -> Flexible Romaji table (Hepburn + Kunrei-shiki variants)
  const KANA_ROMAJI_OPTIONS = {
    'あ': ['a'], 'い': ['i'], 'う': ['u'], 'え': ['e'], 'お': ['o'],
    'か': ['ka'], 'き': ['ki'], 'く': ['ku'], 'け': ['ke'], 'こ': ['ko'],
    'さ': ['sa'], 'し': ['shi', 'si'], 'す': ['su'], 'せ': ['se'], 'そ': ['so'],
    'た': ['ta'], 'ち': ['chi', 'ti'], 'つ': ['tsu', 'tu'], 'て': ['te'], 'と': ['to'],
    'な': ['na'], 'に': ['ni'], 'ぬ': ['nu'], 'ね': ['ne'], 'の': ['no'],
    'は': ['ha'], 'ひ': ['hi'], 'ふ': ['fu', 'hu'], 'へ': ['he'], 'ほ': ['ho'],
    'ま': ['ma'], 'み': ['mi'], 'む': ['mu'], 'め': ['me'], 'も': ['mo'],
    'や': ['ya'], 'ゆ': ['yu'], 'よ': ['yo'],
    'ら': ['ra'], 'り': ['ri'], 'る': ['ru'], 'れ': ['re'], 'ろ': ['ro'],
    'わ': ['wa'], 'を': ['wo', 'o'], 'ん': ['nn', 'n'],
    'が': ['ga'], 'ぎ': ['gi'], 'ぐ': ['gu'], 'げ': ['ge'], 'ご': ['go'],
    'ざ': ['za'], 'じ': ['ji', 'zi'], 'ず': ['zu'], 'ぜ': ['ze'], 'ぞ': ['zo'],
    'だ': ['da'], 'ぢ': ['di', 'ji'], 'づ': ['du', 'zu'], 'で': ['de'], 'ど': ['do'],
    'ば': ['ba'], 'び': ['bi'], 'ぶ': ['bu'], 'べ': ['be'], 'ぼ': ['bo'],
    'ぱ': ['pa'], 'ぴ': ['pi'], 'ぷ': ['pu'], 'ぺ': ['pe'], 'ぽ': ['po'],
    'ゃ': ['xya', 'lya'], 'ゅ': ['xyu', 'lyu'], 'ょ': ['xyo', 'lyo'],
    'っ': ['xtu', 'ltu'], 'ー': ['-'],
    'きゃ': ['kya'], 'きゅ': ['kyu'], 'きょ': ['kyo'],
    'しゃ': ['sha', 'sya'], 'しゅ': ['shu', 'syu'], 'しょ': ['sho', 'syo'],
    'ちゃ': ['cha', 'tya'], 'ちゅ': ['chu', 'tyu'], 'ちょ': ['cho', 'tyo'],
    'にゃ': ['nya'], 'にゅ': ['nyu'], 'にょ': ['nyo'],
    'ひゃ': ['hya'], 'ひゅ': ['hyu'], 'ひょ': ['hyo'],
    'みゃ': ['mya'], 'みゅ': ['myu'], 'みょ': ['myo'],
    'りゃ': ['rya'], 'りゅ': ['ryu'], 'りょ': ['ryo'],
    'ぎゃ': ['gya'], 'ぎゅ': ['gyu'], 'ぎょ': ['gyo'],
    'じゃ': ['ja', 'jya', 'zya'], 'じゅ': ['ju', 'jyu', 'zyu'], 'じょ': ['jo', 'jyo', 'zyo'],
    'びゃ': ['bya'], 'びゅ': ['byu'], 'びょ': ['byo'],
    'ぴゃ': ['pya'], 'ぴゅ': ['pyu'], 'ぴょ': ['pyo']
  };

  function katakanaToHiragana(str) {
    return String(str || '').replace(/[\u30a1-\u30f6]/g, (m) => String.fromCharCode(m.charCodeAt(0) - 0x60));
  }

  function buildJapaneseRomajiTokens(text) {
    const raw = String(text || '');
    const hira = katakanaToHiragana(raw);
    const mapByIndex = new Array(raw.length).fill(null);
    let i = 0;
    while (i < hira.length) {
      const ch = hira[i];
      const next = hira[i + 1] || '';
      const pair = ch + next;
      // Handle sokuon っ + next consonant
      if (ch === 'っ' && next) {
        const nextPair = next + (hira[i + 2] || '');
        const nextOpts = KANA_ROMAJI_OPTIONS[nextPair] || KANA_ROMAJI_OPTIONS[next];
        if (nextOpts && /^[bcdfghjklmnpqrstvwxyz]/.test(nextOpts[0])) {
          const c0 = nextOpts[0][0];
          mapByIndex[i] = { spanLen: 1, options: Array.from(new Set([c0, ...nextOpts.map((o) => o[0]), 'xtu', 'ltu'])), display: c0 };
          i += 1;
          continue;
        }
      }
      if (next && KANA_ROMAJI_OPTIONS[pair]) {
        mapByIndex[i] = { spanLen: 2, options: KANA_ROMAJI_OPTIONS[pair], display: KANA_ROMAJI_OPTIONS[pair][0] };
        mapByIndex[i + 1] = { spanLen: 0, continuation: true };
        i += 2;
        continue;
      }
      if (ch === 'ん') {
        const allowSingleN = !next || !/^[あいうえおやゆよなにぬねの]/.test(next);
        mapByIndex[i] = {
          spanLen: 1,
          options: allowSingleN ? ['n', 'nn', "n'"] : ['nn', "n'"],
          display: allowSingleN ? 'n' : 'nn',
          deferSingleN: allowSingleN && Boolean(next)
        };
        i += 1;
        continue;
      }
      if (KANA_ROMAJI_OPTIONS[ch]) {
        mapByIndex[i] = { spanLen: 1, options: KANA_ROMAJI_OPTIONS[ch], display: KANA_ROMAJI_OPTIONS[ch][0] };
        i += 1;
        continue;
      }
      i += 1;
    }
    return mapByIndex;
  }

  /* ============================================================================
   * 3. 5-LANGUAGE DUAL-LEGEND 60% MECHANICAL KEYBOARD DEFINITIONS
   * ============================================================================ */
  const BASE_60_LAYOUT = [
    [
      { code: 'Backquote', label: '`', shiftLabel: '~', zone: 'lp', w: 1 },
      { code: 'Digit1', label: '1', shiftLabel: '!', zone: 'lp', w: 1 },
      { code: 'Digit2', label: '2', shiftLabel: '@', zone: 'lr', w: 1 },
      { code: 'Digit3', label: '3', shiftLabel: '#', zone: 'lm', w: 1 },
      { code: 'Digit4', label: '4', shiftLabel: '$', zone: 'li', w: 1 },
      { code: 'Digit5', label: '5', shiftLabel: '%', zone: 'li', w: 1 },
      { code: 'Digit6', label: '6', shiftLabel: '^', zone: 'ri', w: 1 },
      { code: 'Digit7', label: '7', shiftLabel: '&', zone: 'ri', w: 1 },
      { code: 'Digit8', label: '8', shiftLabel: '*', zone: 'rm', w: 1 },
      { code: 'Digit9', label: '9', shiftLabel: '(', zone: 'rr', w: 1 },
      { code: 'Digit0', label: '0', shiftLabel: ')', zone: 'rp', w: 1 },
      { code: 'Minus', label: '-', shiftLabel: '_', zone: 'rp', w: 1 },
      { code: 'Equal', label: '=', shiftLabel: '+', zone: 'rp', w: 1 },
      { code: 'Backspace', label: '⌫', zone: 'rp', w: 1.85 }
    ],
    [
      { code: 'Tab', label: 'Tab', zone: 'lp', w: 1.4 },
      { code: 'KeyQ', label: 'Q', zone: 'lp', w: 1 },
      { code: 'KeyW', label: 'W', zone: 'lr', w: 1 },
      { code: 'KeyE', label: 'E', zone: 'lm', w: 1 },
      { code: 'KeyR', label: 'R', zone: 'li', w: 1 },
      { code: 'KeyT', label: 'T', zone: 'li', w: 1 },
      { code: 'KeyY', label: 'Y', zone: 'ri', w: 1 },
      { code: 'KeyU', label: 'U', zone: 'ri', w: 1 },
      { code: 'KeyI', label: 'I', zone: 'rm', w: 1 },
      { code: 'KeyO', label: 'O', zone: 'rr', w: 1 },
      { code: 'KeyP', label: 'P', zone: 'rp', w: 1 },
      { code: 'BracketLeft', label: '[', shiftLabel: '{', zone: 'rp', w: 1 },
      { code: 'BracketRight', label: ']', shiftLabel: '}', zone: 'rp', w: 1 },
      { code: 'Backslash', label: '\\', shiftLabel: '|', zone: 'rp', w: 1.45 }
    ],
    [
      { code: 'CapsLock', label: 'Caps', zone: 'lp', w: 1.7 },
      { code: 'KeyA', label: 'A', zone: 'lp', w: 1, home: true },
      { code: 'KeyS', label: 'S', zone: 'lr', w: 1, home: true },
      { code: 'KeyD', label: 'D', zone: 'lm', w: 1, home: true },
      { code: 'KeyF', label: 'F', zone: 'li', w: 1, home: true, bump: true },
      { code: 'KeyG', label: 'G', zone: 'li', w: 1 },
      { code: 'KeyH', label: 'H', zone: 'ri', w: 1 },
      { code: 'KeyJ', label: 'J', zone: 'ri', w: 1, home: true, bump: true },
      { code: 'KeyK', label: 'K', zone: 'rm', w: 1, home: true },
      { code: 'KeyL', label: 'L', zone: 'rr', w: 1, home: true },
      { code: 'Semicolon', label: ';', shiftLabel: ':', zone: 'rp', w: 1, home: true },
      { code: 'Quote', label: "'", shiftLabel: '"', zone: 'rp', w: 1 },
      { code: 'Enter', label: 'Enter ↵', zone: 'rp', w: 2.15 }
    ],
    [
      { code: 'ShiftLeft', label: 'Shift ⇧', zone: 'lp', w: 2.2 },
      { code: 'KeyZ', label: 'Z', zone: 'lp', w: 1 },
      { code: 'KeyX', label: 'X', zone: 'lr', w: 1 },
      { code: 'KeyC', label: 'C', zone: 'lm', w: 1 },
      { code: 'KeyV', label: 'V', zone: 'li', w: 1 },
      { code: 'KeyB', label: 'B', zone: 'li', w: 1 },
      { code: 'KeyN', label: 'N', zone: 'ri', w: 1 },
      { code: 'KeyM', label: 'M', zone: 'ri', w: 1 },
      { code: 'Comma', label: ',', shiftLabel: '<', zone: 'rm', w: 1 },
      { code: 'Period', label: '.', shiftLabel: '>', zone: 'rr', w: 1 },
      { code: 'Slash', label: '/', shiftLabel: '?', zone: 'rp', w: 1 },
      { code: 'ShiftRight', label: '⇧ Shift', zone: 'rp', w: 2.65 }
    ],
    [
      { code: 'ControlLeft', label: 'Ctrl', zone: 'lp', w: 1.4 },
      { code: 'AltLeft', label: 'Alt', zone: 'lp', w: 1.4 },
      { code: 'Space', label: 'SPACE — TELE STUDIO BAR', zone: 'th', w: 7.2 },
      { code: 'AltRight', label: 'Alt', zone: 'rp', w: 1.4 },
      { code: 'ControlRight', label: 'Ctrl', zone: 'rp', w: 1.4 }
    ]
  ];

  const LANG_KEYBOARD_OVERRIDES = {
    en: {
      titleBadge: '🇺🇸 US QWERTY (Homing F/J)',
      spaceLabel: 'SPACE — ENGLISH STUDIO',
      keys: {}
    },
    de: {
      titleBadge: '🇩🇪 DE-QWERTZ Bản Địa (Z↔Y • Ä Ö Ü ß)',
      spaceLabel: 'LEERTASTE — DEUTSCH QWERTZ',
      keys: {
        KeyY: { main: 'Z', sub: 'QWERTZ', emit: 'z', shiftEmit: 'Z' },
        KeyZ: { main: 'Y', sub: 'QWERTZ', emit: 'y', shiftEmit: 'Y' },
        Minus: { main: 'ß', shiftMain: '?', sub: 'ss', emit: 'ß', shiftEmit: '?', accent: true },
        BracketLeft: { main: 'Ü', sub: 'ue', emit: 'ü', shiftEmit: 'Ü', accent: true },
        BracketRight: { main: '+', shiftMain: '*', emit: '+', shiftEmit: '*' },
        Semicolon: { main: 'Ö', sub: 'oe', emit: 'ö', shiftEmit: 'Ö', accent: true },
        Quote: { main: 'Ä', sub: 'ae', emit: 'ä', shiftEmit: 'Ä', accent: true },
        Slash: { main: '-', shiftMain: '_', emit: '-', shiftEmit: '_' }
      }
    },
    ko: {
      titleBadge: '🇰🇷 Hangul Dubeolsik 2-Set (두벌식 • Shift ㅃㅉㄸㄲㅆㅒㅖ)',
      spaceLabel: '스페이스 (SPACE) — 한국어 두벌식',
      keys: {
        KeyQ: { main: 'ㅂ', shiftMain: 'ㅃ', sub: 'Q' },
        KeyW: { main: 'ㅈ', shiftMain: 'ㅉ', sub: 'W' },
        KeyE: { main: 'ㄷ', shiftMain: 'ㄸ', sub: 'E' },
        KeyR: { main: 'ㄱ', shiftMain: 'ㄲ', sub: 'R' },
        KeyT: { main: 'ㅅ', shiftMain: 'ㅆ', sub: 'T' },
        KeyY: { main: 'ㅛ', sub: 'Y' },
        KeyU: { main: 'ㅕ', sub: 'U' },
        KeyI: { main: 'ㅑ', sub: 'I' },
        KeyO: { main: 'ㅐ', shiftMain: 'ㅒ', sub: 'O' },
        KeyP: { main: 'ㅔ', shiftMain: 'ㅖ', sub: 'P' },
        KeyA: { main: 'ㅁ', sub: 'A' },
        KeyS: { main: 'ㄴ', sub: 'S' },
        KeyD: { main: 'ㅇ', sub: 'D' },
        KeyF: { main: 'ㄹ', sub: 'F' },
        KeyG: { main: 'ㅎ', sub: 'G' },
        KeyH: { main: 'ㅗ', sub: 'H' },
        KeyJ: { main: 'ㅓ', sub: 'J' },
        KeyK: { main: 'ㅏ', sub: 'K' },
        KeyL: { main: 'ㅣ', sub: 'L' },
        KeyZ: { main: 'ㅋ', sub: 'Z' },
        KeyX: { main: 'ㅌ', sub: 'X' },
        KeyC: { main: 'ㅊ', sub: 'C' },
        KeyV: { main: 'ㅍ', sub: 'V' },
        KeyB: { main: 'ㅠ', sub: 'B' },
        KeyN: { main: 'ㅜ', sub: 'N' },
        KeyM: { main: 'ㅡ', sub: 'M' }
      }
    },
    ja: {
      titleBadge: '🇯🇵 JIS Kana + Romaji Guided (し=shi/si • ち=chi/ti • つ=tsu/tu)',
      spaceLabel: 'スペース (SPACE) — 日本語 ローマ字 / かな',
      keys: {
        Digit1: { main: '1', sub: 'ぬ' }, Digit2: { main: '2', sub: 'ふ' }, Digit3: { main: '3', sub: 'あ' },
        Digit4: { main: '4', sub: 'う' }, Digit5: { main: '5', sub: 'え' }, Digit6: { main: '6', sub: 'お' },
        Digit7: { main: '7', sub: 'や' }, Digit8: { main: '8', sub: 'ゆ' }, Digit9: { main: '9', sub: 'よ' },
        Digit0: { main: '0', sub: 'わ' }, Minus: { main: 'ー', sub: 'ほ', emit: 'ー' }, Equal: { main: '=', sub: 'へ' },
        KeyQ: { main: 'Q', sub: 'た' }, KeyW: { main: 'W', sub: 'て' }, KeyE: { main: 'E', sub: 'い' },
        KeyR: { main: 'R', sub: 'す' }, KeyT: { main: 'T', sub: 'か' }, KeyY: { main: 'Y', sub: 'ん' },
        KeyU: { main: 'U', sub: 'な' }, KeyI: { main: 'I', sub: 'に' }, KeyO: { main: 'O', sub: 'ら' },
        KeyP: { main: 'P', sub: 'せ' },
        KeyA: { main: 'A', sub: 'ち' }, KeyS: { main: 'S', sub: 'と' }, KeyD: { main: 'D', sub: 'し' },
        KeyF: { main: 'F', sub: 'は' }, KeyG: { main: 'G', sub: 'き' }, KeyH: { main: 'H', sub: 'く' },
        KeyJ: { main: 'J', sub: 'ま' }, KeyK: { main: 'K', sub: 'の' }, KeyL: { main: 'L', sub: 'り' },
        Semicolon: { main: ';', sub: 'れ' }, Quote: { main: "'", sub: 'け' },
        KeyZ: { main: 'Z', sub: 'つ' }, KeyX: { main: 'X', sub: 'さ' }, KeyC: { main: 'C', sub: 'そ' },
        KeyV: { main: 'V', sub: 'ひ' }, KeyB: { main: 'B', sub: 'こ' }, KeyN: { main: 'N', sub: 'み' },
        KeyM: { main: 'M', sub: 'も' }, Comma: { main: '、', sub: 'ね', emit: '、' },
        Period: { main: '。', sub: 'る', emit: '。' }, Slash: { main: '・', sub: 'め' }
      }
    },
    zh: {
      titleBadge: '🇨🇳 Pinyin Guided (汉语拼音 • Phím V = ü)',
      spaceLabel: '空格键 (SPACE) — 汉语拼音输入',
      keys: {
        Digit1: { main: '1', zhuyin: 'ㄅ' }, Digit2: { main: '2', zhuyin: 'ㄉ' }, Digit5: { main: '5', zhuyin: 'ㄓ' },
        Digit8: { main: '8', zhuyin: 'ㄚ' }, Digit9: { main: '9', zhuyin: 'ㄞ' }, Digit0: { main: '0', zhuyin: 'ㄢ' },
        Minus: { main: '-', zhuyin: 'ㄦ' },
        KeyQ: { main: 'Q', sub: 'q-', zhuyin: 'ㄆ' }, KeyW: { main: 'W', sub: 'w-', zhuyin: 'ㄊ' },
        KeyE: { main: 'E', sub: '-e', zhuyin: 'ㄍ' }, KeyR: { main: 'R', sub: 'r-/-er', zhuyin: 'ㄐ' },
        KeyT: { main: 'T', sub: 't-', zhuyin: 'ㄔ' }, KeyY: { main: 'Y', sub: 'y-', zhuyin: 'ㄗ' },
        KeyU: { main: 'U', sub: '-u', zhuyin: 'ㄧ' }, KeyI: { main: 'I', sub: '-i', zhuyin: 'ㄛ' },
        KeyO: { main: 'O', sub: '-o', zhuyin: 'ㄟ' }, KeyP: { main: 'P', sub: 'p-', zhuyin: 'ㄣ' },
        KeyA: { main: 'A', sub: '-a', zhuyin: 'ㄇ' }, KeyS: { main: 'S', sub: 's/sh', zhuyin: 'ㄋ' },
        KeyD: { main: 'D', sub: 'd-', zhuyin: 'ㄎ' }, KeyF: { main: 'F', sub: 'f-', zhuyin: 'ㄑ' },
        KeyG: { main: 'G', sub: 'g-/-ng', zhuyin: 'ㄕ' }, KeyH: { main: 'H', sub: 'h-/zh', zhuyin: 'ㄘ' },
        KeyJ: { main: 'J', sub: 'j-', zhuyin: 'ㄨ' }, KeyK: { main: 'K', sub: 'k-', zhuyin: 'ㄜ' },
        KeyL: { main: 'L', sub: 'l-', zhuyin: 'ㄠ' }, Semicolon: { main: ';', zhuyin: 'ㄤ' },
        KeyZ: { main: 'Z', sub: 'z/zh', zhuyin: 'ㄈ' }, KeyX: { main: 'X', sub: 'x-', zhuyin: 'ㄌ' },
        KeyC: { main: 'C', sub: 'c/ch', zhuyin: 'ㄏ' },
        KeyV: { main: 'V (ü)', sub: 'lü/nü', zhuyin: 'ㄒ', accent: true },
        KeyB: { main: 'B', sub: 'b-', zhuyin: 'ㄖ' }, KeyN: { main: 'N', sub: 'n-/-n', zhuyin: 'ㄙ' },
        KeyM: { main: 'M', sub: 'm-', zhuyin: 'ㄩ' }, Comma: { main: '，', sub: ',', zhuyin: 'ㄝ', emit: '，' },
        Period: { main: '。', sub: '.', zhuyin: 'ㄡ', emit: '。' }, Slash: { main: '？', sub: '?', zhuyin: 'ㄥ' }
      }
    }
  };

  /* ============================================================================
   * 4. STUDIO-GRADE 48kHz PRE-RENDERED MULTI-LAYER PCM SOUND ENGINE (8 PROFILES)
   * ============================================================================ */
  const SOUND_PROFILES = [
    ['soft_tactile', '🎧 Mặc định (Soft Tactile)'],
    ['thock', '🧋 Holy Panda (Creamy Thock)'],
    ['clicky_blue', '💎 Cherry MX Blue (Clicky)'],
    ['topre', '🌧️ Topre (Raindrop)'],
    ['typewriter', '📜 Máy đánh chữ cổ + Chuông'],
    ['bubble', '🫧 Bubble Pop ASMR'],
    ['kalimba', '🎹 Kalimba / Lo-fi Chill'],
    ['retro_8bit', '👾 8-Bit Retro Arcade'],
    ['mute', '🔇 Tắt âm']
  ];

  // Lo-fi pentatonic chord progression (Cmaj9 -> Am9 -> Fmaj9 -> G13) in Hz
  const KALIMBA_CHORD_NOTES = [
    261.63, 293.66, 329.63, 392.00, 493.88, 587.33,
    220.00, 261.63, 329.63, 392.00, 440.00, 523.25,
    174.61, 261.63, 329.63, 349.23, 440.00, 523.25,
    196.00, 246.94, 293.66, 329.63, 392.00, 493.88
  ];

  const VALID_SOUND_PROFILE_IDS = new Set(SOUND_PROFILES.map(([id]) => id));
  const SOUND_PROFILE_ALIASES = {
    brown: 'soft_tactile',
    mechanical_brown: 'soft_tactile',
    blue: 'clicky_blue',
    mechanical_blue: 'clicky_blue',
    cream: 'thock',
    thocky_cream: 'thock',
    red: 'topre',
    red_linear: 'topre',
    bubble_pop: 'bubble'
  };

  function normalizeSwitchProfileId(rawId) {
    const clean = String(rawId || '').trim().toLowerCase();
    if (VALID_SOUND_PROFILE_IDS.has(clean)) return clean;
    if (SOUND_PROFILE_ALIASES[clean]) return SOUND_PROFILE_ALIASES[clean];
    return 'thock';
  }

  class StudioSwitchSoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.profile = 'thock';
      this.volume = 0.78;
      this.noiseBuffer = null;
      this.bellBuffer = null;
      this.melodyStep = 0;
    }

    setProfile(profileId) {
      this.profile = normalizeSwitchProfileId(profileId);
    }

    ensureCtx() {
      if (this.profile === 'mute' || this.volume <= 0.001) return false;
      const AudioCtx = root.AudioContext || root.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!this.ctx) {
        try {
          this.ctx = new AudioCtx({ sampleRate: 48000, latencyHint: 'interactive' });
        } catch {
          this.ctx = new AudioCtx();
        }
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.volume;
        this.masterGain.connect(this.ctx.destination);
        this.buildSharedNoiseAndBellBuffers();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.volume, now);
      }
      return true;
    }

    setVolume(val) {
      const num = Number(val);
      this.volume = Number.isFinite(num) ? Math.max(0, Math.min(1, num)) : 0.78;
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.volume, now);
      }
    }

    buildSharedNoiseAndBellBuffers() {
      if (!this.ctx) return;
      const sr = this.ctx.sampleRate || 48000;

      // 120ms high-resolution white noise buffer for filtered transient sculpting
      const noiseLen = Math.floor(sr * 0.12);
      const nBuf = this.ctx.createBuffer(1, noiseLen, sr);
      const nData = nBuf.getChannelData(0);
      let seed = 0x9E3779B9;
      const rand = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return (seed / 2147483648) - 1;
      };
      for (let i = 0; i < noiseLen; i++) {
        nData[i] = rand();
      }
      this.noiseBuffer = nBuf;

      // Vintage brass typewriter carriage-return bell (inharmonic metallic partials)
      const bellLen = Math.floor(sr * 0.65);
      const bBuf = this.ctx.createBuffer(1, bellLen, sr);
      const bData = bBuf.getChannelData(0);
      const partials = [
        [2349.3, 0.36, 5.0],
        [4718.0, 0.20, 7.8],
        [7065.5, 0.11, 11.8],
        [9480.0, 0.05, 17.5]
      ];
      for (let i = 0; i < bellLen; i++) {
        const t = i / sr;
        const strike = t < 0.0035 ? rand() * Math.exp(-t * 950) * 0.32 : 0;
        let sum = strike;
        for (const [freq, amp, decay] of partials) {
          sum += Math.sin(2 * Math.PI * freq * t) * amp * Math.exp(-t * decay);
        }
        bData[i] = Math.max(-0.85, Math.min(0.85, sum * 0.75));
      }
      this.bellBuffer = bBuf;
    }

    spawnFilteredNoise({ startTime, duration, filterType, cutoffHz, q = 1.4, peakGain = 0.25, attackSec = 0.001 }) {
      if (!this.ctx || !this.noiseBuffer || !this.masterGain) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(Math.max(40, Math.min(18000, cutoffHz)), startTime);
      filter.Q.setValueAtTime(q, startTime);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peakGain, startTime + attackSec);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      src.connect(filter);
      filter.connect(g);
      g.connect(this.masterGain);
      src.start(startTime, 0, Math.min(0.115, duration + 0.008));
      src.stop(startTime + duration + 0.008);
    }

    playKalimbaNote(keyKind = 'alpha', jitter = 1.0) {
      const now = this.ctx.currentTime;
      const rawFreq = keyKind === 'space'
        ? KALIMBA_CHORD_NOTES[Math.floor(this.melodyStep / 6) * 6] * 0.5
        : KALIMBA_CHORD_NOTES[this.melodyStep % KALIMBA_CHORD_NOTES.length];
      const baseFreq = rawFreq * (0.992 + (jitter - 0.96) * 0.2);
      this.melodyStep = (this.melodyStep + 1) % KALIMBA_CHORD_NOTES.length;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const tineGain = this.ctx.createGain();
      const mainGain = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(baseFreq, now);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(baseFreq * 2.98, now);

      tineGain.gain.setValueAtTime(0.11, now);
      tineGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.055);

      mainGain.gain.setValueAtTime(0.001, now);
      mainGain.gain.linearRampToValueAtTime(0.28, now + 0.006);
      mainGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);

      osc2.connect(tineGain);
      tineGain.connect(mainGain);
      osc1.connect(mainGain);
      mainGain.connect(this.masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.44);
      osc2.stop(now + 0.065);
    }

    playCarriageBell() {
      if (!this.ensureCtx() || !this.bellBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.bellBuffer;
      src.playbackRate.value = 0.99 + Math.random() * 0.02;
      src.connect(this.masterGain);
      src.start(this.ctx.currentTime);
    }

    playKeyUp() {
      if (!this.ensureCtx()) return;
      const prof = normalizeSwitchProfileId(this.profile);
      if (prof === 'mute' || prof === 'kalimba' || prof === 'bubble' || prof === 'retro_8bit' || prof === 'topre') {
        return;
      }
      const now = this.ctx.currentTime;
      const jitter = 0.96 + Math.random() * 0.08;
      const cutoff = prof === 'clicky_blue' ? 3200 : prof === 'typewriter' ? 2400 : prof === 'thock' ? 780 : 1250;
      this.spawnFilteredNoise({
        startTime: now,
        duration: 0.016,
        filterType: prof === 'clicky_blue' ? 'highpass' : 'bandpass',
        cutoffHz: cutoff * jitter,
        q: 1.8,
        peakGain: prof === 'clicky_blue' ? 0.08 : 0.055,
        attackSec: 0.0008
      });
    }

    playKeystroke(keyKind = 'alpha', isError = false, triggerBell = false) {
      const prof = normalizeSwitchProfileId(this.profile);
      if (prof === 'mute') return;
      if (!this.ensureCtx()) return;

      const now = this.ctx.currentTime;
      const normKind = (keyKind === 'space' || keyKind === 'enter' || keyKind === 'backspace') ? keyKind : 'alpha';
      const keyScale = normKind === 'space' ? 0.78 : normKind === 'enter' ? 0.85 : normKind === 'backspace' ? 0.91 : 1.0;
      // Organic ±4% random pitch jitter per switch actuation
      const jitter = 0.96 + Math.random() * 0.08;
      const errInflect = isError ? 0.94 : 1.0;
      const pitch = keyScale * jitter * errInflect;

      if (prof === 'bubble') {
        // Bubble Pop ASMR: pure upward sine pitch sweep (~320Hz -> ~980Hz in 45ms) + rounded water-droplet resonance, ZERO metallic click
        const popOsc = this.ctx.createOscillator();
        const popGain = this.ctx.createGain();
        popOsc.type = 'sine';
        popOsc.frequency.setValueAtTime(320 * pitch, now);
        popOsc.frequency.exponentialRampToValueAtTime(980 * pitch, now + 0.045);

        popGain.gain.setValueAtTime(0.0001, now);
        popGain.gain.linearRampToValueAtTime(0.44, now + 0.011);
        popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.056);

        const dropOsc = this.ctx.createOscillator();
        const dropFilter = this.ctx.createBiquadFilter();
        const dropGain = this.ctx.createGain();
        dropOsc.type = 'sine';
        dropOsc.frequency.setValueAtTime(560 * pitch, now + 0.004);
        dropOsc.frequency.exponentialRampToValueAtTime(1460 * pitch, now + 0.048);
        dropFilter.type = 'bandpass';
        dropFilter.frequency.setValueAtTime(1140 * pitch, now);
        dropFilter.Q.setValueAtTime(6.2, now);

        dropGain.gain.setValueAtTime(0.0001, now + 0.004);
        dropGain.gain.linearRampToValueAtTime(0.24, now + 0.018);
        dropGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.064);

        popOsc.connect(popGain);
        popGain.connect(this.masterGain);
        dropOsc.connect(dropFilter);
        dropFilter.connect(dropGain);
        dropGain.connect(this.masterGain);

        popOsc.start(now);
        popOsc.stop(now + 0.06);
        dropOsc.start(now + 0.004);
        dropOsc.stop(now + 0.068);
        return;
      }

      if (prof === 'clicky_blue') {
        // Cherry MX Blue (Clicky): 2 distinct phases — crisp ~4200Hz high-pass click jacket + ~1400Hz square/triangle body
        this.spawnFilteredNoise({
          startTime: now,
          duration: 0.012,
          filterType: 'highpass',
          cutoffHz: 4200 * jitter,
          q: 3.1,
          peakGain: 0.36,
          attackSec: 0.0005
        });

        const jacketOsc = this.ctx.createOscillator();
        const jacketGain = this.ctx.createGain();
        jacketOsc.type = 'triangle';
        jacketOsc.frequency.setValueAtTime(4150 * pitch, now);
        jacketOsc.frequency.exponentialRampToValueAtTime(2750 * pitch, now + 0.011);
        jacketGain.gain.setValueAtTime(0.22, now);
        jacketGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.013);
        jacketOsc.connect(jacketGain);
        jacketGain.connect(this.masterGain);
        jacketOsc.start(now);
        jacketOsc.stop(now + 0.015);

        const t2 = now + 0.0046;
        const bodyOsc = this.ctx.createOscillator();
        const bodyFilter = this.ctx.createBiquadFilter();
        const bodyGain = this.ctx.createGain();
        bodyOsc.type = 'square';
        bodyOsc.frequency.setValueAtTime(1420 * pitch, t2);
        bodyOsc.frequency.exponentialRampToValueAtTime(690 * pitch, t2 + 0.026);
        bodyFilter.type = 'bandpass';
        bodyFilter.frequency.setValueAtTime(1480 * pitch, t2);
        bodyFilter.Q.setValueAtTime(1.85, t2);
        bodyGain.gain.setValueAtTime(0.0001, t2);
        bodyGain.gain.linearRampToValueAtTime(0.25, t2 + 0.0018);
        bodyGain.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.030);

        bodyOsc.connect(bodyFilter);
        bodyFilter.connect(bodyGain);
        bodyGain.connect(this.masterGain);
        bodyOsc.start(t2);
        bodyOsc.stop(t2 + 0.034);
        return;
      }

      if (prof === 'thock') {
        // Holy Panda (Creamy Thock): deep PE-foam lowpass cavity thud (175Hz -> 88Hz) + warm 620Hz lowpass stem
        this.spawnFilteredNoise({
          startTime: now,
          duration: 0.028,
          filterType: 'lowpass',
          cutoffHz: 620 * pitch,
          q: 2.4,
          peakGain: 0.34,
          attackSec: 0.0012
        });

        const subOsc = this.ctx.createOscillator();
        const subGain = this.ctx.createGain();
        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(182 * pitch, now);
        subOsc.frequency.exponentialRampToValueAtTime(86 * pitch, now + 0.066);
        subGain.gain.setValueAtTime(0.0001, now);
        subGain.gain.linearRampToValueAtTime(normKind === 'space' ? 0.50 : 0.42, now + 0.0025);
        subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.072);

        const woodOsc = this.ctx.createOscillator();
        const woodFilter = this.ctx.createBiquadFilter();
        const woodGain = this.ctx.createGain();
        woodOsc.type = 'triangle';
        woodOsc.frequency.setValueAtTime(310 * pitch, now);
        woodOsc.frequency.exponentialRampToValueAtTime(145 * pitch, now + 0.042);
        woodFilter.type = 'lowpass';
        woodFilter.frequency.setValueAtTime(680 * pitch, now);
        woodGain.gain.setValueAtTime(0.22, now);
        woodGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.046);

        subOsc.connect(subGain);
        subGain.connect(this.masterGain);
        woodOsc.connect(woodFilter);
        woodFilter.connect(woodGain);
        woodGain.connect(this.masterGain);

        subOsc.start(now);
        subOsc.stop(now + 0.076);
        woodOsc.start(now);
        woodOsc.stop(now + 0.05);
        return;
      }

      if (prof === 'soft_tactile') {
        // Mechanical Brown / Soft Tactile: gentle mid-bandpass (1120Hz) tactile bump + balanced 360Hz -> 180Hz triangle body
        this.spawnFilteredNoise({
          startTime: now,
          duration: 0.020,
          filterType: 'bandpass',
          cutoffHz: 1150 * pitch,
          q: 1.9,
          peakGain: 0.24,
          attackSec: 0.001
        });

        const bumpOsc = this.ctx.createOscillator();
        const bumpFilter = this.ctx.createBiquadFilter();
        const bumpGain = this.ctx.createGain();
        bumpOsc.type = 'triangle';
        bumpOsc.frequency.setValueAtTime(380 * pitch, now);
        bumpOsc.frequency.exponentialRampToValueAtTime(182 * pitch, now + 0.038);
        bumpFilter.type = 'lowpass';
        bumpFilter.frequency.setValueAtTime(1350 * pitch, now);
        bumpGain.gain.setValueAtTime(0.0001, now);
        bumpGain.gain.linearRampToValueAtTime(0.30, now + 0.002);
        bumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.044);

        bumpOsc.connect(bumpFilter);
        bumpFilter.connect(bumpGain);
        bumpGain.connect(this.masterGain);
        bumpOsc.start(now);
        bumpOsc.stop(now + 0.048);
        return;
      }

      if (prof === 'topre') {
        // Topre Raindrop / Smooth Linear: velvety rubber-dome collapse (265Hz -> 128Hz sine) + ultra-soft 430Hz lowpass cushion
        this.spawnFilteredNoise({
          startTime: now,
          duration: 0.032,
          filterType: 'lowpass',
          cutoffHz: 430 * pitch,
          q: 1.1,
          peakGain: 0.22,
          attackSec: 0.0025
        });

        const domeOsc = this.ctx.createOscillator();
        const domeGain = this.ctx.createGain();
        domeOsc.type = 'sine';
        domeOsc.frequency.setValueAtTime(268 * pitch, now);
        domeOsc.frequency.exponentialRampToValueAtTime(128 * pitch, now + 0.054);
        domeGain.gain.setValueAtTime(0.0001, now);
        domeGain.gain.linearRampToValueAtTime(0.38, now + 0.004);
        domeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.060);

        domeOsc.connect(domeGain);
        domeGain.connect(this.masterGain);
        domeOsc.start(now);
        domeOsc.stop(now + 0.064);
        return;
      }

      if (prof === 'typewriter') {
        // Vintage Typewriter: heavy steel typebar strike (2550Hz bandpass hammer + metallic ring + platen thump) + brass bell
        this.spawnFilteredNoise({
          startTime: now,
          duration: 0.022,
          filterType: 'bandpass',
          cutoffHz: 2550 * jitter,
          q: 2.7,
          peakGain: 0.42,
          attackSec: 0.0005
        });

        const ringOsc = this.ctx.createOscillator();
        const ringFilter = this.ctx.createBiquadFilter();
        const ringGain = this.ctx.createGain();
        ringOsc.type = 'sawtooth';
        ringOsc.frequency.setValueAtTime(1880 * pitch, now);
        ringOsc.frequency.exponentialRampToValueAtTime(860 * pitch, now + 0.030);
        ringFilter.type = 'bandpass';
        ringFilter.frequency.setValueAtTime(1950 * pitch, now);
        ringFilter.Q.setValueAtTime(2.4, now);
        ringGain.gain.setValueAtTime(0.24, now);
        ringGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.034);

        const platenOsc = this.ctx.createOscillator();
        const platenGain = this.ctx.createGain();
        platenOsc.type = 'triangle';
        platenOsc.frequency.setValueAtTime(162 * pitch, now);
        platenOsc.frequency.exponentialRampToValueAtTime(92 * pitch, now + 0.045);
        platenGain.gain.setValueAtTime(0.32, now);
        platenGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);

        ringOsc.connect(ringFilter);
        ringFilter.connect(ringGain);
        ringGain.connect(this.masterGain);
        platenOsc.connect(platenGain);
        platenGain.connect(this.masterGain);

        ringOsc.start(now);
        ringOsc.stop(now + 0.038);
        platenOsc.start(now);
        platenOsc.stop(now + 0.052);

        if (triggerBell || normKind === 'enter') {
          this.playCarriageBell();
        }
        return;
      }

      if (prof === 'kalimba') {
        this.playKalimbaNote(normKind, jitter);
        return;
      }

      if (prof === 'retro_8bit') {
        // 8-Bit Retro Arcade: classic chiptune square wave blip
        const base8 = normKind === 'space' ? 329.63 : normKind === 'enter' ? 659.25 : normKind === 'backspace' ? 392.0 : 523.25;
        const osc = this.ctx.createOscillator();
        const lp = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(base8 * jitter * errInflect, now);
        if (normKind === 'enter') {
          osc.frequency.setValueAtTime(783.99 * jitter, now + 0.028);
        }
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(3800, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.20, now + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.062);

        osc.connect(lp);
        lp.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.066);
      }
    }

    playSwitchPreview() {
      const prof = normalizeSwitchProfileId(this.profile);
      if (prof === 'mute') return;
      this.playKeystroke('alpha', false, prof === 'typewriter');
    }

    playCompletionChime() {
      if (!this.ensureCtx()) return;
      const now = this.ctx.currentTime;
      const is8Bit = normalizeSwitchProfileId(this.profile) === 'retro_8bit';
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = is8Bit ? 'square' : 'sine';
        osc.frequency.value = freq;
        const t = now + idx * 0.065;
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(is8Bit ? 0.08 : 0.14, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.38);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.4);
      });
    }
  }

  /* ============================================================================
   * 5. SAFE DOM BUILDER (STRICT BOOLEAN PROPERTY HANDLING)
   * ============================================================================ */
  const __TELE_BOOL_PROPS = {
    disabled: 'disabled', checked: 'checked', selected: 'selected',
    readonly: 'readOnly', readOnly: 'readOnly', multiple: 'multiple',
    required: 'required', hidden: 'hidden', autofocus: 'autofocus',
    open: 'open', novalidate: 'noValidate', noValidate: 'noValidate'
  };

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

  function normalizeTypingWordForLang(rawWord, lang = 'en') {
    let w = String(rawWord || '').trim();
    if (!w) return '';
    if (lang === 'ja' || lang === 'zh' || lang === 'ko') {
      w = w.replace(/\s*\([^)]*\)/g, '').trim() || w;
    }
    return w;
  }

  function isTypingCharEquivalent(typed, expected) {
    if (typed === expected) return true;
    if (!typed || !expected) return false;
    const map = {
      '。': '.', '.': '。',
      '，': ',', ',': '，',
      '、': ',',
      '！': '!', '!': '！',
      '？': '?', '?': '？',
      '：': ':', ':': '：',
      '；': ';', ';': '；',
      '　': ' ', ' ': '　',
      'ー': '-', '-': 'ー',
      '’': "'", "'": '’',
      '“': '"', '”': '"', '„': '"'
    };
    return map[typed] === expected || (expected === '、' && typed === ',') || (expected === '-' && typed === 'ー');
  }

  function charToPhysicalKeyInfo(ch, lang = 'en') {
    if (!ch) return { code: '', shift: false };
    if (ch === ' ' || ch === '　') return { code: 'Space', shift: false };

    if (lang === 'de') {
      if (ch === 'z') return { code: 'KeyY', shift: false };
      if (ch === 'Z') return { code: 'KeyY', shift: true };
      if (ch === 'y') return { code: 'KeyZ', shift: false };
      if (ch === 'Y') return { code: 'KeyZ', shift: true };
      if (ch === 'ü') return { code: 'BracketLeft', shift: false };
      if (ch === 'Ü') return { code: 'BracketLeft', shift: true };
      if (ch === 'ö') return { code: 'Semicolon', shift: false };
      if (ch === 'Ö') return { code: 'Semicolon', shift: true };
      if (ch === 'ä') return { code: 'Quote', shift: false };
      if (ch === 'Ä') return { code: 'Quote', shift: true };
      if (ch === 'ß') return { code: 'Minus', shift: false };
    }

    const upper = ch.toUpperCase();
    if (upper >= 'A' && upper <= 'Z') {
      return { code: `Key${upper}`, shift: ch === upper && ch !== ch.toLowerCase() };
    }
    if (ch >= '0' && ch <= '9') return { code: `Digit${ch}`, shift: false };
    const punct = {
      ',': 'Comma', '，': 'Comma', '、': 'Comma',
      '.': 'Period', '。': 'Period',
      ';': 'Semicolon', '；': 'Semicolon', ':': 'Semicolon',
      "'": 'Quote', '"': 'Quote',
      '-': 'Minus', 'ー': 'Minus',
      '=': 'Equal',
      '/': 'Slash', '?': 'Slash', '？': 'Slash',
      '!': 'Digit1', '！': 'Digit1',
      '[': 'BracketLeft', ']': 'BracketRight'
    };
    return { code: punct[ch] || '', shift: ch === '?' || ch === '!' || ch === ':' || ch === '"' };
  }

  function derivePhraseChunk(word, sentence, lang = 'en') {
    const w = normalizeTypingWordForLang(word, lang);
    const sent = String(sentence || '').replace(/[.,!?;:"()。！？，、]/g, ' ').trim();
    if (lang === 'zh' || lang === 'ja') {
      const cleanSent = String(sentence || '').replace(/[。！？，、\s]/g, '');
      const idx = cleanSent.indexOf(w);
      if (idx >= 0) {
        const start = Math.max(0, idx - 2);
        const end = Math.min(cleanSent.length, idx + w.length + 3);
        return cleanSent.slice(start, end);
      }
      return lang === 'zh' ? `运用${w}` : `${w}をつかう`;
    }
    if (!sent) {
      if (lang === 'ko') return `${w} 연습`;
      if (lang === 'de') return `${w} im Alltag`;
      return `practice ${w}`;
    }
    const tokens = sent.split(/\s+/).filter(Boolean);
    if (w.includes(' ')) return w;
    const pos = tokens.findIndex((t) => t.toLowerCase().includes(w.toLowerCase()));
    if (pos >= 0) {
      const start = Math.max(0, pos - 1);
      const end = Math.min(tokens.length, start + 3);
      return tokens.slice(start, end).join(' ');
    }
    if (lang === 'ko') return `매일 ${w} 연습`;
    if (lang === 'de') return `${w} sicher nutzen`;
    return `apply ${w} daily`;
  }

  /* ============================================================================
   * 6. MAIN TYPING STUDIO CONTROLLER
   * ============================================================================ */
  function createTypingStudioController({ getVocabList, getUserProfile, getDeskConfig, onRewardEarned }) {
    const synth = new StudioSwitchSoundEngine();
    let container = null;
    let mounted = false;

    const st = {
      source: 'vocab',
      sprintMode: 'expansion', // expansion | zen | time_15 | time_30 | time_60 | words_25 | words_50
      showViHints: true,
      showFingerZones: true,
      soundProfile: 'thock',
      soundVolume: 0.78,
      directAssistInput: true, // Built-in Hangul assembler / Pinyin guided / Romaji guided / DE umlaut shorthand
      showZhuyinSub: false,
      shiftHeld: false,
      targetText: '',
      segmentHints: [],
      jaRomajiMap: [],
      cursor: 0,
      subBuffer: '',      // Active phonetic/Jamo buffer for current target char (KO/JA/ZH/DE)
      koJamoStrokes: [],  // Current typed Jamo strokes for Hangul syllable
      startedAt: 0,
      timeLeftSec: 30,
      timerId: null,
      finished: false,
      // Strict IME-safe accuracy counters (never penalized by intermediate composition strokes)
      attemptedUnits: 0,
      correctUnits: 0,
      correctStrokeEq: 0, // Equivalent keystrokes for fair multilingual WPM
      combo: 0,
      maxCombo: 0,
      liveWpm: 0,
      isBlazeActive: false,
      expansionRoundSeed: 0,
      renderedKbLang: ''
    };

    let soundSelectEl = null;
    let volSliderEl = null;
    let volPctLblEl = null;
    let lastPhysicalKeydownAt = 0;

    function applySavedTypingPrefs(parsed) {
      if (!parsed || typeof parsed !== 'object') return;
      if (parsed.soundProfile) {
        const normProf = normalizeSwitchProfileId(parsed.soundProfile);
        st.soundProfile = normProf;
        synth.setProfile(normProf);
        if (soundSelectEl && soundSelectEl.value !== normProf) {
          soundSelectEl.value = normProf;
        }
      }
      if (typeof parsed.soundVolume === 'number' && Number.isFinite(parsed.soundVolume)) {
        st.soundVolume = Math.max(0, Math.min(1, parsed.soundVolume));
        synth.setVolume(st.soundVolume);
        const pct = Math.round(st.soundVolume * 100);
        if (volSliderEl) volSliderEl.value = String(pct);
        if (volPctLblEl) volPctLblEl.textContent = `${pct}%`;
      }
      if (typeof parsed.showFingerZones === 'boolean') st.showFingerZones = parsed.showFingerZones;
      if (typeof parsed.directAssistInput === 'boolean') st.directAssistInput = parsed.directAssistInput;
      if (typeof parsed.showZhuyinSub === 'boolean') st.showZhuyinSub = parsed.showZhuyinSub;
    }

    try {
      const savedRaw = localStorage.getItem('teleTypingStudioPrefsV2');
      if (savedRaw) applySavedTypingPrefs(JSON.parse(savedRaw));
    } catch {}

    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.get(['teleTypingStudioPrefsV2'], (res) => {
          void chrome.runtime?.lastError;
          if (res?.teleTypingStudioPrefsV2) {
            applySavedTypingPrefs(res.teleTypingStudioPrefsV2);
          }
        });
        chrome.storage.onChanged?.addListener?.((changes, area) => {
          if (area === 'local' && changes.teleTypingStudioPrefsV2?.newValue) {
            applySavedTypingPrefs(changes.teleTypingStudioPrefsV2.newValue);
          }
        });
      }
    } catch {}

    function persistPrefs() {
      const payload = {
        soundProfile: st.soundProfile,
        soundVolume: st.soundVolume,
        showFingerZones: st.showFingerZones,
        directAssistInput: st.directAssistInput,
        showZhuyinSub: st.showZhuyinSub
      };
      try {
        localStorage.setItem('teleTypingStudioPrefsV2', JSON.stringify(payload));
      } catch {}
      try {
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          chrome.storage.local.set({ teleTypingStudioPrefsV2: payload });
        }
      } catch {}
    }

    let charSpans = [];
    let rubySubSpans = [];
    let caretEl = null;
    let composePillEl = null;
    let tapeBoxEl = null;
    let hiddenInputEl = null;
    let hintBarEl = null;
    let phoneticGuideBarEl = null;
    let expansionStepperEl = null;
    let wpmValEl = null;
    let accValEl = null;
    let timerValEl = null;
    let comboValEl = null;
    let mascotStageEl = null;
    let mascotCaptionEl = null;
    let summaryOverlayEl = null;
    let kbBoardEl = null;
    let kbHeaderBarEl = null;
    const keycapMap = new Map();

    function getActiveLang() {
      const profile = typeof getUserProfile === 'function' ? getUserProfile() : {};
      return root.TeleCore?.LearningTracks?.normalizeLanguageId?.(profile?.studyLanguage || 'en') || 'en';
    }

    function getLangMeta() {
      const lang = getActiveLang();
      return root.TeleCore?.LearningTracks?.getLanguageMeta?.(lang) || { id: lang, nameVi: 'Tiếng Anh', ttsLang: 'en-US' };
    }

    function buildFallbackSentenceForWord(word, lang = 'en') {
      if (lang === 'zh') return `我们在日常交流中经常用${word}来清楚地表达想法。`;
      if (lang === 'ko') return `일상 대화에서 ${word} 표현을 자주 사용하면 실력이 빨리 늡니다.`;
      if (lang === 'de') return `Im Alltag nutzen wir ${word}, um unsere Gedanken klar auszudrücken.`;
      if (lang === 'ja') return `${word}をつかってまいにちすこしずつにほんごをはなしましょう。`;
      return `We often use ${word} to communicate clearly in real situations.`;
    }

    function countTypingUnits(str, lang = 'en') {
      if (lang === 'zh' || lang === 'ja') return Math.max(1, Math.ceil(String(str || '').replace(/\s+/g, '').length / 2));
      return String(str || '').trim().split(/\s+/).filter(Boolean).length;
    }

    function buildPassagePool() {
      const activeLang = getActiveLang();
      const rawVocab = typeof getVocabList === 'function' ? getVocabList() : [];
      const vocab = rawVocab.filter((v) => (v.lang || 'en') === activeLang);
      const vocabWordSet = new Set(vocab.map((v) => String(v.word || '').toLowerCase()));
      const profile = typeof getUserProfile === 'function' ? getUserProfile() : {};
      const rawWeak = root.TeleCore?.Adaptive?.getTopWeakWords ? root.TeleCore.Adaptive.getTopWeakWords(profile, 20) : [];
      const weakWords = rawWeak.filter((w) => {
        if (w.lang) return w.lang === activeLang;
        return vocabWordSet.has(String(w.word || '').toLowerCase());
      });
      const quotesPool = CURATED_LITERATURE_QUOTES_BY_LANG[activeLang] || CURATED_LITERATURE_QUOTES_BY_LANG.en;
      const zenPool = ZEN_PASSAGES_BY_LANG[activeLang] || ZEN_PASSAGES_BY_LANG.en;
      const endPunct = (activeLang === 'zh' || activeLang === 'ja') ? '。' : '.';
      const isCjk = activeLang === 'zh' || activeLang === 'ja';

      // Untimed Zen Free-Typing Mode
      if (st.sprintMode === 'zen') {
        const z = zenPool[st.expansionRoundSeed % zenPool.length];
        st.targetText = z.text.trim();
        st.segmentHints = [{
          startIdx: 0,
          endIdx: st.targetText.length,
          labelVi: z.kanjiNote ? `${z.kanjiNote} — ${z.vi}` : z.vi,
          stageNum: 0
        }];
        st.jaRomajiMap = activeLang === 'ja' ? buildJapaneseRomajiTokens(st.targetText) : [];
        return;
      }

      if (st.sprintMode === 'expansion') {
        let baseItem = null;
        if (st.source === 'weak' && weakWords.length > 0 && activeLang !== 'ja') {
          const item = weakWords[st.expansionRoundSeed % weakWords.length];
          const wClean = normalizeTypingWordForLang(item.word, activeLang);
          const validCtx = item.context && (isCjk ? item.context.length >= 8 : item.context.split(/\s+/).length >= 5);
          baseItem = {
            word: wClean,
            vi: item.translation || 'Từ cần củng cố',
            sentence: validCtx ? item.context : buildFallbackSentenceForWord(wClean, activeLang)
          };
        } else if (vocab.length > 0 && (st.source === 'vocab' || st.source === 'video') && (activeLang !== 'ja' || /^[\u3040-\u30ffー、。\s]+$/.test(vocab[st.expansionRoundSeed % vocab.length]?.word || ''))) {
          const item = vocab[st.expansionRoundSeed % vocab.length];
          const wClean = normalizeTypingWordForLang(item.word, activeLang);
          const validCtx = item.context && (isCjk ? item.context.length >= 8 : item.context.split(/\s+/).length >= 5) && item.context.toLowerCase() !== wClean.toLowerCase();
          baseItem = {
            word: wClean,
            vi: item.translation || '',
            sentence: validCtx ? item.context : buildFallbackSentenceForWord(wClean, activeLang)
          };
        } else {
          const q = quotesPool[st.expansionRoundSeed % quotesPool.length];
          baseItem = {
            word: q.word,
            phrase: q.phrase,
            sentence: q.text,
            vi: q.kanjiNote ? `${q.kanjiNote} • ${q.vi}` : q.vi
          };
        }
        const cleanWord = normalizeTypingWordForLang(baseItem.word, activeLang) || quotesPool[0].word;
        const cleanPhrase = baseItem.phrase || derivePhraseChunk(cleanWord, baseItem.sentence, activeLang);
        const cleanSent = /[.!?。！？]$/.test(baseItem.sentence.trim()) ? baseItem.sentence.trim() : `${baseItem.sentence.trim()}${endPunct}`;
        const stages = [
          { stageNum: 1, text: cleanWord, labelVi: `[Bậc 1 · Từ đơn] ${cleanWord} → ${baseItem.vi}` },
          { stageNum: 2, text: cleanPhrase, labelVi: `[Bậc 2 · Cụm từ] ${cleanPhrase} (${baseItem.vi})` },
          { stageNum: 3, text: cleanSent, labelVi: `[Bậc 3 · Cả câu hoàn chỉnh] ${baseItem.vi}` }
        ];
        let fullText = '';
        const hints = [];
        stages.forEach((sg) => {
          const startIdx = fullText.length ? fullText.length + 3 : 0;
          fullText = fullText ? `${fullText} · ${sg.text}` : sg.text;
          const endIdx = fullText.length;
          hints.push({ startIdx, endIdx, labelVi: sg.labelVi, stageNum: sg.stageNum });
        });
        st.targetText = fullText;
        st.segmentHints = hints;
        st.jaRomajiMap = activeLang === 'ja' ? buildJapaneseRomajiTokens(st.targetText) : [];
        return;
      }

      const desiredWords = st.sprintMode === 'words_25' ? 25 : st.sprintMode === 'words_50' ? 50 : 48;
      const entries = [];
      if (st.source === 'quotes' || activeLang === 'ja') {
        const pool = [...quotesPool, ...zenPool].sort(() => Math.random() - 0.5);
        for (const q of pool) {
          entries.push({ en: q.text, vi: q.kanjiNote ? `${q.kanjiNote} • ${q.vi}` : q.vi });
          if (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) >= desiredWords) break;
        }
      } else if (st.source === 'weak' && weakWords.length > 0) {
        const shuffled = [...weakWords].sort(() => Math.random() - 0.5);
        while (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) < desiredWords) {
          for (const w of shuffled) {
            const wClean = normalizeTypingWordForLang(w.word, activeLang);
            entries.push({ en: wClean, vi: `${wClean}: ${w.translation || 'Từ cần củng cố'}` });
            if (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) >= desiredWords) break;
          }
        }
      } else if (st.source === 'vocab' && vocab.length > 0) {
        const shuffled = [...vocab].sort(() => Math.random() - 0.5);
        while (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) < desiredWords) {
          for (const v of shuffled) {
            const wClean = normalizeTypingWordForLang(v.word, activeLang);
            entries.push({ en: wClean, vi: `${wClean} → ${v.translation || ''}` });
            if (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) >= desiredWords) break;
          }
        }
      } else if (st.source === 'video') {
        const vidSentences = vocab
          .filter((v) => v.context && (isCjk ? v.context.length >= 6 : v.context.split(/\s+/).length >= 4))
          .map((v) => ({ en: v.context.trim(), vi: `${normalizeTypingWordForLang(v.word, activeLang)} → ${v.translation}` }));
        const catPool = (root.TeleCore?.VideoRecommender?.EXPLORE_VIDEO_CATALOG || [])
          .filter((c) => (c.lang || 'en') === activeLang)
          .map((c) => {
            const phrases = (c.previewPhrases || []).filter(Boolean);
            let line = phrases.join(isCjk ? '，' : ', ');
            if (!line) line = c.title.replace(/—/g, '-');
            else if (activeLang === 'en') line = `${c.title.replace(/—/g, '-')} helps you practice ${phrases.join(', ')}.`;
            else if (!/[.!?。！？]$/.test(line)) line += endPunct;
            return { en: line, vi: c.summaryVi || c.title };
          });
        const pool = [...vidSentences, ...catPool].sort(() => Math.random() - 0.5);
        for (const item of pool) {
          entries.push(item);
          if (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) >= desiredWords) break;
        }
      }

      if (entries.length === 0) {
        const shuffledQuotes = [...quotesPool].sort(() => Math.random() - 0.5);
        for (const q of shuffledQuotes) {
          entries.push({ en: q.text, vi: q.vi });
          if (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) >= desiredWords) break;
        }
      }

      let fullText = '';
      const hints = [];
      let wordCounter = 0;
      for (const seg of entries) {
        if (isCjk) {
          const remChars = Math.max(2, (desiredWords - wordCounter) * 2);
          if (st.sprintMode.startsWith('words_') && wordCounter >= desiredWords) break;
          const chunkStr = st.sprintMode.startsWith('words_') ? seg.en.trim().slice(0, remChars) : seg.en.trim();
          const startIdx = fullText.length ? fullText.length + 1 : 0;
          fullText = fullText ? `${fullText} ${chunkStr}` : chunkStr;
          const endIdx = fullText.length;
          hints.push({ startIdx, endIdx, labelVi: seg.vi, stageNum: 0 });
          wordCounter += countTypingUnits(chunkStr, activeLang);
        } else {
          const words = seg.en.replace(/\s+/g, ' ').trim().split(' ');
          let chunkWords = words;
          if (st.sprintMode.startsWith('words_')) {
            const rem = desiredWords - wordCounter;
            if (rem <= 0) break;
            chunkWords = words.slice(0, rem);
          }
          const chunkStr = chunkWords.join(' ');
          const startIdx = fullText.length ? fullText.length + 1 : 0;
          fullText = fullText ? `${fullText} ${chunkStr}` : chunkStr;
          const endIdx = fullText.length;
          hints.push({ startIdx, endIdx, labelVi: seg.vi, stageNum: 0 });
          wordCounter += chunkWords.length;
        }
      }
      st.targetText = fullText;
      st.segmentHints = hints;
      st.jaRomajiMap = activeLang === 'ja' ? buildJapaneseRomajiTokens(st.targetText) : [];
    }

    /* ==========================================================================
     * 7. DYNAMIC 5-LANGUAGE VIRTUAL KEYBOARD RENDERER & NEXT-KEY HIGHLIGHTER
     * ========================================================================== */
    function renderVirtualKeyboard() {
      if (!kbBoardEl) return;
      const lang = getActiveLang();
      st.renderedKbLang = lang;
      const langSpec = LANG_KEYBOARD_OVERRIDES[lang] || LANG_KEYBOARD_OVERRIDES.en;
      keycapMap.clear();
      kbBoardEl.className = `tele-mech-keyboard lang-${lang} ${st.showFingerZones ? 'zones-on' : ''} ${st.shiftHeld ? 'shift-held' : ''}`;

      if (kbHeaderBarEl) {
        const assistLabels = {
          de: '⌨️ Gõ nhanh ae/oe/ue/ss → ä/ö/ü/ß',
          ko: '🇰🇷 Tự ghép Hangul (Không cần cài IME Hàn)',
          ja: '🇯🇵 Gõ Romaji thông minh (shi/si, chi/ti, tsu/tu)',
          zh: '🇨🇳 Gõ Pinyin dẫn đường + Hỗ trợ IME Hán tự'
        };
        kbHeaderBarEl.replaceChildren(
          el('div', { className: 'tele-kb-lang-badge', text: langSpec.titleBadge }),
          el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
            lang === 'zh'
              ? el('button', {
                  type: 'button',
                  className: `tele-kb-mini-toggle ${st.showZhuyinSub ? 'active' : ''}`,
                  text: st.showZhuyinSub ? 'ㄅㄆㄇ Zhuyin: BẬT' : 'ㄅㄆㄇ Hiện Zhuyin',
                  onClick: () => {
                    st.showZhuyinSub = !st.showZhuyinSub;
                    persistPrefs();
                    renderVirtualKeyboard();
                    updateCaretPosition();
                    hiddenInputEl?.focus();
                  }
                })
              : null,
            assistLabels[lang]
              ? el('button', {
                  type: 'button',
                  className: `tele-kb-mini-toggle ${st.directAssistInput ? 'active' : ''}`,
                  text: `${assistLabels[lang]}: ${st.directAssistInput ? 'BẬT' : 'TẮT'}`,
                  onClick: () => {
                    st.directAssistInput = !st.directAssistInput;
                    st.subBuffer = '';
                    st.koJamoStrokes = [];
                    persistPrefs();
                    renderVirtualKeyboard();
                    updateCaretPosition();
                    hiddenInputEl?.focus();
                  }
                })
              : null
          ])
        );
      }

      const frag = document.createDocumentFragment();
      BASE_60_LAYOUT.forEach((row) => {
        const rowEl = el('div', { className: 'tele-kb-row' });
        row.forEach((keyDef) => {
          const ov = langSpec.keys[keyDef.code] || {};
          const isSpace = keyDef.code === 'Space';
          const mainText = isSpace
            ? langSpec.spaceLabel
            : (st.shiftHeld && (ov.shiftMain || keyDef.shiftLabel)
                ? (ov.shiftMain || keyDef.shiftLabel)
                : (ov.main || keyDef.label));
          const subText = isSpace
            ? ''
            : (lang === 'zh' && st.showZhuyinSub && ov.zhuyin
                ? ov.zhuyin
                : (ov.sub || (ov.shiftMain && !st.shiftHeld ? ov.shiftMain : '')));

          const cap = el('div', {
            className: `tele-keycap zone-${keyDef.zone}${keyDef.home ? ' is-home' : ''}${ov.accent ? ' is-native-accent' : ''}`,
            style: `flex:${keyDef.w};`,
            'data-code': keyDef.code,
            onClick: (ev) => {
              ev.preventDefault();
              handleVirtualKeycapClick(keyDef, ov);
              hiddenInputEl?.focus();
            }
          }, [
            el('span', { className: 'tele-kc-main', text: mainText }),
            subText ? el('small', { className: 'tele-kc-sub', text: subText }) : null,
            keyDef.bump ? el('i', { className: 'tele-home-bump' }) : null
          ]);
          keycapMap.set(keyDef.code, cap);
          rowEl.appendChild(cap);
        });
        frag.appendChild(rowEl);
      });
      kbBoardEl.replaceChildren(frag);
    }

    function handleVirtualKeycapClick(keyDef, ov) {
      const code = keyDef.code;
      if (code === 'ShiftLeft' || code === 'ShiftRight') {
        st.shiftHeld = !st.shiftHeld;
        renderVirtualKeyboard();
        updateCaretPosition();
        return;
      }
      if (code === 'Backspace') {
        handleBackspaceAction();
        return;
      }
      if (code === 'Enter') {
        if (st.finished) {
          st.expansionRoundSeed += 1;
          resetRound();
        } else {
          synth.playKeystroke('enter', false, true);
        }
        return;
      }
      if (code === 'Space') {
        processLogicalInput(' ', 'Space');
        return;
      }
      if (code === 'Tab' || code === 'CapsLock' || code.startsWith('Control') || code.startsWith('Alt')) return;

      const lang = getActiveLang();
      if (lang === 'ko' && st.directAssistInput) {
        const jamo = KEY_TO_KO_JAMO[`${code}:${st.shiftHeld ? 1 : 0}`];
        if (jamo) {
          processKoreanJamoStroke(jamo, code);
          if (st.shiftHeld) { st.shiftHeld = false; renderVirtualKeyboard(); updateCaretPosition(); }
          return;
        }
      }
      const emitted = st.shiftHeld
        ? (ov.shiftEmit || keyDef.shiftLabel || (ov.main || keyDef.label).toUpperCase())
        : (ov.emit || (keyDef.label.length === 1 ? keyDef.label.toLowerCase() : ''));
      if (emitted && emitted.length === 1) {
        processLogicalInput(emitted, code);
        if (st.shiftHeld) { st.shiftHeld = false; renderVirtualKeyboard(); updateCaretPosition(); }
      }
    }

    function resolveNextExpectedGuidance() {
      const lang = getActiveLang();
      if (st.finished || st.cursor >= st.targetText.length) return { codes: [], guideText: '' };
      const expected = st.targetText[st.cursor];

      if (expected === ' ' || expected === '　') {
        return { codes: ['Space'], guideText: '␣ Phím cách (Space)' };
      }

      if (lang === 'ko') {
        const strokes = decomposeHangulToKeystrokes(expected);
        if (strokes.length > 0) {
          const nextIdx = Math.min(st.koJamoStrokes.length, strokes.length - 1);
          const nextJamo = strokes[nextIdx];
          const kInfo = KO_JAMO_TO_KEY[nextJamo];
          const codes = kInfo ? [kInfo.code, ...(kInfo.shift ? ['ShiftLeft'] : [])] : [];
          const seqView = strokes.map((jm, idx) => {
            const ki = KO_JAMO_TO_KEY[jm];
            const qw = ki ? ki.code.replace('Key', '') : '';
            return idx < st.koJamoStrokes.length ? `✓${jm}` : (idx === nextIdx ? `【${jm}${qw ? ` (${ki.shift ? 'Shift+' : ''}${qw})` : ''}】` : `${jm}`);
          }).join(' + ');
          return { codes, guideText: `🇰🇷 Âm tiết 「${expected}」 → Tách nét Jamo: ${seqView}` };
        }
      }

      if (lang === 'ja') {
        const tok = st.jaRomajiMap[st.cursor];
        if (tok && tok.options?.length) {
          const buf = st.subBuffer.toLowerCase();
          const validOpts = tok.options.filter((opt) => opt.startsWith(buf));
          const primaryOpt = validOpts[0] || tok.options[0];
          const nextLetter = primaryOpt[buf.length] || primaryOpt[0];
          const code = nextLetter ? charToPhysicalKeyInfo(nextLetter, 'en').code : '';
          const altStr = tok.options.length > 1 ? ` (hoặc ${tok.options.slice(1).join(' / ')})` : '';
          return {
            codes: code ? [code] : [],
            guideText: `🇯🇵 Kana 「${st.targetText.slice(st.cursor, st.cursor + (tok.spanLen || 1))}」 → Gõ Romaji: ${buf ? `[${buf}]` : ''}${primaryOpt.slice(buf.length).toUpperCase()}${altStr}`
          };
        }
      }

      if (lang === 'zh') {
        const py = lookupHanziPinyin(expected);
        if (py) {
          const targetPlain = py.plain.toLowerCase();
          const buf = st.subBuffer.toLowerCase();
          const nextLetter = targetPlain[buf.length] || targetPlain[0];
          const code = nextLetter ? `Key${nextLetter.toUpperCase()}` : '';
          const vHint = targetPlain.includes('v') ? ' • Nhấn phím V cho âm ü' : '';
          return {
            codes: code ? [code] : [],
            guideText: `🇨🇳 Hán tự 「${expected}」 (${py.marked}) → Gõ Pinyin: ${buf ? `[${buf}]` : ''}${targetPlain.slice(buf.length).toUpperCase()}${vHint}`
          };
        }
      }

      if (lang === 'de') {
        const info = charToPhysicalKeyInfo(expected, 'de');
        const codes = info.code ? [info.code, ...(info.shift ? ['ShiftLeft'] : [])] : [];
        const shorthandMap = { 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'Ä': 'Ae', 'Ö': 'Oe', 'Ü': 'Ue', 'ß': 'ss' };
        const sh = shorthandMap[expected];
        return {
          codes,
          guideText: sh
            ? `🇩🇪 Ký tự bản địa 「${expected}」 → Nhấn phím ${expected.toUpperCase()} trên bàn phím ảo hoặc gõ nhanh "${sh}"`
            : ''
        };
      }

      const info = charToPhysicalKeyInfo(expected, lang);
      return {
        codes: info.code ? [info.code, ...(info.shift ? ['ShiftLeft'] : [])] : [],
        guideText: ''
      };
    }

    function updateCaretPosition() {
      if (!caretEl || !tapeBoxEl || charSpans.length === 0) return;
      if (getActiveLang() !== st.renderedKbLang) {
        renderVirtualKeyboard();
      }
      // Auto-skip stage separator ` · ` in 3-stage Expansion mode
      while (st.sprintMode === 'expansion' && st.cursor < st.targetText.length && (st.targetText[st.cursor] === '·' || (st.cursor > 0 && st.targetText[st.cursor - 1] === '·' && st.targetText[st.cursor] === ' '))) {
        charSpans[st.cursor].className = 'ty-char correct';
        st.cursor += 1;
      }
      // Skip continuation slot of 2-char Japanese digraphs (きゃ, しゃ, etc.)
      while (getActiveLang() === 'ja' && st.cursor < st.targetText.length && st.jaRomajiMap[st.cursor]?.continuation) {
        charSpans[st.cursor].className = 'ty-char correct';
        st.cursor += 1;
      }

      const targetSpan = charSpans[Math.min(st.cursor, charSpans.length - 1)];
      if (!targetSpan) return;
      const x = st.cursor >= charSpans.length
        ? targetSpan.offsetLeft + targetSpan.offsetWidth
        : targetSpan.offsetLeft;
      const y = targetSpan.offsetTop + (targetSpan.offsetHeight - 28) * 0.55;
      caretEl.style.transform = `translate3d(${x}px, ${Math.max(0, y)}px, 0)`;

      // Live composing preview pill right above caret (Hangul Jamo / Pinyin / Romaji)
      if (composePillEl) {
        const previewStr = st.koJamoStrokes.length > 0
          ? composeHangulPreviewFromJamos(st.koJamoStrokes)
          : st.subBuffer;
        if (previewStr) {
          composePillEl.textContent = previewStr;
          composePillEl.classList.remove('hidden');
          composePillEl.style.transform = `translate3d(${x}px, ${Math.max(0, y - 26)}px, 0)`;
        } else {
          composePillEl.classList.add('hidden');
        }
      }

      if (y > tapeBoxEl.scrollTop + 95) {
        tapeBoxEl.scrollTop = y - 42;
      } else if (st.cursor === 0) {
        tapeBoxEl.scrollTop = 0;
      }

      keycapMap.forEach((node) => node.classList.remove('next-expected'));
      const guidance = resolveNextExpectedGuidance();
      guidance.codes.forEach((c) => {
        if (keycapMap.has(c)) keycapMap.get(c).classList.add('next-expected');
      });

      if (phoneticGuideBarEl) {
        if (guidance.guideText) {
          phoneticGuideBarEl.textContent = guidance.guideText;
          phoneticGuideBarEl.classList.remove('hidden');
        } else {
          phoneticGuideBarEl.classList.add('hidden');
        }
      }

      const activeSeg = st.segmentHints.find((h) => st.cursor >= h.startIdx && st.cursor <= h.endIdx) || st.segmentHints[0];
      if (expansionStepperEl) {
        if (st.sprintMode !== 'expansion') {
          expansionStepperEl.classList.add('hidden');
        } else {
          expansionStepperEl.classList.remove('hidden');
          const curStage = activeSeg?.stageNum || 1;
          expansionStepperEl.replaceChildren(
            ...[
              [1, '1. Từ đơn'],
              [2, '2. Cụm từ (Collocation)'],
              [3, '3. Cả câu hoàn chỉnh']
            ].map(([n, lbl]) =>
              el('span', {
                className: `pill-badge ${curStage === n ? 'emerald' : curStage > n ? 'teal' : ''}`,
                style: `padding:4px 11px;font-size:12px;opacity:${curStage >= n ? '1' : '0.55'};`,
                text: `${curStage > n ? '✓ ' : ''}${lbl}`
              })
            )
          );
        }
      }

      if (hintBarEl) {
        if (!st.showViHints) {
          hintBarEl.textContent = '💡 Đang ẩn gợi ý nghĩa Tiếng Việt để rèn tập trung tối đa';
        } else {
          hintBarEl.textContent = activeSeg ? `💡 ${activeSeg.labelVi}` : '';
        }
      }
    }

    function updateMascotComboMood(forceVariant = null) {
      if (!mascotStageEl || !root.TeleCore?.Mascot?.mountMascot) return;
      const shouldBlaze = forceVariant ? forceVariant === 'blaze' : (st.liveWpm >= 50 || st.combo >= 28);
      const justEvolvedToBlaze = shouldBlaze && !st.isBlazeActive && forceVariant !== 'puff';
      if (shouldBlaze !== st.isBlazeActive || mascotStageEl.childNodes.length === 0) {
        st.isBlazeActive = shouldBlaze;
        const desk = typeof getDeskConfig === 'function' ? getDeskConfig() : {};
        root.TeleCore.Mascot.mountMascot(mascotStageEl, {
          variant: shouldBlaze ? 'blaze' : 'puff',
          outfit: desk?.mascotOutfit || 'none',
          size: 62,
          eyeFollow: true,
          bounceOnClick: true
        });
        root.TeleCore.Mascot.triggerSquishBounce(mascotStageEl.firstChild, shouldBlaze, false);
        if (justEvolvedToBlaze) {
          root.TeleCore.Mascot?.triggerEvolutionBurst?.(mascotStageEl);
        }
        if (shouldBlaze) {
          root.TeleCore?.Storage?.safeSendMessage?.({ type: 'SET_TOOLBAR_MASCOT', variant: 'blaze' });
        }
      }
      root.TeleCore.Mascot?.setComboTempo?.(mascotStageEl, st.combo, st.liveWpm);
      if (mascotCaptionEl) {
        mascotCaptionEl.textContent = st.isBlazeActive
          ? `🔥 BLAZE EVOLUTION (${st.liveWpm} WPM • ${st.combo}x)! Ngón tay bốc lửa!`
          : (st.sprintMode === 'zen'
              ? `🍃 Puff đồng hành Zen (${st.liveWpm} WPM) • Thả lỏng & tận hưởng âm phím!`
              : `☁️ Puff đang cổ vũ • Đạt 50 WPM để tiến hóa Blaze!`);
      }
    }

    function computeLiveMetrics() {
      const elapsedMin = st.startedAt ? Math.max(0.025, (Date.now() - st.startedAt) / 60000) : 0;
      st.liveWpm = elapsedMin > 0 && st.correctStrokeEq > 0
        ? Math.round((st.correctStrokeEq / 5) / elapsedMin)
        : 0;
      // Clean 100%-start accuracy formula: never drops to 2% on first char or during IME composition
      const acc = st.attemptedUnits > 0
        ? Math.max(0, Math.min(100, Math.round((st.correctUnits / st.attemptedUnits) * 100)))
        : 100;
      if (wpmValEl) wpmValEl.textContent = String(st.liveWpm);
      if (accValEl) accValEl.textContent = `${acc}%`;
      if (comboValEl) comboValEl.textContent = `${st.combo}x`;
      updateMascotComboMood();
      return { wpm: st.liveWpm, acc };
    }

    function finishSprint() {
      if (st.finished) return;
      st.finished = true;
      clearInterval(st.timerId);
      st.timerId = null;
      const { wpm, acc } = computeLiveMetrics();
      synth.playCompletionChime();

      // Record real study activity for Strict Daily Streak (Item 16)
      root.TeleCore?.StreakEngine?.recordRealStudyActivity?.('typing_sprint').catch?.(() => {});

      if (st.sprintMode === 'expansion') {
        const lastSeg = st.segmentHints[st.segmentHints.length - 1];
        if (lastSeg) {
          const sentOnly = st.targetText.slice(lastSeg.startIdx).trim();
          root.TeleCore?.VoiceStudio?.speak?.(sentOnly, { lang: getLangMeta().ttsLang || 'en-US', rate: 0.96, allowHumanDictWord: false });
        }
      }
      const xpBonus = Math.max(14, Math.min(70, Math.round(wpm * 0.58)));
      root.TeleCore?.Storage?.safeSendMessage?.({
        type: 'RECORD_LEARNING_OUTCOME',
        isCorrect: acc >= 85,
        skill: 'reflex',
        source: 'typing_studio',
        bonusXp: xpBonus,
        typingWpm: wpm
      }).then((res) => {
        if (typeof onRewardEarned === 'function' && res?.profile) {
          onRewardEarned(res.profile);
        }
      });

      if (summaryOverlayEl) {
        summaryOverlayEl.classList.remove('hidden');
        const kickerText = st.sprintMode === 'zen'
          ? '🍃 HOÀN THÀNH PHIÊN GÕ TỰ DO ZEN'
          : st.sprintMode === 'expansion'
            ? '📈 HOÀN THÀNH 3 BẬC GÕ MỞ RỘNG'
            : (wpm >= 50 ? '🔥 BLAZE SPRINT MASTERED' : '✨ SPRINT COMPLETED');
        summaryOverlayEl.replaceChildren(
          el('div', { className: 'tele-typing-summary-card' }, [
            el('span', { className: 'tele-card-kicker', text: kickerText }),
            el('h3', { text: `${wpm} WPM • Độ chính xác ${acc}%` }),
            el('p', { className: 'section-sub', text: `Combo dài nhất: ${st.maxCombo}x • Đã cộng +${xpBonus + 12} XP Phản xạ!` }),
            el('div', { style: 'display:flex;gap:10px;justify-content:center;margin-top:8px;' }, [
              el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                text: st.sprintMode === 'zen' ? '🍃 Đoạn Zen tiếp theo (Enter)' : (st.sprintMode === 'expansion' ? '→ Từ tiếp theo (Enter)' : '↻ Gõ lượt mới (Enter)'),
                onClick: () => {
                  st.expansionRoundSeed += 1;
                  resetRound();
                }
              })
            ])
          ])
        );
      }
    }

    function startSprintClockIfNeeded() {
      if (st.startedAt || st.finished) return;
      st.startedAt = Date.now();
      if (st.sprintMode.startsWith('time_')) {
        const totalSec = Number(st.sprintMode.split('_')[1]) || 30;
        st.timeLeftSec = totalSec;
        st.timerId = setInterval(() => {
          st.timeLeftSec = Math.max(0, st.timeLeftSec - 1);
          if (timerValEl) timerValEl.textContent = `${st.timeLeftSec}s`;
          computeLiveMetrics();
          if (st.timeLeftSec <= 0) {
            finishSprint();
          }
        }, 1000);
      } else {
        st.timerId = setInterval(() => {
          const sec = Math.floor((Date.now() - st.startedAt) / 1000);
          if (timerValEl) {
            timerValEl.textContent = st.sprintMode === 'zen' ? `∞ ${sec}s` : `${sec}s`;
          }
          computeLiveMetrics();
        }, 1000);
      }
    }

    function renderPassageSpans() {
      if (!tapeBoxEl) return;
      const lang = getActiveLang();
      charSpans = [];
      rubySubSpans = [];
      const frag = document.createDocumentFragment();
      caretEl = el('div', { className: 'tele-gliding-caret' });
      composePillEl = el('div', { className: 'tele-ty-compose-pill hidden' });
      frag.appendChild(caretEl);
      frag.appendChild(composePillEl);

      tapeBoxEl.classList.toggle('has-ruby-annotations', lang === 'zh' || lang === 'ja');

      for (let i = 0; i < st.targetText.length; i++) {
        const ch = st.targetText[i];
        if (lang === 'zh') {
          const py = lookupHanziPinyin(ch);
          if (py) {
            const wrap = document.createElement('span');
            wrap.className = 'ty-char ty-ruby-wrap pending';
            const rt = document.createElement('i');
            rt.className = 'ty-ruby-top';
            rt.textContent = py.marked;
            const base = document.createElement('b');
            base.className = 'ty-ruby-base';
            base.textContent = ch;
            wrap.appendChild(rt);
            wrap.appendChild(base);
            charSpans.push(wrap);
            rubySubSpans.push(rt);
            frag.appendChild(wrap);
            continue;
          }
        } else if (lang === 'ja') {
          const tok = st.jaRomajiMap[i];
          if (tok && tok.display && !tok.continuation) {
            const wrap = document.createElement('span');
            wrap.className = 'ty-char ty-ruby-wrap pending';
            const rt = document.createElement('i');
            rt.className = 'ty-ruby-top';
            rt.textContent = tok.display;
            const base = document.createElement('b');
            base.className = 'ty-ruby-base';
            base.textContent = ch;
            wrap.appendChild(rt);
            wrap.appendChild(base);
            charSpans.push(wrap);
            rubySubSpans.push(rt);
            frag.appendChild(wrap);
            continue;
          }
        }
        const sp = document.createElement('span');
        sp.className = 'ty-char pending';
        sp.textContent = ch;
        charSpans.push(sp);
        rubySubSpans.push(null);
        frag.appendChild(sp);
      }
      tapeBoxEl.replaceChildren(frag);
      requestAnimationFrame(() => updateCaretPosition());
    }

    function resetRound() {
      clearInterval(st.timerId);
      st.timerId = null;
      st.cursor = 0;
      st.subBuffer = '';
      st.koJamoStrokes = [];
      st.startedAt = 0;
      st.finished = false;
      st.attemptedUnits = 0;
      st.correctUnits = 0;
      st.correctStrokeEq = 0;
      st.combo = 0;
      st.maxCombo = 0;
      st.liveWpm = 0;
      st.isBlazeActive = false;
      if (hiddenInputEl) hiddenInputEl.value = '';

      if (st.sprintMode.startsWith('time_')) {
        st.timeLeftSec = Number(st.sprintMode.split('_')[1]) || 30;
        if (timerValEl) timerValEl.textContent = `${st.timeLeftSec}s`;
      } else if (st.sprintMode === 'zen') {
        if (timerValEl) timerValEl.textContent = '∞ Zen';
      } else if (st.sprintMode === 'expansion') {
        if (timerValEl) timerValEl.textContent = '3 Bậc';
      } else {
        if (timerValEl) timerValEl.textContent = `${st.sprintMode.split('_')[1]} từ`;
      }
      if (wpmValEl) wpmValEl.textContent = '0';
      if (accValEl) accValEl.textContent = '100%';
      if (comboValEl) comboValEl.textContent = '0x';
      if (summaryOverlayEl) summaryOverlayEl.classList.add('hidden');

      renderVirtualKeyboard();
      buildPassagePool();
      renderPassageSpans();
      updateMascotComboMood('puff');
      hiddenInputEl?.focus();
    }

    function animateKeycapPress(code, isErr = false) {
      if (!code) return;
      const cap = keycapMap.get(code);
      if (!cap) return;
      cap.classList.add('pressed');
      if (isErr) cap.classList.add('err-flash');
      setTimeout(() => {
        cap.classList.remove('pressed', 'err-flash');
      }, 95);
    }

    function markCurrentSpanResolved(isCorrect, strokeWeight = 1, codeHint = '', charSample = '') {
      const span = charSpans[st.cursor];
      st.attemptedUnits += 1;
      const isEndSentence = /[.!?。！？]/.test(charSample || st.targetText[st.cursor] || '');
      const keyKind = (charSample === ' ' || st.targetText[st.cursor] === ' ') ? 'space' : 'alpha';

      if (isCorrect) {
        st.correctUnits += 1;
        st.correctStrokeEq += Math.max(1, strokeWeight);
        st.combo += 1;
        if (st.combo > st.maxCombo) st.maxCombo = st.combo;
        if (span) {
          span.classList.remove('pending', 'wrong');
          span.classList.add('correct');
        }
        animateKeycapPress(codeHint, false);
        synth.playKeystroke(keyKind, false, isEndSentence);
      } else {
        st.combo = 0;
        if (span) {
          span.classList.remove('pending', 'correct');
          span.classList.add('wrong');
        }
        animateKeycapPress(codeHint, true);
        synth.playKeystroke(keyKind, true, false);
      }
      st.subBuffer = '';
      st.koJamoStrokes = [];
      st.cursor += 1;
      computeLiveMetrics();
      updateCaretPosition();
      if (st.cursor >= st.targetText.length) {
        finishSprint();
      }
    }

    // Korean Hangul direct Jamo stroke handler
    function processKoreanJamoStroke(jamo, codeHint = '') {
      if (st.finished || st.cursor >= st.targetText.length) return;
      startSprintClockIfNeeded();
      const expected = st.targetText[st.cursor];
      const targetStrokes = decomposeHangulToKeystrokes(expected);
      if (!targetStrokes.length) {
        markCurrentSpanResolved(false, 1, codeHint, jamo);
        return;
      }
      const nextIdx = st.koJamoStrokes.length;
      if (jamo === targetStrokes[nextIdx]) {
        st.koJamoStrokes.push(jamo);
        animateKeycapPress(codeHint, false);
        if (st.koJamoStrokes.length >= targetStrokes.length) {
          // Completed all Jamo strokes for this Hangul syllable!
          markCurrentSpanResolved(true, targetStrokes.length, codeHint, expected);
        } else {
          st.correctStrokeEq += 0.35;
          synth.playKeystroke('alpha', false, false);
          computeLiveMetrics();
          updateCaretPosition();
        }
      } else {
        // Wrong Jamo stroke: record 1 mistake on accuracy without advancing past the syllable yet,
        // or flash error cleanly so the user can type the highlighted Jamo key
        st.attemptedUnits += 1;
        st.combo = 0;
        animateKeycapPress(codeHint, true);
        synth.playKeystroke('alpha', true, false);
        computeLiveMetrics();
        updateCaretPosition();
      }
    }

    // Unified character / phonetic input processor across all 5 languages
    function processLogicalInput(ch, codeHint = '', fromImeCommit = false) {
      if (!ch || st.finished || st.cursor >= st.targetText.length) return;
      startSprintClockIfNeeded();
      const lang = getActiveLang();
      const expected = st.targetText[st.cursor];

      // 1) Direct exact or punctuation-equivalent character match (EN, DE, or IME-committed ZH/KO/JA)
      if (isTypingCharEquivalent(ch, expected)) {
        const eqWeight = (lang === 'zh' || lang === 'ko' || lang === 'ja') && fromImeCommit ? 2.6 : 1;
        const resolvedCode = codeHint || charToPhysicalKeyInfo(ch, lang).code;
        markCurrentSpanResolved(true, eqWeight, resolvedCode, expected);
        return;
      }

      // 2) German smart ASCII shorthand fallback (ae->ä, oe->ö, ue->ü, ss->ß) for learners on US keyboards
      if (lang === 'de' && st.directAssistInput && !fromImeCommit) {
        const deDigraphs = { 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'Ä': 'Ae', 'Ö': 'Oe', 'Ü': 'Ue', 'ß': 'ss' };
        const targetDi = deDigraphs[expected];
        if (targetDi) {
          const nextBuf = st.subBuffer + ch;
          if (targetDi.toLowerCase() === nextBuf.toLowerCase() && (expected === expected.toLowerCase() || nextBuf[0] === nextBuf[0].toUpperCase())) {
            markCurrentSpanResolved(true, 1.5, codeHint || charToPhysicalKeyInfo(ch, 'de').code, expected);
            return;
          }
          if (targetDi.toLowerCase().startsWith(nextBuf.toLowerCase()) && nextBuf.length === 1) {
            st.subBuffer = nextBuf;
            animateKeycapPress(codeHint || charToPhysicalKeyInfo(ch, 'de').code, false);
            synth.playKeystroke('alpha', false, false);
            updateCaretPosition();
            return;
          }
          st.subBuffer = '';
        }
      }

      // 3) Chinese Pinyin Guided Direct Mode (type toneless Pinyin e.g. 'qian' or 'lv' for 虑/绿)
      if (lang === 'zh' && st.directAssistInput && !fromImeCommit && /^[a-zA-Z]$/.test(ch)) {
        const py = lookupHanziPinyin(expected);
        if (py) {
          const letter = ch.toLowerCase();
          const candidate = st.subBuffer + letter;
          const targetPy = py.plain.toLowerCase();
          const altPy = targetPy.replace('v', 'u');
          if (candidate === targetPy || candidate === altPy) {
            markCurrentSpanResolved(true, targetPy.length * 0.85, codeHint || `Key${letter.toUpperCase()}`, expected);
            return;
          }
          if (targetPy.startsWith(candidate) || altPy.startsWith(candidate)) {
            st.subBuffer = candidate;
            st.correctStrokeEq += 0.45;
            animateKeycapPress(codeHint || `Key${letter.toUpperCase()}`, false);
            synth.playKeystroke('alpha', false, false);
            computeLiveMetrics();
            updateCaretPosition();
            return;
          }
          // Wrong Pinyin letter: flash red keycap & count 1 mistake, keep subBuffer intact so learner sees next highlighted key!
          st.attemptedUnits += 1;
          st.combo = 0;
          animateKeycapPress(codeHint || `Key${letter.toUpperCase()}`, true);
          synth.playKeystroke('alpha', true, false);
          computeLiveMetrics();
          updateCaretPosition();
          return;
        }
      }

      // 4) Japanese Flexible Romaji Guided Mode (accepts shi/si, chi/ti, tsu/tu, fu/hu, ji/zi, n/nn)
      if (lang === 'ja' && st.directAssistInput && !fromImeCommit && /^[a-zA-Z\-']$/.test(ch)) {
        // If previous char was ん ('n') waiting on deferred single-'n' check and user now types next consonant:
        const tok = st.jaRomajiMap[st.cursor];
        if (tok && tok.options?.length) {
          const letter = ch.toLowerCase();
          // Deferred single 'n' for ん: if buffer is 'n' and user types the first consonant of the NEXT kana!
          if (tok.deferSingleN && st.subBuffer === 'n' && letter !== 'n' && letter !== "'") {
            markCurrentSpanResolved(true, 1.5, codeHint, expected);
            // Re-process `ch` immediately against the newly advanced kana!
            processLogicalInput(ch, codeHint, false);
            return;
          }
          const candidate = st.subBuffer + letter;
          const exactHit = tok.options.find((opt) => opt === candidate);
          const hasLongerPrefix = tok.options.some((opt) => opt.length > candidate.length && opt.startsWith(candidate));
          if (exactHit && !(tok.deferSingleN && candidate === 'n' && hasLongerPrefix)) {
            const spanLen = tok.spanLen || 1;
            if (spanLen === 2 && charSpans[st.cursor + 1]) {
              charSpans[st.cursor + 1].className = 'ty-char correct';
            }
            markCurrentSpanResolved(true, candidate.length * 0.9, codeHint || `Key${letter.toUpperCase()}`, expected);
            return;
          }
          if (tok.options.some((opt) => opt.startsWith(candidate))) {
            st.subBuffer = candidate;
            st.correctStrokeEq += 0.45;
            animateKeycapPress(codeHint || (letter >= 'a' && letter <= 'z' ? `Key${letter.toUpperCase()}` : ''), false);
            synth.playKeystroke('alpha', false, false);
            computeLiveMetrics();
            updateCaretPosition();
            return;
          }
          // Wrong Romaji letter: flash error without mangling Japanese cursor position
          st.attemptedUnits += 1;
          st.combo = 0;
          animateKeycapPress(codeHint || (letter >= 'a' && letter <= 'z' ? `Key${letter.toUpperCase()}` : ''), true);
          synth.playKeystroke('alpha', true, false);
          computeLiveMetrics();
          updateCaretPosition();
          return;
        }
      }

      // Fallback mismatch (standard character advancement with red wavy underline)
      markCurrentSpanResolved(false, 1, codeHint || charToPhysicalKeyInfo(ch, lang).code, ch);
    }

    function handleBackspaceAction() {
      animateKeycapPress('Backspace', false);
      synth.playKeystroke('backspace', false, false);
      if (st.koJamoStrokes.length > 0) {
        st.koJamoStrokes.pop();
        updateCaretPosition();
        return;
      }
      if (st.subBuffer.length > 0) {
        st.subBuffer = st.subBuffer.slice(0, -1);
        updateCaretPosition();
        return;
      }
      if (st.cursor > 0) {
        st.cursor -= 1;
        if (getActiveLang() === 'ja' && st.jaRomajiMap[st.cursor]?.continuation && st.cursor > 0) {
          charSpans[st.cursor].className = 'ty-char pending';
          st.cursor -= 1;
        }
        if (st.sprintMode === 'expansion' && (st.targetText[st.cursor] === '·' || st.targetText[st.cursor - 1] === '·')) {
          while (st.cursor > 0 && (st.targetText[st.cursor] === ' ' || st.targetText[st.cursor] === '·')) {
            st.cursor -= 1;
          }
        }
        const sp = charSpans[st.cursor];
        if (sp) {
          sp.classList.remove('correct', 'wrong');
          sp.classList.add('pending');
        }
        updateCaretPosition();
      }
    }

    function handleKeyDown(e) {
      if (!mounted || !container || container.closest('.hidden')) return;
      if (e.key === 'Shift') {
        if (!st.shiftHeld) {
          st.shiftHeld = true;
          renderVirtualKeyboard();
          updateCaretPosition();
        }
        return;
      }
      if (e.isComposing || e.keyCode === 229) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (hiddenInputEl) hiddenInputEl.value = '';
        st.expansionRoundSeed += 1;
        resetRound();
        return;
      }
      if (st.finished) {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (hiddenInputEl) hiddenInputEl.value = '';
          synth.playKeystroke('enter', false, true);
          st.expansionRoundSeed += 1;
          resetRound();
        }
        return;
      }
      if (e.key === 'Backspace') {
        if (hiddenInputEl && hiddenInputEl.value) return;
        e.preventDefault();
        handleBackspaceAction();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        animateKeycapPress('Enter', false);
        synth.playKeystroke('enter', false, true);
        if (st.sprintMode === 'zen' && st.cursor >= Math.floor(st.targetText.length * 0.5)) {
          finishSprint();
        }
        return;
      }

      const activeLang = getActiveLang();

      // Korean Direct Hangul Dubeolsik Assembler when typing ASCII keys without OS Korean IME
      if (activeLang === 'ko' && st.directAssistInput && /^[a-zA-Z]$/.test(e.key)) {
        const jamo = KEY_TO_KO_JAMO[`${e.code}:${e.shiftKey ? 1 : 0}`];
        if (jamo) {
          e.preventDefault();
          processKoreanJamoStroke(jamo, e.code);
          return;
        }
      }

      // Allow OS IME (Chinese / Korean / Japanese) when directAssistInput is OFF
      const needsOsIme = (activeLang === 'zh' || activeLang === 'ko' || activeLang === 'ja') && !st.directAssistInput;
      if (needsOsIme && e.target === hiddenInputEl && /^[a-zA-Z]$/.test(e.key)) {
        return;
      }

      if (Array.from(e.key || '').length !== 1) return;
      e.preventDefault();
      lastPhysicalKeydownAt = performance.now();
      processLogicalInput(e.key, e.code, false);
    }

    function handleKeyUp(e) {
      if (!mounted || !container || container.closest('.hidden')) return;
      if (e.key === 'Shift') {
        if (st.shiftHeld) {
          st.shiftHeld = false;
          renderVirtualKeyboard();
          updateCaretPosition();
        }
        return;
      }
      if (!e.isComposing && e.key && e.key.length === 1) {
        synth.playKeyUp();
      }
    }

    function mount(targetNode) {
      container = targetNode;
      if (!container) return;
      mounted = true;
      keycapMap.clear();

      const sources = [
        ['vocab', '🗂 Kho Từ SM-2'],
        ['weak', '⚠️ Từ Hay Quên'],
        ['video', '🎬 Câu Video'],
        ['quotes', '🌍 Danh Ngôn']
      ];
      const modes = [
        ['expansion', '📈 Từ → Cụm → Câu'],
        ['zen', '🍃 Gõ Tự Do (Zen ∞)'],
        ['time_15', '15s'],
        ['time_30', '30s'],
        ['time_60', '60s'],
        ['words_25', '25 từ'],
        ['words_50', '50 từ']
      ];

      const sourceWrap = el('div', { className: 'tele-pill-group' });
      sources.forEach(([key, lbl]) => {
        const b = el('button', {
          type: 'button',
          className: `tele-filter-pill ${st.source === key ? 'active' : ''}`,
          text: lbl,
          onClick: () => {
            st.source = key;
            sourceWrap.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
            resetRound();
          }
        });
        sourceWrap.appendChild(b);
      });

      const modeWrap = el('div', { className: 'tele-pill-group' });
      modes.forEach(([key, lbl]) => {
        const b = el('button', {
          type: 'button',
          className: `tele-filter-pill ${st.sprintMode === key ? 'active' : ''}`,
          text: lbl,
          onClick: () => {
            st.sprintMode = key;
            modeWrap.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
            resetRound();
          }
        });
        modeWrap.appendChild(b);
      });

      const soundSelect = el('select', {
        className: 'tele-ty-sound-select',
        'aria-label': 'Chọn chất âm bàn phím cơ',
        onChange: () => {
          const nextProf = normalizeSwitchProfileId(soundSelect.value);
          st.soundProfile = nextProf;
          synth.setProfile(nextProf);
          persistPrefs();
          synth.playSwitchPreview();
          hiddenInputEl?.focus();
        }
      }, SOUND_PROFILES.map(([key, lbl]) =>
        el('option', { value: key, selected: st.soundProfile === key, text: lbl })
      ));
      soundSelect.value = st.soundProfile;
      soundSelectEl = soundSelect;

      const volPctLbl = el('span', { className: 'tele-ty-vol-pct', text: `${Math.round(st.soundVolume * 100)}%` });
      volPctLblEl = volPctLbl;
      const volSlider = el('input', {
        type: 'range',
        className: 'tele-ty-vol-slider',
        min: '0',
        max: '100',
        value: String(Math.round(st.soundVolume * 100)),
        'aria-label': 'Âm lượng bàn phím',
        onInput: () => {
          const pct = Math.max(0, Math.min(100, Number(volSlider.value) || 0));
          st.soundVolume = pct / 100;
          volPctLbl.textContent = `${pct}%`;
          synth.setVolume(st.soundVolume);
          persistPrefs();
        },
        onChange: () => {
          const pct = Math.max(0, Math.min(100, Number(volSlider.value) || 0));
          st.soundVolume = pct / 100;
          synth.setVolume(st.soundVolume);
          persistPrefs();
          synth.playSwitchPreview();
          hiddenInputEl?.focus();
        }
      });
      volSliderEl = volSlider;

      const soundControlCluster = el('div', { className: 'tele-ty-sound-cluster' }, [
        el('span', { className: 'tele-ty-sound-lbl', text: '🔊 Switch:' }),
        soundSelect,
        el('div', { className: 'tele-ty-vol-wrap', title: 'Chỉnh âm lượng tiếng gõ phím (48kHz PCM)' }, [
          el('span', { text: '🎚️' }),
          volSlider,
          volPctLbl
        ])
      ]);

      const hintToggleBtn = el('button', {
        type: 'button',
        className: `outline-action-btn ${st.showViHints ? 'active' : ''}`,
        style: 'padding:5px 11px;font-size:12px;',
        text: '🇻🇳 Gợi ý Nghĩa',
        onClick: () => {
          st.showViHints = !st.showViHints;
          hintToggleBtn.classList.toggle('active', st.showViHints);
          updateCaretPosition();
          hiddenInputEl?.focus();
        }
      });

      const zoneToggleBtn = el('button', {
        type: 'button',
        className: `outline-action-btn ${st.showFingerZones ? 'active' : ''}`,
        style: 'padding:5px 11px;font-size:12px;',
        text: '🖐 Vùng Ngón Tay',
        onClick: () => {
          st.showFingerZones = !st.showFingerZones;
          zoneToggleBtn.classList.toggle('active', st.showFingerZones);
          persistPrefs();
          kbBoardEl?.classList.toggle('zones-on', st.showFingerZones);
          hiddenInputEl?.focus();
        }
      });

      wpmValEl = el('strong', { className: 'tele-ty-stat-num', text: '0' });
      accValEl = el('strong', { className: 'tele-ty-stat-num', text: '100%' });
      timerValEl = el('strong', { className: 'tele-ty-stat-num', text: '3 Bậc' });
      comboValEl = el('strong', { className: 'tele-ty-stat-num', text: '0x' });
      mascotStageEl = el('div', { className: 'tele-ty-mascot-box' });
      mascotCaptionEl = el('div', { className: 'tele-ty-mascot-cap', text: '☁️ Đạt 50 WPM để gọi Blaze!' });

      const metricsRow = el('div', { className: 'tele-ty-metrics-bar' }, [
        el('div', { className: 'tele-ty-metric-card' }, [el('span', { text: 'TỐC ĐỘ (WPM)' }), wpmValEl]),
        el('div', { className: 'tele-ty-metric-card' }, [el('span', { text: 'CHÍNH XÁC' }), accValEl]),
        el('div', { className: 'tele-ty-metric-card' }, [el('span', { text: 'CHẾ ĐỘ' }), timerValEl]),
        el('div', { className: 'tele-ty-metric-card' }, [el('span', { text: 'COMBO' }), comboValEl]),
        el('div', { className: 'tele-ty-mascot-card' }, [mascotStageEl, mascotCaptionEl])
      ]);

      expansionStepperEl = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:4px;' });
      hintBarEl = el('div', { className: 'tele-ty-hint-bar' });
      phoneticGuideBarEl = el('div', { className: 'tele-ty-phonetic-guide hidden' });
      tapeBoxEl = el('div', {
        className: 'tele-ty-tape-stage',
        tabindex: '0',
        onClick: () => hiddenInputEl?.focus()
      });

      hiddenInputEl = el('input', {
        type: 'text',
        className: 'tele-ty-hidden-input',
        autocomplete: 'off',
        autocorrect: 'off',
        autocapitalize: 'off',
        spellcheck: 'false',
        'aria-label': 'Typing Studio Input'
      });

      let imeComposing = false;
      hiddenInputEl.addEventListener('compositionstart', () => {
        imeComposing = true;
      });
      hiddenInputEl.addEventListener('compositionend', (ev) => {
        imeComposing = false;
        const committed = String(ev.data || hiddenInputEl.value || '');
        hiddenInputEl.value = '';
        if (!committed) return;
        st.subBuffer = '';
        st.koJamoStrokes = [];
        for (const ch of Array.from(committed)) {
          processLogicalInput(ch, '', true);
        }
      });
      hiddenInputEl.addEventListener('input', () => {
        if (imeComposing) return;
        const val = String(hiddenInputEl.value || '');
        if (!val) return;
        hiddenInputEl.value = '';
        if (val.length === 1 && performance.now() - lastPhysicalKeydownAt < 14) {
          return;
        }
        for (const ch of Array.from(val)) {
          processLogicalInput(ch, '', val.length > 1);
        }
      });
      hiddenInputEl.addEventListener('keydown', handleKeyDown);
      hiddenInputEl.addEventListener('keyup', handleKeyUp);

      tapeBoxEl.addEventListener('keydown', (ev) => {
        if (ev.target === tapeBoxEl) {
          hiddenInputEl?.focus();
          handleKeyDown(ev);
        }
      });
      tapeBoxEl.addEventListener('keyup', (ev) => {
        if (ev.target === tapeBoxEl) handleKeyUp(ev);
      });

      summaryOverlayEl = el('div', { className: 'tele-ty-summary-wrap hidden' });
      kbHeaderBarEl = el('div', { className: 'tele-kb-header-bar' });
      kbBoardEl = el('div', { className: `tele-mech-keyboard ${st.showFingerZones ? 'zones-on' : ''}` });

      container.replaceChildren(
        el('div', { className: 'tele-ty-toolbar-card' }, [
          el('div', { className: 'tele-explore-filter-row' }, [sourceWrap, modeWrap]),
          el('div', { className: 'tele-explore-filter-row', style: 'justify-content:space-between;align-items:center;' }, [
            soundControlCluster,
            el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;' }, [
              hintToggleBtn,
              zoneToggleBtn,
              el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                style: 'padding:5px 12px;font-size:12px;',
                text: '↻ Đổi từ / bài (Esc)',
                onClick: () => { st.expansionRoundSeed += 1; resetRound(); }
              })
            ])
          ])
        ]),
        metricsRow,
        el('div', { className: 'tele-ty-arena-card' }, [
          expansionStepperEl,
          hintBarEl,
          phoneticGuideBarEl,
          tapeBoxEl,
          hiddenInputEl,
          summaryOverlayEl
        ]),
        el('div', { className: 'tele-kb-shell' }, [
          kbHeaderBarEl,
          kbBoardEl
        ])
      );

      resetRound();
    }

    function focusInput() {
      setTimeout(() => hiddenInputEl?.focus(), 60);
    }

    function onLanguageChanged() {
      if (!mounted || !container) return;
      st.expansionRoundSeed = 0;
      resetRound();
    }

    return { mount, resetRound, focusInput, onLanguageChanged };
  }

  root.TeleCore.TypingStudio = {
    createTypingStudioController,
    SOUND_PROFILES
  };
})();
