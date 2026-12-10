/*! Tele Language v6.0.2 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : self;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__VOCAB_VISUALS_LOADED__) return;
  root.TeleCore.__VOCAB_VISUALS_LOADED__ = true;
  if (root.TeleCore.VocabVisuals) return;

  // Cấu hình CDN tĩnh WebP qua GitHub + jsDelivr (đồng bộ với core/cloud_config.js)
  const DEFAULT_VOCAB_CDN_CONFIG = Object.freeze({
    baseUrl: 'https://cdn.jsdelivr.net/gh/ezreal0407/storage-imgs@main/uploads/vocab',
    repoTemplate: 'https://cdn.jsdelivr.net/gh/<GITHUB_USER>/<REPO_NAME>@main/uploads/vocab',
    visualSubdir: 'visual',
    ext: '.webp',
    enableSemanticFallback: true
  });

  let runtimeCdnBaseOverride = '';

  function getActiveCdnConfig() {
    const cloudCfg = root.TeleCore?.CloudConfig?.VOCAB_CDN_CONFIG || DEFAULT_VOCAB_CDN_CONFIG;
    const rawBase = String(runtimeCdnBaseOverride || cloudCfg.baseUrl || DEFAULT_VOCAB_CDN_CONFIG.baseUrl)
      .trim()
      .replace(/\/+$/, '');
    const validBase = /^https:\/\/[^\s<>]+$/i.test(rawBase)
      ? rawBase
      : DEFAULT_VOCAB_CDN_CONFIG.baseUrl;
    return {
      baseUrl: validBase,
      visualSubdir: String(cloudCfg.visualSubdir || 'visual').replace(/^\/+|\/+$/g, '') || 'visual',
      ext: String(cloudCfg.ext || '.webp').startsWith('.') ? String(cloudCfg.ext || '.webp') : `.${cloudCfg.ext}`,
      enableSemanticFallback: cloudCfg.enableSemanticFallback !== false
    };
  }

  // Nạp tùy chọn ghi đè repo CDN cá nhân từ chrome.storage.local (nếu người dùng cấu hình riêng)
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local?.get) {
      chrome.storage.local.get(['vocabCdnBaseUrl'], (res) => {
        void chrome.runtime?.lastError;
        const custom = String(res?.vocabCdnBaseUrl || '').trim().replace(/\/+$/, '');
        if (/^https:\/\/[^\s<>]+$/i.test(custom)) {
          runtimeCdnBaseOverride = custom;
        }
      });
    }
  } catch {}

  function setCdnBaseUrl(nextBaseUrl) {
    const clean = String(nextBaseUrl || '').trim().replace(/\/+$/, '');
    runtimeCdnBaseOverride = /^https:\/\/[^\s<>]+$/i.test(clean) ? clean : '';
    return getActiveCdnConfig().baseUrl;
  }

  // Bộ lọc từ trừu tượng CHỈ áp dụng cho ảnh chụp fallback Unsplash (KHÔNG chặn nguồn ảnh minh họa ngữ cảnh trên CDN)
  const ABSTRACT_NO_PHOTO_WORDS = new Set([
    'instead', 'rapidly', 'require', 'requires', 'required', 'consistent', 'consistently',
    'however', 'therefore', 'although', 'though', 'unless', 'whether', 'whereas', 'moreover',
    'furthermore', 'nevertheless', 'meanwhile', 'otherwise', 'quite', 'rather', 'almost',
    'nearly', 'already', 'still', 'yet', 'perhaps', 'probably', 'certainly', 'actually',
    'indeed', 'complex', 'proactive', 'resilient', 'overwhelm', 'overwhelmed', 'effort',
    'priority', 'priorities', 'prioritize', 'change', 'changing', 'clear', 'clearly',
    'feeling', 'allocate', 'deliberate', 'sustainable', 'perspective', 'effective',
    'effectively', 'essential', 'significant', 'available', 'necessary', 'possible',
    'likely', 'various', 'similar', 'general', 'specific', 'particular', 'common',
    'frequent', 'frequently', 'gradually', 'eventually', 'immediately', 'recently'
  ]);

  const SEMANTIC_PHOTO_LIBRARY = [
    {
      id: 'architecture_building',
      enWords: ['building', 'buildings', 'skyscraper', 'architecture', 'tower', 'construction', 'city', 'downtown', 'urban', 'street', 'bridge', 'apartment', 'house', 'housing'],
      viPhrases: ['tòa nhà', 'cao ốc', 'kiến trúc', 'thành phố', 'đô thị', 'căn hộ', 'ngôi nhà'],
      photos: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'workplace_office',
      enWords: ['workplace', 'office', 'desk', 'company', 'corporate', 'coworking', 'headquarters', 'department', 'manager', 'employee', 'employer', 'career', 'profession'],
      viPhrases: ['nơi làm việc', 'văn phòng', 'công sở', 'doanh nghiệp', 'nhân viên', 'quản lý'],
      photos: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'digital_technology',
      enWords: ['digital', 'computer', 'software', 'hardware', 'laptop', 'code', 'coding', 'programming', 'algorithm', 'database', 'network', 'cyber', 'internet', 'website', 'smartphone', 'technology', 'robot'],
      viPhrases: ['kỹ thuật số', 'máy tính', 'phần mềm', 'lập trình', 'công nghệ', 'trực tuyến', 'mạng máy tính'],
      photos: [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'education_learner',
      enWords: ['learner', 'learners', 'student', 'students', 'university', 'college', 'school', 'classroom', 'campus', 'teacher', 'professor', 'lecture', 'library', 'book', 'textbook', 'scholarship', 'graduation', 'exam'],
      viPhrases: ['người học', 'sinh viên', 'học sinh', 'đại học', 'trường học', 'lớp học', 'thư viện', 'giáo viên'],
      photos: [
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'assignment_notebook',
      enWords: ['assignment', 'assignments', 'homework', 'essay', 'report', 'document', 'notebook', 'journal', 'contract', 'invoice', 'resume', 'certificate', 'agenda', 'schedule', 'planner'],
      viPhrases: ['bài tập', 'nhiệm vụ được giao', 'báo cáo', 'tài liệu', 'hợp đồng', 'hóa đơn', 'sổ tay', 'lịch trình'],
      photos: [
        'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'habit_morning_routine',
      enWords: ['habit', 'habits', 'routine', 'morning', 'sunrise', 'meditation', 'yoga', 'jogging', 'workout', 'fitness', 'exercise', 'gym'],
      viPhrases: ['thói quen', 'sinh hoạt hàng ngày', 'buổi sáng', 'tập thể dục', 'rèn luyện'],
      photos: [
        'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'team_collaboration',
      enWords: ['collaborate', 'collaboration', 'colleague', 'colleagues', 'team', 'teamwork', 'meeting', 'conference', 'discussion', 'negotiation', 'partner', 'community', 'family', 'friend', 'friends'],
      viPhrases: ['hợp tác', 'đồng nghiệp', 'cuộc họp', 'thảo luận', 'gia đình', 'bạn bè'],
      photos: [
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'coffee_food_break',
      enWords: ['coffee', 'cafe', 'espresso', 'tea', 'breakfast', 'lunch', 'dinner', 'meal', 'restaurant', 'kitchen', 'cooking', 'chef', 'bakery', 'bread', 'fruit', 'vegetable', 'grocery', 'supermarket'],
      viPhrases: ['cà phê', 'nhà hàng', 'nấu ăn', 'bữa sáng', 'bữa trưa', 'bữa tối', 'thực phẩm', 'siêu thị'],
      photos: [
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'sleep_night',
      enWords: ['sleep', 'sleeping', 'asleep', 'awake', 'midnight', 'bedroom', 'pillow', 'blanket', 'stay up late', 'insomnia'],
      viPhrases: ['thức khuya', 'giấc ngủ', 'phòng ngủ', 'nửa đêm'],
      photos: [
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'travel_aviation',
      enWords: ['travel', 'trip', 'journey', 'airport', 'flight', 'airplane', 'airline', 'hotel', 'luggage', 'baggage', 'passport', 'boarding', 'train', 'station', 'subway', 'tourist', 'vacation'],
      viPhrases: ['du lịch', 'sân bay', 'chuyến bay', 'khách sạn', 'hộ chiếu', 'hành lý', 'nhà ga'],
      photos: [
        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'nature_environment',
      enWords: ['nature', 'mountain', 'mountains', 'forest', 'jungle', 'river', 'lake', 'ocean', 'beach', 'island', 'coast', 'valley', 'garden', 'flower', 'tree', 'climate', 'environment', 'wildlife'],
      viPhrases: ['thiên nhiên', 'núi', 'rừng', 'bãi biển', 'đại dương', 'hòn đảo', 'môi trường', 'khí hậu'],
      photos: [
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'health_medical',
      enWords: ['hospital', 'doctor', 'nurse', 'clinic', 'medicine', 'pharmacy', 'patient', 'vaccine', 'surgery', 'therapy', 'nutrition', 'vitamin'],
      viPhrases: ['bệnh viện', 'bác sĩ', 'dược phẩm', 'bệnh nhân', 'dinh dưỡng', 'y tế'],
      photos: [
        'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'home_furniture',
      enWords: ['furniture', 'living room', 'sofa', 'chair', 'table', 'lamp', 'curtain', 'balcony', 'bathroom', 'wardrobe', 'mirror', 'appliance'],
      viPhrases: ['nội thất', 'phòng khách', 'bàn ghế', 'ban công', 'đồ gia dụng'],
      photos: [
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'music_art_culture',
      enWords: ['music', 'concert', 'guitar', 'piano', 'violin', 'painting', 'museum', 'gallery', 'cinema', 'theater', 'camera', 'photography', 'festival'],
      viPhrases: ['âm nhạc', 'nhạc cụ', 'bảo tàng', 'nhiếp ảnh', 'điện ảnh', 'lễ hội'],
      photos: [
        'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=760&q=80'
      ]
    },
    {
      id: 'finance_shopping',
      enWords: ['bank', 'banking', 'currency', 'budget', 'investment', 'stock', 'market', 'retail', 'payment', 'credit card', 'wallet', 'salary'],
      viPhrases: ['ngân hàng', 'tài chính', 'đầu tư', 'ngân sách', 'tiền lương', 'thanh toán'],
      photos: [
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=760&q=80',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=760&q=80'
      ]
    }
  ];

  const EDITORIAL_GENERAL_POOL = [
    'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=760&q=80',
    'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=760&q=80',
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=760&q=80',
    'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=760&q=80',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=760&q=80'
  ];

  const memPhotoCache = new Map();
  // Bộ nhớ đệm session cho các URL ảnh 404 để không gọi lại khi re-render
  const failedImageUrls = new Set();

  function markImageUrlFailed(url) {
    const clean = String(url || '').trim();
    if (clean) failedImageUrls.add(clean);
  }

  function isImageUrlFailed(url) {
    const clean = String(url || '').trim();
    return clean ? failedImageUrls.has(clean) : true;
  }

  function normalizeVocabLang(rawLang) {
    const normFn = root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
    if (typeof normFn === 'function') return normFn(rawLang);
    const s = String(rawLang || '').trim().toLowerCase();
    if (s === 'zh' || s.startsWith('zh-')) return 'zh';
    if (s === 'ko' || s.startsWith('ko-')) return 'ko';
    if (s === 'de' || s.startsWith('de-')) return 'de';
    if (s === 'ja' || s.startsWith('ja-')) return 'ja';
    return 'en';
  }

  function detectLangFromTerm(word, fallbackLang = 'en') {
    const w = String(word || '');
    if (/[\u3040-\u30ff]/.test(w)) return 'ja';
    if (/[\uac00-\ud7af]/.test(w)) return 'ko';
    if (/[\u4e00-\u9fff]/.test(w)) return fallbackLang === 'ja' ? 'ja' : 'zh';
    if (/^(der|die|das)\s+/i.test(w) || /[äöüß]/i.test(w)) return 'de';
    return normalizeVocabLang(fallbackLang);
  }

  /**
   * Chuẩn hóa từ vựng sang slug tên tệp ảnh WebP cho cả 5 ngôn ngữ (en, zh, ja, ko, de):
   * - Bỏ phần chú thích trong ngoặc (...), mạo từ tiếng Đức (der/die/das)
   * - Trim, chuyển chữ thường, đổi khoảng trắng & gạch chéo thành '-'
   * - Giữ ký tự chữ/số chuẩn của từng ngôn ngữ, bỏ ký tự đặc biệt dư thừa
   */
  function toVocabImageSlug(word, lang = 'en') {
    const lg = detectLangFromTerm(word, lang);
    let s = String(word || '').trim();
    if (!s) return '';

    // Bỏ chú thích trong ngoặc đơn/ngoặc toàn chiều rộng: (...), （...）
    s = s.replace(/\s*\([^)]*\)/g, '').replace(/\s*（[^）]*）/g, '').trim();

    // Bỏ mạo từ tiếng Đức ở đầu từ
    if (lg === 'de') {
      s = s.replace(/^(der|die|das)\s+/i, '').trim();
      s = s
        .replace(/ä/gi, 'ae')
        .replace(/ö/gi, 'oe')
        .replace(/ü/gi, 'ue')
        .replace(/ß/g, 'ss');
    }

    s = s.toLowerCase();
    // Bỏ dấu hiệu mẫu câu như 〜, ~, ..., ……
    s = s.replace(/[〜~…]+/g, ' ').replace(/\.{2,}/g, ' ').trim();
    // Đổi khoảng trắng, dấu gạch chéo, gạch dưới, dấu chấm giữa sang '-'
    s = s.replace(/[\s/_·]+/g, '-');

    if (lg === 'en' || lg === 'de') {
      // Latin / ASCII: chuẩn hóa dấu phụ và lọc sạch ký tự đặc biệt
      s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      s = s.replace(/[^a-z0-9-]+/g, '');
    } else {
      // CJK / Hangul (zh, ja, ko): giữ ký tự chữ & số Unicode hợp lệ
      s = s.replace(/[^\p{L}\p{N}-]+/gu, '');
    }

    s = s.replace(/-+/g, '-').replace(/^-+|-+$/g, '');
    return s;
  }

  const DEFAULT_CDN_MISSING_EN_SLUGS = new Set("a,a-piece-of-cake,aberration,abide-by-the-law,abortion,about,absence,absenteeism,absolute,absorb,abuse,academic,academic-rigor,academic-year,academy,acceptable,acceptance,accidental,accidentally,accompany,accordance,accountability,accuracy,accurate,accusation,accuse,accustomed,acre,activate,active-commuting,activist,actress,actual,acumen,adamant,adapt-to,add,adequate,adequately,adhere,adjourn,administer,administrative,adolescent,adopted-child,adoption,adviser,aesthetic-value,affair,affirmative-action,affluent-society,affordable-housing,afraid,afterward,again,aged,ageing-population,agency,aggression,agricultural,agriculture,agrochemicals,ahead,ahead-of-schedule,air-conditioner,air-quality,albeit,alert,algorithmic-bias,alien,align,alike,all,allocate-resources,allocation,altitude,altruism,aluminum,alumni,amalgamate,amaze,ambulance,amid,amuse,amusing,anachronism,analysis,analyst,analyze,ancestors,ancestral-roots,anchor,angel,angle,animation,annoy,annual-leave,annual-report,anonymous,another,antithesis,any,anybody,anymore,anyone,anything,anywhere,apart,apology,apparently,appealing,appetizer,applicable,approve,aquifer-depletion,arbitration,architectural-heritage,area,arena,arguably,arise,armed,armor,array,arrow,artistic-expression,artwork,as,ash,aside,asleep,aspire,assertion,assiduous,assign,assistant,associate,associated,assure,astonishing,astronomy,atom,attendee,attention,attorney,attribute,audio,auspicious,automatic,autonomous-vehicle,autonomy,avant-garde,avenue,aviation-emissions,await,awake,awesome,bachelors-degree,backing,backorder,backpack,backward,bacteria,baggage,baggage-claim,balance-sheet,balanced,ball,balloon,ballot,banking,bankruptcy,banner,banquet,barcode,bare,barely,barn,barrel,base,based,bath,battlefield,be,be-accustomed-to,be-capable-of,be-eligible-for,be-enthusiastic-about,be-responsible-for,be-vulnerable-to,bean,beast,become,beg,begin,behalf,behind-schedule,being,beloved,bench,benchmark,beneficial,beneficiary,benefit-package,best,betray,between,big,bilingualism,bind,binding,biodegradable,bioethics,biological,bipartisan-consensus,birth-rate-decline,biscuit,bishop,bit,blackboard,blade,blank,blend,blender,bless,blessing,block,boarding-gate,boarding-school,boardroom,bolster,boot,botanical-garden,both,bottleneck,bound,boy,boyfriend,brain-drain,brainstorm,brand-endorsement,breach,breadwinner,break-a-record,break-the-habit,break-the-ice,breast,breath,breathing,bridge-the-wealth-gap,brief,brilliant,broadcaster,broaden-horizons,broaden-ones-horizons,broadly,bronze,brother-in-law,brown,brush-teeth,bubble,buck,buddy,buffer,bug,bulk,bullet,bulletin-board,bureaucratic-red-tape,bury,bush,buyer,by-leaps-and-bounds,cabin,cable,cake,camp,can,cancelled,candle,candy,canvas,capability,capitalism,carbon,carbon-neutrality,card,cardiovascular-fitness,cargo,carpooling,carry-on-bag,cart,carve,casino,catalyst,catalyst-of-paradigm,catch-sight-of,catch-up-with,cater,cattle,cautious,ceiling,cell,cemetery,cent,center,central,certain,chairman,chairperson,challenge,characterize,charity,charm,chart,charter,check-in-counter,checkout-counter,cheer,cheese,chemical,chief,child,childcare-subsidy,children,choir,chronic-disease,chronological,chunk,church,cigarette,circle-back,circuit,circumvent,civic-amenities,civic-duty,civil,civilization,clandestine,clarity,class,classic,classification,classify,clause,clay,clerk,clientele,cling,clinic,clinical,clip,clock,close-knit-family,closely,closure,clothing,cloud-computing,coalesce,cocktail,cogent,cognitive-flexibility,coincidence,collateral,collect,collective,collector,collision,colloquial-expression,colony,color,colorful,combat,come,command,commander,commentary,commentator,commerce,commercialization-of-sport,committee,commodity,communication,commuting-time,compact-car,companion,company,compassion,compel,compensation,compete,competence,completion,complexity,complicate,complimentary-breakfast,comply,compound,compound-interest,conference,conference-call,confidential,configure,confuse,congestion-charge,connected,consignment,consist,consistent,constraint,construction,consultation,consumerism,contactless-payment,contain,content-creator,continuous,contractor,contractual,conundrum,conveniently,convention,cooking,coral-bleaching,corn,corporate-sponsorship,correct,correctly,correlate,correspondence,corridor,corroborate,cost-of-living-crisis,cosy,couch,could,counselor,counteroffer,coupon,course,craftsmanship,cram-for,crate,crazy,cream,credentials,creditworthiness,creditworthy,critical-thinking,crop-yield,cross-cultural-empathy,crude-oil,cryptocurrency,cultivate,cultural-assimilation,cultural-commodification,cultural-enrichment,cultural-exchange,cultural-homogenization,cultural-repository,curate-an-exhibition,currency-exchange,custodian-of-tradition,customer-review,customize,dad,daily-routine,dairy-products,dancing,data-analytics,data-privacy,dataset,daughter-in-law,day,deal,decide,decidedly,deductible,definite,definitely,delayed,deleterious,deliverable,demographic-shift,depend,dependency-ratio,deploy,depreciation,desalination,descendants,describe,devote-oneself-to,diamond,diaspora,dichotomy,different,differently,difficult,digestion,digital,digital-detox,digital-literacy,diminish,dining-room,dinner,direct-flight,directly,dirt,discover,dish,disposable-income,dispose-of,distribute,distributor,district,diversify-investments,do,do-good-to,do-harm-to,do-someone-a-favor,do-the-laundry,dominate,downtown,drawing,dressed,driving,drop,drop-out-of,drug,drum,drunk,dual-income-household,due,dust,duty,dvd,each,early,earn-a-living,earth,eastern,easy,eat,economic,economic-downturn,economic-integration,edit,editor,editorial-integrity,educated,educational,effectively,efficacious,egalitarian-society,eight,eighteen,eighty,either,elective-course,electric,electric-mobility,electronic,eleven,elite-athlete,emergency,emergency-fund,emigrate,empirical-evidence,employment,empowerment,encompass,encourage,encrypt,endangered-language,endeavor,energy-conservation,energy-grid-stability,energy-transition,engine,engineering,enough,enroll,enroll-in,entrepreneurship,environmental-degradation,environmental-footprint,ephemeral,epitome,equal-pay,equitable,equivocal,error,esoteric,even,event,every,everybody,everyone,everything,exactly,example,except,exciting,expected,expedition,experienced,express-train,expression,extinction,extract-raw-materials,fabricate,face-the-music,fall-out-with,false,famine-relief,fantastic,farming,fastidious,father-in-law,favorite,feed-the-pet,feeling,few,fiance,fiancee,fiber,fiber-optic,fifteen,fifth,fifty,fight,fighting,filial-piety,fill,final-exam,finalize,financial,financial-independence,find,fintech,firewall,first,fiscal-stimulus,fishing,five,fix,fixed,flash-flood,flying,focus,folklore,food-allergy,food-security,for,force,foreign-language,foreigner,forever,form,formative-years,forty,fossil-fuel-depletion,fossil-fuels,foster,foster-parents,four,fourteen,fourth,frame,franchise,free,free-shipping,freight,freight-logistics,freshman,freshwater-scarcity,frighten,frightening,frog,from,frozen,frugality,fuel,full,full-time,fun,functionalism,further,future,gadget,gala,galvanize,game,gap,garage,garbage,gas,gender-parity,generally,genetically-modified-crops,gentle,gentleman,gentrification,geopolitical-stability,geothermal-power,get,get-along-with,ghost,gig-economy,girl,girlfriend,glad,global-marketplace,glove,go,god,godfather,gold,golf,grain,gram,grandchildren,grandparent,grassroots-movement,gray,great-grandparents,greenhouse-gas-emissions,grocery,grocery-store,gross-income,group,growth,guard,guardian,guideline,guy,half-brother,hall,hang,hang-out-clothes,happen,he,headmaster,headset,heart-rate,heating,heavily,hegemony,her,herbs,hero,hers,herself,hey,high-rise-residential,him,himself,his,historic-preservation,hockey,hole,holistic-development,holistic-therapy,homemaker,homeownership,homestay,horror,hospitable,hospitality-industry,hostel,housekeeping,how,human,human-resources,hundred,hybrid-schedule,hydrated,i,idiosyncrasy,ignition,imagine,immediate-family,immigration,immune-resilience,imperative,implication,importance,impression,impulse-buying,in-good-shape,in-laws,incentive,include,included,including,inclusive-education,indeed,indigenous-traditions,indirect,indispensable,indoors,industry,inflationary-pressure,inherent,inquiry,inspector,installment,instruction,insurance-policy,intangible-heritage,intelligence,interdependence,interface,intermission,intern,international,interoffice,interpersonal-skills,intersection,intricate,investigative,involved,iron-the-clothes,it,its,itself,jeopardize,jewelry,joint-account,joke,judicial-impartiality,juice,jungle,juvenile-delinquency,juxtapose,keep,keep-an-eye-on,keep-in-loop,keep-in-touch-with,keep-ones-promise,keep-pace-with,keynote-speaker,kick,killing,kilogram,kilometer,kindergarten,kiss,knock,labour-shortage,lady,language-acquisition,language-barrier,large,latency,laughter,lay,layer,layover,leading,learning,least,leave-a-tip,lecture-hall,ledger,left,letterhead,lie,life,life-expectancy,lifelong-learning,line,liquid,liquidation,listener,literary-masterpiece,litigation,little,live-stream,living,living-beyond-ones-means,loading-dock,local,local-handicrafts,located,long,lose-touch-with,lost,lot,lover,low,lucky,lunch,machine,machinery,mad,magic,magnanimous,mail,main,mainly,maintenance,major-in,make-a-contribution-to,make-up-ones-mind,make-use-of,mall,man,manager,manner,manufacturer,many,marginalized-groups,marine-ecosystem,marine-sanctuary,mark,market-saturation,marketing,marriage,marry,mass-rapid-transit,masters-degree,materialistic-values,math,mathematics,maybe,me,media-literacy,medical-record,medication,meditation,meet,meet-the-demand,megacity,memorandum,memorize,mental,mental-health,mental-well-being,metropolitan-hub,microplastic-pollution,microplastics,midnight,might,mileage,mine,minutes,mission-statement,mitigate,mitigate-climate-change,mixture,mock-exam,model,modern,modernize,modify,moon,mop-the-floor,more,mortgage-repayment,most,mostly,motorcycle,movie,much,mud,multiculturalism,multinational-corporation,mum,municipal-infrastructure,must,mutually,my,myself,mystery,name,nation,national-identity,national-pride,national-sovereignty,native,naturally,near,necessarily,needle,neighbor,neighborhood,neither,net-profit,neural-network,new,newlyweds,niche,night,nine,nineteen,ninety,no,nobody,non-verbal-cues,none,nor,northern,not,nothing,notion,now,nowhere,nuclear-fission,nurture-resilience,nut,nutritional-value,obsolescence,occasion,occupancy,ocean-acidification,oclock,of,off,officer,offshore-wind-farm,oh,ok,older-brother,olive-oil,omnipresent,on-behalf-of,on-the-verge-of,one,one-way-ticket,opportunity,organic-farming,organization,organize,organized,organizer,orient,originally,ostensible,other,ought,ours,ourselves,out-of-stock,outdoors,outlets,overhaul,overprotective-parenting,ozone-layer,page,paint,painter,painting,pale,panacea,panel-discussion,paradigm,paradigm-shift,paradox,parent,parenting,parking,part,participate,particular,particularly,pass-with-flying-colors,pay-a-compliment,pay-a-visit-to,pay-attention-to,payroll,pedagogy,pedestrian-friendly,peer-reviewed-journal,penny,pension-burden,per,percent,perfectly,performance-enhancing-drugs,perhaps,perishable,pervasive,pervasive-commercials,pharmaceutical,photographer,photography,physical,physical-education,physical-exertion,planned-obsolescence,planning,plant-based-diet,play,play-a-vital-role-in,play-truant,pleased,pleasure,podium,poison,poisonous,policeman,politics,population-density,possibly,poster,poultry,powder,power,pragmatic,pray,prayer,precaution,precedented,prediction,premium,prepare,prepared,presentation,preside,pressure,presumption-of-innocence,pretend,preventive-medicine,previous,priest,primary,prince,princess,principal,printing,prioritize,prisoner,private,prize,procurement,producer,professional,profound,program,projected,projection,proper,properly,proposal,protein,prove,psychological-burnout,public-art-installation,public-expenditure,public-healthcare,public-opinion,public-relations,public-transit,punctuality,purchase-order,put,put-on-makeup,put-pressure-on,quality-assurance,quarterly,question,quick,quintessential,racing,railway,raise-awareness-of,reader,reading,ready,real,real-estate,reality,realize,recent,recidivism,recognize,recording,recreational-facility,red,redundancy,reflect,reforestation,refreshments,refrigerator,regulatory-framework,rehabilitation,reimburse,reimbursement,relate,related,relation,relaxing,religion,religious,remain,remittance,remote-work,remove,renewable-tech,renovation,repeated,reproducibility,research-funding,research-paper,resilience,resource-scarcity,result-from,reunion,revenue-generation,rich,rigid,rigorous-methodology,rising-sea-levels,roadworthiness,robot,rock,role,roll,romantic,roof,rope,round-trip-ticket,royal,run-errands,run-in-the-family,runner,runny-nose,rural-to-urban-migration,safety,salad,same,sand,sauce,savory,scenic-route,school,scientific,scientific-breakthrough,screen-addiction,scrutinize,sea,sea-level-rise,seafood,season,seasonal-influx,secondary,section,security-check,seed,sell,seller,semiconductor,senior,sensationalism,separate,seriously,servant,set-a-goal,set-a-good-example,set-an-alarm,seven,seventeen,seventy,sewage,sex,shall,shantytown,she,shopping,shopping-mall,shredder,shut,shuttle,silver,similarly,simply,sing,singing,single-parent-family,single-use-plastic,sir,sit,six,sixteen,sixty,skilled-immigration,sky,small,smoking,soccer,social,social-mobility,social-welfare,society,socioeconomic-status,sock,soft,soil-erosion,soil-fertility,solar-photovoltaic,solvency,some,somebody,someone,something,son-in-law,sore,sort,soup,southern,space-exploration,special,specifically,specification,specify,speech,spending,spices,spirit,spoken,sport,sportsmanship,sprain,stagnant,stair,staircase,standard,state,state-patronage,statistic,stay-up-late,steam,step,stepmother,stipulate,stir-fry,stockroom,story,strange,street-vendor,strength-training,strike,string,strongly,studio-apartment,study-room,style,subliminal-advertising,subsidiary,subsidize-public-transit,substance,successfully,sudden,suite,summarize,supply-chain-resilience,supporter,surely,surprising,survey,survive,sustainability,sustainable-agriculture,sustainable-aquaculture,sustainable-consumption,sweater,sweep-the-floor,switch,symbol,take-a-nap,take-for-granted,take-measures,take-pride-in,take-responsibility-for,tangible,tape,target-demographic,tariff,tariff-barrier,tax-revenue,team-camaraderie,technique,technological-breakthrough,technology,teenage,telecommuting,television,ten,tender,terminal,thank,that,the,theater,their,theirs,them,themselves,these,they,thing,think,think-outside-the-box,thinking,third,thirteen,thirty,this,those,three,throat,throw,tie-the-knot,till,timeless-appeal,to,together,tongue,touch-down,tourism,toward,tower,town,toxic-fumes,toy,track-an-order,traffic-congestion,trainer,trash,traveler,treat-someone,tree,trick,trouble,truck,true,truth,try,tsunami,twelve,twenty,twins,two,two-factor-authentication,tyre,ubiquitous,ubiquitous-connectivity,ultra-processed-food,understand,understanding,unfortunately,union,unit,united,upon,urban-sprawl,urbanization,us,used,user,usual,vacation,vacuum-cleaner,valuable,various,vegetable,very,viable,video,virtual-workspace,visit,vocational-school,voucher,wait,waitress,walking,wall,warehouse,warn,washing,waterborne-disease,way,we,web,wellbeing,what,whatever,whenever,where,which,white-collar-crime,whole,wholesale,whose,why,widower,wild,window-seat,wipe-out,wise,with,within,without,woman,wonder,word,workforce-productivity,working,workshop,world,worry,worse,worst,would,write,writing,written,yeah,year,yellow,yes,you,younger-sister,your,yours,yourself,youth".split(',').filter(Boolean));
  let viMeaningToEnCdnSlugMap = null;
  let validDefaultEnPackSlugsSet = null;

  function normalizeViLookupKey(rawVi) {
    return String(rawVi || '')
      .toLowerCase()
      .replace(/\([^)]*\)/g, ' ')
      .split(/[,;/•·]/)[0]
      .replace(/\s+/g, ' ')
      .trim();
  }

  function ensureDefaultCdnIndexes() {
    if (viMeaningToEnCdnSlugMap && validDefaultEnPackSlugsSet) {
      return { viMap: viMeaningToEnCdnSlugMap, enSet: validDefaultEnPackSlugsSet };
    }
    const packsRaw = root.TeleCore?.VocabPacks?.PACKS_RAW;
    const expandFn = root.TeleCore?.VocabPacks?.getExpandedPackItems;
    if (!Array.isArray(packsRaw) || !packsRaw.length || typeof expandFn !== 'function') return null;
    const map = new Map();
    const enSet = new Set();
    for (const p of packsRaw) {
      if ((p.lang || 'en') !== 'en' && /^(zh|ko|de|ja)_/.test(String(p.id || ''))) continue;
      const items = expandFn(p.id) || [];
      for (const it of items) {
        if ((it.lang || 'en') !== 'en') continue;
        const slug = toVocabImageSlug(it.word, 'en');
        if (!slug || slug.length < 2 || DEFAULT_CDN_MISSING_EN_SLUGS.has(slug)) continue;
        enSet.add(slug);
        const fullVi = String(it.translation || '').toLowerCase().replace(/\([^)]*\)/g, ' ');
        for (const seg of fullVi.split(/[,;/•·]/)) {
          const k = seg.replace(/\s+/g, ' ').trim();
          if (k.length >= 2 && !map.has(k)) map.set(k, slug);
        }
      }
    }
    viMeaningToEnCdnSlugMap = map;
    validDefaultEnPackSlugsSet = enSet;
    return { viMap: map, enSet };
  }

  function isUsingDefaultFlatCdn(cfg) {
    return String(cfg?.baseUrl || '').includes('ezreal0407/storage-imgs');
  }

  function buildCdnImageUrl(word, opts = {}) {
    const cfg = getActiveCdnConfig();
    const lg = detectLangFromTerm(word, opts.lang || 'en');
    const defaultFlat = isUsingDefaultFlatCdn(cfg);

    if (defaultFlat) {
      const idx = ensureDefaultCdnIndexes();
      let enSlug = '';
      if (lg === 'en') {
        const cand = toVocabImageSlug(word, 'en');
        if (!cand || cand.length < 2 || DEFAULT_CDN_MISSING_EN_SLUGS.has(cand)) return '';
        if (idx?.enSet && !idx.enSet.has(cand)) return '';
        enSlug = cand;
      } else {
        const viKey = normalizeViLookupKey(opts.translation || '');
        if (idx?.viMap && viKey && idx.viMap.has(viKey)) {
          enSlug = idx.viMap.get(viKey);
        } else {
          return '';
        }
      }
      return `${cfg.baseUrl}/${enSlug}${cfg.ext}`;
    }

    const slug = toVocabImageSlug(word, lg);
    if (!slug) return '';
    const encodedSlug = /^[a-z0-9-]+$/.test(slug) ? slug : encodeURIComponent(slug);
    const isIsolated = opts.style === 'isolated' || Boolean(opts.isVisualPack);
    const langPrefix = lg === 'en' ? '' : `${lg}/`;
    if (isIsolated) {
      return `${cfg.baseUrl}/${cfg.visualSubdir}/${langPrefix}${encodedSlug}${cfg.ext}`;
    }
    return `${cfg.baseUrl}/${langPrefix}${encodedSlug}${cfg.ext}`;
  }

  function hashString(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function escapeRegex(str) {
    return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function matchesEnglishWhole(termLower, candidate) {
    if (!termLower || !candidate) return false;
    if (termLower === candidate) return true;
    return new RegExp(`\\b${escapeRegex(candidate)}\\b`, 'i').test(termLower);
  }

  function matchesViWhole(viLower, phrase) {
    if (!viLower || !phrase) return false;
    const esc = escapeRegex(phrase.toLowerCase());
    return new RegExp(`(^|[\\s,.;:/()\\-])${esc}($|[\\s,.;:/()\\-])`, 'i').test(viLower);
  }

  function isAbstractNonVisualItem(item) {
    const key = String(item?.word || '').trim().toLowerCase();
    if (!key || ABSTRACT_NO_PHOTO_WORDS.has(key)) return true;
    const pos = String(item?.grammarTag || item?.pos || '').toLowerCase();
    if (
      pos === 'adv' ||
      pos === 'prep' ||
      pos === 'conj' ||
      pos === 'pron' ||
      pos === 'det' ||
      pos.includes('trạng từ') ||
      pos.includes('liên từ') ||
      pos.includes('giới từ') ||
      pos.includes('đại từ')
    ) {
      return true;
    }
    return false;
  }

  function resolveInstantCardImage(item, variantOffset = 0) {
    if (!item) return '';
    if (item.imageUrl && /^https:\/\//i.test(item.imageUrl) && variantOffset === 0 && !isImageUrlFailed(item.imageUrl)) {
      return item.imageUrl;
    }
    const key = String(item.word || '').trim().toLowerCase();
    if (!key) return '';
    if (variantOffset === 0 && isAbstractNonVisualItem(item)) {
      return '';
    }
    if (variantOffset === 0 && memPhotoCache.has(key)) {
      const cached = memPhotoCache.get(key);
      if (!isImageUrlFailed(cached)) return cached;
    }
    if (variantOffset === 0 && item.videoThumbnail && /^https:\/\//i.test(item.videoThumbnail) && !isImageUrlFailed(item.videoThumbnail)) {
      return item.videoThumbnail;
    }
    if (variantOffset === 0 && item.url && item.url.includes('youtube.com/watch')) {
      const m = item.url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
      if (m?.[1]) {
        const ytThumb = `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`;
        if (!isImageUrlFailed(ytThumb)) return ytThumb;
      }
    }
    const viLower = String(item.translation || '').trim().toLowerCase();
    const h = hashString(key) + variantOffset;
    for (const cat of SEMANTIC_PHOTO_LIBRARY) {
      const hitEn = cat.enWords.some((ew) => matchesEnglishWhole(key, ew));
      const hitVi = !hitEn && cat.viPhrases.some((vp) => matchesViWhole(viLower, vp));
      if (hitEn || hitVi) {
        const picked = cat.photos[h % cat.photos.length];
        if (!isImageUrlFailed(picked)) return picked;
      }
    }
    if (variantOffset > 0) {
      return EDITORIAL_GENERAL_POOL[h % EDITORIAL_GENERAL_POOL.length];
    }
    return '';
  }

  function normalizeItemInput(itemOrWord, translation = '', grammarTag = '', opts = {}) {
    if (itemOrWord && typeof itemOrWord === 'object') {
      return {
        ...itemOrWord,
        word: String(itemOrWord.word || '').trim(),
        translation: String(itemOrWord.translation ?? translation ?? '').trim(),
        grammarTag: String(itemOrWord.grammarTag ?? itemOrWord.pos ?? grammarTag ?? '').trim(),
        lang: normalizeVocabLang(opts.lang || itemOrWord.lang || itemOrWord.studyLanguage || 'en')
      };
    }
    return {
      word: String(itemOrWord || '').trim(),
      translation: String(translation || '').trim(),
      grammarTag: String(grammarTag || '').trim(),
      lang: normalizeVocabLang(opts.lang || 'en')
    };
  }

  /**
   * Trả về danh sách các URL ứng viên theo đúng thứ tự ưu tiên (bỏ qua các URL đã bị 404 trong session):
   * 1. item.imageUrl (nếu có gán tay https://...)
   * 2. URL WebP trên jsDelivr CDN (ưu tiên /visual/<slug>.webp nếu style === 'isolated', sau đó /<slug>.webp)
   * 3. Fallback an toàn sang resolveInstantCardImage(item) nếu từ chưa có file .webp trên CDN
   */
  function getVisualImageCandidates(itemOrWord, translation = '', grammarTag = '', opts = {}) {
    const item = normalizeItemInput(itemOrWord, translation, grammarTag, opts);
    if (!item.word) return [];
    const cfg = getActiveCdnConfig();
    const candidates = [];
    const pushUnique = (u) => {
      const clean = String(u || '').trim();
      if (clean && /^https:\/\//i.test(clean) && !failedImageUrls.has(clean) && !candidates.includes(clean)) {
        candidates.push(clean);
      }
    };

    // 1. Ảnh gán tay trực tiếp trên thẻ từ
    if (item.imageUrl) {
      pushUnique(item.imageUrl);
    }

    // 2. Ảnh minh họa WebP từ GitHub + jsDelivr CDN (KHÔNG bị chặn bởi ABSTRACT_NO_PHOTO_WORDS)
    const isIsolated = opts.style === 'isolated' || Boolean(opts.isVisualPack);
    if (isIsolated) {
      pushUnique(buildCdnImageUrl(item.word, { lang: item.lang, translation: item.translation, style: 'isolated' }));
      pushUnique(buildCdnImageUrl(item.word, { lang: item.lang, translation: item.translation, style: 'contextual' }));
    } else {
      pushUnique(buildCdnImageUrl(item.word, { lang: item.lang, translation: item.translation, style: 'contextual' }));
    }

    // 3. Fallback an toàn sang ảnh ngữ nghĩa chọn lọc (nếu cho phép)
    const allowFallback = opts.allowFallback !== false && cfg.enableSemanticFallback;
    if (allowFallback) {
      const fallbackUrl = resolveInstantCardImage({ ...item, imageUrl: '' }, 0);
      pushUnique(fallbackUrl);
    }

    return candidates;
  }

  /**
   * API chính lấy URL ảnh minh họa từ vựng cho Bảng từ, Lướt thẻ & Gợi ý ảnh.
   */
  function getVisualThumbUrl(itemOrWord, translation = '', grammarTag = '', opts = {}) {
    const candidates = getVisualImageCandidates(itemOrWord, translation, grammarTag, opts);
    return candidates[0] || '';
  }

  /**
   * Gắn chuỗi tải ảnh thông minh cho thẻ <img>:
   * - Tự động bỏ qua URL đã 404 trong session (không spam request 404)
   * - Khi 1 nguồn lỗi, ghi vào failedImageUrls và chuyển mượt sang ứng viên tiếp theo
   * - Nếu tất cả ứng viên đều không có, ẩn êm khung chứa ảnh (không bao giờ hiện icon ảnh vỡ)
   */
  function attachSmartImageFallback(imgEl, containerEl, itemOrWord, translation = '', grammarTag = '', opts = {}) {
    if (!imgEl) return '';
    const candidates = getVisualImageCandidates(itemOrWord, translation, grammarTag, opts);
    const hideContainer = () => {
      imgEl.removeAttribute('src');
      if (containerEl) {
        containerEl.hidden = true;
        containerEl.style.display = 'none';
        containerEl.classList.add('is-media-empty');
      } else {
        imgEl.hidden = true;
        imgEl.style.display = 'none';
      }
      opts.onAllFailed?.();
    };

    if (!candidates.length) {
      hideContainer();
      return '';
    }

    let cursor = 0;
    imgEl.onerror = () => {
      const failedUrl = candidates[cursor] || imgEl.currentSrc || imgEl.src;
      markImageUrlFailed(failedUrl);
      cursor += 1;
      while (cursor < candidates.length && isImageUrlFailed(candidates[cursor])) {
        cursor += 1;
      }
      if (cursor < candidates.length) {
        imgEl.src = candidates[cursor];
      } else {
        imgEl.onerror = null;
        hideContainer();
      }
    };

    imgEl.onload = () => {
      if (containerEl) {
        containerEl.hidden = false;
        containerEl.style.display = '';
        containerEl.classList.remove('is-media-empty');
      }
      opts.onLoaded?.(imgEl.currentSrc || imgEl.src);
    };

    imgEl.src = candidates[0];
    return candidates[0];
  }

  function hydrateLiveVocabPhoto(item, imgElement, onResolvedUrl = null) {
    if (!item || !imgElement) return;
    if (item.imageUrl && /^https:\/\//i.test(item.imageUrl) && !isImageUrlFailed(item.imageUrl)) return;
    if (isAbstractNonVisualItem(item)) return;
    const key = String(item.word || '').trim().toLowerCase();
    if (!key) return;
    if (memPhotoCache.has(key)) {
      const cached = memPhotoCache.get(key);
      if (cached && !isImageUrlFailed(cached)) {
        imgElement.src = cached;
        onResolvedUrl?.(cached);
      }
      return;
    }
    if (typeof chrome !== 'undefined' && chrome.runtime?.id) {
      chrome.runtime.sendMessage(
        {
          type: 'FETCH_VOCAB_IMAGE',
          word: item.word || '',
          translation: item.translation || ''
        },
        (resp) => {
          void chrome.runtime?.lastError;
          if (resp?.ok && resp.imageUrl && /^https:\/\//i.test(resp.imageUrl) && !isImageUrlFailed(resp.imageUrl)) {
            memPhotoCache.set(key, resp.imageUrl);
            imgElement.src = resp.imageUrl;
            onResolvedUrl?.(resp.imageUrl);
          }
        }
      );
    }
  }

  root.TeleCore.VocabVisuals = {
    get VOCAB_CDN_CONFIG() {
      return getActiveCdnConfig();
    },
    SEMANTIC_PHOTO_LIBRARY,
    EDITORIAL_GENERAL_POOL,
    failedImageUrls,
    setCdnBaseUrl,
    toVocabImageSlug,
    buildCdnImageUrl,
    markImageUrlFailed,
    isImageUrlFailed,
    getVisualImageCandidates,
    getVisualThumbUrl,
    attachSmartImageFallback,
    resolveInstantCardImage,
    hydrateLiveVocabPhoto
  };
})();
