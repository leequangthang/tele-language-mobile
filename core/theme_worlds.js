/*! Tele Language v5.5.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__THEME_WORLDS_LOADED__) return;
  root.TeleCore.__THEME_WORLDS_LOADED__ = true;

  const THEME_CATEGORIES = [
    { id: 'all', labelVi: 'Tất cả chủ đề' },
    { id: 'mascot', labelVi: '🐾 Theo 6 Linh Thú' },
    { id: 'pastel', labelVi: 'Pastel Minimalist' },
    { id: 'cyber', labelVi: 'Dark / AMOLED Cyber' },
    { id: 'nature', labelVi: 'Nature / Cozy Lo-fi' },
    { id: 'paper', labelVi: 'Paper / Editorial Warm' },
    { id: 'glass', labelVi: 'Gradient Glassmorphism' }
  ];

  const WORLD_THEMES = {
    'studio-indigo': {
      id: 'studio-indigo',
      category: 'cyber',
      emoji: '',
      name: 'Studio v3.6 Indigo-Slate',
      subtitleVi: 'Chuẩn Màu Studio v3.6',
      nameVi: 'Studio v3.6 Indigo',
      badge: 'Studio v3.6',
      darkSidebarInLight: true,
      showGoalRing: true,
      tagline: 'Hệ màu chuẩn Tele Language: Thanh bên Midnight Indigo kết hợp nền Frosted Slate sắc nét',
      heroPhoto: 'assets/wallpapers/studio-indigo-aurora.jpg',
      outerBg: 'linear-gradient(155deg, #1E243B 0%, #121629 100%)',
      outerPattern: 'radial-gradient(circle at 20% 25%, rgba(99, 116, 255, 0.14) 0%, transparent 48%)',
      light: {
        shellBg: '#EEF2F7',
        sidebarBg: '#0D1021',
        sidebarText: '#F1F5FF',
        sidebarMuted: '#8592B2',
        sidebarBorder: '#1E2540',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F4F7FB',
        border: '#E2E8F0',
        text: '#0F172A',
        textSoft: '#334155',
        muted: '#64748B',
        accent: '#4B6BFB',
        accentSecondary: '#0EA5E9',
        heroGrad: 'linear-gradient(135deg, #1D3268 0%, #2B4C9B 55%, #4B6BFB 100%)'
      },
      dark: {
        shellBg: '#121629',
        sidebarBg: '#0D1021',
        sidebarText: '#F1F5FF',
        sidebarMuted: '#8592B2',
        sidebarBorder: '#1E2540',
        surfaceBg: '#191F36',
        elevatedBg: '#212845',
        border: '#2A3356',
        text: '#F1F5FF',
        textSoft: '#C2CBE6',
        muted: '#8592B2',
        accent: '#6374FF',
        accentSecondary: '#38BDF8',
        heroGrad: 'linear-gradient(135deg, #1E295B 0%, #2C3E86 55%, #465CE0 100%)'
      }
    },

    'studychill-storybook': {
      id: 'studychill-storybook',
      category: 'paper',
      alsoInMascot: true,
      featuredStorybook: true,
      emoji: '📖',
      name: 'StudyChill Tactile Storybook',
      subtitleVi: 'Sách Truyện Vẽ Tay × Phím Cơ Học',
      nameVi: 'Sách Truyện StudyChill',
      badge: 'Storybook ★',
      showGoalRing: true,
      tagline: 'Nền giấy kem ấm dịu mắt, viền mực xanh đen sắc nét, bóng khối cứng 3 pha & sao đêm dịu êm',
      heroPhoto: 'assets/wallpapers/alpine-hallstatt-glow.jpg',
      outerBg: 'linear-gradient(155deg, #FBF5E9 0%, #F4EFE2 100%)',
      outerPattern: 'radial-gradient(rgba(19, 33, 59, 0.085) 1.15px, transparent 1.15px)',
      light: {
        shellBg: '#FBF5E9',
        sidebarBg: '#FFFDF8',
        sidebarText: '#13213B',
        sidebarMuted: '#4E5D6C',
        sidebarBorder: '#13213B',
        surfaceBg: '#FFFDF8',
        elevatedBg: '#F4EFE2',
        border: '#13213B',
        text: '#13213B',
        textSoft: '#273854',
        muted: '#4E5D6C',
        accent: '#E09F24',
        accentFill: '#F2B84B',
        accentSecondary: '#8CB84A',
        heroGrad: 'linear-gradient(135deg, #13213B 0%, #1F355C 54%, #2B4C7E 100%)'
      },
      dark: {
        shellBg: '#0C1830',
        sidebarBg: '#091326',
        sidebarText: '#F4F8FF',
        sidebarMuted: '#94A9CC',
        sidebarBorder: '#334E7B',
        surfaceBg: '#132342',
        elevatedBg: '#1A2F56',
        border: '#334E7B',
        text: '#F4F8FF',
        textSoft: '#CEDBF2',
        muted: '#94A9CC',
        accent: '#F5C451',
        accentFill: '#F5C451',
        accentSecondary: '#4ADE80',
        heroGrad: 'linear-gradient(135deg, #081122 0%, #13274C 54%, #213F75 100%)'
      }
    },

    'aio-stationery': {
      id: 'aio-stationery',
      category: 'paper',
      emoji: '',
      name: 'AIO Warm Stationery',
      subtitleVi: 'Sổ Tay Washi Ấm Áp',
      nameVi: 'Sổ Tay Washi Ấm',
      badge: 'Washi Kraft',
      showGoalRing: true,
      tagline: 'Tông giấy yến mạch ấm áp kết hợp điểm nhấn cam đất Terracotta cổ điển dịu mắt',
      heroPhoto: 'assets/wallpapers/cozy-rainy-sanctuary.jpg',
      outerBg: 'linear-gradient(160deg, #ECEAE2 0%, #E3E1D7 100%)',
      outerPattern: 'radial-gradient(rgba(130, 114, 84, 0.08) 1px, transparent 1px)',
      light: {
        shellBg: '#E7E7DF',
        sidebarBg: '#F4F0E4',
        sidebarText: '#241F17',
        sidebarMuted: '#706654',
        sidebarBorder: '#DDD5C1',
        surfaceBg: '#FCFBF7',
        elevatedBg: '#F3EFE3',
        border: '#DDD5C2',
        text: '#231E15',
        textSoft: '#4A4133',
        muted: '#756B58',
        accent: '#D4603A',
        accentSecondary: '#4E7A66',
        heroGrad: 'linear-gradient(135deg, #F6F2E7 0%, #EFE8D5 100%)'
      },
      dark: {
        shellBg: '#1B1814',
        sidebarBg: '#24201B',
        sidebarText: '#F5EFE4',
        sidebarMuted: '#A69B88',
        sidebarBorder: '#383129',
        surfaceBg: '#27231D',
        elevatedBg: '#312B24',
        border: '#3F372E',
        text: '#F5EFE4',
        textSoft: '#D7CCB8',
        muted: '#9E927E',
        accent: '#E27A53',
        accentSecondary: '#6BB39B',
        heroGrad: 'linear-gradient(135deg, #2A241E 0%, #221D18 100%)'
      }
    },

    'pastel-bento': {
      id: 'pastel-bento',
      category: 'pastel',
      emoji: '',
      name: 'Pastel Bento Airy',
      subtitleVi: 'Pastel Periwinkle Dịu Mắt',
      nameVi: 'Pastel Bento',
      badge: 'Pastel Bento',
      showGoalRing: true,
      tagline: 'Phối màu Pastel Periwinkle nhẹ nhàng, chữ rõ nét dịu mắt khi học lâu',
      heroPhoto: 'assets/wallpapers/studio-daylight-prism.png',
      outerBg: 'linear-gradient(155deg, #E8ECFB 0%, #F3F5FE 100%)',
      outerPattern: 'radial-gradient(circle at 22% 20%, rgba(99, 102, 241, 0.09), transparent 50%)',
      light: {
        shellBg: '#F4F6FD',
        sidebarBg: '#FFFFFF',
        sidebarText: '#1E2640',
        sidebarMuted: '#6D7896',
        sidebarBorder: '#E4E8F7',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F7F8FE',
        border: '#E3E8F7',
        text: '#1D243B',
        textSoft: '#3E4868',
        muted: '#6E7896',
        accent: '#5465FF',
        accentSecondary: '#0EA5E9',
        heroGrad: 'linear-gradient(132deg, #3C4CE0 0%, #5E6DF6 56%, #7E8CEB 100%)'
      },
      dark: {
        shellBg: '#121524',
        sidebarBg: '#171B2E',
        sidebarText: '#F3F5FF',
        sidebarMuted: '#949EC0',
        sidebarBorder: '#262C47',
        surfaceBg: '#1A1F35',
        elevatedBg: '#222844',
        border: '#2E3659',
        text: '#F3F5FF',
        textSoft: '#C9D0EC',
        muted: '#949EC0',
        accent: '#818CF8',
        accentSecondary: '#38BDF8',
        heroGrad: 'linear-gradient(132deg, #2D389C 0%, #4654C7 60%, #6366F1 100%)'
      }
    },

    'pastel-sky': {
      id: 'pastel-sky',
      category: 'pastel',
      mascotId: 'puff',
      emoji: '☁️',
      name: 'Puff Pastel Sky Cloud',
      subtitleVi: 'Mây Mơ Màng · Xanh Thiên Thanh Pastel',
      nameVi: 'Xanh Mây Puff',
      badge: 'Puff · Sky',
      showGoalRing: true,
      tagline: 'Tông xanh thiên thanh pha tím pastel dịu mắt đồng bộ cùng linh thú Puff Mây Mơ Màng',
      heroPhoto: 'assets/wallpapers/studio-daylight-prism.png',
      outerBg: 'linear-gradient(155deg, #E3EDFF 0%, #EEF2FF 55%, #F4F0FF 100%)',
      outerPattern: 'radial-gradient(circle at 22% 20%, rgba(91, 124, 250, 0.12), transparent 50%)',
      light: {
        shellBg: '#EDF3FC',
        sidebarBg: '#F7FAFF',
        sidebarText: '#17233D',
        sidebarMuted: '#637596',
        sidebarBorder: '#D8E5FA',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F3F7FE',
        border: '#D9E4F7',
        text: '#152039',
        textSoft: '#3A4A6B',
        muted: '#647696',
        accent: '#4F6EF7',
        accentSecondary: '#8B5CF6',
        heroGrad: 'linear-gradient(135deg, #3552D4 0%, #5B7CFA 54%, #8B5CF6 100%)'
      },
      dark: {
        shellBg: '#101528',
        sidebarBg: '#151B33',
        sidebarText: '#F1F5FF',
        sidebarMuted: '#8E9CC2',
        sidebarBorder: '#242E52',
        surfaceBg: '#18203B',
        elevatedBg: '#202A4B',
        border: '#2D3A64',
        text: '#F2F6FF',
        textSoft: '#C6D1F0',
        muted: '#8E9DC4',
        accent: '#7A96FF',
        accentSecondary: '#A78BFA',
        heroGrad: 'linear-gradient(135deg, #1E2D73 0%, #3F59D4 55%, #6D44D9 100%)'
      }
    },

    'sunny-amber': {
      id: 'sunny-amber',
      category: 'paper',
      mascotId: 'lumi',
      emoji: '⭐',
      name: 'Lumi Sunny Amber Cream',
      subtitleVi: 'Sao Tỏa Sáng · Vàng Nắng Ấm Hổ Phách',
      nameVi: 'Nắng Ấm Lumi',
      badge: 'Lumi · Amber',
      showGoalRing: true,
      tagline: 'Sắc vàng kem nắng ấm kết hợp hổ phách rạng rỡ của linh thú Lumi Sao Tỏa Sáng',
      heroPhoto: 'assets/wallpapers/alpine-hallstatt-glow.jpg',
      outerBg: 'linear-gradient(155deg, #FEF3C7 0%, #FFFBEB 58%, #FEF9C3 100%)',
      outerPattern: 'radial-gradient(circle at 24% 20%, rgba(245, 158, 11, 0.14), transparent 50%)',
      light: {
        shellBg: '#FAF3E0',
        sidebarBg: '#FFFDF6',
        sidebarText: '#2A1F0D',
        sidebarMuted: '#826A3E',
        sidebarBorder: '#EFE0B9',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#FEF8E8',
        border: '#ECDCBA',
        text: '#281D0B',
        textSoft: '#54401E',
        muted: '#836B40',
        accent: '#D97706',
        accentSecondary: '#EA580C',
        heroGrad: 'linear-gradient(135deg, #B45309 0%, #D97706 54%, #F59E0B 100%)'
      },
      dark: {
        shellBg: '#19140B',
        sidebarBg: '#221B0F',
        sidebarText: '#FEF8E8',
        sidebarMuted: '#B8A072',
        sidebarBorder: '#3B2F1A',
        surfaceBg: '#261E11',
        elevatedBg: '#312716',
        border: '#44361F',
        text: '#FEF8E8',
        textSoft: '#E5D3AD',
        muted: '#B39B6E',
        accent: '#FBBF24',
        accentSecondary: '#FB923C',
        heroGrad: 'linear-gradient(135deg, #542D07 0%, #92400E 54%, #D97706 100%)'
      }
    },

    'warm-sunset': {
      id: 'warm-sunset',
      category: 'paper',
      mascotId: 'blaze',
      emoji: '🔥',
      name: 'Blaze Warm Sunset Orange',
      subtitleVi: 'Lửa Phong Độ · Cam Hoàng Hôn Rực Rỡ',
      nameVi: 'Cam Ấm Blaze',
      badge: 'Blaze · Sunset',
      showGoalRing: true,
      tagline: 'Tông kem bơ ấm áp cùng điểm nhấn cam lửa nhiệt huyết đồng bộ linh thú Blaze',
      heroPhoto: 'assets/wallpapers/kyoto-autumn-mist.jpg',
      outerBg: 'linear-gradient(155deg, #FFEAD5 0%, #FFF6EC 60%, #FFEDD5 100%)',
      outerPattern: 'radial-gradient(circle at 22% 22%, rgba(255, 140, 0, 0.13), transparent 50%)',
      light: {
        shellBg: '#FAF0E6',
        sidebarBg: '#FFF9F3',
        sidebarText: '#2B190E',
        sidebarMuted: '#85604A',
        sidebarBorder: '#F0D7C2',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#FEF5EC',
        border: '#EED5BF',
        text: '#29180D',
        textSoft: '#573723',
        muted: '#86624C',
        accent: '#EA580C',
        accentSecondary: '#F59E0B',
        heroGrad: 'linear-gradient(135deg, #9A3412 0%, #EA580C 54%, #FF8C00 100%)'
      },
      dark: {
        shellBg: '#1A120D',
        sidebarBg: '#231811',
        sidebarText: '#FFF4EC',
        sidebarMuted: '#B89580',
        sidebarBorder: '#3D2A1E',
        surfaceBg: '#271B13',
        elevatedBg: '#332319',
        border: '#473123',
        text: '#FFF4EC',
        textSoft: '#E6C9B6',
        muted: '#B5927D',
        accent: '#FB923C',
        accentSecondary: '#FBBF24',
        heroGrad: 'linear-gradient(135deg, #5C1F0A 0%, #9A3412 55%, #EA580C 100%)'
      }
    },

    'coral-terracotta': {
      id: 'coral-terracotta',
      category: 'paper',
      mascotId: 'pomo',
      emoji: '❤️‍🔥',
      name: 'Pomo Coral Terracotta',
      subtitleVi: 'Đậu Năng Lượng · Đỏ San Hô Terracotta',
      nameVi: 'San Hô Pomo',
      badge: 'Pomo · Coral',
      showGoalRing: true,
      tagline: 'Sắc san hô Terracotta giàu năng lượng trên nền kem ấm của linh thú Pomo',
      heroPhoto: 'assets/wallpapers/cozy-rainy-sanctuary.jpg',
      outerBg: 'linear-gradient(155deg, #FFE4DE 0%, #FFF3F0 60%, #FCE7E2 100%)',
      outerPattern: 'radial-gradient(circle at 24% 20%, rgba(255, 90, 54, 0.12), transparent 50%)',
      light: {
        shellBg: '#F9ECE9',
        sidebarBg: '#FFF8F6',
        sidebarText: '#2B1613',
        sidebarMuted: '#875D56',
        sidebarBorder: '#F0D3CD',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#FEF4F1',
        border: '#EED1CB',
        text: '#291512',
        textSoft: '#57322C',
        muted: '#875E57',
        accent: '#DC3B24',
        accentSecondary: '#EA580C',
        heroGrad: 'linear-gradient(135deg, #991B1B 0%, #DC3B24 54%, #FF5A36 100%)'
      },
      dark: {
        shellBg: '#1A100F',
        sidebarBg: '#241614',
        sidebarText: '#FFF1EE',
        sidebarMuted: '#BA8F88',
        sidebarBorder: '#3E2623',
        surfaceBg: '#281917',
        elevatedBg: '#34201E',
        border: '#482D29',
        text: '#FFF1EE',
        textSoft: '#E8C5BF',
        muted: '#B78C85',
        accent: '#FF6B4E',
        accentSecondary: '#FB923C',
        heroGrad: 'linear-gradient(135deg, #5C1410 0%, #991B1B 55%, #DC3B24 100%)'
      }
    },

    'lavender-dream': {
      id: 'lavender-dream',
      category: 'pastel',
      mascotId: 'boo',
      emoji: '👻',
      name: 'Boo Lavender Dream',
      subtitleVi: 'Tinh Linh Tím · Lavender Mộng Mơ',
      nameVi: 'Tím Mộng Mơ Boo',
      badge: 'Boo · Lavender',
      showGoalRing: true,
      tagline: 'Không gian tím Lavender mộng mơ thanh thoát đồng bộ cùng linh thú Boo',
      heroPhoto: 'assets/wallpapers/studio-silk-indigo-mesh.png',
      outerBg: 'linear-gradient(155deg, #EDE9FE 0%, #F6F3FF 58%, #FAE8FF 100%)',
      outerPattern: 'radial-gradient(circle at 76% 22%, rgba(139, 92, 246, 0.13), transparent 50%)',
      light: {
        shellBg: '#F2EEFC',
        sidebarBg: '#FAF8FF',
        sidebarText: '#22173B',
        sidebarMuted: '#726296',
        sidebarBorder: '#E2D8FA',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F7F4FF',
        border: '#E1D7F8',
        text: '#201538',
        textSoft: '#46366B',
        muted: '#736396',
        accent: '#7C3AED',
        accentSecondary: '#EC4899',
        heroGrad: 'linear-gradient(135deg, #4C1D95 0%, #6D28D9 54%, #8B5CF6 100%)'
      },
      dark: {
        shellBg: '#141022',
        sidebarBg: '#1B152E',
        sidebarText: '#F6F3FF',
        sidebarMuted: '#A092C4',
        sidebarBorder: '#302650',
        surfaceBg: '#1F1935',
        elevatedBg: '#282044',
        border: '#392E5E',
        text: '#F6F3FF',
        textSoft: '#D6CBF2',
        muted: '#9E90C2',
        accent: '#A78BFA',
        accentSecondary: '#F472B6',
        heroGrad: 'linear-gradient(135deg, #35156B 0%, #5B21B6 55%, #7C3AED 100%)'
      }
    },

    'sakura-cloud': {
      id: 'sakura-cloud',
      category: 'pastel',
      mascotId: 'tako',
      emoji: '🐙',
      name: 'Sakura Cloud Minimal',
      subtitleVi: 'Mây Hồng Phấn Tinh Khôi',
      nameVi: 'Mây Hồng Sakura',
      badge: 'Sakura Pastel',
      showGoalRing: true,
      tagline: 'Sắc hồng phấn hoa anh đào pha kem trắng thanh thoát, truyền cảm hứng nhẹ nhàng',
      heroPhoto: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1400&q=84',
      outerBg: 'linear-gradient(150deg, #FCEEF2 0%, #F7EDF8 55%, #EEF2FF 100%)',
      outerPattern: 'radial-gradient(circle at 80% 20%, rgba(244, 114, 182, 0.12), transparent 50%)',
      light: {
        shellBg: '#FDF6F8',
        sidebarBg: '#FFFFFF',
        sidebarText: '#2A1822',
        sidebarMuted: '#856576',
        sidebarBorder: '#F3DEE6',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#FEF9FB',
        border: '#F1DCE4',
        text: '#281720',
        textSoft: '#523645',
        muted: '#866878',
        accent: '#DB2777',
        accentSecondary: '#6366F1',
        heroGrad: 'linear-gradient(135deg, #9D174D 0%, #DB2777 55%, #EC4899 100%)'
      },
      dark: {
        shellBg: '#191117',
        sidebarBg: '#21161E',
        sidebarText: '#FDF2F8',
        sidebarMuted: '#B894A7',
        sidebarBorder: '#382432',
        surfaceBg: '#241821',
        elevatedBg: '#2E1F2A',
        border: '#422B3C',
        text: '#FDF2F8',
        textSoft: '#E5C7D7',
        muted: '#B591A4',
        accent: '#F472B6',
        accentSecondary: '#818CF8',
        heroGrad: 'linear-gradient(135deg, #4A1530 0%, #831843 58%, #BE185D 100%)'
      }
    },

    'matcha-milk': {
      id: 'matcha-milk',
      category: 'pastel',
      emoji: '',
      name: 'Matcha Oat Milk',
      subtitleVi: 'Matcha Sữa Yến Mạch',
      nameVi: 'Matcha Sữa Dịu',
      badge: 'Matcha Pastel',
      showGoalRing: true,
      tagline: 'Phối màu trà xanh Matcha pha sữa yến mạch tươi mát, chống mỏi mắt tối ưu',
      heroPhoto: 'https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&w=1400&q=84',
      outerBg: 'linear-gradient(155deg, #E8F2EA 0%, #F2F6EC 100%)',
      outerPattern: 'radial-gradient(circle at 20% 25%, rgba(52, 211, 153, 0.10), transparent 50%)',
      light: {
        shellBg: '#F1F6F1',
        sidebarBg: '#FAFCFA',
        sidebarText: '#17261C',
        sidebarMuted: '#617868',
        sidebarBorder: '#DCE8DE',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F6FAF6',
        border: '#DBE7DD',
        text: '#16241B',
        textSoft: '#374D3E',
        muted: '#647A6B',
        accent: '#15803D',
        accentSecondary: '#0D9488',
        heroGrad: 'linear-gradient(135deg, #14532D 0%, #15803D 58%, #22C55E 100%)'
      },
      dark: {
        shellBg: '#101713',
        sidebarBg: '#151F19',
        sidebarText: '#ECFDF5',
        sidebarMuted: '#88A693',
        sidebarBorder: '#23352A',
        surfaceBg: '#18241D',
        elevatedBg: '#203026',
        border: '#2B4033',
        text: '#EFFAF3',
        textSoft: '#C2DEC9',
        muted: '#88A491',
        accent: '#4ADE80',
        accentSecondary: '#2DD4BF',
        heroGrad: 'linear-gradient(135deg, #0F2E1E 0%, #165B36 58%, #15803D 100%)'
      }
    },

    'amoled-cyber': {
      id: 'amoled-cyber',
      category: 'cyber',
      emoji: '',
      name: 'AMOLED Cyber Pulse',
      subtitleVi: 'Đen Tuyệt Đối AMOLED Cyber',
      nameVi: 'AMOLED Cyber',
      badge: 'AMOLED Cyber',
      darkSidebarInLight: true,
      showGoalRing: true,
      tagline: 'Nền tối sâu chuẩn màn hình OLED kết hợp điểm nhấn Cyan – Điện Quang tương phản cao',
      heroPhoto: 'assets/wallpapers/studio-silk-indigo-mesh.png',
      outerBg: 'radial-gradient(circle at 18% 20%, rgba(6, 182, 212, 0.20) 0%, transparent 44%), radial-gradient(circle at 82% 78%, rgba(99, 102, 241, 0.22) 0%, transparent 48%), #05070E',
      outerPattern: 'radial-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px)',
      light: {
        shellBg: '#EBF0F8',
        sidebarBg: '#060913',
        sidebarText: '#ECFEFF',
        sidebarMuted: '#7DD3FC',
        sidebarBorder: '#162038',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F2F6FC',
        border: '#CBD5E1',
        text: '#090D16',
        textSoft: '#1E293B',
        muted: '#475569',
        accent: '#0284C7',
        accentSecondary: '#4F46E5',
        heroGrad: 'linear-gradient(135deg, #060B19 0%, #0F294A 55%, #0284C7 100%)'
      },
      dark: {
        shellBg: '#05070E',
        sidebarBg: '#030509',
        sidebarText: '#F0F9FF',
        sidebarMuted: '#7C93B6',
        sidebarBorder: '#151E34',
        surfaceBg: '#0B0F1C',
        elevatedBg: '#12182B',
        border: '#1E2946',
        text: '#F8FAFC',
        textSoft: '#CBD5E1',
        muted: '#7E91B0',
        accent: '#22D3EE',
        accentSecondary: '#818CF8',
        heroGrad: 'linear-gradient(135deg, #050814 0%, #0E2344 55%, #0891B2 100%)'
      }
    },

    'midnight-obsidian': {
      id: 'midnight-obsidian',
      category: 'cyber',
      emoji: '',
      name: 'Midnight Obsidian Carbon',
      subtitleVi: 'Đá Đen Obsidian Tĩnh Lặng',
      nameVi: 'Obsidian Tối Sâu',
      badge: 'Obsidian OLED',
      darkSidebarInLight: true,
      showGoalRing: true,
      tagline: 'Tông đen than chì siêu tĩnh cho phiên cày đề ban đêm không chói mắt',
      heroPhoto: 'assets/wallpapers/studio-indigo-aurora.jpg',
      outerBg: 'linear-gradient(160deg, #090A0F 0%, #040507 100%)',
      outerPattern: 'radial-gradient(circle at 75% 20%, rgba(16, 185, 129, 0.12), transparent 46%)',
      light: {
        shellBg: '#EFF2F6',
        sidebarBg: '#0B0D13',
        sidebarText: '#F3F4F6',
        sidebarMuted: '#9CA3AF',
        sidebarBorder: '#1F2430',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F6F8FA',
        border: '#DDE2E9',
        text: '#111827',
        textSoft: '#374151',
        muted: '#6B7280',
        accent: '#059669',
        accentSecondary: '#2563EB',
        heroGrad: 'linear-gradient(135deg, #0B0F17 0%, #1F2937 56%, #059669 100%)'
      },
      dark: {
        shellBg: '#08090C',
        sidebarBg: '#050608',
        sidebarText: '#F3F4F6',
        sidebarMuted: '#8E96A4',
        sidebarBorder: '#1A1E26',
        surfaceBg: '#101319',
        elevatedBg: '#171B24',
        border: '#242A38',
        text: '#F9FAFB',
        textSoft: '#D1D5DB',
        muted: '#8B94A3',
        accent: '#34D399',
        accentSecondary: '#60A5FA',
        heroGrad: 'linear-gradient(135deg, #090D12 0%, #132A23 58%, #047857 100%)'
      }
    },

    'nordic-slate': {
      id: 'nordic-slate',
      category: 'nature',
      emoji: '',
      name: 'Nordic Daylight',
      subtitleVi: 'Xám Bắc Âu Tối Giản',
      nameVi: 'Xám Bắc Âu',
      badge: 'Nordic Slate',
      tagline: 'Tông xám đá Bắc Âu trung tính, gọn gàng cho phiên học tập trung cao',
      heroPhoto: 'assets/wallpapers/alpine-hallstatt-glow.jpg',
      outerBg: 'linear-gradient(155deg, #1E2433 0%, #141824 100%)',
      outerPattern: 'radial-gradient(circle at 20% 25%, rgba(59, 130, 246, 0.08), transparent 48%)',
      light: {
        shellBg: '#F3F5F8',
        sidebarBg: '#FFFFFF',
        sidebarText: '#0F172A',
        sidebarMuted: '#64748B',
        sidebarBorder: '#E2E8F0',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F8FAFC',
        border: '#E2E8F0',
        text: '#0F172A',
        textSoft: '#334155',
        muted: '#64748B',
        accent: '#2563EB',
        accentSecondary: '#0D9488',
        heroGrad: 'linear-gradient(135deg, #1E293B 0%, #334155 60%, #1E40AF 100%)'
      },
      dark: {
        shellBg: '#11141C',
        sidebarBg: '#161A24',
        sidebarText: '#F1F5F9',
        sidebarMuted: '#8B98AF',
        sidebarBorder: '#232A3B',
        surfaceBg: '#181D28',
        elevatedBg: '#202635',
        border: '#2A3246',
        text: '#F1F5F9',
        textSoft: '#CBD5E1',
        muted: '#8B98AF',
        accent: '#60A5FA',
        accentSecondary: '#2DD4BF',
        heroGrad: 'linear-gradient(135deg, #1A2438 0%, #243452 60%, #1D4ED8 100%)'
      }
    },

    'deep-ocean': {
      id: 'deep-ocean',
      category: 'nature',
      emoji: '',
      name: 'Coastal Breeze',
      subtitleVi: 'Xanh Biển Thanh Khiết',
      nameVi: 'Coastal Breeze',
      badge: 'Coastal Breeze',
      tagline: 'Sắc xanh lam ngọc trong trẻo, thoáng đãng và thư thái',
      heroPhoto: 'assets/wallpapers/vn-archipelago-sunrise.jpg',
      outerBg: 'linear-gradient(160deg, #0D222E 0%, #091822 100%)',
      outerPattern: 'radial-gradient(circle at 20% 30%, rgba(45, 212, 191, 0.10), transparent 45%)',
      light: {
        shellBg: '#EFF4F6',
        sidebarBg: '#FFFFFF',
        sidebarText: '#0F2530',
        sidebarMuted: '#64808E',
        sidebarBorder: '#DCE6ED',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F4F8FA',
        border: '#DCE6ED',
        text: '#0F2530',
        textSoft: '#334E5C',
        muted: '#64808E',
        accent: '#0F766E',
        accentSecondary: '#0284C7',
        heroGrad: 'linear-gradient(135deg, #133A4B 0%, #0F6275 56%, #0D9488 100%)'
      },
      dark: {
        shellBg: '#0E1921',
        sidebarBg: '#12202A',
        sidebarText: '#ECF6F9',
        sidebarMuted: '#7FA1B2',
        sidebarBorder: '#1E3342',
        surfaceBg: '#152530',
        elevatedBg: '#1C303E',
        border: '#264152',
        text: '#F0F7FA',
        textSoft: '#BDD4DF',
        muted: '#7FA1B2',
        accent: '#2DD4BF',
        accentSecondary: '#38BDF8',
        heroGrad: 'linear-gradient(135deg, #103242 0%, #125366 56%, #0F766E 100%)'
      }
    },

    'organic-sage': {
      id: 'organic-sage',
      category: 'nature',
      emoji: '',
      name: 'Organic Sage',
      subtitleVi: 'Xanh Thảo Mộc',
      nameVi: 'Organic Sage',
      badge: 'Organic Sage',
      tagline: 'Nền giấy sương tự nhiên và điểm nhấn xanh thảo mộc thanh lịch',
      heroPhoto: 'assets/wallpapers/vn-halong-dawn.jpg',
      outerBg: 'linear-gradient(155deg, #ECEFEA 0%, #E3E8E2 100%)',
      outerPattern: 'radial-gradient(circle at 20% 25%, rgba(34, 197, 94, 0.07), transparent 50%)',
      light: {
        shellBg: '#F4F6F3',
        sidebarBg: '#FFFFFF',
        sidebarText: '#18221D',
        sidebarMuted: '#66756D',
        sidebarBorder: '#E5EAE6',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F7F9F7',
        border: '#E5EAE6',
        text: '#141D18',
        textSoft: '#3C4A42',
        muted: '#6B7A72',
        accent: '#1F7A4C',
        accentSecondary: '#0284C7',
        heroGrad: 'linear-gradient(135deg, #1A3A2A 0%, #24533B 58%, #2E6F4E 100%)'
      },
      dark: {
        shellBg: '#121514',
        sidebarBg: '#171B19',
        sidebarText: '#F1F5F2',
        sidebarMuted: '#8B9A91',
        sidebarBorder: '#242B27',
        surfaceBg: '#1A1F1D',
        elevatedBg: '#212825',
        border: '#2B3430',
        text: '#F2F6F3',
        textSoft: '#C5D1CA',
        muted: '#8A9990',
        accent: '#34D399',
        accentSecondary: '#38BDF8',
        heroGrad: 'linear-gradient(135deg, #172E23 0%, #1E4030 58%, #275740 100%)'
      }
    },

    'lofi-rainy-cafe': {
      id: 'lofi-rainy-cafe',
      category: 'nature',
      emoji: '',
      name: 'Cozy Rainy Lo-fi',
      subtitleVi: 'Quán Nhỏ Đêm Mưa Lo-fi',
      nameVi: 'Quán Mưa Lo-fi',
      badge: 'Cozy Lo-fi',
      darkSidebarInLight: true,
      showGoalRing: true,
      tagline: 'Ánh đèn vàng hổ phách bên khung cửa gỗ rừng thông mưa rơi thư giãn',
      heroPhoto: 'assets/wallpapers/cozy-rainy-sanctuary.jpg',
      outerBg: 'linear-gradient(155deg, #1D2421 0%, #131817 55%, #1E1916 100%)',
      outerPattern: 'radial-gradient(circle at 25% 22%, rgba(245, 158, 11, 0.14), transparent 48%)',
      light: {
        shellBg: '#F2EFE9',
        sidebarBg: '#1D221F',
        sidebarText: '#F7F3EB',
        sidebarMuted: '#9BA89F',
        sidebarBorder: '#2D3530',
        surfaceBg: '#FDFBF7',
        elevatedBg: '#F5F1E8',
        border: '#E2DBD0',
        text: '#201D18',
        textSoft: '#464037',
        muted: '#736B5E',
        accent: '#C25E28',
        accentSecondary: '#2F6F5E',
        heroGrad: 'linear-gradient(135deg, #1E2D27 0%, #3B4A3F 52%, #8C5230 100%)'
      },
      dark: {
        shellBg: '#131716',
        sidebarBg: '#0E1211',
        sidebarText: '#F5EFE6',
        sidebarMuted: '#8FA098',
        sidebarBorder: '#222B28',
        surfaceBg: '#1A201E',
        elevatedBg: '#232B28',
        border: '#303B37',
        text: '#F6F1E9',
        textSoft: '#D2C9BC',
        muted: '#8F9C95',
        accent: '#F59E0B',
        accentSecondary: '#34D399',
        heroGrad: 'linear-gradient(135deg, #16221F 0%, #283832 55%, #784421 100%)'
      }
    },

    'cozy-bookstore': {
      id: 'cozy-bookstore',
      category: 'paper',
      emoji: '',
      name: 'Warm Paper',
      subtitleVi: 'Giấy Kem Thư Viện',
      nameVi: 'Warm Paper',
      badge: 'Warm Paper',
      tagline: 'Tông kem giấy sách cổ điển và nâu cà phê ấm áp khi đọc lâu',
      heroPhoto: 'assets/wallpapers/kyoto-autumn-mist.jpg',
      outerBg: 'linear-gradient(150deg, #241D1A 0%, #171210 100%)',
      outerPattern: 'radial-gradient(circle at 25% 20%, rgba(217, 119, 6, 0.08), transparent 45%)',
      light: {
        shellBg: '#F6F3EE',
        sidebarBg: '#FCFBF9',
        sidebarText: '#231C18',
        sidebarMuted: '#786B61',
        sidebarBorder: '#E7E0D6',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F9F6F1',
        border: '#E6DFD5',
        text: '#231C18',
        textSoft: '#4A3F38',
        muted: '#7C6F65',
        accent: '#B45309',
        accentSecondary: '#1F7A4C',
        heroGrad: 'linear-gradient(135deg, #3A2B24 0%, #5C4033 58%, #8C583A 100%)'
      },
      dark: {
        shellBg: '#161311',
        sidebarBg: '#1C1815',
        sidebarText: '#F7F2EC',
        sidebarMuted: '#A6988D',
        sidebarBorder: '#2C2420',
        surfaceBg: '#201B18',
        elevatedBg: '#29231F',
        border: '#382F2A',
        text: '#F7F2EC',
        textSoft: '#D6C9BE',
        muted: '#9C8D82',
        accent: '#F59E0B',
        accentSecondary: '#34D399',
        heroGrad: 'linear-gradient(135deg, #2C201B 0%, #4A332A 58%, #6E4736 100%)'
      }
    },

    'sepia-editorial': {
      id: 'sepia-editorial',
      category: 'paper',
      emoji: '',
      name: 'Kinfolk Editorial Ink',
      subtitleVi: 'Báo Chí & Tạp Chí Nghệ Thuật',
      nameVi: 'Tạp Chí Cổ Điển',
      badge: 'Editorial Warm',
      tagline: 'Giấy báo ngà Sepia kết hợp mực in đen tuyền chuẩn tạp chí học thuật quốc tế',
      heroPhoto: 'https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1400&q=84',
      outerBg: 'linear-gradient(155deg, #EAE3D5 0%, #DFD6C5 100%)',
      outerPattern: 'radial-gradient(rgba(92, 74, 50, 0.08) 1px, transparent 1px)',
      light: {
        shellBg: '#F3EDE2',
        sidebarBg: '#FAF6EE',
        sidebarText: '#1C1917',
        sidebarMuted: '#78716C',
        sidebarBorder: '#E2D9C8',
        surfaceBg: '#FDFBF7',
        elevatedBg: '#F6F1E7',
        border: '#E0D7C6',
        text: '#1C1917',
        textSoft: '#44403C',
        muted: '#78716C',
        accent: '#9A3412',
        accentSecondary: '#3F6212',
        heroGrad: 'linear-gradient(135deg, #292524 0%, #57534E 55%, #9A3412 100%)'
      },
      dark: {
        shellBg: '#171412',
        sidebarBg: '#1E1A17',
        sidebarText: '#F5F0E6',
        sidebarMuted: '#A8A29E',
        sidebarBorder: '#302A25',
        surfaceBg: '#221E1A',
        elevatedBg: '#2B2621',
        border: '#3B342E',
        text: '#F5F0E6',
        textSoft: '#D6D0C4',
        muted: '#A8A29E',
        accent: '#FB923C',
        accentSecondary: '#A3E635',
        heroGrad: 'linear-gradient(135deg, #1C1917 0%, #44403C 58%, #7C2D12 100%)'
      }
    },

    'aurora-glass': {
      id: 'aurora-glass',
      category: 'glass',
      emoji: '',
      name: 'Aurora Glassmorphism',
      subtitleVi: 'Kính Mờ Cực Quang Bắc Cực',
      nameVi: 'Kính Cực Quang',
      badge: 'Aurora Glass',
      darkSidebarInLight: true,
      showGoalRing: true,
      tagline: 'Hiệu ứng kính mờ trong suốt nổi trên dải cực quang xanh ngọc – lam chiều sâu',
      heroPhoto: 'assets/wallpapers/studio-indigo-aurora.jpg',
      outerBg: 'radial-gradient(at 15% 20%, rgba(45, 212, 191, 0.35) 0px, transparent 52%), radial-gradient(at 85% 25%, rgba(99, 102, 241, 0.38) 0px, transparent 52%), radial-gradient(at 50% 85%, rgba(14, 165, 233, 0.28) 0px, transparent 55%), linear-gradient(155deg, #0F172A 0%, #1E1B4B 100%)',
      outerPattern: 'none',
      light: {
        shellBg: '#ECF3FA',
        sidebarBg: '#0F172A',
        sidebarText: '#F8FAFC',
        sidebarMuted: '#94A3B8',
        sidebarBorder: '#1E293B',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F1F6FD',
        border: '#D8E4F2',
        text: '#0F172A',
        textSoft: '#334155',
        muted: '#64748B',
        accent: '#3B82F6',
        accentSecondary: '#14B8A6',
        heroGrad: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #0D9488 100%)'
      },
      dark: {
        shellBg: '#0B1222',
        sidebarBg: '#080D1A',
        sidebarText: '#F8FAFC',
        sidebarMuted: '#94A3B8',
        sidebarBorder: '#1E293B',
        surfaceBg: '#131D35',
        elevatedBg: '#1A2744',
        border: '#28395E',
        text: '#F8FAFC',
        textSoft: '#CBD5E1',
        muted: '#8FA2C2',
        accent: '#38BDF8',
        accentSecondary: '#2DD4BF',
        heroGrad: 'linear-gradient(135deg, #0F172A 0%, #1D4ED8 52%, #0F766E 100%)'
      }
    },

    'sunset-prism': {
      id: 'sunset-prism',
      category: 'glass',
      emoji: '',
      name: 'Sunset Prism Glass',
      subtitleVi: 'Lăng Kính Hoàng Hôn Địa Trung Hải',
      nameVi: 'Lăng Kính Hoàng Hôn',
      badge: 'Sunset Glass',
      showGoalRing: true,
      tagline: 'Chuyển sắc cam đào hoàng hôn sang tím chạng vạng qua lớp kính mờ tinh tế',
      heroPhoto: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=84',
      outerBg: 'radial-gradient(at 20% 20%, rgba(251, 146, 60, 0.34) 0px, transparent 52%), radial-gradient(at 80% 30%, rgba(236, 72, 153, 0.28) 0px, transparent 52%), linear-gradient(160deg, #1E1B4B 0%, #31102F 100%)',
      outerPattern: 'none',
      light: {
        shellBg: '#FAF2EE',
        sidebarBg: '#FFFFFF',
        sidebarText: '#291824',
        sidebarMuted: '#826476',
        sidebarBorder: '#EEDAD2',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#FDF7F4',
        border: '#EDD8CF',
        text: '#271722',
        textSoft: '#543849',
        muted: '#856779',
        accent: '#EA580C',
        accentSecondary: '#DB2777',
        heroGrad: 'linear-gradient(135deg, #7C2D12 0%, #EA580C 52%, #DB2777 100%)'
      },
      dark: {
        shellBg: '#18111D',
        sidebarBg: '#120C17',
        sidebarText: '#FDF4FF',
        sidebarMuted: '#B397BD',
        sidebarBorder: '#2D1F38',
        surfaceBg: '#211729',
        elevatedBg: '#2B1E36',
        border: '#3D2A4C',
        text: '#FDF4FF',
        textSoft: '#E2CCE9',
        muted: '#AF93B9',
        accent: '#FB923C',
        accentSecondary: '#F472B6',
        heroGrad: 'linear-gradient(135deg, #431407 0%, #9A3412 52%, #9D174D 100%)'
      }
    },

    'crystal-frost': {
      id: 'crystal-frost',
      category: 'glass',
      emoji: '',
      name: 'Crystal Frost Glass',
      subtitleVi: 'Pha Lê Băng Tuyết Trong Trẻo',
      nameVi: 'Pha Lê Băng Tuyết',
      badge: 'Crystal Glass',
      showGoalRing: true,
      tagline: 'Không gian kính băng pha lê sáng thoáng, tối ưu độ tương phản cho màn hình độ phân giải cao',
      heroPhoto: 'assets/wallpapers/studio-daylight-prism.png',
      outerBg: 'radial-gradient(at 15% 15%, rgba(56, 189, 248, 0.25) 0px, transparent 50%), radial-gradient(at 85% 80%, rgba(129, 140, 248, 0.24) 0px, transparent 50%), linear-gradient(155deg, #E0F2FE 0%, #EEF2FF 100%)',
      outerPattern: 'none',
      light: {
        shellBg: '#EDF5FC',
        sidebarBg: '#FFFFFF',
        sidebarText: '#0C2438',
        sidebarMuted: '#5D7A94',
        sidebarBorder: '#D5E5F2',
        surfaceBg: '#FFFFFF',
        elevatedBg: '#F4F9FD',
        border: '#D4E4F2',
        text: '#0C2235',
        textSoft: '#2E4C66',
        muted: '#5E7B94',
        accent: '#0284C7',
        accentSecondary: '#6366F1',
        heroGrad: 'linear-gradient(135deg, #0369A1 0%, #0284C7 55%, #4F46E5 100%)'
      },
      dark: {
        shellBg: '#0C1622',
        sidebarBg: '#09111B',
        sidebarText: '#F0F9FF',
        sidebarMuted: '#84A3BE',
        sidebarBorder: '#1B2E44',
        surfaceBg: '#122031',
        elevatedBg: '#192B40',
        border: '#253D59',
        text: '#F0F9FF',
        textSoft: '#C5DCF0',
        muted: '#84A2BD',
        accent: '#38BDF8',
        accentSecondary: '#818CF8',
        heroGrad: 'linear-gradient(135deg, #0C2D48 0%, #0369A1 55%, #4338CA 100%)'
      }
    }
  };

  Object.defineProperty(WORLD_THEMES, 'eduvista-royal', { value: WORLD_THEMES['studio-indigo'], enumerable: false });
  Object.defineProperty(WORLD_THEMES, 'berry-stage', { value: WORLD_THEMES['pastel-bento'], enumerable: false });
  Object.defineProperty(WORLD_THEMES, 'pastel-clay', { value: WORLD_THEMES['pastel-bento'], enumerable: false });
  Object.defineProperty(WORLD_THEMES, 'sky-explorer', { value: WORLD_THEMES['studio-indigo'], enumerable: false });
  Object.defineProperty(WORLD_THEMES, 'sherwood-forest', { value: WORLD_THEMES['organic-sage'], enumerable: false });

  // Instant Zero-Network Pure Solid Colors & GPU-Light CSS Mesh Gradients
  const BACKGROUND_PRESETS = [
    // Pure Solid Colors
    {
      id: 'solid-warm-oatmeal',
      kind: 'solid',
      category: 'paper',
      labelVi: 'Kem Yến Mạch Thuần',
      cssLight: '#EAE6DC',
      cssDark: '#191613',
      swatch: '#EAE6DC'
    },
    {
      id: 'solid-pastel-sky',
      kind: 'solid',
      category: 'pastel',
      labelVi: 'Xanh Mây Dịu Thuần',
      cssLight: '#E8F1FA',
      cssDark: '#0F1824',
      swatch: '#CFE4FA'
    },
    {
      id: 'solid-matcha-cream',
      kind: 'solid',
      category: 'pastel',
      labelVi: 'Matcha Kem Thuần',
      cssLight: '#E7F1E8',
      cssDark: '#101913',
      swatch: '#C9E4CE'
    },
    {
      id: 'solid-editorial-ivory',
      kind: 'solid',
      category: 'paper',
      labelVi: 'Giấy Ngà Thư Viện',
      cssLight: '#F4EFE4',
      cssDark: '#1C1814',
      swatch: '#F4EFE4'
    },
    {
      id: 'solid-amoled-pitch',
      kind: 'solid',
      category: 'cyber',
      labelVi: 'Đen Tuyệt Đối AMOLED',
      cssLight: '#05070C',
      cssDark: '#000000',
      swatch: '#05070C'
    },
    {
      id: 'solid-cyber-midnight',
      kind: 'solid',
      category: 'cyber',
      labelVi: 'Xanh Đêm Cyber',
      cssLight: '#0D1326',
      cssDark: '#070B17',
      swatch: '#0D1326'
    },

    // Lightweight GPU CSS Mesh Gradients
    {
      id: 'mesh-pastel-dawn',
      kind: 'mesh',
      category: 'pastel',
      labelVi: 'Mesh Bình Minh Pastel',
      cssLight: 'radial-gradient(at 12% 18%, #FFE4E6 0px, transparent 52%), radial-gradient(at 86% 22%, #E0E7FF 0px, transparent 50%), radial-gradient(at 52% 86%, #CCFBF1 0px, transparent 54%), linear-gradient(145deg, #F8FAFC 0%, #EEF2FF 100%)',
      cssDark: 'radial-gradient(at 15% 20%, rgba(244, 114, 182, 0.22) 0px, transparent 52%), radial-gradient(at 85% 24%, rgba(99, 102, 241, 0.26) 0px, transparent 52%), radial-gradient(at 50% 85%, rgba(45, 212, 191, 0.18) 0px, transparent 54%), #0F1322',
      swatch: 'linear-gradient(135deg, #FBCFE8 0%, #C7D2FE 52%, #99F6E4 100%)'
    },
    {
      id: 'mesh-sakura-breeze',
      kind: 'mesh',
      category: 'pastel',
      labelVi: 'Mesh Hoa Anh Đào',
      cssLight: 'radial-gradient(at 20% 20%, #FBCFE8 0px, transparent 50%), radial-gradient(at 82% 30%, #FDE68A 0px, transparent 48%), radial-gradient(at 45% 85%, #DDD6FE 0px, transparent 52%), #FFF7FA',
      cssDark: 'radial-gradient(at 20% 20%, rgba(236, 72, 153, 0.25) 0px, transparent 50%), radial-gradient(at 82% 30%, rgba(245, 158, 11, 0.16) 0px, transparent 48%), radial-gradient(at 45% 85%, rgba(139, 92, 246, 0.22) 0px, transparent 52%), #171019',
      swatch: 'linear-gradient(135deg, #F9A8D4 0%, #FDE68A 55%, #C4B5FD 100%)'
    },
    {
      id: 'mesh-amoled-cyber',
      kind: 'mesh',
      category: 'cyber',
      labelVi: 'Mesh Cyber Neon',
      cssLight: 'radial-gradient(at 16% 22%, rgba(6, 182, 212, 0.34) 0px, transparent 48%), radial-gradient(at 84% 78%, rgba(99, 102, 241, 0.36) 0px, transparent 50%), #070B16',
      cssDark: 'radial-gradient(at 16% 22%, rgba(34, 211, 238, 0.28) 0px, transparent 48%), radial-gradient(at 84% 78%, rgba(99, 102, 241, 0.30) 0px, transparent 50%), #03050A',
      swatch: 'linear-gradient(135deg, #06B6D4 0%, #1E1B4B 52%, #4F46E5 100%)'
    },
    {
      id: 'mesh-quantum-void',
      kind: 'mesh',
      category: 'cyber',
      labelVi: 'Mesh Tinh Vân OLED',
      cssLight: 'radial-gradient(at 80% 15%, rgba(16, 185, 129, 0.26) 0px, transparent 48%), radial-gradient(at 20% 80%, rgba(59, 130, 246, 0.28) 0px, transparent 50%), #080D14',
      cssDark: 'radial-gradient(at 80% 15%, rgba(16, 185, 129, 0.24) 0px, transparent 48%), radial-gradient(at 20% 80%, rgba(37, 99, 235, 0.26) 0px, transparent 50%), #040609',
      swatch: 'linear-gradient(135deg, #059669 0%, #090D16 54%, #2563EB 100%)'
    },
    {
      id: 'mesh-lofi-forest',
      kind: 'mesh',
      category: 'nature',
      labelVi: 'Mesh Rừng Thông Lo-fi',
      cssLight: 'radial-gradient(at 18% 24%, rgba(167, 243, 208, 0.7) 0px, transparent 52%), radial-gradient(at 84% 72%, rgba(253, 230, 138, 0.55) 0px, transparent 50%), linear-gradient(160deg, #E6F0EA 0%, #DCE8E0 100%)',
      cssDark: 'radial-gradient(at 18% 24%, rgba(16, 185, 129, 0.20) 0px, transparent 52%), radial-gradient(at 84% 72%, rgba(217, 119, 6, 0.18) 0px, transparent 50%), #101815',
      swatch: 'linear-gradient(135deg, #34D399 0%, #1E3A2F 55%, #F59E0B 100%)'
    },
    {
      id: 'mesh-halong-emerald',
      kind: 'mesh',
      category: 'nature',
      labelVi: 'Mesh Vịnh Ngọc Sương Mai',
      cssLight: 'radial-gradient(at 22% 18%, #A7F3D0 0px, transparent 50%), radial-gradient(at 82% 76%, #BAE6FD 0px, transparent 52%), linear-gradient(150deg, #ECFEFF 0%, #E0F2FE 100%)',
      cssDark: 'radial-gradient(at 22% 18%, rgba(20, 184, 166, 0.26) 0px, transparent 50%), radial-gradient(at 82% 76%, rgba(14, 165, 233, 0.24) 0px, transparent 52%), #0A161E',
      swatch: 'linear-gradient(135deg, #14B8A6 0%, #0284C7 100%)'
    },
    {
      id: 'mesh-warm-parchment',
      kind: 'mesh',
      category: 'paper',
      labelVi: 'Mesh Giấy Mỹ Thuật Ấm',
      cssLight: 'radial-gradient(at 20% 20%, rgba(253, 230, 138, 0.45) 0px, transparent 52%), radial-gradient(at 82% 80%, rgba(254, 215, 170, 0.5) 0px, transparent 52%), linear-gradient(160deg, #F7F2E7 0%, #EDE4D3 100%)',
      cssDark: 'radial-gradient(at 20% 20%, rgba(217, 119, 6, 0.18) 0px, transparent 52%), radial-gradient(at 82% 80%, rgba(180, 83, 9, 0.20) 0px, transparent 52%), #191410',
      swatch: 'linear-gradient(135deg, #FDE68A 0%, #E7D8C1 55%, #FDBA74 100%)'
    },
    {
      id: 'mesh-aurora-glass',
      kind: 'mesh',
      category: 'glass',
      labelVi: 'Mesh Kính Cực Quang',
      cssLight: 'radial-gradient(at 14% 16%, rgba(56, 189, 248, 0.42) 0px, transparent 50%), radial-gradient(at 88% 22%, rgba(129, 140, 248, 0.40) 0px, transparent 52%), radial-gradient(at 48% 88%, rgba(45, 212, 191, 0.36) 0px, transparent 54%), linear-gradient(160deg, #E0F2FE 0%, #EEF2FF 100%)',
      cssDark: 'radial-gradient(at 14% 16%, rgba(56, 189, 248, 0.30) 0px, transparent 50%), radial-gradient(at 88% 22%, rgba(99, 102, 241, 0.32) 0px, transparent 52%), radial-gradient(at 48% 88%, rgba(20, 184, 166, 0.26) 0px, transparent 54%), #091020',
      swatch: 'linear-gradient(135deg, #38BDF8 0%, #6366F1 52%, #2DD4BF 100%)'
    },
    {
      id: 'mesh-sunset-horizon',
      kind: 'mesh',
      category: 'glass',
      labelVi: 'Mesh Kính Hoàng Hôn',
      cssLight: 'radial-gradient(at 18% 22%, rgba(251, 146, 60, 0.38) 0px, transparent 50%), radial-gradient(at 84% 28%, rgba(244, 114, 182, 0.34) 0px, transparent 52%), radial-gradient(at 50% 86%, rgba(167, 139, 250, 0.32) 0px, transparent 54%), #FFF7ED',
      cssDark: 'radial-gradient(at 18% 22%, rgba(234, 88, 12, 0.28) 0px, transparent 50%), radial-gradient(at 84% 28%, rgba(219, 39, 119, 0.26) 0px, transparent 52%), radial-gradient(at 50% 86%, rgba(109, 40, 217, 0.26) 0px, transparent 54%), #160F1D',
      swatch: 'linear-gradient(135deg, #FB923C 0%, #F472B6 52%, #A78BFA 100%)'
    }
  ];

  const VN_SANS_STACK = '"Public Sans", "Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  const TYPOGRAPHY_PAIRS = {
    'public-sans': {
      heading: '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      body: '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    editorial: {
      heading: VN_SANS_STACK,
      body: VN_SANS_STACK
    },
    rounded: {
      heading: '"Plus Jakarta Sans", "Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      body: '"Plus Jakarta Sans", "Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    },
    classic: {
      heading: VN_SANS_STACK,
      body: VN_SANS_STACK
    },
    studio: {
      heading: '"Inter", "Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      body: '"Inter", "Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    }
  };

  function getWorldArtSvgString() {
    return `<svg viewBox="0 0 240 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 62 C48 26, 92 68, 138 38 C176 14, 206 46, 232 22" stroke="currentColor" stroke-opacity="0.35" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="138" cy="38" r="4" fill="currentColor" fill-opacity="0.65"/>
      <circle cx="232" cy="22" r="4.5" fill="currentColor"/>
    </svg>`;
  }

  function getPresetById(presetId) {
    return BACKGROUND_PRESETS.find((p) => p.id === presetId) || null;
  }

  let cachedIdbWallpaperObjectUrl = '';
  let cachedIdbWallpaperKey = '';

  async function resolveIdbWallpaperUrl(idbKey) {
    if (!idbKey) return '';
    if (idbKey === cachedIdbWallpaperKey && cachedIdbWallpaperObjectUrl) {
      return cachedIdbWallpaperObjectUrl;
    }
    const rec = await root.TeleCore?.IDB?.idbGet?.('wallpapers', idbKey);
    if (!rec) return '';
    if (typeof rec.dataUrl === 'string' && rec.dataUrl.startsWith('data:image/')) {
      cachedIdbWallpaperKey = idbKey;
      cachedIdbWallpaperObjectUrl = rec.dataUrl;
      return rec.dataUrl;
    }
    if (rec.blob instanceof Blob) {
      if (cachedIdbWallpaperObjectUrl && cachedIdbWallpaperObjectUrl.startsWith('blob:')) {
        URL.revokeObjectURL(cachedIdbWallpaperObjectUrl);
      }
      cachedIdbWallpaperObjectUrl = URL.createObjectURL(rec.blob);
      cachedIdbWallpaperKey = idbKey;
      return cachedIdbWallpaperObjectUrl;
    }
    return '';
  }

  const MASCOT_THEME_MAP = {
    puff: 'pastel-sky',
    lumi: 'sunny-amber',
    blaze: 'warm-sunset',
    pomo: 'coral-terracotta',
    tako: 'sakura-cloud',
    boo: 'lavender-dream'
  };

  function parseHexRgb(hex) {
    const clean = String(hex || '').trim().replace(/^#/, '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function mixHexColors(hexA, hexB, weightB = 0.2) {
    const a = parseHexRgb(hexA);
    const b = parseHexRgb(hexB);
    if (!a) return hexB || '#4F6EF7';
    if (!b) return hexA;
    const w = Math.max(0, Math.min(1, Number(weightB) || 0));
    const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return `#${toHex(a.r * (1 - w) + b.r * w)}${toHex(a.g * (1 - w) + b.g * w)}${toHex(a.b * (1 - w) + b.b * w)}`;
  }

  function hexToRgbaStr(hex, alpha = 0.14) {
    const rgb = parseHexRgb(hex);
    if (!rgb) return `rgba(79, 110, 247, ${alpha})`;
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
  }

  function resolveEffectiveWorldThemeId(desk, options = {}) {
    const followsMascot = desk?.themeFollowsMascot !== false;
    if (followsMascot) {
      const rawOverride = String(desk?.mascotOverride || 'auto').trim().toLowerCase();
      let activeMascot = MASCOT_THEME_MAP[rawOverride] ? rawOverride : '';
      if (!activeMascot) {
        const optMascot = String(options?.activeMascot || '').trim().toLowerCase();
        if (MASCOT_THEME_MAP[optMascot]) {
          activeMascot = optMascot;
        } else {
          activeMascot = options?.goalMet ? 'blaze' : 'puff';
        }
      }
      return MASCOT_THEME_MAP[activeMascot] || 'pastel-sky';
    }
    return WORLD_THEMES[desk?.worldTheme] ? desk.worldTheme : 'studio-indigo';
  }

  async function applyWorkspaceTheme(deskRaw, mode = 'light', options = {}) {
    const Schema = root.TeleCore?.Schema;
    const desk = Schema?.ensureValidDesk ? Schema.ensureValidDesk(deskRaw) : (deskRaw || {});
    const followsMascot = desk.themeFollowsMascot !== false;
    const effectiveWorldId = resolveEffectiveWorldThemeId(desk, options);
    const world = WORLD_THEMES[effectiveWorldId] || WORLD_THEMES[desk.worldTheme] || WORLD_THEMES['studio-indigo'];
    const isDark = mode === 'dark';
    const pal = isDark ? world.dark : world.light;
    const accent = (!followsMascot && /^#[0-9a-fA-F]{6}$/.test(desk.customAccentHex || ''))
      ? desk.customAccentHex
      : pal.accent;
    const typo = TYPOGRAPHY_PAIRS[desk.typographyPair] || TYPOGRAPHY_PAIRS['public-sans'];
    const radius = [12, 16, 20, 22, 24].includes(Number(desk.cornerRadiusPx)) ? Number(desk.cornerRadiusPx) : 16;

    const isCompactSurface = options.surface === 'popup' || options.surface === 'sidepanel';
    const rawSource = followsMascot ? 'none' : (desk.customWallpaperSource || 'none');
    const source = (isCompactSurface && (rawSource === 'url' || rawSource === 'idb')) ? 'none' : rawSource;
    let customWallUrl = '';
    let customCssBg = '';

    if (source === 'url' && desk.customWallpaperUrl) {
      if (String(desk.customWallpaperUrl).startsWith('data:image/')) {
        customWallUrl = desk.customWallpaperUrl;
      } else {
        customWallUrl = Schema?.sanitizeHttpsUrl ? Schema.sanitizeHttpsUrl(desk.customWallpaperUrl) : desk.customWallpaperUrl;
      }
    } else if (source === 'idb' && desk.customWallpaperIdbKey) {
      customWallUrl = await resolveIdbWallpaperUrl(desk.customWallpaperIdbKey);
    } else if (source === 'solid') {
      if (/^#[0-9a-fA-F]{6}$/.test(desk.customSolidHex || '') && (!desk.bgPresetId || desk.bgPresetId === 'custom-solid')) {
        customCssBg = desk.customSolidHex;
      } else {
        const pr = getPresetById(desk.bgPresetId);
        customCssBg = pr ? (isDark ? pr.cssDark : pr.cssLight) : (desk.customSolidHex || pal.shellBg);
      }
    } else if (source === 'mesh') {
      const pr = getPresetById(desk.bgPresetId) || BACKGROUND_PRESETS.find((x) => x.kind === 'mesh');
      if (pr) {
        customCssBg = isDark ? pr.cssDark : pr.cssLight;
      }
    }

    const blurPx = Math.max(0, Math.min(28, Math.round(Number(desk.backdropBlurPx ?? 0) || 0)));
    const dimPct = Math.max(0, Math.min(80, Math.round(Number(desk.backdropDimPct ?? 14) || 0)));
    const hasCustomSurfaceBackdrop = Boolean(customWallUrl || customCssBg || world.category === 'glass');

    const applyDomUpdates = () => {
      if (typeof document === 'undefined' || !document.documentElement) return;
      const docEl = document.documentElement;
      docEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
      docEl.setAttribute('data-world', world.id);
      docEl.setAttribute('data-world-cat', world.category || 'studio');
      docEl.setAttribute('data-sb-tone', (isDark || world.darkSidebarInLight) ? 'dark' : 'light');
      docEl.setAttribute('data-paper', desk.paperTexture || 'matte');
      docEl.setAttribute('data-framed', desk.framedShell === true ? 'true' : 'false');
      docEl.setAttribute('data-has-wallpaper', hasCustomSurfaceBackdrop ? 'true' : 'false');
      docEl.setAttribute('data-bg-source', customWallUrl ? 'image' : customCssBg ? source : 'theme');

      const effectiveOuterBackdrop = customWallUrl
        ? `url("${customWallUrl.replace(/"/g, '%22')}") center/cover no-repeat fixed`
        : customCssBg
        ? customCssBg
        : world.outerBg;

      const backdropEl = document.getElementById('outerAmbientBackdrop');
      if (backdropEl) {
        if (customWallUrl) {
          backdropEl.style.background = '';
          backdropEl.style.backgroundImage = `url("${customWallUrl.replace(/"/g, '%22')}")`;
          backdropEl.style.backgroundSize = 'cover';
          backdropEl.style.backgroundPosition = 'center';
          backdropEl.style.backgroundRepeat = 'no-repeat';
        } else if (customCssBg) {
          backdropEl.style.backgroundImage = '';
          backdropEl.style.background = customCssBg;
        } else {
          backdropEl.style.backgroundImage = '';
          backdropEl.style.background = world.outerBg || '';
        }
        backdropEl.style.filter = blurPx > 0 ? `blur(${blurPx}px)` : 'none';
        backdropEl.style.transform = blurPx > 0 ? 'scale(1.04)' : 'none';
      }

      const dimNode = document.querySelector('#outerAmbientBackdrop .outer-ambient-dim');
      if (dimNode) {
        dimNode.style.opacity = `${(dimPct / 100).toFixed(2)}`;
      }

      docEl.setAttribute('data-theme-follows-mascot', followsMascot ? 'true' : 'false');
      if (isCompactSurface) {
        docEl.setAttribute('data-has-wallpaper', 'false');
      }

      const accentDark = mixHexColors(accent, '#000000', isDark ? 0.24 : 0.18);
      const accentSoft = hexToRgbaStr(accent, isDark ? 0.18 : 0.13);
      const espressoTone = isDark ? accent : mixHexColors(accent, pal.text, 0.24);
      const oliveTone = mixHexColors(accent, pal.muted, 0.45);
      const heroCardBg = isDark
        ? mixHexColors(pal.surfaceBg, accent, 0.13)
        : mixHexColors(pal.elevatedBg, accent, 0.08);
      const heroCardBorder = mixHexColors(pal.border, accent, isDark ? 0.30 : 0.24);
      const kraftSheetBg = isDark
        ? mixHexColors(pal.surfaceBg, accent, 0.09)
        : mixHexColors(pal.elevatedBg, accent, 0.075);
      const kraftSheetBorder = mixHexColors(pal.border, accent, isDark ? 0.28 : 0.23);
      const sandPanelBg = isDark
        ? mixHexColors(pal.elevatedBg, accent, 0.11)
        : mixHexColors(pal.elevatedBg, accent, 0.09);
      const sandPanelBorder = mixHexColors(pal.border, accent, isDark ? 0.26 : 0.22);
      const washiStripBg = isDark
        ? mixHexColors(pal.elevatedBg, accent, 0.34)
        : mixHexColors('#FFFFFF', accent, 0.26);
      const gridLineRgba = hexToRgbaStr(accent, isDark ? 0.085 : 0.075);
      const compactHeaderBg = isCompactSurface ? pal.elevatedBg : pal.sidebarBg;

      const vars = {
        '--outer-backdrop': effectiveOuterBackdrop,
        '--outer-pattern': (customWallUrl || customCssBg) ? 'none' : (world.outerPattern || 'none'),
        '--backdrop-blur': `${blurPx}px`,
        '--backdrop-dim': `${(dimPct / 100).toFixed(2)}`,
        '--shell-bg': pal.shellBg,
        '--sb-bg': pal.sidebarBg,
        '--sb-text': pal.sidebarText,
        '--sb-muted': pal.sidebarMuted,
        '--sb-border': pal.sidebarBorder,
        '--sb-header': compactHeaderBg,
        '--bg-canvas': pal.shellBg,
        '--bg-surface': pal.surfaceBg,
        '--bg-card': pal.surfaceBg,
        '--bg-elevated': pal.elevatedBg,
        '--border': pal.border,
        '--text': pal.text,
        '--text-soft': pal.textSoft,
        '--muted': pal.muted,
        '--emerald': accent,
        '--accent': accent,
        '--accent-soft': accentSoft,
        '--teal': pal.accentSecondary,
        '--hero-gradient': pal.heroGrad,
        '--banner-grad': pal.heroGrad,
        '--aio-terracotta': accent,
        '--aio-terracotta-dark': accentDark,
        '--aio-espresso': espressoTone,
        '--aio-olive': oliveTone,
        '--aio-kraft': kraftSheetBg,
        '--aio-kraft-border': kraftSheetBorder,
        '--aio-sand': sandPanelBg,
        '--aio-sand-border': sandPanelBorder,
        '--aio-washi': washiStripBg,
        '--aio-grid-line': gridLineRgba,
        '--aio-cream-panel': pal.elevatedBg,
        '--aio-cream-border': pal.border,
        '--aio-ink': pal.text,
        '--hero-card-bg': heroCardBg,
        '--hero-card-border': heroCardBorder,
        '--font-heading': typo.heading,
        '--font-body': typo.body,
        '--font-ipa': '"Tele IPA Sans", "Public Sans", "Noto Sans", sans-serif',
        '--font-mono': '"Tele Studio Mono", "JetBrains Mono", monospace',
        '--card-radius': `${radius}px`,
        '--btn-radius': `${Math.max(10, Math.round(radius * 0.62))}px`
      };

      if (world.id === 'studychill-storybook') {
        vars['--tele-sb-ink'] = isDark ? '#334E7B' : '#13213B';
        vars['--tele-sb-shadow'] = isDark ? '#060D1D' : '#13213B';
        vars['--tele-sb-honey'] = isDark ? '#F5C451' : '#F2B84B';
        vars['--tele-sb-matcha'] = isDark ? '#4ADE80' : '#8CB84A';
      } else {
        vars['--tele-sb-ink'] = pal.border;
        vars['--tele-sb-shadow'] = isDark ? 'rgba(4, 8, 20, 0.65)' : 'rgba(19, 33, 59, 0.20)';
        vars['--tele-sb-honey'] = accent;
        vars['--tele-sb-matcha'] = pal.accentSecondary;
      }

      for (const [k, v] of Object.entries(vars)) {
        docEl.style.setProperty(k, v);
      }

      if (!options.skipWeather) {
        syncWeatherOverlay(desk.weatherOverlay || 'none');
      }

      try {
        if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
          window.dispatchEvent(new CustomEvent('tele:world-theme-changed', {
            detail: { worldId: world.id, category: world.category || 'studio', mode: isDark ? 'dark' : 'light' }
          }));
        }
      } catch {}
    };

    const isReduced = typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    const canAnimate = Boolean(
      options.withTransition &&
      !isReduced &&
      typeof document !== 'undefined' &&
      document.visibilityState === 'visible' &&
      typeof document.startViewTransition === 'function'
    );
    if (canAnimate) {
      try {
        const docEl = document.documentElement;
        const winW = Math.max(1, window.innerWidth || 1280);
        const winH = Math.max(1, window.innerHeight || 800);
        let bx = typeof options.originX === 'number' ? options.originX : NaN;
        let by = typeof options.originY === 'number' ? options.originY : NaN;
        if (Number.isNaN(bx) || Number.isNaN(by)) {
          const ptr = root.TeleCore?.StudioMotion?.getLastPointerOrigin?.();
          if (ptr && (Date.now() - ptr.ts) < 750) {
            bx = ptr.x;
            by = ptr.y;
          } else {
            const btn = document.getElementById('dashThemeBtn') || document.getElementById('themeToggleBtn') || document.getElementById('spThemeToggleBtn');
            if (btn) {
              const r = btn.getBoundingClientRect();
              if (r.width > 0 && r.height > 0) {
                bx = r.left + r.width * 0.5;
                by = r.top + r.height * 0.5;
              }
            }
          }
        }
        if (Number.isNaN(bx) || Number.isNaN(by)) {
          bx = winW - 56;
          by = 30;
        }
        const bulbR = Math.ceil(Math.hypot(Math.max(bx, winW - bx), Math.max(by, winH - by)));
        docEl.style.setProperty('--bulb-x', `${Math.round(bx)}px`);
        docEl.style.setProperty('--bulb-y', `${Math.round(by)}px`);
        docEl.style.setProperty('--bulb-r', `${bulbR}px`);
        docEl.classList.add('tele-bulb-vt');
        root.TeleCore?.StudioSfx?.playWoodTick?.();

        let cleaned = false;
        const cleanupVt = () => {
          if (cleaned) return;
          cleaned = true;
          docEl.classList.remove('tele-bulb-vt');
        };
        const safetyTimer = setTimeout(cleanupVt, 820);
        let domApplied = false;
        const runOnce = () => {
          if (domApplied) return;
          domApplied = true;
          applyDomUpdates();
          if (typeof options.onInsideTransition === 'function') {
            try { options.onInsideTransition(); } catch {}
          }
        };
        const vt = document.startViewTransition(runOnce);
        vt?.ready?.catch?.(() => {});
        if (vt?.finished?.catch) {
          vt.finished.catch(() => {}).finally(() => {
            clearTimeout(safetyTimer);
            cleanupVt();
          });
        } else {
          clearTimeout(safetyTimer);
          setTimeout(cleanupVt, 700);
        }
        if (vt?.updateCallbackDone) {
          try { await vt.updateCallbackDone; } catch {}
        }
        runOnce();
        return world;
      } catch {
        document.documentElement?.classList?.remove('tele-bulb-vt');
        applyDomUpdates();
        if (typeof options.onInsideTransition === 'function') {
          try { options.onInsideTransition(); } catch {}
        }
        return world;
      }
    }
    applyDomUpdates();
    if (typeof options.onInsideTransition === 'function') {
      try { options.onInsideTransition(); } catch {}
    }
    return world;
  }

  let activeWeatherMode = 'none';
  let weatherRafId = 0;
  let weatherParticles = [];
  let weatherResizeBound = false;

  function syncWeatherOverlay(mode) {
    if (typeof document === 'undefined' || !document.body) return;
    const legacyDom = document.getElementById('teleWeatherOverlay');
    if (legacyDom) legacyDom.remove();
    const isMobileEnv = Boolean(root.TeleCore?.Env?.isMobileDevice?.());
    const cleanMode = (!isMobileEnv && ['rain', 'leaves', 'fireflies', 'sunbeams'].includes(mode)) ? mode : 'none';
    let canvas = document.getElementById('teleWeatherGpuCanvas');
    if (cleanMode === 'none') {
      activeWeatherMode = 'none';
      if (weatherRafId) {
        cancelAnimationFrame(weatherRafId);
        weatherRafId = 0;
      }
      if (canvas) canvas.style.display = 'none';
      return;
    }
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'teleWeatherGpuCanvas';
      canvas.setAttribute('aria-hidden', 'true');
      Object.assign(canvas.style, {
        position: 'fixed',
        inset: '0',
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: '9980',
        display: 'block'
      });
      document.body.appendChild(canvas);
      if (!weatherResizeBound) {
        weatherResizeBound = true;
        window.addEventListener(
          'resize',
          () => {
            const c = document.getElementById('teleWeatherGpuCanvas');
            if (!c) return;
            c.width = window.innerWidth;
            c.height = window.innerHeight;
          },
          { passive: true }
        );
      }
    }
    canvas.style.display = 'block';
    canvas.width = window.innerWidth || 1280;
    canvas.height = window.innerHeight || 720;
    if (activeWeatherMode !== cleanMode || weatherParticles.length === 0) {
      activeWeatherMode = cleanMode;
      const count = cleanMode === 'rain' ? 85 : cleanMode === 'leaves' ? 30 : cleanMode === 'fireflies' ? 38 : 28;
      const leafColors = ['#EA580C', '#D97706', '#DC2626', '#CA8A04'];
      weatherParticles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: cleanMode === 'rain' ? -1.8 - Math.random() * 0.8 : (Math.random() - 0.5) * 0.85,
        vy: cleanMode === 'rain' ? 10.5 + Math.random() * 5.5 : cleanMode === 'leaves' ? 1.25 + Math.random() * 1.15 : (Math.random() - 0.5) * 0.55,
        size: cleanMode === 'rain' ? 17 + Math.random() * 11 : cleanMode === 'leaves' ? 5.5 + Math.random() * 3.8 : 2.4 + Math.random() * 3.2,
        phase: Math.random() * Math.PI * 2,
        color: leafColors[idx % leafColors.length]
      }));
    }
    if (weatherRafId) cancelAnimationFrame(weatherRafId);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    if (typeof document !== 'undefined' && !root.__TELE_WEATHER_VIS_BOUND__) {
      root.__TELE_WEATHER_VIS_BOUND__ = true;
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && activeWeatherMode !== 'none' && !weatherRafId) {
          syncWeatherOverlay(activeWeatherMode);
        }
      });
    }
    const renderFrame = () => {
      if (activeWeatherMode === 'none') return;
      if (typeof document !== 'undefined' && document.hidden) {
        weatherRafId = 0;
        return;
      }
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (activeWeatherMode === 'sunbeams') {
        const corner = ctx.createRadialGradient(0, 0, 10, 0, 0, Math.min(w, h) * 0.72);
        corner.addColorStop(0, isDark ? 'rgba(253, 224, 71, 0.20)' : 'rgba(251, 191, 36, 0.28)');
        corner.addColorStop(0.5, isDark ? 'rgba(251, 191, 36, 0.07)' : 'rgba(245, 158, 11, 0.10)');
        corner.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = corner;
        ctx.fillRect(0, 0, w, h);
        ctx.save();
        for (let r = 0; r < 4; r++) {
          ctx.save();
          ctx.translate(w * (0.06 + r * 0.2), -40);
          ctx.rotate(0.38);
          const beamGrad = ctx.createLinearGradient(0, 0, 0, h * 1.15);
          beamGrad.addColorStop(0, isDark ? 'rgba(253, 224, 71, 0.11)' : 'rgba(251, 191, 36, 0.16)');
          beamGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = beamGrad;
          ctx.fillRect(0, 0, 95 + (r % 2) * 40, h * 1.15);
          ctx.restore();
        }
        ctx.restore();
      }
      for (const p of weatherParticles) {
        p.phase += 0.032;
        p.x += p.vx + (activeWeatherMode === 'leaves' ? Math.sin(p.phase) * 0.85 : 0);
        p.y += p.vy;
        if (p.y > h + 28) { p.y = -24; p.x = Math.random() * w; }
        if (p.y < -28 && activeWeatherMode !== 'rain') p.y = h + 24;
        if (p.x > w + 28) p.x = -24;
        if (p.x < -28) p.x = w + 24;
        ctx.save();
        if (activeWeatherMode === 'rain') {
          ctx.strokeStyle = isDark ? 'rgba(125, 211, 252, 0.52)' : 'rgba(37, 99, 235, 0.40)';
          ctx.lineWidth = 1.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 3.0, p.y + p.size);
          ctx.stroke();
        } else if (activeWeatherMode === 'leaves') {
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.sin(p.phase) * 0.9);
          ctx.globalAlpha = 0.82;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (activeWeatherMode === 'fireflies') {
          const alpha = 0.30 + 0.65 * (0.5 + 0.5 * Math.sin(p.phase * 1.6));
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.6);
          grad.addColorStop(0, isDark ? `rgba(253, 224, 71, ${alpha})` : `rgba(245, 158, 11, ${alpha})`);
          grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.6, 0, Math.PI * 2);
          ctx.fill();
        } else if (activeWeatherMode === 'sunbeams') {
          const alpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(p.phase));
          ctx.fillStyle = isDark ? `rgba(253, 224, 71, ${alpha})` : `rgba(245, 158, 11, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      weatherRafId = requestAnimationFrame(renderFrame);
    };
    renderFrame();
  }

  root.TeleCore.ThemeWorlds = {
    THEME_CATEGORIES,
    WORLD_THEMES,
    MASCOT_THEME_MAP,
    BACKGROUND_PRESETS,
    TYPOGRAPHY_PAIRS,
    getPresetById,
    resolveEffectiveWorldThemeId,
    resolveIdbWallpaperUrl,
    getWorldArtSvgString,
    applyWorkspaceTheme,
    syncWeatherOverlay
  };
})();
