/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
document.addEventListener('DOMContentLoaded',async () => {
if (!TeleCore?.CopyrightGuard?.enforceRuntimeSeal || !(await TeleCore.CopyrightGuard.enforceRuntimeSeal())) return;
const DAY_MS =24 * 60 * 60 * 1000;
const CEFR_RANK ={ALL:0,A1:1,A2:1,B1:2,B2:3,C1:4,C2:5 };
const DEFAULT_SHORTCUTS ={
toggleMasterPower:'Alt+Shift+H',
togglePhraseChunking:'Alt+Shift+S',
toggleQuickTranslate:'Alt+Shift+T',
saveHoveredVocab:'Alt+Shift+D',
openStudioWorkspace:'Ctrl+Shift+Y',
wsHome:'Ctrl+H',
wsVideoStudio:'Ctrl+Y',
wsCourses:'Ctrl+L',
wsFlashcards:'Ctrl+I',
wsGrammar:'Ctrl+G',
wsWriting:'Ctrl+J',
wsBooks:'Ctrl+O',
wsAtlas:'Ctrl+M',
wsLookup:'Ctrl+K',
wsSwitchLang:'Ctrl+Q',
wsToggleTheme:'Ctrl+E',
wsShortcutSheet:'Ctrl+/'
};
const STARTER_SESSION_PHRASES =[
{
id:'starter_1',
word:'figure out',
translation:'tìm ra lời giải, hiểu ra',
phonetic:'/ˈfɪɡ.jər aʊt/',
grammarTag:'Phrasal Verb',
cefrLevel:'B1',
context:'We can figure out what works best in the long run.',
nuanceNote:'Cực phổ biến trong giao tiếp công nghệ và đời sống hàng ngày.'
},
{
id:'starter_2',
word:'in the long run',
translation:'về lâu dài',
phonetic:'/ɪn ðə lɒŋ rʌn/',
grammarTag:'Idiom',
cefrLevel:'B2',
context:'Consistent 12-minute practice pays off in the long run.',
nuanceNote:'Đánh giá kết quả bền vững trong tương lai.'
},
{
id:'starter_3',
word:'get the hang of',
translation:'nắm được cách làm, quen tay',
phonetic:'/ɡet ðə hæŋ əv/',
grammarTag:'Idiom',
cefrLevel:'B2',
context:'Once you get the hang of active recall, speaking feels natural.',
nuanceNote:'Đi kèm Danh từ hoặc V-ing phía sau.'
},
{
id:'starter_4',
word:'keep up with',
translation:'theo kịp tốc độ / xu hướng',
phonetic:'/kiːp ʌp wɪð/',
grammarTag:'Phrasal Verb',
cefrLevel:'B1',
context:'Listening daily helps your ears keep up with native speakers.',
nuanceNote:'Cụm 3 từ không tách rời.'
},
{
id:'starter_5',
word:'make sense',
translation:'hợp lý, dễ hiểu',
phonetic:'/meɪk sens/',
grammarTag:'Collocation',
cefrLevel:'A2',
context:'Learning phrases inside real video stories really makes sense.',
nuanceNote:'Cụm phản xạ cửa miệng của người bản xứ.'
}
];
const appLayout =document.getElementById('appLayout');
const brandHomeTrigger =document.getElementById('brandHomeTrigger');
const topLogoHomeBtn =document.getElementById('topLogoHomeBtn');
const mainContentScroll =document.getElementById('mainContentScroll');
const sbMascotMount =document.getElementById('sbMascotMount');
const sbLangSubLabel =document.getElementById('sbLangSubLabel');
const sbLangBtns =document.querySelectorAll('#sidebarLangPills .sb-lang-btn');
const homeQuickFeaturesRow =document.getElementById('homeQuickFeaturesRow');
const dictationStudioSection =document.getElementById('dictationStudioSection');
const dictationStudioMount =document.getElementById('dictationStudioMount');
const smartMistakeClinicMount =document.getElementById('smartMistakeClinicMount');
const navMistakesBadge =document.getElementById('navMistakesBadge');
const globalInstantLookupPopover =document.getElementById('globalInstantLookupPopover');
let dictationController =null;
let modalCleanupHook =null;
const coursesHubSection =document.getElementById('coursesHubSection');
const coursesHubMount =document.getElementById('coursesHubMount');
const grammarHubSection =document.getElementById('grammarHubSection');
const grammarHubMount =document.getElementById('grammarHubMount');
const writingStudioSection =document.getElementById('writingStudioSection');
const writingStudioMount =document.getElementById('writingStudioMount');
const videoStudioSection =document.getElementById('videoStudioSection');
const videoStudioMount =document.getElementById('videoStudioMount');
const openShortcutsModalBtn =document.getElementById('openShortcutsModalBtn');
const sbWritingNavLabel =document.getElementById('sbWritingNavLabel');
const toggleVocabPhotosBtn =document.getElementById('toggleVocabPhotosBtn');
const fcCyclePhotoBtn =document.getElementById('fcCyclePhotoBtn');
const fcFrontPhotoWrap =document.getElementById('fcFrontPhotoWrap');
const fcFrontPhotoImg =document.getElementById('fcFrontPhotoImg');
const fcBackPhotoWrap =document.getElementById('fcBackPhotoWrap');
const fcBackPhotoImg =document.getElementById('fcBackPhotoImg');
const sbPlaqueTitle =document.getElementById('sbPlaqueTitle');
const sbStreakMascotMount =document.getElementById('sbStreakMascotMount');
const collapseSidebarBtn =document.getElementById('collapseSidebarBtn');
const weekStarsRow =document.getElementById('weekStarsRow');
const streakTotalBadge =document.getElementById('streakTotalBadge');
const sbLevelText =document.getElementById('sbLevelText');
const sbXpText =document.getElementById('sbXpText');
const sbXpFill =document.getElementById('sbXpFill');
const sbCefrBtns =document.querySelectorAll('#sidebarCefrPills .sb-cefr-btn');
const sbActivePill =document.getElementById('sbActivePill');
const navItems =document.querySelectorAll('.sb-nav-item');
const navSessionBadge =document.getElementById('navSessionBadge');
const navVocabBadge =document.getElementById('navVocabBadge');
const navVideosBadge =document.getElementById('navVideosBadge');
const sbCopyEmailBtn =document.getElementById('sbCopyEmailBtn');
const globalSearchInput =document.getElementById('globalSearchInput');
const quickWorldSelect =document.getElementById('quickWorldSelect');
const sessionTimerText =document.getElementById('sessionTimerText');
const shortcutBadgeText =document.getElementById('shortcutBadgeText');
const quickAddModalBtn =document.getElementById('quickAddModalBtn');
const openAiTopicBtn =document.getElementById('openAiTopicBtn');
const dashThemeBtn =document.getElementById('dashThemeBtn');
const topHeroBentoRow =document.getElementById('topHeroBentoRow');
const worldHeroBannerMount =document.getElementById('worldHeroBannerMount');
const bentoRightStatsMount =document.getElementById('bentoRightStatsMount');
const deskWidgetsStripMount =document.getElementById('deskWidgetsStripMount');
const headerCapsulePills =document.querySelectorAll('#headerCapsuleNav .hc-pill');
const bilingualReaderSection =document.getElementById('bilingualReaderSection');
const bilingualReaderMount =document.getElementById('bilingualReaderMount');
const modalCardBox =document.getElementById('modalCardBox');
const cornerLookupFab =document.getElementById('cornerLookupFab');
const cornerLookupMascotMount =document.getElementById('cornerLookupMascotMount');
const topVoiceStudioQuickBtn =document.getElementById('topVoiceStudioQuickBtn');
const ttsStudioSection =document.getElementById('ttsStudioSection');
const ttsStudioMount =document.getElementById('ttsStudioMount');
let ttsStudioController =null;
const cornerLookupDrawer =document.getElementById('cornerLookupDrawer');
const cornerLookupInput =document.getElementById('cornerLookupInput');
const cornerLookupBtn =document.getElementById('cornerLookupBtn');
const cornerLookupCloseBtn =document.getElementById('cornerLookupCloseBtn');
const cornerLookupHistory =document.getElementById('cornerLookupHistory');
const cornerLookupResultMount =document.getElementById('cornerLookupResultMount');
const cornerTargetLangSelect =document.getElementById('cornerTargetLangSelect');
const sbOpenYoutubeStudioBtn =document.getElementById('sbOpenYoutubeStudioBtn');
const topOpenSidePanelBtn =document.getElementById('topOpenSidePanelBtn');
const pillarSubtabBar =document.getElementById('pillarSubtabBar');
const vocabLoopSection =document.getElementById('vocabLoopSection');
const vocabLoopMount =document.getElementById('vocabLoopMount');
const ipaStudioSection =document.getElementById('ipaStudioSection');
const ipaStudioMount =document.getElementById('ipaStudioMount');
const youtubeLibrarySection =document.getElementById('youtubeLibrarySection');
const curatedYoutubeHubGrid =document.getElementById('curatedYoutubeHubGrid');
const streakChartCardMount =document.getElementById('streakChartCardMount');
const stFullExportJsonBtn =document.getElementById('stFullExportJsonBtn');
const stExportAnkiCsvBtn =document.getElementById('stExportAnkiCsvBtn');
const stImportDataBtn =document.getElementById('stImportDataBtn');
const stSyncCloudNowBtn =document.getElementById('stSyncCloudNowBtn');
const stCloudSyncStatus =document.getElementById('stCloudSyncStatus');
const stPortabilityFeedback =document.getElementById('stPortabilityFeedback');
let ipaController =null;
let vocabLoopController =null;
const typingStudioSection =document.getElementById('typingStudioSection');
const typingStudioMount =document.getElementById('typingStudioMount');
const worldAtlasSection =document.getElementById('worldAtlasSection');
const worldAtlasMount =document.getElementById('worldAtlasMount');
const mySpaceSection =document.getElementById('mySpaceSection');
const mySpaceMount =document.getElementById('mySpaceMount');
const smartSessionSection =document.getElementById('smartSessionSection');
const toggleTimerRunBtn =document.getElementById('toggleTimerRunBtn');
const resetSessionTodayBtn =document.getElementById('resetSessionTodayBtn');
const sessionStepperTrack =document.getElementById('sessionStepperTrack');
const sessionActiveCard =document.getElementById('sessionActiveCard');
const aiTutorSection =document.getElementById('aiTutorSection');
const aiTutorCefrTitle =document.getElementById('aiTutorCefrTitle');
const aiTutorMaskDesc =document.getElementById('aiTutorMaskDesc');
const aiTutorScoreNum =document.getElementById('aiTutorScoreNum');
const aiSkillBarsMount =document.getElementById('aiSkillBarsMount');
const generateMicroLessonBtn =document.getElementById('generateMicroLessonBtn');
const jumpActiveRecallBtn =document.getElementById('jumpActiveRecallBtn');
const microLessonMount =document.getElementById('microLessonMount');
const weakWordsListMount =document.getElementById('weakWordsListMount');
const grammarWeakListMount =document.getElementById('grammarWeakListMount');
const primaryHubSection =document.getElementById('primaryHubSection');
const emeraldHeroBanner =document.getElementById('emeraldHeroBanner');
const youtubeLaunchForm =document.getElementById('youtubeLaunchForm');
const ytUrlInput =document.getElementById('ytUrlInput');
const ytLangSelect =document.getElementById('ytLangSelect');
const kpiTotalWords =document.getElementById('kpiTotalWords');
const kpiDueToday =document.getElementById('kpiDueToday');
const kpiPhrases =document.getElementById('kpiPhrases');
const kpiSavedVideos =document.getElementById('kpiSavedVideos');
const filterChips =document.querySelectorAll('#categoryFilterBar .filter-chip');
const cntAll =document.getElementById('cntAll');
const cntDue =document.getElementById('cntDue');
const cntPhrasal =document.getElementById('cntPhrasal');
const cntIdiom =document.getElementById('cntIdiom');
const cntYoutube =document.getElementById('cntYoutube');
const cntWeb =document.getElementById('cntWeb');
const modeGridBtn =document.getElementById('modeGridBtn');
const modeActiveRecallBtn =document.getElementById('modeActiveRecallBtn');
const mode3dReviewBtn =document.getElementById('mode3dReviewBtn');
const modeQuizBtn =document.getElementById('modeQuizBtn');
const activeRecallStageWrap =document.getElementById('activeRecallStageWrap');
const activeRecallMount =document.getElementById('activeRecallMount');
const flashcard3dStage =document.getElementById('flashcard3dStage');
const fcProgressLabel =document.getElementById('fcProgressLabel');
const fcPrevCardBtn =document.getElementById('fcPrevCardBtn');
const fcNextCardBtn =document.getElementById('fcNextCardBtn');
const fcSwipeHintBadge =document.getElementById('fcSwipeHintBadge');
const fc3dCard =document.getElementById('fc3dCard');
const fcFrontGrammar =document.getElementById('fcFrontGrammar');
const fcFrontCefr =document.getElementById('fcFrontCefr');
const fcFrontTerm =document.getElementById('fcFrontTerm');
const fcFrontIpa =document.getElementById('fcFrontIpa');
const fcFrontContext =document.getElementById('fcFrontContext');
const fcSpeakFrontBtn =document.getElementById('fcSpeakFrontBtn');
const fcWatchSceneFrontBtn =document.getElementById('fcWatchSceneFrontBtn');
const fcBackDeck =document.getElementById('fcBackDeck');
const fcBackEf =document.getElementById('fcBackEf');
const fcBackMeaning =document.getElementById('fcBackMeaning');
const fcBackAllMeanings =document.getElementById('fcBackAllMeanings');
const fcBackNuance =document.getElementById('fcBackNuance');
const fcBackContext =document.getElementById('fcBackContext');
const fcSpeakBackBtn =document.getElementById('fcSpeakBackBtn');
const fcWatchSceneBackBtn =document.getElementById('fcWatchSceneBackBtn');
const sm2SubHard =document.getElementById('sm2SubHard');
const sm2SubGood =document.getElementById('sm2SubGood');
const sm2SubEasy =document.getElementById('sm2SubEasy');
const sm2RateBtns =document.querySelectorAll('.sm2-rate-btn');
const quizStageWrap =document.getElementById('quizStageWrap');
const quizTabs =document.querySelectorAll('.q-tab');
const quizScoreBadge =document.getElementById('quizScoreBadge');
const quizCardMount =document.getElementById('quizCardMount');
const gridStageWrap =document.getElementById('gridStageWrap');
const savedVideosBlock =document.getElementById('savedVideosBlock');
const clearVideoFilterBtn =document.getElementById('clearVideoFilterBtn');
const savedVideosGrid =document.getElementById('savedVideosGrid');
const vocabDeckBlock =document.getElementById('vocabDeckBlock');
const vocabSectionTitle =document.getElementById('vocabSectionTitle');
const vocabCardsGrid =document.getElementById('vocabCardsGrid');
const dashExportJsonBtn =document.getElementById('dashExportJsonBtn');
const dashExportCsvBtn =document.getElementById('dashExportCsvBtn');
const dashImportBtn =document.getElementById('dashImportBtn');
const dashImportInput =document.getElementById('dashImportInput');
const structuresViewSection =document.getElementById('structuresViewSection');
const structAnalyzerInput =document.getElementById('structAnalyzerInput');
const runStructAnalyzeBtn =document.getElementById('runStructAnalyzeBtn');
const runStructAiBtn =document.getElementById('runStructAiBtn');
const structAnalyzerOutput =document.getElementById('structAnalyzerOutput');
const savedStructuresGrid =document.getElementById('savedStructuresGrid');
const settingsViewSection =document.getElementById('settingsViewSection');
const stAiProvider =document.getElementById('stAiProvider');
const stAiModel =document.getElementById('stAiModel');
const stOpenAiBaseWrap =document.getElementById('stOpenAiBaseWrap');
const stAiBaseUrl =document.getElementById('stAiBaseUrl');
const stAiKey =document.getElementById('stAiKey');
const stSaveAiBtn =document.getElementById('stSaveAiBtn');
const stTestAiBtn =document.getElementById('stTestAiBtn');
const stAiFeedback =document.getElementById('stAiFeedback');
const dashScBtns =document.querySelectorAll('.dash-sc-btn');
const stResetShortcutsBtn =document.getElementById('stResetShortcutsBtn');
const stCacheStats =document.getElementById('stCacheStats');
const stClearCacheBtn =document.getElementById('stClearCacheBtn');
const stCopyEmailBtn =document.getElementById('stCopyEmailBtn');
const actionModal =document.getElementById('actionModal');
const modalTitle =document.getElementById('modalTitle');
const modalBody =document.getElementById('modalBody');
const closeModalBtn =document.getElementById('closeModalBtn');
let vocabList =[];
let vocabDecks =[];
let savedVideos =[];
let savedStructures =[];
const topLanguageFlagMount =document.getElementById('topLanguageFlagMount');
const sbLanguageFlagMount =document.getElementById('sbLanguageFlagMount');

function getActiveLang() {
  return TeleCore.LearningTracks?.normalizeLanguageId?.(userProfile?.studyLanguage || 'en') || 'en';
}
function getActiveLangMeta() {
  return TeleCore.LearningTracks?.getLanguageMeta?.(getActiveLang()) || {
    id: 'en',
    code: 'EN',
    nameVi: 'Tiếng Anh',
    shortNameVi: 'Anh',
    ttsLang: 'en-US',
    voiceAccent: 'en-US',
    pairLabelViToTarget: 'Việt → Anh',
    phoneticsStudioTitle: 'Bảng 44 Âm IPA & Khẩu hình Tiếng Anh',
    phoneticsBadge: '44 IPA',
    levelMap: { A1_A2: { badge: 'A1–A2' }, B1: { badge: 'B1' }, B2: { badge: 'B2' }, C1: { badge: 'C1–C2' } }
  };
}
function itemMatchesActiveLang(item) {
  if (!item || typeof item !== 'object') return false;
  const itemLang = TeleCore.LearningTracks?.normalizeLanguageId?.(item.lang || item.studyLanguage || 'en') || 'en';
  return itemLang === getActiveLang();
}
function getScopedVocabList() {
  return vocabList.filter(itemMatchesActiveLang);
}
function getScopedSavedVideos() {
  return savedVideos.filter(itemMatchesActiveLang);
}
function getStarterPhrasesForActiveLang() {
  const lang = getActiveLang();
  if (lang === 'en') return STARTER_SESSION_PHRASES.map((s) => ({ ...s, lang: 'en' }));
  const meta = getActiveLangMeta();
  return (meta.starterVocab || []).map((sv, idx) => ({
    id: `starter_${lang}_${idx + 1}`,
    lang,
    word: sv.word,
    translation: sv.translation,
    phonetic: sv.phonetic || '',
    grammarTag: sv.grammarTag || 'Từ vựng',
    cefrLevel: sv.cefrLevel || meta.levelMap?.A1_A2?.badge || 'A1',
    context: sv.context || sv.word,
    nuanceNote: sv.nuanceNote || `Từ vựng nền tảng ${meta.nameVi}`
  }));
}
function getCategoryChipsSpecForLang(lang = getActiveLang()) {
  if (lang === 'zh') {
    return [
      { key: 'all', label: 'Tất cả', match: () => true },
      { key: 'due', label: 'Cần ôn', match: (v, now) => isCardDue(v, now) },
      { key: 'phrasal', label: 'Động từ & Cụm từ', match: (v) => /động từ|cụm|verb|collocation/i.test(String(v.grammarTag || v.pos || '')) },
      { key: 'idiom', label: 'Thành ngữ / Cấu trúc', match: (v) => /thành ngữ|cấu trúc|lượng từ|idiom|structure/i.test(String(v.grammarTag || v.pos || '')) },
      { key: 'youtube', label: 'Từ Video', match: (v) => v.sourceType === 'youtube' || String(v.url || '').includes('youtube.com') },
      { key: 'web', label: 'Từ Web & Sách', match: (v) => v.sourceType === 'web' || v.sourceType === 'pack' }
    ];
  }
  if (lang === 'ko') {
    return [
      { key: 'all', label: 'Tất cả', match: () => true },
      { key: 'due', label: 'Cần ôn', match: (v, now) => isCardDue(v, now) },
      { key: 'phrasal', label: 'Động/Tính từ (-다)', match: (v) => /động từ|tính từ|verb|adj/i.test(String(v.grammarTag || v.pos || '')) || String(v.word || '').endsWith('다') },
      { key: 'idiom', label: 'Biểu hiện & Quán dụng', match: (v) => /biểu hiện|quán dụng|cấu trúc|idiom|collocation|phrase/i.test(String(v.grammarTag || v.pos || '')) },
      { key: 'youtube', label: 'Từ Video', match: (v) => v.sourceType === 'youtube' || String(v.url || '').includes('youtube.com') },
      { key: 'web', label: 'Từ Web & Sách', match: (v) => v.sourceType === 'web' || v.sourceType === 'pack' }
    ];
  }
  if (lang === 'de') {
    return [
      { key: 'all', label: 'Tất cả', match: () => true },
      { key: 'due', label: 'Cần ôn', match: (v, now) => isCardDue(v, now) },
      { key: 'phrasal', label: 'Danh từ (der/die/das)', match: (v) => /^(der|die|das)\s+/i.test(String(v.word || '')) || /danh từ|noun/i.test(String(v.grammarTag || v.pos || '')) },
      { key: 'idiom', label: 'Động từ & Cụm từ', match: (v) => /động từ|cụm|tách|verb|phrase|idiom/i.test(String(v.grammarTag || v.pos || '')) },
      { key: 'youtube', label: 'Từ Video', match: (v) => v.sourceType === 'youtube' || String(v.url || '').includes('youtube.com') },
      { key: 'web', label: 'Từ Web & Sách', match: (v) => v.sourceType === 'web' || v.sourceType === 'pack' }
    ];
  }
  if (lang === 'ja') {
    return [
      { key: 'all', label: 'Tất cả', match: () => true },
      { key: 'due', label: 'Cần ôn', match: (v, now) => isCardDue(v, now) },
      { key: 'phrasal', label: 'Kanji & Động từ', match: (v) => /động từ|danh từ|kanji|verb|noun/i.test(String(v.grammarTag || v.pos || '')) },
      { key: 'idiom', label: 'Mẫu câu & Kính ngữ', match: (v) => /kính ngữ|cụm|mẫu câu|giao tiếp|phrase|expression|idiom/i.test(String(v.grammarTag || v.pos || '')) },
      { key: 'youtube', label: 'Từ Video', match: (v) => v.sourceType === 'youtube' || String(v.url || '').includes('youtube.com') },
      { key: 'web', label: 'Từ Web & Sách', match: (v) => v.sourceType === 'web' || v.sourceType === 'pack' }
    ];
  }
  return [
    { key: 'all', label: 'Tất cả', match: () => true },
    { key: 'due', label: 'Cần ôn', match: (v, now) => isCardDue(v, now) },
    { key: 'phrasal', label: 'Phrasal Verbs', match: (v) => String(v.grammarTag || v.pos || '').toLowerCase().includes('phrasal') },
    { key: 'idiom', label: 'Idioms', match: (v) => String(v.grammarTag || v.pos || '').toLowerCase().includes('idiom') },
    { key: 'youtube', label: 'Từ Video', match: (v) => v.sourceType === 'youtube' || String(v.url || '').includes('youtube.com') },
    { key: 'web', label: 'Từ Web & Sách', match: (v) => v.sourceType !== 'youtube' && v.sourceType !== 'netflix' && !String(v.url || '').includes('youtube.com') }
  ];
}
function cardMatchesLevelTierFilter(rawLv, filterKey = activeCefrFilter, lang = getActiveLang()) {
  if (!filterKey || filterKey === 'ALL') return true;
  const lv = String(rawLv || '').toUpperCase();
  if (filterKey === 'A2' || filterKey === 'A1_A2') {
    return lv.includes('A1') || lv.includes('A2') || lv.includes('HSK 1') || lv.includes('HSK 2') || lv.includes('TOPIK 1') || lv.includes('TOPIK 2') || lv.includes('TOPIK I ') || lv === 'TOPIK I' || lv.includes('N5');
  }
  if (filterKey === 'B1') {
    return lv.includes('B1') || lv.includes('HSK 3') || lv.includes('TOPIK 3') || lv.includes('CẤP 3') || lv.includes('N4');
  }
  if (filterKey === 'B2') {
    return lv.includes('B2') || lv.includes('HSK 4') || lv.includes('TOPIK 4') || lv.includes('CẤP 4') || lv.includes('N3');
  }
  if (filterKey === 'C1') {
    return lv.includes('C1') || lv.includes('C2') || lv.includes('HSK 5') || lv.includes('HSK 6') || lv.includes('TOPIK 5') || lv.includes('TOPIK 6') || lv.includes('N2') || lv.includes('N1');
  }
  return lv.includes(String(filterKey).toUpperCase());
}
let studyActivityDays ={};
let studyTimeStatsCache =null;
let heroBannerPrefs =TeleCore.Schema?.createDefaultHeroBannerPrefs ? TeleCore.Schema.createDefaultHeroBannerPrefs() :{mode:'by_lang',periodicInterval:'each_open',activeWallpaperId:'',customUrl:'',customIdbIds:[],rotationCursor:0,dimOpacity:38,focalY:45,lastRotatedAt:0 };
let cachedCloudAuthStatus =null;
let heroPeriodicTimerId =null;
let lastHeroResolvedSrc ='';
const heroIdbObjectUrlCache =new Map();
let justLitStreakDateKey ='';
let customShortcuts ={...DEFAULT_SHORTCUTS };
let userProfile =TeleCore.Schema.createDefaultLearningProfile();
let dailySession =TeleCore.Schema.createDailyStudySession();
let deskConfig =TeleCore.Schema.createDefaultDeskCustomization();
let subConfig =TeleCore.Schema.createDefaultSubtitleStyleConfig();
let currentThemeMode ='light';
let currentNav ='session';
const openRoadmapModalBtn =document.getElementById('openRoadmapModalBtn');
const personalRoadmapBannerMount =document.getElementById('personalRoadmapBannerMount');
const sessionBannerHeadline =document.getElementById('sessionBannerHeadline');
const sessionBannerSub =document.getElementById('sessionBannerSub');
const vocabPacksMount =document.getElementById('vocabPacksMount');
const deckFilterSelect =document.getElementById('deckFilterSelect');
let currentStageMode ='grid';
let activeCategoryFilter ='all';
let activeDeckFilter ='all';
let activeStatusFilter ='all';
let sm2SessionReviewed =0;
let sm2SessionRetained =0;
let vocabGridVisibleLimit =60;
let activeCefrFilter ='ALL';
let activeVideoIdFilter ='';
let searchQuery ='';
let reviewQueue =[];
let reviewIndex =0;
let currentQuizMode ='mcq';
let recordingScBtn =null;
let timerInterval =null;
let timerRunning =false;
let vocabClearedIntentionally =false;
let smartTimer =TeleCore.Schema.createDefaultSmartTimerState();
let transientMascotExpression ='wave';
let transientMascotTimer =null;
let phaseBannerHideTimer =null;

function triggerMascotReaction(expr ='wave',durationMs =3200) {
  let effDur = typeof durationMs === 'number' ? durationMs : 3200;
  if (typeof durationMs === 'string' && durationMs.trim()) {
    TeleCore.Mascot?.Companion?.showSpeechBubble?.(durationMs.trim(), { force: true });
    TeleCore.StudioSfx?.playXpSparkle?.();
  } else if (expr === 'celebrate' || expr === 'evolve') {
    TeleCore.Mascot?.Companion?.notifyLearningEvent?.('correct');
  }
  transientMascotExpression =expr;
  clearTimeout(transientMascotTimer);
  durationMs = effDur;
  syncMascotsAndPlaque();
  renderSmartTimerPanelUI();
  if (durationMs > 0) {
    transientMascotTimer =setTimeout(() => {
      transientMascotExpression ='';
      syncMascotsAndPlaque();
      renderSmartTimerPanelUI();
    },durationMs);
  }
}

function resolveContextualMascotExpression() {
  if (transientMascotExpression) return transientMascotExpression;
  if (smartTimer?.running && smartTimer.phase ==='rest') return 'sleeping';
  if (smartTimer?.running && smartTimer.phase ==='study') return 'thinking';
  if (currentNav ==='grammar' || currentNav ==='writing' || (currentNav ==='dashboard' && currentStageMode !=='grid')) {
    return 'thinking';
  }
  return 'idle';
}
let typingController =null;
let worldAtlasController =null;
let mySpaceController =null;
let bilingualReaderController =null;
let lookupHistory =['figure out','in the long run','resilient','look forward to'];
let coursesController =null;
let grammarController =null;
let writingController =null;
let videoStudioController =null;
let photoVariantSeed =0;
let quoteShuffleOffset =0;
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
function getIsoDateStr(d =new Date()) {
return TeleCore.Schema.getTodayIsoKey(d);
}
function formatDuration(sec) {
const total =Math.max(0,Math.floor(Number(sec) || 0));
if (!total) return 'Video';
const h =Math.floor(total / 3600);
const m =Math.floor((total % 3600) / 60);
const s =total % 60;
const pad =(n) => String(n).padStart(2,'0');
return h > 0 ? `${h}:${pad(m)}:${pad(s)}` :`${pad(m)}:${pad(s)}`;
}
function formatRelativeTime(isoStr) {
if (!isoStr) return 'Gần đây';
const ts =new Date(isoStr).getTime();
if (Number.isNaN(ts)) return 'Gần đây';
const diffMin =Math.floor((Date.now() - ts) / 60000);
if (diffMin < 2) return 'Vừa xong';
if (diffMin < 60) return `${diffMin} phút trước`;
const diffHr =Math.floor(diffMin / 60);
if (diffHr < 24) return `${diffHr} giờ trước`;
return `${Math.floor(diffHr / 24)} ngày trước`;
}
function parseYouTubeVideoId(urlStr) {
try {
const u =new URL(urlStr.trim());
if (u.hostname.includes('youtu.be')) return u.pathname.slice(1).split('/')[0];
if (u.hostname.includes('youtube.com')) {
if (u.searchParams.get('v')) return u.searchParams.get('v');
const shortsMatch =u.pathname.match(/\/shorts\/([^/?]+)/);
if (shortsMatch) return shortsMatch[1];
}
} catch {}
const m =String(urlStr || '').match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
return m ? m[1] :'';
}
function speakText(text,rate =null,explicitLangId ='',extraOpts ={}) {
if (!text) return Promise.resolve(false);
const cleanedSpeech =String(text).replace(/\([^)]*\)/g,'').trim() || String(text);
if (!cleanedSpeech) return Promise.resolve(false);
const VS =TeleCore.VoiceStudio;
if (VS?.speakUnified) {
const langHint =explicitLangId || userProfile?.studyLanguage || 'en';
const prefs =VS.getPrefs ? VS.getPrefs() :{};
const isExplicitSlowOrFast =typeof rate ==='number' && (rate <=0.82 || rate >=1.12);
const effectiveRate =isExplicitSlowOrFast ? rate :(typeof extraOpts?.rate ==='number' ? extraOpts.rate :(Number(prefs.rate) || 1.0));
const wordCnt =cleanedSpeech.split(/\s+/).filter(Boolean).length;
const mode =extraOpts?.mode || (rate && rate <=0.78 ? 'shadowing' :(wordCnt <=2 && cleanedSpeech.length <=24 ? 'word' :(cleanedSpeech.length >=160 ? 'paragraph' :'sentence')));
return VS.speakUnified({
text:cleanedSpeech,
lang:langHint,
mode,
rate:effectiveRate,
allowHumanDictWord:false,
...extraOpts
});
}
if (VS?.speak) {
const langHint =explicitLangId || userProfile?.studyLanguage || 'en';
return VS.speak(cleanedSpeech,{lang:langHint,rate:rate || 1.0,allowHumanDictWord:false });
}
return Promise.resolve(false);
}
function openSceneUrl(url) {
const safe =TeleCore.Schema.sanitizeHttpsUrl(url) || url;
if (!safe) return;
if (chrome?.tabs?.create) chrome.tabs.create({url:safe });
else window.open(safe,'_blank','noopener');
}
function isDailyGoalMet() {
const goalSecs =(Number(deskConfig.sessionGoalMins) || 12) * 60;
return (
dailySession?.status ==='completed' ||
(Number(dailySession?.elapsedSeconds) || 0) >=goalSecs
);
}
function resolveActiveMascotVariant() {
if (TeleCore.Mascot?.resolveActiveMascotVariant) {
return TeleCore.Mascot.resolveActiveMascotVariant({
mascotOverride:deskConfig.mascotOverride,
goalMet:isDailyGoalMet()
});
}
if (deskConfig.mascotOverride && deskConfig.mascotOverride !=='auto') {
return deskConfig.mascotOverride;
}
return isDailyGoalMet() ? 'blaze' :'puff';
}
function syncSidebarBrandIdentity() {
if (sbPlaqueTitle) {
  sbPlaqueTitle.textContent ='Tele Language';
}
if (sbLangSubLabel) {
  const langMeta =typeof getActiveLangMeta ==='function' ? getActiveLangMeta() :{nameVi:'Tiếng Anh',levelMap:{A1_A2:{badge:'A1–A2'}}};
  const summary =TeleCore.LearningTracks?.getActiveLearnerSummary
    ? TeleCore.LearningTracks.getActiveLearnerSummary(userProfile)
    :null;
  const levelBadge =summary?.level?.badge || langMeta?.levelMap?.A1_A2?.badge || 'A1–A2';
  const rawNick =String(deskConfig?.nickname || '').trim();
  const rawPlaque =String(deskConfig?.plaqueTitle || '').trim();
  const isDefaultNick =!rawNick || /^(bạn học|bạn học chăm chỉ|nhà thám hiểm|tele language|tele sanctuary)$/i.test(rawNick);
  const isDefaultPlaque =!rawPlaque || /^tele\s+(language|sanctuary)$/i.test(rawPlaque);
  const personalTag =!isDefaultNick ? rawNick :(!isDefaultPlaque ? rawPlaque :'');
  const subText =personalTag
    ? `${personalTag} · ${langMeta.nameVi} ${levelBadge}`
    :`${langMeta.nameVi} · ${levelBadge}`;
  sbLangSubLabel.textContent =subText;
  sbLangSubLabel.title =`Tele Language v1.2 — ${subText}`;
}
}
function syncMascotsAndPlaque() {
syncSidebarBrandIdentity();
const activeVariant =resolveActiveMascotVariant();
const activeExpr =resolveContextualMascotExpression();
const outfit =deskConfig.mascotOutfit || deskConfig.equippedOutfit || 'none';
if (sbMascotMount && TeleCore.Mascot) {
TeleCore.Mascot.mountMascot(sbMascotMount,{
variant:activeVariant,
expression:activeExpr,
outfit,
size:36,
eyeFollow:activeExpr !=='sleeping',
bounceOnClick:false,
soundOnClick:false
});
}
if (sbStreakMascotMount && TeleCore.Mascot) {
const todayStudied =(Number(studyActivityDays?.[getIsoDateStr()]) || 0) > 0;
TeleCore.Mascot.mountMascot(sbStreakMascotMount,{
variant:todayStudied ? 'blaze' :(activeVariant ==='blaze' ? 'lumi' :'puff'),
expression:todayStudied ? 'happy' :activeExpr,
waving:!todayStudied,
outfit,
size:28,
eyeFollow:activeExpr !=='sleeping',
bounceOnClick:true,
soundOnClick:true
});
}
if (cornerLookupMascotMount && TeleCore.Mascot) {
TeleCore.Mascot.mountMascot(cornerLookupMascotMount,{
variant:activeVariant,
expression:activeExpr ==='sleeping' ? 'idle' :activeExpr,
outfit,
size:28,
eyeFollow:true,
bounceOnClick:false,
soundOnClick:false
});
}
if (TeleCore.Mascot?.Companion?.syncFromDesk) {
  TeleCore.Mascot.Companion.syncFromDesk({
    desk: deskConfig,
    variant: activeVariant,
    studyLang: typeof getActiveLang === 'function' ? getActiveLang() : 'en',
    getStudyLang: () => (typeof getActiveLang === 'function' ? getActiveLang() : 'en'),
    onDeskPatch: async (patch, shouldReapplyTheme = false) => {
      if (!patch || typeof patch !== 'object') return;
      if (patch.mascotOverride && TeleCore.Mascot?.applyMascotSelectionToDesk && !patch.worldTheme) {
        const synced = TeleCore.Mascot.applyMascotSelectionToDesk(deskConfig, patch.mascotOverride, {
          forceThemeSync: deskConfig.themeFollowsMascot !== false,
          isGoalDone: isDailyGoalMet()
        });
        Object.assign(deskConfig, synced, patch);
      } else {
        Object.assign(deskConfig, patch);
      }
      deskConfig = TeleCore.Schema?.ensureValidDesk ? TeleCore.Schema.ensureValidDesk(deskConfig) : deskConfig;
      await TeleCore.Storage.safeStorageSet({ deskCustomization: deskConfig });
      if (shouldReapplyTheme) {
        await applyFullThemeAndDesk(true);
      } else {
        syncMascotsAndPlaque();
      }
      if (currentNav === 'myspace') mySpaceController?.render?.();
    }
  });
}
chrome.runtime?.sendMessage?.({type:'SET_TOOLBAR_MASCOT',variant:activeVariant },() => {
void chrome.runtime?.lastError;
});
}
async function applyFullThemeAndDesk(withTransition =false) {
if (!withTransition) {
  document.documentElement.setAttribute('data-theme',currentThemeMode);
  if (dashThemeBtn) dashThemeBtn.textContent =currentThemeMode ==='dark' ? '🌙' :'☀️';
}
const activeMascot =resolveActiveMascotVariant();
const goalMet =isDailyGoalMet();
const effWorld =TeleCore.ThemeWorlds?.resolveEffectiveWorldThemeId
  ? TeleCore.ThemeWorlds.resolveEffectiveWorldThemeId(deskConfig,{activeMascot,goalMet })
  :(deskConfig.worldTheme || 'studio-indigo');
if (quickWorldSelect) quickWorldSelect.value =effWorld;
await TeleCore.ThemeWorlds?.applyWorkspaceTheme?.(deskConfig,currentThemeMode,{
  withTransition,
  activeMascot,
  goalMet,
  surface:'dashboard',
  onInsideTransition: () => {
    document.documentElement.setAttribute('data-theme',currentThemeMode);
    if (dashThemeBtn) dashThemeBtn.textContent =currentThemeMode ==='dark' ? '🌙' :'☀️';
  }
});
syncMascotsAndPlaque();
try {renderWorldHeroBanner();} catch (err) { }
await renderDeskWidgetsBar();
}
function buildNordicMiniCalendarNode() {
const now =new Date();
const year =now.getFullYear();
const month =now.getMonth();
const todayDate =now.getDate();
const firstDay =(new Date(year,month,1).getDay() + 6) % 7;
const daysInMonth =new Date(year,month + 1,0).getDate();
const grid =el('div',{className:'nordic-cal-grid' });
['T2','T3','T4','T5','T6','T7','CN'].forEach((d) => {
grid.appendChild(el('strong',{text:d,style:'opacity:0.65;' }));
});
for (let i =0;i < firstDay;i++) {
grid.appendChild(el('span',{text:'' }));
}
for (let day =1;day <=daysInMonth;day++) {
grid.appendChild(
el('span',{
className:`nordic-cal-day ${day === todayDate ? 'is-today' : ''}`,
text:String(day)
})
);
}
return el('div',{className:'nordic-mini-cal' },[
el('div',{className:'nordic-cal-head' },[
el('span',{text:`Tháng ${month + 1}/${year}` }),
el('span',{text:`${deskConfig.sessionGoalMins || 12}p/ngày` })
]),
grid
]);
}
function buildSkyGoalRingNode() {
const goalSecs =Math.max(60,(Number(deskConfig.sessionGoalMins) || 12) * 60);
const pct =Math.min(100,Math.round(((dailySession.elapsedSeconds || 0) / goalSecs) * 100));
const circumference =2 * Math.PI * 20;
const dashOffset =circumference * (1 - pct / 100);
const wrap =el('div',{className:'sky-goal-ring-box' });
const svgNS ='http://www.w3.org/2000/svg';
const svg =document.createElementNS(svgNS,'svg');
svg.setAttribute('width','50');
svg.setAttribute('height','50');
svg.setAttribute('viewBox','0 0 50 50');
const bgCircle =document.createElementNS(svgNS,'circle');
bgCircle.setAttribute('cx','25');
bgCircle.setAttribute('cy','25');
bgCircle.setAttribute('r','20');
bgCircle.setAttribute('fill','none');
bgCircle.setAttribute('stroke','rgba(255,255,255,0.25)');
bgCircle.setAttribute('stroke-width','5');
const fgCircle =document.createElementNS(svgNS,'circle');
fgCircle.setAttribute('cx','25');
fgCircle.setAttribute('cy','25');
fgCircle.setAttribute('r','20');
fgCircle.setAttribute('fill','none');
fgCircle.setAttribute('stroke','#FFFFFF');
fgCircle.setAttribute('stroke-width','5');
fgCircle.setAttribute('stroke-linecap','round');
fgCircle.setAttribute('stroke-dasharray',String(circumference.toFixed(1)));
fgCircle.setAttribute('stroke-dashoffset',String(dashOffset.toFixed(1)));
fgCircle.setAttribute('transform','rotate(-90 25 25)');
svg.append(bgCircle,fgCircle);
wrap.append(
svg,
el('div',{},[
el('strong',{style:'display:block;font-size:14px;',text:`${pct}% Mục tiêu` }),
el('span',{style:'font-size:11px;opacity:0.88;',text:`${deskConfig.sessionGoalMins || 12} phút hôm nay` })
])
);
return wrap;
}
function mountAllLanguageFlagSwitchers() {
  if (!TeleCore.LearningTracks?.renderLanguageFlagSwitcher) return;
  const activeLang = getActiveLang();
  if (sbLanguageFlagMount) {
    TeleCore.LearningTracks.renderLanguageFlagSwitcher(sbLanguageFlagMount, {
      activeLang,
      profile: userProfile,
      variant: 'sidebar',
      onSelectLanguage: (nextLangId) => switchStudyLanguageQuick(nextLangId)
    });
  }
}

function syncLanguageUIControls() {
  const activeLang = getActiveLang();
  const langMeta = getActiveLangMeta();
  const summary = TeleCore.LearningTracks?.getActiveLearnerSummary
    ? TeleCore.LearningTracks.getActiveLearnerSummary(userProfile)
    : null;
  const levelBadge = summary?.level?.badge || langMeta.levelMap?.A1_A2?.badge || 'A1–A2';

  mountAllLanguageFlagSwitchers();

  syncSidebarBrandIdentity();
  const navVocabLbl = document.getElementById('navVocabPillarLabel');
  if (navVocabLbl) {
    navVocabLbl.textContent = 'Từ vựng & Phát âm';
    const parentBtn = navVocabLbl.closest('.sb-nav-item');
    if (parentBtn) {
      parentBtn.setAttribute('data-tooltip', `3. Từ vựng & ${langMeta.phoneticsBadge || 'Phát âm'} (Ctrl+I)`);
    }
  }
  const sbLvlHd = document.getElementById('sbLevelFilterHeading');
  if (sbLvlHd) {
    const scaleShort = activeLang === 'zh' ? 'HSK' : activeLang === 'ko' ? 'TOPIK' : activeLang === 'ja' ? 'JLPT' : 'CEFR';
    sbLvlHd.textContent = `Lọc cấp độ ${scaleShort}`;
  }
  // Update sidebar 4-tier pill labels
  const tierShortByLang = {
    en: { ALL: 'Tất cả', A2: 'A1–A2', B1: 'B1', B2: 'B2', C1: 'C1' },
    zh: { ALL: 'Tất cả', A2: 'HSK 1–2', B1: 'HSK 3', B2: 'HSK 4', C1: 'HSK 5–6' },
    ko: { ALL: 'Tất cả', A2: 'Cấp 1–2', B1: 'Cấp 3', B2: 'Cấp 4', C1: 'Cấp 5–6' },
    de: { ALL: 'Tất cả', A2: 'A1–A2', B1: 'B1', B2: 'B2', C1: 'C1' },
    ja: { ALL: 'Tất cả', A2: 'N5', B1: 'N4', B2: 'N3', C1: 'N2–N1' }
  };
  const pillMap = tierShortByLang[activeLang] || tierShortByLang.en;
  sbCefrBtns.forEach((btn) => {
    const k = btn.dataset.cefr || 'ALL';
    if (pillMap[k]) btn.textContent = pillMap[k];
    btn.classList.toggle('active', k === activeCefrFilter);
  });
  TeleCore.StudioMotion?.syncAllSlidingPills?.();

  // Update deck quick select options
  const cefrSel = document.getElementById('cefrDeckQuickSelect');
  if (cefrSel) {
    const lm = langMeta.levelMap || {};
    const prevVal = activeCefrFilter || 'ALL';
    cefrSel.replaceChildren(
      el('option', { value: 'ALL', text: `Mọi cấp ${langMeta.shortNameVi}` }),
      el('option', { value: 'A2', text: lm.A1_A2?.badge || pillMap.A2 }),
      el('option', { value: 'B1', text: lm.B1?.badge || pillMap.B1 }),
      el('option', { value: 'B2', text: lm.B2?.badge || pillMap.B2 }),
      el('option', { value: 'C1', text: lm.C1?.badge || pillMap.C1 })
    );
    cefrSel.value = ['ALL', 'A2', 'B1', 'B2', 'C1'].includes(prevVal) ? prevVal : 'ALL';
  }

  // Update category filter chip labels dynamically (preserving #cntAll..#cntWeb spans)
  const specs = getCategoryChipsSpecForLang(activeLang);
  const chipIds = [
    ['all', 'cntAll', cntAll],
    ['due', 'cntDue', cntDue],
    ['phrasal', 'cntPhrasal', cntPhrasal],
    ['idiom', 'cntIdiom', cntIdiom],
    ['youtube', 'cntYoutube', cntYoutube],
    ['web', 'cntWeb', cntWeb]
  ];
  filterChips.forEach((chip, idx) => {
    const spec = specs[idx];
    const cntSpan = chipIds[idx]?.[2];
    if (spec && cntSpan) {
      chip.dataset.filter = spec.key;
      chip.replaceChildren(document.createTextNode(`${spec.label} `), cntSpan);
      chip.classList.toggle('active', activeCategoryFilter === spec.key);
    }
  });

  // Update section headings across Pillars
  const firstBadge = langMeta.levelMap?.A1_A2?.badge || 'A1';
  const lastBadge = activeLang === 'en' || activeLang === 'de' ? 'C2' : activeLang === 'zh' ? 'HSK 6' : activeLang === 'ko' ? 'TOPIK 6' : activeLang === 'ja' ? 'JLPT N1+' : (langMeta.levelMap?.C1?.badge || 'C2');
  const coursesHd = document.getElementById('coursesHubHeading');
  const coursesSub = document.getElementById('coursesHubSub');
  if (coursesHd) coursesHd.textContent = `Khoá Học & Lộ Trình ${langMeta.nameVi} (${firstBadge} → ${lastBadge})`;
  if (coursesSub) coursesSub.textContent = `Lộ trình ${langMeta.nameVi} bài bản từ Mất gốc đến Nâng cao (${langMeta.standardName || ''}), liên kết đồng bộ Ngữ pháp, Đọc song ngữ và Luyện viết.`;

  const gramHd = document.getElementById('grammarHubHeading');
  const gramSub = document.getElementById('grammarHubSub');
  if (gramHd) gramHd.textContent = `Ngữ Pháp ${langMeta.nameVi} & Kệ Đề Thi 45 Phút (${firstBadge} → ${lastBadge})`;
  if (gramSub) gramSub.textContent = `Công thức đóng khung, cảnh báo lỗi người Việt hay mắc, phân tích cấu trúc câu ${langMeta.nameVi} và đề thi chuẩn xuất PDF A4.`;

  const ipaHd = document.getElementById('ipaStudioHeading');
  const ipaSub = document.getElementById('ipaStudioSub');
  if (ipaHd) ipaHd.textContent = langMeta.phoneticsStudioTitle || `Chuẩn Hoá Phát Âm ${langMeta.nameVi}`;
  if (ipaSub) ipaSub.textContent = `Hướng dẫn khẩu hình tiếng Việt trực quan, giọng đọc Neural Nam / Nữ (${langMeta.ttsLang}), cặp âm dễ nhầm và thu âm chấm phát âm.`;

  const booksHd = document.getElementById('bilingualReaderHeading');
  if (booksHd) booksHd.textContent = `Đọc Truyện & Văn Bản Song Ngữ ${langMeta.shortNameVi} – Việt`;

  const tutorKicker = document.getElementById('aiTutorProfileKicker');
  if (tutorKicker) tutorKicker.textContent = `HỒ SƠ NĂNG LỰC ${langMeta.nameVi.toUpperCase()}`;

  if (globalSearchInput) {
    globalSearchInput.placeholder = `Tìm kiếm từ vựng, chủ đề ${langMeta.nameVi}...`;
  }
  if (toggleVocabPhotosBtn) {
    const on = userProfile.showVocabImages !== false;
    toggleVocabPhotosBtn.textContent = on ? 'Ảnh thẻ: Bật' : 'Ảnh thẻ: Tắt';
  }
}

function buildSparklineSvg(colorHex, pathD) {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 120 34');
  svg.setAttribute('class', 'pastel-sparkline-svg');
  const p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', pathD);
  p.setAttribute('fill', 'none');
  p.setAttribute('stroke', colorHex);
  p.setAttribute('stroke-width', '2.2');
  p.setAttribute('stroke-linecap', 'round');
  svg.appendChild(p);
  return svg;
}

function renderHomeQuickFeaturesRow() {
  if (!homeQuickFeaturesRow) return;
  const now = Date.now();
  const activeLang = getActiveLang();
  const langMeta = getActiveLangMeta();
  const scopedVocab = getScopedVocabList();
  const dueCnt = scopedVocab.filter((v) => isCardDue(v, now)).length;

  const currGram = TeleCore.GrammarHub?.getCurriculumForLanguage?.(activeLang);
  const validGramIds = new Set((currGram?.topics || []).map((tp) => tp.id));
  const masteredGrammarCnt = (Array.isArray(userProfile?.masteredGrammarIds) ? userProfile.masteredGrammarIds : [])
    .filter((id) => validGramIds.size === 0 || validGramIds.has(id)).length;

  const currCourses = TeleCore.CoursesHub?.getCoursesForLanguage?.(activeLang) || [];
  const validLessonIds = new Set(currCourses.flatMap((c) => (c.modules || []).flatMap((m) => (m.lessons || []).map((ls) => ls.id))));
  const completedCourseCnt = (Array.isArray(userProfile?.completedCourseLessons) ? userProfile.completedCourseLessons : [])
    .filter((id) => validLessonIds.size === 0 || validLessonIds.has(id)).length;

  const writingTotal = TeleCore.WritingStudio?.getBaseLessonsForLang?.(activeLang)?.length || 90;

  const dictLessonCnt = (TeleCore.DictationStudio?.CURATED_DIALOGUE_LESSONS?.filter((d) => d.lang === activeLang)?.length || 5)
    + (TeleCore.BilingualReader?.BUILTIN_BOOKS?.filter((b) => (b.lang || 'en') === activeLang)?.length || 15);
  homeQuickFeaturesRow.replaceChildren(
    el('div', {
      className: 'pastel-feature-card mint eduvista-bento',
      onClick: () => switchNav('dictation')
    }, [
      el('div', { className: 'bento-icon-row' }, [
        el('span', { className: 'bento-soft-icon sage', text: '🎧' }),
        (TeleCore.StudioMotion?.createScallopBadgeNode ? TeleCore.StudioMotion.createScallopBadgeNode('F1–F4 · MỚI') : el('span', { className: 'bento-kbd-hint', text: 'F1–F4 · MỚI' }))
      ]),
      el('div', { className: 'bento-card-copy' }, [
        el('strong', { className: 'pastel-card-title', text: `Nghe Chép & Shadowing` }),
        el('span', { className: 'bento-card-desc', text: 'Chấm từng từ không bắt gõ lại, chip IPA & tách câu Video' })
      ]),
      el('div', { className: 'pastel-card-bottom' }, [
        el('strong', { text: `${dictLessonCnt}+` }),
        el('span', { text: 'bài hội thoại & truyện →' })
      ])
    ]),
    el('div', {
      className: 'pastel-feature-card sky eduvista-bento',
      onClick: () => switchNav('books')
    }, [
      el('div', { className: 'bento-icon-row' }, [
        el('span', { className: 'bento-soft-icon sky', text: '📖' }),
        (TeleCore.StudioMotion?.createScallopBadgeNode ? TeleCore.StudioMotion.createScallopBadgeNode(customShortcuts.wsBooks || 'Ctrl+O') : el('span', { className: 'bento-kbd-hint', text: customShortcuts.wsBooks || 'Ctrl+O' }))
      ]),
      el('div', { className: 'bento-card-copy' }, [
        el('strong', { className: 'pastel-card-title', text: 'Đọc Sách Song Ngữ' }),
        el('span', { className: 'bento-card-desc', text: TeleCore.Env?.isPhoneTouchDevice?.() ? `Đọc song ngữ ${langMeta.shortNameVi} – Việt & chạm tra nghĩa sâu` : `Đọc 2 cột ${langMeta.shortNameVi} – Việt & chạm tra nghĩa sâu` })
      ]),
      el('div', { className: 'pastel-card-bottom' }, [
        el('strong', { text: `${langMeta.shortNameVi} – Việt` }),
        el('span', { text: 'mở tủ sách ngay →' })
      ])
    ]),
    el('div', {
      className: 'pastel-feature-card sage eduvista-bento',
      onClick: () => { switchNav('dashboard'); setStageMode('review3d'); }
    }, [
      el('div', { className: 'bento-icon-row' }, [
        el('span', { className: 'bento-soft-icon sage', text: '🖼' }),
        (TeleCore.StudioMotion?.createScallopBadgeNode ? TeleCore.StudioMotion.createScallopBadgeNode(customShortcuts.wsFlashcards || 'Ctrl+I') : el('span', { className: 'bento-kbd-hint', text: customShortcuts.wsFlashcards || 'Ctrl+I' }))
      ]),
      el('div', { className: 'bento-card-copy' }, [
        el('strong', { className: 'pastel-card-title', text: `Kho Thẻ ${langMeta.nameVi}` }),
        el('span', { className: 'bento-card-desc', text: 'Liên tưởng hình ảnh thực tế & ôn SM-2' })
      ]),
      el('div', { className: 'pastel-card-bottom' }, [
        el('strong', { text: `${scopedVocab.length}` }),
        el('span', { text: `thẻ • ${dueCnt} cần ôn →` })
      ])
    ]),
    el('div', {
      className: 'pastel-feature-card peach eduvista-bento',
      onClick: () => switchNav('writing')
    }, [
      el('div', { className: 'bento-icon-row' }, [
        el('span', { className: 'bento-soft-icon peach', text: '✍' }),
        el('span', { className: 'bento-kbd-hint', text: customShortcuts.wsWriting || 'Ctrl+J' })
      ]),
      el('div', { className: 'bento-card-copy' }, [
        el('strong', { className: 'pastel-card-title', text: `Luyện Viết ${langMeta.pairLabelViToTarget || `Việt → ${langMeta.shortNameVi}`}` }),
        el('span', { className: 'bento-card-desc', text: 'Bảng gợi ý từ vựng, dòng kẻ & chấm 4 tiêu chí' })
      ]),
      el('div', { className: 'pastel-card-bottom' }, [
        el('strong', { text: String(writingTotal) }),
        el('span', { text: 'chủ đề thực chiến →' })
      ])
    ]),
    el('div', {
      className: 'pastel-feature-card lavender eduvista-bento',
      onClick: () => switchNav('courses')
    }, [
      el('div', { className: 'bento-icon-row' }, [
        el('span', { className: 'bento-soft-icon lavender', text: '🎓' }),
        el('span', { className: 'bento-kbd-hint', text: customShortcuts.wsCourses || 'Ctrl+L' })
      ]),
      el('div', { className: 'bento-card-copy' }, [
        el('strong', { className: 'pastel-card-title', text: `Khoá Học & Ngữ Pháp ${langMeta.shortNameVi}` }),
        el('span', { className: 'bento-card-desc', text: `Lộ trình ${langMeta.nameVi} từ Mất gốc → Nâng cao` })
      ]),
      el('div', { className: 'pastel-card-bottom' }, [
        el('strong', { text: `${completedCourseCnt + masteredGrammarCnt}` }),
        el('span', { text: 'mốc kiến thức đã vững →' })
      ])
    ])
  );
}

function renderBentoRightStats() {
  if (!bentoRightStatsMount) return;
  const summary = TeleCore.LearningTracks?.getActiveLearnerSummary
    ? TeleCore.LearningTracks.getActiveLearnerSummary(userProfile)
    : null;
  const activeLang = getActiveLang();
  const langMeta = getActiveLangMeta();
  const langName = summary?.lang?.nameVi || langMeta.nameVi;
  const levelBadge = summary?.level?.badge || 'A1–A2';
  const goalLabel = summary?.track?.shortLabel || 'Giao tiếp Phản xạ';
  const quote = TeleCore.DailyQuotes?.getQuoteForToday
    ? TeleCore.DailyQuotes.getQuoteForToday(activeLang, quoteShuffleOffset)
    : {
        text: 'Little by little, a little becomes a lot.',
        phonetic: '',
        vi: 'Từng chút một mỗi ngày, tích tiểu sẽ thành đại.',
        author: 'Châm ngôn học tập',
        keyTerm: 'little by little',
        keyMeaning: 'từng chút một'
      };
  const dailyQuoteCard = el('div', { className: 'tele-daily-quote-card' }, [
    el('div', { className: 'tele-dq-head' }, [
      el('span', { className: 'tele-dq-kicker', text: `✨ CÂU NÓI HAY MỖI NGÀY (${langName.toUpperCase()})` }),
      el('div', { style: 'display:flex;gap:5px;align-items:center;' }, [
        el('button', {
          type: 'button',
          className: 'tele-dq-mini-btn',
          title: 'Nghe phát âm câu nói này',
          text: '🔊',
          onClick: () => speakText(quote.text, 0.9, langMeta.ttsLang || activeLang)
        }),
        el('button', {
          type: 'button',
          className: 'tele-dq-mini-btn',
          title: 'Đổi ngẫu nhiên một câu nói truyền cảm hứng khác',
          text: '🎲 Đổi câu',
          onClick: () => {
            quoteShuffleOffset += 1;
            renderBentoRightStats();
          }
        })
      ])
    ]),
    el('blockquote', { className: 'tele-dq-target', text: `“${quote.text}”` }),
    quote.phonetic ? el('div', { className: 'tele-dq-phonetic', text: quote.phonetic }) : null,
    el('p', { className: 'tele-dq-vi', text: quote.vi }),
    el('div', { className: 'tele-dq-foot' }, [
      el('span', { className: 'tele-dq-author', text: `— ${quote.author}` }),
      quote.keyTerm
        ? el('button', {
            type: 'button',
            className: 'tele-dq-save-term',
            text: `+ Lưu «${quote.keyTerm}»`,
            onClick: async (ev) => {
              const exists = getScopedVocabList().some((v) => v.word.toLowerCase() === quote.keyTerm.toLowerCase());
              if (!exists) {
                vocabList.unshift({
                  id: `quote_${activeLang}_${Date.now()}`,
                  deckId: `daily_quotes_${activeLang}`,
                  deckName: `Câu nói hay (${langName})`,
                  lang: activeLang,
                  studyLanguage: activeLang,
                  word: quote.keyTerm,
                  translation: quote.keyMeaning || quote.vi,
                  allMeanings: quote.keyMeaning || quote.vi,
                  phonetic: '',
                  grammarTag: 'Biểu hiện',
                  cefrLevel: levelBadge,
                  context: quote.text,
                  sourceType: 'manual',
                  mastered: false,
                  reviewCount: 0,
                  interval: 0,
                  easeFactor: 2.5,
                  nextReviewAt: 0,
                  createdAt: new Date().toISOString()
                });
                vocabClearedIntentionally = false;
                await TeleCore.Storage.safeStorageSet({ vocabList, vocabClearedIntentionally: false });
                renderKpisAndCounts();
              }
              ev.currentTarget.textContent = '✓ Đã lưu';
            }
          })
        : null
    ])
  ]);
  const profileCard = el('div', {
    className: 'bento-stat-card compact-profile-card',
    onClick: openRoadmapModal
  }, [
    el('div', { className: 'bento-stat-meta' }, [
      el('span', { className: 'bento-stat-lbl', text: 'Không gian học độc lập · Bấm để tuỳ chỉnh' }),
      el('strong', { className: 'bento-stat-val', text: `${langName} (${levelBadge}) · ${goalLabel}` })
    ]),
    el('span', { className: 'bento-stat-pill', text: 'Đổi mục tiêu' })
  ]);
  bentoRightStatsMount.replaceChildren(dailyQuoteCard, profileCard);
}

const HERO_LANG_WALLPAPERS = {
  en: 'assets/wallpapers/alpine-hallstatt-glow.jpg',
  zh: 'assets/wallpapers/vn-halong-dawn.jpg',
  ko: 'assets/wallpapers/studio-indigo-aurora.jpg',
  de: 'assets/wallpapers/alpine-hallstatt-glow.jpg',
  ja: 'assets/wallpapers/kyoto-autumn-mist.jpg'
};

const HERO_BUILTIN_POOL = [
  { id: 'wp_hallstatt', label: 'Hallstatt Bình Minh (Áo)', src: 'assets/wallpapers/alpine-hallstatt-glow.jpg' },
  { id: 'wp_vn_islands', label: 'Hoàng Sa – Trường Sa · Việt Nam', src: 'assets/wallpapers/vn-archipelago-sunrise.jpg' },
  { id: 'wp_halong', label: 'Vịnh Hạ Long Sương Sớm', src: 'assets/wallpapers/vn-halong-dawn.jpg' },
  { id: 'wp_kyoto', label: 'Mùa Thu Cổ Kính Kyoto', src: 'assets/wallpapers/kyoto-autumn-mist.jpg' },
  { id: 'wp_rainy', label: 'Góc Học Mưa Ấm Sanctuary', src: 'assets/wallpapers/cozy-rainy-sanctuary.jpg' },
  { id: 'wp_aurora', label: 'Cực Quang Đêm Indigo', src: 'assets/wallpapers/studio-indigo-aurora.jpg' },
  { id: 'wp_prism', label: 'Lăng Kính Sáng Daylight', src: 'assets/wallpapers/studio-daylight-prism.png' },
  { id: 'wp_silk', label: 'Lụa Xanh Studio Mesh', src: 'assets/wallpapers/studio-silk-indigo-mesh.png' }
];

async function resolveHeroIdbUrl(idbId) {
  if (!idbId) return '';
  if (heroIdbObjectUrlCache.has(idbId)) return heroIdbObjectUrlCache.get(idbId);
  if (TeleCore.MediaVault?.getHeroWallpaperObjectUrl) {
    const u = await TeleCore.MediaVault.getHeroWallpaperObjectUrl(idbId);
    if (u) {
      heroIdbObjectUrlCache.set(idbId, u);
      return u;
    }
  }
  return '';
}

async function buildFullHeroPool() {
  const pool = [...HERO_BUILTIN_POOL];
  const customIds = Array.isArray(heroBannerPrefs?.customIdbIds) ? heroBannerPrefs.customIdbIds : [];
  for (let i = 0; i < customIds.length; i++) {
    const cid = customIds[i];
    const objUrl = await resolveHeroIdbUrl(cid);
    if (objUrl) {
      pool.push({ id: cid, label: `Ảnh cá nhân HD #${i + 1}`, src: objUrl, isIdb: true });
    }
  }
  if (heroBannerPrefs?.customUrl) {
    pool.push({ id: 'custom_https', label: 'Ảnh URL tùy chọn', src: heroBannerPrefs.customUrl });
  }
  return pool;
}

async function resolveActiveHeroWallpaperSrc(activeLang) {
  const prefs = heroBannerPrefs || {};
  const pool = await buildFullHeroPool();
  if (prefs.mode === 'manual') {
    if (prefs.activeWallpaperId) {
      const hit = pool.find((p) => p.id === prefs.activeWallpaperId);
      if (hit) return hit.src;
    }
    if (prefs.customUrl) return prefs.customUrl;
  }
  if (prefs.mode === 'time_of_day') {
    const hr = new Date().getHours();
    if (hr >= 5 && hr < 12) return 'assets/wallpapers/vn-halong-dawn.jpg';
    if (hr >= 12 && hr < 18) return 'assets/wallpapers/vn-archipelago-sunrise.jpg';
    return 'assets/wallpapers/cozy-rainy-sanctuary.jpg';
  }
  if (prefs.mode === 'periodic') {
    if (prefs.periodicInterval === 'daily') {
      const daySeed = Math.floor(Date.now() / 86400000);
      return pool[daySeed % pool.length]?.src || HERO_BUILTIN_POOL[0].src;
    }
    const idx = Math.abs(Number(prefs.rotationCursor) || 0) % Math.max(1, pool.length);
    return pool[idx]?.src || HERO_BUILTIN_POOL[0].src;
  }
  // Default 'by_lang': matches active language space
  const summary = TeleCore.LearningTracks?.getActiveLearnerSummary?.(userProfile);
  return HERO_LANG_WALLPAPERS[activeLang] || summary?.lang?.heroPhoto || HERO_BUILTIN_POOL[0].src;
}

function syncHeroPeriodicTimer() {
  if (heroPeriodicTimerId) {
    clearInterval(heroPeriodicTimerId);
    heroPeriodicTimerId = null;
  }
  if (heroBannerPrefs?.mode === 'periodic') {
    const ms = heroBannerPrefs.periodicInterval === '30s'
      ? 30000
      : heroBannerPrefs.periodicInterval === '5m'
        ? 300000
        : 0;
    if (ms > 0) {
      heroPeriodicTimerId = setInterval(async () => {
        if (document.hidden) return;
        const pool = await buildFullHeroPool();
        heroBannerPrefs.rotationCursor = ((Number(heroBannerPrefs.rotationCursor) || 0) + 1) % Math.max(1, pool.length);
        await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
        renderWorldHeroBanner();
      }, ms);
    }
  }
}

async function stepHeroWallpaper(delta = 1) {
  const pool = await buildFullHeroPool();
  if (!pool.length) return;
  let curIdx = pool.findIndex((x) => x.id === heroBannerPrefs.activeWallpaperId || x.src === lastHeroResolvedSrc);
  if (curIdx < 0) curIdx = Number(heroBannerPrefs.rotationCursor) || 0;
  const nextIdx = (curIdx + delta + pool.length) % pool.length;
  const picked = pool[nextIdx];
  heroBannerPrefs = {
    ...heroBannerPrefs,
    mode: 'manual',
    activeWallpaperId: picked.id,
    rotationCursor: nextIdx,
    lastRotatedAt: Date.now()
  };
  syncHeroPeriodicTimer();
  await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
  renderWorldHeroBanner();
}

async function cycleHeroAutoMode() {
  const order = ['by_lang', 'time_of_day', 'periodic'];
  const idx = order.indexOf(heroBannerPrefs.mode);
  const nextMode = order[(idx + 1) % order.length];
  heroBannerPrefs = {
    ...heroBannerPrefs,
    mode: nextMode,
    periodicInterval: heroBannerPrefs.periodicInterval || '30s'
  };
  syncHeroPeriodicTimer();
  await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
  renderWorldHeroBanner();
}

function openHeroWallpaperStudioModal() {
  if (!actionModal || !modalBody) return;
  modalCardBox?.classList.add('modal-wide');
  modalTitle.textContent = '🖼️ Đổi Ảnh Bìa Hero Banner & Kho Ảnh 2K/4K Cá Nhân (IndexedDB)';

  const renderModalContent = async () => {
    const pool = await buildFullHeroPool();
    const modeItems = [
      ['by_lang', '🌐 Tự đổi theo Ngôn ngữ đang học'],
      ['time_of_day', '🌅 Tự đổi theo Buổi (Sáng / Chiều / Tối)'],
      ['periodic', '⏱️ Tự đổi Định kỳ (Slideshow)'],
      ['manual', '📌 Ghim cố định 1 ảnh bìa']
    ];
    const modeRow = el('div', { style: 'display:flex;gap:7px;flex-wrap:wrap;' },
      modeItems.map(([mKey, mLbl]) =>
        el('button', {
          type: 'button',
          className: `tele-filter-pill ${heroBannerPrefs.mode === mKey ? 'active' : ''}`,
          text: mLbl,
          onClick: async () => {
            heroBannerPrefs.mode = mKey;
            syncHeroPeriodicTimer();
            await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
            renderWorldHeroBanner();
            renderModalContent();
          }
        })
      )
    );

    const intervalRow = heroBannerPrefs.mode === 'periodic'
      ? el('div', { style: 'display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin-top:6px;' }, [
          el('span', { style: 'font-size:12px;font-weight:700;color:var(--muted);', text: 'Chu kỳ đổi ảnh:' }),
          ...[
            ['30s', '30 giây'],
            ['5m', '5 phút'],
            ['each_open', 'Mỗi lần mở'],
            ['daily', 'Mỗi ngày']
          ].map(([iKey, iLbl]) =>
            el('button', {
              type: 'button',
              className: `tele-filter-pill ${heroBannerPrefs.periodicInterval === iKey ? 'active' : ''}`,
              text: iLbl,
              onClick: async () => {
                heroBannerPrefs.periodicInterval = iKey;
                syncHeroPeriodicTimer();
                await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
                renderModalContent();
              }
            })
          )
        ])
      : null;

    const multiFileInp = el('input', { type: 'file', accept: 'image/*', multiple: true, className: 'hidden' });
    const uploadStatus = el('div', { className: 'feedback-line' });
    multiFileInp.addEventListener('change', async () => {
      const files = Array.from(multiFileInp.files || []);
      if (!files.length || !TeleCore.MediaVault?.saveHeroWallpaperBlob) return;
      uploadStatus.style.color = 'var(--teal)';
      uploadStatus.textContent = `⏳ Đang lưu ${files.length} ảnh độ phân giải gốc vào IndexedDB...`;
      const addedIds = [];
      for (const f of files) {
        const saved = await TeleCore.MediaVault.saveHeroWallpaperBlob(f, { title: f.name });
        if (saved?.id) addedIds.push(saved.id);
      }
      heroBannerPrefs.customIdbIds = [...(heroBannerPrefs.customIdbIds || []), ...addedIds];
      if (addedIds[0]) {
        heroBannerPrefs.mode = 'manual';
        heroBannerPrefs.activeWallpaperId = addedIds[addedIds.length - 1];
      }
      await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
      renderWorldHeroBanner();
      renderModalContent();
    });

    const galleryGrid = el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;max-height:270px;overflow-y:auto;padding:4px 2px;' },
      pool.map((item) => {
        const isSel = heroBannerPrefs.mode === 'manual' && heroBannerPrefs.activeWallpaperId === item.id;
        return el('div', {
          style: `position:relative;border-radius:11px;overflow:hidden;border:2px solid ${isSel ? 'var(--emerald)' : 'var(--border)'};cursor:pointer;background:var(--bg-elevated);`,
          onClick: async () => {
            heroBannerPrefs.mode = 'manual';
            heroBannerPrefs.activeWallpaperId = item.id;
            syncHeroPeriodicTimer();
            await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
            renderWorldHeroBanner();
            renderModalContent();
          }
        }, [
          el('img', { src: item.src, alt: item.label, style: 'width:100%;height:92px;object-fit:cover;display:block;' }),
          el('div', { style: 'padding:5px 8px;font-size:11.5px;font-weight:750;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;', text: `${isSel ? '✓ ' : ''}${item.label}` }),
          item.isIdb
            ? el('button', {
                type: 'button',
                text: '✕',
                title: 'Xóa ảnh cá nhân này khỏi IndexedDB',
                style: 'position:absolute;top:5px;right:5px;width:22px;height:22px;border-radius:50%;border:none;background:rgba(15,23,42,0.75);color:#fff;font-size:11px;cursor:pointer;',
                onClick: async (ev) => {
                  ev.stopPropagation();
                  await TeleCore.MediaVault?.deleteHeroWallpaper?.(item.id);
                  heroIdbObjectUrlCache.delete(item.id);
                  heroBannerPrefs.customIdbIds = (heroBannerPrefs.customIdbIds || []).filter((x) => x !== item.id);
                  if (heroBannerPrefs.activeWallpaperId === item.id) heroBannerPrefs.activeWallpaperId = 'wp_hallstatt';
                  await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
                  renderWorldHeroBanner();
                  renderModalContent();
                }
              })
            : null
        ]);
      })
    );

    const dimLbl = el('strong', { text: `${heroBannerPrefs.dimOpacity ?? 38}%` });
    const dimRange = el('input', {
      type: 'range', min: '10', max: '78', value: String(heroBannerPrefs.dimOpacity ?? 38), className: 'emerald-range',
      onInput: async () => {
        heroBannerPrefs.dimOpacity = Number(dimRange.value);
        dimLbl.textContent = `${heroBannerPrefs.dimOpacity}%`;
        await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
        renderWorldHeroBanner();
      }
    });

    const focalLbl = el('strong', { text: `${heroBannerPrefs.focalY ?? 45}%` });
    const focalRange = el('input', {
      type: 'range', min: '0', max: '100', value: String(heroBannerPrefs.focalY ?? 45), className: 'emerald-range',
      onInput: async () => {
        heroBannerPrefs.focalY = Number(focalRange.value);
        focalLbl.textContent = `${heroBannerPrefs.focalY}%`;
        await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
        renderWorldHeroBanner();
      }
    });

    const urlInp = el('input', {
      type: 'url', className: 'form-control',
      placeholder: 'Hoặc dán liên kết ảnh HTTPS chất lượng cao (https://...)...',
      value: heroBannerPrefs.customUrl || ''
    });
    const applyUrlBtn = el('button', {
      type: 'button', className: 'outline-action-btn', text: 'Áp dụng URL',
      onClick: async () => {
        const clean = TeleCore.Schema?.sanitizeHttpsUrl?.(urlInp.value.trim()) || '';
        if (!clean) {
          uploadStatus.style.color = '#EF4444';
          uploadStatus.textContent = '⚠️ Vui lòng nhập URL ảnh bắt đầu bằng https://';
          return;
        }
        heroBannerPrefs.customUrl = clean;
        heroBannerPrefs.mode = 'manual';
        heroBannerPrefs.activeWallpaperId = 'custom_https';
        await TeleCore.Storage.safeStorageSet({ heroBannerPrefs });
        renderWorldHeroBanner();
        renderModalContent();
      }
    });

    modalBody.replaceChildren(
      el('div', { className: 'form-label', style: 'margin-top:0;', text: '1. Chế độ tự động chuyển cảnh Hero Banner:' }),
      modeRow,
      intervalRow,
      el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px;' }, [
        el('span', { className: 'form-label', style: 'margin:0;', text: '2. Kho ảnh danh thắng HD & Ảnh cá nhân 2K/4K (IndexedDB không giới hạn):' }),
        el('button', { type: 'button', className: 'emerald-action-btn', style: 'height:32px;font-size:12px;', text: '📂 Tải nhiều ảnh 2K/4K từ máy tính', onClick: () => multiFileInp.click() }),
        multiFileInp
      ]),
      galleryGrid,
      el('div', { style: 'display:flex;gap:8px;' }, [urlInp, applyUrlBtn]),
      el('div', { className: 'settings-two-col', style: 'margin-top:6px;' }, [
        el('div', {}, [
          el('div', { style: 'display:flex;justify-content:space-between;font-size:12px;' }, [el('span', { text: 'Độ tối lớp phủ nổi bật chữ (Overlay Dimming)' }), dimLbl]),
          dimRange
        ]),
        el('div', {}, [
          el('div', { style: 'display:flex;justify-content:space-between;font-size:12px;' }, [el('span', { text: 'Trọng tâm khung hình dọc (Focal Point Y)' }), focalLbl]),
          focalRange
        ])
      ]),
      uploadStatus
    );
  };

  renderModalContent();
  if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(actionModal); else actionModal.classList.remove('hidden');
}

function renderWorldHeroBanner() {
  if (!worldHeroBannerMount) return;
  const activeLang = getActiveLang();
  const langMeta = getActiveLangMeta();
  const summary = TeleCore.LearningTracks?.getActiveLearnerSummary
    ? TeleCore.LearningTracks.getActiveLearnerSummary(userProfile)
    : null;

  const hr = new Date().getHours();
  const greetPrefix = hr < 12 ? 'Chào buổi sáng' : hr < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  const nick = TeleCore.Schema?.resolveLearnerDisplayName
    ? TeleCore.Schema.resolveLearnerDisplayName({ profile: userProfile, desk: deskConfig, auth: cachedCloudAuthStatus })
    : (userProfile?.displayName || cachedCloudAuthStatus?.displayUsername || 'Bạn học');

  const goalMins = Math.max(1, Number(smartTimer?.studyMinutes || deskConfig.sessionGoalMins) || 15);
  const elapsedSec = Number(dailySession?.elapsedSeconds) || 0;
  const elapsedMin = Math.floor(elapsedSec / 60);
  const doneSteps = Object.values(dailySession?.steps || {}).filter((s) => s?.done).length;
  const progressPct = Math.min(100, Math.max(Math.round((doneSteps / 6) * 100), Math.round((elapsedSec / (goalMins * 60)) * 100)));

  const svgNS = 'http://www.w3.org/2000/svg';
  const ringSvg = document.createElementNS(svgNS, 'svg');
  ringSvg.setAttribute('width', '58');
  ringSvg.setAttribute('height', '58');
  ringSvg.setAttribute('viewBox', '0 0 58 58');
  const r = 23;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - progressPct / 100);
  const bgC = document.createElementNS(svgNS, 'circle');
  bgC.setAttribute('cx', '29'); bgC.setAttribute('cy', '29'); bgC.setAttribute('r', String(r));
  bgC.setAttribute('fill', 'none'); bgC.setAttribute('stroke', 'rgba(255,255,255,0.22)'); bgC.setAttribute('stroke-width', '5.5');
  const fgC = document.createElementNS(svgNS, 'circle');
  fgC.setAttribute('cx', '29'); fgC.setAttribute('cy', '29'); fgC.setAttribute('r', String(r));
  fgC.setAttribute('fill', 'none'); fgC.setAttribute('stroke', '#FACC15'); fgC.setAttribute('stroke-width', '5.5');
  fgC.setAttribute('stroke-linecap', 'round');
  fgC.setAttribute('stroke-dasharray', circ.toFixed(1));
  fgC.setAttribute('stroke-dashoffset', offset.toFixed(1));
  fgC.setAttribute('transform', 'rotate(-90 29 29)');
  fgC.style.transition = 'stroke-dashoffset 700ms cubic-bezier(0.16, 1, 0.3, 1)';
  ringSvg.append(bgC, fgC);

  const dimPct = Math.max(10, Math.min(80, Number(heroBannerPrefs?.dimOpacity ?? 38))) / 100;
  const focalY = Math.max(0, Math.min(100, Number(heroBannerPrefs?.focalY ?? 45)));
  const initialSrc = lastHeroResolvedSrc || HERO_LANG_WALLPAPERS[activeLang] || 'assets/wallpapers/alpine-hallstatt-glow.jpg';

  const bgImg = el('img', {
    className: 'world-hero-bg-photo',
    src: initialSrc,
    alt: langMeta.nameVi,
    style: `object-position: center ${focalY}%;`
  });
  bgImg.addEventListener('error', () => {
    if (!bgImg.src.includes('alpine-hallstatt-glow.jpg')) {
      bgImg.src = 'assets/wallpapers/alpine-hallstatt-glow.jpg';
    }
  });

  resolveActiveHeroWallpaperSrc(activeLang).then((resolvedSrc) => {
    if (!resolvedSrc) return;
    if (resolvedSrc !== lastHeroResolvedSrc) {
      bgImg.style.opacity = '0.28';
      lastHeroResolvedSrc = resolvedSrc;
      bgImg.src = resolvedSrc;
      requestAnimationFrame(() => { bgImg.style.opacity = '1'; });
    } else if (bgImg.getAttribute('src') !== resolvedSrc) {
      bgImg.src = resolvedSrc;
    }
  });

  const autoBadgeMap = {
    by_lang: '🔄 Auto: Ngôn ngữ',
    time_of_day: '🔄 Auto: Sáng/Tối',
    periodic: '🔄 Auto: Định kỳ',
    manual: '📌 Ảnh ghim'
  };

  const hoverControls = el('div', { className: 'world-hero-hover-toolbar' }, [
    el('button', { type: 'button', className: 'hero-wp-ctrl-btn', title: 'Ảnh bìa trước', text: '◀', onClick: () => stepHeroWallpaper(-1) }),
    el('button', { type: 'button', className: 'hero-wp-ctrl-btn', title: 'Ảnh bìa tiếp theo', text: '▶', onClick: () => stepHeroWallpaper(1) }),
    el('button', {
      type: 'button',
      className: 'hero-wp-ctrl-btn',
      title: 'Chuyển chế độ tự động đổi ảnh bìa',
      text: autoBadgeMap[heroBannerPrefs?.mode || 'by_lang'] || '🔄 Auto',
      onClick: cycleHeroAutoMode
    }),
    el('button', {
      type: 'button',
      className: 'hero-wp-ctrl-btn',
      title: 'Mở kho ảnh bìa HD & tải ảnh 2K/4K cá nhân lên IndexedDB',
      text: '🖼️ Đổi ảnh bìa',
      onClick: openHeroWallpaperStudioModal
    })
  ]);

  const flagNode = TeleCore.LearningTracks?.createFlagSvgElement?.(activeLang, { width: 20, height: 14, className: 'tele-svg-flag' });
  const packsChipLbl = activeLang === 'en' ? '📚 Bộ Từ 600 / 3000' : `📚 Bộ Từ ${langMeta.nameVi}`;

  const banner = el('div', { className: 'world-hero-banner real-photo-hero eduvista-hero' }, [
    bgImg,
    el('div', {
      className: 'world-hero-scrim',
      style: `background: linear-gradient(105deg, rgba(10, 16, 34, ${(dimPct + 0.24).toFixed(2)}) 0%, rgba(15, 23, 42, ${dimPct.toFixed(2)}) 58%, rgba(15, 23, 42, ${(dimPct * 0.65).toFixed(2)}) 100%);`
    }),
    hoverControls,
    el('div', { className: 'world-banner-copy' }, [
      el('div', { className: 'world-hero-lang-pills' }, [
        el('span', {
          className: 'hero-lang-quick-chip active',
          style: 'display:inline-flex;align-items:center;gap:7px;'
        }, [
          flagNode,
          el('span', { text: `${langMeta.nameVi} · Cấp độ ${summary?.level?.badge || 'A1–A2'}` })
        ])
      ]),
      (() => {
        const h2Node = el('h2', { className: 'world-banner-title', text: `${greetPrefix}, ${nick}!` });
        TeleCore.StudioMotion?.applyKineticHeadline?.(h2Node, { highlightLastWords: 2 });
        return h2Node;
      })(),
      el('p', { className: 'world-banner-motto', text: summary?.customGoal || userProfile?.customGoalNote || `${langMeta.nameVi} (${summary?.level?.badge || 'Sơ cấp'}) — Không gian học cô lập tiến độ 100%.` }),
      el('div', { className: 'world-banner-pills' }, [
        el('button', { type: 'button', className: 'world-banner-pill gold-cta', text: packsChipLbl, onClick: () => switchNav('packs') }),
        el('button', { type: 'button', className: 'world-banner-pill', text: `Khoá học ${langMeta.nameVi}`, onClick: () => switchNav('courses') }),
        el('button', { type: 'button', className: 'world-banner-pill', text: `Ngữ pháp ${langMeta.shortNameVi}`, onClick: () => switchNav('grammar') }),
        el('button', { type: 'button', className: 'world-banner-pill', text: `Luyện viết ${langMeta.pairLabelViToTarget}`, onClick: () => switchNav('writing') })
      ])
    ]),
    el('div', { className: 'world-hero-glass-card' }, [
      el('div', { className: 'hero-ring-wrap' }, [
        ringSvg,
        el('span', { className: 'hero-ring-pct', text: `${progressPct}%` })
      ]),
      el('div', { className: 'glass-metric-col' }, [
        el('span', { text: 'Tiến độ mục tiêu hôm nay' }),
        el('strong', { text: `${langMeta.nameVi} · ${elapsedMin}/${goalMins} phút (${doneSteps}/6 bước)` })
      ])
    ])
  ]);
  const heroWave = TeleCore.StudioMotion?.createHeroBezierWaveSvg?.() || null;
  worldHeroBannerMount.replaceChildren(...[banner, heroWave].filter(Boolean));
  renderBentoRightStats();
}

async function renderDeskWidgetsBar() {
if (!deskWidgetsStripMount) return;
const isHome =currentNav ==='session';
if (!isHome || !TeleCore.DeskCustomizer?.renderDeskWidgetsStrip) {
deskWidgetsStripMount.classList.add('hidden');
return;
}
await TeleCore.DeskCustomizer.renderDeskWidgetsStrip(
deskWidgetsStripMount,
deskConfig,
async (nextDesk) => {
deskConfig =TeleCore.Schema.ensureValidDesk(nextDesk);
await TeleCore.Storage.safeStorageSet({deskCustomization:deskConfig });
},
() => switchNav('myspace')
);
}
function updateSidebarActivePill() {return;}
window.addEventListener('resize',updateSidebarActivePill,{passive:true });
async function logDailyStudyActivity() {
if (TeleCore.StreakEngine?.recordRealStudyActivity) {
  const res = await TeleCore.StreakEngine.recordRealStudyActivity('studio_activity');
  if (res?.daysMap) studyActivityDays = res.daysMap;
  if (res?.firstOfDay) {
    justLitStreakDateKey = res.todayKey || getIsoDateStr();
    TeleCore.Mascot?.playStudyCompleteChime?.();
  }
} else {
  const key = getIsoDateStr();
  studyActivityDays[key] = (Number(studyActivityDays[key]) || 0) + 1;
  await TeleCore.Storage.safeStorageSet({ studyActivityDays });
}
renderStreakAndXp();
syncMascotsAndPlaque();
}
const sessionTimerPillEl =document.getElementById('sessionTimerPill');
const smartStudyTimerPanel =document.getElementById('smartStudyTimerPanel');
const timerMascotSlot =document.getElementById('timerMascotSlot');
const smartTimerPhaseBadge =document.getElementById('smartTimerPhaseBadge');
const smartTimerCyclesBadge =document.getElementById('smartTimerCyclesBadge');
const smartTimerBigDigits =document.getElementById('smartTimerBigDigits');
const smartTimerSubHint =document.getElementById('smartTimerSubHint');
const smartStudyMinsInput =document.getElementById('smartStudyMinsInput');
const smartRestMinsInput =document.getElementById('smartRestMinsInput');
const smartStudyPresetRow =document.getElementById('smartStudyPresetRow');
const smartRestPresetRow =document.getElementById('smartRestPresetRow');
const smartTimerPlayPauseBtn =document.getElementById('smartTimerPlayPauseBtn');
const smartTimerSwitchPhaseBtn =document.getElementById('smartTimerSwitchPhaseBtn');
const smartTimerResetBtn =document.getElementById('smartTimerResetBtn');
const smartTimerMuteBtn =document.getElementById('smartTimerMuteBtn');
const smartTimerTestSoundBtn =document.getElementById('smartTimerTestSoundBtn');
const smartTimerTransitionToast =document.getElementById('smartTimerTransitionToast');
let lastTimerMascotSig ='';

function getLiveSmartTimerSeconds() {
  if (!smartTimer) return 900;
  if (smartTimer.running && Number(smartTimer.endTimeMs) > 0) {
    return Math.max(0,Math.ceil((Number(smartTimer.endTimeMs) - Date.now()) / 1000));
  }
  const fallback =(smartTimer.phase ==='rest' ? (smartTimer.restMinutes || 5) :(smartTimer.studyMinutes || 15)) * 60;
  return Math.max(0,Math.round(Number(smartTimer.remainingSeconds) || fallback));
}

function formatClockMMSS(sec) {
  const s =Math.max(0,Math.floor(Number(sec) || 0));
  return `${String(Math.floor(s / 60)).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`;
}

function renderSmartTimerPanelUI() {
  const remSec =getLiveSmartTimerSeconds();
  const clockStr =formatClockMMSS(remSec);
  const isRest =smartTimer?.phase ==='rest';
  const studyMins =Number(smartTimer?.studyMinutes) || Number(deskConfig.sessionGoalMins) || 15;
  const restMins =Number(smartTimer?.restMinutes) || 5;
  timerRunning =Boolean(smartTimer?.running);

  if (sessionTimerText) {
    sessionTimerText.textContent =`${isRest ? '🌙' :'📚'} ${clockStr}`;
  }
  if (sessionTimerPillEl) {
    sessionTimerPillEl.classList.toggle('is-rest',isRest);
  }
  if (toggleTimerRunBtn) {
    toggleTimerRunBtn.textContent =timerRunning
      ? '⏸ Tạm dừng đồng hồ'
      :(isRest ? `▶ Đếm giờ nghỉ ${restMins} phút` :`▶ Bắt đầu học ${studyMins} phút`);
  }
  if (smartStudyTimerPanel) {
    smartStudyTimerPanel.classList.toggle('rest-phase',isRest);
  }
  if (smartTimerBigDigits) {
    smartTimerBigDigits.textContent =clockStr;
  }
  if (smartTimerPhaseBadge) {
    smartTimerPhaseBadge.textContent =isRest ? `🌙 Giờ nghỉ giải lao (${restMins}p)` :`📚 Phiên học tập trung (${studyMins}p)`;
    smartTimerPhaseBadge.className =isRest ? 'pill-badge amber' :'pill-badge emerald';
  }
  if (smartTimerCyclesBadge) {
    smartTimerCyclesBadge.textContent =`${Number(smartTimer?.completedCycles) || 0} chu kỳ hoàn tất`;
  }
  if (smartTimerSubHint) {
    smartTimerSubHint.textContent =isRest
      ? `Đang nghỉ mắt ${restMins} phút — Hết giờ nghỉ sẽ tự vang giai điệu tươi vui mời bạn vào học lại!`
      :`Học tập trung ${studyMins} phút — Hết giờ sẽ báo chuông êm dịu & tự chuyển sang ${restMins} phút nghỉ ngơi.`;
  }
  if (smartStudyMinsInput && document.activeElement !==smartStudyMinsInput) {
    smartStudyMinsInput.value =String(studyMins);
  }
  if (smartRestMinsInput && document.activeElement !==smartRestMinsInput) {
    smartRestMinsInput.value =String(restMins);
  }
  smartStudyPresetRow?.querySelectorAll('[data-study-mins]').forEach((b) => {
    b.classList.toggle('active',Number(b.dataset.studyMins) ===studyMins);
  });
  smartRestPresetRow?.querySelectorAll('[data-rest-mins]').forEach((b) => {
    b.classList.toggle('active',Number(b.dataset.restMins) ===restMins);
  });
  if (smartTimerPlayPauseBtn) {
    smartTimerPlayPauseBtn.textContent =timerRunning
      ? '⏸ Tạm dừng đồng hồ'
      :(isRest ? `▶ Bắt đầu Nghỉ (${restMins}p)` :`▶ Bắt đầu Học (${studyMins}p)`);
  }
  if (smartTimerSwitchPhaseBtn) {
    smartTimerSwitchPhaseBtn.textContent =isRest ? '⇄ Sang Phiên Học' :'⇄ Sang Giờ Nghỉ';
  }
  if (smartTimerMuteBtn) {
    smartTimerMuteBtn.textContent =smartTimer?.muted ? '🔇 Đã tắt chuông' :'🔔 Chuông: Bật';
  }

  if (timerMascotSlot && TeleCore.Mascot) {
    const variant =resolveActiveMascotVariant();
    const expr =transientMascotExpression
      ? transientMascotExpression
      :(isRest ? 'sleeping' :(timerRunning ? 'thinking' :'idle'));
    const outfit =deskConfig.mascotOutfit || 'none';
    const sig =`${variant}|${expr}|${outfit}`;
    if (lastTimerMascotSig !==sig) {
      lastTimerMascotSig =sig;
      TeleCore.Mascot.mountMascot(timerMascotSlot,{
        variant,
        expression:expr,
        outfit: (smartTimer?.running && !isRest && (!outfit || outfit === 'none')) ? 'glasses' : outfit,
        size:64,
        eyeFollow:expr !=='sleeping',
        bounceOnClick:true,
        soundOnClick:true
      });
    }
    TeleCore.Mascot.Companion?.notifyLearningEvent?.('pomodoro_phase', {
      phase: isRest ? 'rest' : 'study',
      running: Boolean(timerRunning),
      justSwitched: false
    });
  }
}

function renderTimerBadge() {
  renderSmartTimerPanelUI();
}

function syncLocalSmartTimerTicker() {
  clearInterval(timerInterval);
  timerInterval =null;
  if (smartTimer?.running) {
    timerInterval =setInterval(async () => {
      renderSmartTimerPanelUI();
      if (smartTimer.phase ==='study') {
        dailySession.elapsedSeconds =(Number(dailySession.elapsedSeconds) || 0) + 1;
        dailySession.status ='in_progress';
        if (dailySession.elapsedSeconds % 15 ===0) {
          await TeleCore.Storage.safeStorageSet({dailyStudySession:dailySession });
        }
      }
    },1000);
  }
}

async function sendSmartTimerCommand(payload) {
  const res =await TeleCore.Storage.safeSendMessage({type:'TIMER_CONTROL',...payload });
  if (res?.ok && res.timer) {
    smartTimer =res.timer;
    syncLocalSmartTimerTicker();
    renderSmartTimerPanelUI();
    syncMascotsAndPlaque();
  }
  return res;
}

async function toggleSessionTimer(forceStart =false) {
  if (forceStart && smartTimer?.running) return;
  if (smartTimer?.running && !forceStart) {
    await sendSmartTimerCommand({action:'pause' });
  } else {
    const sMins =Math.max(1,Math.min(180,Math.round(Number(smartStudyMinsInput?.value || smartTimer?.studyMinutes || 15))));
    const rMins =Math.max(1,Math.min(60,Math.round(Number(smartRestMinsInput?.value || smartTimer?.restMinutes || 5))));
    await sendSmartTimerCommand({action:'configure',studyMinutes:sMins,restMinutes:rMins });
    await sendSmartTimerCommand({action:'start' });
  }
}

function showSmartTimerTransitionBanner(evt) {
  if (!smartTimerTransitionToast || !evt) return;
  clearTimeout(phaseBannerHideTimer);
  const mascotBox =el('div',{style:'width:62px;height:62px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:var(--bg-elevated);border-radius:16px;border:1px solid var(--border);' });
  if (TeleCore.Mascot) {
    TeleCore.Mascot.mountMascot(mascotBox,{
      variant:resolveActiveMascotVariant(),
      expression:evt.mascotExpression || (evt.toPhase ==='rest' ? 'sleeping' :'wave'),
      outfit:deskConfig.mascotOutfit || 'none',
      size:54,
      eyeFollow:evt.toPhase !=='rest'
    });
  }
  const isNowRest =evt.toPhase ==='rest';
  TeleCore.Mascot?.Companion?.notifyLearningEvent?.('pomodoro_phase', {
    phase: isNowRest ? 'rest' : 'study',
    running: true,
    justSwitched: true
  });
  smartTimerTransitionToast.style.borderColor =isNowRest ? '#10B981' :'#F59E0B';
  smartTimerTransitionToast.replaceChildren(
    mascotBox,
    el('div',{style:'flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;' },[
      el('div',{style:'display:flex;align-items:flex-start;justify-content:space-between;gap:8px;' },[
        el('strong',{style:'font-size:14px;color:var(--text);line-height:1.35;',text:evt.title || 'Chuyển pha Đồng hồ Học tập' }),
        el('button',{
          type:'button',
          className:'icon-square-btn',
          style:'width:26px;height:26px;font-size:12px;',
          text:'✕',
          onClick:() => smartTimerTransitionToast.classList.add('hidden')
        })
      ]),
      el('p',{style:'font-size:12.4px;color:var(--muted);margin:0;line-height:1.45;',text:evt.message || '' }),
      el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;' },[
        isNowRest
          ? el('button',{
              type:'button',
              className:'outline-action-btn',
              style:'height:30px;padding:0 12px;font-size:12px;',
              text:`⚡ Học tiếp hiệp mới (${evt.studyMinutes || 15}p)`,
              onClick:async () => {
                smartTimerTransitionToast.classList.add('hidden');
                await sendSmartTimerCommand({action:'start',phase:'study' });
              }
            })
          : el('button',{
              type:'button',
              className:'emerald-action-btn',
              style:'height:32px;padding:0 14px;font-size:12.2px;',
              text:`🚀 Bắt đầu hiệp học ${evt.studyMinutes || 15} phút ngay!`,
              onClick:async () => {
                smartTimerTransitionToast.classList.add('hidden');
                await sendSmartTimerCommand({action:'start',phase:'study' });
              }
            })
      ])
    ])
  );
  smartTimerTransitionToast.classList.remove('hidden');
  phaseBannerHideTimer =setTimeout(() => {
    smartTimerTransitionToast.classList.add('hidden');
  },14000);
}

sessionTimerPillEl?.addEventListener('click',() => {
  if (currentNav !=='session') switchNav('session');
  setTimeout(() => {
    smartStudyTimerPanel?.scrollIntoView({behavior:'smooth',block:'center' });
  },60);
});
smartTimerPlayPauseBtn?.addEventListener('click',() => toggleSessionTimer(false));
smartTimerSwitchPhaseBtn?.addEventListener('click',() => sendSmartTimerCommand({action:'switch_phase' }));
smartTimerResetBtn?.addEventListener('click',() => sendSmartTimerCommand({action:'reset',phase:smartTimer?.phase || 'study' }));
smartTimerMuteBtn?.addEventListener('click',() => sendSmartTimerCommand({action:'configure',muted:!smartTimer?.muted }));
smartTimerTestSoundBtn?.addEventListener('click',() => {
  if (smartTimer?.phase ==='rest') {
    TeleCore.Mascot?.playRestCompleteChime?.();
  } else {
    TeleCore.Mascot?.playStudyCompleteChime?.();
  }
  triggerMascotReaction('wave',2600);
});
smartStudyPresetRow?.querySelectorAll('[data-study-mins]').forEach((btn) => {
  btn.addEventListener('click',async () => {
    const mins =Number(btn.dataset.studyMins) || 15;
    if (smartStudyMinsInput) smartStudyMinsInput.value =String(mins);
    deskConfig.sessionGoalMins =mins;
    await sendSmartTimerCommand({action:'configure',studyMinutes:mins });
    syncRoadmapHeaderUI();
    try {renderWorldHeroBanner();} catch {}
  });
});
smartRestPresetRow?.querySelectorAll('[data-rest-mins]').forEach((btn) => {
  btn.addEventListener('click',async () => {
    const mins =Number(btn.dataset.restMins) || 5;
    if (smartRestMinsInput) smartRestMinsInput.value =String(mins);
    await sendSmartTimerCommand({action:'configure',restMinutes:mins });
  });
});
smartStudyMinsInput?.addEventListener('change',async () => {
  const mins =Math.max(1,Math.min(180,Math.round(Number(smartStudyMinsInput.value) || 15)));
  smartStudyMinsInput.value =String(mins);
  deskConfig.sessionGoalMins =mins;
  await sendSmartTimerCommand({action:'configure',studyMinutes:mins });
  syncRoadmapHeaderUI();
  try {renderWorldHeroBanner();} catch {}
});
smartRestMinsInput?.addEventListener('change',async () => {
  const mins =Math.max(1,Math.min(60,Math.round(Number(smartRestMinsInput.value) || 5)));
  smartRestMinsInput.value =String(mins);
  await sendSmartTimerCommand({action:'configure',restMinutes:mins });
});

toggleTimerRunBtn.addEventListener('click',() => toggleSessionTimer());
resetSessionTodayBtn.addEventListener('click',async () => {
dailySession =TeleCore.Schema.createDailyStudySession(getIsoDateStr(),Number(smartTimer?.studyMinutes || deskConfig.sessionGoalMins) || 15);
await TeleCore.Storage.safeStorageSet({dailyStudySession:dailySession });
await sendSmartTimerCommand({action:'reset',phase:'study' });
renderAll();
});
async function saveSessionState() {
dailySession.updatedAt =new Date().toISOString();
await TeleCore.Storage.safeStorageSet({dailyStudySession:dailySession });
renderSmartSessionView();
renderStreakAndXp();
}
async function completeSessionStep(stepNum,jumpNext =true) {
dailySession =TeleCore.Schema.ensureTodaySession(dailySession);
if (dailySession.steps[stepNum]) {
dailySession.steps[stepNum].done =true;
}
dailySession.unlockedStep =Math.max(dailySession.unlockedStep || 1,Math.min(6,stepNum + 1));
if (jumpNext && stepNum < 6) {
dailySession.currentStep =stepNum + 1;
}
userProfile =TeleCore.Adaptive.awardXp(userProfile,20);
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
await logDailyStudyActivity();
await saveSessionState();
}
function getSessionVocabPool() {
  const scoped = getScopedVocabList();
  if (vocabClearedIntentionally && scoped.length === 0) {
    return [];
  }
  if (scoped.length >= 4) {
    return scoped.slice(0, 6);
  }
  const existingWords = new Set(scoped.map((v) => v.word.toLowerCase()));
  const combined = [...scoped];
  for (const st of getStarterPhrasesForActiveLang()) {
    if (!existingWords.has(st.word.toLowerCase()) && combined.length < 5) {
      combined.push({ ...st });
    }
  }
  return combined;
}
function syncRoadmapHeaderUI() {
  if (!TeleCore.LearningTracks) return;
  const activeLang = getActiveLang();
  const langMeta = getActiveLangMeta();
  const summary = TeleCore.LearningTracks.getActiveLearnerSummary(userProfile);
  if (openRoadmapModalBtn) {
    const flagSvg = TeleCore.LearningTracks.createFlagSvgElement?.(activeLang, { width: 18, height: 12, className: 'tele-svg-flag' });
    openRoadmapModalBtn.replaceChildren(...[flagSvg, el('span', { text: summary.pillText })].filter(Boolean));
    openRoadmapModalBtn.title = `Cấp độ & Lộ trình ${langMeta.nameVi} hiện tại`;
  }
  if (sessionBannerHeadline) {
    const mins = Number(dailySession?.targetMinutes || deskConfig?.sessionGoalMins || 15);
    sessionBannerHeadline.textContent = userProfile.roadmapConfigured
      ? `Phiên học ${langMeta.nameVi} hôm nay (${mins}p) • ${summary.track.shortLabel} (${summary.level.badge})`
      : `Phiên học ${langMeta.nameVi} hôm nay`;
  }
  if (sessionBannerSub) {
    sessionBannerSub.textContent = userProfile.roadmapConfigured
      ? `${summary.track.subtitle}`
      : `Nghe video ${langMeta.nameVi} thực tế → Chọn lọc từ kèm ảnh → Đặt câu & Phản xạ chủ động.`;
  }
}
async function applyUserRoadmapSelection(selection, closeModalAfter = true) {
  if (!TeleCore.LearningTracks) return;
  const prevLang = getActiveLang();
  const nextLang = TeleCore.LearningTracks.normalizeLanguageId(selection?.studyLanguage || prevLang);
  if (nextLang !== prevLang && TeleCore.Schema?.switchProfileLanguage) {
    userProfile = TeleCore.Schema.switchProfileLanguage(userProfile, nextLang, dailySession?.explorePrefs);
  }
  const res = TeleCore.LearningTracks.applyRoadmapToState(selection, {
    userProfile,
    dailySession,
    deskConfig
  });
  userProfile = res.userProfile || res.nextProfile || userProfile;
  deskConfig = res.deskConfig || res.nextDesk || deskConfig;
  dailySession = res.dailySession || res.nextSession || dailySession;
  const nextLangMeta = TeleCore.LearningTracks.getLanguageMeta(getActiveLang());
  if (TeleCore.VoiceStudio?.updateVoicePrefs && nextLangMeta?.voiceAccent) {
    await TeleCore.VoiceStudio.updateVoicePrefs({ accent: nextLangMeta.voiceAccent });
  }
  const nextFilterFromTier = TeleCore.Schema?.tierToVideoFilterKey
    ? TeleCore.Schema.tierToVideoFilterKey(userProfile.levelTier)
    : 'A2';
  const curRoadmapLang = getActiveLang();
  const stLv = await TeleCore.Storage.safeStorageGet(['cefrFilterByLang']);
  const nextLvMap = {
    ...(stLv?.cefrFilterByLang && typeof stLv.cefrFilterByLang === 'object' ? stLv.cefrFilterByLang : {}),
    [curRoadmapLang]: nextFilterFromTier
  };
  await TeleCore.Storage.safeStorageSet({
    userLearningProfile: userProfile,
    deskCustomization: deskConfig,
    dailyStudySession: dailySession,
    cefrFilter: nextFilterFromTier,
    cefrFilterByLang: nextLvMap
  });
  if (closeModalAfter && actionModal) {
    if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
  }
  await applyFullThemeAndDesk(false);
  syncLanguageUIControls();
  coursesController?.render?.();
  grammarController?.syncAndRender?.();
  writingController?.render?.();
  bilingualReaderController?.render?.();
  ipaController?.render?.();
  worldAtlasController?.syncLanguage?.(getActiveLang());
  vocabLoopController?.render?.();
  typingController?.resetRound?.();
  renderVocabPacksShelf();
  renderAll();
}
async function importStarterVocabForLanguage(langObj) {
  if (!langObj || !Array.isArray(langObj.starterVocab)) return;
  const targetLang = TeleCore.LearningTracks.normalizeLanguageId(langObj.id);
  const seen = new Set(
    vocabList
      .filter((v) => (v.lang || v.studyLanguage || 'en') === targetLang)
      .map((v) => String(v.word || '').trim().toLowerCase())
  );
  let changed = false;
  langObj.starterVocab.forEach((sv, idx) => {
    const k = String(sv.word || '').trim().toLowerCase();
    if (!k || seen.has(k)) return;
    seen.add(k);
    vocabList.unshift({
      id: `lang_${targetLang}_${Date.now()}_${idx}`,
      deckId: `starter_${targetLang}`,
      deckName: `Khởi động ${langObj.nameVi}`,
      lang: targetLang,
      studyLanguage: targetLang,
      word: sv.word,
      translation: sv.translation,
      allMeanings: sv.translation,
      phonetic: sv.phonetic || '',
      grammarTag: sv.grammarTag || 'Từ vựng',
      cefrLevel: sv.cefrLevel || langObj.levelMap?.A1_A2?.badge || 'A1',
      context: sv.context || sv.word,
      imageUrl: sv.imageUrl || '',
      sourceType: 'pack',
      mastered: false,
      reviewCount: 0,
      interval: 0,
      easeFactor: 2.5,
      nextReviewAt: 0,
      createdAt: new Date().toISOString()
    });
    changed = true;
  });
  if (changed) {
    await TeleCore.Storage.safeStorageSet({ vocabList });
  }
}
async function switchStudyLanguageQuick(langId) {
  if (!TeleCore.LearningTracks) return;
  const nextLang = TeleCore.LearningTracks.normalizeLanguageId(langId);
  if (nextLang === getActiveLang()) return;
  const langObj = TeleCore.LearningTracks.getLanguageMeta(nextLang);
  if (TeleCore.Schema?.switchProfileLanguage) {
    userProfile = TeleCore.Schema.switchProfileLanguage(userProfile, nextLang, dailySession?.explorePrefs);
  } else {
    userProfile.studyLanguage = nextLang;
  }
  const slotExplore = userProfile.languageProfiles?.[nextLang]?.explorePrefs || {};
  const defaultDeck = TeleCore.VideoRecommender?.resolveUserLevelDeck
    ? TeleCore.VideoRecommender.resolveUserLevelDeck(userProfile)
    : 'A1_A2';
  dailySession = TeleCore.Schema.ensureTodaySession(dailySession, deskConfig.sessionGoalMins || 15);
  dailySession.explorePrefs = {
    levelDeck: slotExplore.levelDeck || defaultDeck,
    cefrFilter: slotExplore.levelDeck || defaultDeck,
    trackFilter: 'all',
    category: slotExplore.category || 'all',
    strictDuration5to10: Boolean(slotExplore.strictDuration5to10),
    keyword: '',
    rotationSeed: 0
  };
  const firstVidForLang = (TeleCore.VideoRecommender?.EXPLORE_VIDEO_CATALOG || []).find((v) => (v.lang || 'en') === nextLang);
  if (firstVidForLang) dailySession.selectedVideo = firstVidForLang;

  activeDeckFilter = 'all';
  activeCategoryFilter = 'all';
  activeStatusFilter = 'all';
  activeCefrFilter = 'ALL';
  activeVideoIdFilter = '';
  searchQuery = '';
  reviewQueue = [];
  reviewIndex = 0;
  if (globalSearchInput) globalSearchInput.value = '';

  if (TeleCore.VoiceStudio?.updateVoicePrefs && langObj?.voiceAccent) {
    await TeleCore.VoiceStudio.updateVoicePrefs({ accent: langObj.voiceAccent });
  }
  const lvStore = await TeleCore.Storage.safeStorageGet(['cefrFilterByLang']);
  const byLang = lvStore.cefrFilterByLang && typeof lvStore.cefrFilterByLang === 'object' ? lvStore.cefrFilterByLang : {};
  const restoredVideoFilter = byLang[nextLang] || (TeleCore.Schema?.tierToVideoFilterKey ? TeleCore.Schema.tierToVideoFilterKey(userProfile.levelTier) : 'A2');
  await TeleCore.Storage.safeStorageSet({
    userLearningProfile: userProfile,
    dailyStudySession: dailySession,
    cefrFilter: restoredVideoFilter
  });
  chrome.runtime?.sendMessage?.({ type: 'REFRESH_BADGE' });

  syncLanguageUIControls();
  syncRoadmapHeaderUI();
  if (topVoiceStudioQuickBtn && TeleCore.VoiceStudio?.syncTriggerLabel) {
    TeleCore.VoiceStudio.syncTriggerLabel(topVoiceStudioQuickBtn);
  }
  worldAtlasController?.syncLanguage?.(nextLang);
  grammarController?.syncAndRender?.();
  coursesController?.render?.();
  writingController?.render?.();
  bilingualReaderController?.render?.();
  ipaController?.render?.();
  vocabLoopController?.render?.();
  vocabMasteryController?.onLanguageChanged?.(nextLang);
  if (typingController?.onLanguageChanged) typingController.onLanguageChanged();
  else typingController?.resetRound?.();
  renderVocabPacksShelf();
  try { renderWorldHeroBanner(); } catch {}
  if (currentStageMode !== 'grid') setStageMode(currentStageMode);
  renderAll();
}
function openRoadmapModal() {
  if (!TeleCore.LearningTracks || !actionModal || !modalBody) return;
  const langMeta = getActiveLangMeta();
  modalCardBox?.classList.add('modal-wide');
  modalTitle.textContent = `Tuỳ Chỉnh Lộ Trình Học Cá Nhân (${langMeta.nameVi})`;
  TeleCore.LearningTracks.renderRoadmapPickerUI(modalBody, {
    currentProfile: userProfile,
    currentDesk: deskConfig,
    onImportStarterLangVocab: importStarterVocabForLanguage,
    onApply: (sel) => {
      modalCardBox?.classList.remove('modal-wide');
      applyUserRoadmapSelection(sel, true);
    }
  });
  if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(actionModal); else actionModal.classList.remove('hidden');
}
function renderPersonalRoadmapBanner() {
  syncRoadmapHeaderUI();
  if (!personalRoadmapBannerMount || !TeleCore.LearningTracks) return;
  const activeLang = getActiveLang();
  const langMeta = getActiveLangMeta();
  const summary = TeleCore.LearningTracks.getActiveLearnerSummary(userProfile);
  const langVidTotal = (TeleCore.VideoRecommender?.EXPLORE_VIDEO_CATALOG || []).filter((v) => (v.lang || 'en') === activeLang).length;
  personalRoadmapBannerMount.replaceChildren(
    el('div', { className: 'tele-active-roadmap-bar' }, [
      el('div', { style: 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;' }, [
        el('span', { className: 'pill-badge emerald', style: 'font-size:12px;padding:4px 11px;', text: summary.bannerHeadline }),
        el('span', {
          style: 'font-size:12.5px;color:var(--muted);',
          text: `Đang mở không gian ${langMeta.nameVi} độc lập 100% (${langVidTotal} video chuẩn phụ đề · Cấp ${summary.level.badge}).`
        })
      ]),
      el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          style: 'height:34px;font-size:12px;',
          text: '⚙ Đổi cấp độ & Mục tiêu',
          onClick: openRoadmapModal
        }),
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          style: 'height:34px;font-size:12px;',
          text: activeLang === 'en' ? '📚 Kho Bộ Từ 600/3000' : `📚 Kho Bộ Từ ${langMeta.nameVi}`,
          onClick: () => { switchNav('packs'); }
        })
      ])
    ])
  );
}
async function handleImportPackBatch(packId, maxCount = 25, autoStartReview = false, explicitItems = null) {
  if (!TeleCore.VocabPacks) return 0;
  const activeLang = getActiveLang();
  let newCards = [];
  if (Array.isArray(explicitItems) && explicitItems.length > 0) {
    const seen = new Set(getScopedVocabList().map((v) => String(v.word || '').trim().toLowerCase()));
    const now = Date.now();
    explicitItems.forEach((it, idx) => {
      const key = String(it.word || '').trim().toLowerCase();
      if (!key || seen.has(key)) return;
      seen.add(key);
      const cardLang = TeleCore.LearningTracks?.normalizeLanguageId?.(it.lang || activeLang) || activeLang;
      newCards.push({
        id: `pk_${packId}_single_${now}_${idx}`,
        deckId: it.deckId || `pack_${packId}`,
        deckName: it.deckName || packId,
        lang: cardLang,
        studyLanguage: cardLang,
        word: it.word,
        translation: it.translation,
        allMeanings: it.translation,
        phonetic: it.phonetic || '',
        grammarTag: it.grammarTag || 'Từ vựng',
        cefrLevel: it.cefrLevel || 'B1',
        nuanceNote: it.nuanceNote || '',
        context: it.context || it.word,
        contextTranslation: '',
        sourceType: 'pack',
        url: '',
        mastered: false,
        reviewCount: 0,
        interval: 0,
        easeFactor: 2.5,
        nextReviewAt: 0,
        createdAt: new Date(now).toISOString()
      });
    });
  } else {
    newCards = TeleCore.VocabPacks.prepareCardsForImport(packId, getScopedVocabList(), maxCount);
  }
  if (newCards.length > 0) {
    newCards = newCards.map((c) => ({ ...c, lang: c.lang || activeLang, studyLanguage: c.lang || activeLang }));
    vocabList = [...newCards, ...vocabList];
    const deckId = `pack_${packId}`;
    if (!vocabDecks.some((d) => d.id === deckId)) {
      vocabDecks.push({
        id: deckId,
        lang: newCards[0].lang || activeLang,
        name: newCards[0].deckName || packId,
        createdAt: new Date().toISOString()
      });
    }
    vocabClearedIntentionally = false;
    await TeleCore.Storage.safeStorageSet({ vocabList, vocabDecks, vocabClearedIntentionally: false });
    await logDailyStudyActivity();
  }
  const targetDeckId = `pack_${packId}`;
  if (autoStartReview) {
    activeDeckFilter = targetDeckId;
    activeCategoryFilter = 'all';
    if (actionModal) { modalCardBox?.classList.remove('modal-wide'); if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden'); }
    renderKpisAndCounts();
    syncDeckFilterOptions();
    switchNav('dashboard');
    const deckCards = getScopedVocabList().filter((v) => v.deckId === targetDeckId);
    setStageMode('review3d', deckCards.length > 0 ? deckCards.slice(0, 30) : null);
  } else {
    renderKpisAndCounts();
    renderVocabPacksShelf();
    syncDeckFilterOptions();
    renderVocabDeckGrid();
  }
  return newCards.length;
}
function renderVocabPacksShelf() {
  if (!vocabPacksMount || !TeleCore.VocabPacks) return;
  TeleCore.VocabPacks.renderPacksSection(vocabPacksMount, {
    userProfile,
    vocabList: getScopedVocabList(),
    activeCefr: activeCefrFilter,
    speakText,
    onImportBatch: handleImportPackBatch,
    modalRefs: {
      modalBackdrop: actionModal,
      modalTitleEl: modalTitle,
      modalBodyEl: modalBody
    }
  });
}
function syncDeckFilterOptions() {
  if (!deckFilterSelect) return;
  const scoped = getScopedVocabList();
  const counts = new Map();
  const names = new Map();
  scoped.forEach((v) => {
    const did = v.deckId || 'general';
    counts.set(did, (counts.get(did) || 0) + 1);
    if (!names.has(did)) names.set(did, v.deckName || 'Bộ từ chung');
  });
  const prev = activeDeckFilter;
  deckFilterSelect.replaceChildren(
    el('option', { value: 'all', text: `📚 Tất cả bộ từ (${scoped.length.toLocaleString()})` })
  );
  Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .forEach(([did, cnt]) => {
      deckFilterSelect.appendChild(
        el('option', { value: did, text: `🗂 ${names.get(did)} (${cnt.toLocaleString()})` })
      );
    });
  deckFilterSelect.value = counts.has(prev) ? prev : 'all';
  activeDeckFilter = deckFilterSelect.value;
}
function renderSmartSessionView() {
renderPersonalRoadmapBanner();
dailySession =TeleCore.Schema.ensureTodaySession(dailySession);
const activeStep =dailySession.currentStep || 1;
const unlocked =dailySession.unlockedStep || 1;
let doneCnt =0;
sessionStepperTrack.replaceChildren();
for (let i =1;i <=6;i++) {
const st =dailySession.steps[i];
if (st.done) doneCnt++;
const isLocked =i > unlocked && !st.done;
const card =el('div',{
className:`tele-step-card ${i === activeStep ? 'active' : ''} ${st.done ? 'done' : ''} ${isLocked ? 'locked' : ''}`,
onClick:() => {
if (isLocked) return;
dailySession.currentStep =i;
saveSessionState();
}
},[
el('div',{className:'tele-step-top' },[
el('span',{text:`BƯỚC ${i} • ${st.estMin}P` }),
el('span',{text:st.done ? '✓ Xong' :isLocked ? '🔒 Khóa' :'● Đang mở' })
]),
el('div',{className:'tele-step-title',text:st.title }),
el('div',{className:'tele-step-desc',text:st.desc })
]);
sessionStepperTrack.appendChild(card);
}
navSessionBadge.textContent =`${doneCnt}/6`;
sessionActiveCard.replaceChildren();
if (activeStep ===1) {
const Recommender =TeleCore.VideoRecommender;
const defaultDeck =Recommender?.resolveUserLevelDeck
? Recommender.resolveUserLevelDeck(userProfile)
:'A1_A2';
const prefs =dailySession.explorePrefs || {};
if (!prefs.levelDeck) {
prefs.levelDeck =(prefs.cefrFilter && ['A1_A2','B1','B2','C1','all'].includes(prefs.cefrFilter))
? prefs.cefrFilter
:defaultDeck;
}
if (!prefs.trackFilter) prefs.trackFilter ='all';
if (!prefs.category) prefs.category ='all';
if (typeof prefs.strictDuration5to10 !=='boolean') prefs.strictDuration5to10 =false;
dailySession.explorePrefs =prefs;
let showVideoLimit =30;
const customInp =el('input',{
type:'url',
className:'search-input',
placeholder:`Dán link YouTube bất kỳ để đo độ khó phụ đề ${TeleCore.Schema?.getLevelScaleForLang?.(getActiveLang())?.scaleName || 'CEFR'} (${getActiveLangMeta().nameVi}) hoặc mở học ngay...`
});
const fitResultMount =el('div');
const launchSelectedVideo =async (videoObj,autoSpeed =null) => {
dailySession.selectedVideo =videoObj;
if (autoSpeed) {
await TeleCore.Storage.safeStorageSet({videoSpeed:autoSpeed });
}
toggleSessionTimer(true);
if (window.TeleMobileCinema && videoObj?.videoId && videoObj.videoId !=='custom') {
window.TeleMobileCinema.loadVideo(videoObj,0);
} else {
openSceneUrl(videoObj.url,videoObj);
}
await completeSessionStep(1,true);
};
const checkSubFitBtn =el('button',{
type:'button',
className:'outline-action-btn',
text:'🔍 Kiểm tra độ khó Sub',
onClick:() => {
const rawUrl =customInp.value.trim();
const vid =parseYouTubeVideoId(rawUrl);
if (!vid) {
fitResultMount.replaceChildren(
el('div',{className:'tele-fit-banner amber',text:'⚠️ Hãy dán một đường dẫn YouTube hợp lệ (VD: https://www.youtube.com/watch?v=...).' })
);
return;
}
checkSubFitBtn.disabled =true;
checkSubFitBtn.textContent ='⏳ Đang đo phụ đề...';
chrome.runtime.sendMessage({type:'CHECK_VIDEO_SUBTITLE_FIT',videoId:vid },(res) => {
checkSubFitBtn.disabled =false;
checkSubFitBtn.textContent ='🔍 Kiểm tra độ khó Sub';
if (!res?.ok) {
fitResultMount.replaceChildren(
el('div',{className:'tele-fit-banner amber',text:`⚠️ ${res?.error || 'Không đọc được phụ đề của video này.'}` })
);
return;
}
const minsLabel =formatDuration(res.durationSec || 360);
fitResultMount.replaceChildren(
el('div',{className:`tele-fit-banner ${res.badgeTone === 'amber' ? 'amber' : ''}` },[
el('div',{style:'flex:1;min-width:240px;' },[
el('strong',{style:'color:var(--emerald);display:block;margin-bottom:3px;',text:`🎬 ${res.videoTitle} (${minsLabel})` }),
el('span',{text:res.verdictVi })
]),
el('button',{
type:'button',
className:'emerald-action-btn',
text:`▶ Học ngay (${res.recommendedSpeed || 1}x)`,
onClick:() =>
launchSelectedVideo(
{
videoId:vid,
title:res.videoTitle || `YouTube (${vid})`,
durationSec:res.durationSec || 360,
durationLabel:minsLabel,
cefr:res.estimatedCefr || 'B1',
url:`https://www.youtube.com/watch?v=${vid}`,
thumbnail:`https://i.ytimg.com/vi/${vid}/hqdefault.jpg`
},
res.recommendedSpeed || 1.0
)
})
])
);
});
}
});
const customGoBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:'▶ Mở Video & Sang Bước 2',
onClick:() => {
const u =customInp.value.trim();
if (!u) return;
const vid =parseYouTubeVideoId(u);
launchSelectedVideo({
videoId:vid || 'custom',
title:`YouTube Video (${vid || 'Custom'})`,
url:vid ? `https://www.youtube.com/watch?v=${vid}` :u,
thumbnail:vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` :''
});
}
});
const activeLang = getActiveLang();
const langMeta = getActiveLangMeta();
const langVideosAll = (Recommender?.EXPLORE_VIDEO_CATALOG || []).filter((v) => (v.lang || 'en') === activeLang);
const deckMetaList = Recommender?.getLevelDeckMetaForLang ? Recommender.getLevelDeckMetaForLang(activeLang) : (Recommender?.LEVEL_DECK_META || []);
const trackMetaList = Recommender?.getTrackFilterMetaForLang ? Recommender.getTrackFilterMetaForLang(activeLang) : (Recommender?.TRACK_FILTER_META || []);
const catMetaList = Recommender?.getCategoryMetaForLang ? Recommender.getCategoryMetaForLang(activeLang) : (Recommender?.CATEGORY_META || []);
if (prefs.trackFilter && prefs.trackFilter !== 'all' && !trackMetaList.some((t) => t.key === prefs.trackFilter)) {
  prefs.trackFilter = 'all';
}
const levelDeckWrap = el('div', { className: 'tele-ef-segmented', role: 'tablist', 'aria-label': 'Chọn cấp độ video' });
deckMetaList.forEach((ld) => {
  const cnt = typeof ld.count === 'number'
    ? ld.count
    : (ld.key === 'all' ? langVideosAll.length : langVideosAll.filter((v) => v.levelDeck === ld.key).length);
  const baseLabel = String(ld.shortLabel || ld.label).replace(/\s*\(\d+[^)]*\)\s*$/g, '').trim();
  levelDeckWrap.appendChild(
    el('button', {
      type: 'button',
      className: `tele-ef-seg-btn ${prefs.levelDeck === ld.key ? 'active' : ''}`,
      text: `${baseLabel} (${cnt})`,
      onClick: () => {
        prefs.levelDeck = ld.key;
        prefs.cefrFilter = ld.key;
        showVideoLimit = 30;
        saveSessionState();
      }
    })
  );
});

const trackPillsWrap = el('div', { className: 'tele-ef-chips-group' });
trackMetaList.forEach((tf) => {
  trackPillsWrap.appendChild(
    el('button', {
      type: 'button',
      className: `tele-filter-pill tele-ef-chip-32 ${prefs.trackFilter === tf.key ? 'active' : ''}`,
      text: tf.label,
      onClick: () => {
        prefs.trackFilter = tf.key;
        showVideoLimit = 30;
        saveSessionState();
      }
    })
  );
});

const catPillsWrap = el('div', { className: 'tele-ef-chips-group' });
catMetaList.forEach((cat) => {
  catPillsWrap.appendChild(
    el('button', {
      type: 'button',
      className: `tele-filter-pill tele-ef-chip-32 ${prefs.category === cat.key ? 'active' : ''}`,
      text: cat.label,
      onClick: () => {
        prefs.category = cat.key;
        showVideoLimit = 30;
        saveSessionState();
      }
    })
  );
});

const durToggleChip = el('button', {
  type: 'button',
  className: `tele-ef-toggle-chip ${prefs.strictDuration5to10 ? 'active' : ''}`,
  title: 'Chỉ lọc các video ngắn gọn thời lượng 3–10 phút',
  'aria-pressed': prefs.strictDuration5to10 ? 'true' : 'false',
  text: `${prefs.strictDuration5to10 ? '✓ ' : ''}⏱ Ngắn gọn 3–10p`,
  onClick: () => {
    prefs.strictDuration5to10 = !prefs.strictDuration5to10;
    saveSessionState();
  }
});

const svgNS_ef = 'http://www.w3.org/2000/svg';
const searchSvg = document.createElementNS(svgNS_ef, 'svg');
searchSvg.setAttribute('viewBox', '0 0 20 20');
searchSvg.setAttribute('width', '14');
searchSvg.setAttribute('height', '14');
searchSvg.setAttribute('fill', 'none');
searchSvg.setAttribute('stroke', 'currentColor');
searchSvg.setAttribute('stroke-width', '2');
searchSvg.setAttribute('class', 'tele-ef-search-icon');
const scCircle = document.createElementNS(svgNS_ef, 'circle');
scCircle.setAttribute('cx', '9'); scCircle.setAttribute('cy', '9'); scCircle.setAttribute('r', '6');
const scLine = document.createElementNS(svgNS_ef, 'line');
scLine.setAttribute('x1', '13.5'); scLine.setAttribute('y1', '13.5'); scLine.setAttribute('x2', '17.5'); scLine.setAttribute('y2', '17.5');
searchSvg.append(scCircle, scLine);

const kwInp = el('input', {
  type: 'text',
  className: 'tele-ef-search-inp',
  placeholder: 'Tìm chủ đề, kênh, cụm từ...',
  value: prefs.keyword || ''
});
kwInp.addEventListener('input', () => {
  prefs.keyword = kwInp.value;
  renderExploreCards();
});
const searchWrap = el('div', { className: 'tele-ef-search-box' }, [searchSvg, kwInp]);

const shuffleBtn = el('button', {
  type: 'button',
  className: 'outline-action-btn tele-ef-chip-32',
  text: '🎲 Đổi thứ tự',
  onClick: () => {
    prefs.rotationSeed = ((prefs.rotationSeed || 0) + 1) % 12;
    saveSessionState();
  }
});
const jumpPacksBtn = el('button', {
  type: 'button',
  className: 'outline-action-btn tele-ef-chip-32',
  text: activeLang === 'en' ? '🗂 Kho Bộ Từ 600/3000' : `🗂 Kho Bộ Từ ${langMeta.nameVi}`,
  onClick: () => switchNav('packs')
});
const skipToPracticeBtn = el('button', {
  type: 'button',
  className: 'outline-action-btn tele-ef-chip-32',
  style: 'margin-left:auto;',
  text: 'Bỏ qua → Sang Bước 2',
  onClick: () => completeSessionStep(1, true)
});

const filterPanel = el('div', { className: 'tele-explore-filter-panel tele-v3-three-rows' }, [
  // Row 1: Search left + Quick Utility Chips + Skip CTA right
  el('div', { className: 'tele-ef-row', style: 'justify-content:space-between;' }, [
    el('div', { style: 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;flex:1;' }, [
      searchWrap,
      durToggleChip,
      shuffleBtn,
      jumpPacksBtn
    ]),
    skipToPracticeBtn
  ]),
  // Row 2: CẤP ĐỘ (Segmented Control) + MỤC TIÊU (Outline Chips)
  el('div', { className: 'tele-ef-row with-top-divider' }, [
    el('span', { className: 'tele-ef-axis-label', text: 'CẤP ĐỘ' }),
    levelDeckWrap,
    el('span', { className: 'tele-ef-axis-label', style: 'min-width:auto;margin-left:8px;', text: 'MỤC TIÊU' }),
    trackPillsWrap
  ]),
  // Row 3: CHỦ ĐỀ aligned cleanly on 72px vertical axis
  el('div', { className: 'tele-ef-row' }, [
    el('span', { className: 'tele-ef-axis-label', text: 'CHỦ ĐỀ' }),
    catPillsWrap
  ])
]);
const grid =el('div',{className:'tele-topic-grid' });
const moreVideosWrap =el('div',{style:'text-align:center;margin-top:14px;' });
const countSummaryEl =el('div',{style:'font-size:12.5px;color:var(--muted);margin-top:10px;font-weight:600;' });
const TRACK_NAME_SHORT = Object.fromEntries(trackMetaList.map((t) => [t.key, String(t.label || t.key).replace(/^[^\p{L}\p{N}]+/u, '')]));
function renderExploreCards() {
grid.replaceChildren();
moreVideosWrap.replaceChildren();
const recs =Recommender
? Recommender.getRecommendedVideos({
category:prefs.category || 'all',
levelDeck:prefs.levelDeck || defaultDeck,
trackFilter:prefs.trackFilter || 'all',
strictDuration5to10:Boolean(prefs.strictDuration5to10),
keyword:prefs.keyword || '',
profile:userProfile,
rotationSeed:prefs.rotationSeed || 0
})
:TeleCore.Schema.CURATED_DISCOVERY_VIDEOS;
const matchedDeckObj = deckMetaList.find((d) => d.key === prefs.levelDeck);
const deckTitle = prefs.levelDeck === 'all' ? `Tất cả ${langVideosAll.length} Video ${langMeta.nameVi}` : (matchedDeckObj?.shortLabel || matchedDeckObj?.label || String(prefs.levelDeck));
const shownCount =Math.min(showVideoLimit,recs.length);
countSummaryEl.textContent =`🎬 Đang hiển thị ${shownCount} / ${recs.length} video trong ${deckTitle} (Ưu tiên khớp lộ trình của bạn):`;
if (recs.length ===0) {
grid.appendChild(
el('div',{
className:'empty-state-box',
text:`Không có video ${langMeta.nameVi} nào khớp bộ lọc kết hợp hiện tại. Hãy bấm "Mọi mục tiêu" hoặc "Tất cả chủ đề" để xem trọn bộ video ${langMeta.nameVi} của trình độ này!`
})
);
return;
}
recs.slice(0,showVideoLimit).forEach((v,idx) => {
const phraseChips =el('div',{className:'tele-preview-phrases' });
(v.previewPhrases || []).forEach((phr) => {
phraseChips.appendChild(
el('span',{
className:'tele-preview-phrase-tag',
title:'Bấm để nghe phát âm cụm từ này',
text:`🔊 ${phr}`,
onClick:(ev) => {
ev.stopPropagation();
speakText(phr,0.94);
}
})
);
});
const trackBadges =(v.tracks || []).slice(0,3).map((tk) =>
el('span',{className:'tele-sub-metric-chip',text:`#${TRACK_NAME_SHORT[tk] || tk}` })
);
grid.appendChild(
el('article',{className:'tele-topic-card' },[
el('div',{className:'tele-explore-thumb-wrap' },[
(() => {
const tImg =el('img',{className:'tele-topic-thumb',src:v.thumbnail,alt:v.title,loading:'lazy' });
tImg.addEventListener('error',() => {
if (TeleCore.Schema?.HALLSTATT_SCENIC_FALLBACK_SVG) tImg.src =TeleCore.Schema.HALLSTATT_SCENIC_FALLBACK_SVG;
});
return tImg;
})(),
el('span',{className:'tele-explore-badge-tl',text:`#${idx + 1} • ${v.categoryLabel}` }),
el('span',{className:'tele-explore-badge-tr',text:`🎯 ${v.matchScore || 94}% • ${v.cefr}` }),
el('span',{className:'tele-explore-badge-br',text:`⏱ ${v.durationLabel}` })
]),
el('div',{className:'tele-topic-body' },[
el('div',{style:'font-size:11px;font-weight:800;color:var(--emerald);',text:`${v.channel || 'YouTube'} • ${v.accent || 'Clear Sub'}` }),
el('strong',{style:'font-size:13.5px;line-height:1.38;',text:v.title }),
v.summaryVi ? el('p',{style:'font-size:11.8px;color:var(--text-soft);line-height:1.4;',text:v.summaryVi }) :null,
el('div',{className:'tele-sub-metrics-row' },[
el('span',{className:'tele-sub-metric-chip',text:`🗣 ${v.speechWpm || 124} WPM` }),
...trackBadges
]),
phraseChips.childNodes.length > 0 ? phraseChips :null,
el('button',{
type:'button',
className:'emerald-action-btn tele-card-cta-btn',
text:'▶ Chọn học Video này (Sang Bước 2)',
onClick:() => {
const autoSpd =(userProfile.currentCefr ==='A2' && (v.speechWpm || 125) >=136) ? 0.9 :1.0;
launchSelectedVideo(v,autoSpd);
}
})
])
])
);
});
if (recs.length > showVideoLimit) {
moreVideosWrap.appendChild(
el('button',{
type:'button',
className:'outline-action-btn',
text:`⬇ Xem thêm 30 Video tiếp theo (Đang hiện ${showVideoLimit} / ${recs.length})`,
onClick:() => {
showVideoLimit +=30;
renderExploreCards();
}
})
);
}
}
renderExploreCards();
const activeSummary =TeleCore.LearningTracks?.getActiveLearnerSummary
? TeleCore.LearningTracks.getActiveLearnerSummary(userProfile)
:null;
sessionActiveCard.append(
el('h3',{
text:activeSummary
? `Bước 1: Kho ${langVideosAll.length} Video ${langMeta.nameVi} Theo Trình Độ • Đang gợi ý cho ${activeSummary.track.shortLabel} (${activeSummary.level.badge})`
:`Bước 1: Kho Video ${langMeta.nameVi} Theo Trình Độ`
}),
el('p',{
className:'section-sub',
text:`100% video thuộc riêng không gian ${langMeta.nameVi} (${langMeta.standardName || ''}), có phụ đề chuẩn, phân bổ từ Mất gốc đến Nâng cao.`
}),
el('div',{className:'analyzer-input-row',style:'margin-top:12px;' },[customInp,checkSubFitBtn,customGoBtn]),
fitResultMount,
filterPanel,
countSummaryEl,
grid,
moreVideosWrap
);
return;
}
if (activeStep ===2) {
const activeLangS2 = getActiveLang();
const selVid = (dailySession.selectedVideo && (dailySession.selectedVideo.lang || 'en') === activeLangS2) ? dailySession.selectedVideo : ((TeleCore.VideoRecommender?.EXPLORE_VIDEO_CATALOG || []).find((v) => (v.lang || 'en') === activeLangS2) || TeleCore.Schema.CURATED_DISCOVERY_VIDEOS[0]);
sessionActiveCard.append(
el('h3',{text:'Bước 2: Hiểu nội dung với Phụ đề Song ngữ & Tùy chỉnh Màu Điện ảnh (3 phút)' }),
el('p',{className:'section-sub',text:`Video đang chọn: «${selVid.title}». Trên thanh điều khiển video, bạn có thể mở [🎨 Phụ đề] để đổi màu theo mắt đọc và bấm trực tiếp từ mới không làm dừng video!` }),
el('div',{style:'display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;' },[
el('button',{
type:'button',
className:'outline-action-btn',
text:'🎬 Mở lại Tab Video đang học',
onClick:() => openSceneUrl(selVid.url)
}),
el('button',{
type:'button',
className:'emerald-action-btn',
text:'✓ Đã nắm ý chính → Sang Bước 3 (Phản xạ Nghe điền từ)',
onClick:() => completeSessionStep(2,true)
})
])
);
return;
}
if (activeStep ===3) {
const pool =getSessionVocabPool().slice(0,3);
let dIdx =0;
const box =el('div',{className:'tele-recall-card',style:'margin-top:14px;' });
const renderQuickDictation =() => {
box.replaceChildren();
if (dIdx >=pool.length) {
box.append(
el('h3',{style:'color:var(--emerald);',text:'🎉 Hoàn thành 3 câu phản xạ nghe & chép chính tả!' }),
el('button',{
type:'button',
className:'emerald-action-btn',
text:'Mở khóa Bước 4: Chọn lọc 5–7 từ trọng tâm ▶',
onClick:() => completeSessionStep(3,true)
})
);
return;
}
const item =pool[dIdx];
const sentence = item.context && item.context.length > item.word.length ? item.context : item.word;
const masked =TeleCore.ActiveRecall.maskTargetInContext(sentence,item.word) || '_______';
const inp =el('input',{className:'form-control',placeholder:`Nghe câu & gõ lại cụm từ còn thiếu (${item.word.split(' ').length} từ)...` });
const fb =el('div',{className:'feedback-line' });
const checkBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:'Kiểm tra chính tả',
onClick:async () => {
const res =TeleCore.ActiveRecall.checkRecallAnswer(item.word,inp.value);
if (res.exact || res.close) {
fb.style.color ='#16A34A';
fb.textContent =`✓ Chính xác: «${item.word}» — "${sentence}"`;
chrome.runtime.sendMessage({type:'RECORD_LEARNING_OUTCOME',isCorrect:true,skill:'listening',source:'dictation',wordItem:item });
setTimeout(() => {dIdx++;renderQuickDictation();},700);
} else {
fb.style.color ='#DC2626';
fb.textContent =`✕ Chưa khớp. Gợi ý: bắt đầu bằng "${item.word[0]}" (${item.translation}) — Bấm Nghe lại!`;
chrome.runtime.sendMessage({type:'RECORD_LEARNING_OUTCOME',isCorrect:false,skill:'listening',source:'dictation',wordItem:item });
}
}
});
inp.addEventListener('keydown',(e) => {if (e.key ==='Enter') checkBtn.click();});
box.append(
el('div',{style:'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;' },[
el('span',{className:'pill-badge emerald',text:`Blind Listening ${dIdx + 1} / ${pool.length}` }),
el('div',{style:'display:flex;gap:6px;flex-wrap:wrap;' },[
el('button',{type:'button',className:'outline-action-btn',text:'🔊 Phát 0.75x',onClick:() => speakText(sentence,0.75) }),
el('button',{type:'button',className:'outline-action-btn',text:'🔊 Phát 1.0x',onClick:() => speakText(sentence,1.0) }),
el('button',{type:'button',className:'outline-action-btn',text:'⚡ Phát 1.25x',onClick:() => speakText(sentence,1.2) })
])
]),
el('div',{className:'tele-big-prompt',text:masked }),
inp,
fb,
el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;' },[
checkBtn,
el('button',{type:'button',className:'outline-action-btn',text:'Hiện đáp án',onClick:() => {inp.value =item.word;} })
])
);
speakText(sentence,0.96);
inp.focus();
};
renderQuickDictation();
sessionActiveCard.append(
el('h3',{text:'Bước 3: Phòng Luyện Nghe & Chép Chính Tả Thông Minh (3 phút)' }),
el('p',{className:'section-sub',text:'Nhạc nền YouTube tự động giảm âm êm ái (Smart Ducking) mỗi khi đọc mẫu câu để bạn nghe rõ từng âm cuối.' }),
box
);
return;
}
if (activeStep ===4) {
const curated =getSessionVocabPool().slice(0,6);
const listGrid =el('div',{className:'vocab-cards-grid',style:'margin-top:14px;' });
curated.forEach((it) => {
listGrid.appendChild(
el('div',{className:'vocab-item-card' },[
el('div',{style:'display:flex;justify-content:space-between;align-items:center;' },[
el('strong',{style:'font-size:17px;color:var(--emerald);',text:it.word }),
el('span',{className:'pill-badge purple',text:`${it.grammarTag || 'Phrase'} • ${it.cefrLevel || 'B1'}` })
]),
el('div',{style:'font-weight:700;',text:`→ ${it.translation}` }),
el('div',{className:'v-context',text:`“${it.context || it.word}”` })
])
);
});
const confirmCurateBtn =el('button',{
type:'button',
className:'emerald-action-btn',
style:'margin-top:16px;',
text:`✓ Chốt ${curated.length} cụm đắt giá này → Mở khóa Bước 5 (Active Recall)`,
onClick:async () => {
const curLang = getActiveLang();
const existingSet = new Set(getScopedVocabList().map((v) => v.word.toLowerCase()));
let added = false;
for (const c of curated) {
if (!existingSet.has(c.word.toLowerCase())) {
vocabList.unshift({
...c,
lang: curLang,
studyLanguage: curLang,
id:`cur_${curLang}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
deckId:`daily_session_${curLang}`,
deckName:`Phiên học ${getActiveLangMeta().shortNameVi}`,
sourceType:'ai',
mastered:false,
reviewCount:0,
repetitions:0,
interval:0,
easeFactor:2.5,
nextReviewAt:0,
createdAt:new Date().toISOString()
});
added =true;
}
}
if (added) await TeleCore.Storage.safeStorageSet({vocabList });
dailySession.steps[4].curatedCount =curated.length;
await completeSessionStep(4,true);
}
});
sessionActiveCard.append(
el('h3',{text:`Bước 4: Chọn lọc đúng ${curated.length} cụm từ đắt giá nhất (Tránh quá tải nhận thức)` }),
el('p',{className:'section-sub',text:'Tele Language giới hạn 5–7 cụm từ mỗi phiên để bạn thực sự vận dụng được thay vì lưu hàng chục thẻ rồi bỏ quên.' }),
listGrid,
confirmCurateBtn
);
return;
}
if (activeStep ===5) {
sessionActiveCard.append(
el('h3',{text:'Bước 5: Vận dụng Chủ động — Nghe đoán từ → Gõ ngược → Đặt câu cùng AI (3 phút)' }),
el('p',{className:'section-sub',style:'margin-bottom:14px;',text:'Hoàn thành từng thử thách nhỏ để mở khóa bước tiếp theo (Progressive Unlock).' })
);
const mount =el('div');
sessionActiveCard.appendChild(mount);
mountActiveRecallEngine(mount,getSessionVocabPool().slice(0,5),() => completeSessionStep(5,true));
return;
}
if (activeStep ===6) {
const pool =getSessionVocabPool().slice(0,5);
let qIdx =0;
let score =0;
const quizBox =el('div',{className:'tele-recall-card',style:'margin-top:14px;' });
const renderFinalMiniQuiz =() => {
quizBox.replaceChildren();
if (qIdx >=pool.length) {
dailySession.status ='completed';
dailySession.completedAt =new Date().toISOString();
dailySession.steps[6].done =true;
dailySession.steps[6].quizScore =score;
dailySession.steps[6].quizTotal =pool.length;
userProfile.totalSessionsCompleted =(userProfile.totalSessionsCompleted || 0) + 1;
userProfile =TeleCore.Adaptive.awardXp(userProfile,45);
TeleCore.Storage.safeStorageSet({dailyStudySession:dailySession,userLearningProfile:userProfile });
chrome.runtime.sendMessage({type:'REFRESH_BADGE' });
if (navSessionBadge) {
const doneTotal = [1,2,3,4,5,6].filter((k) => dailySession.steps?.[k]?.done).length;
navSessionBadge.textContent = `${doneTotal}/6`;
}
const step6Card = sessionStepperTrack?.children?.[5];
if (step6Card) {
step6Card.classList.add('done');
const statusSpan = step6Card.querySelector('.tele-step-top span:last-child');
if (statusSpan) statusSpan.textContent = '✓ Xong';
}
renderStreakAndXp();
syncMascotsAndPlaque();
quizBox.append(
el('div',{className:'tele-card-kicker',text:'🏆 HOÀN TẤT PHIÊN HỌC HÔM NAY • BLAZE MASCOT ACTIVATED!' }),
el('h3',{style:'font-size:24px;color:var(--emerald);',text:`Tuyệt vời! Bạn đạt ${score}/${pool.length} điểm Mini-Quiz (+45 XP)` }),
el('p',{className:'section-sub',text:'Biểu tượng thanh công cụ Chrome đã tiến hóa sang Blaze đeo kính râm cực ngầu!' }),
el('div',{style:'display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;' },[
el('button',{
type:'button',
className:'emerald-action-btn',
text:'⌨ Thử gõ tốc độ các từ vừa học',
onClick:() => switchNav('typing')
}),
el('button',{
type:'button',
className:'outline-action-btn',
text:'🗺 Thư giãn tại Bản Đồ Thế Giới',
onClick:() => switchNav('atlas')
}),
el('button',{
type:'button',
className:'outline-action-btn',
text:`✍ Luyện viết Dịch ${getActiveLangMeta().pairLabelViToTarget}`,
onClick:() => switchNav('writing')
})
])
);
return;
}
const cur =pool[qIdx];
const distractors =getStarterPhrasesForActiveLang()
.concat(getScopedVocabList())
.filter((v) => v.word.toLowerCase() !==cur.word.toLowerCase())
.slice(0,3)
.map((v) => v.translation);
const options =[cur.translation,...distractors].sort(() => Math.random() - 0.5);
quizBox.append(...[
el('span',{className:'pill-badge emerald',text:`Mini-Quiz Tổng Kết • Câu ${qIdx + 1}/${pool.length}` }),
el('div',{className:'tele-big-prompt',text:`Nghĩa sát ngữ cảnh nhất của «${cur.word}» là gì?` }),
cur.context ? el('div',{className:'v-context',text:`“${cur.context}”` }) :null
].filter(Boolean));
options.forEach((opt) => {
quizBox.appendChild(
el('button',{
type:'button',
className:'quiz-opt-btn',
text:opt,
onClick:async (ev) => {
const ok =opt ===cur.translation;
ev.currentTarget.classList.add(ok ? 'correct' :'wrong');
const matchedVocab =vocabList.find((v) => itemMatchesActiveLang(v) && v.word.toLowerCase() ===cur.word.toLowerCase());
if (matchedVocab) {
TeleCore.ActiveRecall.applySm2Schedule(matchedVocab,ok ? 'good' :'again',Date.now());
await TeleCore.Storage.safeStorageSet({vocabList });
}
if (ok) score++;
setTimeout(() => {qIdx++;renderFinalMiniQuiz();},600);
}
})
);
});
};
renderFinalMiniQuiz();
sessionActiveCard.append(
el('h3',{text:'Bước 6: Đánh giá Tổng kết & Chốt Lịch Ôn SM-2 (2 phút)' }),
quizBox
);
}
}
function mountActiveRecallEngine(container,sourceItems,onAllCompleted =null) {
const queue =TeleCore.ActiveRecall.buildRecallQueueFromVocab(sourceItems,5);
if (queue.length ===0) {
container.replaceChildren(
el('div',{className:'empty-state-box',text:'Chưa có từ vựng nào trong hàng đợi. Hãy thêm từ mới hoặc chọn lọc từ Video!' })
);
return;
}
let idx =0;
const renderStep =() => {
container.replaceChildren();
if (idx >=queue.length) {
container.appendChild(
el('div',{className:'tele-recall-card' },[
el('h3',{style:'color:var(--emerald);font-size:22px;',text:`🎉 Đã hoàn thành vận dụng chủ động ${queue.length} cụm từ!` }),
el('p',{className:'section-sub',text:'Bạn đã nghe nhận diện âm thanh, tự nhớ lại từ tiếng Anh và đặt câu thực tế cùng AI.' }),
onAllCompleted
? el('button',{type:'button',className:'emerald-action-btn',text:'Mở khóa Bước 6: Mini-Quiz Tổng kết ▶',onClick:onAllCompleted })
:el('button',{type:'button',className:'emerald-action-btn',text:'Ôn lượt tiếp theo',onClick:() => {idx =0;renderStep();} })
])
);
return;
}
const item =queue[idx];
const stagePills =el('div',{className:'tele-substage-pills' },[
el('span',{className:`tele-substage-pill ${item.stage === 'audio' ? 'active' : item.audioPassed ? 'done' : ''}`,text:'1. 🔊 Audio-to-Word' }),
el('span',{className:`tele-substage-pill ${item.stage === 'reverse' ? 'active' : item.reversePassed ? 'done' : ''}`,text:'2. 🔄 Reverse Recall' }),
el('span',{className:`tele-substage-pill ${item.stage === 'sentence' ? 'active' : item.sentencePassed ? 'done' : ''}`,text:'3. ✍ Đặt câu + AI Coach' })
]);
const headerLine =el('div',{style:'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;' },[
el('span',{className:'fc-progress-pill',text:`Cụm ${idx + 1} / ${queue.length} • CEFR ${item.cefrLevel}` }),
stagePills
]);
const card =el('div',{className:'tele-recall-card' },[headerLine]);
if (item.stage ==='audio') {
const inp =el('input',{className:'form-control',placeholder:'Nghe phát âm và gõ lại từ / cụm từ bạn nghe được...' });
const fb =el('div',{className:'feedback-line' });
const verifyAudio =() => {
const chk =TeleCore.ActiveRecall.checkRecallAnswer(item.word,inp.value);
if (chk.exact || chk.close) {
item.audioPassed =true;
item.stage ='reverse';
chrome.runtime.sendMessage({type:'RECORD_LEARNING_OUTCOME',isCorrect:true,skill:'listening',source:'audio_recall',wordItem:item });
renderStep();
} else {
item.mistakes +=1;
fb.style.color ='#D97706';
fb.textContent =`Gợi ý: ${item.word.split(' ').map((w) => `${w[0]}${'_'.repeat(Math.max(1, w.length - 1))}`).join(' ')} ${item.phonetic || ''}`;
chrome.runtime.sendMessage({type:'RECORD_LEARNING_OUTCOME',isCorrect:false,skill:'listening',source:'audio_recall',wordItem:item });
}
};
inp.addEventListener('keydown',(e) => {if (e.key ==='Enter') verifyAudio();});
card.append(
el('div',{className:'tele-big-prompt',text:'🔊 Nghe phát âm và đoán cụm từ tiếng Anh' }),
el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;' },[
el('button',{type:'button',className:'emerald-action-btn',text:'🔊 Phát âm chuẩn (1.0x)',onClick:() => speakText(item.word,0.95) }),
el('button',{type:'button',className:'outline-action-btn',text:'🐢 Phát chậm (0.75x)',onClick:() => speakText(item.word,0.72) }),
item.videoUrl ? el('button',{type:'button',className:'outline-action-btn',text:'🎬 Nghe câu gốc Video',onClick:() => openSceneUrl(item.videoUrl) }) :null
]),
inp,
fb,
el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;' },[
el('button',{type:'button',className:'emerald-action-btn',text:'Kiểm tra & Mở khóa Bước 2 ▶',onClick:verifyAudio }),
el('button',{type:'button',className:'outline-action-btn',text:'Xem từ để học',onClick:() => {inp.value =item.word;} })
])
);
container.appendChild(card);
speakText(item.word,0.94);
inp.focus();
return;
}
if (item.stage ==='reverse') {
const inp =el('input',{className:'form-control',placeholder:'Tự gõ lại từ / cụm từ tiếng Anh từ trí nhớ...' });
const fb =el('div',{className:'feedback-line' });
const verifyReverse =() => {
const chk =TeleCore.ActiveRecall.checkRecallAnswer(item.word,inp.value);
if (chk.exact || chk.close) {
item.reversePassed =true;
item.stage ='sentence';
chrome.runtime.sendMessage({type:'RECORD_LEARNING_OUTCOME',isCorrect:true,skill:'vocab',source:'reverse_recall',wordItem:item });
renderStep();
} else {
item.mistakes +=1;
fb.style.color ='#DC2626';
fb.textContent =`Chưa chính xác! Cụm cần tìm bắt đầu bằng "${item.word.slice(0, 2)}..." (${item.grammarTag}).`;
chrome.runtime.sendMessage({type:'RECORD_LEARNING_OUTCOME',isCorrect:false,skill:'vocab',source:'reverse_recall',wordItem:item });
}
};
inp.addEventListener('keydown',(e) => {if (e.key ==='Enter') verifyReverse();});
card.append(...[
el('div',{className:'tele-big-prompt',text:`Nghĩa tiếng Việt: «${item.translation}»` }),
item.maskedContext ? el('div',{className:'v-context',text:`Ngữ cảnh Video: “${item.maskedContext}”` }) :null,
inp,
fb,
el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;' },[
el('button',{type:'button',className:'emerald-action-btn',text:'Xác nhận & Mở khóa Đặt câu AI ▶',onClick:verifyReverse }),
el('button',{type:'button',className:'outline-action-btn',text:'Gợi ý nhanh',onClick:() => {inp.value =item.word;} })
])
].filter(Boolean));
container.appendChild(card);
inp.focus();
return;
}
const sentInp =el('input',{
className:'form-control',
placeholder:`Đặt 1 câu mới của riêng bạn có dùng cụm «${item.word}»...`
});
const aiResultMount =el('div');
const evalBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:'✨ Chấm điểm & Gợi ý Bản xứ bằng AI'
});
evalBtn.addEventListener('click',() => {
const userSentence =sentInp.value.trim();
if (!userSentence) return;
evalBtn.disabled =true;
evalBtn.textContent ='⏳ AI đang chấm câu của bạn...';
chrome.runtime.sendMessage(
{
type:'AI_EVALUATE_SENTENCE',
targetWord:item.word,
targetMeaning:item.translation,
originalContext:item.context,
userSentence
},
async (resp) => {
evalBtn.disabled =false;
evalBtn.textContent ='✨ Chấm lại câu khác';
if (chrome.runtime.lastError || !resp?.ok) {
aiResultMount.replaceChildren(
el('div',{style:'color:#DC2626;',text:`⚠️ ${resp?.error || 'Không thể chấm câu.'}` })
);
return;
}
item.aiFeedback =resp;
if (resp.updatedProfile) userProfile =resp.updatedProfile;
const targetCard =vocabList.find((v) => v.id ===item.vocabId || (itemMatchesActiveLang(v) && v.word.toLowerCase() ===item.word.toLowerCase()));
if (targetCard) {
const sm2Rating =TeleCore.ActiveRecall.computeSm2RatingFromRecall(item);
TeleCore.ActiveRecall.applySm2Schedule(targetCard,sm2Rating,Date.now());
await TeleCore.Storage.safeStorageSet({vocabList });
}
const errNodes =(resp.grammarErrors || []).map((ge) =>
el('div',{style:'font-size:12.5px;color:var(--emerald);' },[
el('strong',{text:`• ${ge.labelVi || ge.errorCode}: ` }),
el('span',{text:`${ge.explanationVi || ''} (Gợi ý sửa: "${ge.fix || ''}")` })
])
);
aiResultMount.replaceChildren(
el('div',{className:'tele-ai-feedback-card' },[
el('div',{style:'display:flex;justify-content:space-between;align-items:center;' },[
el('strong',{style:'color:var(--emerald);font-size:15px;',text:`🎯 Độ tự nhiên: ${resp.naturalnessScore}/100` }),
el('span',{className:'pill-badge emerald',text:resp.usedAI ? 'AI Coach' :'Smart Local Check' })
]),
el('div',{text:resp.verdictVi }),
...errNodes,
el('div',{style:'font-size:13px;color:var(--text-soft);',text:`✅ Câu chuẩn ngữ pháp: “${resp.correctedSentence}”` }),
el('div',{style:'font-size:13px;color:var(--teal);font-weight:800;',text:`💬 Cách nói tự nhiên bản xứ: “${resp.nativeUpgrade}”` }),
el('button',{
type:'button',
className:'emerald-action-btn',
style:'align-self:flex-start;margin-top:4px;',
text:idx + 1 < queue.length ? 'Sang cụm từ tiếp theo ▶' :'Hoàn tất chuỗi Active Recall 🎉',
onClick:() => {
idx +=1;
renderStep();
}
})
])
);
}
);
});
card.append(...[
el('div',{className:'tele-big-prompt',text:`✍ Đặt 1 câu thực tế với «${item.word}» (${item.translation})` }),
item.context ? el('div',{className:'v-context',text:`Câu mẫu trong Video: “${item.context}”` }) :null,
sentInp,
el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;' },[evalBtn]),
aiResultMount
].filter(Boolean));
container.appendChild(card);
sentInp.focus();
};
renderStep();
}
function renderAiTutorView() {
const p =TeleCore.Schema.ensureValidProfile(userProfile);
aiTutorCefrTitle.textContent =`Trình độ thích ứng: ${p.targetBand || p.currentCefr}`;
aiTutorMaskDesc.textContent =`Tự động ẩn ${Math.round((p.dictationMaskRatio || 0.3) * 100)}% từ khóa khi luyện Dictation • Đã hoàn thành ${p.totalSessionsCompleted || 0} phiên học.`;
aiTutorScoreNum.textContent =String(Math.round(p.proficiencyScore || 38));
aiSkillBarsMount.replaceChildren();
const skillLabels =[
['listening','🎧 Phản xạ Nghe'],
['vocab','💎 Vốn Cụm từ'],
['grammar','📐 Đặt câu & Ngữ pháp'],
['reflex','⚡ Tốc độ & Gõ Phím'],
['writing','✍ Luyện viết & Dịch câu']
];
skillLabels.forEach(([key,lbl]) => {
const val =Math.max(10,Math.min(100,Number(p.skillRadar?.[key]) || 40));
aiSkillBarsMount.appendChild(
el('div',{className:'tele-skill-row' },[
el('span',{className:'tele-skill-lbl',text:lbl }),
el('div',{className:'tele-skill-track' },[
el('div',{className:'tele-skill-fill',style:`width:${val}%;` })
]),
el('strong',{style:'width:36px;text-align:right;color:var(--emerald);',text:`${val}%` })
])
);
});
const activeTutorLang = getActiveLang();
const scopedWordSet = new Set(getScopedVocabList().map((v) => v.word.toLowerCase()));
const weakWords = TeleCore.Adaptive.getTopWeakWords(p, 12).filter((w) => (w.lang ? w.lang === activeTutorLang : (activeTutorLang === 'en' || scopedWordSet.has(String(w.word || '').toLowerCase())))).slice(0, 8);
weakWordsListMount.replaceChildren();
if (weakWords.length ===0) {
weakWordsListMount.appendChild(
el('div',{className:'empty-state-box',text:'Tuyệt vời! Hiện chưa có từ vựng nào bị quên nhiều lần. Khi bạn sai trong Dictation hoặc bấm Again trong SM-2, AI sẽ tự động theo dõi tại đây.' })
);
} else {
weakWords.forEach((w) => {
weakWordsListMount.appendChild(
el('div',{className:'tele-weak-item' },[
el('div',{},[
el('strong',{style:'color:var(--emerald);font-size:14.5px;',text:w.word }),
w.translation ? el('span',{style:'color:var(--text-soft);',text:` → ${w.translation}` }) :null,
w.context ? el('div',{style:'font-size:11.5px;color:var(--muted);',text:`“${w.context}”` }) :null
]),
el('span',{className:'pill-badge amber',text:`Nhầm ${w.errorCount} lần` })
])
);
});
}
const gramWeak =TeleCore.Adaptive.getTopGrammarWeaknesses(p,6);
grammarWeakListMount.replaceChildren();
if (gramWeak.length ===0) {
grammarWeakListMount.appendChild(
el('div',{className:'empty-state-box',text:'Chưa ghi nhận lỗi ngữ pháp lặp lại. Hãy thực hành đặt câu ở Bước 5 (Sentence Builder) để AI phân tích thói quen diễn đạt của bạn!' })
);
} else {
gramWeak.forEach((g) => {
grammarWeakListMount.appendChild(
el('div',{className:'tele-weak-item' },[
el('div',{},[
el('strong',{style:'color:var(--emerald);',text:g.labelVi || g.code }),
g.tipVi ? el('div',{style:'font-size:12px;color:var(--text-soft);margin-top:2px;',text:g.tipVi }) :null
]),
el('span',{className:'pill-badge purple',text:`${g.count} lần` })
])
);
});
}
}
generateMicroLessonBtn.addEventListener('click',() => {
generateMicroLessonBtn.disabled =true;
generateMicroLessonBtn.textContent ='⏳ AI đang thiết kế bài ôn 3 phút...';
microLessonMount.classList.remove('hidden');
microLessonMount.replaceChildren(el('div',{text:'Đang tổng hợp danh sách từ hay quên & lỗi ngữ pháp...' }));
chrome.runtime.sendMessage({type:'AI_GENERATE_MICRO_LESSON' },(resp) => {
generateMicroLessonBtn.disabled =false;
generateMicroLessonBtn.textContent ='🚀 Tạo bài ôn 3 phút từ lỗi sai';
if (chrome.runtime.lastError || !resp?.ok) {
microLessonMount.replaceChildren(el('div',{style:'color:#DC2626;',text:resp?.error || 'Lỗi tạo bài ôn.' }));
return;
}
const drillsWrap =el('div',{style:'display:flex;flex-direction:column;gap:10px;' });
(resp.drills || []).forEach((d,idx) => {
const inp =el('input',{className:'form-control',placeholder:d.hintVi || `Nhập đáp án ${getActiveLangMeta().nameVi}...` });
const fb =el('div',{className:'feedback-line' });
const checkBtn =el('button',{
type:'button',
className:'outline-action-btn',
text:'Kiểm tra',
onClick:() => {
const ok =inp.value.trim().toLowerCase() ===String(d.answer || '').trim().toLowerCase();
fb.style.color =ok ? '#16A34A' :'#D97706';
fb.textContent =ok
? `✓ Chính xác! ${d.explanationVi || ''}`
:`💡 Đáp án gợi ý: «${d.answer}» — ${d.explanationVi || ''}`;
}
});
drillsWrap.appendChild(
el('div',{style:'padding:10px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border);display:flex;flex-direction:column;gap:6px;' },[
el('strong',{text:`Bài ${idx + 1}: ${d.prompt}` }),
el('div',{style:'display:flex;gap:8px;' },[inp,checkBtn]),
fb
])
);
});
microLessonMount.replaceChildren(
el('strong',{style:'font-size:16px;color:var(--emerald);',text:`✨ ${resp.lessonTitleVi}` }),
el('p',{style:'font-size:13px;color:var(--text-soft);',text:resp.coachDiagnosisVi }),
drillsWrap,
el('div',{style:'font-size:12.5px;color:var(--teal);font-weight:800;',text:`👉 Đề xuất tiếp theo: ${resp.nextRecommendedActionVi}` })
);
});
});
jumpActiveRecallBtn.addEventListener('click',() => {
switchNav('dashboard');
setStageMode('recall');
});
function isCardDue(item,now =Date.now()) {
if (!item) return false;
if (typeof item.nextReviewAt ==='number' && !Number.isNaN(item.nextReviewAt)) {
return item.nextReviewAt <=0 || now >=item.nextReviewAt;
}
return !item.mastered;
}
function previewSm2Intervals(item) {
const prevInt =Math.max(0,Number(item?.interval) || 0);
const ef =Math.max(1.3,Number(item?.easeFactor) || 2.5);
return {
hardDays:1,
goodDays:prevInt ===0 ? 2 :Math.max(2,Math.round(prevInt * ef)),
easyDays:prevInt ===0 ? 5 :Math.max(5,Math.round(prevInt * (ef + 0.15) * 1.3))
};
}
function renderStreakAndXp() {
if (TeleCore.StreakEngine?.reconcileStudyActivityDays) {
  const rec = TeleCore.StreakEngine.reconcileStudyActivityDays(studyActivityDays, studyTimeStatsCache, dailySession);
  if (rec?.daysMap) studyActivityDays = rec.daysMap;
}
weekStarsRow.replaceChildren();
const labels =['Th2','Th3','Th4','Th5','Th6','Th7','CN'];
const now =new Date();
const mondayOffset =(now.getDay() + 6) % 7;
const monday =new Date(now.getFullYear(),now.getMonth(),now.getDate() - mondayOffset);
for (let i =0;i < 7;i++) {
const d =new Date(monday.getFullYear(),monday.getMonth(),monday.getDate() + i);
const iso =getIsoDateStr(d);
const active =(Number(studyActivityDays[iso]) || 0) > 0;
const justLit =active && justLitStreakDateKey ===iso;
weekStarsRow.appendChild(
el('div',{className:`day-star-col ${active ? 'active' : ''} ${justLit ? 'just-lit' : ''}`,title:`${labels[i]} (${iso})${active ? ' • Đã hoàn thành hoạt động học' : ''}` },[
el('div',{className:'star-dot',text:'★' }),
el('span',{className:'day-lbl',text:labels[i] })
])
);
}
if (justLitStreakDateKey) {
  setTimeout(() => { justLitStreakDateKey = ''; }, 1400);
}
const evalFn = TeleCore.StreakEngine?.evaluateStrictDailyStreak || TeleCore.StreakEngine?.evaluateStrictStreak;
const strictEval = evalFn
  ? evalFn(studyActivityDays, now, { studyTimeStats: studyTimeStatsCache, dailyStudySession: dailySession })
  : { currentStreak: 0 };
const streak = Number(strictEval.currentStreak) || 0;
streakTotalBadge.textContent = `${streak} ngày`;
if (userProfile && typeof userProfile === 'object') {
  userProfile.currentStreak = streak;
  userProfile.bestStreak = Math.max(Number(userProfile.bestStreak) || 0, streak);
}
if (streakChartCardMount && streakChartCardMount.childNodes.length > 0) {
  renderStreak14DayChart();
}
const p =TeleCore.Schema.ensureValidProfile(userProfile);
const activeSummary =TeleCore.LearningTracks?.getActiveLearnerSummary ? TeleCore.LearningTracks.getActiveLearnerSummary(p) :null;
const rawBadge =activeSummary?.level?.badge || p.targetBand || p.currentCefr || 'A1–A2';
const cleanTierBadge =String(rawBadge).replace(/\s*\([^)]*\)/g,'').trim() || rawBadge;
sbLevelText.textContent =`Level ${p.level || 1} · ${cleanTierBadge}`;
sbXpText.textContent =`${p.xp || 0} / ${p.xpToNextLevel || 100} XP`;
const pct =Math.min(100,Math.round(((p.xp || 0) / Math.max(1,p.xpToNextLevel || 100)) * 100));
sbXpFill.style.width =`${pct}%`;
}
function getSceneReplayMeta(item) {
const rawUrl =String(item?.url || '');
const isVid =rawUrl.includes('youtube.com/watch') || rawUrl.includes('netflix.com/watch');
const hasTs =typeof item?.videoTimestamp ==='number' && !Number.isNaN(item.videoTimestamp);
if (!isVid && !hasTs) return null;
if (!rawUrl) return null;
const sec =hasTs ? Math.max(0,Math.floor(item.videoTimestamp)) :0;
let finalUrl =rawUrl;
try {
const u =new URL(rawUrl);
if (hasTs) {
u.searchParams.set('t',`${sec}s`);
finalUrl =u.toString();
}
} catch {}
return {url:finalUrl,timestamp:sec,label:`▶ Watch Original Scene (${formatDuration(sec)})` };
}
function buildConsolidatedVideos() {
const map =new Map();
for (const sv of getScopedSavedVideos()) {
const key =sv.videoId || sv.id || sv.url;
if (key) map.set(key,{...sv,savedCount:0 });
}
for (const v of getScopedVocabList()) {
const u =String(v.url || '');
if (!u.includes('youtube.com/watch') && !u.includes('netflix.com/watch')) continue;
const vid =v.videoId || parseYouTubeVideoId(u) || u.split('&t=')[0];
if (!map.has(vid)) {
map.set(vid,{
id:vid,
videoId:parseYouTubeVideoId(u),
title:v.videoTitle || v.deckName || 'Video Bài Học',
url:u,
thumbnail:v.videoThumbnail || (parseYouTubeVideoId(u) ? `https://i.ytimg.com/vi/${parseYouTubeVideoId(u)}/hqdefault.jpg` :''),
duration:v.videoDuration || 0,
platform:u.includes('netflix.com') ? 'netflix' :'youtube',
cefrLevel:v.cefrLevel || 'B1',
savedCount:1,
lastTimestamp:v.videoTimestamp || 0,
updatedAt:v.createdAt
});
} else {
map.get(vid).savedCount +=1;
}
}
return Array.from(map.values()).sort((a,b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime());
}
function getFilteredVocab() {
  const now = Date.now();
  const activeLang = getActiveLang();
  const q = searchQuery.trim().toLowerCase();
  const catSpecs = getCategoryChipsSpecForLang(activeLang);
  const activeSpec = catSpecs.find((s) => s.key === activeCategoryFilter);
  return getScopedVocabList().filter((item) => {
    if (activeDeckFilter && activeDeckFilter !== 'all' && (item.deckId || 'general') !== activeDeckFilter) return false;
    if (activeStatusFilter === 'due' && !isCardDue(item, now)) return false;
    if (activeStatusFilter === 'new' && (Number(item.reviewCount) || 0) > 0) return false;
    if (activeStatusFilter === 'mastered' && !(item.mastered || (Number(item.interval) || 0) >= 7)) return false;
    if (!cardMatchesLevelTierFilter(item.cefrLevel, activeCefrFilter, activeLang)) return false;
    if (activeVideoIdFilter) {
      const itemVid = item.videoId || parseYouTubeVideoId(item.url || '') || String(item.url || '').split('&t=')[0];
      if (itemVid !== activeVideoIdFilter) return false;
    }
    if (activeSpec && activeSpec.key !== 'all' && !activeSpec.match(item, now)) return false;
    if (q) {
      const hay = `${item.word} ${item.phonetic || ''} ${item.translation} ${item.context || ''} ${item.videoTitle || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
function renderKpisAndCounts() {
  const now = Date.now();
  const activeLang = getActiveLang();
  const scoped = getScopedVocabList();
  const catSpecs = getCategoryChipsSpecForLang(activeLang);
  const countByCat = (k) => {
    const sp = catSpecs.find((s) => s.key === k);
    return sp ? scoped.filter((v) => sp.match(v, now)).length : 0;
  };
  const dueCnt = scoped.filter((v) => isCardDue(v, now)).length;
  const allVids = buildConsolidatedVideos();
  kpiTotalWords.textContent = String(scoped.length);
  kpiDueToday.textContent = String(dueCnt);
  const masteredCnt = scoped.filter((v) => v.mastered || (Number(v.interval) || 0) >= 7 || (Number(v.reviewCount) || 0) >= 3).length;
  const reviewedCards = scoped.filter((v) => (Number(v.reviewCount) || 0) > 0);
  const retainedCards = reviewedCards.filter((v) => v.mastered || (Number(v.interval) || 0) >= 1);
  const retentionPct = reviewedCards.length > 0 ? Math.round((retainedCards.length / reviewedCards.length) * 100) : 100;
  const totalMins = Math.max(
    (Number(userProfile?.totalStudyMinutes) || 0) + Math.floor((Number(dailySession?.elapsedSeconds) || 0) / 60),
    Object.keys(studyActivityDays || {}).length * 5
  );
  const timeStr = totalMins >= 60 ? `${(totalMins / 60).toFixed(1)} giờ` : `${totalMins} phút`;
  kpiPhrases.textContent = `${retentionPct}%`;
  kpiSavedVideos.textContent = `${timeStr} • ${masteredCnt} thẻ`;
  navVocabBadge.textContent = String(scoped.length);
  navVideosBadge.textContent = String(allVids.length);
  cntAll.textContent = String(scoped.length);
  cntDue.textContent = String(dueCnt);
  cntPhrasal.textContent = String(countByCat('phrasal'));
  cntIdiom.textContent = String(countByCat('idiom'));
  cntYoutube.textContent = String(countByCat('youtube'));
  cntWeb.textContent = String(countByCat('web'));
  syncMistakeBadgesUI();
}
function renderSavedVideosGrid() {
const videos =buildConsolidatedVideos();
savedVideosGrid.replaceChildren();
clearVideoFilterBtn.classList.toggle('hidden',!activeVideoIdFilter);
renderYoutubeLibraryHub();
if (videos.length ===0) {
savedVideosGrid.appendChild(
el('div',{className:'empty-state-box',text:'Chưa có Video ngữ cảnh cá nhân nào được lưu. Bạn có thể chọn ngay bài học từ Kho 216 Video Đa Ngôn Ngữ bên dưới!' })
);
return;
}
videos.forEach((vid) => {
const thumbBox =el('div',{className:'video-thumb-wrap' },[
vid.thumbnail
? el('img',{className:'video-thumb-img',src:vid.thumbnail,alt:vid.title })
:el('div',{style:'height:100%;display:flex;align-items:center;justify-content:center;font-size:32px;',text:'🎬' }),
el('span',{className:'video-badge-phrases',text:`${vid.savedCount || 0} cụm từ` }),
el('span',{className:'video-badge-cefr',text:vid.cefrLevel || 'B1' }),
el('span',{className:'video-badge-duration',text:vid.duration ? formatDuration(vid.duration) :'YouTube' })
]);
renderYoutubeLibraryHub();
savedVideosGrid.appendChild(
el('article',{className:'video-card' },[
thumbBox,
el('div',{className:'video-card-body' },[
el('h4',{className:'video-card-title',text:vid.title || 'YouTube Video Lesson' }),
el('div',{className:'video-card-actions' },[
el('button',{className:'watch-scene-btn',type:'button',text:'▶ Xem cảnh gốc',onClick:() => openSceneUrl(vid.url) }),
el('button',{
className:'outline-action-btn',
style:'padding:5px 10px;font-size:11.5px;',
type:'button',
text:'✍️ Nghe chép',
onClick:() => {
  const matches = vocabList.filter((c) => (c.videoId && c.videoId === vid.videoId) || (c.sourceUrl && c.sourceUrl === vid.url));
  const rawLines = matches.map((c) => {
    const ctx = String(c.context || c.word || '').trim();
    const vi = String(c.contextVi || c.meaning || '').trim();
    return ctx ? (vi ? `${ctx} || ${vi}` : ctx) : '';
  }).filter(Boolean);
  switchNav('dictation');
  const ctrl = ensureDictationStudioMounted();
  setTimeout(() => ctrl?.openMediaSlicerModal?.({
    title: vid.title || 'Bài nghe chép từ Video',
    lang: getActiveLang(),
    rawText: Array.from(new Set(rawLines)).join('\n')
  }), 60);
}
}),
el('button',{
className:'outline-action-btn',
style:'padding:5px 10px;font-size:11.5px;',
type:'button',
text:'Lọc thẻ',
onClick:() => {
activeVideoIdFilter =vid.videoId || vid.id;
vocabSectionTitle.textContent =`🗂 Cụm từ trong Video: «${vid.title}»`;
clearVideoFilterBtn.classList.remove('hidden');
switchNav('dashboard');
}
})
])
])
])
);
});
}
function createVocabCardDom(item) {
const now =Date.now();
const due =isCardDue(item,now);
const replay =getSceneReplayMeta(item);
const statusLabel =due ? 'Đến hạn ôn' :`Ôn sau ${Math.max(1, Math.ceil((item.nextReviewAt - now) / DAY_MS))} ngày`;
const showPhotos =userProfile?.showVocabImages !==false;
let photoHeader =null;
if (showPhotos && TeleCore.VocabVisuals) {
const initialSrc =String(TeleCore.VocabVisuals.resolveInstantCardImage(item) || '').trim();
const imgProps ={
className:'v-card-photo-img',
alt:item.word,
loading:'lazy'
};
if (initialSrc) imgProps.src =initialSrc;
const photoImg =el('img',imgProps);
photoImg.addEventListener('error',() => {
photoHeader?.classList.add('hidden');
photoHeader?.closest('.vocab-item-card')?.classList.remove('has-photo');
});
TeleCore.VocabVisuals.hydrateLiveVocabPhoto(item,photoImg,(resolvedUrl) => {
if (resolvedUrl) {
item.imageUrl =resolvedUrl;
photoHeader?.classList.remove('hidden');
photoHeader?.closest('.vocab-item-card')?.classList.add('has-photo');
}
});
let localVariant =0;
const changeImgBtn =el('button',{
type:'button',
className:'v-card-photo-change-btn',
title:'Đổi ảnh minh hoạ khác (Giữ Shift + Bấm để nhập URL ảnh riêng)',
text:'Đổi ảnh',
onClick:async (e) => {
e.stopPropagation();
if (e.shiftKey) {
const customUrl =prompt('Dán đường dẫn ảnh HTTPS cho thẻ từ này:',item.imageUrl || '');
if (customUrl && /^https:\/\//i.test(customUrl.trim())) {
item.imageUrl =customUrl.trim();
photoImg.src =item.imageUrl;
await TeleCore.Storage.safeStorageSet({vocabList });
}
return;
}
localVariant +=1;
const nextImg =TeleCore.VocabVisuals.resolveInstantCardImage({...item,imageUrl:'' },localVariant);
if (nextImg) {
item.imageUrl =nextImg;
photoImg.src =nextImg;
photoHeader?.classList.remove('hidden');
photoHeader?.closest('.vocab-item-card')?.classList.add('has-photo');
await TeleCore.Storage.safeStorageSet({vocabList });
}
}
});
photoHeader =el('div',{className:`v-card-photo-wrap ${initialSrc ? '' : 'hidden'}` },[
photoImg,
changeImgBtn
]);
}
return el('article',{className:`vocab-item-card ${showPhotos && photoHeader && !photoHeader.classList.contains('hidden') ? 'has-photo' : ''}` },[
photoHeader,
el('div',{className:'v-card-body-inner' },[
el('div',{className:'v-card-head' },[
el('div',{},[
el('div',{style:'display:flex;align-items:center;gap:7px;flex-wrap:wrap;' },[
el('span',{className:'v-word-title',text:item.word }),
el('button',{
type:'button',
className:'outline-action-btn',
style:'height:26px;padding:0 8px;font-size:11.5px;',
text:'Nghe',
onClick:() => speakText(item.word,0.94,item.lang || item.studyLanguage || getActiveLang())
}),
item.phonetic ? el('span',{style:'font-size:12px;color:var(--muted);',text:item.phonetic }) :null
]),
el('div',{style:'display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;' },[
el('span',{className:'pill-badge emerald',text:item.grammarTag || 'Từ vựng' }),
el('span',{className:'pill-badge teal',text:item.cefrLevel || 'B1' }),
el('span',{className:`pill-badge ${due ? 'amber' : ''}`,text:statusLabel })
])
]),
el('button',{
type:'button',
className:'icon-square-btn',
style:'width:28px;height:28px;font-size:12px;',
title:'Xóa thẻ',
text:'✕',
onClick:async () => {
vocabList =vocabList.filter((v) => v.id !==item.id);
await TeleCore.Storage.safeStorageSet({vocabList });
renderAll();
}
})
]),
el('div',{className:'v-meaning',text:item.translation }),
item.context && item.context !==item.word ? el('div',{className:'v-context',text:`“${item.context}”` }) :null,
el('div',{className:'v-foot' },[
replay
? el('button',{type:'button',className:'watch-scene-btn',text:replay.label,onClick:() => openSceneUrl(replay.url) })
:el('span',{style:'font-size:11px;color:var(--muted);',text:formatRelativeTime(item.createdAt) }),
el('div',{style:'display:flex;gap:6px;' },[
el('button',{
type:'button',
className:'outline-action-btn',
style:'height:30px;padding:0 10px;font-size:11.5px;',
text:'Chi tiết',
onClick:() => openCornerLookupWithWord(item.word,item.context || '',true)
}),
el('button',{
type:'button',
className:'outline-action-btn',
style:'height:30px;padding:0 10px;font-size:11.5px;',
text:'Lật thẻ',
onClick:() => {
setStageMode('review3d',[item,...getFilteredVocab().filter((x) => x.id !==item.id)]);
}
}),
el('button',{
type:'button',
className:'outline-action-btn',
style:'height:30px;padding:0 10px;font-size:11.5px;',
text:'Vận dụng',
onClick:() => {
setStageMode('recall',[item,...getFilteredVocab().filter((x) => x.id !==item.id)]);
}
})
])
])
])
]);
}
function renderVocabDeckGrid() {
renderVocabPacksShelf();
syncDeckFilterOptions();
const items =getFilteredVocab();
vocabCardsGrid.replaceChildren();
let moreBtnEl =document.getElementById('vocabLoadMoreWrap');
if (!moreBtnEl && vocabCardsGrid.parentElement) {
moreBtnEl =el('div',{id:'vocabLoadMoreWrap',style:'text-align:center;margin-top:14px;' });
vocabCardsGrid.parentElement.appendChild(moreBtnEl);
}
if (moreBtnEl) moreBtnEl.replaceChildren();
if (items.length ===0) {
vocabCardsGrid.appendChild(
el('div',{
className:'empty-state-box',
text:getScopedVocabList().length ===0
  ? 'Kho thẻ SM-2 hiện đang trống (0 từ). Bạn có thể bấm «+ Thêm từ», nhập danh sách từ riêng ở tab «Tách từ & Truyện» hoặc chọn bộ từ mới tại tab «Bộ từ chọn lọc» để học từ đầu!'
  :'Chưa có thẻ từ vựng nào khớp bộ lọc hiện tại.'
})
);
return;
}
items.slice(0,vocabGridVisibleLimit).forEach((item) => vocabCardsGrid.appendChild(createVocabCardDom(item)));
if (moreBtnEl && items.length > vocabGridVisibleLimit) {
moreBtnEl.appendChild(
el('button',{
type:'button',
className:'outline-action-btn',
text:`⬇ Xem thêm 80 thẻ tiếp theo (Đang hiển thị ${vocabGridVisibleLimit.toLocaleString()} / ${items.length.toLocaleString()} thẻ)`,
onClick:() => {
vocabGridVisibleLimit +=80;
renderVocabDeckGrid();
}
})
);
}
}
function setStageMode(mode,customPool =null) {
const vmNode = document.getElementById('vocabMasteryMount');
if (vmNode && mode === 'grid' && (currentNav === 'dashboard' || currentNav === 'packs')) {
  vmNode.classList.remove('hidden');
}
currentStageMode =mode;
modeGridBtn.classList.toggle('active',mode ==='grid');
modeActiveRecallBtn.classList.toggle('active',mode ==='recall');
mode3dReviewBtn.classList.toggle('active',mode ==='review3d');
modeQuizBtn.classList.toggle('active',mode ==='quiz');
gridStageWrap.classList.toggle('hidden',mode !=='grid');
activeRecallStageWrap.classList.toggle('hidden',mode !=='recall');
flashcard3dStage.classList.toggle('hidden',mode !=='review3d');
quizStageWrap.classList.toggle('hidden',mode !=='quiz');
if (mode ==='recall') {
const filteredForRecall =getFilteredVocab();
const rawPool =customPool || (filteredForRecall.length > 0 ? filteredForRecall :(vocabClearedIntentionally ? [] :getStarterPhrasesForActiveLang()));
const now =Date.now();
const pool =[...rawPool].sort((a,b) => Number(isCardDue(b,now)) - Number(isCardDue(a,now))).slice(0,25);
mountActiveRecallEngine(activeRecallMount,pool);
} else if (mode ==='review3d') {
start3dReviewSession(customPool);
} else if (mode ==='quiz') {
startQuizSession();
}
}
function updateSm2SessionBadge() {
const badge =document.getElementById('fcSessionStatsBadge');
if (!badge) return;
if (sm2SessionReviewed ===0) {
badge.textContent ='Phiên ôn: Sẵn sàng';
} else {
const pct =Math.round((sm2SessionRetained / sm2SessionReviewed) * 100);
badge.textContent =`Nhớ: ${sm2SessionRetained}/${sm2SessionReviewed} (${pct}%)`;
}
}
function start3dReviewSession(customPool =null) {
sm2SessionReviewed =0;
sm2SessionRetained =0;
updateSm2SessionBadge();
const now =Date.now();
const filteredFor3d =getFilteredVocab();
const base =customPool || (filteredFor3d.length > 0 ? filteredFor3d :(vocabClearedIntentionally ? [] :getStarterPhrasesForActiveLang()));
reviewQueue =[...base].sort((a,b) => Number(isCardDue(b,now)) - Number(isCardDue(a,now))).slice(0,35);
reviewIndex =0;
renderCurrent3dCard();
}
function sync3dNavButtonsState() {
  if (fcPrevCardBtn) {
    const dis = reviewQueue.length === 0 || reviewIndex <= 0;
    fcPrevCardBtn.disabled = dis;
    if (!dis) fcPrevCardBtn.removeAttribute('disabled');
  }
  if (fcNextCardBtn) {
    const dis = reviewQueue.length === 0;
    fcNextCardBtn.disabled = dis;
    if (!dis) fcNextCardBtn.removeAttribute('disabled');
  }
}
function renderCurrent3dCard() {
sync3dNavButtonsState();
if (reviewQueue.length ===0 || reviewIndex >=reviewQueue.length) {
fc3dCard.classList.remove('flipped');
fcFrontPhotoWrap?.classList.add('hidden');
fcBackPhotoWrap?.classList.add('hidden');
fcProgressLabel.textContent =reviewQueue.length ===0 ? 'Chưa có thẻ' :'🎉 Hoàn thành phiên ôn tập!';
fcFrontGrammar.textContent =reviewQueue.length ===0 ? 'SM-2 Deck' :'Hoàn tất';
fcFrontCefr.textContent =reviewQueue.length ===0 ? '—' :`${reviewQueue.length} thẻ`;
fcFrontTerm.textContent =reviewQueue.length ===0 ? 'Kho thẻ đang trống' :'Đã hoàn thành!';
fcFrontIpa.textContent ='';
fcFrontContext.textContent =reviewQueue.length ===0 ? 'Hãy nạp bộ từ vựng chọn lọc hoặc lưu từ mới khi xem video/đọc sách.' :'Lịch lặp lại ngắt quãng SM-2 đã được cập nhật. Bạn có thể vuốt phải để xem lại hoặc bấm Sau › để ôn lượt mới.';
fcWatchSceneFrontBtn.classList.add('hidden');
return;
}
const item =reviewQueue[reviewIndex];
fc3dCard.classList.remove('flipped');
fcProgressLabel.textContent =`Thẻ ${reviewIndex + 1} / ${reviewQueue.length}`;
const showPhotos =userProfile?.showVocabImages !==false;
if (fcFrontPhotoWrap && fcBackPhotoWrap) {
const imgUrl =(showPhotos && TeleCore.VocabVisuals) ? TeleCore.VocabVisuals.resolveInstantCardImage(item,photoVariantSeed) :'';
const hasImg =Boolean(showPhotos && imgUrl);
fcFrontPhotoWrap.classList.toggle('hidden',!hasImg);
fcBackPhotoWrap.classList.toggle('hidden',!hasImg);
if (!hasImg) {
fcFrontPhotoImg?.removeAttribute('src');
fcBackPhotoImg?.removeAttribute('src');
}
if (showPhotos && TeleCore.VocabVisuals && fcFrontPhotoImg && fcBackPhotoImg) {
fcFrontPhotoImg.onerror =() => {fcFrontPhotoWrap.classList.add('hidden');fcBackPhotoWrap.classList.add('hidden');};
if (imgUrl) {
fcFrontPhotoImg.src =imgUrl;
fcBackPhotoImg.src =imgUrl;
} else {
fcFrontPhotoImg.removeAttribute('src');
fcBackPhotoImg.removeAttribute('src');
}
fcFrontPhotoImg.alt =item.word;
fcBackPhotoImg.alt =item.word;
TeleCore.VocabVisuals.hydrateLiveVocabPhoto(item,fcFrontPhotoImg,(resolved) => {
if (resolved) {
item.imageUrl =resolved;
fcFrontPhotoImg.src =resolved;
fcBackPhotoImg.src =resolved;
fcFrontPhotoWrap.classList.remove('hidden');
fcBackPhotoWrap.classList.remove('hidden');
}
});
}
}
fcFrontGrammar.textContent =item.grammarTag || 'Vocabulary';
fcFrontCefr.textContent =`${item.cefrLevel || 'B1'}`;
fcFrontTerm.textContent =item.word;
fcFrontIpa.textContent =item.phonetic || '';
fcFrontContext.textContent =item.context && item.context !==item.word ? `“${item.context}”` :'';
fcBackDeck.textContent =item.deckName || 'Tele Deck';
fcBackEf.textContent =`EF ${(item.easeFactor || 2.5).toFixed(2)}`;
fcBackMeaning.textContent =item.translation;
fcBackAllMeanings.textContent =item.allMeanings && item.allMeanings !==item.translation ? item.allMeanings :'';
fcBackNuance.textContent =item.nuanceNote || 'Hãy thử chuyển sang chế độ Active Recall để đặt câu với từ này!';
fcBackContext.textContent =item.contextTranslation ? `Dịch câu gốc: “${item.contextTranslation}”` :'';
const replay =getSceneReplayMeta(item);
[fcWatchSceneFrontBtn,fcWatchSceneBackBtn].forEach((b) => {
if (!replay) {
b.classList.add('hidden');
} else {
b.textContent =replay.label;
b.classList.remove('hidden');
b.onclick =(e) => {
e.stopPropagation();
openSceneUrl(replay.url);
};
}
});
const prev =previewSm2Intervals(item);
sm2SubHard.textContent =`${prev.hardDays} ngày`;
sm2SubGood.textContent =`${prev.goodDays} ngày`;
sm2SubEasy.textContent =`${prev.easyDays} ngày`;
}
async function submitSm2Rating(rating) {
if (rating !=='hide') {
sm2SessionReviewed +=1;
if (rating ==='good' || rating ==='easy') {
sm2SessionRetained +=1;
triggerMascotReaction('wave',2400);
TeleCore.Mascot?.Companion?.notifyLearningEvent?.('correct');
} else if (rating ==='again' || rating ==='hard') {
TeleCore.Mascot?.Companion?.notifyLearningEvent?.('mistake');
}
updateSm2SessionBadge();
}
const item =reviewQueue[reviewIndex];
if (!item) return;
TeleCore.ActiveRecall.applySm2Schedule(item,rating,Date.now());
if (rating ==='again') reviewQueue.push(item);
chrome.runtime.sendMessage({
type:'RECORD_LEARNING_OUTCOME',
isCorrect:rating !=='again' && rating !=='hard',
skill:'vocab',
source:'sm2',
wordItem:item
});
await TeleCore.Storage.safeStorageSet({vocabList });
await logDailyStudyActivity();
chrome.runtime.sendMessage({type:'REFRESH_BADGE' });
reviewIndex++;
renderKpisAndCounts();
renderCurrent3dCard();
}
let fcSuppressNextFlipClick = false;
let fcSwipeAnimating = false;

function resetCardSwipeTransform() {
  fc3dCard.classList.remove('is-swiping');
  fc3dCard.style.transform = '';
  fc3dCard.style.opacity = '';
  if (fcSwipeHintBadge) {
    fcSwipeHintBadge.classList.add('hidden');
    fcSwipeHintBadge.classList.remove('is-next', 'is-prev');
  }
}

function navigate3dCard(delta, fromDragDx = 0) {
  if (!reviewQueue.length || fcSwipeAnimating) return;
  if (delta < 0) {
    if (reviewIndex <= 0) {
      // Đàn hồi (spring-back) khi đang ở thẻ đầu tiên
      fc3dCard.classList.remove('is-swiping');
      fc3dCard.classList.add('is-swipe-animating');
      fc3dCard.style.transform = 'translate3d(22px, 0, 0)';
      setTimeout(() => {
        fc3dCard.style.transform = '';
        setTimeout(() => fc3dCard.classList.remove('is-swipe-animating'), 220);
      }, 110);
      return;
    }
  }

  fcSwipeAnimating = true;
  const exitDir = delta > 0 ? -1 : 1;
  fc3dCard.classList.remove('is-swiping');
  fc3dCard.classList.add('is-swipe-animating');
  if (fcSwipeHintBadge) fcSwipeHintBadge.classList.add('hidden');
  fc3dCard.style.transform = `translate3d(${exitDir * 140}px, 0, 0) rotate(${exitDir * 3.2}deg)`;
  fc3dCard.style.opacity = '0';

  setTimeout(() => {
    if (delta > 0) {
      if (reviewIndex >= reviewQueue.length) {
        reviewIndex = 0;
      } else if (reviewIndex === reviewQueue.length - 1) {
        reviewIndex = 0;
      } else {
        reviewIndex += 1;
      }
    } else {
      reviewIndex = Math.max(0, reviewIndex - 1);
    }

    fc3dCard.classList.remove('is-swipe-animating');
    renderCurrent3dCard();
    fc3dCard.style.transform = `translate3d(${-exitDir * 95}px, 0, 0)`;
    fc3dCard.style.opacity = '0';
    void fc3dCard.offsetWidth;
    fc3dCard.classList.add('is-swipe-animating');
    fc3dCard.style.transform = '';
    fc3dCard.style.opacity = '';
    setTimeout(() => {
      fc3dCard.classList.remove('is-swipe-animating');
      fcSwipeAnimating = false;
    }, 225);
  }, 165);
}

fcPrevCardBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  navigate3dCard(-1);
});

fcNextCardBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  navigate3dCard(1);
});

(() => {
  let activePointerId = null;
  let startX = 0;
  let startY = 0;
  let startTs = 0;
  let lastDx = 0;
  let lastDy = 0;
  let horizLocked = false;
  let vertCanceled = false;

  fc3dCard?.addEventListener('pointerdown', (e) => {
    if (fcSwipeAnimating || !reviewQueue.length) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('button, a, input, select, textarea')) return;
    activePointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    startTs = Date.now();
    lastDx = 0;
    lastDy = 0;
    horizLocked = false;
    vertCanceled = false;
  });

  fc3dCard?.addEventListener('pointermove', (e) => {
    if (activePointerId === null || e.pointerId !== activePointerId || vertCanceled) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    lastDx = dx;
    lastDy = dy;

    if (!horizLocked) {
      if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) {
        vertCanceled = true;
        activePointerId = null;
        resetCardSwipeTransform();
        return;
      }
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        horizLocked = true;
        fcSuppressNextFlipClick = true;
        fc3dCard.classList.remove('is-swipe-animating');
        fc3dCard.classList.add('is-swiping');
        try { fc3dCard.setPointerCapture(e.pointerId); } catch {}
      }
    }

    if (horizLocked) {
      const dampedDx = (reviewIndex <= 0 && dx > 0) ? dx * 0.34 : dx;
      const rot = Math.max(-8, Math.min(8, dampedDx * 0.03));
      const opac = Math.max(0.52, 1 - Math.abs(dampedDx) / 520);
      fc3dCard.style.transform = `translate3d(${dampedDx.toFixed(1)}px, 0, 0) rotate(${rot.toFixed(2)}deg)`;
      fc3dCard.style.opacity = opac.toFixed(3);

      if (fcSwipeHintBadge) {
        if (Math.abs(dx) >= 28) {
          fcSwipeHintBadge.classList.remove('hidden');
          if (dx < 0) {
            fcSwipeHintBadge.textContent = reviewIndex >= reviewQueue.length - 1 ? 'Quay vòng Thẻ 1 →' : 'Thẻ tiếp theo →';
            fcSwipeHintBadge.classList.add('is-next');
            fcSwipeHintBadge.classList.remove('is-prev');
          } else {
            fcSwipeHintBadge.textContent = reviewIndex > 0 ? '← Thẻ trước' : 'Đang ở Thẻ 1';
            fcSwipeHintBadge.classList.add('is-prev');
            fcSwipeHintBadge.classList.remove('is-next');
          }
        } else {
          fcSwipeHintBadge.classList.add('hidden');
        }
      }
    }
  });

  const finishPointerGesture = (e, canceled = false) => {
    if (activePointerId === null || (e && e.pointerId !== activePointerId)) return;
    try { if (fc3dCard.hasPointerCapture?.(activePointerId)) fc3dCard.releasePointerCapture(activePointerId); } catch {}
    const dx = lastDx;
    const dy = lastDy;
    const dt = Math.max(16, Date.now() - startTs);
    const vx = dx / dt;
    const wasHoriz = horizLocked;
    activePointerId = null;
    horizLocked = false;

    if (Math.abs(dx) >= 8 || Math.abs(dy) >= 8) {
      fcSuppressNextFlipClick = true;
      setTimeout(() => { fcSuppressNextFlipClick = false; }, 120);
    }

    if (canceled || !wasHoriz) {
      resetCardSwipeTransform();
      return;
    }

    const passedThreshold = Math.abs(dx) >= 65 || (Math.abs(dx) >= 34 && Math.abs(vx) >= 0.48);
    if (passedThreshold && dx < 0) {
      navigate3dCard(1, dx);
    } else if (passedThreshold && dx > 0 && reviewIndex > 0) {
      navigate3dCard(-1, dx);
    } else {
      fc3dCard.classList.remove('is-swiping');
      fc3dCard.classList.add('is-swipe-animating');
      resetCardSwipeTransform();
      setTimeout(() => fc3dCard.classList.remove('is-swipe-animating'), 225);
    }
  };

  fc3dCard?.addEventListener('pointerup', (e) => finishPointerGesture(e, false));
  fc3dCard?.addEventListener('pointercancel', (e) => finishPointerGesture(e, true));
})();

fc3dCard.addEventListener('click',(e) => {
  if (fcSuppressNextFlipClick) {
    fcSuppressNextFlipClick = false;
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  if (!e.target.closest('button')) fc3dCard.classList.toggle('flipped');
});
fcSpeakFrontBtn.addEventListener('click',(e) => {e.stopPropagation();if (reviewQueue[reviewIndex]) speakText(reviewQueue[reviewIndex].word);});
fcSpeakBackBtn.addEventListener('click',(e) => {e.stopPropagation();if (reviewQueue[reviewIndex]) speakText(reviewQueue[reviewIndex].word);});
sm2RateBtns.forEach((btn) => btn.addEventListener('click',() => submitSm2Rating(btn.dataset.rating)));
function startQuizSession() {
const filteredForQuiz =getFilteredVocab();
const pool =filteredForQuiz.length > 0 ? filteredForQuiz :(vocabClearedIntentionally ? [] :getStarterPhrasesForActiveLang());
const questions =[...pool].sort(() => Math.random() - 0.5).slice(0,10);
let qIdx =0;
let score =0;
const renderQ =() => {
quizScoreBadge.textContent =`Câu ${Math.min(qIdx + 1, questions.length)}/${questions.length} • Điểm: ${score}`;
quizCardMount.replaceChildren();
if (qIdx >=questions.length) {
quizCardMount.appendChild(
el('div',{className:'empty-state-box' },[
el('h3',{style:'color:var(--emerald);font-size:20px;margin-bottom:8px;',text:`🎉 Kết quả: ${score} / ${questions.length} câu chính xác!` }),
el('button',{className:'emerald-action-btn',type:'button',text:'Làm lượt mới',onClick:startQuizSession })
])
);
return;
}
const cur =questions[qIdx];
if (currentQuizMode ==='mcq') {
const distractors =getStarterPhrasesForActiveLang().concat(getScopedVocabList())
.filter((v) => v.word !==cur.word && v.translation !==cur.translation)
.slice(0,3)
.map((v) => v.translation);
const opts =[cur.translation,...distractors].sort(() => Math.random() - 0.5);
quizCardMount.appendChild(el('h3',{style:'font-size:24px;margin-bottom:10px;',text:cur.word }));
opts.forEach((opt) => {
quizCardMount.appendChild(
el('button',{
type:'button',
className:'quiz-opt-btn',
text:opt,
onClick:(ev) => {
const ok =opt ===cur.translation;
ev.currentTarget.classList.add(ok ? 'correct' :'wrong');
if (ok) {score++;triggerMascotReaction('wave',2000);}
setTimeout(() => {qIdx++;renderQ();},650);
}
})
);
});
} else {
const masked =TeleCore.ActiveRecall.maskTargetInContext(cur.context,cur.word) || `Điền cụm từ nghĩa «${cur.translation}»: _______`;
const inp =el('input',{className:'form-control',placeholder:'Nhập cụm từ còn thiếu...' });
const fb =el('div',{className:'feedback-line' });
const btn =el('button',{
type:'button',
className:'emerald-action-btn',
text:'Kiểm tra',
onClick:() => {
const ok =TeleCore.ActiveRecall.checkRecallAnswer(cur.word,inp.value).exact;
fb.style.color =ok ? '#16A34A' :'#DC2626';
fb.textContent =ok ? `✓ Chính xác: ${cur.word}` :`✕ Đáp án: ${cur.word}`;
if (ok) score++;
setTimeout(() => {qIdx++;renderQ();},800);
}
});
quizCardMount.append(el('div',{style:'font-size:18px;font-weight:800;margin-bottom:8px;',text:masked }),inp,btn,fb);
inp.focus();
}
};
renderQ();
}
quizTabs.forEach((t) => {
t.addEventListener('click',() => {
quizTabs.forEach((x) => x.classList.remove('active'));
t.classList.add('active');
currentQuizMode =t.dataset.qmode;
startQuizSession();
});
});
function ensureTypingStudioMounted() {
if (!typingStudioMount || !TeleCore.TypingStudio) return;
if (!typingController) {
typingController =TeleCore.TypingStudio.createTypingStudioController({
getVocabList:() => vocabList,
getUserProfile:() => userProfile,
getDeskConfig:() => deskConfig,
onRewardEarned:async ({xpEarned,wpm,acc }) => {
userProfile =TeleCore.Adaptive.awardXp(userProfile,xpEarned || 20);
userProfile.skillRadar =userProfile.skillRadar || {};
userProfile.skillRadar.reflex =Math.min(100,Math.round((userProfile.skillRadar.reflex || 42) + (wpm >=45 ? 3 :1.5)));
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
await logDailyStudyActivity();
if (acc >=90) {
chrome.runtime.sendMessage({type:'RECORD_LEARNING_OUTCOME',isCorrect:true,skill:'reflex',source:'typing_studio' });
}
}
});
typingController.mount(typingStudioMount);
}
typingController.focusInput();
}
function ensureWorldAtlasMounted() {
if (!worldAtlasMount || !TeleCore.WorldAtlas) return;
if (!worldAtlasController) {
worldAtlasController =TeleCore.WorldAtlas.createWorldAtlasController({
speakText,
getActiveLanguage: () => getActiveLang(),
onApplyWallpaper:async (imageUrl) => {
const safe =TeleCore.Schema.sanitizeHttpsUrl(imageUrl);
if (!safe) return;
deskConfig.customWallpaperSource ='url';
deskConfig.customWallpaperUrl =safe;
await TeleCore.Storage.safeStorageSet({deskCustomization:deskConfig });
await applyFullThemeAndDesk(true);
},
onPinPolaroid:async ({imageUrl,caption,locationTag }) => {
const safe =TeleCore.Schema.sanitizeHttpsUrl(imageUrl);
if (!safe) return;
deskConfig.polaroidData ={
...(deskConfig.polaroidData || {}),
idbKey:'',
imageUrl:safe,
caption:caption || 'Scenic Memory',
locationTag:locationTag || 'World Atlas',
pinnedDate:getIsoDateStr()
};
deskConfig.widgetsVisible ={...(deskConfig.widgetsVisible || {}),polaroid:true };
await TeleCore.Storage.safeStorageSet({deskCustomization:deskConfig });
renderDeskWidgetsBar();
},
onSaveVocabWord:async (wordObj) => {
const curLang = getActiveLang();
const exists = getScopedVocabList().some((v) => v.word.toLowerCase() === wordObj.word.toLowerCase());
if (!exists) {
vocabList.unshift({
id:`atlas_${curLang}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
deckId:`world_atlas_${curLang}`,
deckName:`World Scenic Atlas (${getActiveLangMeta().shortNameVi})`,
lang: curLang,
studyLanguage: curLang,
word:wordObj.word,
translation:wordObj.translation,
allMeanings:wordObj.translation,
phonetic:wordObj.phonetic || '',
grammarTag:wordObj.grammarTag || 'Vocabulary',
cefrLevel:wordObj.cefrLevel || 'B1',
context:wordObj.context || wordObj.word,
sourceType:'web',
mastered:false,
reviewCount:0,
interval:0,
easeFactor:2.5,
nextReviewAt:0,
createdAt:new Date().toISOString()
});
vocabClearedIntentionally =false;
await TeleCore.Storage.safeStorageSet({vocabList,vocabClearedIntentionally:false });
await logDailyStudyActivity();
renderKpisAndCounts();
}
}
});
worldAtlasController.mount(worldAtlasMount);
} else {
worldAtlasController.invalidateMap?.();
}
}
function ensureMySpaceMounted() {
if (!mySpaceMount || !TeleCore.DeskCustomizer) return;
if (!mySpaceController) {
mySpaceController =TeleCore.DeskCustomizer.createMySpaceStudioController({
getDeskConfig:() => deskConfig,
getSubConfig:() => subConfig,
getUserProfile:() => userProfile,
onUpdateDesk:async (nextDesk,opts =false) => {
const withTrans =typeof opts ==='boolean' ? opts :Boolean(opts?.withTransition);
deskConfig =TeleCore.Schema.ensureValidDesk(nextDesk);
dailySession.targetMinutes =Number(deskConfig.sessionGoalMins) || 12;
await TeleCore.Storage.safeStorageSet({deskCustomization:deskConfig,dailyStudySession:dailySession });
await applyFullThemeAndDesk(withTrans);
renderTimerBadge();
},
onUpdateSubConfig:async (nextSub) => {
subConfig =TeleCore.Schema.ensureValidSubtitleConfig(nextSub);
await TeleCore.Storage.safeStorageSet({subtitleStyleConfig:subConfig });
}
});
mySpaceController.mount(mySpaceMount);
} else {
mySpaceController.render();
}
}
function renderStructuresView() {
const structItems = getScopedVocabList().filter((v) => v.word.includes(' ') || /[…〜]/.test(v.word) || /structure|cấu trúc|idiom|thành ngữ|collocation/i.test(String(v.grammarTag || '')));
savedStructuresGrid.replaceChildren();
if (!structItems.length) {
savedStructuresGrid.appendChild(el('div',{className:'empty-state-box',text:'Chưa có cụm đa từ nào được lưu.' }));
return;
}
structItems.forEach((it) => savedStructuresGrid.appendChild(createVocabCardDom(it)));
}
function runSentenceLab(forceAI =false) {
const text =structAnalyzerInput?.value.trim();
if (!text) return;
structAnalyzerOutput?.classList.remove('hidden');
structAnalyzerOutput?.replaceChildren(el('div',{text:'⏳ Đang phân tích cấu trúc câu...' }));
chrome.runtime.sendMessage({type:'ANALYZE_GRAMMAR_STRUCTURE',text,context:text,forceAI },(resp) => {
if (chrome.runtime.lastError || !resp?.ok) {
structAnalyzerOutput?.replaceChildren(el('div',{style:'color:#DC2626;',text:resp?.error || 'Lỗi phân tích.' }));
return;
}
structAnalyzerOutput?.replaceChildren(...[
el('div',{style:'font-size:16px;font-weight:800;color:var(--emerald);',text:`Dịch: “${resp.translated}”` }),
el('div',{style:'font-weight:700;',text:`📐 ${resp.sentenceType}` }),
el('ul',{style:'padding-left:18px;' },(resp.grammarNotes || []).map((n) => el('li',{text:n }))),
resp.aiExplanation ? el('div',{style:'white-space:pre-wrap;margin-top:8px;',text:resp.aiExplanation }) :null
].filter(Boolean));
});
}
runStructAnalyzeBtn?.addEventListener('click',() => runSentenceLab(false));
runStructAiBtn?.addEventListener('click',() => runSentenceLab(true));
function ensureBilingualReaderMounted() {
if (!bilingualReaderMount || !TeleCore.BilingualReader) return;
if (!bilingualReaderController) {
bilingualReaderController =TeleCore.BilingualReader.createBilingualReaderController({
getUserProfile:() => userProfile,
speakText,
onWordClickLookup:({word,context }) => {
openCornerLookupWithWord(word,context || '',false);
}
});
bilingualReaderController.mount(bilingualReaderMount);
} else {
bilingualReaderController.render();
}
}
function renderCornerLookupHistory() {
if (!cornerLookupHistory) return;
cornerLookupHistory.replaceChildren();
lookupHistory.slice(0,5).forEach((term) => {
cornerLookupHistory.appendChild(
el('button',{
type:'button',
className:'tele-cl-hist-chip',
text:term,
onClick:() => openCornerLookupWithWord(term,'',false)
})
);
});
}
async function executeCornerLookup(rawWord,contextStr ='',autoExpandDeep =false) {
const clean =String(rawWord || '').trim().replace(/\s+/g,' ');
if (!clean || !cornerLookupResultMount) return;
cornerLookupInput.value =clean;
lookupHistory =[clean,...lookupHistory.filter((x) => x.toLowerCase() !==clean.toLowerCase())].slice(0,8);
TeleCore.Storage.safeStorageSet({manualLookupHistory:lookupHistory });
renderCornerLookupHistory();
cornerLookupResultMount.replaceChildren(
el('div',{style:'color:var(--muted);font-size:12.5px;padding:8px 0;',text:`⏳ Đang tra từ «${clean}»...` })
);
const chosenTl =cornerTargetLangSelect?.value || 'vi';
const resp =await new Promise((resolve) => {
chrome.runtime.sendMessage({type:'TRANSLATE_TEXT',text:clean,context:contextStr || clean,targetLang:chosenTl },resolve);
});
if (!resp?.ok) {
cornerLookupResultMount.replaceChildren(
el('div',{style:'color:#EF4444;font-size:12.5px;',text:`⚠️ ${resp?.error || 'Không thể kết nối bộ dịch.'}` })
);
return;
}
const lookupWordLang = TeleCore.DeepDict?.detectWordLanguage?.(clean, getActiveLang()) || getActiveLang();
const existingCard = vocabList.find((v) => (v.lang || 'en') === lookupWordLang && v.word.toLowerCase() === clean.toLowerCase());
const ipaTxt =resp.phonetic ? (resp.phonetic.startsWith('/') ? resp.phonetic :`/${resp.phonetic}/`) :'';
const groupsBox =el('div',{style:'display:flex;flex-direction:column;gap:4px;' });
(resp.rankedGroups || []).slice(0,3).forEach((g) => {
groupsBox.appendChild(
el('div',{style:'font-size:12.4px;color:var(--text-soft);' },[
el('strong',{style:'color:var(--emerald);',text:`[${g.pos || 'Nghĩa'}] ` }),
el('span',{text:(g.meanings || []).join(', ') })
])
);
});
let deepOpen =false;
let cachedDeep =null;
const deepMount =el('div',{className:'hidden' });
const seeMoreBtn =el('button',{
type:'button',
className:'tele-see-more-toggle',
text:'▾ Xem thêm (Cấp độ, Loại từ, Ví dụ, Cụm từ, Đồng nghĩa & Lỗi sai)'
});
const toggleDeep =async () => {
deepOpen =!deepOpen;
seeMoreBtn.textContent =deepOpen
? '▴ Thu gọn phân tích chi tiết'
:'▾ Xem thêm (Cấp độ, Loại từ, Ví dụ, Cụm từ, Đồng nghĩa & Lỗi sai)';
deepMount.classList.toggle('hidden',!deepOpen);
if (!deepOpen) return;
if (!cachedDeep) {
deepMount.replaceChildren(
el('div',{style:'color:var(--muted);font-size:12px;padding:6px 0;',text:'⏳ Đang tổng hợp Ví dụ song ngữ, Collocations, Đồng nghĩa & Lỗi sai phổ biến...' })
);
cachedDeep =await new Promise((resolve) => {
chrome.runtime.sendMessage({type:'DEEP_WORD_LOOKUP',text:clean,context:contextStr || clean,targetLang:chosenTl },resolve);
});
}
if (!cachedDeep?.ok) {
deepMount.replaceChildren(
el('div',{style:'color:#EF4444;font-size:12px;',text:cachedDeep?.error || 'Không tải được chi tiết.' })
);
return;
}
if (TeleCore.DeepDict?.createDeepDetailDom) {
const dom =TeleCore.DeepDict.createDeepDetailDom(cachedDeep,{
onSpeak:(txt, langHint = '') => speakText(txt, null, langHint || lookupWordLang),
onLookupWord:(w) => executeCornerLookup(w,'',true)
});
deepMount.replaceChildren(dom);
}
};
seeMoreBtn.addEventListener('click',toggleDeep);
const saveLookupBtn =el('button',{
type:'button',
className:'emerald-action-btn',
style:'width:100%;margin-top:4px;',
text:existingCard ? '✓ Đã có trong Kho Thẻ (Cập nhật)' :'+ Lưu vào Kho Thẻ SM-2',
onClick:async () => {
vocabList = vocabList.filter((v) => !((v.lang || 'en') === lookupWordLang && v.word.toLowerCase() === clean.toLowerCase()));
vocabList.unshift({
id:existingCard?.id || `lk_${lookupWordLang}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
deckId:existingCard?.deckId || `manual_lookup_${lookupWordLang}`,
deckName:existingCard?.deckName || `Tra từ & Đọc sách (${lookupWordLang.toUpperCase()})`,
lang: lookupWordLang,
studyLanguage: lookupWordLang,
word:clean,
translation:resp.translatedText || clean,
allMeanings:(resp.rankedGroups || []).map((g) => `${g.pos}: ${(g.meanings || []).join(', ')}`).join(' • ') || resp.translatedText,
phonetic:resp.phonetic || '',
grammarTag:resp.grammarTag || 'Vocabulary',
cefrLevel:resp.cefrLevel || 'B1',
nuanceNote:resp.nuanceNote || '',
context:contextStr && contextStr !==clean ? contextStr :(cachedDeep?.examples?.[0]?.en || clean),
contextTranslation:resp.contextTranslated || (cachedDeep?.examples?.[0]?.vi || ''),
sourceType:currentNav ==='books' ? 'web' :'manual',
mastered:false,
reviewCount:existingCard?.reviewCount || 0,
interval:existingCard?.interval || 0,
easeFactor:existingCard?.easeFactor || 2.5,
nextReviewAt:existingCard?.nextReviewAt || 0,
createdAt:existingCard?.createdAt || new Date().toISOString()
});
await TeleCore.Storage.safeStorageSet({vocabList });
await logDailyStudyActivity();
renderKpisAndCounts();
saveLookupBtn.textContent ='✓ Đã lưu vào Kho Thẻ SM-2!';
}
});
cornerLookupResultMount.replaceChildren(...[
el('div',{className:'tele-cl-word-head' },[
el('div',{},[
el('span',{className:'tele-cl-word-main',text:clean }),
ipaTxt ? el('span',{className:'tele-cl-ipa',text:ipaTxt }) :null
]),
el('div',{style:'display:flex;gap:6px;align-items:center;' },[
el('span',{className:'pill-badge emerald',text:resp.pos || resp.grammarTag || 'Vocabulary' }),
el('span',{className:'pill-badge teal',text:`${resp.cefrLevel || 'B1'}` }),
el('button',{type:'button',className:'outline-action-btn',style:'height:30px;padding:0 9px;',text:'🔊 Nghe',onClick:() => speakText(clean,0.94) })
])
]),
el('div',{className:'tele-cl-meaning-big',text:`→ ${resp.translatedText || clean}` }),
groupsBox.childNodes.length > 0 ? groupsBox :null,
seeMoreBtn,
deepMount,
saveLookupBtn
].filter(Boolean));
if (autoExpandDeep) {
toggleDeep();
}
}
let __positionCornerLookupDrawer = () => {};
let __resetCornerDrawerCustomDrag = () => {};

function openCornerLookupWithWord(word = '', context = '', autoExpandDeep = false) {
  if (!cornerLookupDrawer) return;
  __resetCornerDrawerCustomDrag();
  if (cornerLookupDrawer.classList.contains('hidden')) TeleCore.StudioSfx?.playPopBubble?.();
  if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(cornerLookupDrawer); else cornerLookupDrawer.classList.remove('hidden');
  requestAnimationFrame(() => __positionCornerLookupDrawer());
  if (word) {
    executeCornerLookup(word, context, autoExpandDeep);
  } else {
    renderCornerLookupHistory();
    setTimeout(() => cornerLookupInput?.focus(), 20);
  }
}

// Item 10 (Upgraded): Independent Fixed Coordinates for FAB & Drawer — Zero Corner Trap & 100% Viewport Clamped
(() => {
  const cornerRoot = document.getElementById('cornerLookupWidget');
  if (!cornerRoot || !cornerLookupFab || !cornerLookupDrawer) return;

  let suppressNextFabClick = false;
  let dragState = null;
  let drawerDragState = null;
  let drawerCustomPos = null; // { left, top } when user drags .tele-cl-head directly

  function getSafeViewportBox() {
    const vv = window.visualViewport;
    const vw = Math.max(300, Math.round(vv ? vv.width : (window.innerWidth || 1280)));
    const vh = Math.max(300, Math.round(vv ? vv.height : (window.innerHeight || 800)));
    const isMobileBar = (window.innerWidth || vw) <= 900;
    const bottomSafe = isMobileBar ? 78 : 16;
    return { vw, vh, isMobileBar, bottomSafe };
  }

  function positionCornerLookupDrawer() {
    if (!cornerLookupDrawer || cornerLookupDrawer.classList.contains('hidden')) return;
    const { vw, vh, isMobileBar, bottomSafe } = getSafeViewportBox();
    const sideMargin = isMobileBar ? 10 : 14;
    const maxAllowedH = Math.max(220, Math.min(560, vh - bottomSafe - 24));
    cornerLookupDrawer.style.maxHeight = `${maxAllowedH}px`;

    const dRect = cornerLookupDrawer.getBoundingClientRect();
    const dw = Math.min(vw - sideMargin * 2, Math.max(280, dRect.width || Math.min(440, vw - sideMargin * 2)));
    const dh = Math.min(maxAllowedH, Math.max(132, dRect.height || 180));

    let targetLeft;
    let targetTop;

    if (drawerCustomPos && Number.isFinite(drawerCustomPos.left) && Number.isFinite(drawerCustomPos.top)) {
      targetLeft = drawerCustomPos.left;
      targetTop = drawerCustomPos.top;
    } else {
      const fRect = cornerLookupFab.getBoundingClientRect();
      const fabCenterX = fRect.left + fRect.width / 2;
      const fabCenterY = fRect.top + fRect.height / 2;

      targetLeft = fabCenterX >= vw * 0.5 ? (fRect.right - dw) : fRect.left;
      if (fabCenterY >= vh * 0.48) {
        targetTop = fRect.top - dh - 10;
        if (targetTop < 12) {
          targetTop = Math.min(vh - dh - bottomSafe, Math.max(12, fRect.bottom + 10));
        }
      } else {
        targetTop = fRect.bottom + 10;
        if (targetTop + dh > vh - bottomSafe) {
          targetTop = Math.max(12, fRect.top - dh - 10);
        }
      }
    }

    const clampedLeft = Math.max(sideMargin, Math.min(vw - dw - sideMargin, Math.round(targetLeft)));
    const clampedTop = Math.max(12, Math.min(Math.max(12, vh - dh - bottomSafe), Math.round(targetTop)));

    cornerLookupDrawer.style.left = `${clampedLeft}px`;
    cornerLookupDrawer.style.top = `${clampedTop}px`;
    cornerLookupDrawer.style.right = 'auto';
    cornerLookupDrawer.style.bottom = 'auto';

    if (drawerCustomPos) {
      drawerCustomPos = { left: clampedLeft, top: clampedTop };
    }
  }

  __positionCornerLookupDrawer = positionCornerLookupDrawer;
  __resetCornerDrawerCustomDrag = () => { drawerCustomPos = null; };

  function applyStudioFabPosition(xPct, yPct) {
    if (!Number.isFinite(xPct) || !Number.isFinite(yPct)) return;
    const { vw, vh, bottomSafe } = getSafeViewportBox();
    const rect = cornerLookupFab.getBoundingClientRect();
    const fw = Math.max(146, Math.ceil(cornerLookupFab.offsetWidth || rect.width || 148));
    const fh = Math.max(44, Math.ceil(cornerLookupFab.offsetHeight || rect.height || 46));
    let px = (xPct / 100) * vw;
    let py = (yPct / 100) * vh;
    px = Math.max(12, Math.min(vw - fw - 16, px));
    py = Math.max(12, Math.min(Math.max(12, vh - fh - bottomSafe), py));
    cornerRoot.classList.add('is-custom-dragged');
    cornerRoot.classList.toggle('quadrant-left', px < vw * 0.48);
    cornerRoot.classList.toggle('quadrant-top', py < vh * 0.45);
    cornerRoot.style.left = `${Math.round(px)}px`;
    cornerRoot.style.top = `${Math.round(py)}px`;
    if (!cornerLookupDrawer.classList.contains('hidden')) {
      positionCornerLookupDrawer();
    }
  }

  try {
    const savedPos = JSON.parse(localStorage.getItem('teleStudioLookupFabPosV1') || 'null');
    if (
      savedPos &&
      typeof savedPos.xPct === 'number' &&
      typeof savedPos.yPct === 'number' &&
      Number.isFinite(savedPos.xPct) &&
      Number.isFinite(savedPos.yPct)
    ) {
      requestAnimationFrame(() => applyStudioFabPosition(savedPos.xPct, savedPos.yPct));
    }
  } catch {}

  const handleViewportChange = () => {
    if (cornerRoot.classList.contains('is-custom-dragged')) {
      try {
        const savedPos = JSON.parse(localStorage.getItem('teleStudioLookupFabPosV1') || 'null');
        if (savedPos) applyStudioFabPosition(savedPos.xPct, savedPos.yPct);
      } catch {}
    }
    positionCornerLookupDrawer();
  };

  window.addEventListener('resize', handleViewportChange, { passive: true });
  window.visualViewport?.addEventListener?.('resize', handleViewportChange, { passive: true });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      if (!cornerLookupDrawer.classList.contains('hidden')) {
        positionCornerLookupDrawer();
      }
    });
    ro.observe(cornerLookupDrawer);
  }

  // Draggable Drawer Header (.tele-cl-head)
  const drawerHead = cornerLookupDrawer.querySelector('.tele-cl-head');
  if (drawerHead) {
    drawerHead.addEventListener('pointerdown', (ev) => {
      if (ev.button !== undefined && ev.button !== 0) return;
      if (ev.target?.closest?.('button, select, option, input, textarea, a')) return;
      const dRect = cornerLookupDrawer.getBoundingClientRect();
      drawerDragState = {
        pointerId: ev.pointerId,
        startX: ev.clientX,
        startY: ev.clientY,
        origLeft: dRect.left,
        origTop: dRect.top,
        moved: false
      };
      try { drawerHead.setPointerCapture(ev.pointerId); } catch {}
    });

    drawerHead.addEventListener('pointermove', (ev) => {
      if (!drawerDragState || ev.pointerId !== drawerDragState.pointerId) return;
      const dx = ev.clientX - drawerDragState.startX;
      const dy = ev.clientY - drawerDragState.startY;
      if (!drawerDragState.moved && Math.hypot(dx, dy) < 8) return;
      drawerDragState.moved = true;
      ev.preventDefault();
      drawerCustomPos = {
        left: drawerDragState.origLeft + dx,
        top: drawerDragState.origTop + dy
      };
      positionCornerLookupDrawer();
    });

    const endDrawerDrag = (ev) => {
      if (!drawerDragState || (ev.pointerId !== undefined && ev.pointerId !== drawerDragState.pointerId)) return;
      drawerDragState = null;
    };
    drawerHead.addEventListener('pointerup', endDrawerDrag);
    drawerHead.addEventListener('pointercancel', endDrawerDrag);
  }

  // Draggable FAB (8px threshold so normal clicks never misfire)
  cornerLookupFab.addEventListener('pointerdown', (ev) => {
    if (ev.button !== undefined && ev.button !== 0) return;
    const r = cornerLookupFab.getBoundingClientRect();
    dragState = {
      pointerId: ev.pointerId,
      startX: ev.clientX,
      startY: ev.clientY,
      origLeft: r.left,
      origTop: r.top,
      lastX: ev.clientX,
      moved: false,
      rafId: 0
    };
  });

  cornerLookupFab.addEventListener('pointermove', (ev) => {
    if (!dragState || ev.pointerId !== dragState.pointerId) return;
    const dx = ev.clientX - dragState.startX;
    const dy = ev.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) < 8) return;
    if (!dragState.moved) {
      dragState.moved = true;
      suppressNextFabClick = true;
      try { cornerLookupFab.setPointerCapture(ev.pointerId); } catch {}
    }
    ev.preventDefault();
    const vx = ev.clientX - dragState.lastX;
    dragState.lastX = ev.clientX;
    if (cornerLookupMascotMount) {
      TeleCore.Mascot?.setDragVelocityTilt?.(cornerLookupMascotMount, vx);
    }
    const nextLeft = dragState.origLeft + dx;
    const nextTop = dragState.origTop + dy;
    if (dragState.rafId) cancelAnimationFrame(dragState.rafId);
    dragState.rafId = requestAnimationFrame(() => {
      const { vw, vh } = getSafeViewportBox();
      applyStudioFabPosition((nextLeft / vw) * 100, (nextTop / vh) * 100);
    });
  });

  const finishDrag = (ev) => {
    if (!dragState || (ev.pointerId !== undefined && ev.pointerId !== dragState.pointerId)) return;
    if (dragState.rafId) cancelAnimationFrame(dragState.rafId);
    if (cornerLookupMascotMount) {
      TeleCore.Mascot?.setDragVelocityTilt?.(cornerLookupMascotMount, 0);
    }
    if (dragState.moved) {
      const { vw, vh } = getSafeViewportBox();
      const r = cornerLookupFab.getBoundingClientRect();
      let finalLeft = r.left;
      if (finalLeft < 28) finalLeft = 14;
      else if (vw - r.right < 28) finalLeft = vw - r.width - 14;
      const xPct = (finalLeft / vw) * 100;
      const yPct = (r.top / vh) * 100;
      applyStudioFabPosition(xPct, yPct);
      try {
        localStorage.setItem('teleStudioLookupFabPosV1', JSON.stringify({ xPct, yPct }));
      } catch {}
      setTimeout(() => { suppressNextFabClick = false; }, 60);
    }
    dragState = null;
  };
  cornerLookupFab.addEventListener('pointerup', finishDrag);
  cornerLookupFab.addEventListener('pointercancel', finishDrag);

  cornerLookupFab.addEventListener('click', (ev) => {
    if (suppressNextFabClick) {
      ev.preventDefault();
      ev.stopPropagation();
      suppressNextFabClick = false;
      return;
    }
    const willHide = !cornerLookupDrawer.classList.contains('hidden');
    if (willHide) {
      if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(cornerLookupDrawer);
      else cornerLookupDrawer.classList.add('hidden');
    } else {
      drawerCustomPos = null;
      TeleCore.StudioSfx?.playPopBubble?.();
      if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(cornerLookupDrawer);
      else cornerLookupDrawer.classList.remove('hidden');
      renderCornerLookupHistory();
      if (!cornerLookupResultMount.childNodes.length && lookupHistory[0]) {
        executeCornerLookup(lookupHistory[0], '', false);
      }
      requestAnimationFrame(() => positionCornerLookupDrawer());
      setTimeout(() => cornerLookupInput?.focus(), 25);
    }
  });

  // Click outside Drawer + FAB closes Drawer cleanly
  document.addEventListener('pointerdown', (ev) => {
    if (cornerLookupDrawer.classList.contains('hidden')) return;
    const t = ev.target;
    if (t && (cornerLookupDrawer.contains(t) || cornerLookupFab.contains(t))) return;
    if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(cornerLookupDrawer); else cornerLookupDrawer.classList.add('hidden');
  });
})();
cornerLookupCloseBtn?.addEventListener('click',() => {
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(cornerLookupDrawer); else cornerLookupDrawer?.classList.add('hidden');
});
cornerLookupBtn?.addEventListener('click',() => {
executeCornerLookup(cornerLookupInput.value,'',true);
});
cornerLookupInput?.addEventListener('keydown',(e) => {
if (e.key ==='Enter') {
e.preventDefault();
executeCornerLookup(cornerLookupInput.value,'',true);
} else if (e.key ==='Escape') {
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(cornerLookupDrawer); else cornerLookupDrawer?.classList.add('hidden');
}
});
function goHomeSmooth() {
switchNav('session');
if (mainContentScroll) {
mainContentScroll.scrollTo({top:0,behavior:'smooth' });
}
}
brandHomeTrigger?.addEventListener('click',(e) => {
e.preventDefault();
goHomeSmooth();
});
brandHomeTrigger?.addEventListener('keydown',(e) => {
if (e.key ==='Enter' || e.key ===' ') {
e.preventDefault();
goHomeSmooth();
}
});
topLogoHomeBtn?.addEventListener('click',goHomeSmooth);
sbLangBtns.forEach((btn) => {
btn.addEventListener('click',() => {
switchStudyLanguageQuick(btn.dataset.slang || 'en');
});
});
toggleVocabPhotosBtn?.addEventListener('click',async () => {
userProfile.showVocabImages =userProfile.showVocabImages ===false;
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
syncLanguageUIControls();
renderVocabDeckGrid();
vocabMasteryController?.refresh?.();
if (currentStageMode ==='review3d') renderCurrent3dCard();
});
document.getElementById('fcBackToWorkbenchBtn')?.addEventListener('click', () => {
  setStageMode('grid');
  renderMainViews();
});
fcCyclePhotoBtn?.addEventListener('click',async (e) => {
e.stopPropagation();
const item =reviewQueue[reviewIndex];
if (!item || !TeleCore.VocabVisuals) return;
photoVariantSeed +=1;
const nextUrl =TeleCore.VocabVisuals.resolveInstantCardImage({...item,imageUrl:'' },photoVariantSeed);
if (!nextUrl) return;
item.imageUrl =nextUrl;
fcFrontPhotoWrap?.classList.remove('hidden');
fcBackPhotoWrap?.classList.remove('hidden');
if (fcFrontPhotoImg) fcFrontPhotoImg.src =nextUrl;
if (fcBackPhotoImg) fcBackPhotoImg.src =nextUrl;
await TeleCore.Storage.safeStorageSet({vocabList });
});

async function saveWordDirectToSm2Deck({ word, phonetic = '', meaning = '', context = '', contextVi = '', cefrLevel = 'B1', lang = '' }) {
  const cleanWord = String(word || '').trim();
  if (!cleanWord) return false;
  const effLang = lang || getActiveLang();
  const exists = vocabList.some((v) => (v.lang || 'en') === effLang && String(v.word || '').toLowerCase() === cleanWord.toLowerCase());
  if (exists) return false;
  const now = Date.now();
  vocabList.unshift({
    id: `vc_${now}_${Math.random().toString(36).slice(2, 7)}`,
    word: cleanWord,
    phonetic: phonetic || '',
    meaning: meaning || 'Từ vựng đã lưu',
    context: context || cleanWord,
    contextVi: contextVi || '',
    cefrLevel: cefrLevel || 'B1',
    grammarTag: 'Dictation & Lookup',
    deck: 'Từ Nghe Chép & Tra Nhanh',
    sourceType: 'web',
    lang: effLang,
    createdAt: now,
    nextReview: now,
    interval: 0,
    repetition: 0,
    efactor: 2.5,
    reviewCount: 0
  });
  userProfile = TeleCore.Adaptive.awardXp(userProfile, 12);
  await TeleCore.Storage.safeStorageSet({ vocabList, vocabClearedIntentionally: false, userLearningProfile: userProfile });
  await logDailyStudyActivity();
  renderKpisAndCounts();
  renderStreakAndXp();
  return true;
}

function syncMistakeBadgesUI() {
  const activeLang = getActiveLang();
  const dictMistakes = dictationController?.getUnresolvedMistakesCount?.(activeLang) || 0;
  const weakCnt = TeleCore.Adaptive?.getTopWeakWords?.(TeleCore.Schema.ensureValidProfile(userProfile), 12)?.length || 0;
  const totalUnresolved = dictMistakes + weakCnt;
  if (navMistakesBadge) {
    navMistakesBadge.textContent = String(totalUnresolved);
    navMistakesBadge.classList.toggle('warn', totalUnresolved > 0);
  }
}

function openCustomStudioModal(titleStr, renderFn) {
  if (!actionModal || !modalBody) return;
  if (typeof modalCleanupHook === 'function') {
    try { modalCleanupHook(); } catch {}
    modalCleanupHook = null;
  }
  modalCardBox?.classList.add('modal-wide');
  modalTitle.textContent = titleStr;
  if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(actionModal); else actionModal.classList.remove('hidden');
  const closeFn = () => {
    if (typeof modalCleanupHook === 'function') {
      try { modalCleanupHook(); } catch {}
      modalCleanupHook = null;
    }
    if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
  };
  const maybeCleanup = renderFn(modalBody, closeFn);
  if (typeof maybeCleanup === 'function') {
    modalCleanupHook = maybeCleanup;
  }
}

let vocabMasteryController = null;
function ensureVocabMasteryMounted(viewType = 'dashboard') {
  const mountNode = document.getElementById('vocabMasteryMount');
  if (!mountNode || !TeleCore.VocabMasteryStudio) return null;
  if (!vocabMasteryController) {
    vocabMasteryController = TeleCore.VocabMasteryStudio.createVocabMasteryController({
      getActiveLang: () => getActiveLang(),
      getScopedVocabList: () => getScopedVocabList(),
      getShowPhotos: () => userProfile?.showVocabImages !== false,
      onTogglePhotos: async () => {
        userProfile.showVocabImages = userProfile.showVocabImages === false;
        await TeleCore.Storage.safeStorageSet({ userLearningProfile: userProfile });
        syncLanguageUIControls();
        renderVocabDeckGrid();
      },
      speakText: (txt, rate = null, langHint = '') => speakText(txt, rate, langHint || getActiveLang()),
      onImportItemsToSm2: async (packId, items, deckLabel) => {
        const enriched = (items || []).map((it) => ({
          ...it,
          deckId: it.deckId || `pack_${packId}`,
          deckName: deckLabel || it.deckName || packId
        }));
        return await handleImportPackBatch(packId, enriched.length, false, enriched);
      },
      onOpenSm2FlipReview: (pool) => {
        mountNode.classList.add('hidden');
        setStageMode('review3d', Array.isArray(pool) && pool.length > 0 ? pool : null);
      },
      onAwardXp: async (xp) => {
        userProfile = TeleCore.Adaptive.awardXp(userProfile, xp || 6);
        await TeleCore.Storage.safeStorageSet({ userLearningProfile: userProfile });
        await logDailyStudyActivity();
        renderStreakAndXp();
      },
      onSyncKpis: () => {
        renderKpisAndCounts();
      }
    });
    vocabMasteryController.mount(mountNode, { openPackCombiner: viewType === 'packs' });
  } else {
    vocabMasteryController.openView(viewType);
  }
  return vocabMasteryController;
}

function ensureDictationStudioMounted() {
  if (!dictationStudioMount || !TeleCore.DictationStudio) return null;
  if (!dictationController) {
    dictationController = TeleCore.DictationStudio.createDictationStudioController({
      getActiveLang,
      getActiveLangMeta,
      getVocabList: () => vocabList,
      getSavedVideos: () => buildConsolidatedVideos(),
      onSaveWordToSm2: saveWordDirectToSm2Deck,
      onOpenDeepLookup: (word, ctx) => openCornerLookupWithWord(word, ctx, true),
      onAwardXp: async (xp) => {
        userProfile = TeleCore.Adaptive.awardXp(userProfile, xp || 15);
        await TeleCore.Storage.safeStorageSet({ userLearningProfile: userProfile });
        await logDailyStudyActivity();
        renderStreakAndXp();
        triggerMascotReaction?.('celebrate', 'Chính xác! Tai nghe của bạn ngày càng nhạy!');
      },
      onMistakeLogChanged: () => {
        syncMistakeBadgesUI();
        renderPillarSubtabStrip();
        if (currentNav === 'aitutor') renderSmartMistakeClinicV2();
      },
      onOpenModal: openCustomStudioModal
    });
    dictationController.mount(dictationStudioMount);
  } else {
    dictationController.render();
  }
  return dictationController;
}

async function renderSmartMistakeClinicV2() {
  if (!smartMistakeClinicMount) return;
  if (!dictationController && TeleCore.DictationStudio && dictationStudioMount) {
    ensureDictationStudioMounted();
  }
  let dictMistakes = dictationController?.getMistakeLog?.() || [];
  if (dictMistakes.length === 0 && TeleCore.Storage?.safeStorageGet) {
    try {
      const st = await TeleCore.Storage.safeStorageGet(['dictationMistakeLogV1']);
      if (Array.isArray(st?.dictationMistakeLogV1)) dictMistakes = st.dictationMistakeLogV1;
    } catch {}
  }
  const activeLang = getActiveLang();
  const langMistakes = dictMistakes.filter((m) => !m.resolved && (m.lang || 'en') === activeLang);
  const endingCnt = langMistakes.filter((m) => m.category === 'ending_s_ed').length;
  const linkingCnt = langMistakes.filter((m) => m.category === 'linking_prep').length;
  const spellingCnt = langMistakes.filter((m) => m.category !== 'ending_s_ed' && m.category !== 'linking_prep').length;
  const p = TeleCore.Schema.ensureValidProfile(userProfile);
  const sm2WeakCnt = (TeleCore.Adaptive.getTopWeakWords(p, 12) || []).length + (TeleCore.Adaptive.getTopGrammarWeaknesses(p, 6) || []).length;

  syncMistakeBadgesUI();

  smartMistakeClinicMount.replaceChildren(
    el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
      el('div', {}, [
        el('div', { className: 'tele-card-kicker', text: '📓 SỔ LỖI THÔNG MINH 2.0 · PHÂN TÍCH LỖI NGHE CHÉP & SM-2' }),
        el('h3', { style: 'font-size:19px;margin-top:2px;', text: `Phòng Khám Lỗi Cá Nhân (${langMistakes.length + sm2WeakCnt} điểm cần củng cố)` }),
        el('p', { className: 'section-sub', text: 'Tự động bóc tách lỗi thiếu âm đuôi (-s/-ed), nghe nhầm nối âm, chính tả và thẻ SM-2 khó nhớ. Làm đúng 2 lần liên tiếp để xóa dứt điểm lỗi.' })
      ]),
      el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
        el('button', {
          type: 'button',
          className: 'emerald-action-btn',
          text: '⚡ Luyện dứt điểm lỗi sai (3 phút)',
          onClick: async () => {
            switchNav('dictation');
            const ctrl = ensureDictationStudioMounted();
            if (ctrl) await ctrl.startMistakeClinicDrill(activeLang);
          }
        }),
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          text: '🎧 Mở Phòng Nghe Chép',
          onClick: () => switchNav('dictation')
        })
      ])
    ]),
    el('div', { className: 'tele-mc2-buckets' }, [
      el('div', { className: 'tele-mc2-bucket-card' }, [
        el('strong', { text: String(endingCnt) }),
        el('span', { text: '🔤 Âm đuôi (-s / -ed / -ing)' }),
        el('small', { text: 'Lỗi bỏ sót phụ âm cuối khi nghe nhanh' })
      ]),
      el('div', { className: 'tele-mc2-bucket-card' }, [
        el('strong', { text: String(linkingCnt) }),
        el('span', { text: '🔗 Nối âm & Giới từ ngắn' }),
        el('small', { text: 'Mạo từ a/an/the, giới từ in/on/to, viết tắt' })
      ]),
      el('div', { className: 'tele-mc2-bucket-card' }, [
        el('strong', { text: String(spellingCnt) }),
        el('span', { text: '✍️ Chính tả & Mặt chữ mới' }),
        el('small', { text: 'Từ vựng gõ lệch ký tự trong bài Nghe chép' })
      ]),
      el('div', { className: 'tele-mc2-bucket-card' }, [
        el('strong', { text: String(sm2WeakCnt) }),
        el('span', { text: '📐 Thẻ SM-2 & Ngữ pháp yếu' }),
        el('small', { text: 'Thẻ bấm Chưa nhớ & lỗi cấu trúc viết câu' })
      ])
    ]),
    langMistakes.length > 0
      ? el('div', { className: 'tele-mc2-items' },
          langMistakes.slice(0, 6).map((m) =>
            el('div', { className: 'tele-mc2-item' }, [
              el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;' }, [
                el('strong', { style: 'color:#EF4444;font-size:14px;', text: `«${m.word}» ${m.lastTyped ? `(gõ nhầm: ${m.lastTyped})` : '(bỏ sót)'}` }),
                el('button', {
                  type: 'button',
                  className: 'outline-action-btn',
                  style: 'height:26px;padding:0 8px;font-size:11.5px;',
                  text: '🔊 Nghe câu',
                  onClick: () => speakText(m.sentence, 0.92, m.lang)
                })
              ]),
              el('div', { style: 'font-size:12.6px;color:var(--text);font-weight:600;', text: m.sentence }),
              m.vi ? el('div', { style: 'font-size:11.8px;color:var(--muted);', text: m.vi }) : null
            ])
          )
        )
      : null
  );
}

function ensureCoursesHubMounted() {
if (!coursesHubMount || !TeleCore.CoursesHub) return;
if (!coursesController) {
coursesController =TeleCore.CoursesHub.createCoursesHubController({
getUserProfile:() => userProfile,
getActiveCefr:() => activeCefrFilter,
onOpenRoadmapModal:openRoadmapModal,
speakText,
onJumpToModule: async (targetNav, deepLink = {}) => {
  switchNav(targetNav);
  if (targetNav === 'grammar' && (deepLink?.targetGrammarTierId || deepLink?.targetGrammarTopicId)) {
    ensureGrammarHubMounted();
    await grammarController?.openTopicDirect?.(deepLink.targetGrammarTierId, deepLink.targetGrammarTopicId);
  } else if ((targetNav === 'packs' || targetNav === 'dashboard') && deepLink?.targetVocabPackId) {
    const ctrl = ensureVocabMasteryMounted(targetNav);
    setTimeout(() => ctrl?.selectPackById?.(deepLink.targetVocabPackId), 40);
  }
},
onToggleLessonComplete:async (lessonId) => {
const list =new Set(Array.isArray(userProfile.completedCourseLessons) ? userProfile.completedCourseLessons :[]);
if (list.has(lessonId)) list.delete(lessonId);
else {
list.add(lessonId);
userProfile =TeleCore.Adaptive.awardXp(userProfile,25);
}
userProfile.completedCourseLessons =Array.from(list);
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
await logDailyStudyActivity();
renderStreakAndXp();
},
onSaveCustomPlan:async (customCfg) => {
userProfile.customCourseConfig =customCfg;
if (customCfg.lang) userProfile.studyLanguage =customCfg.lang;
if (customCfg.minsPerDay) deskConfig.sessionGoalMins =customCfg.minsPerDay;
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile,deskCustomization:deskConfig });
renderWorldHeroBanner();
renderTimerBadge();
}
});
coursesController.mount(coursesHubMount);
} else {
coursesController.render();
}
}
function ensureGrammarHubMounted() {
if (!grammarHubMount || !TeleCore.GrammarHub) return;
if (!grammarController) {
grammarController =TeleCore.GrammarHub.createGrammarHubController({
getUserProfile:() => userProfile,
speakText,
onSaveReviewCard: async (cardObj) => {
  await saveWordDirectToSm2Deck({
    word: cardObj.word,
    meaning: cardObj.translation,
    context: cardObj.context,
    contextVi: cardObj.contextVi,
    lang: cardObj.lang
  });
  await vocabMasteryController?.addQuickReviewCard?.(cardObj);
},
onAwardXp:async (xp) => {
userProfile =TeleCore.Adaptive.awardXp(userProfile,xp || 25);
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
await logDailyStudyActivity();
renderStreakAndXp();
},
onToggleMastered:async (topicId) => {
const set =new Set(Array.isArray(userProfile.masteredGrammarIds) ? userProfile.masteredGrammarIds :[]);
if (set.has(topicId)) set.delete(topicId);
else {
set.add(topicId);
userProfile =TeleCore.Adaptive.awardXp(userProfile,20);
}
userProfile.masteredGrammarIds =Array.from(set);
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
await logDailyStudyActivity();
renderStreakAndXp();
},
onRunSentenceAnalyzer:(text,forceAI,outBox) => {
const clean =String(text || '').trim();
if (!clean || !outBox) return;
outBox.classList.remove('hidden');
outBox.replaceChildren(el('div',{text:'Đang phân tích cấu trúc câu...' }));
chrome.runtime.sendMessage({type:'ANALYZE_GRAMMAR_STRUCTURE',text:clean,context:clean,forceAI },(resp) => {
if (chrome.runtime.lastError || !resp?.ok) {
outBox.replaceChildren(el('div',{style:'color:#DC2626;',text:resp?.error || 'Lỗi phân tích.' }));
return;
}
outBox.replaceChildren(...[
el('div',{style:'font-size:15.5px;font-weight:800;color:var(--emerald);',text:`Nghĩa: “${resp.translated}”` }),
el('div',{style:'font-weight:700;',text:resp.sentenceType }),
el('ul',{style:'padding-left:18px;' },(resp.grammarNotes || []).map((n) => el('li',{text:n }))),
resp.aiExplanation ? el('div',{style:'white-space:pre-wrap;margin-top:8px;',text:resp.aiExplanation }) :null
].filter(Boolean));
});
}
});
grammarController.mount(grammarHubMount);
} else {
grammarController.syncAndRender();
}
}
function ensureWritingStudioMounted() {
if (!writingStudioMount || !TeleCore.WritingStudio) return;
if (!writingController) {
writingController =TeleCore.WritingStudio.createWritingStudioController({
getUserProfile:() => userProfile,
speakText,
onAwardXp:async (xp) => {
userProfile =TeleCore.Adaptive.awardXp(userProfile,xp || 30);
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
await logDailyStudyActivity();
renderStreakAndXp();
},
onSaveVocabItem:async (wObj) => {
const wLang = TeleCore.LearningTracks?.normalizeLanguageId?.(wObj.lang || getActiveLang()) || getActiveLang();
const exists = vocabList.some((v) => (v.lang || 'en') === wLang && v.word.toLowerCase() === String(wObj.word || '').toLowerCase());
if (!exists && wObj.word) {
vocabList.unshift({
id:`wr_${wLang}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
deckId:wObj.deckId || `writing_vocab_${wLang}`,
deckName:wObj.deckName || `Từ vựng Luyện viết (${getActiveLangMeta().shortNameVi})`,
lang: wLang,
studyLanguage: wLang,
word:wObj.word,
translation:wObj.translation || '',
allMeanings:wObj.translation || '',
phonetic:wObj.phonetic || '',
grammarTag:'Từ gợi ý viết',
cefrLevel:wObj.cefrLevel || 'A2',
context:wObj.context || wObj.word,
imageUrl:wObj.imageUrl || '',
sourceType:'manual',
mastered:false,
reviewCount:0,
interval:0,
easeFactor:2.5,
nextReviewAt:0,
createdAt:new Date().toISOString()
});
await TeleCore.Storage.safeStorageSet({vocabList });
renderKpisAndCounts();
}
}
});
writingController.mount(writingStudioMount);
} else {
writingController.render();
}
}
function launchDirectYouTubeStudioUrl(rawUrl) {
const vid =parseYouTubeVideoId(rawUrl);
const targetUrl =vid
? `https://www.youtube.com/watch?v=${encodeURIComponent(vid)}&tele_studio=1`
:(TeleCore.Schema?.sanitizeHttpsUrl?.(rawUrl) || 'https://www.youtube.com/watch?v=sJ7sRSK2in4&tele_studio=1');
openSceneUrl(targetUrl);
}
function openYouTubeDirectLauncherModal() {
if (!actionModal || !modalBody) return;
modalTitle.textContent ='🎓 Học Qua Video Trực Tiếp Trên YouTube';
const urlInp =el('input',{
type:'url',
className:'form-control',
placeholder:'Dán link YouTube bất kỳ (https://www.youtube.com/watch?v=...)...'
});
const goBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:'Mở trên YouTube ↗',
onClick:() => {
const val =urlInp.value.trim();
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
launchDirectYouTubeStudioUrl(val || 'https://www.youtube.com/watch?v=sJ7sRSK2in4');
}
});
urlInp.addEventListener('keydown',(ev) => {
if (ev.key ==='Enter') {ev.preventDefault();goBtn.click();}
});
const lessons =TeleCore.YouTubeStudio?.CURATED_YOUTUBE_LESSONS || [];
const cardsGrid =el('div',{className:'tele-yt-launcher-grid' },
lessons.map((ls) =>
el('button',{
type:'button',
className:'tele-yt-lesson-card',
onClick:() => {
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
openSceneUrl(ls.url);
}
},[
el('span',{className:'pill-badge emerald',text:`CEFR ${ls.level}` }),
el('strong',{style:'font-size:13.5px;',text:ls.title }),
el('span',{style:'font-size:11.8px;color:var(--emerald);font-weight:700;',text:'▶ Mở học ngay trên YouTube ↗' })
])
)
);
modalBody.replaceChildren(
el('p',{
className:'section-sub',
text:'Bảng Học qua Video (Phụ đề đánh số • Shadowing chấm phát âm • Luyện viết 3 chế độ • Ngữ pháp) hiển thị trực tiếp bên cạnh trình phát gốc của YouTube, tránh hoàn toàn lỗi không hiện video.'
}),
el('div',{style:'display:flex;gap:8px;margin-top:4px;' },[urlInp,goBtn]),
el('div',{className:'form-label',style:'margin-top:8px;',text:'Hoặc chọn nhanh bài mẫu Tiếng Anh trên YouTube:' }),
cardsGrid
);
if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(actionModal); else actionModal.classList.remove('hidden');
setTimeout(() => urlInp.focus(),40);
}
function openShortcutsCheatSheetModal() {
if (!actionModal || !modalBody) return;
modalCardBox?.classList.add('modal-wide');
modalTitle.textContent ='⌨ Bảng Phím Tắt Nhanh';
const groups =[
{
title:'1. Chuyển nhanh giữa các Khu vực Học tập (Bấm ngay trong Tiện ích)',
items:[
['Về Trang chủ',customShortcuts.wsHome || 'Ctrl+H'],
['Mở Học qua Video (Shadowing · Viết · Ngữ pháp)',customShortcuts.wsVideoStudio || 'Ctrl+Y'],
['Mở Khoá học & Lộ trình',customShortcuts.wsCourses || 'Ctrl+L'],
['Mở Thẻ từ vựng có ảnh (SM-2)',customShortcuts.wsFlashcards || 'Ctrl+I'],
['Mở Ngữ pháp từng bậc',customShortcuts.wsGrammar || 'Ctrl+G'],
['Mở Luyện viết Việt → Anh',customShortcuts.wsWriting || 'Ctrl+J'],
['Mở Đọc sách Song ngữ',customShortcuts.wsBooks || 'Ctrl+O'],
['Mở Bản đồ Thực tế',customShortcuts.wsAtlas || 'Ctrl+M'],
['Mở Hộp Tra Từ Điển Nhanh',customShortcuts.wsLookup || 'Ctrl+K'],
['Đổi chế độ Sáng / Tối',customShortcuts.wsToggleTheme || 'Ctrl+E']
]
},
{
title:'2. Phím tắt Trong Lật Thẻ 3D & TTS Studio',
items:[
['Phát / Tạm dừng câu video (kể cả khi đang gõ ô viết)','Ctrl+Space'],
['Phát lại câu hiện tại / Lật thẻ 3D','R / Space'],
['Lùi câu trước / Tiến câu tiếp theo','← / →'],
['Bật / Dừng Mic ghi âm chấm điểm Shadowing','M'],
['Chấm độ nhớ thẻ SM-2 nhanh','1 · 2 · 3 · 4']
]
},
{
title:'3. Phím tắt Toàn cục trên Mọi Trang Web & YouTube',
items:[
['Bật / Tắt nguồn tiện ích',customShortcuts.toggleMasterPower || 'Alt+Shift+H'],
['Tách cụm từ & cấu trúc phụ đề',customShortcuts.togglePhraseChunking || 'Alt+Shift+S'],
['Dịch nhanh trang web / phụ đề',customShortcuts.toggleQuickTranslate || 'Alt+Shift+T'],
['Lưu nhanh từ đang trỏ chuột',customShortcuts.saveHoveredVocab || 'Alt+Shift+D'],
['Mở nhanh Không gian Học Studio từ bất kỳ trang web nào',customShortcuts.openStudioWorkspace || 'Ctrl+Shift+Y']
]
}
];
const wrap =el('div',{className:'tele-sc-modal-grid' },
groups.map((g) =>
el('div',{className:'tele-sc-modal-card' },[
el('h4',{style:'font-size:14px;font-weight:800;color:var(--emerald);margin-bottom:8px;',text:g.title }),
...g.items.map(([lbl,kbd]) =>
el('div',{className:'tele-sc-modal-row' },[
el('span',{text:lbl }),
el('kbd',{className:'tele-kbd-badge',text:kbd })
])
)
])
)
);
const customizeJumpBtn =el('button',{
type:'button',
className:'emerald-action-btn',
style:'margin-top:10px;',
text:'⚙ Tự gán lại tổ hợp phím theo ý muốn tại mục Cài đặt',
onClick:() => {
modalCardBox?.classList.remove('modal-wide');
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
switchNav('settings');
}
});
modalBody.replaceChildren(wrap,customizeJumpBtn);
if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(actionModal); else actionModal.classList.remove('hidden');
}
openShortcutsModalBtn?.addEventListener('click',openShortcutsCheatSheetModal);
document.getElementById('shortcutStatusBadge')?.addEventListener('click',openShortcutsCheatSheetModal);
sbOpenYoutubeStudioBtn?.addEventListener('click',openYouTubeDirectLauncherModal);
cornerTargetLangSelect?.addEventListener('change',async () => {
await TeleCore.Storage.safeStorageSet({targetLang:cornerTargetLangSelect.value });
if (cornerLookupInput?.value?.trim()) {
executeCornerLookup(cornerLookupInput.value.trim(),'',false);
}
});
const PILLAR_SUBTABS ={
today:[
{nav:'session',label:'📅 Phiên học 6 bước hôm nay' },
{nav:'aitutor',label:'🔥 Chuỗi ngày học & Ôn lỗi sai' }
],
skills:[
{nav:'dictation',label:'🎧 Nghe chép & Shadowing',badge:'HOT' },
{nav:'courses',label:'🎓 Khoá học A1 → C1' },
{nav:'grammar',label:'📐 Ngữ pháp & Đề thi' },
{nav:'writing',label:'✍️ Luyện viết câu' },
{nav:'live_parallel',label:'⚡ Dịch Song Song' }
],
vocab_ipa:[
{nav:'dashboard',label:'🗂 Kho thẻ SM-2 của tôi' },
{nav:'packs',label:'📚 Bộ từ chọn lọc (600/3000)' },
{nav:'vocab_loop',label:'📥 Tách từ & Truyện' },
{nav:'ipa',label:'🗣 Bảng chuẩn 44 âm IPA' },
{nav:'typing',label:'⌨ Luyện gõ (Từ → Cụm → Câu)' }
],
library:[
{nav:'tts_studio',label:'🎧 Đọc Văn Bản Tự Nhiên (TTS Studio)' },
{nav:'books',label:'📖 Đọc sách Song ngữ' },
{nav:'videos',label:'🎬 Video ngữ cảnh đã lưu' }
],
atlas:[
{nav:'atlas',label:'🌍 Bản đồ Khám phá Thông minh (Việt Nam & Thế giới)' }
],
settings:[
{nav:'myspace',label:'🎨 Giao diện, Thời tiết GPU & Phụ đề' },
{nav:'settings',label:'⚙ Hệ thống, AI, Phím tắt & Sao lưu' }
]
};
const NAV_TO_PILLAR ={
today:'today',
session:'today',
aitutor:'today',
skills:'skills',
dictation:'skills',
courses:'skills',
grammar:'skills',
structures:'skills',
writing:'skills',
paraphrase:'skills',
live_parallel:'skills',
vocab_ipa:'vocab_ipa',
dashboard:'vocab_ipa',
packs:'vocab_ipa',
vocab_loop:'vocab_ipa',
ipa:'vocab_ipa',
typing:'vocab_ipa',
library:'library',
tts_studio:'library',
books:'library',
videos:'library',
atlas:'atlas',
myspace:'settings',
settings:'settings'
};
const PILLAR_DEFAULT_NAV ={
today:'session',
skills:'courses',
vocab_ipa:'dashboard',
library:'books',
atlas:'atlas',
settings:'myspace'
};
function normalizeNavTarget(rawKey) {
const k =String(rawKey || 'session').trim();
if (k in PILLAR_DEFAULT_NAV && k !=='settings' && k !=='atlas') return PILLAR_DEFAULT_NAV[k];
if (k ==='structures') return 'grammar';
if (k ==='youtube_hub' || k ==='youtube_studio' || k ==='videostudio') return 'books';
if (k ==='speaking') return 'vocab_loop';
return NAV_TO_PILLAR[k] ? k :'session';
}
function getDynamicPillarSubtabs() {
  const activeLang = getActiveLang();
  const langMeta = getActiveLangMeta();
  const firstB = langMeta.levelMap?.A1_A2?.badge || 'A1';
  const lastB = langMeta.levelMap?.C1?.badge || 'C1';
  const unresolvedCnt = dictationController?.getUnresolvedMistakesCount?.(activeLang) || 0;
  return {
    today: [
      { nav: 'session', label: `📅 Phiên học ${langMeta.shortNameVi} 6 bước` },
      { nav: 'aitutor', label: unresolvedCnt > 0 ? `📓 Sổ lỗi & Chuỗi học (${unresolvedCnt})` : '📓 Sổ lỗi thông minh & Chuỗi học' }
    ],
    skills: [
      { nav: 'dictation', label: `🎧 Nghe chép & Shadowing`, badge: 'HOT' },
      { nav: 'courses', label: `🎓 Khoá học (${firstB}→${lastB})` },
      { nav: 'grammar', label: `📐 Ngữ pháp & Đề 45p` },
      { nav: 'writing', label: `✍️ Luyện viết câu` },
      { nav: 'live_parallel', label: '⚡ Dịch Song Song' }
    ],
    vocab_ipa: [
      { nav: 'dashboard', label: `🗂 Kho thẻ SM-2 (${langMeta.shortNameVi})` },
      { nav: 'packs', label: activeLang === 'en' ? '📚 Bộ từ 600/3000' : `📚 Bộ từ chủ đề ${langMeta.shortNameVi}` },
      { nav: 'vocab_loop', label: '📥 Tách từ & Truyện' },
      { nav: 'ipa', label: activeLang === 'en' ? '🗣 Bảng 44 âm IPA' : `🗣 Phát âm ${langMeta.shortNameVi}` },
      { nav: 'typing', label: '⌨ Luyện gõ WPM' }
    ],
    library: [
      { nav: 'tts_studio', label: '🎧 Phòng thu TTS 24kHz' },
      { nav: 'books', label: `📖 Sách song ngữ ${langMeta.shortNameVi}` },
      { nav: 'videos', label: `🎬 Video ${langMeta.shortNameVi} đã lưu` }
    ],
    atlas: PILLAR_SUBTABS.atlas,
    settings: PILLAR_SUBTABS.settings
  };
}
function renderPillarSubtabStrip() {
  if (!pillarSubtabBar) return;
  const activePillar = NAV_TO_PILLAR[currentNav] || 'today';
  const dynMap = getDynamicPillarSubtabs();
  const tabs = dynMap[activePillar] || dynMap.today;
navItems.forEach((btn) => {
btn.classList.toggle('active',btn.dataset.pillar ===activePillar);
});
pillarSubtabBar.classList.toggle('hidden',tabs.length <=1);
if (tabs.length <=1) {
pillarSubtabBar.replaceChildren();
return;
}
pillarSubtabBar.replaceChildren(
...tabs.map((t) =>
el('button',{
type:'button',
'data-subnav':t.nav,
className:`tele-subtab-btn ${currentNav === t.nav || (currentNav === 'paraphrase' && t.nav === 'writing') ? 'active' : ''}`,
onClick:() => switchNav(t.nav)
}, [
  el('span', { text: t.label }),
  t.badge ? el('span', { className: 'tele-subtab-tag hot', text: t.badge }) : null
])
)
);
document.getElementById('sbQuickDictationBtn')?.classList.toggle('active', currentNav === 'dictation');
document.getElementById('sbQuickMistakesBtn')?.classList.toggle('active', currentNav === 'aitutor');
TeleCore.StudioMotion?.syncAllSlidingPills?.();
}
function renderStreak14DayChart() {
if (!streakChartCardMount) return;
const days =[];
const cur =new Date();
cur.setDate(cur.getDate() - 13);
let maxActs =4;
for (let i =0;i < 14;i++) {
const iso =getIsoDateStr(cur);
const count =Number(studyActivityDays?.[iso]) || 0;
if (count > maxActs) maxActs =count;
days.push({
iso,
shortLbl:`${cur.getDate()}/${cur.getMonth() + 1}`,
count
});
cur.setDate(cur.getDate() + 1);
}
const totalActiveDays =Object.values(studyActivityDays || {}).filter((v) => Number(v) > 0).length;
streakChartCardMount.replaceChildren(
el('div',{style:'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;' },[
el('div',{},[
el('div',{className:'tele-card-kicker',text:'BIỂU ĐỒ CHUỖI NGÀY HỌC (14 NGÀY GẦN NHẤT)' }),
el('h3',{style:'font-size:18px;margin-top:2px;',text:`Tổng cộng ${totalActiveDays} ngày duy trì học tập chủ động` })
]),
el('span',{className:'pill-badge emerald',text:streakTotalBadge?.textContent || '0 ngày liên tiếp' })
]),
el('div',{className:'tele-streak-chart-bars' },
days.map((d) => {
const hPct =d.count > 0 ? Math.max(20,Math.round((d.count / maxActs) * 78)) :8;
return el('div',{className:'tele-streak-col',title:`${d.shortLbl}: ${d.count} hoạt động` },[
el('span',{style:'font-size:10px;color:var(--muted);font-weight:700;',text:d.count > 0 ? String(d.count) :'' }),
el('div',{
className:`tele-streak-bar ${d.count > 0 ? 'has-study' : ''}`,
style:`height:${hPct}px;`
}),
el('span',{className:'tele-streak-day-lbl',text:d.shortLbl })
]);
})
)
);
}
function ensureIpaStudioMounted() {
if (!ipaStudioMount || !TeleCore.IpaStudio) return;
if (!ipaController) {
ipaController =TeleCore.IpaStudio.createIpaStudioController({
getUserProfile:() => userProfile,
onAwardXp:async (xp) => {
userProfile =TeleCore.Adaptive.awardXp(userProfile,xp || 12);
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
await logDailyStudyActivity();
renderStreakAndXp();
}
});
ipaController.mount(ipaStudioMount);
} else {
ipaController.render();
}
}
function ensureVocabLoopMounted(subMode ='import') {
if (!vocabLoopMount || !TeleCore.VocabLoop) return;
if (!vocabLoopController) {
vocabLoopController =TeleCore.VocabLoop.createVocabLoopController({
getVocabList:() => getScopedVocabList(),
getUserProfile:() => userProfile,
getActiveCefr:() => activeCefrFilter,
initialSubMode:subMode,
onImportBatch:async (items,deckNameStr) => {
const curLang = getActiveLang();
const seen =new Set(getScopedVocabList().map((v) => String(v.word || '').toLowerCase()));
const deckId =`bulk_${curLang}_${Date.now()}`;
items.forEach((it) => {
const k =String(it.word || '').trim().toLowerCase();
if (!k || seen.has(k)) return;
seen.add(k);
vocabList.unshift({
id:`blk_${curLang}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
deckId,
deckName:deckNameStr || `Nhập thông minh (${getActiveLangMeta().shortNameVi})`,
lang: curLang,
studyLanguage: curLang,
word:it.word,
translation:it.translation || it.word,
allMeanings:it.translation || it.word,
phonetic:it.phonetic || '',
grammarTag:it.grammarTag || 'Vocabulary',
cefrLevel:it.cefrLevel || 'B1',
context:it.context || it.word,
imageUrl:it.imageUrl || '',
sourceType:'manual',
mastered:false,
reviewCount:0,
interval:0,
easeFactor:2.5,
nextReviewAt:0,
createdAt:new Date().toISOString()
});
});
vocabClearedIntentionally =false;
await TeleCore.Storage.safeStorageSet({vocabList,vocabClearedIntentionally:false });
await logDailyStudyActivity();
renderKpisAndCounts();
},
onAwardXp:async (xp) => {
userProfile =TeleCore.Adaptive.awardXp(userProfile,xp || 15);
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
await logDailyStudyActivity();
renderStreakAndXp();
}
});
vocabLoopController.mount(vocabLoopMount,subMode);
} else {
vocabLoopController.setSubMode(subMode);
}
}
let curatedYtLangFilter ='ALL';
let curatedYtLevelFilter ='ALL';
function openCuratedVideoPlayerModal(vid) {
if (!vid || !actionModal || !modalBody || !modalTitle) return;
modalTitle.textContent =`🎬 ${vid.title || 'Bài học Video YouTube'}`;
const validYtOrigin = /^https?:\/\//i.test(window.location.origin) && !window.location.origin.includes('null') ? window.location.origin : 'https://www.youtube-nocookie.com';
const embedUrl =`https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid.videoId)}?rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(validYtOrigin)}&widget_referrer=${encodeURIComponent(validYtOrigin)}`;
const phrases =Array.isArray(vid.previewPhrases) ? vid.previewPhrases :[];
modalBody.replaceChildren(
...[
el('div',{style:'display:flex;flex-direction:column;gap:12px;' },[
el('div',{style:'position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#0D1021;border:1px solid var(--border);' },[
el('iframe',{
src:embedUrl,
title:vid.title || 'YouTube Lesson Player',
style:'width:100%;height:100%;border:0;',
allow:'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
referrerpolicy:'strict-origin-when-cross-origin',
allowfullscreen:'allowfullscreen'
})
]),
el('div',{style:'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;' },[
el('div',{style:'display:flex;gap:6px;flex-wrap:wrap;align-items:center;' },[
el('span',{className:'pill-badge emerald',text:vid.cefr || vid.levelDeck || 'B1' }),
el('span',{className:'pill-badge teal',text:vid.channel || 'YouTube Lesson' }),
vid.durationLabel ? el('span',{className:'pill-badge',text:`⏱ ${vid.durationLabel}` }) : null
].filter(Boolean)),
el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;' },[
el('button',{
type:'button',
className:'outline-action-btn',
text:'✍️ Luyện Nghe chép',
onClick:() => {
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
modalBody.replaceChildren();
switchNav('dictation');
const ctrl =ensureDictationStudioMounted();
if (phrases.length) {
setTimeout(() => ctrl?.openMediaSlicerModal?.({
title:vid.title,
lang:vid.lang || getActiveLang(),
rawText:phrases.join('\n')
}),60);
}
}
}),
el('button',{
type:'button',
className:'emerald-action-btn',
text:'▶ Mở trên YouTube ↗',
onClick:() => openSceneUrl(vid.url || `https://www.youtube.com/watch?v=${vid.videoId}`,vid)
})
])
]),
vid.summaryVi ? el('p',{className:'section-sub',style:'margin:0;',text:vid.summaryVi }) : null,
phrases.length ? el('div',{style:'display:flex;gap:6px;flex-wrap:wrap;' },phrases.map((p) => el('span',{className:'pill-badge',text:`💡 ${p}` }))) : null
].filter(Boolean))
].filter(Boolean)
);
modalCleanupHook =() => {modalBody.replaceChildren();};
if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(actionModal); else actionModal.classList.remove('hidden');
}
function renderYoutubeLibraryHub() {
if (!curatedYoutubeHubGrid) return;
const catalog =TeleCore.VideoRecommender?.EXPLORE_VIDEO_CATALOG || [];
const filterBar =document.getElementById('curatedYoutubeFilterBar');
const langCounts ={ALL:catalog.length,en:0,zh:0,ko:0,de:0,ja:0 };
catalog.forEach((v) => {const lg =v.lang || 'en';langCounts[lg] =(langCounts[lg] || 0) + 1;});
const langLabels =[
['ALL',`🌏 Tất cả (${langCounts.ALL})`],
['en',`🇬🇧 Tiếng Anh (${langCounts.en})`],
['zh',`🇨🇳 Tiếng Trung (${langCounts.zh})`],
['ko',`🇰🇷 Tiếng Hàn (${langCounts.ko})`],
['de',`🇩🇪 Tiếng Đức (${langCounts.de})`],
['ja',`🇯🇵 Tiếng Nhật (${langCounts.ja})`]
];
const levelLabels =[
['ALL','Mọi cấp độ'],
['A1_A2','Sơ cấp (A1–A2 / HSK1–2 / N5–N4)'],
['B1','Trung cấp (B1 / HSK3 / TOPIK3 / N3)'],
['B2','Trung cao (B2 / HSK4 / TOPIK4 / N2)'],
['C1','Cao cấp (C1 / HSK5–6 / TOPIK5–6 / N1)']
];
if (filterBar) {
filterBar.replaceChildren(
el('div',{style:'display:flex;gap:6px;flex-wrap:wrap;' },langLabels.map(([code,lbl]) =>
el('button',{
type:'button',
className:`filter-chip ${curatedYtLangFilter === code ? 'active' : ''}`,
'data-yt-lang':code,
text:lbl,
onClick:() => {curatedYtLangFilter =code;renderYoutubeLibraryHub();}
})
)),
el('div',{style:'display:flex;gap:6px;flex-wrap:wrap;' },levelLabels.map(([lv,lbl]) =>
el('button',{
type:'button',
className:`filter-chip ${curatedYtLevelFilter === lv ? 'active' : ''}`,
'data-yt-level':lv,
text:lbl,
onClick:() => {curatedYtLevelFilter =lv;renderYoutubeLibraryHub();}
})
))
);
}
const filtered =catalog.filter((v) => {
const lg =v.lang || 'en';
if (curatedYtLangFilter !=='ALL' && lg !==curatedYtLangFilter) return false;
if (curatedYtLevelFilter !=='ALL' && v.levelDeck !==curatedYtLevelFilter) return false;
return true;
});
curatedYoutubeHubGrid.replaceChildren(
...filtered.map((vid) => {
const thumbSrc =String(vid.thumbnail || (vid.videoId ? `https://i.ytimg.com/vi/${vid.videoId}/hqdefault.jpg` :'')).trim();
const thumbChildren =[];
if (thumbSrc) {
const img =el('img',{className:'video-thumb-img',src:thumbSrc,alt:vid.title || 'Video thumbnail',loading:'lazy' });
img.addEventListener('error',() => {img.removeAttribute('src');img.classList.add('hidden');});
thumbChildren.push(img);
}
thumbChildren.push(
el('span',{className:'video-badge-phrases',text:(vid.lang || 'en').toUpperCase() }),
el('span',{className:'video-badge-cefr',text:vid.cefr || vid.levelDeck || 'B1' }),
el('span',{className:'video-badge-duration',text:vid.durationLabel || 'YouTube' })
);
return el('article',{className:'video-card','data-video-id':vid.videoId || '', 'data-video-lang':vid.lang || 'en' },[
el('div',{className:'video-thumb-wrap',style:'cursor:pointer;',onClick:() => openCuratedVideoPlayerModal(vid) },thumbChildren.filter(Boolean)),
el('div',{className:'video-card-body' },[
el('h4',{className:'video-card-title',text:vid.title || 'YouTube Video Lesson' }),
el('p',{className:'section-sub',style:'font-size:12px;margin:0 0 8px;',text:`${vid.channel || 'YouTube'} • ${vid.summaryVi || ''}` }),
el('div',{className:'video-card-actions' },[
el('button',{className:'watch-scene-btn',type:'button',text:'▶ Phát bài học',onClick:() => openCuratedVideoPlayerModal(vid) }),
el('button',{className:'outline-action-btn',style:'padding:5px 10px;font-size:11.5px;',type:'button',text:'YouTube ↗',onClick:() => openSceneUrl(vid.url,vid) })
])
])
]);
}).filter(Boolean)
);
}
function switchNav(rawNavKey) {
const prevNav =currentNav;
const safeRawNav = rawNavKey;
const navKey =normalizeNavTarget(safeRawNav);
if (prevNav ==='dictation' && navKey !=='dictation') {
dictationController?.stop?.();
}
if (prevNav ==='books' && navKey !=='books') {
bilingualReaderController?.stopAudio?.();
}
if (prevNav ==='tts_studio' && navKey !=='tts_studio') {
ttsStudioController?.stop?.();
}
if ((prevNav ==='ipa' && navKey !=='ipa')) {
ipaController?.stop?.();
}
if ((prevNav ==='vocab_loop' || prevNav ==='speaking') && navKey !=='vocab_loop' && navKey !=='speaking') {
vocabLoopController?.stop?.();
}
currentNav =navKey;
if ((navKey === 'dashboard' || navKey === 'packs') && currentStageMode !== 'grid') {
  currentStageMode = 'grid';
  setStageMode('grid');
}
renderPillarSubtabStrip();
renderDeskWidgetsBar();
renderMainViews();
TeleCore.StudioMotion?.animateActiveSection?.(currentNav);
if (mainContentScroll) {
mainContentScroll.scrollTo({top:0,behavior:'smooth' });
}
}
function renderMainViews() {
const isHome =currentNav ==='session';
topHeroBentoRow?.classList.toggle('hidden',!isHome);
homeQuickFeaturesRow?.classList.toggle('hidden',!isHome);
deskWidgetsStripMount?.classList.toggle('hidden',!isHome);
smartSessionSection.classList.toggle('hidden',!isHome);
aiTutorSection.classList.toggle('hidden',currentNav !=='aitutor');
dictationStudioSection?.classList.toggle('hidden',currentNav !=='dictation');
coursesHubSection?.classList.toggle('hidden',currentNav !=='courses');
grammarHubSection?.classList.toggle('hidden',currentNav !=='grammar');
writingStudioSection?.classList.toggle('hidden',currentNav !=='writing' && currentNav !=='paraphrase' && currentNav !=='live_parallel');
primaryHubSection.classList.toggle('hidden',currentNav !=='dashboard' && currentNav !=='packs' && currentNav !=='videos');
document.querySelector('#primaryHubSection .kpi-row')?.classList.toggle('hidden',currentNav !=='dashboard');
document.querySelector('#primaryHubSection .toolbar-strip')?.classList.toggle('hidden',currentNav !=='dashboard');
vocabLoopSection?.classList.toggle('hidden',currentNav !=='vocab_loop');
ipaStudioSection?.classList.toggle('hidden',currentNav !=='ipa');
typingStudioSection.classList.toggle('hidden',currentNav !=='typing');
youtubeLibrarySection?.classList.toggle('hidden',currentNav !=='youtube_hub');
ttsStudioSection?.classList.toggle('hidden',currentNav !=='tts_studio');
bilingualReaderSection?.classList.toggle('hidden',currentNav !=='books');
worldAtlasSection.classList.toggle('hidden',currentNav !=='atlas');
structuresViewSection?.classList.add('hidden');
mySpaceSection.classList.toggle('hidden',currentNav !=='myspace');
settingsViewSection.classList.toggle('hidden',currentNav !=='settings');
renderPillarSubtabStrip();
if (currentNav ==='session') {
renderSmartSessionView();
renderHomeQuickFeaturesRow();
renderDeskWidgetsBar();
} else if (currentNav ==='aitutor') {
renderStreak14DayChart();
renderAiTutorView();
} else if (currentNav ==='dictation') {
ensureDictationStudioMounted();
} else if (currentNav ==='courses') {
ensureCoursesHubMounted();
} else if (currentNav ==='grammar') {
ensureGrammarHubMounted();
} else if (currentNav ==='writing' || currentNav ==='paraphrase' || currentNav ==='live_parallel') {
ensureWritingStudioMounted();
if (currentNav ==='paraphrase') writingController?.setMode?.('paraphrase');
else if (currentNav ==='live_parallel') writingController?.setMode?.('live_parallel');
else if (currentNav ==='writing') writingController?.setMode?.('translate');
} else if (currentNav ==='vocab_loop') {
ensureVocabLoopMounted('import');
} else if (currentNav ==='ipa') {
ensureIpaStudioMounted();
} else if (currentNav ==='typing') {
ensureTypingStudioMounted();
} else if (currentNav ==='tts_studio') {
if (ttsStudioMount && TeleCore.TtsStudio) {
if (!ttsStudioController) {
ttsStudioController =TeleCore.TtsStudio.createTtsStudioController({
onAwardXp:async (xp) => {
userProfile =TeleCore.Adaptive.awardXp(userProfile,xp || 15);
await TeleCore.Storage.safeStorageSet({userLearningProfile:userProfile });
await logDailyStudyActivity();
renderStreakAndXp();
}
});
ttsStudioController.mount(ttsStudioMount);
} else {
ttsStudioController.render();
}
}
} else if (currentNav ==='books') {
ensureBilingualReaderMounted();
} else if (currentNav ==='atlas') {
ensureWorldAtlasMounted();
} else if (currentNav ==='myspace') {
ensureMySpaceMounted();
} else if (currentNav ==='settings') {
chrome.runtime.sendMessage({type:'GET_CACHE_STATS' },(res) => {
if (res?.ok && stCacheStats) stCacheStats.textContent =`${res.entryCount}/${res.maxEntries} mục • ${res.kbSize} KB (${res.hits} hits)`;
});
const usageEl =document.getElementById('stStorageUsageBadge');
if (usageEl && chrome.storage?.local?.getBytesInUse) {
chrome.storage.local.getBytesInUse(null,(bytes) => {
const kb =((Number(bytes) || 0) / 1024).toFixed(1);
usageEl.textContent =`Bộ nhớ cục bộ: ${kb} KB`;
});
}
} else {
const isVideosOnly = currentNav === 'videos';
const isPacksOnly = currentNav === 'packs';
const vmMount = document.getElementById('vocabMasteryMount');
const hasVms = Boolean(vmMount && TeleCore.VocabMasteryStudio);
if ((isVideosOnly || isPacksOnly) && currentStageMode !== 'grid') {
  setStageMode('grid');
}
if (hasVms && !isVideosOnly) {
  document.querySelector('#primaryHubSection .kpi-row')?.classList.remove('hidden');
  document.querySelector('#primaryHubSection .toolbar-strip')?.classList.toggle('hidden', currentStageMode === 'grid');
  vmMount.classList.toggle('hidden', currentStageMode !== 'grid');
  vocabPacksMount?.classList.add('hidden');
  savedVideosBlock.classList.add('hidden');
  vocabDeckBlock.classList.add('hidden');
  ensureVocabMasteryMounted(isPacksOnly ? 'packs' : 'dashboard');
} else {
  vmMount?.classList.add('hidden');
  vocabPacksMount?.classList.toggle('hidden', !isPacksOnly);
  savedVideosBlock.classList.toggle('hidden', !isVideosOnly);
  vocabDeckBlock.classList.toggle('hidden', isVideosOnly || isPacksOnly);
  if (isVideosOnly) renderSavedVideosGrid();
  else if (isPacksOnly) renderVocabPacksShelf();
  else renderVocabDeckGrid();
}
}
}
function renderAll() {
syncLanguageUIControls();
renderStreakAndXp();
renderTimerBadge();
renderKpisAndCounts();
shortcutBadgeText.textContent =`⌨ ${customShortcuts.toggleMasterPower}`;
dashScBtns.forEach((b) => {
if (customShortcuts[b.dataset.scAction]) b.textContent =customShortcuts[b.dataset.scAction];
});
updateSidebarActivePill();
renderMainViews();
}
dashScBtns.forEach((btn) => {
btn.addEventListener('click',() => {
if (recordingScBtn && recordingScBtn !==btn) {
recordingScBtn.classList.remove('recording');
recordingScBtn.textContent =customShortcuts[recordingScBtn.dataset.scAction] || 'Alt+Shift+H';
}
recordingScBtn =btn;
btn.classList.add('recording');
btn.textContent ='Nhấn tổ hợp phím...';
});
});
stResetShortcutsBtn.addEventListener('click',async () => {
customShortcuts ={...DEFAULT_SHORTCUTS };
await TeleCore.Storage.safeStorageSet({customShortcuts });
renderAll();
});
document.addEventListener('keydown',async (e) => {
if (recordingScBtn) {
e.preventDefault();
if (['Shift','Control','Alt','Meta'].includes(e.key)) return;
const parts =[];
if (e.ctrlKey) parts.push('Ctrl');
if (e.altKey) parts.push('Alt');
if (e.shiftKey) parts.push('Shift');
if (e.metaKey) parts.push('Meta');
parts.push(e.key.length ===1 ? e.key.toUpperCase() :e.key);
const combo =parts.join('+');
const act =recordingScBtn.dataset.scAction;
customShortcuts[act] =combo;
recordingScBtn.classList.remove('recording');
recordingScBtn =null;
await TeleCore.Storage.safeStorageSet({customShortcuts });
renderAll();
return;
}
if ((e.ctrlKey || e.altKey || e.metaKey) && !['Control','Alt','Shift','Meta'].includes(e.key)) {
const kParts =[];
if (e.ctrlKey || e.metaKey) kParts.push('Ctrl');
if (e.altKey) kParts.push('Alt');
if (e.shiftKey) kParts.push('Shift');
const kChar =e.code?.startsWith('Key')
? e.code.slice(3).toUpperCase()
:e.key ==='?'
? '/'
:(e.key.length ===1 ? e.key.toUpperCase() :e.key);
kParts.push(kChar);
const pressedCombo =kParts.join('+').toLowerCase();
const matchSc =(actKey) => String(customShortcuts[actKey] || '').toLowerCase() ===pressedCombo;
if (matchSc('wsHome')) {e.preventDefault();goHomeSmooth();return;}
if (matchSc('wsCourses')) {e.preventDefault();switchNav('courses');return;}
if (matchSc('wsFlashcards')) {e.preventDefault();switchNav('dashboard');return;}
if (matchSc('wsGrammar')) {e.preventDefault();switchNav('grammar');return;}
if (matchSc('wsWriting')) {e.preventDefault();switchNav('writing');return;}
if (matchSc('wsBooks')) {e.preventDefault();switchNav('books');return;}
if (matchSc('wsAtlas')) {e.preventDefault();switchNav('atlas');return;}
if (matchSc('wsSwitchLang')) {
  e.preventDefault();
  const ids = TeleCore.LearningTracks?.SUPPORTED_LANG_IDS || ['en','zh','ko','de','ja'];
  const nextL = ids[(ids.indexOf(getActiveLang()) + 1) % ids.length];
  switchStudyLanguageQuick(nextL);
  return;
}
if (matchSc('wsLookup') || (e.altKey && e.key.toLowerCase() ==='q')) {
e.preventDefault();
openCornerLookupWithWord('','',false);
return;
}
if (matchSc('wsToggleTheme')) {
e.preventDefault();
currentThemeMode =currentThemeMode ==='dark' ? 'light' :'dark';
await TeleCore.Storage.safeStorageSet({theme:currentThemeMode });
await applyFullThemeAndDesk(true);
return;
}
if (matchSc('wsShortcutSheet')) {
e.preventDefault();
openShortcutsCheatSheetModal();
return;
}
}
if (e.key ==='Escape') {
if (actionModal && !actionModal.classList.contains('hidden')) {
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal, () => modalCardBox?.classList.remove('modal-wide'));
else { modalCardBox?.classList.remove('modal-wide'); if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden'); }
return;
}
if (cornerLookupDrawer && !cornerLookupDrawer.classList.contains('hidden')) {
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(cornerLookupDrawer); else cornerLookupDrawer.classList.add('hidden');
return;
}
}
const tag =document.activeElement?.tagName;
if (tag ==='INPUT' || tag ==='TEXTAREA' || tag ==='SELECT') return;
if (currentNav ==='dashboard' && currentStageMode ==='review3d') {
if (e.code ==='Space' || e.key ==='Enter') {
e.preventDefault();
fc3dCard.classList.toggle('flipped');
} else if (e.key ==='ArrowRight') {
e.preventDefault();
navigate3dCard(1);
} else if (e.key ==='ArrowLeft') {
e.preventDefault();
navigate3dCard(-1);
} else if (e.key ==='1') submitSm2Rating('again');
else if (e.key ==='2') submitSm2Rating('hard');
else if (e.key ==='3') submitSm2Rating('good');
else if (e.key ==='4') submitSm2Rating('easy');
else if ((e.key.toLowerCase() ==='r' || e.key.toLowerCase() ==='s') && reviewQueue[reviewIndex]) {
speakText(reviewQueue[reviewIndex].word);
}
}
});
collapseSidebarBtn?.addEventListener('click', async () => {
  if ((window.innerWidth || 1280) < 768) {
    document.body.classList.remove('ios-drawer-open');
    return;
  }
  const collapsed = appLayout.classList.toggle('sidebar-collapsed');
  setTimeout(updateSidebarActivePill, 230);
  await TeleCore.Storage.safeStorageSet({ sidebarCollapsed: collapsed });
});

document.getElementById('mobileDrawerCloseBtn')?.addEventListener('click', () => {
  document.body.classList.remove('ios-drawer-open');
});

// Ensure mobile drawer hamburger, backdrop & bottom tabbar exist even on flashcards.html in mobile/split view
(() => {
  const syncMobileShellAdaptation = () => {
    const isMob = (window.innerWidth || 1280) <= 900;
    if (isMob && appLayout.classList.contains('sidebar-collapsed')) {
      appLayout.classList.remove('sidebar-collapsed');
    }
    if (TeleCore.Env?.isMobileDevice?.()) {
      document.querySelectorAll('[data-tooltip]').forEach((node) => {
        const raw = node.getAttribute('data-tooltip') || '';
        const cleaned = raw.replace(/\s*\((?:Ctrl|Alt|Shift|Cmd)[^)]*\)/gi, '').trim();
        if (cleaned !== raw) node.setAttribute('data-tooltip', cleaned);
      });
    }
  };

  if (!document.getElementById('iosDrawerToggleBtn')) {
    const sidebar = document.getElementById('leftSidebar');
    const topBarLeft = document.querySelector('.top-bar-left');
    if (sidebar && topBarLeft) {
      const menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.id = 'iosDrawerToggleBtn';
      menuBtn.className = 'icon-square-btn ios-only-btn';
      menuBtn.setAttribute('aria-label', 'Mở menu Tele Language');
      menuBtn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
      topBarLeft.prepend(menuBtn);

      const backdrop = document.createElement('div');
      backdrop.id = 'iosDrawerBackdrop';
      backdrop.className = 'ios-drawer-backdrop';
      document.body.appendChild(backdrop);

      const closeDrawer = () => document.body.classList.remove('ios-drawer-open');
      menuBtn.addEventListener('click', () => document.body.classList.toggle('ios-drawer-open'));
      backdrop.addEventListener('click', closeDrawer);

      const tabs = [
        { pillar: 'today', label: 'Hôm nay', svg: '<path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"/>' },
        { pillar: 'skills', label: 'Kỹ năng', svg: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>' },
        { pillar: 'vocab_ipa', label: 'Từ & IPA', svg: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/>' },
        { pillar: 'library', label: 'Đọc/Video', svg: '<rect x="2" y="4" width="20" height="16" rx="3.5"/><polygon points="10 8.5 16.2 12 10 15.5 10 8.5"/>' },
        { pillar: 'atlas', label: 'Bản đồ', svg: '<circle cx="12" cy="12" r="9.5"/><path d="M2.6 12h18.8"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>' },
        { pillar: 'settings', label: 'Cài đặt', svg: '<circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>' }
      ];

      const bottomNav = document.createElement('nav');
      bottomNav.id = 'iosBottomTabBar';
      bottomNav.className = 'ios-bottom-tabbar';
      bottomNav.setAttribute('aria-label', 'Điều hướng nhanh trên di động');
      tabs.forEach((t, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ios-tab-btn' + (i === 0 ? ' active' : '');
        btn.dataset.targetPillar = t.pillar;
        btn.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${t.svg}</svg><span>${t.label}</span>`;
        btn.addEventListener('click', () => {
          const orig = document.querySelector(`#sidebarNavMenu .sb-nav-item[data-pillar="${t.pillar}"]`);
          if (orig) orig.click();
          closeDrawer();
        });
        bottomNav.appendChild(btn);
      });
      document.body.appendChild(bottomNav);

      const syncTabs = () => {
        const activeOrig = document.querySelector('#sidebarNavMenu .sb-nav-item.active');
        const activePillar = activeOrig?.dataset?.pillar || 'today';
        bottomNav.querySelectorAll('.ios-tab-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.targetPillar === activePillar);
        });
      };
      sidebar.addEventListener('click', (e) => {
        if (e.target?.closest?.('.sb-nav-item')) {
          setTimeout(syncTabs, 25);
          if ((window.innerWidth || 1280) < 768) closeDrawer();
        }
      });
      const navMenu = document.getElementById('sidebarNavMenu');
      if (navMenu && typeof MutationObserver !== 'undefined') {
        new MutationObserver(syncTabs).observe(navMenu, { subtree: true, attributes: true, attributeFilter: ['class'] });
      }
    }
  }

  syncMobileShellAdaptation();
  window.addEventListener('resize', () => {
    syncMobileShellAdaptation();
    renderPillarSubtabStrip();
  }, { passive: true });
})();
navItems.forEach((btn) => {
btn.addEventListener('click',() => {
const pillar =btn.dataset.pillar;
const target =PILLAR_DEFAULT_NAV[pillar] || btn.dataset.nav || 'session';
if (target ==='dashboard' || target ==='videos') setStageMode('grid');
switchNav(target);
});
});
topOpenSidePanelBtn?.addEventListener('click',async () => {
try {
const win =await chrome.windows.getCurrent();
if (chrome.sidePanel?.open && win?.id) {
await chrome.sidePanel.open({windowId:win.id });
return;
}
} catch {}
chrome.runtime.sendMessage({type:'OPEN_SIDE_PANEL' });
});
sbCefrBtns.forEach((btn) => {
btn.addEventListener('click',() => {
sbCefrBtns.forEach((b) => b.classList.remove('active'));
btn.classList.add('active');
activeCefrFilter =btn.dataset.cefr || 'ALL';
vocabGridVisibleLimit =60;
TeleCore.Storage.safeStorageGet(['cefrFilterByLang']).then((st) => {
const nextMap = {...(st?.cefrFilterByLang || {}), [getActiveLang()]: activeCefrFilter};
TeleCore.Storage.safeStorageSet({cefrFilter:activeCefrFilter, cefrFilterByLang:nextMap});
});
renderVocabPacksShelf();
vocabLoopController?.render?.();
coursesController?.render?.();
grammarController?.setCefrFilter?.(activeCefrFilter);
bilingualReaderController?.setCefrFilter?.(activeCefrFilter);
vocabMasteryController?.setCefrFilter?.(activeCefrFilter);
renderMainViews();
if (currentNav ==='dashboard' && currentStageMode !=='grid') {
setStageMode(currentStageMode);
}
});
});
filterChips.forEach((chip) => {
chip.addEventListener('click',() => {
filterChips.forEach((c) => c.classList.remove('active'));
chip.classList.add('active');
activeCategoryFilter =chip.dataset.filter;
renderMainViews();
});
});
clearVideoFilterBtn.addEventListener('click',() => {
activeVideoIdFilter ='';
vocabSectionTitle.textContent ='🗂 Danh sách Từ vựng & Cụm từ';
renderMainViews();
});
let searchDebounceTimer = null;
let instantLookupSeq = 0;

const QUICK_STUDIO_COMMANDS = [
  { nav: 'dictation', keywords: ['nghe', 'chep', 'dictation', 'shadowing', 'chinh ta'], label: '🎧 Phòng Nghe chép & Shadowing' },
  { nav: 'aitutor', keywords: ['loi', 'so loi', 'mistake', 'streak', 'chuoi'], label: '📓 Sổ lỗi thông minh 2.0' },
  { nav: 'live_parallel', keywords: ['dich', 'song song', 'parallel', 'translate'], label: '⚡ Dịch Song Song 33 ngôn ngữ' },
  { nav: 'ipa', keywords: ['ipa', 'phat am', '44 am', 'pinyin', 'hangul'], label: '🗣 Bảng chuẩn Phát âm & IPA' },
  { nav: 'grammar', keywords: ['ngu phap', 'grammar', 'de thi', 'cau'], label: '📐 Ngữ pháp & Đề thi 45p' },
  { nav: 'courses', keywords: ['khoa hoc', 'lo trinh', 'course', 'a1', 'b1', 'b2', 'c1'], label: '🎓 Khoá học A1 → C1' },
  { nav: 'books', keywords: ['sach', 'truyen', 'doc', 'book', 'story'], label: '📖 Đọc sách Song ngữ' },
  { nav: 'dashboard', keywords: ['sm-2', 'flashcard', 'kho the', 'tu vung'], label: '🗂 Kho thẻ SM-2 của tôi' },
  { nav: 'tts_studio', keywords: ['tts', 'giong doc', 'mp3', 'audio'], label: '🎧 Phòng thu TTS 24kHz' },
  { nav: 'atlas', keywords: ['ban do', 'atlas', 'hoang sa', 'truong sa'], label: '🌍 Bản đồ Khám phá' }
];

function closeInstantLookupPopover() {
  if (!globalInstantLookupPopover) return;
  if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(globalInstantLookupPopover);
  else globalInstantLookupPopover.classList.add('hidden');
}

async function renderInstantLookupPopover(rawText) {
  if (!globalInstantLookupPopover) return;
  const q = String(rawText || '').trim();
  if (!q) {
    closeInstantLookupPopover();
    return;
  }
  const seq = ++instantLookupSeq;
  const lang = getActiveLang();
  const normQ = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const matchedCmds = QUICK_STUDIO_COMMANDS.filter((c) =>
    c.keywords.some((kw) => kw.includes(normQ) || normQ.includes(kw)) ||
    c.label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(normQ)
  ).slice(0, 4);

  const cleanWord = q.replace(/^[.,!?;:"'()\[\]]+|[.,!?;:"'()\[\]]+$/g, '').trim();
  const instantLex = TeleCore.DeepDict?.lookupLocalInstantLexicon?.(cleanWord, lang) || null;
  const localHit = TeleCore.DeepDict?.resolveEverydayOverride?.(cleanWord, cleanWord.toLowerCase(), cleanWord, lang);
  const curatedHit = lang === 'en' ? TeleCore.DeepDict?.CURATED_DEEP_LEXICON?.[cleanWord.toLowerCase()] : null;
  const ipaSync = TeleCore.DictationStudio?.resolveWordPhoneticSync?.(cleanWord, lang) || localHit?.phonetic || instantLex?.phonetic || curatedHit?.ipa || '';
  let meaningTxt = localHit?.primaryMeaning || instantLex?.meaning || curatedHit?.primaryVi || '';
  const posTxt = localHit?.pos || instantLex?.pos || curatedHit?.pos || 'Từ vựng';
  const exTxt = curatedHit?.examples?.[0]?.en || instantLex?.example || '';

  const drawPopover = (resolvedMeaning, resolvedIpa) => {
    if (seq !== instantLookupSeq) return;
    const isSaved = vocabList.some((v) => (v.lang || 'en') === lang && String(v.word || '').toLowerCase() === cleanWord.toLowerCase());
    if (globalInstantLookupPopover.classList.contains('hidden')) TeleCore.StudioSfx?.playPopBubble?.();
    if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(globalInstantLookupPopover); else globalInstantLookupPopover.classList.remove('hidden');
    globalInstantLookupPopover.replaceChildren(...[
      matchedCmds.length > 0
        ? el('div', { style: 'display:flex;flex-direction:column;gap:5px;' }, [
            el('div', { className: 'tele-ilp-section-lbl', text: '⚡ Chuyển nhanh phân hệ' }),
            el('div', { className: 'tele-ilp-cmd-list' },
              matchedCmds.map((cmd) =>
                el('button', {
                  type: 'button',
                  className: 'tele-ilp-cmd-chip',
                  text: cmd.label,
                  onClick: () => {
                    closeInstantLookupPopover();
                    switchNav(cmd.nav);
                  }
                })
              )
            )
          ])
        : null,
      el('div', { style: 'display:flex;flex-direction:column;gap:5px;' }, [
        el('div', { className: 'tele-ilp-section-lbl', text: '📖 Tra từ điển tức thì (Không rời bài đang học)' }),
        el('div', { className: 'tele-ilp-dict-card' }, [
          el('div', { className: 'tele-ilp-head' }, [
            el('div', { style: 'display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;' }, [
              el('span', { className: 'tele-ilp-word', text: cleanWord }),
              resolvedIpa ? el('span', { className: 'tele-ilp-ipa', text: resolvedIpa }) : null,
              el('span', { className: 'pill-badge', text: posTxt })
            ]),
            el('div', { style: 'display:flex;align-items:center;gap:6px;' }, [
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                style: 'height:28px;padding:0 9px;font-size:11.5px;',
                text: '🔊 Phát âm',
                onClick: () => speakText(cleanWord, 0.94, lang)
              }),
              el('button', {
                type: 'button',
                className: isSaved ? 'outline-action-btn' : 'emerald-action-btn',
                style: 'height:28px;padding:0 10px;font-size:11.5px;',
                text: isSaved ? '★ Đã lưu SM-2' : '☆ Lưu SM-2',
                onClick: async () => {
                  if (!isSaved) {
                    await saveWordDirectToSm2Deck({
                      word: cleanWord,
                      phonetic: resolvedIpa || '',
                      meaning: resolvedMeaning || 'Từ tra nhanh',
                      context: exTxt || cleanWord,
                      lang
                    });
                    drawPopover(resolvedMeaning, resolvedIpa);
                  }
                }
              })
            ])
          ]),
          el('div', { className: 'tele-ilp-meaning', text: resolvedMeaning || 'Bấm "Tra chuyên sâu" để phân tích đầy đủ ngữ cảnh & họ từ.' }),
          exTxt ? el('div', { className: 'tele-ilp-example', text: `VD: "${exTxt}"` }) : null,
          el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:4px;' }, [
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              style: 'height:27px;padding:0 9px;font-size:11.3px;',
              text: '🔍 Mở tra cứu chuyên sâu',
              onClick: () => {
                closeInstantLookupPopover();
                openCornerLookupWithWord(cleanWord, cleanWord, true);
              }
            }),
            currentNav === 'dashboard'
              ? el('span', { style: 'font-size:11px;color:var(--muted);', text: 'Đang lọc kho thẻ bên dưới' })
              : el('button', {
                  type: 'button',
                  className: 'outline-action-btn',
                  style: 'height:27px;padding:0 9px;font-size:11.3px;',
                  text: '🗂 Tìm trong Kho thẻ SM-2',
                  onClick: () => {
                    searchQuery = q;
                    closeInstantLookupPopover();
                    switchNav('dashboard');
                  }
                })
          ])
        ])
      ])
    ].filter(Boolean));
  };

  drawPopover(meaningTxt || '⏳ Đang tra nghĩa...', ipaSync);

  if (!meaningTxt && typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
    try {
      chrome.runtime.sendMessage({ type: 'TRANSLATE_TEXT', text: cleanWord, context: cleanWord, targetLang: 'vi' }, (resp) => {
        if (seq !== instantLookupSeq) return;
        if (resp?.ok) {
          const rawLive = resp.translatedText || resp.rankedGroups?.[0]?.meanings?.join(', ') || '';
          const liveM = (!TeleCore.DeepDict?.isEchoedUntranslated?.(rawLive, cleanWord, 'vi') && rawLive) || instantLex?.meaning || 'Chưa tìm thấy nghĩa phù hợp';
          const liveIpa = resp.phonetic ? (resp.phonetic.startsWith('/') ? resp.phonetic : `/${resp.phonetic}/`) : ipaSync;
          drawPopover(liveM, liveIpa);
        } else {
          drawPopover('Bấm "Mở tra cứu chuyên sâu" để xem giải nghĩa.', ipaSync);
        }
      });
    } catch {
      drawPopover('', ipaSync);
    }
  }
}

document.getElementById('sbQuickDictationBtn')?.addEventListener('click', () => switchNav('dictation'));
document.getElementById('sbQuickMistakesBtn')?.addEventListener('click', () => switchNav('aitutor'));
document.getElementById('stOpenDictShortcutsBtn')?.addEventListener('click', () => {
  const ctrl = ensureDictationStudioMounted();
  ctrl?.openShortcutRemapperModal?.();
});
window.addEventListener('tele:open-book-dictation', (ev) => {
  const bk = ev?.detail?.book;
  switchNav('dictation');
  const ctrl = ensureDictationStudioMounted();
  if (bk && ctrl?.openBookAsDictation) {
    setTimeout(() => ctrl.openBookAsDictation(bk), 50);
  }
});

globalSearchInput.addEventListener('focus', () => {
  if (globalSearchInput.value.trim()) renderInstantLookupPopover(globalSearchInput.value);
});

globalSearchInput.addEventListener('input', () => {
  clearTimeout(searchDebounceTimer);
  const val = globalSearchInput.value;
  searchDebounceTimer = setTimeout(() => {
    renderInstantLookupPopover(val);
    if (currentNav === 'dashboard' || currentNav === 'packs') {
      searchQuery = val;
      if (vocabMasteryController) vocabMasteryController.setExternalSearch(val);
      else renderVocabDeckGrid();
    }
  }, 110);
});

globalSearchInput.addEventListener('keydown', (ev) => {
  if (ev.isComposing || ev.keyCode === 229) return;
  if (ev.key === 'Escape') {
    ev.stopPropagation();
    closeInstantLookupPopover();
    if (globalSearchInput.value) {
      globalSearchInput.value = '';
      if (currentNav === 'dashboard' || currentNav === 'packs') {
        searchQuery = '';
        if (vocabMasteryController) vocabMasteryController.setExternalSearch('');
        else renderVocabDeckGrid();
      }
    }
    globalSearchInput.blur();
  } else if (ev.key === 'Enter' && globalSearchInput.value.trim()) {
    const firstCmd = globalInstantLookupPopover?.querySelector('.tele-ilp-cmd-chip');
    if (firstCmd && globalSearchInput.value.trim().length >= 3 && !TeleCore.DeepDict?.CURATED_DEEP_LEXICON?.[globalSearchInput.value.trim().toLowerCase()]) {
      // keep popover open for word lookup; user can tap chip or press Enter to open Deep Lookup if desired
    }
  }
});

document.addEventListener('click', (ev) => {
  const wrap = document.getElementById('globalSearchBoxWrap');
  if (wrap && !wrap.contains(ev.target)) {
    closeInstantLookupPopover();
  }
});

document.addEventListener('keydown', (ev) => {
  if (ev.key === '/' && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
    const tag = document.activeElement?.tagName?.toLowerCase() || '';
    const editable = document.activeElement?.isContentEditable;
    if (tag !== 'input' && tag !== 'textarea' && tag !== 'select' && !editable) {
      ev.preventDefault();
      globalSearchInput?.focus();
      globalSearchInput?.select();
    }
  }
});
modeGridBtn.addEventListener('click',() => setStageMode('grid'));
modeActiveRecallBtn.addEventListener('click',() => setStageMode('recall'));
mode3dReviewBtn.addEventListener('click',() => setStageMode('review3d'));
modeQuizBtn.addEventListener('click',() => setStageMode('quiz'));
quickWorldSelect?.addEventListener('change',async () => {
deskConfig.worldTheme =quickWorldSelect.value;
deskConfig.themeFollowsMascot =false;
if (deskConfig.customWallpaperSource !=='none') {
deskConfig.customWallpaperSource ='none';
}
await TeleCore.Storage.safeStorageSet({deskCustomization:deskConfig });
await applyFullThemeAndDesk(true);
if (currentNav ==='myspace') mySpaceController?.render();
});
dashThemeBtn.addEventListener('click',async () => {
currentThemeMode =currentThemeMode ==='dark' ? 'light' :'dark';
await TeleCore.Storage.safeStorageSet({theme:currentThemeMode });
await applyFullThemeAndDesk(true);
});
youtubeLaunchForm?.addEventListener('submit',(e) => {
e.preventDefault();
const rawUrl =ytUrlInput.value.trim();
if (!rawUrl) return;
ytUrlInput.value ='';
launchDirectYouTubeStudioUrl(rawUrl);
});
closeModalBtn.addEventListener('click',() => { if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal, () => modalCardBox?.classList.remove('modal-wide')); else { modalCardBox?.classList.remove('modal-wide'); if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden'); } });
actionModal.addEventListener('click',(e) => { if (e.target ===actionModal) { if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal, () => modalCardBox?.classList.remove('modal-wide')); else { modalCardBox?.classList.remove('modal-wide'); if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden'); } } });
quickAddModalBtn.addEventListener('click',() => {
const curLang = getActiveLang();
const langMeta = getActiveLangMeta();
modalTitle.textContent = `Thêm Thẻ Từ Vựng ${langMeta.nameVi}`;
const wordInp =el('input',{className:'form-control',placeholder:`Từ hoặc cụm từ ${langMeta.nameVi}...` });
const meanInp =el('input',{className:'form-control',placeholder:'Nghĩa tiếng Việt (để trống hệ thống sẽ tự tra)...' });
const ctxInp =el('input',{className:'form-control',placeholder:`Câu ví dụ ngữ cảnh bằng ${langMeta.nameVi}...` });
const imgInp =el('input',{className:'form-control',placeholder:'Link ảnh HTTPS riêng (tuỳ chọn — để trống sẽ tự tìm ảnh thực tế)...' });
const saveBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:`Lưu vào Kho Thẻ ${langMeta.nameVi}`,
onClick:async () => {
const w =wordInp.value.trim();
if (!w) return;
let meaning =meanInp.value.trim();
let phonetic ='';
if (!meaning) {
const resp =await new Promise((r) => chrome.runtime.sendMessage({type:'TRANSLATE_TEXT',text:w,sourceLang:curLang,context:ctxInp.value.trim() },r));
meaning =resp?.translatedText || w;
phonetic =resp?.phonetic || '';
}
vocabList.unshift({
id:`${curLang}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
deckId:`custom_${curLang}`,
deckName:`Tự thêm (${langMeta.shortNameVi})`,
word:w,
translation:meaning,
allMeanings:meaning,
phonetic,
grammarTag:w.includes(' ') && curLang === 'en' ? 'Collocation' :'Từ vựng',
cefrLevel:langMeta.levelMap?.[userProfile?.levelTier || 'B1']?.badge || 'B1',
context:ctxInp.value.trim() || w,
imageUrl:TeleCore.Schema.sanitizeHttpsUrl(imgInp.value.trim()),
lang:curLang,
studyLanguage:curLang,
sourceType:'manual',
mastered:false,
reviewCount:0,
interval:0,
easeFactor:2.5,
nextReviewAt:0,
createdAt:new Date().toISOString()
});
vocabClearedIntentionally =false;
await TeleCore.Storage.safeStorageSet({vocabList,vocabClearedIntentionally:false });
await logDailyStudyActivity();
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
renderAll();
}
});
modalBody.replaceChildren(wordInp,meanInp,ctxInp,imgInp,saveBtn);
if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(actionModal); else actionModal.classList.remove('hidden');
});
openAiTopicBtn.addEventListener('click',() => {
const curLang = getActiveLang();
const langMeta = getActiveLangMeta();
const curBadge = langMeta.levelMap?.[userProfile?.levelTier || 'B1']?.badge || userProfile.currentCefr || 'B1';
modalTitle.textContent = `✨ AI Tạo 6 Từ/Cụm ${langMeta.nameVi} Theo Chủ Đề`;
const topicInp =el('input',{className:'form-control',placeholder:'Chủ đề (VD: Công nghệ, Du lịch, Đời sống, Phỏng vấn)...' });
const status =el('div',{className:'feedback-line' });
const genBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:`✨ Tạo 6 mục ${langMeta.nameVi}`,
onClick:() => {
const topic =topicInp.value.trim();
if (!topic) return;
genBtn.disabled =true;
status.textContent =`⏳ AI đang biên soạn từ vựng ${langMeta.nameVi}...`;
chrome.runtime.sendMessage({type:'AI_GENERATE_VOCAB',studyLanguage:curLang,topic,count:6,cefrLevel:curBadge },async (resp) => {
genBtn.disabled =false;
if (!resp?.ok || !Array.isArray(resp.items)) {
status.style.color ='#DC2626';
status.textContent =`⚠️ ${resp?.error || 'Cần nhập API Key trong Cài đặt.'}`;
return;
}
resp.items.forEach((it) => {
if (!it.word) return;
vocabList.unshift({
id:`ai_${curLang}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
deckId:`ai_topic_${curLang}`,
deckName:`${topic} (${langMeta.shortNameVi})`,
lang: curLang,
studyLanguage: curLang,
word:it.word,
translation:it.translation || '',
phonetic:it.phonetic || '',
grammarTag:it.grammarTag || 'Collocation',
cefrLevel:it.cefrLevel || 'B1',
nuanceNote:it.nuanceNote || '',
context:it.context || '',
sourceType:'ai',
mastered:false,
reviewCount:0,
interval:0,
easeFactor:2.5,
nextReviewAt:0,
createdAt:new Date().toISOString()
});
});
vocabClearedIntentionally =false;
await TeleCore.Storage.safeStorageSet({vocabList,vocabClearedIntentionally:false });
if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
switchNav('dashboard');
});
}
});
modalBody.replaceChildren(topicInp,status,genBtn);
if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(actionModal); else actionModal.classList.remove('hidden');
});
function triggerFileDownload(name,content,mime) {
const blob =new Blob([content],{type:mime });
const u =URL.createObjectURL(blob);
const a =document.createElement('a');
a.href =u;
a.download =name;
a.click();
URL.revokeObjectURL(u);
}
const handleFullBackupExport =async () => {
const jsonStr =await TeleCore.Portability.buildFullBackupJsonString();
triggerFileDownload(`tele-language-v5.6-backup-${getIsoDateStr()}.json`,jsonStr,'application/json;charset=utf-8');
if (stPortabilityFeedback) {
stPortabilityFeedback.style.color ='#10B981';
stPortabilityFeedback.textContent ='✓ Đã xuất toàn bộ dữ liệu học tập (.JSON) thành công!';
}
};
const handleAnkiCsvExport =() => {
const scoped = getScopedVocabList();
const exportArr = scoped.length > 0 ? scoped : vocabList;
if (!exportArr.length) return;
const csvStr =TeleCore.Portability.buildAnkiQuizletCsvString(exportArr);
triggerFileDownload(`tele-language-anki-${getActiveLang()}-${getIsoDateStr()}.csv`,csvStr,'text/csv;charset=utf-8');
if (stPortabilityFeedback) {
stPortabilityFeedback.style.color ='#10B981';
stPortabilityFeedback.textContent =`✓ Đã xuất ${exportArr.length} thẻ (${getActiveLangMeta().nameVi}) ra chuẩn Anki/Quizlet (.CSV)!`;
}
};
dashExportJsonBtn?.addEventListener('click',handleFullBackupExport);
stFullExportJsonBtn?.addEventListener('click',handleFullBackupExport);
dashExportCsvBtn?.addEventListener('click',handleAnkiCsvExport);
stExportAnkiCsvBtn?.addEventListener('click',handleAnkiCsvExport);
dashImportBtn?.addEventListener('click',() => dashImportInput?.click());
stImportDataBtn?.addEventListener('click',() => dashImportInput?.click());
dashImportInput?.addEventListener('change',async () => {
const file =dashImportInput.files?.[0];
if (!file) return;
try {
const rawText =await file.text();
const parsed =TeleCore.Portability.parseImportedDataPayload(rawText,file.name);
if (!parsed?.ok) {
if (stPortabilityFeedback) {
stPortabilityFeedback.style.color ='#DC2626';
stPortabilityFeedback.textContent =`⚠ ${parsed?.error || 'Tệp không hợp lệ.'}`;
}
} else {
const res =await TeleCore.Portability.applyImportedDataPayload(parsed);
const latest =await TeleCore.Storage.safeStorageGet(['vocabList','studyActivityDays','userLearningProfile']);
vocabList =Array.isArray(latest.vocabList) ? latest.vocabList :vocabList;
studyActivityDays =latest.studyActivityDays || studyActivityDays;
if (latest.userLearningProfile) userProfile =TeleCore.Schema.ensureValidProfile(latest.userLearningProfile);
if (stPortabilityFeedback) {
stPortabilityFeedback.style.color ='#10B981';
stPortabilityFeedback.textContent =`✓ Nhập thành công (+${res.addedWords} từ mới • Tổng kho: ${res.totalWords} thẻ)!`;
}
renderAll();
}
} catch {}
dashImportInput.value ='';
});
const topCloudAccountBtn =document.getElementById('topCloudAccountBtn');
const stCloudUnconfiguredBanner =document.getElementById('stCloudUnconfiguredBanner');
const stCloudAuthFormBox =document.getElementById('stCloudAuthFormBox');
const stCloudLoggedBox =document.getElementById('stCloudLoggedBox');
const stCloudIdInput =document.getElementById('stCloudIdInput');
const stCloudPwdInput =document.getElementById('stCloudPwdInput');
const stCloudTogglePwdBtn =document.getElementById('stCloudTogglePwdBtn');
const stCloudLoginBtn =document.getElementById('stCloudLoginBtn');
const stCloudSignupBtn =document.getElementById('stCloudSignupBtn');
const stCloudAvatar =document.getElementById('stCloudAvatar');
const stCloudUserTitle =document.getElementById('stCloudUserTitle');
const stCloudMetaLine =document.getElementById('stCloudMetaLine');
const stCloudLogoutBtn =document.getElementById('stCloudLogoutBtn');
const stCloudFeedback =document.getElementById('stCloudFeedback');

function formatDashSyncTime(tsMs) {
const ms =Number(tsMs) || 0;
if (!ms) return 'Chưa đồng bộ lần nào';
const sec =Math.max(0,Math.round((Date.now() - ms) / 1000));
if (sec < 10) return 'Vừa xong';
if (sec < 60) return `${sec} giây trước`;
const mins =Math.round(sec / 60);
if (mins < 60) return `${mins} phút trước`;
const d =new Date(ms);
return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')} ngày ${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth() + 1).padStart(2,'0')}`;
}

function setDashCloudFeedback(msg,isError =false) {
if (!stCloudFeedback) return;
stCloudFeedback.style.color =isError ? '#DC2626' :'#10B981';
stCloudFeedback.textContent =msg || '';
}

async function refreshDashboardCloudAccountUI() {
const st =await TeleCore.AccountSync?.getAccountStatus?.();
if (!st) return;
if (!st.configured) {
stCloudUnconfiguredBanner?.classList.remove('hidden');
stCloudAuthFormBox?.classList.remove('hidden');
stCloudLoggedBox?.classList.add('hidden');
if (stCloudSyncStatus) stCloudSyncStatus.textContent ='💾 Chế độ Cục bộ + .JSON';
if (topCloudAccountBtn) topCloudAccountBtn.textContent ='💾 Sao lưu .JSON';
return;
}
stCloudUnconfiguredBanner?.classList.add('hidden');
if (st.loggedIn) {
stCloudAuthFormBox?.classList.add('hidden');
stCloudLoggedBox?.classList.remove('hidden');
const handle =st.isVirtualEmail ? `@${st.displayUsername || st.username}` :(st.email || st.displayUsername);
if (stCloudUserTitle) stCloudUserTitle.textContent =handle;
if (stCloudAvatar) {
stCloudAvatar.textContent =String(st.displayUsername || st.username || 'U').replace(/^@+/,'').charAt(0).toUpperCase() || 'U';
}
if (stCloudMetaLine) {
stCloudMetaLine.textContent =`Kho hiện tại: ${vocabList.length} từ vựng • Đồng bộ gần nhất: ${formatDashSyncTime(st.lastSyncAtMs)}`;
}
if (stCloudSyncStatus) {
stCloudSyncStatus.textContent =st.lastSyncStatus ==='syncing'
? '⏳ Đang đồng bộ đám mây...'
:st.lastSyncStatus ==='error'
? '⚠ Đang chờ kết nối mạng'
:`☁ Đã đồng bộ (${handle})`;
}
if (topCloudAccountBtn) {
topCloudAccountBtn.textContent =`☁ @${String(st.username || 'user').slice(0,14)}`;
}
} else {
stCloudAuthFormBox?.classList.remove('hidden');
stCloudLoggedBox?.classList.add('hidden');
if (stCloudSyncStatus) {
stCloudSyncStatus.textContent =st.needsReauth ? '⚠ Phiên hết hạn — Đăng nhập lại' :'☁ Đám mây: Chưa đăng nhập';
}
if (topCloudAccountBtn) {
topCloudAccountBtn.textContent ='☁ Đăng nhập lưu mây';
}
if (st.needsReauth && stCloudIdInput && !stCloudIdInput.value && st.username) {
stCloudIdInput.value =st.isVirtualEmail ? st.username :(st.email || st.username);
}
}
}

topCloudAccountBtn?.addEventListener('click',() => {
switchNav('settings');
setTimeout(() => {
document.getElementById('stCloudStudioCard')?.scrollIntoView({behavior:'smooth',block:'start' });
if (!stCloudAuthFormBox?.classList.contains('hidden')) stCloudIdInput?.focus?.();
},80);
});

stCloudTogglePwdBtn?.addEventListener('click',() => {
if (!stCloudPwdInput) return;
const hidden =stCloudPwdInput.type ==='password';
stCloudPwdInput.type =hidden ? 'text' :'password';
stCloudTogglePwdBtn.textContent =hidden ? 'Ẩn' :'Hiện';
});

async function handleDashCloudAuth(mode) {
const identifier =String(stCloudIdInput?.value || '').trim();
const password =String(stCloudPwdInput?.value || '');
if (!identifier || !password) {
setDashCloudFeedback('⚠ Vui lòng nhập đầy đủ Tên tài khoản (hoặc Email) và Mật khẩu.',true);
return;
}
setDashCloudFeedback(mode ==='signup' ? '⏳ Đang tạo tài khoản mới & đồng bộ dữ liệu...' :'⏳ Đang đăng nhập & khôi phục dữ liệu từ đám mây...');
if (stCloudLoginBtn) stCloudLoginBtn.disabled =true;
if (stCloudSignupBtn) stCloudSignupBtn.disabled =true;
const res =await TeleCore.Storage.safeSendMessage({
type:mode ==='signup' ? 'CLOUD_AUTH_SIGNUP' :'CLOUD_AUTH_LOGIN',
identifier,
password
});
if (stCloudLoginBtn) stCloudLoginBtn.disabled =false;
if (stCloudSignupBtn) stCloudSignupBtn.disabled =false;
if (!res?.ok) {
setDashCloudFeedback(`⚠ ${res?.error || 'Không thể xác thực tài khoản.'}`,true);
return;
}
if (stCloudPwdInput) stCloudPwdInput.value ='';
const latest =await TeleCore.Storage.safeStorageGet([
'vocabList','vocabDecks','savedVideos','studyActivityDays','userLearningProfile','dailyStudySession','deskCustomization','subtitleStyleConfig','theme'
]);
vocabList =Array.isArray(latest.vocabList) ? latest.vocabList :vocabList;
vocabDecks =Array.isArray(latest.vocabDecks) ? latest.vocabDecks :vocabDecks;
savedVideos =Array.isArray(latest.savedVideos) ? latest.savedVideos :savedVideos;
studyActivityDays =latest.studyActivityDays || studyActivityDays;
if (latest.userLearningProfile) userProfile =TeleCore.Schema.ensureValidProfile(latest.userLearningProfile);
if (latest.deskCustomization) deskConfig =TeleCore.Schema.ensureValidDesk(latest.deskCustomization);
if (latest.subtitleStyleConfig) subConfig =TeleCore.Schema.ensureValidSubtitleConfig(latest.subtitleStyleConfig);
if (latest.dailyStudySession) dailySession =TeleCore.Schema.ensureTodaySession(latest.dailyStudySession,Number(deskConfig.sessionGoalMins) || 12);
currentThemeMode =latest.theme ==='dark' ? 'dark' :'light';
await applyFullThemeAndDesk(false);
renderAll();
await refreshDashboardCloudAccountUI();
setDashCloudFeedback(`✓ ${res.message || 'Đã đồng bộ tài khoản đám mây thành công!'}`);
}

stCloudLoginBtn?.addEventListener('click',() => handleDashCloudAuth('login'));
stCloudSignupBtn?.addEventListener('click',() => handleDashCloudAuth('signup'));
stCloudPwdInput?.addEventListener('keydown',(e) => {
if (e.key ==='Enter') {
e.preventDefault();
handleDashCloudAuth('login');
}
});

stSyncCloudNowBtn?.addEventListener('click',async () => {
if (stCloudSyncStatus) stCloudSyncStatus.textContent ='⏳ Đang đồng bộ 2 chiều...';
setDashCloudFeedback('⏳ Đang gộp dữ liệu 2 chiều với đám mây...');
stSyncCloudNowBtn.disabled =true;
const res =await TeleCore.Storage.safeSendMessage({type:'CLOUD_SYNC_NOW',reason:'dashboard_manual' });
stSyncCloudNowBtn.disabled =false;
await refreshDashboardCloudAccountUI();
if (!res?.ok) {
setDashCloudFeedback(`⚠ ${res?.error || 'Không thể đồng bộ lúc này.'}`,true);
return;
}
setDashCloudFeedback(`✓ ${res.message || 'Đã đồng bộ dữ liệu 2 chiều thành công!'}`);
});

stCloudLogoutBtn?.addEventListener('click',async () => {
stCloudLogoutBtn.disabled =true;
setDashCloudFeedback('⏳ Đang sao lưu & đăng xuất...');
try { localStorage.removeItem('teleCloudSessionMirrorV1'); } catch {}
TeleCore.AccountSync?.prepareUiForLogout?.();
TeleCore.AccountSync?.purgeWindowSessionMirrorsSync?.();
let res =await TeleCore.Storage.safeSendMessage({type:'CLOUD_AUTH_LOGOUT' }, 8500);
if (!res?.ok && TeleCore.AccountSync?.signOut) {
  res =await TeleCore.AccountSync.signOut();
}
try { localStorage.removeItem('teleCloudSessionMirrorV1'); } catch {}
TeleCore.AccountSync?.purgeWindowSessionMirrorsSync?.();
wipeDashboardRamOnLogout();
stCloudLogoutBtn.disabled =false;
await refreshDashboardCloudAccountUI();
setDashCloudFeedback(`✓ ${res?.message || 'Đã đăng xuất tài khoản đám mây.'}`);
await TeleCore.AccountSync?.forceLockAuthGateNow?.();
});
stAiProvider.addEventListener('change',() => stOpenAiBaseWrap.classList.toggle('hidden',stAiProvider.value !=='openai'));
stSaveAiBtn.addEventListener('click',async () => {
await TeleCore.Storage.safeStorageSet({
aiProvider:stAiProvider.value,
aiModel:stAiModel.value.trim() || (stAiProvider.value ==='gemini' ? 'gemini-2.5-flash' :'gpt-4o-mini'),
aiBaseUrl:stAiBaseUrl.value.trim() || 'https://api.openai.com/v1',
aiApiKey:stAiKey.value.trim()
});
stAiFeedback.style.color ='#16A34A';
stAiFeedback.textContent ='✓ Đã lưu cấu hình AI!';
});
stTestAiBtn.addEventListener('click',() => {
stAiFeedback.textContent ='⏳ Đang kiểm tra kết nối...';
chrome.runtime.sendMessage({
type:'TEST_AI_CONNECTION',
config:{aiProvider:stAiProvider.value,aiModel:stAiModel.value.trim(),aiBaseUrl:stAiBaseUrl.value.trim(),aiApiKey:stAiKey.value.trim() }
},(res) => {
stAiFeedback.style.color =res?.ok ? '#16A34A' :'#DC2626';
stAiFeedback.textContent =res?.ok ? `✓ Kết nối ổn định (${res.latencyMs}ms)!` :`⚠️ ${res?.error || 'Thất bại.'}`;
});
});
stClearCacheBtn.addEventListener('click',() => {
chrome.runtime.sendMessage({type:'CLEAR_LRU_CACHE' },() => switchNav('settings'));
});
const handleCopyDevEmail =async (btnEl) => {
await navigator.clipboard.writeText('thang13108@gmail.com');
const orig =btnEl.textContent;
btnEl.textContent ='✓ Đã chép!';
setTimeout(() => {btnEl.textContent =orig;},1800);
};
openRoadmapModalBtn?.addEventListener('click',openRoadmapModal);
deckFilterSelect?.addEventListener('change',() => {
activeDeckFilter =deckFilterSelect.value;
vocabGridVisibleLimit =60;
renderVocabDeckGrid();
if (currentStageMode !=='grid') setStageMode(currentStageMode);
});
const clearAllVocabBtn =document.getElementById('clearAllVocabBtn');
const statusFilterSelect =document.getElementById('statusFilterSelect');
const cefrDeckQuickSelect =document.getElementById('cefrDeckQuickSelect');

function openClearAllVocabConfirmationModal() {
  const curLang = getActiveLang();
  const langMeta = getActiveLangMeta();
  const scopedAll = getScopedVocabList();
  const totalCount = scopedAll.length;
  const filteredItems = getFilteredVocab();
  const filteredCount =filteredItems.length;
  const hasSpecificFilter =
    activeDeckFilter !=='all' ||
    activeStatusFilter !=='all' ||
    activeCefrFilter !=='ALL' ||
    Boolean(activeVideoIdFilter) ||
    Boolean(String(searchQuery || '').trim());

  modalTitle.textContent = `🗑️ Xoá Từ Vựng Kho Thẻ ${langMeta.nameVi} (Không ảnh hưởng ngôn ngữ khác)`;
  modalCardBox?.classList.remove('modal-wide');

  const statusMsg =el('div',{className:'feedback-line',style:'min-height:18px;font-weight:700;' });

  const deleteFilteredBtn =el('button',{
    type:'button',
    className:'outline-action-btn',
    disabled:!hasSpecificFilter || filteredCount ===0 || filteredCount ===totalCount,
    text:hasSpecificFilter && filteredCount > 0 && filteredCount < totalCount
      ? `🗂 Xoá ${filteredCount.toLocaleString()} thẻ thuộc bộ lọc đang chọn`
      :'🗂 Xoá bộ từ đang lọc (Hãy chọn 1 bộ từ cụ thể nếu chỉ muốn xoá lẻ)',
    onClick:async () => {
      if (!filteredCount) return;
      deleteFilteredBtn.disabled =true;
      wipeAllBtn.disabled =true;
      statusMsg.style.color ='var(--emerald)';
      statusMsg.textContent ='⏳ Đang xoá các thẻ theo bộ lọc & đồng bộ đám mây...';

      const removeIdSet =new Set(filteredItems.map((x) => x.id));
      const removeWordKeys =filteredItems.map((x) => String(x.word || '').trim().toLowerCase()).filter(Boolean);
      const tombStore =await TeleCore.Storage.safeStorageGet(['deletedVocabTombstones']);
      const nextTombs ={...(tombStore?.deletedVocabTombstones || {}) };
      const nowMs =Date.now();
      removeWordKeys.forEach((wk) => { nextTombs[`${curLang}::${wk}`] = nowMs; if (curLang === 'en') nextTombs[wk] = nowMs; });

      vocabList =vocabList.filter((v) => !removeIdSet.has(v.id));
      if (activeDeckFilter !=='all' && !vocabList.some((v) => v.deckId ===activeDeckFilter)) {
        vocabDecks =vocabDecks.filter((d) => d.id !==activeDeckFilter);
        activeDeckFilter ='all';
      }
      const becameEmpty =vocabList.length ===0;
      if (becameEmpty) vocabClearedIntentionally =true;

      await TeleCore.Storage.safeStorageSet({
        vocabList,
        vocabDecks,
        vocabClearedIntentionally,
        deletedVocabTombstones:nextTombs
      });
      await TeleCore.AccountSync?.pushToCloudNow?.({reason:'clear_filtered_vocab' }).catch(() => {});
      chrome.runtime?.sendMessage?.({type:'REFRESH_BADGE' });

      if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
      renderAll();
    }
  });

  const wipeAllBtn =el('button',{
    type:'button',
    className:'danger-solid-btn',
    text:`🗑️ Làm trống sạch 100% Kho thẻ (${totalCount.toLocaleString()} từ) để học bộ mới`,
    onClick:async () => {
      deleteFilteredBtn.disabled =true;
      wipeAllBtn.disabled =true;
      statusMsg.style.color ='#EF4444';
      statusMsg.textContent ='⏳ Đang làm trống 100% Kho thẻ & đồng bộ lên tài khoản đám mây...';

      const tombStore =await TeleCore.Storage.safeStorageGet(['deletedVocabTombstones']);
      const nextTombs ={...(tombStore?.deletedVocabTombstones || {}) };
      const nowMs =Date.now();
      scopedAll.forEach((v) => {
        const wk = String(v?.word || '').trim().toLowerCase();
        if (wk) {
          nextTombs[`${curLang}::${wk}`] = nowMs;
          if (curLang === 'en') nextTombs[wk] = nowMs;
        }
      });

      vocabList = vocabList.filter((v) => !itemMatchesActiveLang(v));
      vocabDecks = vocabDecks.filter((d) => (d.lang || 'en') !== curLang);
      reviewQueue = [];
      reviewIndex = 0;
      activeDeckFilter = 'all';
      activeStatusFilter = 'all';
      activeCefrFilter = 'ALL';
      activeVideoIdFilter = '';
      searchQuery = '';
      if (globalSearchInput) globalSearchInput.value = '';
      if (statusFilterSelect) statusFilterSelect.value = 'all';
      if (cefrDeckQuickSelect) cefrDeckQuickSelect.value = 'ALL';
      vocabClearedIntentionally = true;

      await TeleCore.Storage.safeStorageSet({
        vocabList,
        vocabDecks,
        activeDeckId: '',
        vocabClearedIntentionally: vocabList.length === 0,
        deletedVocabTombstones: nextTombs
      });
      await TeleCore.AccountSync?.pushToCloudNow?.({reason:'wipe_100pct_vocab_vault' }).catch(() => {});
      chrome.runtime?.sendMessage?.({type:'REFRESH_BADGE' });

      if (TeleCore.StudioMotion?.gracefulHide) TeleCore.StudioMotion.gracefulHide(actionModal); else actionModal.classList.add('hidden');
      setStageMode('grid');
      renderAll();
    }
  });

  const cancelBtn =el('button',{
    type:'button',
    className:'outline-action-btn',
    text:'Huỷ bỏ — Giữ nguyên kho thẻ',
    onClick:() => actionModal.classList.add('hidden')
  });

  modalBody.replaceChildren(
    el('p',{
      style:'font-size:13.2px;color:var(--muted);margin:0 0 6px;line-height:1.5;',
      text:`Kho thẻ hiện tại của tài khoản bạn đang có ${totalCount.toLocaleString()} thẻ từ vựng. Vui lòng chọn phạm vi bạn muốn xoá:`
    }),
    el('div',{className:'clear-vocab-choice-card' },[
      el('strong',{style:'font-size:14px;color:var(--text);',text:'1️⃣ Xoá riêng bộ từ / nhóm thẻ đang lọc hiện tại' }),
      el('span',{
        style:'font-size:12.3px;color:var(--muted);line-height:1.45;',
        text:hasSpecificFilter
          ? `Chỉ xoá ${filteredCount.toLocaleString()} thẻ đang hiển thị theo bộ lọc hiện tại, giữ nguyên ${(totalCount - filteredCount).toLocaleString()} thẻ còn lại.`
          :'Bạn đang chọn «Tất cả bộ từ». Nếu chỉ muốn xoá một bộ từ lẻ, hãy chọn bộ từ đó ở thanh lọc trước.'
      }),
      deleteFilteredBtn
    ]),
    el('div',{className:'clear-vocab-choice-card danger-wipe' },[
      el('strong',{style:'font-size:14px;color:#EF4444;',text:'2️⃣ Làm trống sạch 100% Kho thẻ để học bộ từ mới từ đầu' }),
      el('span',{
        style:'font-size:12.3px;color:var(--muted);line-height:1.45;',
        text:'Đưa bộ đếm về 0 từ, đặt cờ ghi nhớ theo tài khoản để KHÔNG tự nạp đè lại gói 3000 từ mặc định khi tải lại trang hay đăng nhập lại, và đồng bộ ngay trạng thái trống lên đám mây.'
      }),
      wipeAllBtn
    ]),
    statusMsg,
    el('div',{style:'display:flex;justify-content:flex-end;margin-top:4px;' },[cancelBtn])
  );

  if (TeleCore.StudioMotion?.gracefulShow) TeleCore.StudioMotion.gracefulShow(actionModal); else actionModal.classList.remove('hidden');
}

clearAllVocabBtn?.addEventListener('click',openClearAllVocabConfirmationModal);
const stRestoreSnapshotBtn =document.getElementById('stRestoreSnapshotBtn');
const stSiteAllowlistInput =document.getElementById('stSiteAllowlistInput');
const stSiteBlocklistInput =document.getElementById('stSiteBlocklistInput');
const stSaveSitePolicyBtn =document.getElementById('stSaveSitePolicyBtn');
const stSitePolicyFeedback =document.getElementById('stSitePolicyFeedback');
statusFilterSelect?.addEventListener('change',() => {
activeStatusFilter =statusFilterSelect.value || 'all';
vocabGridVisibleLimit =60;
renderVocabDeckGrid();
if (currentStageMode !=='grid') setStageMode(currentStageMode);
});
cefrDeckQuickSelect?.addEventListener('change',() => {
activeCefrFilter =cefrDeckQuickSelect.value || 'ALL';
sbCefrBtns.forEach((b) => b.classList.toggle('active',(b.dataset.cefr || 'ALL') ===activeCefrFilter));
TeleCore.Storage.safeStorageGet(['cefrFilterByLang']).then((st) => {
const nextMap = {...(st?.cefrFilterByLang || {}), [getActiveLang()]: activeCefrFilter};
TeleCore.Storage.safeStorageSet({cefrFilter:activeCefrFilter, cefrFilterByLang:nextMap});
});
vocabGridVisibleLimit =60;
renderVocabDeckGrid();
if (currentStageMode !=='grid') setStageMode(currentStageMode);
});
stRestoreSnapshotBtn?.addEventListener('click',async () => {
const snaps =await TeleCore.Portability.listRestoreSnapshots(1);
if (!snaps.length) {
if (stPortabilityFeedback) {
stPortabilityFeedback.style.color ='#F59E0B';
stPortabilityFeedback.textContent ='ℹ Chưa có bản sao lưu tự động nào được ghi nhận.';
}
return;
}
const rb =await TeleCore.Portability.rollbackToSnapshot(snaps[0].id);
if (rb?.ok) {
const latest =await TeleCore.Storage.safeStorageGet(['vocabList','studyActivityDays','userLearningProfile']);
vocabList =Array.isArray(latest.vocabList) ? latest.vocabList :vocabList;
studyActivityDays =latest.studyActivityDays || studyActivityDays;
if (latest.userLearningProfile) userProfile =TeleCore.Schema.ensureValidProfile(latest.userLearningProfile);
renderAll();
if (stPortabilityFeedback) {
stPortabilityFeedback.style.color ='#10B981';
stPortabilityFeedback.textContent =`✓ Đã khôi phục an toàn bản sao lưu tự động (${rb.vocabCount} thẻ từ)!`;
}
}
});
const modToggleMap =[
['stModMaster','extensionEnabled',true],
['stModSelection','selectionTooltip',true],
['stModDblClick','doubleClickTranslate',true],
['stModHighlight','highlightSavedWords',true],
['stModChunking','phraseChunkingEnabled',true],
['stModHoverPause','hoverAutoPause',false]
];
TeleCore.Storage.safeStorageGet([
...modToggleMap.map((m) => m[1]),
'siteAllowlist',
'siteBlocklist',
'excludedDomains'
]).then((cfgInit) => {
modToggleMap.forEach(([domId,key,defVal]) => {
const elChk =document.getElementById(domId);
if (!elChk) return;
elChk.checked =cfgInit[key] !==undefined ? Boolean(cfgInit[key]) :defVal;
elChk.addEventListener('change',() => {
TeleCore.Storage.safeStorageSet({[key]:elChk.checked });
});
});
if (stSiteAllowlistInput && Array.isArray(cfgInit.siteAllowlist)) {
stSiteAllowlistInput.value =cfgInit.siteAllowlist.join('\n');
}
const mergedBlock =Array.from(new Set([
...(Array.isArray(cfgInit.siteBlocklist) ? cfgInit.siteBlocklist :[]),
...(Array.isArray(cfgInit.excludedDomains) ? cfgInit.excludedDomains :[])
]));
if (stSiteBlocklistInput && mergedBlock.length) {
stSiteBlocklistInput.value =mergedBlock.join('\n');
}
const stAutoPauseChk =document.getElementById('stModAutoPauseSuggest');
if (stAutoPauseChk) {
stAutoPauseChk.checked =Boolean(subConfig?.autoPauseSuggestEnabled);
stAutoPauseChk.addEventListener('change',async () => {
subConfig =TeleCore.Schema.ensureValidSubtitleConfig({...(subConfig || {}),autoPauseSuggestEnabled:Boolean(stAutoPauseChk.checked) });
await TeleCore.Storage.safeStorageSet({subtitleStyleConfig:subConfig });
});
}
});
stSaveSitePolicyBtn?.addEventListener('click',async () => {
const parseLines =(raw) =>
String(raw || '')
.split(/\r?\n|,/)
.map((s) => TeleCore.SitePolicy.normalizeDomainRule(s))
.filter(Boolean);
const siteAllowlist =parseLines(stSiteAllowlistInput?.value);
const siteBlocklist =parseLines(stSiteBlocklistInput?.value);
await TeleCore.Storage.safeStorageSet({siteAllowlist,siteBlocklist,excludedDomains:siteBlocklist });
if (stSitePolicyFeedback) {
stSitePolicyFeedback.style.color ='#10B981';
stSitePolicyFeedback.textContent =`✓ Đã lưu danh sách (${siteAllowlist.length} cho phép • ${siteBlocklist.length} loại trừ)!`;
}
});
const stOwnerPwdInput =document.getElementById('stOwnerPwdInput');
const stVerifyOwnerBtn =document.getElementById('stVerifyOwnerBtn');
const stOwnerVerifyFeedback =document.getElementById('stOwnerVerifyFeedback');
stVerifyOwnerBtn?.addEventListener('click',async () => {
const pwd =stOwnerPwdInput?.value || '';
if (!pwd) {
if (stOwnerVerifyFeedback) {
stOwnerVerifyFeedback.style.color ='#F59E0B';
stOwnerVerifyFeedback.textContent ='⚠ Hãy nhập mật khẩu bản quyền của bạn để kiểm chứng.';
}
return;
}
const check =await TeleCore.CopyrightGuard.verifyOwnerPassword(pwd);
if (stOwnerPwdInput) stOwnerPwdInput.value ='';
if (stOwnerVerifyFeedback) {
if (check.ok) {
stOwnerVerifyFeedback.style.color ='#10B981';
stOwnerVerifyFeedback.textContent =`✓ Xác thực Chủ sở hữu chính chủ: ${check.owner} (${check.email}) • ID cố định: ${check.extensionId}. Để sửa mã nguồn gốc, hãy chạy công cụ mở khóa trong gói Master-Vault bằng mật khẩu này!`;
} else {
stOwnerVerifyFeedback.style.color ='#EF4444';
stOwnerVerifyFeedback.textContent =`✕ ${check.error || 'Mật khẩu không khớp với khóa bản quyền gốc.'}`;
}
}
});
sbCopyEmailBtn.addEventListener('click',() => handleCopyDevEmail(sbCopyEmailBtn));
stCopyEmailBtn.addEventListener('click',() => handleCopyDevEmail(stCopyEmailBtn));
const openAuthorFeedbackCompose = () => {
  const composeUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=thang13108%40gmail.com&su=%5BTele%20Language%20v1.2%5D%20G%C3%B3p%20%C3%BD';
  try { navigator.clipboard?.writeText?.('thang13108@gmail.com'); } catch {}
  if (typeof chrome !== 'undefined' && chrome.tabs?.create) {
    chrome.tabs.create({ url: composeUrl });
  } else {
    window.open(composeUrl, '_blank', 'noopener');
  }
};
document.getElementById('sbSendFeedbackBtn')?.addEventListener('click', openAuthorFeedbackCompose);
document.getElementById('stSendFeedbackBtn')?.addEventListener('click', openAuthorFeedbackCompose);
function resetSubControllersForAccountSwitch() {
  mySpaceController =null;
  vocabLoopController =null;
  ipaController =null;
  typingController =null;
  coursesController =null;
  grammarController =null;
  writingController =null;
  ttsStudioController?.stop?.();
  ttsStudioController =null;
  bilingualReaderController =null;
  lastTimerMascotSig ='';
}

function wipeDashboardRamOnLogout() {
  clearInterval(timerInterval);
  timerInterval =null;
  timerRunning =false;
  vocabList =[];
  vocabClearedIntentionally =false;
  vocabDecks =[];
  savedVideos =[];
  studyActivityDays ={};
  lookupHistory =[];
  reviewQueue =[];
  reviewIndex =0;
  activeDeckFilter ='all';
  activeStatusFilter ='all';
  activeCefrFilter ='ALL';
  activeVideoIdFilter ='';
  searchQuery ='';
  if (globalSearchInput) globalSearchInput.value ='';
  userProfile =TeleCore.Schema.createDefaultLearningProfile();
  deskConfig =TeleCore.Schema.createDefaultDeskCustomization();
  subConfig =TeleCore.Schema.createDefaultSubtitleStyleConfig();
  dailySession =TeleCore.Schema.createDailyStudySession(getIsoDateStr(),15);
  smartTimer =TeleCore.Schema.createDefaultSmartTimerState(15);
  smartTimerTransitionToast?.classList.add('hidden');
  resetSubControllersForAccountSwitch();
  renderSmartTimerPanelUI();
  renderAll();
}

async function hydrateDashboardFromLocalStore() {
  const initStore =await TeleCore.Storage.safeStorageGet([
    'vocabList','vocabClearedIntentionally','vocabDecks','savedVideos','studyActivityDays',
    'customShortcuts','sidebarCollapsed','theme',
    'aiProvider','aiModel','aiBaseUrl','aiApiKey',
    'userLearningProfile','dailyStudySession',
    'deskCustomization','subtitleStyleConfig','smartTimerState','manualLookupHistory','targetLang','heroBannerPrefs','studyTimeStats'
  ]);
  currentThemeMode =initStore.theme ==='dark' ? 'dark' :'light';
  if (cornerTargetLangSelect) cornerTargetLangSelect.value =initStore.targetLang || 'vi';
  lookupHistory =Array.isArray(initStore.manualLookupHistory) ? initStore.manualLookupHistory :[];
  appLayout.classList.toggle('sidebar-collapsed', Boolean(initStore.sidebarCollapsed) && (window.innerWidth || 1280) > 900);
  vocabList =Array.isArray(initStore.vocabList) ? initStore.vocabList :[];
  vocabClearedIntentionally =Boolean(initStore.vocabClearedIntentionally);
  vocabDecks =Array.isArray(initStore.vocabDecks) ? initStore.vocabDecks :[];
  savedVideos =Array.isArray(initStore.savedVideos) ? initStore.savedVideos :[];
  studyTimeStatsCache = initStore.studyTimeStats || null;
  studyActivityDays = TeleCore.StreakEngine?.reconcileStudyActivityDays
    ? TeleCore.StreakEngine.reconcileStudyActivityDays(initStore.studyActivityDays || {}, studyTimeStatsCache, initStore.dailyStudySession).daysMap
    : (initStore.studyActivityDays || {});
  customShortcuts ={...DEFAULT_SHORTCUTS,...(initStore.customShortcuts || {}) };
  userProfile =TeleCore.Schema.ensureValidProfile(initStore.userLearningProfile);
  deskConfig =TeleCore.Schema.ensureValidDesk(initStore.deskCustomization);
  heroBannerPrefs =TeleCore.Schema?.ensureValidHeroBannerPrefs
    ? TeleCore.Schema.ensureValidHeroBannerPrefs(initStore.heroBannerPrefs)
    :(initStore.heroBannerPrefs || heroBannerPrefs);
  if (heroBannerPrefs.mode ==='periodic' && heroBannerPrefs.periodicInterval ==='each_open') {
    heroBannerPrefs.rotationCursor =(Number(heroBannerPrefs.rotationCursor) || 0) + 1;
    TeleCore.Storage.safeStorageSet({heroBannerPrefs });
  }
  syncHeroPeriodicTimer();
  try {
    if (TeleCore.AccountSync?.getAccountStatus) {
      cachedCloudAuthStatus =await TeleCore.AccountSync.getAccountStatus();
    }
  } catch {}
  subConfig =TeleCore.Schema.ensureValidSubtitleConfig(initStore.subtitleStyleConfig);
  smartTimer =TeleCore.Schema.ensureValidSmartTimerState
    ? TeleCore.Schema.ensureValidSmartTimerState(initStore.smartTimerState,deskConfig.sessionGoalMins)
    :TeleCore.Schema.createDefaultSmartTimerState(deskConfig.sessionGoalMins);
  dailySession =TeleCore.Schema.ensureTodaySession(initStore.dailyStudySession,Number(smartTimer.studyMinutes || deskConfig.sessionGoalMins) || 15);
  stAiProvider.value =initStore.aiProvider || 'gemini';
  stAiModel.value =initStore.aiModel || 'gemini-2.5-flash';
  stAiBaseUrl.value =initStore.aiBaseUrl || 'https://api.openai.com/v1';
  stAiKey.value =initStore.aiApiKey || '';
  stOpenAiBaseWrap.classList.toggle('hidden',stAiProvider.value !=='openai');
  resetSubControllersForAccountSwitch();
  syncLocalSmartTimerTicker();
  await applyFullThemeAndDesk(false);
  renderSmartTimerPanelUI();
}

if (TeleCore.AccountSync?.mountAuthGate) {
  await TeleCore.AccountSync.mountAuthGate({
    onAuthenticated:async () => {
      await hydrateDashboardFromLocalStore();
      renderAll();
      await refreshDashboardCloudAccountUI();
      triggerMascotReaction('wave',3200);
    },
    onLoggedOut:() => {
      wipeDashboardRamOnLogout();
    }
  });
}

await hydrateDashboardFromLocalStore();
triggerMascotReaction('wave',2800);

chrome.runtime?.onMessage?.addListener?.((msg) => {
  if (msg?.type ==='SMART_TIMER_UPDATED' && msg.timer) {
    smartTimer =msg.timer;
    syncLocalSmartTimerTicker();
    renderSmartTimerPanelUI();
    syncMascotsAndPlaque();
  } else if (msg?.type ==='SMART_TIMER_PHASE_TRANSITION' && msg.event) {
    if (msg.timer) smartTimer =msg.timer;
    if (!msg.event.muted) {
      if (msg.event.fromPhase ==='study') TeleCore.Mascot?.playStudyCompleteChime?.();
      else TeleCore.Mascot?.playRestCompleteChime?.();
    }
    syncLocalSmartTimerTicker();
    triggerMascotReaction(msg.event.mascotExpression || (msg.event.toPhase ==='rest' ? 'sleeping' :'wave'),4500);
    showSmartTimerTransitionBanner(msg.event);
  }
});
const urlParams =new URLSearchParams(location.search);
const navParam =urlParams.get('nav');
const modeParam =urlParams.get('mode');
if (topVoiceStudioQuickBtn && TeleCore.VoiceStudio?.bindHeaderVoiceControl) {
TeleCore.VoiceStudio.bindHeaderVoiceControl(topVoiceStudioQuickBtn,{
onOpenTtsStudio:() => switchNav('tts_studio')
});
}
const validNavKeys =new Set(['today','skills','vocab_ipa','library','session','courses','grammar','writing','paraphrase','live_parallel','books','tts_studio','typing','atlas','myspace','aitutor','dashboard','packs','vocab_loop','ipa','videos','settings']);
const hashKey =location.hash ? location.hash.replace(/^#+/,'') :'';
if ((navParam && validNavKeys.has(navParam)) || (hashKey && validNavKeys.has(hashKey))) {
currentNav =normalizeNavTarget((navParam && validNavKeys.has(navParam)) ? navParam :hashKey);
navItems.forEach((b) => b.classList.toggle('active',b.dataset.nav ===currentNav));
headerCapsulePills.forEach((p) => p.classList.toggle('active',p.dataset.hcNav ===currentNav));
renderAll();
} else if (modeParam ==='recall') {
currentNav ='dashboard';
navItems.forEach((b) => b.classList.toggle('active',b.dataset.nav ==='dashboard'));
renderAll();
setStageMode('recall');
} else if (modeParam ==='review') {
currentNav ='dashboard';
navItems.forEach((b) => b.classList.toggle('active',b.dataset.nav ==='dashboard'));
renderAll();
setStageMode('review3d');
} else {
currentNav ='session';
renderAll();
if (modeParam ==='session') toggleSessionTimer(true);
}
await refreshDashboardCloudAccountUI();
requestAnimationFrame(updateSidebarActivePill);
async function renderStudioStudyTimeAnalytics() {
  const weekValEl = document.getElementById('stStudyWeekTotalVal');
  const totalValEl = document.getElementById('stStudyAllTimeVal');
  const avgValEl = document.getElementById('stStudyAvgMinsVal');
  const avgBadgeEl = document.getElementById('stStudyDailyAvgBadge');
  const todaySubEl = document.getElementById('stStudyTodaySub');
  const activeDaysSubEl = document.getElementById('stStudyActiveDaysSub');
  const chartEl = document.getElementById('stStudy7DayBarChart');
  if (!weekValEl || !totalValEl || !chartEl || !TeleCore.StudyTimeEngine?.buildWeeklyStudyTimeReport) return;

  const st = await TeleCore.Storage.safeStorageGet(['studyTimeStats', 'studyActivityDays', 'userLearningProfile', 'dailyStudySession']);
  const rep = TeleCore.StudyTimeEngine.buildWeeklyStudyTimeReport(
    st?.studyTimeStats,
    st?.studyActivityDays || studyActivityDays || {},
    new Date()
  );

  weekValEl.textContent = rep.weekFormatted;
  totalValEl.textContent = rep.totalFormatted;
  if (avgValEl) avgValEl.textContent = `${rep.dailyAvgMinutes} phút / ngày`;
  if (avgBadgeEl) avgBadgeEl.textContent = `TB: ${rep.dailyAvgMinutes} phút / ngày`;
  const todayItem = rep.days.find((d) => d.isToday);
  if (todaySubEl) todaySubEl.textContent = `Hôm nay: ${todayItem ? todayItem.formatted : '0 phút'}`;
  const activeDaysCnt = rep.days.filter((d) => d.seconds >= 60).length;
  if (activeDaysSubEl) activeDaysSubEl.textContent = `${activeDaysCnt} / 7 ngày có hoạt động học`;

  const maxSec = Math.max(900, ...rep.days.map((d) => d.seconds));
  chartEl.replaceChildren(
    ...rep.days.map((d) => {
      const pct = d.seconds > 0 ? Math.max(8, Math.min(100, Math.round((d.seconds / maxSec) * 100))) : 0;
      const mins = Math.round(d.seconds / 60);
      const shortVal = mins >= 60 ? `${(mins / 60).toFixed(1)}h` : `${mins}p`;
      return el('div', {
        className: `tele-st-col ${d.isToday ? 'is-today' : ''}`,
        title: `${d.label} (${d.dateKey}): ${d.formatted}`
      }, [
        el('span', { className: 'tele-st-col-val', text: shortVal }),
        el('div', { className: 'tele-st-col-track' }, [
          el('div', { className: 'tele-st-col-fill', style: `height:${pct}%;` })
        ]),
        el('span', { className: 'tele-st-col-day', text: d.label })
      ]);
    })
  );
}

// Item 4: Automatically mount living rigged SVG mascots inside any .empty-state-box
function decorateEmptyStatesWithRiggedMascots() {
  if (!TeleCore.Mascot?.mountMascot) return;
  document.querySelectorAll('.empty-state-box:not([data-mascot-rigged="1"])').forEach((box, idx) => {
    box.setAttribute('data-mascot-rigged', '1');
    const slot = el('div', { style: 'display:flex;justify-content:center;margin-bottom:8px;' });
    const variants = ['puff', 'lumi', 'pomo', 'tako', 'boo'];
    TeleCore.Mascot.mountMascot(slot, {
      variant: variants[idx % variants.length],
      expression: 'idle',
      waving: true,
      size: 52,
      eyeFollow: true,
      bounceOnClick: true,
      soundOnClick: true
    });
    box.insertBefore(slot, box.firstChild);
  });
}

TeleCore.StudyTimeEngine?.startActiveStudyTimeTracker?.('studio');
renderStudioStudyTimeAnalytics().catch(() => {});
decorateEmptyStatesWithRiggedMascots();
if (typeof MutationObserver !== 'undefined' && mainContentScroll) {
  let emptyDebounce = 0;
  const emptyObs = new MutationObserver(() => {
    if (emptyDebounce) return;
    emptyDebounce = requestAnimationFrame(() => {
      emptyDebounce = 0;
      decorateEmptyStatesWithRiggedMascots();
    });
  });
  emptyObs.observe(mainContentScroll, { childList: true, subtree: true });
}
window.addEventListener('tele:streak-star-lit', (ev) => {
  justLitStreakDateKey = ev?.detail?.dateKey || getIsoDateStr();
  renderStreakAndXp();
  syncMascotsAndPlaque();
});

chrome.storage.onChanged.addListener(async (changes,area) => {
if (area !=='local') return;
if (changes.theme) {
currentThemeMode =changes.theme.newValue ==='dark' ? 'dark' :'light';
await applyFullThemeAndDesk(false);
}
if (changes.deskCustomization) {
deskConfig =TeleCore.Schema.ensureValidDesk(changes.deskCustomization.newValue);
await applyFullThemeAndDesk(false);
if (currentNav ==='myspace') mySpaceController?.render();
}
if (changes.subtitleStyleConfig) {
subConfig =TeleCore.Schema.ensureValidSubtitleConfig(changes.subtitleStyleConfig.newValue);
const stAutoPauseChk =document.getElementById('stModAutoPauseSuggest');
if (stAutoPauseChk) stAutoPauseChk.checked =Boolean(subConfig.autoPauseSuggestEnabled);
if (currentNav ==='myspace') mySpaceController?.render();
}
if (changes.vocabClearedIntentionally !==undefined) {
vocabClearedIntentionally =Boolean(changes.vocabClearedIntentionally.newValue);
}
if (changes.vocabList) vocabList =Array.isArray(changes.vocabList.newValue) ? changes.vocabList.newValue :[];
if (changes.vocabDecks) vocabDecks =Array.isArray(changes.vocabDecks.newValue) ? changes.vocabDecks.newValue :[];
if (changes.smartTimerState) {
smartTimer =TeleCore.Schema.ensureValidSmartTimerState
  ? TeleCore.Schema.ensureValidSmartTimerState(changes.smartTimerState.newValue,deskConfig.sessionGoalMins)
  :(changes.smartTimerState.newValue || smartTimer);
syncLocalSmartTimerTicker();
renderSmartTimerPanelUI();
}
if (changes.savedVideos) savedVideos =Array.isArray(changes.savedVideos.newValue) ? changes.savedVideos.newValue :[];
if (changes.studyTimeStats) { studyTimeStatsCache = changes.studyTimeStats.newValue || null; renderStreakAndXp(); }
if (changes.studyActivityDays) { studyActivityDays = changes.studyActivityDays.newValue || {}; renderStreakAndXp(); }
let studyLangChangedExternally = false;
if (changes.userLearningProfile) {
  const prevL = getActiveLang();
  userProfile = TeleCore.Schema.ensureValidProfile(changes.userLearningProfile.newValue);
  if (getActiveLang() !== prevL) {
    studyLangChangedExternally = true;
    activeDeckFilter = 'all';
    activeCategoryFilter = 'all';
    activeCefrFilter = 'ALL';
    activeVideoIdFilter = '';
  }
}
if (changes.dailyStudySession) dailySession =TeleCore.Schema.ensureTodaySession(changes.dailyStudySession.newValue);
if (changes.teleCloudAuthV1 || changes.teleCloudSyncStatusV1 || changes.vocabList) {
refreshDashboardCloudAccountUI();
}
if (changes.studyTimeStats) {
  renderStudioStudyTimeAnalytics().catch(() => {});
}
if (changes.heroBannerPrefs && changes.heroBannerPrefs.newValue) {
  heroBannerPrefs = TeleCore.Schema?.ensureValidHeroBannerPrefs
    ? TeleCore.Schema.ensureValidHeroBannerPrefs(changes.heroBannerPrefs.newValue)
    : changes.heroBannerPrefs.newValue;
  syncHeroPeriodicTimer();
}
if (changes.teleCloudAuthV1) {
  try { cachedCloudAuthStatus = await TeleCore.AccountSync?.getAccountStatus?.(); } catch {}
}
if (studyLangChangedExternally) {
  syncLanguageUIControls();
  syncRoadmapHeaderUI();
  if (topVoiceStudioQuickBtn && TeleCore.VoiceStudio?.syncTriggerLabel) {
    TeleCore.VoiceStudio.syncTriggerLabel(topVoiceStudioQuickBtn);
  }
  worldAtlasController?.syncLanguage?.(getActiveLang());
  coursesController?.render?.();
  grammarController?.syncAndRender?.();
  writingController?.render?.();
  bilingualReaderController?.render?.();
  ipaController?.render?.();
  vocabLoopController?.render?.();
  if (typingController?.onLanguageChanged) typingController.onLanguageChanged();
  else typingController?.resetRound?.();
  renderVocabPacksShelf();
  try { renderWorldHeroBanner(); } catch {}
  renderAll();
  return;
}
syncLanguageUIControls();
renderStreakAndXp();
renderKpisAndCounts();
syncDeckFilterOptions();
syncMascotsAndPlaque();
if (currentNav ==='session') {
try {renderWorldHeroBanner();} catch {}
} else if (currentNav ==='aitutor') {
renderStreak14DayChart();
renderAiTutorView();
} else if (currentNav ==='dashboard') {
if (currentStageMode ==='grid') renderVocabDeckGrid();
} else if (currentNav ==='videos') {
renderSavedVideosGrid();
}
});
});
