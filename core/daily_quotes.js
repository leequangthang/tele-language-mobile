/*! Tele Language v5.7.1 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__DAILY_QUOTES_LOADED__) return;
  root.TeleCore.__DAILY_QUOTES_LOADED__ = true;
  if (root.TeleCore.DailyQuotes) return;

  const QUOTES_BY_LANG = {
    en: [
      { text: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', phonetic: 'Thói quen kiến tạo sự xuất sắc', vi: 'Chúng ta là kết tinh của những gì mình lặp lại mỗi ngày. Sự xuất sắc không phải hành động nhất thời, mà là một thói quen.', author: 'Will Durant', keyTerm: 'repeatedly', keyMeaning: 'lặp đi lặp lại đều đặn' },
      { text: 'Little by little, a little becomes a lot.', phonetic: '/ˈlɪtl baɪ ˈlɪtl, ə ˈlɪtl bɪˈkʌmz ə lɒt/', vi: 'Từng chút một mỗi ngày, tích tiểu sẽ thành đại.', author: 'Proverb', keyTerm: 'little by little', keyMeaning: 'từng chút một, dần dần' },
      { text: 'To have another language is to possess a second soul.', phonetic: 'Thêm một ngôn ngữ, thêm một tâm hồn', vi: 'Làm chủ thêm một ngôn ngữ mới chính là sở hữu thêm một tâm hồn thứ hai.', author: 'Charlemagne', keyTerm: 'possess', keyMeaning: 'sở hữu, nắm giữ' },
      { text: 'Do not wait to strike till the iron is hot; but make it hot by striking.', phonetic: 'Chủ động tạo ra cơ hội', vi: 'Đừng ngồi đợi sắt nóng rồi mới rèn; hãy rèn liên tục để tự làm thanh sắt nóng lên.', author: 'William Butler Yeats', keyTerm: 'strike', keyMeaning: 'hành động dứt khoát, rèn giũa' },
      { text: 'Success is the sum of small efforts, repeated day in and day out.', phonetic: 'Sức mạnh của nỗ lực nhỏ mỗi ngày', vi: 'Thành công là tổng hòa của những nỗ lực nhỏ bé được lặp lại đều đặn mỗi ngày.', author: 'Robert Collier', keyTerm: 'day in and day out', keyMeaning: 'đều đặn ngày này qua ngày khác' },
      { text: 'The limits of my language mean the limits of my world.', phonetic: 'Mở rộng ngôn ngữ là mở rộng thế giới', vi: 'Giới hạn ngôn ngữ của tôi cũng chính là giới hạn thế giới mà tôi chạm tới.', author: 'Ludwig Wittgenstein', keyTerm: 'limit', keyMeaning: 'ranh giới, giới hạn' },
      { text: 'It does not matter how slowly you go as long as you do not stop.', phonetic: 'Bền bỉ quan trọng hơn tốc độ', vi: 'Đi chậm thế nào không quan trọng, miễn là bạn không bao giờ dừng bước.', author: 'Confucius', keyTerm: 'as long as', keyMeaning: 'miễn là, chừng nào mà' },
      { text: 'Calmness is the cradle of power.', phonetic: '/ˈkɑːmnəs ɪz ðə ˈkreɪdl əv ˈpaʊər/', vi: 'Sự tĩnh tại chính là cái nôi nuôi dưỡng sức mạnh nội tâm.', author: 'J. G. Holland', keyTerm: 'calmness', keyMeaning: 'sự điềm tĩnh, tĩnh tại' }
    ],
    zh: [
      { text: '千里之行，始于足下。', phonetic: 'Qiānlǐ zhī xíng, shǐ yú zúxià.', vi: 'Hành trình vạn dặm luôn bắt đầu từ bước chân đầu tiên ngay dưới bàn chân mình.', author: '老子 (Lão Tử)', keyTerm: '始于足下', keyMeaning: 'bắt đầu từ bước chân thực tế ngay hôm nay' },
      { text: '不积跬步，无以至千里；不积小流，无以成江海。', phonetic: 'Bù jī kuǐbù, wú yǐ zhì qiānlǐ.', vi: 'Không tích góp từng nửa bước chân thì không thể tới ngàn dặm; không gom dòng suối nhỏ thì chẳng thành sông biển.', author: '荀子 (Tuân Tử)', keyTerm: '积累', keyMeaning: 'tích lũy bền bỉ từng chút một' },
      { text: '温故而知新，可以为师矣。', phonetic: 'Wēngù ér zhīxīn, kěyǐ wéi shī yǐ.', vi: 'Ôn lại điều cũ mà thấu hiểu thêm tri thức mới, ấy là phương pháp học sâu sắc nhất.', author: '孔子 (Khổng Tử)', keyTerm: '温故知新', keyMeaning: 'ôn cũ biết mới' },
      { text: '读书百遍，其义自见。', phonetic: 'Dúshū bǎi biàn, qí yì zì xiàn.', vi: 'Đọc sách nghiền ngẫm trăm lần, ý nghĩa sâu xa tự khắc hiển lộ rõ ràng.', author: '陈寿', keyTerm: '其义自见', keyMeaning: 'ý nghĩa tự khắc sáng tỏ' },
      { text: '不怕慢，只怕站。', phonetic: 'Bú pà màn, zhǐ pà zhàn.', vi: 'Không sợ đi chậm, chỉ sợ đứng yên một chỗ.', author: '中国谚语 (Ngạn ngữ)', keyTerm: '不怕慢', keyMeaning: 'đừng ngại tiến chậm, miễn là bền bỉ' },
      { text: '学如逆水行舟，不进则退。', phonetic: 'Xué rú nìshuǐ xíngzhōu, bú jìn zé tuì.', vi: 'Việc học như chèo thuyền ngược nước, không tiến lên ắt sẽ lùi lại.', author: '汉语格言', keyTerm: '逆水行舟', keyMeaning: 'chèo thuyền ngược dòng, kiên trì tiến bước' }
    ],
    ko: [
      { text: '천 리 길도 한 걸음부터 시작된다.', phonetic: 'Cheon ri gil-do han geo-reum-bu-teo si-jak-doen-da.', vi: 'Con đường ngàn dặm cũng bắt đầu từ một bước chân đầu tiên.', author: '한국 속담 (Tục ngữ Hàn)', keyTerm: '한 걸음', keyMeaning: 'một bước chân khởi đầu' },
      { text: '티끌 모아 태산이 된다.', phonetic: 'Ti-kkeul mo-a tae-sa-ni doen-da.', vi: 'Góp từng hạt bụi nhỏ lâu ngày cũng tạo nên ngọn núi Thái Sơn.', author: '한국 속담', keyTerm: '티끌 모아 태산', keyMeaning: 'góp gió thành bão, tích tiểu thành đại' },
      { text: '시작이 반이다.', phonetic: 'Si-ja-gi ba-ni-da.', vi: 'Dám bắt tay vào khởi đầu đã là đi được một nửa chặng đường thành công.', author: '한국 속담', keyTerm: '시작', keyMeaning: 'sự khởi đầu' },
      { text: '꾸준함은 모든 재능을 이긴다.', phonetic: 'Kku-jun-ha-meun mo-deun jae-neung-eul i-gin-da.', vi: 'Sự đều đặn bền bỉ chiến thắng mọi thiên phú nhất thời.', author: '격언', keyTerm: '꾸준함', keyMeaning: 'sự kiên trì đều đặn' },
      { text: '새로운 언어를 배우는 것은 새로운 세상을 여는 창이다.', phonetic: 'Sae-ro-un eo-neo-reul bae-u-neun geo-seun sae-ro-un se-sang-eul yeo-neun chang-i-da.', vi: 'Học một ngôn ngữ mới chính là mở ra khung cửa sổ nhìn ra một thế giới mới.', author: '언어 명언', keyTerm: '세상을 여는 창', keyMeaning: 'cửa sổ mở ra thế giới' },
      { text: '오늘 걸으면 내일은 뛰지 않아도 된다.', phonetic: 'O-neul geo-reu-myeon nae-i-reun ttwi-ji a-na-do doen-da.', vi: 'Nếu hôm nay bạn chịu bước đi đều đặn, ngày mai bạn sẽ không phải vội vã chạy đuổi theo.', author: '한국 격언', keyTerm: '오늘 걸으면', keyMeaning: 'nếu hôm nay bước đi đều đặn' }
    ],
    de: [
      { text: 'Übung macht den Meister.', phonetic: '/ˈyːbʊŋ maxt deːn ˈmaɪ̯stɐ/', vi: 'Chính sự rèn luyện bền bỉ mỗi ngày tạo nên bậc thầy.', author: 'Deutsches Sprichwort', keyTerm: 'die Übung', keyMeaning: 'sự luyện tập, thực hành' },
      { text: 'Wer fremde Sprachen nicht kennt, weiß nichts von seiner eigenen.', phonetic: 'Johann Wolfgang von Goethe', vi: 'Ai chưa từng học ngoại ngữ thì cũng chưa thực sự thấu hiểu ngôn ngữ mẹ đẻ của chính mình.', author: 'J. W. von Goethe', keyTerm: 'fremde Sprachen', keyMeaning: 'các ngoại ngữ' },
      { text: 'Steter Tropfen höhlt den Stein.', phonetic: '/ˈʃteːtɐ ˈtʁɔpfn̩ høːlt deːn ʃtaɪ̯n/', vi: 'Giọt nước nhỏ đều đặn mãi cũng xuyên thủng đá cứng (Nước chảy đá mòn).', author: 'Deutsches Sprichwort', keyTerm: 'steter Tropfen', keyMeaning: 'giọt nước bền bỉ không ngừng' },
      { text: 'Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.', phonetic: 'Triết học ngôn ngữ', vi: 'Giới hạn ngôn ngữ của tôi chính là giới hạn thế giới của tôi.', author: 'Ludwig Wittgenstein', keyTerm: 'die Grenze', keyMeaning: 'ranh giới, giới hạn' },
      { text: 'Aller Anfang ist schwer, aber jeder Schritt zählt.', phonetic: 'Khởi đầu kiên định', vi: 'Vạn sự khởi đầu nan, nhưng mỗi bước đi đều mang lại giá trị.', author: 'Sprichwort', keyTerm: 'jeder Schritt', keyMeaning: 'mỗi một bước tiến' },
      { text: 'Auch aus Steinen, die einem in den Weg gelegt werden, kann man Schönes bauen.', phonetic: 'Bản lĩnh vượt thử thách', vi: 'Ngay cả từ những viên đá cản đường, người ta vẫn có thể xây nên điều đẹp đẽ.', author: 'J. W. von Goethe', keyTerm: 'in den Weg legen', keyMeaning: 'đặt cản trên đường đi' }
    ],
    ja: [
      { text: '継続は力なり。', phonetic: 'Keizoku wa chikara nari.', vi: 'Sự kiên trì tiếp tục không bỏ cuộc chính là sức mạnh lớn nhất.', author: '日本のことわざ', keyTerm: '継続 (けいぞく)', keyMeaning: 'sự tiếp tục, duy trì bền bỉ' },
      { text: '千里の道も一歩から。', phonetic: 'Senri no michi mo ippo kara.', vi: 'Con đường ngàn dặm cũng bắt đầu từ một bước chân đầu tiên.', author: '日本のことわざ', keyTerm: '一歩 (いっぽ)', keyMeaning: 'một bước chân' },
      { text: '塵も積もれば山となる。', phonetic: 'Chiri mo tsumoreba yama to naru.', vi: 'Dù chỉ là hạt bụi nhỏ nhưng tích tụ mỗi ngày cũng thành ngọn núi cao.', author: '日本のことわざ', keyTerm: '積もる (つもる)', keyMeaning: 'chất chồng, tích tụ dần' },
      { text: '七転び八起き。', phonetic: 'Nanakorobi yaoki.', vi: 'Bảy lần vấp ngã, tám lần đứng dậy — tinh thần bền bỉ không khuất phục.', author: '四字熟語', keyTerm: '七転び八起き', keyMeaning: 'ngã bảy lần đứng dậy tám lần' },
      { text: '習うより慣れろ。', phonetic: 'Narau yori narero.', vi: 'Trăm hay không bằng tay quen — thực hành trực tiếp giúp quen nhanh hơn chỉ học lý thuyết.', author: '日本のことわざ', keyTerm: '慣れる (なれる)', keyMeaning: 'làm quen, thuần thục qua thực hành' },
      { text: '石の上にも三年。', phonetic: 'Ishi no ue ni mo sannen.', vi: 'Ngồi trên tảng đá lạnh suốt ba năm đá cũng hóa ấm — kiên nhẫn ắt gặt thành quả.', author: '日本のことわざ', keyTerm: '石の上にも三年', keyMeaning: 'kiên trì nhẫn nại ắt thành công' }
    ]
  };

  function normalizeLang(raw) {
    const normFn = root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
    if (typeof normFn === 'function') return normFn(raw);
    const s = String(raw || '').trim().toLowerCase();
    if (s.startsWith('zh')) return 'zh';
    if (s.startsWith('ko')) return 'ko';
    if (s.startsWith('de')) return 'de';
    if (s.startsWith('ja')) return 'ja';
    return 'en';
  }

  function getQuoteForToday(lang = 'en', shuffleOffset = 0) {
    const normLang = normalizeLang(lang);
    const list = QUOTES_BY_LANG[normLang] || QUOTES_BY_LANG.en;
    const now = new Date();
    const daySeed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate();
    const idx = Math.abs(daySeed + Number(shuffleOffset || 0)) % list.length;
    return {
      ...list[idx],
      index: idx,
      total: list.length,
      lang: normLang
    };
  }

  root.TeleCore.DailyQuotes = {
    QUOTES_BY_LANG,
    getQuoteForToday
  };
})();
