/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :window;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__WORLD_ATLAS_LOADED__) return;
root.TeleCore.__WORLD_ATLAS_LOADED__ =true;
const TILE_LAYER_CONFIGS ={
gmaps_vn:{
id:'gmaps_vn',
label:'🗺 Google Maps (VN)',
url:'https://mt{s}.google.com/vt/lyrs=m&hl=vi&gl=VN&x={x}&y={y}&z={z}',
options:{
subdomains:'0123',
maxZoom:19,
fallbackUrls:[
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
],
attribution:'Bản đồ © Google Maps Việt Nam (Hoàng Sa & Trường Sa là của Việt Nam)'
}
},
satellite:{
id:'satellite',
label:'🛰 Vệ tinh thực tế',
url:'https://mt{s}.google.com/vt/lyrs=y&hl=vi&gl=VN&x={x}&y={y}&z={z}',
options:{
subdomains:'0123',
maxZoom:19,
fallbackUrls:[
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
],
attribution:'Ảnh vệ tinh © Google Earth & Esri World Imagery · Chủ quyền Việt Nam'
}
},
terrain:{
id:'terrain',
label:'⛰ Địa hình tự nhiên',
url:'https://mt{s}.google.com/vt/lyrs=p&hl=vi&gl=VN&x={x}&y={y}&z={z}',
options:{
subdomains:'0123',
maxZoom:18,
fallbackUrls:[
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
],
attribution:'Địa hình © Google Terrain & Esri Topo'
}
},
street:{
id:'street',
label:'🌏 Bản đồ Sáng Esri',
url:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
options:{
maxZoom:18,
fallbackUrls:[
'https://mt{s}.google.com/vt/lyrs=m&hl=vi&gl=VN&x={x}&y={y}&z={z}'
],
attribution:'Tiles © Esri World Street Map · Chủ quyền biển đảo Việt Nam'
}
}
};
const REGION_CAMERA_VIEWS ={
all:{center:[24.0,16.0],zoom:2.25 },
vietnam:{center:[14.8,109.2],zoom:5.25 },
asia:{center:[26.0,113.5],zoom:3.75 },
europe:{center:[48.2,12.2],zoom:4.35 },
americas:{center:[11.0,-82.0],zoom:2.85 },
mena:{center:[20.5,17.5],zoom:3.6 },
islands:{center:[-42.2,170.2],zoom:5.25 }
};
const SCENIC_LANDMARKS =[
{
id:'hanoi',name:'Thủ đô Hà Nội (Hồ Hoàn Kiếm)',country:'Việt Nam',region:'vietnam',lat:21.0285,lon:105.8542,
query:'Hoan Kiem Lake Hanoi Old Quarter Vietnam',
vocab:[
{word:'thousand-year capital',ipa:'/ˈθaʊ.zənd jɪər ˈkæp.ɪ.təl/',vi:'thủ đô nghìn năm văn hiến',cefr:'B1',ex:'Hanoi is proud to be Vietnam’s thousand-year capital.' },
{word:'tree-lined boulevard',ipa:'/triː laɪnd ˈbuː.lə.vɑːd/',vi:'đại lộ rợp bóng cây cổ thụ',cefr:'B2',ex:'Autumn sunlight filters through Hanoi’s tree-lined boulevards.' },
{word:'bustling old quarter',ipa:'/ˈbʌs.lɪŋ əʊld ˈkwɔː.tər/',vi:'phố cổ nhộn nhịp giàu bản sắc',cefr:'B2',ex:'Morning coffee aromas drift across the bustling Old Quarter.' }
]
},
{
id:'saigon',name:'TP. Hồ Chí Minh (Bến Bạch Đằng)',country:'Việt Nam',region:'vietnam',lat:10.7769,lon:106.7009,
query:'Ho Chi Minh City skyline Saigon River',
vocab:[
{word:'vibrant metropolis',ipa:'/ˈvaɪ.brənt məˈtrɒp.əl.ɪs/',vi:'đô thị năng động sầm uất',cefr:'B2',ex:'Ho Chi Minh City is a vibrant metropolis full of energy.' },
{word:'riverfront skyline',ipa:'/ˈrɪv.ə.frʌnt ˈskaɪ.laɪn/',vi:'đường chân trời bên bờ sông',cefr:'B2',ex:'City lights shimmer along the Saigon riverfront skyline.' },
{word:'hospitality',ipa:'/ˌhɒs.pɪˈtæl.ə.ti/',vi:'lòng hiếu khách nồng hậu',cefr:'B2',ex:'Visitors always remember the warm hospitality of the locals.' }
]
},
{
id:'halong',name:'Vịnh Hạ Long (Quảng Ninh)',country:'Việt Nam',region:'vietnam',lat:20.9101,lon:107.1839,
query:'Ha Long Bay emerald limestone',
vocab:[
{word:'emerald waters',ipa:'/ˈem.ə.rəld ˈwɔː.tərz/',vi:'làn nước xanh ngọc lục bảo',cefr:'B1',ex:'Boats glide silently across the emerald waters of Ha Long Bay.' },
{word:'limestone karst',ipa:'/ˈlaɪm.stəʊn kɑːst/',vi:'núi đá vôi sừng sững',cefr:'B2',ex:'Towering limestone karsts rise dramatically out of the morning mist.' },
{word:'tranquil',ipa:'/ˈtræŋ.kwɪl/',vi:'yên bình, tĩnh lặng',cefr:'B2',ex:'Dawn over the bay feels wonderfully tranquil.' }
]
},
{
id:'hoian',name:'Hội An Ancient Town',country:'Vietnam',region:'vietnam',lat:15.8801,lon:108.338,
query:'Hoi An Ancient Town lanterns river',
vocab:[
{word:'lantern-lit',ipa:'/ˈlæn.tən lɪt/',vi:'rực sáng ánh đèn lồng',cefr:'B2',ex:'We strolled along the lantern-lit alleys of Hoi An.' },
{word:'timeworn',ipa:'/ˈtaɪm.wɔːn/',vi:'nhuốm màu thời gian',cefr:'C1',ex:'Yellow timeworn walls reflect softly in the river.' },
{word:'heritage',ipa:'/ˈher.ɪ.tɪdʒ/',vi:'di sản văn hóa',cefr:'B2',ex:'The port preserves centuries of architectural heritage.' }
]
},
{
id:'dalat',name:'Đà Lạt Misty Pines',country:'Vietnam',region:'vietnam',lat:11.9404,lon:108.4583,
query:'Da Lat pine forest mist highland',
vocab:[
{word:'mist-shrouded',ipa:'/mɪst ˈʃraʊ.dɪd/',vi:'bao phủ trong sương mờ',cefr:'C1',ex:'Mist-shrouded pine hills greet early risers in Da Lat.' },
{word:'crisp air',ipa:'/krɪsp eər/',vi:'không khí se lạnh trong lành',cefr:'B1',ex:'Take a deep breath of the crisp highland air.' },
{word:'unwind',ipa:'/ʌnˈwaɪnd/',vi:'thư giãn, xả hơi',cefr:'B1',ex:'A wooden hillside cafe is the best spot to unwind.' }
]
},
{
id:'ninhbinh',name:'Ninh Bình Tràng An',country:'Vietnam',region:'vietnam',lat:20.2506,lon:105.9745,
query:'Ninh Binh Trang An Tam Coc river',
vocab:[
{word:'wind through',ipa:'/waɪnd θruː/',vi:'uốn lượn quanh',cefr:'B2',ex:'Emerald rivers wind through golden rice paddies in Ninh Binh.' },
{word:'lush valley',ipa:'/lʌʃ ˈvæl.i/',vi:'thung lũng xanh mướt',cefr:'B2',ex:'Rowboats drift peacefully into the lush valley.' },
{word:'serene',ipa:'/səˈriːn/',vi:'thanh bình, tĩnh tại',cefr:'B2',ex:'Every oar stroke echoes in the serene grotto.' }
]
},
{
id:'hagiang',name:'Hà Giang Mã Pí Lèng',country:'Vietnam',region:'vietnam',lat:23.2425,lon:105.357,
query:'Ha Giang Ma Pi Leng pass Nho Que',
vocab:[
{word:'winding pass',ipa:'/ˈwaɪn.dɪŋ pɑːs/',vi:'con đèo uốn lượn',cefr:'B2',ex:'The winding pass overlooks the deep canyon below.' },
{word:'breathtaking',ipa:'/ˈbreθˌteɪ.kɪŋ/',vi:'đẹp đến nghẹt thở',cefr:'B1',ex:'Ma Pi Leng offers a breathtaking panoramic view.' },
{word:'sheer cliff',ipa:'/ʃɪər klɪf/',vi:'vách đá dựng đứng',cefr:'C1',ex:'Clouds brush right against the sheer cliffs.' }
]
},
{
id:'phuquoc',name:'Phú Quốc Sunset Coast',country:'Vietnam',region:'vietnam',lat:10.2899,lon:103.984,
query:'Phu Quoc island tropical sunset beach',
vocab:[
{word:'horizon',ipa:'/həˈraɪ.zən/',vi:'đường chân trời',cefr:'B1',ex:'A fiery sun melts slowly into the ocean horizon.' },
{word:'palm-fringed',ipa:'/pɑːm frɪndʒd/',vi:'rợp bóng dừa ven biển',cefr:'B2',ex:'Fishing boats rest near the palm-fringed shoreline.' },
{word:'gentle breeze',ipa:'/ˈdʒen.təl briːz/',vi:'làn gió biển dịu nhẹ',cefr:'B1',ex:'A gentle breeze carries the scent of salt water.' }
]
},
{
id:'hoangsa',name:'Quần đảo Hoàng Sa — Đà Nẵng, Việt Nam',country:'Việt Nam',region:'vietnam',lat:16.5322,lon:111.6152,
isSovereigntyPin:true,
query:'Vietnam tropical coral island turquoise sea lighthouse',
vocab:[
{word:'archipelago',ipa:'/ˌɑː.kɪˈpel.ə.ɡəʊ/',vi:'quần đảo',cefr:'B2',ex:'Hoang Sa Archipelago is a sacred maritime territory of Vietnam.' },
{word:'sovereignty',ipa:'/ˈsɒv.rən.ti/',vi:'chủ quyền quốc gia',cefr:'C1',ex:'Vietnam has exercised historical sovereignty over Hoang Sa for centuries.' },
{word:'coral atoll',ipa:'/ˈkɒr.əl ˈæt.ɒl/',vi:'đảo san hô vòng ngoài khơi',cefr:'B2',ex:'Clear emerald waves embrace the coral atolls in Vietnam’s East Sea.' }
]
},
{
id:'truongsa',name:'Quần đảo Trường Sa — Khánh Hòa, Việt Nam',country:'Việt Nam',region:'vietnam',lat:8.6442,lon:111.9197,
isSovereigntyPin:true,
query:'Vietnam island lighthouse turquoise ocean sunrise',
vocab:[
{word:'maritime outpost',ipa:'/ˈmær.ɪ.taɪm ˈaʊt.pəʊst/',vi:'tiền đồn biển đảo thiêng liêng',cefr:'C1',ex:'Lighthouses shine proudly across Truong Sa, Vietnam’s maritime outpost.' },
{word:'territorial waters',ipa:'/ˌter.ɪˈtɔː.ri.əl ˈwɔː.tərz/',vi:'lãnh hải, vùng biển chủ quyền',cefr:'C1',ex:'Ships navigate peacefully through Vietnam’s territorial waters in the East Sea.' },
{word:'seafaring heritage',ipa:'/ˈsiːˌfeə.rɪŋ ˈher.ɪ.tɪdʒ/',vi:'truyền thống vươn khơi bám biển',cefr:'C1',ex:'Generations of fishermen uphold Vietnam’s proud seafaring heritage.' }
]
},
{
id:'kyoto',name:'Kyoto Arashiyama',country:'Japan',region:'asia',lat:35.0116,lon:135.7681,
query:'Kyoto traditional street pagoda autumn',
vocab:[
{word:'crimson foliage',ipa:'/ˈkrɪm.zən ˈfəʊ.li.ɪdʒ/',vi:'tán lá đỏ thẫm mùa thu',cefr:'C1',ex:'Wooden temples glow beneath Kyoto crimson foliage.' },
{word:'cobblestone',ipa:'/ˈkɒb.əl.stəʊn/',vi:'lát đá cuội cổ kính',cefr:'B2',ex:'Rain glistens on the quiet cobblestone lane.' },
{word:'timeless',ipa:'/ˈtaɪm.ləs/',vi:'vượt thời gian',cefr:'B2',ex:'Kyoto exudes a timeless sense of calm.' }
]
},
{
id:'fuji',name:'Mount Fuji & Kawaguchiko',country:'Japan',region:'asia',lat:35.3606,lon:138.7274,
query:'Mount Fuji Lake Kawaguchiko scenic',
vocab:[
{word:'snow-capped',ipa:'/ˈsnəʊ.kæpt/',vi:'phủ tuyết trắng xóa trên đỉnh',cefr:'B2',ex:'Mount Fuji stands snow-capped against a clear sky.' },
{word:'mirror-like',ipa:'/ˈmɪr.ər laɪk/',vi:'phẳng lặng như mặt gương',cefr:'B1',ex:'The summit reflects on the mirror-like lake.' },
{word:'majestic',ipa:'/məˈdʒes.tɪk/',vi:'hùng vĩ, uy nghiêm',cefr:'B2',ex:'Early dawn reveals the majestic volcano.' }
]
},
{
id:'jiufen',name:'Jiufen Old Street',country:'Taiwan',region:'asia',lat:25.1099,lon:121.8452,
query:'Jiufen Taiwan teahouse red lanterns',
vocab:[
{word:'teahouse',ipa:'/ˈtiː.haʊs/',vi:'trà quán cổ',cefr:'B1',ex:'Warm steam rises from a cliffside teahouse in Jiufen.' },
{word:'narrow stairway',ipa:'/ˈnær.əʊ ˈsteə.weɪ/',vi:'bậc thang đá hẹp',cefr:'B1',ex:'Red lanterns hang above the narrow stairway.' },
{word:'nostalgic',ipa:'/nɒsˈtæl.dʒɪk/',vi:'hoài niệm, xưa cũ',cefr:'B2',ex:'Evening mist gives the village a nostalgic charm.' }
]
},
{
id:'chiangmai',name:'Chiang Mai Highlands',country:'Thailand',region:'asia',lat:18.7883,lon:98.9853,
query:'Chiang Mai temple misty mountains',
vocab:[
{word:'gilded spire',ipa:'/ˈɡɪl.dɪd spaɪər/',vi:'ngọn tháp mạ vàng',cefr:'C1',ex:'Sunlight catches the gilded spire of Doi Suthep.' },
{word:'laid-back',ipa:'/ˌleɪdˈbæk/',vi:'thong thả, thư thái',cefr:'B2',ex:'Travelers love Chiang Mai for its laid-back pace.' },
{word:'sanctuary',ipa:'/ˈsæŋk.tʃʊə.ri/',vi:'chốn bình yên trú ẩn',cefr:'B2',ex:'Forest cafes offer a cool sanctuary from the heat.' }
]
},
{
id:'ubud',name:'Bali Tegallalang & Ubud',country:'Indonesia',region:'asia',lat:-8.4312,lon:115.2793,
query:'Ubud Bali rice terraces morning light',
vocab:[
{word:'terraced fields',ipa:'/ˈter.əst fiːldz/',vi:'ruộng bậc thang',cefr:'B2',ex:'Sunbeams sweep across the green terraced fields of Ubud.' },
{word:'canopy',ipa:'/ˈkæn.ə.pi/',vi:'tán rừng rậm rạp',cefr:'B2',ex:'Birds sing high in the tropical jungle canopy.' },
{word:'rejuvenate',ipa:'/rɪˈdʒuː.vən.eɪt/',vi:'tái tạo năng lượng',cefr:'C1',ex:'Quiet mornings in nature rejuvenate the mind.' }
]
},
{
id:'seoul',name:'Seoul Bukchon Hanok',country:'South Korea',region:'asia',lat:37.5826,lon:126.983,
query:'Bukchon Hanok Village Seoul architecture',
vocab:[
{word:'curved rooftop',ipa:'/kɜːvd ˈruːf.tɒp/',vi:'mái ngói cong truyền thống',cefr:'B1',ex:'Curved rooftops frame the modern skyline in the distance.' },
{word:'blend of',ipa:'/blend əv/',vi:'sự giao thoa hòa quyện',cefr:'B1',ex:'Seoul showcases a striking blend of past and future.' },
{word:'courtyard',ipa:'/ˈkɔːt.jɑːd/',vi:'khoảng sân trong tĩnh lặng',cefr:'B2',ex:'Sunlight fills the wooden hanok courtyard.' }
]
},
{
id:'cappadocia',name:'Cappadocia Göreme',country:'Turkey',region:'asia',lat:38.6431,lon:34.8289,
query:'Cappadocia hot air balloons sunrise',
vocab:[
{word:'drift aloft',ipa:'/drɪft əˈlɒft/',vi:'trôi bồng bềnh trên cao',cefr:'C1',ex:'Dozens of colorful balloons drift aloft at daybreak.' },
{word:'rock formation',ipa:'/rɒk fɔːˈmeɪ.ʃən/',vi:'cấu trúc đá tự nhiên kỳ thú',cefr:'B2',ex:'Ancient dwellings were carved into surreal rock formations.' },
{word:'daybreak',ipa:'/ˈdeɪ.breɪk/',vi:'rạng đông',cefr:'B2',ex:'The valley turns rose-gold at daybreak.' }
]
},
{
id:'zhangjiajie',name:'Zhangjiajie Sandstone Peaks',country:'China',region:'asia',lat:29.3249,lon:110.4343,
query:'Zhangjiajie national forest park mist pillars',
vocab:[
{word:'otherworldly',ipa:'/ˌʌð.əˈwɜːld.li/',vi:'đẹp siêu thực như cõi mộng',cefr:'C1',ex:'Floating clouds create an otherworldly mountain vista.' },
{word:'stone pillar',ipa:'/stəʊn ˈpɪl.ər/',vi:'cột đá sa thạch',cefr:'B1',ex:'Pine trees cling to vertical stone pillars.' },
{word:'sea of clouds',ipa:'/siː əv klaʊdz/',vi:'biển mây bồng bềnh',cefr:'B1',ex:'Peaks emerge above a drifting sea of clouds.' }
]
},
{
id:'hallstatt',name:'Hallstatt Alpine Lake',country:'Austria',region:'europe',lat:47.5622,lon:13.6493,
query:'Hallstatt Austria alpine lake village',
vocab:[
{word:'nestled',ipa:'/ˈnes.əld/',vi:'nằm nép mình bình yên',cefr:'B2',ex:'Hallstatt lies nestled between glassy waters and steep Alps.' },
{word:'picturesque',ipa:'/ˌpɪk.tʃərˈesk/',vi:'đẹp như tranh vẽ',cefr:'B2',ex:'Every wooden balcony in the village looks picturesque.' },
{word:'glassy lake',ipa:'/ˈɡlɑː.si leɪk/',vi:'mặt hồ phẳng lặng như kính',cefr:'B2',ex:'Swans glide across the glassy alpine lake.' }
]
},
{
id:'amalfi',name:'Amalfi Coast Positano',country:'Italy',region:'europe',lat:40.6281,lon:14.485,
query:'Positano Amalfi Coast Italy cliffside',
vocab:[
{word:'cliffside',ipa:'/ˈklɪf.saɪd/',vi:'cheo leo bên sườn vách núi',cefr:'B2',ex:'Pastel houses cascade down the sunny cliffside.' },
{word:'azure sea',ipa:'/ˈæʒ.ər siː/',vi:'biển xanh ngọc bích',cefr:'C1',ex:'Lemon groves overlook the sparkling azure sea.' },
{word:'sun-drenched',ipa:'/ˈsʌn.drentʃt/',vi:'ngập tràn nắng ấm',cefr:'B2',ex:'We sipped espresso on a sun-drenched terrace.' }
]
},
{
id:'dolomites',name:'Dolomites Seceda & Val Gardena',country:'Italy',region:'europe',lat:46.596,lon:11.724,
query:'Dolomites Seceda Val Gardena Alps',
vocab:[
{word:'jagged peaks',ipa:'/ˈdʒæɡ.ɪd piːks/',vi:'những đỉnh núi răng cưa hùng vĩ',cefr:'C1',ex:'Sunset paints the jagged peaks of the Dolomites coral pink.' },
{word:'alpine meadow',ipa:'/ˈæl.paɪn ˈmed.əʊ/',vi:'đồng cỏ vùng núi cao',cefr:'B2',ex:'Wildflowers carpet the rolling alpine meadow.' },
{word:'alpenglow',ipa:'/ˈæl.pən.ɡləʊ/',vi:'ánh hồng rực trên đỉnh núi lúc hoàng hôn',cefr:'C1',ex:'Photographers wait patiently for the evening alpenglow.' }
]
},
{
id:'santorini',name:'Santorini Oia Caldera',country:'Greece',region:'europe',lat:36.4618,lon:25.3753,
query:'Santorini Oia whitewashed blue dome sunset',
vocab:[
{word:'whitewashed',ipa:'/ˈwaɪt.wɒʃt/',vi:'quét vôi trắng tinh khôi',cefr:'B2',ex:'Whitewashed walls contrast vividly with the deep Aegean blue.' },
{word:'caldera',ipa:'/kælˈdeə.rə/',vi:'lòng chảo núi lửa ven biển',cefr:'C1',ex:'Sailboats cross the wide volcanic caldera below Oia.' },
{word:'golden hour',ipa:'/ˈɡəʊl.dən aʊər/',vi:'giờ vàng hoàng hôn',cefr:'B1',ex:'Rooftops glow warmly during golden hour.' }
]
},
{
id:'lofoten',name:'Lofoten Islands Reine',country:'Norway',region:'europe',lat:67.9325,lon:13.0886,
query:'Reine Lofoten Islands Norway fjord',
vocab:[
{word:'dramatic fjord',ipa:'/drəˈmæt.ɪk fjɔːd/',vi:'vịnh hẹp núi đá hùng vĩ',cefr:'B2',ex:'Granite mountains plunge straight into the dramatic fjord.' },
{word:'fishing hamlet',ipa:'/ˈfɪʃ.ɪŋ ˈhæm.lət/',vi:'làng chài nhỏ bình yên',cefr:'C1',ex:'Red cabins dot the Arctic fishing hamlet.' },
{word:'northern lights',ipa:'/ˌnɔː.ðən ˈlaɪts/',vi:'cực quang phương Bắc',cefr:'B1',ex:'Green ribbons of northern lights dance across the winter sky.' }
]
},
{
id:'edinburgh',name:'Edinburgh Old Town',country:'Scotland',region:'europe',lat:55.9533,lon:-3.1883,
query:'Edinburgh Old Town Victoria Street Scotland',
vocab:[
{word:'gothic spire',ipa:'/ˈɡɒθ.ɪk spaɪər/',vi:'tháp nhọn kiến trúc Gothic',cefr:'B2',ex:'Gothic spires pierce the misty Scottish skyline.' },
{word:'bookish charm',ipa:'/ˈbʊk.ɪʃ tʃɑːm/',vi:'nét quyến rũ tri thức, cổ điển',cefr:'B2',ex:'Cozy cafes give Edinburgh an unmistakable bookish charm.' },
{word:'winding lane',ipa:'/ˈwaɪn.dɪŋ leɪn/',vi:'con ngõ nhỏ uốn cong',cefr:'B1',ex:'Colorful shopfronts line the historic winding lane.' }
]
},
{
id:'lauterbrunnen',name:'Lauterbrunnen Valley',country:'Switzerland',region:'europe',lat:46.5935,lon:7.9091,
query:'Lauterbrunnen valley waterfall Switzerland',
vocab:[
{word:'cascading waterfall',ipa:'/kæsˈkeɪ.dɪŋ ˈwɔː.tə.fɔːl/',vi:'thác nước đổ tầng trắng xóa',cefr:'B2',ex:'Seventy-two cascading waterfalls feed the green valley.' },
{word:'wooden chalet',ipa:'/ˈwʊd.ən ˈʃæl.eɪ/',vi:'nhà gỗ miền núi Thụy Sĩ',cefr:'B2',ex:'Geraniums bloom on every traditional wooden chalet.' },
{word:'idyllic',ipa:'/ɪˈdɪl.ɪk/',vi:'thanh bình như chốn thần tiên',cefr:'C1',ex:'Trains glide quietly through the idyllic Swiss countryside.' }
]
},
{
id:'prague',name:'Prague Charles Bridge',country:'Czechia',region:'europe',lat:50.0865,lon:14.4114,
query:'Prague Charles Bridge dawn spires',
vocab:[
{word:'hundred-spired',ipa:'/ˈhʌn.drəd spaɪəd/',vi:'thành phố trăm ngọn tháp',cefr:'C1',ex:'Morning fog wraps around the hundred-spired city of Prague.' },
{word:'arched bridge',ipa:'/ɑːtʃt brɪdʒ/',vi:'cây cầu vòm đá cổ',cefr:'B2',ex:'Streetlamps shimmer along the medieval arched bridge.' },
{word:'fairytale',ipa:'/ˈfeə.ri.teɪl/',vi:'đẹp tựa cổ tích',cefr:'B1',ex:'Terracotta roofs create a fairytale riverside view.' }
]
},
{
id:'bruges',name:'Bruges Medieval Canals',country:'Belgium',region:'europe',lat:51.2093,lon:3.2247,
query:'Bruges Belgium canal brick reflection',
vocab:[
{word:'tranquil canal',ipa:'/ˈtræŋ.kwɪl kəˈnæl/',vi:'kênh đào êm đềm',cefr:'B2',ex:'Weeping willows trail into the tranquil canal.' },
{word:'gabled house',ipa:'/ˈɡeɪ.bəld haʊs/',vi:'ngôi nhà mái đầu hồi bậc thang',cefr:'C1',ex:'Brick gabled houses mirror perfectly in the water.' },
{word:'stroll',ipa:'/strəʊl/',vi:'tản bộ thong dong',cefr:'B1',ex:'Twilight is the best hour for a quiet stroll.' }
]
},
{
id:'cinqueterre',name:'Cinque Terre Manarola',country:'Italy',region:'europe',lat:44.1068,lon:9.7289,
query:'Manarola Cinque Terre Liguria coast',
vocab:[
{word:'rugged coast',ipa:'/ˈrʌɡ.ɪd kəʊst/',vi:'bờ biển đá gồ ghề',cefr:'B2',ex:'Five colorful villages cling to the rugged coast.' },
{word:'harbor',ipa:'/ˈhɑː.bər/',vi:'bến cảng nhỏ',cefr:'B1',ex:'Wooden fishing boats bob in the tiny harbor.' },
{word:'vibrant hues',ipa:'/ˈvaɪ.brənt hjuːz/',vi:'sắc màu rực rỡ sống động',cefr:'C1',ex:'Sunset deepens the vibrant hues of Manarola.' }
]
},
{
id:'dubrovnik',name:'Dubrovnik Adriatic Walls',country:'Croatia',region:'europe',lat:42.6507,lon:18.0944,
query:'Dubrovnik Old Town Adriatic terracotta',
vocab:[
{word:'fortified wall',ipa:'/ˈfɔː.tɪ.faɪd wɔːl/',vi:'tường thành cổ kiên cố',cefr:'B2',ex:'Ancient fortified walls encircle the marble streets.' },
{word:'terracotta',ipa:'/ˌter.əˈkɒt.ə/',vi:'màu ngói đất nung đỏ cam',cefr:'B2',ex:'Terracotta rooftops shine beside the sapphire Adriatic.' },
{word:'crystal-clear',ipa:'/ˌkrɪs.təl ˈklɪər/',vi:'trong vắt như pha lê',cefr:'B1',ex:'Kayaks glide over crystal-clear coastal coves.' }
]
},
{
id:'cotswolds',name:'Cotswolds Honey Villages',country:'England',region:'europe',lat:51.833,lon:-1.8433,
query:'Bibury Castle Combe Cotswolds cottage',
vocab:[
{word:'thatched cottage',ipa:'/θætʃt ˈkɒt.ɪdʒ/',vi:'nhà tranh mái rơm cổ',cefr:'C1',ex:'Ivy climbs up the honey-stone thatched cottage.' },
{word:'countryside',ipa:'/ˈkʌn.tri.saɪd/',vi:'miền quê thanh bình',cefr:'A2',ex:'Footpaths wind gently through the English countryside.' },
{word:'quaint',ipa:'/kweɪnt/',vi:'duyên dáng, mộc mạc cổ điển',cefr:'B2',ex:'Bibury is famous for its quaint riverside row.' }
]
},
{
id:'banff',name:'Banff Moraine Lake',country:'Canada',region:'americas',lat:51.3217,lon:-116.186,
query:'Moraine Lake Banff Canadian Rockies',
vocab:[
{word:'glacial lake',ipa:'/ˈɡleɪ.ʃəl leɪk/',vi:'hồ băng hà xanh ngọc',cefr:'B2',ex:'Rock flour gives the glacial lake its surreal turquoise glow.' },
{word:'wilderness',ipa:'/ˈwɪl.də.nəs/',vi:'thiên nhiên hoang sơ hùng vĩ',cefr:'B2',ex:'Canoes drift silently across the pristine wilderness.' },
{word:'pine-clad',ipa:'/paɪn klæd/',vi:'phủ kín rừng thông',cefr:'C1',ex:'Ten peaks rise behind pine-clad slopes.' }
]
},
{
id:'patagonia',name:'Patagonia Torres del Paine',country:'Chile',region:'americas',lat:-50.9423,lon:-73.4068,
query:'Torres del Paine Patagonia granite peaks',
vocab:[
{word:'granite spire',ipa:'/ˈɡræn.ɪt spaɪər/',vi:'tháp đá hoa cương vươn cao',cefr:'C1',ex:'Winds sweep past the soaring granite spires of Patagonia.' },
{word:'untamed',ipa:'/ʌnˈteɪmd/',vi:'hoang dã, nguyên sơ',cefr:'B2',ex:'Patagonia remains one of Earth’s great untamed frontiers.' },
{word:'expedition',ipa:'/ˌek.spəˈdɪʃ.ən/',vi:'hành trình thám hiểm',cefr:'B2',ex:'Every trail feels like a true expedition.' }
]
},
{
id:'machupicchu',name:'Machu Picchu Citadel',country:'Peru',region:'americas',lat:-13.1631,lon:-72.545,
query:'Machu Picchu Andes clouds Peru',
vocab:[
{word:'citadel',ipa:'/ˈsɪt.ə.del/',vi:'thành cổ trên đỉnh núi',cefr:'C1',ex:'Morning clouds part to reveal the Inca stone citadel.' },
{word:'steep ridge',ipa:'/stiːp rɪdʒ/',vi:'sống núi dốc đứng',cefr:'B2',ex:'Terraces hug the steep ridge high above the river.' },
{word:'awe-inspiring',ipa:'/ˈɔː ɪnˌspaɪə.rɪŋ/',vi:'gây choáng ngợp, thán phục',cefr:'C1',ex:'Standing at the Sun Gate is awe-inspiring.' }
]
},
{
id:'bigsur',name:'Big Sur Bixby Coast',country:'USA',region:'americas',lat:36.3714,lon:-121.9017,
query:'Big Sur California Pacific coast sunset',
vocab:[
{word:'coastal highway',ipa:'/ˈkəʊ.stəl ˈhaɪ.weɪ/',vi:'cung đường ven biển',cefr:'B1',ex:'Waves crash far below the scenic coastal highway.' },
{word:'sea mist',ipa:'/siː mɪst/',vi:'sương mù đại dương',cefr:'B1',ex:'Redwood groves drink in the cool Pacific sea mist.' },
{word:'headland',ipa:'/ˈhed.lənd/',vi:'mũi đất nhô ra biển',cefr:'C1',ex:'Golden light bathes every rocky headland.' }
]
},
{
id:'quebec',name:'Old Québec Petit-Champlain',country:'Canada',region:'americas',lat:46.8139,lon:-71.208,
query:'Old Quebec City Petit Champlain cozy street',
vocab:[
{word:'historic quarter',ipa:'/hɪˈstɒr.ɪk ˈkwɔː.tər/',vi:'khu phố cổ lịch sử',cefr:'B2',ex:'Warm bistro windows light up the historic quarter.' },
{word:'stone facade',ipa:'/stəʊn fəˈsɑːd/',vi:'mặt tiền bằng đá cổ',cefr:'B2',ex:'Wreaths and flower boxes adorn each stone facade.' },
{word:'charming',ipa:'/ˈtʃɑː.mɪŋ/',vi:'duyên dáng, cuốn hút',cefr:'B1',ex:'Petit-Champlain is endlessly charming in every season.' }
]
},
{
id:'havana',name:'Havana Malecón',country:'Cuba',region:'americas',lat:23.1415,lon:-82.3642,
query:'Havana Cuba pastel architecture sunset',
vocab:[
{word:'seawall',ipa:'/ˈsiː.wɔːl/',vi:'bờ kè chắn sóng ven biển',cefr:'B2',ex:'Musicians gather along the breezy Havana seawall at dusk.' },
{word:'pastel-colored',ipa:'/ˈpæs.təl ˈkʌl.əd/',vi:'sắc màu phấn dịu cổ điển',cefr:'B1',ex:'Sunbeams illuminate rows of pastel-colored balconies.' },
{word:'vibrant rhythm',ipa:'/ˈvaɪ.brənt ˈrɪð.əm/',vi:'nhịp sống sôi động đầy sức sống',cefr:'B2',ex:'Every plaza hums with a vibrant rhythm.' }
]
},
{
id:'marrakech',name:'Marrakech Riads & Medina',country:'Morocco',region:'mena',lat:31.6295,lon:-7.9811,
query:'Marrakech Morocco courtyard riad mosaic',
vocab:[
{word:'mosaic tile',ipa:'/məʊˈzeɪ.ɪk taɪl/',vi:'gạch khảm hoa văn tinh xảo',cefr:'B2',ex:'Sunlight dances over turquoise mosaic tiles in the riad.' },
{word:'bustling souk',ipa:'/ˈbʌs.lɪŋ suːk/',vi:'khu chợ truyền thống nhộn nhịp',cefr:'C1',ex:'Spices and brass lanterns fill the bustling souk.' },
{word:'oasis',ipa:'/əʊˈeɪ.sɪs/',vi:'ốc đảo tĩnh lặng',cefr:'B2',ex:'Inside the courtyard lies a peaceful shaded oasis.' }
]
},
{
id:'chefchaouen',name:'Chefchaouen Blue Pearl',country:'Morocco',region:'mena',lat:35.1688,lon:-5.2636,
query:'Chefchaouen Morocco blue street stairs',
vocab:[
{word:'cobalt blue',ipa:'/ˈkəʊ.bɒlt bluː/',vi:'sắc xanh lam thẫm',cefr:'B2',ex:'Steps and doorways are painted in soothing shades of cobalt blue.' },
{word:'alleyway',ipa:'/ˈæl.i.weɪ/',vi:'con hẻm nhỏ quanh co',cefr:'B2',ex:'Terracotta flowerpots line the quiet mountain alleyway.' },
{word:'serene',ipa:'/səˈriːn/',vi:'dịu mát, thư thái',cefr:'B2',ex:'Morning light gives the medina a serene atmosphere.' }
]
},
{
id:'petra',name:'Petra Rose-Red City',country:'Jordan',region:'mena',lat:30.3285,lon:35.4444,
query:'Petra Jordan Siq canyon Treasury',
vocab:[
{word:'carved into',ipa:'/kɑːvd ˈɪn.tuː/',vi:'chạm khắc thẳng vào vách đá',cefr:'B1',ex:'Ornate columns were carved into rose-red sandstone cliffs.' },
{word:'narrow gorge',ipa:'/ˈnær.əʊ ɡɔːdʒ/',vi:'hẻm núi hẹp sâu thẳm',cefr:'B2',ex:'Walking through the narrow gorge builds unforgettable suspense.' },
{word:'ancient wonder',ipa:'/ˈeɪn.ʃənt ˈwʌn.dər/',vi:'kỳ quan cổ đại',cefr:'B1',ex:'Candlelight flickers in front of the ancient wonder.' }
]
},
{
id:'serengeti',name:'Serengeti Golden Savanna',country:'Tanzania',region:'mena',lat:-2.3333,lon:34.8333,
query:'Serengeti acacia tree sunset savanna',
vocab:[
{word:'vast plains',ipa:'/vɑːst pleɪnz/',vi:'thảo nguyên bao la',cefr:'B2',ex:'Acacia silhouettes dot the vast golden plains.' },
{word:'amber dusk',ipa:'/ˈæm.bər dʌsk/',vi:'hoàng hôn sắc hổ phách',cefr:'C1',ex:'Giraffes move gracefully against the amber dusk.' },
{word:'horizon',ipa:'/həˈraɪ.zən/',vi:'chân trời rộng mở',cefr:'B1',ex:'Endless skies stretch across the African horizon.' }
]
},
{
id:'queenstown',name:'Milford Sound & Queenstown',country:'New Zealand',region:'islands',lat:-44.6414,lon:167.8974,
query:'Milford Sound Fiordland New Zealand',
vocab:[
{word:'mirror fjord',ipa:'/ˈmɪr.ər fjɔːd/',vi:'vịnh hẹp soi bóng núi',cefr:'B2',ex:'Mitre Peak towers above the dark mirror fjord.' },
{word:'pristine',ipa:'/ˈprɪs.tiːn/',vi:'tinh khôi, chưa vương bụi trần',cefr:'C1',ex:'Rainforest waterfalls tumble into pristine waters.' },
{word:'dramatic',ipa:'/drəˈmæt.ɪk/',vi:'hùng tráng, ngoạn mục',cefr:'B1',ex:'Shifting clouds create dramatic shafts of light.' }
]
},
{
id:'tekapo',name:'Lake Tekapo Lupin Shore',country:'New Zealand',region:'islands',lat:-44.0047,lon:170.4771,
query:'Lake Tekapo lupins starry sky New Zealand',
vocab:[
{word:'starlit sky',ipa:'/ˈstɑː.lɪt skaɪ/',vi:'bầu trời đầy sao lấp lánh',cefr:'B2',ex:'The Milky Way arches brightly across Tekapo’s starlit sky.' },
{word:'turquoise shore',ipa:'/ˈtɜː.kwɔɪz ʃɔːr/',vi:'bờ hồ xanh ngọc lam',cefr:'B2',ex:'Purple lupins bloom along the turquoise shore.' },
{word:'solitude',ipa:'/ˈsɒl.ɪ.tjuːd/',vi:'sự tĩnh mịch an yên',cefr:'C1',ex:'A tiny stone chapel stands in peaceful solitude.' }
]
}
];
const SVG_NS ='http://www.w3.org/2000/svg';
function svgEl(tag,attrs ={},children =[]) {
const node =document.createElementNS(SVG_NS,tag);
for (const [k,v] of Object.entries(attrs)) {
if (v !==undefined && v !==null) node.setAttribute(k,String(v));
}
for (const ch of children) {
if (ch) node.appendChild(ch);
}
return node;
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
 
function buildExplorerContextualVocab({placeName ='this destination',country ='',lat =0,category ='' }) {
const loc =placeName.replace(/\s*\([^)]*\)\s*/g,'').trim() || 'this scenic spot';
const hay =`${placeName} ${country} ${category}`.toLowerCase();
const absLat =Math.abs(Number(lat) || 0);
if (/\b(ocean|sea|bay|beach|coast|island|archipelago|harbor|cove)\b/.test(hay)) {
return [
{word:'windswept coast',ipa:'/ˈwɪnd.swept kəʊst/',vi:'bờ biển lộng gió',cefr:'B2',ex:`Waves roll gently toward the windswept coast near ${loc}.` },
{word:'shimmering horizon',ipa:'/ˈʃɪm.ər.ɪŋ həˈraɪ.zən/',vi:'đường chân trời lấp lánh nắng',cefr:'B2',ex:`Sunlight dances across the shimmering horizon of ${loc}.` },
{word:'off the beaten path',ipa:'/ɒf ðə ˈbiː.tən pɑːθ/',vi:'nơi hoang sơ ít người biết tới',cefr:'C1',ex:`Exploring ${loc} feels wonderfully off the beaten path.` }
];
}
if (/\b(peak|mountain|alps|valley|ridge|pass|glacier|highland|cliff)\b/.test(hay) || absLat >=58) {
return [
{word:'panoramic vista',ipa:'/ˌpæn.əˈræm.ɪk ˈvɪs.tə/',vi:'tầm nhìn toàn cảnh rộng lớn',cefr:'B2',ex:`Highland trails around ${loc} open up to a panoramic vista.` },
{word:'crisp mountain air',ipa:'/krɪsp ˈmaʊn.tɪn eər/',vi:'bầu không khí vùng cao trong trẻo',cefr:'B1',ex:`Travelers pause in ${loc} to breathe in the crisp mountain air.` },
{word:'unspoiled nature',ipa:'/ʌnˈspɔɪld ˈneɪ.tʃər/',vi:'thiên nhiên nguyên sơ',cefr:'B2',ex:`${loc} is celebrated for its quiet, unspoiled nature.` }
];
}
if (absLat <=23.5) {
return [
{word:'sun-kissed',ipa:'/ˈsʌn.kɪst/',vi:'chan hòa ánh nắng ấm',cefr:'B2',ex:`Warm breezes drift across the sun-kissed landscapes of ${loc}.` },
{word:'lush greenery',ipa:'/lʌʃ ˈɡriː.nər.i/',vi:'thảm cây cối xanh tốt',cefr:'B2',ex:`Tropical paths in ${loc} are framed by lush greenery.` },
{word:'soak up the atmosphere',ipa:'/səʊk ʌp ði ˈæt.mə.sfɪər/',vi:'đắm mình cảm nhận bầu không khí',cefr:'B2',ex:`Take a slow walk through ${loc} to soak up the atmosphere.` }
];
}
return [
{word:'hidden gem',ipa:'/ˌhɪd.ən ˈdʒem/',vi:'viên ngọc ẩn đáng khám phá',cefr:'B1',ex:`${loc} is a true hidden gem waiting to be explored.` },
{word:'local charm',ipa:'/ˈləʊ.kəl tʃɑːm/',vi:'nét duyên bản địa đặc trưng',cefr:'B1',ex:`Quiet streets in ${loc} are full of authentic local charm.` },
{word:'wander through',ipa:'/ˈwɒn.dər θruː/',vi:'dạo bước khám phá',cefr:'B1',ex:`We spent a peaceful afternoon wandering through ${loc}.` }
];
}
 
async function reverseGeocodeWithFallback(lat,lon) {
const localSov =root.TeleCore?.ScenicEngine?.resolveVietnamMaritimeSovereignty?.(lat,lon);
if (localSov) return {ok:true,...localSov };
const resp =await root.TeleCore?.Storage?.safeSendMessage?.({
type:'REVERSE_GEOCODE_PLACE',
lat,
lon
});
if (resp?.ok && resp.placeName) return resp;
if (root.TeleCore?.NominatimCoordinator?.reverseGeocodeCoordinate) {
const localCoordRes =await root.TeleCore.NominatimCoordinator.reverseGeocodeCoordinate(lat,lon);
if (localCoordRes?.ok && localCoordRes.placeName) return localCoordRes;
}
return {
ok:true,
placeName:`Explorer Spot (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`,
country:'World Atlas',
category:'landscape',
query:'scenic landscape horizon'
};
}
async function searchGeocodeWithFallback(queryText) {
const resp =await root.TeleCore?.Storage?.safeSendMessage?.({
type:'SEARCH_GEOCODE_PLACE',
query:queryText
});
if (resp?.ok && typeof resp.lat ==='number') return resp;
if (root.TeleCore?.NominatimCoordinator?.searchGeocodePlace) {
const localSearchRes =await root.TeleCore.NominatimCoordinator.searchGeocodePlace(queryText);
if (localSearchRes?.ok && typeof localSearchRes.lat ==='number') return localSearchRes;
}
return {ok:false };
}
function createCustomMarkerNode({labelText,isSelected =false,isExplorer =false }) {
const pinSvg =svgEl(
'svg',
{viewBox:'0 0 28 36',width:'26',height:'34',class:'tele-leaflet-pin-svg','aria-hidden':'true' },
[
svgEl('path',{
d:'M14 1.5C7.37 1.5 2 6.87 2 13.5c0 8.65 10.55 19.38 11.12 19.95a1.25 1.25 0 0 0 1.76 0C15.45 32.88 26 22.15 26 13.5 26 6.87 20.63 1.5 14 1.5Z',
fill:isExplorer ? '#0F766E' :isSelected ? '#129490' :'#D94E28',
stroke:'#FFFDF8',
'stroke-width':'2'
}),
svgEl('circle',{
cx:'14',
cy:'13.2',
r:isExplorer ? '5.2' :'4.6',
fill:isExplorer ? '#FDE68A' :'#FFFDF8'
})
]
);
const wrap =el('div',{
className:`tele-leaflet-pin-wrap ${isSelected ? 'is-selected' : ''} ${isExplorer ? 'is-explorer' : ''}`
},[
isSelected || isExplorer ? el('span',{className:'tele-leaflet-pin-pulse' }) :null,
pinSvg,
el('span',{className:'tele-leaflet-pin-pill',text:labelText })
]);
return wrap;
}
function buildSavedCardSVGPlaceholder(title) {
const safeTitle =String(title || 'Scenic View').slice(0,38).replace(/[<>&"]/g,'');
return (
'data:image/svg+xml;utf8,' +
encodeURIComponent(
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">` +
`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0D4D56"/><stop offset="100%" stop-color="#1E6B72"/></linearGradient></defs>` +
`<rect width="640" height="480" fill="url(#g)"/>` +
`<circle cx="490" cy="120" r="46" fill="#FDE68A" opacity="0.88"/>` +
`<polygon points="80,390 230,195 380,390" fill="#133A42"/>` +
`<polygon points="260,390 420,165 590,390" fill="#194B54"/>` +
`<rect y="385" width="640" height="95" fill="#0B2E35"/>` +
`<text x="320" y="438" text-anchor="middle" fill="#F4F1E8" font-family="Public Sans, sans-serif" font-size="20" font-weight="700">${safeTitle}</text>` +
`</svg>`
)
);
}
function createWorldAtlasController({onApplyWallpaper,onPinPolaroid,onSaveVocabWord,speakText,getActiveLanguage }) {
let container =null;
let mapFrameEl =null;
let mapCanvasEl =null;
let mapInstance =null;
let activeTileLayer =null;
let activeTileKey ='gmaps_vn';
let markersLayerGroup =null;
let sovereigntyLayerGroup =null;
let sovereigntyEntries =[];
let explorerMarker =null;
let renderedPinEntries =[];
let activeRegion ='all';
let activeProvider ='gmaps';
let activeVibe ='all';
let selectedPin =SCENIC_LANDMARKS.find((p) => p.id ==='hoangsa') || SCENIC_LANDMARKS[0];
let explorerSelection =null;
let customSearchText ='';
let currentPostcards =[];
let lightboxIdx =-1;
let activeFetchSeq =0;
let postcardGridEl =null;
let drawerHeaderTitleEl =null;
let drawerStatusEl =null;
let coordsReadoutEl =null;
let vocabStripEl =null;
let zone2CultureEl =null;
let zone3QuizEl =null;
let lightboxBackdropEl =null;
let activeStudyLang ='en';

function resolveStudyLangNow() {
  const norm =root.TeleCore?.Schema?.normalizeStudyLang || ((x) => ['en','zh','ko','de','ja'].includes(String(x || '').toLowerCase()) ? String(x).toLowerCase() :'en');
  if (typeof getActiveLanguage ==='function') {
    const l =getActiveLanguage();
    if (l) {
      activeStudyLang =norm(l);
      return activeStudyLang;
    }
  }
  return norm(activeStudyLang || 'en');
}
function switchBaseTileLayer(layerKey) {
const L =root.L;
if (!L || !mapInstance) return;
const cfg =TILE_LAYER_CONFIGS[layerKey] || TILE_LAYER_CONFIGS.gmaps_vn;
activeTileKey =cfg.id;
if (activeTileLayer) {
mapInstance.removeLayer(activeTileLayer);
}
activeTileLayer =L.tileLayer(cfg.url,cfg.options).addTo(mapInstance);
activeTileLayer.bringToBack();
if (mapFrameEl) {
mapFrameEl.dataset.mapLayer =cfg.id;
}
}
 
 
function renderVietnamSovereigntyOverlay() {
const L =root.L;
if (!L || !mapInstance || !sovereigntyLayerGroup) return;
sovereigntyLayerGroup.clearLayers();
sovereigntyEntries =[];
const hoangSaPin =SCENIC_LANDMARKS.find((p) => p.id ==='hoangsa');
const truongSaPin =SCENIC_LANDMARKS.find((p) => p.id ==='truongsa');
const labels =[
{
lat:16.65,
lon:112.15,
minZoom:3,
cls:'tele-vn-sov-badge',
text:'🇻🇳 QUẦN ĐẢO HOÀNG SA (ĐÀ NẴNG, VIỆT NAM)',
size:[266,30],
anchor:[133,15],
targetPin:hoangSaPin
},
{
lat:16.84,
lon:112.34,
minZoom:6,
cls:'tele-vn-sov-sub',
text:'🇻🇳 Đảo Phú Lâm · Hoàng Sa (Việt Nam)',
size:[216,25],
anchor:[108,12],
targetPin:hoangSaPin
},
{
lat:9.65,
lon:113.20,
minZoom:3,
cls:'tele-vn-sov-badge',
text:'🇻🇳 QUẦN ĐẢO TRƯỜNG SA (KHÁNH HÒA, VIỆT NAM)',
size:[278,30],
anchor:[139,15],
targetPin:truongSaPin
},
{
lat:8.644,
lon:111.92,
minZoom:6,
cls:'tele-vn-sov-sub',
text:'🇻🇳 Đảo Trường Sa Lớn (Khánh Hòa, Việt Nam)',
size:[232,25],
anchor:[116,12],
targetPin:truongSaPin
},
{
lat:10.38,
lon:114.36,
minZoom:6,
cls:'tele-vn-sov-sub',
text:'🇻🇳 Đảo Ba Bình · Trường Sa (Việt Nam)',
size:[210,24],
anchor:[105,12],
targetPin:truongSaPin
},
{
lat:11.43,
lon:114.33,
minZoom:6,
cls:'tele-vn-sov-sub',
text:'🇻🇳 Đảo Song Tử Tây · Trường Sa (Việt Nam)',
size:[228,24],
anchor:[114,12],
targetPin:truongSaPin
},
{
lat:13.45,
lon:113.65,
minZoom:3,
cls:'tele-vn-sea-title',
text:'🇻🇳 BIỂN ĐÔNG · VIỆT NAM',
size:[204,30],
anchor:[102,15],
targetPin:null
}
];
labels.forEach((item) => {
const node =el('div',{
className:`tele-vn-sovereignty-item ${item.cls}`,
text:item.text
});
const marker =L.marker([item.lat,item.lon],{
icon:L.divIcon({
className:'tele-vn-sovereignty-icon',
iconSize:item.size,
iconAnchor:item.anchor,
html:node
}),
interactive:Boolean(item.targetPin),
zIndexOffset:520
});
if (item.targetPin) {
marker.on('click',() => focusMapOnPin(item.targetPin));
}
sovereigntyLayerGroup.addLayer(marker);
sovereigntyEntries.push({node,minZoom:item.minZoom });
});
syncSovereigntyOverlayZoom();
}
function syncSovereigntyOverlayZoom() {
if (!mapInstance) return;
const z =mapInstance.getZoom();
for (const entry of sovereigntyEntries) {
entry.node.classList.toggle('sov-hidden',z < entry.minZoom);
}
}
function updatePinLabelVisibility() {
syncSovereigntyOverlayZoom();
if (!mapInstance) return;
const zoom =mapInstance.getZoom();
const occupiedBoxes =[];
const ordered =[...renderedPinEntries].sort((a,b) => {
const aSel =!explorerSelection && selectedPin?.id ===a.pin.id ? 1 :0;
const bSel =!explorerSelection && selectedPin?.id ===b.pin.id ? 1 :0;
return bSel - aSel;
});
for (const entry of ordered) {
const {pin,pillEl } =entry;
if (!pillEl) continue;
const isSel =!explorerSelection && selectedPin?.id ===pin.id;
if (!isSel && zoom < 5) {
pillEl.classList.remove('label-visible');
continue;
}
const pt =mapInstance.latLngToContainerPoint([pin.lat,pin.lon],true);
const estW =Math.min(168,Math.max(64,pin.name.length * 6.4 + 18));
const estH =22;
const box ={
left:pt.x + 14,
right:pt.x + 14 + estW,
top:pt.y - 24,
bottom:pt.y - 24 + estH
};
const dotBox ={
left:pt.x - 11,
right:pt.x + 11,
top:pt.y - 30,
bottom:pt.y + 2
};
const collides =!isSel && occupiedBoxes.some(
(b) => !(box.right < b.left - 6 || box.left > b.right + 6 || box.bottom < b.top - 4 || box.top > b.bottom + 4)
);
if (collides) {
pillEl.classList.remove('label-visible');
occupiedBoxes.push(dotBox);
} else {
pillEl.classList.add('label-visible');
occupiedBoxes.push(box,dotBox);
}
}
}
function renderMapPins() {
const L =root.L;
if (!L || !mapInstance || !markersLayerGroup) return;
markersLayerGroup.clearLayers();
renderedPinEntries =[];
const filteredPins =SCENIC_LANDMARKS.filter(
(p) => activeRegion ==='all' || p.region ===activeRegion
);
filteredPins.forEach((pin) => {
const isSel =!explorerSelection && !customSearchText && selectedPin?.id ===pin.id;
const markerNode =createCustomMarkerNode({
labelText:pin.name,
isSelected:isSel,
isExplorer:false
});
const pillEl =markerNode.querySelector('.tele-leaflet-pin-pill');
const icon =L.divIcon({
className:'tele-leaflet-div-icon',
iconSize:[26,34],
iconAnchor:[13,33],
tooltipAnchor:[0,-30],
html:markerNode
});
const marker =L.marker([pin.lat,pin.lon],{
icon,
zIndexOffset:isSel ? 900 :0
});
marker.bindTooltip(`📍 ${pin.name} · ${pin.country}`,{
offset:[0,-28]
});
marker.on('click',() => {
customSearchText ='';
explorerSelection =null;
if (explorerMarker && mapInstance) {
mapInstance.removeLayer(explorerMarker);
explorerMarker =null;
}
selectedPin =pin;
renderMapPins();
const targetZoom =Math.max(mapInstance.getZoom(),6.5);
mapInstance.flyTo([pin.lat,pin.lon],targetZoom,{duration:0.85 });
renderDestinationVocabStrip();
loadScenicGallery(false);
});
markersLayerGroup.addLayer(marker);
renderedPinEntries.push({pin,marker,pillEl });
});
updatePinLabelVisibility();
}
async function handleExplorerMapClick(lat,lon) {
const L =root.L;
if (!L || !mapInstance) return;
const cleanLat =Number(lat.toFixed(4));
const cleanLon =Number(lon.toFixed(4));
customSearchText ='';
if (explorerMarker) {
mapInstance.removeLayer(explorerMarker);
explorerMarker =null;
}
const loadingNode =createCustomMarkerNode({
labelText:'🧭 Đang định vị...',
isSelected:true,
isExplorer:true
});
loadingNode.querySelector('.tele-leaflet-pin-pill')?.classList.add('label-visible');
explorerMarker =L.marker([cleanLat,cleanLon],{
icon:L.divIcon({
className:'tele-leaflet-div-icon',
iconSize:[26,34],
iconAnchor:[13,33],
tooltipAnchor:[0,-30],
html:loadingNode
}),
zIndexOffset:1200
}).addTo(mapInstance);
if (coordsReadoutEl) {
coordsReadoutEl.textContent =`🧭 ${cleanLat.toFixed(3)}°, ${cleanLon.toFixed(3)}° • Đang tra địa danh...`;
}
if (drawerHeaderTitleEl) {
drawerHeaderTitleEl.textContent =`🧭 Đang khám phá tọa độ (${cleanLat.toFixed(2)}°, ${cleanLon.toFixed(2)}°)...`;
}
const geo =await reverseGeocodeWithFallback(cleanLat,cleanLon);
const placeName =geo.placeName || `Explorer (${cleanLat.toFixed(2)}°, ${cleanLon.toFixed(2)}°)`;
const country =geo.country || 'Earth';
const vocab =buildExplorerContextualVocab({
placeName,
country,
lat:cleanLat,
category:geo.category || ''
});
explorerSelection ={
id:'explorer_spot',
name:placeName,
country,
lat:cleanLat,
lon:cleanLon,
query:geo.query || `${placeName} ${country}`,
vocab
};
const resolvedNode =createCustomMarkerNode({
labelText:`🧭 ${placeName}`,
isSelected:true,
isExplorer:true
});
resolvedNode.querySelector('.tele-leaflet-pin-pill')?.classList.add('label-visible');
if (explorerMarker) {
explorerMarker.setIcon(
L.divIcon({
className:'tele-leaflet-div-icon',
iconSize:[26,34],
iconAnchor:[13,33],
tooltipAnchor:[0,-30],
html:resolvedNode
})
);
explorerMarker.bindTooltip(`🧭 ${placeName}, ${country} (${cleanLat.toFixed(2)}°, ${cleanLon.toFixed(2)}°)`,{
offset:[0,-28]
});
}
if (coordsReadoutEl) {
coordsReadoutEl.textContent =`🧭 ${placeName}, ${country} (${cleanLat.toFixed(2)}°, ${cleanLon.toFixed(2)}°)`;
}
renderMapPins();
renderDestinationVocabStrip();
await loadScenicGallery(false);
}
function focusMapOnPin(pin) {
if (!pin || !mapInstance) return;
explorerSelection =null;
customSearchText ='';
selectedPin =pin;
renderMapPins();
mapInstance.flyTo([pin.lat,pin.lon],Math.max(mapInstance.getZoom(),6.8),{duration:0.9 });
renderDestinationVocabStrip();
loadScenicGallery(false);
}
function getActiveVocabWords() {
if (explorerSelection?.vocab?.length) return explorerSelection.vocab;
if (!customSearchText && selectedPin?.vocab?.length) return selectedPin.vocab;
return buildExplorerContextualVocab({
placeName:customSearchText || 'Scenic Destination',
country:'',
lat:35
});
}
const ATLAS_COOLDOWN_KEY = 'teleAtlasQuizCooldownsV1';
const COOLDOWN_DURATION_MS = 3600 * 1000; // 1 giờ = 60 phút

const LANG_TTS_LOCALE = {
  en: 'en-US',
  zh: 'zh-CN',
  ko: 'ko-KR',
  de: 'de-DE',
  ja: 'ja-JP'
};

const LANG_DISPLAY_META = {
  en: { code: 'EN', nameVi: 'Tiếng Anh', defaultLevel: 'B2' },
  zh: { code: 'ZH', nameVi: 'Tiếng Trung', defaultLevel: 'HSK 4' },
  ko: { code: 'KO', nameVi: 'Tiếng Hàn', defaultLevel: 'TOPIK 3' },
  de: { code: 'DE', nameVi: 'Tiếng Đức', defaultLevel: 'Goethe B1' },
  ja: { code: 'JA', nameVi: 'Tiếng Nhật', defaultLevel: 'JLPT N3' }
};

// Multilingual Distractor Bank strictly isolated per language (en, zh, ko, de, ja)
const MULTILANG_DISTRACTORS = {
  en: [
    { word: 'temporary', vi: 'tạm thời, ngắn hạn' },
    { word: 'artificial', vi: 'nhân tạo, giả tạo' },
    { word: 'reluctant', vi: 'miễn cưỡng, bất đắc dĩ' },
    { word: 'ordinary', vi: 'bình thường, phổ thông' },
    { word: 'monotonous', vi: 'đơn điệu, tẻ nhạt' },
    { word: 'abandoned', vi: 'bị bỏ hoang' },
    { word: 'superficial', vi: 'hời hợt, bề nổi' },
    { word: 'obsolete', vi: 'lỗi thời, cổ lỗ' },
    { word: 'congested', vi: 'tắc nghẽn, chật chội' },
    { word: 'fragile', vi: 'mỏng manh, dễ vỡ' }
  ],
  zh: [
    { word: '暂时', vi: 'tạm thời, ngắn hạn' },
    { word: '人工', vi: 'nhân tạo' },
    { word: '单调', vi: 'đơn điệu, tẻ nhạt' },
    { word: '勉强', vi: 'miễn cưỡng, gượng ép' },
    { word: '拥挤', vi: 'chật chội, đông đúc' },
    { word: '模糊', vi: 'mờ nhạt, mơ hồ' },
    { word: '荒凉', vi: 'hoang vắng, tiêu điều' },
    { word: '随便', vi: 'tùy tiện, qua loa' }
  ],
  ko: [
    { word: '일시적인', vi: 'tạm thời, nhất thời' },
    { word: '단조로운', vi: 'đơn điệu, tẻ nhạt' },
    { word: '인공적인', vi: 'nhân tạo' },
    { word: '혼잡한', vi: 'tắc nghẽn, đông đúc' },
    { word: '평범한', vi: 'bình thường, phổ thông' },
    { word: '무관심한', vi: 'thờ ơ, lãnh đạm' },
    { word: '불편한', vi: 'bất tiện' },
    { word: '모호한', vi: 'mơ hồ, không rõ ràng' }
  ],
  de: [
    { word: 'vorübergehend', vi: 'tạm thời, nhất thời' },
    { word: 'künstlich', vi: 'nhân tạo' },
    { word: 'eintönig', vi: 'đơn điệu, tẻ nhạt' },
    { word: 'überfüllt', vi: 'đông nghẹt, quá tải' },
    { word: 'gewöhnlich', vi: 'thông thường, bình dị' },
    { word: 'oberflächlich', vi: 'hời hợt, bề nổi' },
    { word: 'veraltet', vi: 'lỗi thời' },
    { word: 'zerbrechlich', vi: 'mỏng manh, dễ vỡ' }
  ],
  ja: [
    { word: '一時的', vi: 'tạm thời, nhất thời' },
    { word: '人工的', vi: 'nhân tạo' },
    { word: '単調な', vi: 'đơn điệu, tẻ nhạt' },
    { word: '混雑', vi: 'tắc nghẽn, đông đúc' },
    { word: '曖昧', vi: 'mơ hồ, mập mờ' },
    { word: '退屈', vi: 'buồn tẻ, chán ngắt' },
    { word: '不便', vi: 'bất tiện' },
    { word: '平凡', vi: 'bình thường, tầm thường' }
  ]
};

// Sovereignty & Thematic Field Vocabulary + Dialogues for ZH, KO, DE, JA (and EN)
const MULTILANG_THEME_PACKS = {
  sovereignty: {
    en: {
      badge: 'Chủ quyền Biển đảo Việt Nam · Tiếng Anh Ngoại giao',
      tipVi: 'Mẫu câu & thuật ngữ công pháp quốc tế bằng Tiếng Anh giúp khẳng định rõ ràng chủ quyền của Việt Nam đối với Quần đảo Hoàng Sa và Trường Sa.',
      dialogues: [
        {
          target: 'The Hoang Sa and Truong Sa archipelagos are sacred, inseparable parts of Vietnam’s sovereign territory in the East Sea.',
          phonetic: '',
          vi: 'Quần đảo Hoàng Sa và Trường Sa là phần lãnh thổ chủ quyền thiêng liêng không thể tách rời của Việt Nam trên Biển Đông.'
        },
        {
          target: 'Vietnam possesses comprehensive historical archives and legal evidence affirming its peaceful sovereignty over these islands.',
          phonetic: '',
          vi: 'Việt Nam sở hữu đầy đủ tư liệu lịch sử và bằng chứng pháp lý khẳng định chủ quyền hòa bình đối với hai quần đảo này.'
        }
      ],
      vocab: [
        { word: 'archipelago', ipa: '/ˌɑː.kɪˈpel.ə.ɡəʊ/', cefr: 'B2', vi: 'quần đảo', ex: 'Hoang Sa Archipelago is a sacred maritime territory of Vietnam.', exVi: 'Quần đảo Hoàng Sa là lãnh thổ biển đảo thiêng liêng của Việt Nam.' },
        { word: 'sovereignty', ipa: '/ˈsɒv.rən.ti/', cefr: 'C1', vi: 'chủ quyền quốc gia', ex: 'Vietnam exercises indisputable sovereignty over Hoang Sa and Truong Sa.', exVi: 'Việt Nam thực thi chủ quyền không thể tranh cãi đối với Hoàng Sa và Trường Sa.' },
        { word: 'territorial waters', ipa: '/ˌter.ɪˈtɔː.ri.əl ˈwɔː.tərz/', cefr: 'C1', vi: 'lãnh hải, vùng biển chủ quyền', ex: 'Lighthouses guide vessels safely across Vietnam’s territorial waters.', exVi: 'Những ngọn hải đăng dẫn đường tàu thuyền an toàn qua vùng lãnh hải Việt Nam.' },
        { word: 'historical evidence', ipa: '/hɪˈstɒr.ɪ.kəl ˈev.ɪ.dəns/', cefr: 'B2', vi: 'bằng chứng lịch sử xác thực', ex: 'Centuries of royal maps provide clear historical evidence of Vietnam’s sovereignty.', exVi: 'Hàng thế kỷ bản đồ triều đình cung cấp bằng chứng lịch sử rõ ràng về chủ quyền Việt Nam.' }
      ]
    },
    zh: {
      badge: 'Chủ quyền Biển đảo Việt Nam · Tiếng Trung Ngoại giao (外交汉语)',
      tipVi: 'Mẫu câu & từ vựng Tiếng Trung chuẩn mực giúp giới thiệu rõ ràng, đĩnh đạc chủ quyền Hoàng Sa (Đà Nẵng) và Trường Sa (Khánh Hòa) của Việt Nam.',
      dialogues: [
        {
          target: '黄沙群岛和长沙群岛自古以来就是越南神圣不可分割的领土。',
          phonetic: 'Huángshā Qúndǎo hé Chángshā Qúndǎo zìgǔ yǐlái jiù shì Yuènán shénshèng bùkě fēngē de lǐngtǔ.',
          vi: 'Quần đảo Hoàng Sa và Quần đảo Trường Sa từ xa xưa đã là phần lãnh thổ thiêng liêng không thể tách rời của Việt Nam.'
        },
        {
          target: '越南拥有充分的历史文献与国际法依据，坚定维护国家海洋主权。',
          phonetic: 'Yuènán yōngyǒu chōngfèn de lìshǐ wénxiàn yǔ guójìfǎ yījù, jiāndìng wéihù guójiā hǎiyáng zhǔquán.',
          vi: 'Việt Nam sở hữu đầy đủ tư liệu lịch sử và căn cứ luật pháp quốc tế, kiên định bảo vệ chủ quyền biển đảo quốc gia.'
        }
      ],
      vocab: [
        { word: '主权', ipa: 'zhǔ quán', cefr: 'HSK 5', vi: 'chủ quyền quốc gia', ex: '越南对黄沙群岛和长沙群岛拥有无可争辩的主权。', exVi: 'Việt Nam có chủ quyền không thể tranh cãi đối với Hoàng Sa và Trường Sa.' },
        { word: '群岛', ipa: 'qún dǎo', cefr: 'HSK 4', vi: 'quần đảo', ex: '黄沙群岛隶属于越南岘港市，长沙群岛隶属于庆和省。', exVi: 'Quần đảo Hoàng Sa trực thuộc TP. Đà Nẵng, quần đảo Trường Sa trực thuộc tỉnh Khánh Hòa của Việt Nam.' },
        { word: '领海', ipa: 'lǐng hǎi', cefr: 'HSK 5', vi: 'lãnh hải, vùng biển chủ quyền', ex: '灯塔日夜照亮着越南美丽的领海。', exVi: 'Ngọn hải đăng ngày đêm soi sáng vùng lãnh hải tươi đẹp của Việt Nam.' },
        { word: '历史依据', ipa: 'lì shǐ yī jù', cefr: 'HSK 5', vi: 'căn cứ / bằng chứng lịch sử', ex: '越南保存着丰富的古地图与历史依据。', exVi: 'Việt Nam lưu giữ kho bản đồ cổ và căn cứ lịch sử phong phú.' }
      ]
    },
    ko: {
      badge: 'Chủ quyền Biển đảo Việt Nam · Tiếng Hàn Ngoại giao (외교 한국어)',
      tipVi: 'Mẫu câu & thuật ngữ Tiếng Hàn trang trọng (-습니다/ㅂ니다) giúp giới thiệu chuẩn xác chủ quyền biển đảo Hoàng Sa và Trường Sa của Việt Nam.',
      dialogues: [
        {
          target: '호앙사 군도와 쯔엉사 군도는 베트남의 신성하고 분리할 수 없는 주권 영토입니다.',
          phonetic: 'Hoangsa gundowa Jjeueongsa gundoneun Beteunam-ui sinseonghago bullihal su eomneun jukwon yeongto-imnida.',
          vi: 'Quần đảo Hoàng Sa và Quần đảo Trường Sa là lãnh thổ chủ quyền thiêng liêng không thể tách rời của Việt Nam.'
        },
        {
          target: '베트남은 평화로운 해양 주권을 입증하는 풍부한 역사적 사료와 법적 근거를 보유하고 있습니다.',
          phonetic: 'Beteunameun pyeonghwaroun haeyang jukwoneul ipjeunghaneun pungbuhan yeoksajeok saryowa beopjeok geungeoreul boyuhago itseumnida.',
          vi: 'Việt Nam sở hữu tư liệu lịch sử phong phú và căn cứ pháp lý chứng minh chủ quyền biển đảo hòa bình.'
        }
      ],
      vocab: [
        { word: '주권', ipa: 'ju-kwon', cefr: 'TOPIK 4', vi: 'chủ quyền quốc gia', ex: '베트남은 호앙사와 쯔엉사에 대한 확고한 주권을 가지고 있습니다.', exVi: 'Việt Nam nắm giữ chủ quyền vững chắc đối với Hoàng Sa và Trường Sa.' },
        { word: '군도', ipa: 'gun-do', cefr: 'TOPIK 4', vi: 'quần đảo', ex: '호앙사 군도는 베트남 다낭시에 속해 있습니다.', exVi: 'Quần đảo Hoàng Sa trực thuộc thành phố Đà Nẵng của Việt Nam.' },
        { word: '영해', ipa: 'yeong-hae', cefr: 'TOPIK 5', vi: 'lãnh hải, vùng biển chủ quyền', ex: '등대가 베트남의 푸른 영해를 환하게 비춥니다.', exVi: 'Ngọn hải đăng chiếu sáng rực rỡ vùng lãnh hải xanh biếc của Việt Nam.' },
        { word: '역사적 증거', ipa: 'yeok-sa-jeok jeung-geo', cefr: 'TOPIK 4', vi: 'bằng chứng lịch sử', ex: '수많은 고지도는 명확한 역사적 증거를 보여 줍니다.', exVi: 'Hàng loạt bản đồ cổ cho thấy bằng chứng lịch sử rõ ràng.' }
      ]
    },
    de: {
      badge: 'Chủ quyền Biển đảo Việt Nam · Tiếng Đức Ngoại giao (Diplomatisches Deutsch)',
      tipVi: 'Mẫu câu & từ vựng Tiếng Đức chuẩn học thuật giúp thuyết minh rõ ràng chủ quyền biển đảo Hoàng Sa và Trường Sa của Việt Nam.',
      dialogues: [
        {
          target: 'Die Inselgruppen Hoang Sa und Truong Sa sind untrennbare Bestandteile des souveränen Staatsgebiets Vietnams.',
          phonetic: '',
          vi: 'Hai quần đảo Hoàng Sa và Trường Sa là bộ phận không thể tách rời thuộc lãnh thổ chủ quyền của Việt Nam.'
        },
        {
          target: 'Vietnam verfügt über umfassende historische Archive und völkerrechtliche Beweise für seine friedliche Souveränität.',
          phonetic: '',
          vi: 'Việt Nam sở hữu đầy đủ tư liệu lưu trữ lịch sử và bằng chứng luật pháp quốc tế về chủ quyền hòa bình của mình.'
        }
      ],
      vocab: [
        { word: 'die Souveränität', ipa: '/zuːvəʁɛniˈtɛːt/', cefr: 'Goethe C1', vi: 'chủ quyền quốc gia', ex: 'Vietnam wahrt friedlich seine Souveränität über Hoang Sa und Truong Sa.', exVi: 'Việt Nam gìn giữ hòa bình chủ quyền đối với Hoàng Sa và Trường Sa.' },
        { word: 'die Inselgruppe', ipa: '/ˈɪnzl̩ˌɡʁʊpə/', cefr: 'Goethe B1', vi: 'quần đảo', ex: 'Die Inselgruppe Hoang Sa gehört zur vietnamesischen Stadt Da Nang.', exVi: 'Quần đảo Hoàng Sa trực thuộc thành phố Đà Nẵng của Việt Nam.' },
        { word: 'das Hoheitsgewässer', ipa: '/ˈhoːhaɪ̯tsɡəˌvɛsɐ/', cefr: 'Goethe C1', vi: 'lãnh hải chủ quyền', ex: 'Schiffe fahren sicher durch die vietnamesischen Hoheitsgewässer.', exVi: 'Tàu thuyền di chuyển an toàn qua vùng lãnh hải Việt Nam.' },
        { word: 'der historische Beweis', ipa: '/hɪsˈtoːʁɪʃɐ bəˈvaɪ̯s/', cefr: 'Goethe B2', vi: 'bằng chứng lịch sử', ex: 'Alte Landkarten liefern klare historische Beweise für Vietnam.', exVi: 'Các bản đồ cổ cung cấp bằng chứng lịch sử rõ ràng cho Việt Nam.' }
      ]
    },
    ja: {
      badge: 'Chủ quyền Biển đảo Việt Nam · Tiếng Nhật Ngoại giao (外交日本語)',
      tipVi: 'Mẫu câu & từ vựng Tiếng Nhật trang trọng (丁寧語) giúp giới thiệu chuẩn xác chủ quyền của Việt Nam đối với Quần đảo Hoàng Sa và Trường Sa.',
      dialogues: [
        {
          target: 'ホアンサ諸島とチュオンサ諸島は、ベトナムの神聖で不可分な主権領土です。',
          phonetic: 'Hoansa shotō to Chuonsa shotō wa, Betonamu no shinsei de fukabun na shuken ryōdo desu.',
          vi: 'Quần đảo Hoàng Sa và Quần đảo Trường Sa là lãnh thổ chủ quyền thiêng liêng không thể tách rời của Việt Nam.'
        },
        {
          target: 'ベトナムは平和的な海洋主権を証明する豊富な歴史的史料と国際法上の根拠を有しています。',
          phonetic: 'Betonamu wa heiwateki na kaiyō shuken o shōmei suru hōfu na rekishiteki shiryō to kokusaihō-jō no konkyo o yūshite imasu.',
          vi: 'Việt Nam sở hữu tư liệu lịch sử phong phú và căn cứ luật pháp quốc tế chứng minh chủ quyền biển đảo hòa bình.'
        }
      ],
      vocab: [
        { word: '主権', ipa: 'しゅけん (shuken)', cefr: 'JLPT N2', vi: 'chủ quyền quốc gia', ex: 'ベトナムはホアンサ諸島とチュオンサ諸島に対する主権を有しています。', exVi: 'Việt Nam nắm giữ chủ quyền đối với quần đảo Hoàng Sa và Trường Sa.' },
        { word: '諸島', ipa: 'しょとう (shotō)', cefr: 'JLPT N2', vi: 'quần đảo', ex: 'ホアンサ諸島はベトナムのダナン市に属しています。', exVi: 'Quần đảo Hoàng Sa trực thuộc thành phố Đà Nẵng của Việt Nam.' },
        { word: '領海', ipa: 'りょうかい (ryōkai)', cefr: 'JLPT N2', vi: 'lãnh hải chủ quyền', ex: '灯台がベトナムの美しい領海を照らしています。', exVi: 'Ngọn hải đăng soi sáng vùng lãnh hải tươi đẹp của Việt Nam.' },
        { word: '歴史的証拠', ipa: 'れきしてきしょうこ (rekishiteki shōko)', cefr: 'JLPT N2', vi: 'bằng chứng lịch sử', ex: '多くの古地図が明確な歴史的証拠を示しています。', exVi: 'Nhiều bản đồ cổ chỉ rõ bằng chứng lịch sử xác thực.' }
      ]
    }
  },
  general: {
    zh: {
      badgeVn: 'Đại sứ Văn hóa Việt Nam · Tiếng Trung Du lịch (文化汉语)',
      badgeWorld: 'Giao tiếp Du lịch & Văn hóa · Tiếng Trung Thực địa (旅行汉语)',
      tipVi: 'Mẫu câu Tiếng Trung tự nhiên kèm Pinyin giúp bạn thuyết minh danh thắng, hỏi gợi ý người bản địa và miêu tả phong cảnh tinh tế.',
      buildDialogues: (name, isVn) => isVn ? [
        {
          target: `欢迎来到${name}！这里以壮丽的自然风光和深厚的文化底蕴而闻名。`,
          phonetic: `Huānyíng láidào ${name}! Zhèlǐ yǐ zhuànglì de zìrán fēngguāng hé shēnhòu de wénhuà dǐyùn ér wénmíng.`,
          vi: `Chào mừng bạn đến với ${name}! Nơi đây nổi tiếng với cảnh sắc thiên nhiên hùng vĩ và bề dày văn hóa sâu sắc.`
        },
        {
          target: `如果你清晨去${name}散步，就能感受到最地道、最宁静的生活气息。`,
          phonetic: `Rúguǒ nǐ qīngchén qù ${name} sànbù, jiù néng gǎnshòu dào zuì dìdao, zuì níngjìng de shēnghuó qìxī.`,
          vi: `Nếu bạn dạo bước tại ${name} vào sáng sớm, bạn sẽ cảm nhận được hơi thở đời sống bản địa chân thực và yên bình nhất.`
        }
      ] : [
        {
          target: `请问在${name}附近，有没有游客比较少但风景优美的地方推荐？`,
          phonetic: `Qǐngwèn zài ${name} fùjìn, yǒu méiyǒu yóukè bǐjiào shǎo dàn fēngjǐng yōuměi de dìfang tuījiàn?`,
          vi: `Xin hỏi quanh ${name} có góc nào ít khách du lịch nhưng phong cảnh tuyệt đẹp để gợi ý không?`
        },
        {
          target: `漫步在${name}，古老的建筑与壮丽的自然景色令人流连忘返。`,
          phonetic: `Mànbù zài ${name}, gǔlǎo de jiànzhù yǔ zhuànglì de zìrán jǐngsè lìngrén liúlián-wàngfǎn.`,
          vi: `Dạo bước ở ${name}, kiến trúc cổ kính hòa cùng thiên nhiên hùng vĩ khiến lòng người lưu luyến chẳng muốn rời.`
        }
      ],
      vocab: [
        { word: '风景如画', ipa: 'fēng jǐng rú huà', cefr: 'HSK 4', vi: 'phong cảnh đẹp như tranh vẽ', ex: '{NAME}的清晨真是风景如画，令人赞叹。', exVi: 'Buổi sớm mai ở {NAME} thực sự đẹp như tranh vẽ, khiến ai cũng trầm trồ.' },
        { word: '文化遗产', ipa: 'wén huà yí chǎn', cefr: 'HSK 4', vi: 'di sản văn hóa', ex: '当地居民非常自豪地保护着{NAME}的文化遗产。', exVi: 'Người dân địa phương vô cùng tự hào gìn giữ di sản văn hóa của {NAME}.' },
        { word: '宁静', ipa: 'níng jìng', cefr: 'HSK 4', vi: 'yên bình, tĩnh lặng', ex: '许多旅行者来到{NAME}享受宁静的氛围。', exVi: 'Nhiều du khách tìm đến {NAME} để tận hưởng bầu không khí yên bình.' },
        { word: '热情好客', ipa: 'rè qíng hào kè', cefr: 'HSK 4', vi: 'hiếu khách, nồng hậu', ex: '{NAME}的居民非常热情好客，让人倍感温暖。', exVi: 'Người dân ở {NAME} vô cùng hiếu khách nồng hậu, tạo cảm giác ấm áp.' },
        { word: '流连忘返', ipa: 'liú lián wàng fǎn', cefr: 'HSK 5', vi: 'lưu luyến quên lối về', ex: '壮丽的山水景色让游客们在{NAME}流连忘返。', exVi: 'Cảnh sắc non nước hùng vĩ khiến du khách lưu luyến mãi ở {NAME}.' }
      ]
    },
    ko: {
      badgeVn: 'Đại sứ Văn hóa Việt Nam · Tiếng Hàn Du lịch (문화 한국어)',
      badgeWorld: 'Giao tiếp Du lịch & Văn hóa · Tiếng Hàn Thực địa (여행 한국어)',
      tipVi: 'Mẫu câu Tiếng Hàn lịch sự (-아/어요 & -(으)ㅂ니다) giúp bạn giới thiệu vẻ đẹp Việt Nam và giao tiếp tự nhiên khi khám phá thế giới.',
      buildDialogues: (name, isVn) => isVn ? [
        {
          target: `${name}에 오신 것을 환영합니다! 이곳은 아름다운 자연경관과 깊은 문화유산으로 유명해요.`,
          phonetic: `${name}-e osin geoseul hwanyeonghamnida! Igoseun areumdaun jayeon-gyeonggwangwa gipeun munhwayusaneuro yumyeonghaeyo.`,
          vi: `Chào mừng bạn đến với ${name}! Nơi đây nổi tiếng với cảnh quan thiên nhiên tươi đẹp và di sản văn hóa sâu sắc.`
        },
        {
          target: `이른 아침에 ${name}을 산책하면 현지인들의 따뜻하고 평화로운 일상을 느낄 수 있어요.`,
          phonetic: `Ireun achime ${name}-eul sanchaekhamyeon hyeonjiindeului ttatteuthago pyeonghwaroun ilsangeul neukkil su isseoyo.`,
          vi: `Nếu tản bộ ở ${name} vào sáng sớm, bạn có thể cảm nhận nhịp sống ấm áp và bình yên của người dân địa phương.`
        }
      ] : [
        {
          target: `실례지만 ${name} 근처에서 경치가 가장 아름다운 전망대를 추천해 주시겠어요?`,
          phonetic: `Sillyejiman ${name} geuncheo-eseo gyeongchiga gajang areumdaun jeonmangdaereul chucheonhae jusigesseoyo?`,
          vi: `Xin lỗi, bạn có thể gợi ý giúp tôi đài ngắm cảnh có phong cảnh đẹp nhất gần ${name} được không?`
        },
        {
          target: `${name}의 고즈넉한 거리와 대자연의 조화는 정말 잊을 수 없는 감동을 줍니다.`,
          phonetic: `${name}-ui gojeuneokan georiwa daejayeon-ui johwaneun jeongmal ijeul su eomneun gamdongeul jumnida.`,
          vi: `Sự hòa quyện giữa con phố cổ kính và thiên nhiên hùng vĩ tại ${name} mang lại xúc cảm khó quên.`
        }
      ],
      vocab: [
        { word: '절경', ipa: 'jeol-gyeong', cefr: 'TOPIK 4', vi: 'tuyệt cảnh, cảnh đẹp ngoạn mục', ex: '{NAME}의 일몰은 숨이 멎을 듯한 절경을 자랑합니다.', exVi: 'Hoàng hôn tại {NAME} tự hào mang vẻ đẹp tuyệt cảnh đến nghẹt thở.' },
        { word: '문화유산', ipa: 'mun-hwa-yu-san', cefr: 'TOPIK 3', vi: 'di sản văn hóa', ex: '지역 주민들은 {NAME}의 소중한 문화유산을 지켜 왔어요.', exVi: 'Người dân địa phương đã gìn giữ di sản văn hóa quý báu của {NAME}.' },
        { word: '고즈넉하다', ipa: 'go-jeu-neo-ka-da', cefr: 'TOPIK 4', vi: 'tĩnh lặng và cổ kính êm đềm', ex: '새벽 안개 속의 {NAME}은 매우 고즈넉해요.', exVi: 'Trong làn sương sớm, {NAME} mang vẻ tĩnh lặng và cổ kính êm đềm.' },
        { word: '전망', ipa: 'jeon-mang', cefr: 'TOPIK 3', vi: 'tầm nhìn toàn cảnh', ex: '언덕 위에서 {NAME}의 탁 트인 전망을 감상할 수 있습니다.', exVi: 'Từ trên đồi, bạn có thể thưởng ngoạn tầm nhìn thoáng đãng của {NAME}.' },
        { word: '환대', ipa: 'hwan-dae', cefr: 'TOPIK 4', vi: 'lòng hiếu khách nồng hậu', ex: '여행자들은 {NAME} 사람들의 따뜻한 환대를 오래 기억합니다.', exVi: 'Du khách nhớ mãi lòng hiếu khách nồng hậu của người dân {NAME}.' }
      ]
    },
    de: {
      badgeVn: 'Đại sứ Văn hóa Việt Nam · Tiếng Đức Du lịch (Kulturdeutsch)',
      badgeWorld: 'Giao tiếp Du lịch & Văn hóa · Tiếng Đức Thực địa (Reisedeutsch)',
      tipVi: 'Mẫu câu & từ vựng Tiếng Đức kèm mạo từ giống der/die/das giúp bạn thuyết minh danh thắng và trò chuyện lịch thiệp khi du lịch.',
      buildDialogues: (name, isVn) => isVn ? [
        {
          target: `Herzlich willkommen in ${name}! Dieser Ort ist berühmt für seine atemberaubende Landschaft und sein reiches Kulturerbe.`,
          phonetic: '',
          vi: `Nhiệt liệt chào mừng bạn đến với ${name}! Nơi đây nổi tiếng với phong cảnh ngoạn mục và di sản văn hóa phong phú.`
        },
        {
          target: `Wenn man früh am Morgen durch ${name} spaziert, erlebt man die authentische Gastfreundschaft der Menschen.`,
          phonetic: '',
          vi: `Khi dạo bước qua ${name} vào sáng sớm, ta sẽ cảm nhận trọn vẹn lòng hiếu khách chân thành của con người nơi đây.`
        }
      ] : [
        {
          target: `Entschuldigung, könnten Sie mir einen ruhigen Aussichtspunkt in der Nähe von ${name} empfehlen?`,
          phonetic: '',
          vi: `Xin lỗi, bạn có thể gợi ý giúp tôi một điểm ngắm cảnh yên tĩnh gần ${name} được không?`
        },
        {
          target: `Beim Spaziergang durch ${name} bewundert man die Harmonie zwischen historischer Architektur und unberührter Natur.`,
          phonetic: '',
          vi: `Khi dạo bước qua ${name}, người ta chiêm ngưỡng sự hài hòa giữa kiến trúc lịch sử và thiên nhiên nguyên sơ.`
        }
      ],
      vocab: [
        { word: 'atemberaubend', ipa: '/ˈaːtəmbəˌʁaʊ̯bn̩t/', cefr: 'Goethe B2', vi: 'đẹp ngoạn mục, đẹp đến nghẹt thở', ex: 'Die Aussicht auf {NAME} bei Sonnenuntergang ist wirklich atemberaubend.', exVi: 'Khung cảnh {NAME} lúc hoàng hôn thực sự đẹp đến nghẹt thở.' },
        { word: 'das Kulturerbe', ipa: '/kʊlˈtuːɐ̯ˌʔɛʁbə/', cefr: 'Goethe B2', vi: 'di sản văn hóa', ex: 'Die Einwohner bewahren stolz das wertvolle Kulturerbe von {NAME}.', exVi: 'Người dân tự hào bảo tồn di sản văn hóa quý giá của {NAME}.' },
        { word: 'malerisch', ipa: '/ˈmaːləʁɪʃ/', cefr: 'Goethe B2', vi: 'đẹp như tranh vẽ', ex: 'Im Morgenlicht wirkt {NAME} besonders malerisch und friedlich.', exVi: 'Trong ánh nắng mai, {NAME} trông đặc biệt nên thơ như tranh vẽ.' },
        { word: 'die Gastfreundschaft', ipa: '/ˈɡastfʁɔʏ̯ntʃaft/', cefr: 'Goethe B1', vi: 'lòng hiếu khách nồng hậu', ex: 'Reisende schätzen die herzliche Gastfreundschaft in {NAME}.', exVi: 'Du khách trân trọng lòng hiếu khách nồng hậu tại {NAME}.' },
        { word: 'der Geheimtipp', ipa: '/ɡəˈhaɪ̯mtɪp/', cefr: 'Goethe B1', vi: 'điểm đến bí mật tuyệt đẹp ít người biết', ex: '{NAME} gilt unter Reisenden als echter Geheimtipp.', exVi: '{NAME} được giới du lịch xem là một viên ngọc ẩn đích thực.' }
      ]
    },
    ja: {
      badgeVn: 'Đại sứ Văn hóa Việt Nam · Tiếng Nhật Du lịch (文化・観光日本語)',
      badgeWorld: 'Giao tiếp Du lịch & Văn hóa · Tiếng Nhật Thực địa (旅の日本語)',
      tipVi: 'Mẫu câu Tiếng Nhật tự nhiên, lịch sự kèm Romaji giúp bạn giới thiệu thắng cảnh Việt Nam và giao tiếp tinh tế trên hành trình khám phá.',
      buildDialogues: (name, isVn) => isVn ? [
        {
          target: `${name}へようこそ！ここは息をのむような絶景と豊かな文化遺産で知られています。`,
          phonetic: `${name} e yōkoso! Koko wa iki o nomu yō na zekkei to yutaka na bunka isan de shirarete imasu.`,
          vi: `Chào mừng bạn đến với ${name}! Nơi đây nổi tiếng với tuyệt cảnh ngoạn mục và di sản văn hóa phong phú.`
        },
        {
          target: `早朝に${name}を散策すると、地元の人々の温かいおもてなしと穏やかな日常を感じられます。`,
          phonetic: `Sōchō ni ${name} o sansaku suru to, jimoto no hitobito no atatakai omotenashi to odayakana nichijō o kanjiraremasu.`,
          vi: `Khi tản bộ quanh ${name} vào sáng sớm, bạn sẽ cảm nhận được lòng hiếu khách ấm áp và nhịp sống êm đềm của người dân.`
        }
      ] : [
        {
          target: `すみません、${name}の近くで景色が一番きれいな穴場スポットを教えていただけますか。`,
          phonetic: `Sumimasen, ${name} no chikaku de keshiki ga ichiban kireina anaba supotto o oshiete itadakemasu ka.`,
          vi: `Xin lỗi, bạn có thể chỉ giúp tôi một điểm ngắm cảnh đẹp và ít người biết gần ${name} được không?`
        },
        {
          target: `${name}を歩いていると、歴史ある街並みと大自然の調和に心から感動します。`,
          phonetic: `${name} o aruite iru to, rekishi aru machinami to daishizen no chōwa ni kokoro kara kandō shimasu.`,
          vi: `Khi dạo bước ở ${name}, tôi thực sự xúc động trước sự hòa quyện giữa khu phố lịch sử và thiên nhiên rộng lớn.`
        }
      ],
      vocab: [
        { word: '絶景', ipa: 'ぜっけい (zekkei)', cefr: 'JLPT N3', vi: 'tuyệt cảnh, khung cảnh ngoạn mục', ex: '展望台からは{NAME}の素晴らしい絶景が一望できます。', exVi: 'Từ đài quan sát có thể ngắm trọn tuyệt cảnh tuyệt đẹp của {NAME}.' },
        { word: '文化遺産', ipa: 'ぶんかいさん (bunka isan)', cefr: 'JLPT N3', vi: 'di sản văn hóa', ex: '地元の人々は{NAME}の大切な文化遺産を守り続けています。', exVi: 'Người dân địa phương luôn gìn giữ di sản văn hóa quý giá của {NAME}.' },
        { word: '穴場', ipa: 'あなば (anaba)', cefr: 'JLPT N2', vi: 'điểm đến tuyệt đẹp ít du khách biết (hidden gem)', ex: '{NAME}は静かに自然を楽しめる穴場として人気があります。', exVi: '{NAME} được yêu thích như một viên ngọc ẩn để tận hưởng thiên nhiên tĩnh lặng.' },
        { word: 'おもてなし', ipa: 'omotenashi', cefr: 'JLPT N3', vi: 'lòng hiếu khách tận tâm', ex: '{NAME}の温かいおもてなしは旅人の心に残ります。', exVi: 'Lòng hiếu khách ấm áp ở {NAME} luôn đọng lại trong tim người lữ khách.' },
        { word: '風情', ipa: 'ふぜい (fuzei)', cefr: 'JLPT N2', vi: 'nét nên thơ, phong vị cổ kính tao nhã', ex: '朝霧に包まれた{NAME}には独特の風情があります。', exVi: '{NAME} chìm trong sương sớm mang một nét phong vị nên thơ độc đáo.' }
      ]
    }
  }
};

const EXTRA_FIELD_VOCAB_EN = [
  { word: 'hidden gem', ipa: '/ˌhɪd.ən ˈdʒem/', cefr: 'B2', vi: 'viên ngọc ẩn, điểm đến tuyệt đẹp ít người biết', ex: '{NAME} is a true hidden gem waiting to be explored.', exVi: '{NAME} thực sự là một viên ngọc ẩn đang chờ được khám phá.' },
  { word: 'breathtaking', ipa: '/ˈbreθˌteɪ.kɪŋ/', cefr: 'B2', vi: 'đẹp ngoạn mục, làm say đắm lòng người', ex: 'Visitors are captivated by the breathtaking scenery of {NAME}.', exVi: 'Du khách bị cuốn hút bởi khung cảnh đẹp ngoạn mục của {NAME}.' },
  { word: 'cultural heritage', ipa: '/ˈkʌl.tʃər.əl ˈher.ɪ.tɪdʒ/', cefr: 'B2', vi: 'di sản văn hóa lâu đời', ex: 'Local communities proudly preserve the cultural heritage of {NAME}.', exVi: 'Cộng đồng địa phương tự hào gìn giữ di sản văn hóa của {NAME}.' },
  { word: 'picturesque', ipa: '/ˌpɪk.tʃərˈesk/', cefr: 'C1', vi: 'đẹp như tranh vẽ', ex: 'Early morning mist gives {NAME} a picturesque charm.', exVi: 'Làn sương sớm mang lại cho {NAME} vẻ quyến rũ đẹp như tranh vẽ.' },
  { word: 'tranquil', ipa: '/ˈtræŋ.kwɪl/', cefr: 'B2', vi: 'yên bình, thanh tĩnh', ex: 'Travelers come to {NAME} to enjoy its tranquil atmosphere.', exVi: 'Du khách tìm đến {NAME} để tận hưởng bầu không khí yên bình nơi đây.' },
  { word: 'panoramic view', ipa: '/ˌpæn.əˈræm.ɪk vjuː/', cefr: 'B2', vi: 'tầm nhìn toàn cảnh rộng mở', ex: 'From the hilltop, you can admire a panoramic view of {NAME}.', exVi: 'Từ đỉnh đồi, bạn có thể chiêm ngưỡng tầm nhìn toàn cảnh của {NAME}.' }
];

let atlasCooldownCache = {};
let cooldownTickInterval = null;
let smartQuizState = {
  spotKey: '',
  qCursor: 0,
  answeredMap: {},
  xpClaimedSet: {},
  locking: false
};

function normalizeSpotKey(activeTarget, langId = 'en') {
  const raw = String(activeTarget?.id || activeTarget?.name || customSearchText || 'global_spot')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_');
  return `${langId}::${raw.slice(0, 68) || 'global_spot'}`;
}

async function loadAtlasCooldownsFromStorage() {
  if (!root.TeleCore?.Storage?.safeStorageGet) return atlasCooldownCache;
  try {
    const st = await root.TeleCore.Storage.safeStorageGet([ATLAS_COOLDOWN_KEY, 'userLearningProfile']);
    const raw = st?.[ATLAS_COOLDOWN_KEY];
    atlasCooldownCache = raw && typeof raw === 'object' ? { ...raw } : {};
    if (st?.userLearningProfile?.studyLanguage) {
      const norm = root.TeleCore?.Schema?.normalizeStudyLang || ((x) => String(x || 'en').toLowerCase());
      activeStudyLang = norm(st.userLearningProfile.studyLanguage);
    }
  } catch {}
  return atlasCooldownCache;
}

async function persistSpotCooldownRecord(spotKey, patch) {
  const prev = atlasCooldownCache[spotKey] || { nextAvailableAt: 0, cycleCount: 0, lastCompletedAt: 0, answeredIds: {} };
  const nextRec = {
    ...prev,
    ...patch,
    updatedAt: Date.now()
  };
  atlasCooldownCache[spotKey] = nextRec;
  if (root.TeleCore?.Storage?.safeStorageSet) {
    await root.TeleCore.Storage.safeStorageSet({
      [ATLAS_COOLDOWN_KEY]: { ...atlasCooldownCache }
    });
  }
  return nextRec;
}

function formatCooldownMMSS(msRemaining) {
  const totalSec = Math.max(0, Math.ceil(msRemaining / 1000));
  const mm = Math.floor(totalSec / 60);
  const ss = totalSec % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

function buildMultilangDiscoveryBrief(activeTarget, enWords, cycleCount = 0, langId = 'en') {
  const spotKey = normalizeSpotKey(activeTarget, langId);
  const name = String(activeTarget?.name || customSearchText || 'Điểm đến Thế giới').trim();
  const country = String(activeTarget?.country || 'Global').trim();
  const isSovereignty = Boolean(activeTarget?.isSovereigntyPin || /Hoàng Sa|Trường Sa|Biển Đông/i.test(name));
  const isVietnam = isSovereignty || /Việt Nam|Vietnam/i.test(country) || activeTarget?.region === 'vietnam';

  let accentBadge = '';
  let accentTipVi = '';
  let dialogues = [];
  let combinedPool = [];

  if (isSovereignty && MULTILANG_THEME_PACKS.sovereignty[langId]) {
    const sovPack = MULTILANG_THEME_PACKS.sovereignty[langId];
    accentBadge = sovPack.badge;
    accentTipVi = sovPack.tipVi;
    dialogues = sovPack.dialogues;
    combinedPool = sovPack.vocab.map((v) => ({ ...v }));
  } else if (langId !== 'en' && MULTILANG_THEME_PACKS.general[langId]) {
    const genPack = MULTILANG_THEME_PACKS.general[langId];
    accentBadge = isVietnam ? genPack.badgeVn : genPack.badgeWorld;
    accentTipVi = genPack.tipVi;
    dialogues = genPack.buildDialogues(name, isVietnam);
    combinedPool = genPack.vocab.map((v) => ({
      ...v,
      ex: v.ex.replace(/\{NAME\}/g, name),
      exVi: v.exVi.replace(/\{NAME\}/g, name)
    }));
  } else {
    // English branch
    if (isVietnam) {
      accentBadge = 'Đại sứ Văn hóa Việt Nam · Tiếng Anh Du lịch';
      accentTipVi = 'Mẫu câu thuyết minh di sản, ẩm thực và thiên nhiên Việt Nam tự nhiên, truyền cảm hứng cho bạn bè quốc tế.';
      dialogues = [
        {
          target: `Welcome to ${name}! It is renowned for its breathtaking scenery, rich heritage, and warm local hospitality.`,
          phonetic: '',
          vi: `Chào mừng bạn đến ${name}! Nơi đây nổi tiếng với cảnh sắc ngoạn mục, di sản phong phú và lòng hiếu khách nồng hậu.`
        },
        {
          target: `If you visit ${name} early in the morning, you can experience authentic local culture at its finest.`,
          phonetic: '',
          vi: `Nếu ghé thăm ${name} vào sáng sớm, bạn sẽ cảm nhận trọn vẹn nét văn hóa bản địa chân thực nhất.`
        }
      ];
    } else if (/United Kingdom|England|Scotland|UK|Britain/i.test(country)) {
      accentBadge = 'British English · Giao tiếp Thực địa tại Anh Quốc';
      accentTipVi = 'Giọng Anh-Anh (UK): không cong lưỡi âm /r/ cuối từ (non-rhotic), âm /ɑː/ sâu trong "bath, path" và ngữ điệu lịch thiệp.';
      dialogues = [
        {
          target: `Excuse me, could you point me towards the historic centre of ${name}, please?`,
          phonetic: '',
          vi: `Xin lỗi, bạn có thể chỉ giúp tôi đường tới khu trung tâm lịch sử của ${name} được không?`
        },
        {
          target: `It is lovely weather today—shall we enjoy a quiet stroll near ${name}?`,
          phonetic: '',
          vi: `Thời tiết hôm nay đẹp quá — chúng mình tản bộ yên tĩnh gần ${name} nhé?`
        }
      ];
    } else {
      accentBadge = 'International Travel English · Giao tiếp Thực địa';
      accentTipVi = 'Tiếng Anh giao tiếp khám phá thế giới rõ ràng, lịch sự — ưu tiên câu hỏi mở Could you recommend...';
      dialogues = [
        {
          target: `Could you recommend a hidden gem in ${name} that most tourists miss?`,
          phonetic: '',
          vi: `Bạn có thể gợi ý một góc đẹp ít người biết tại ${name} mà du khách thường bỏ lỡ không?`
        },
        {
          target: `Walking through ${name}, you can truly admire the harmony between timeless architecture and nature.`,
          phonetic: '',
          vi: `Dạo bước qua ${name}, bạn có thể chiêm ngưỡng trọn vẹn sự giao hòa giữa kiến trúc vượt thời gian và thiên nhiên.`
        }
      ];
    }

    const seenLower = new Set();
    for (const w of (Array.isArray(enWords) ? enWords : [])) {
      if (!w?.word) continue;
      const low = w.word.toLowerCase();
      if (seenLower.has(low)) continue;
      seenLower.add(low);
      const fullEx = w.ex || `${name} is celebrated for its ${w.word}.`;
      combinedPool.push({
        word: w.word,
        ipa: w.ipa || '',
        cefr: w.cefr || 'B2',
        vi: w.vi || 'từ vựng thực địa đặc trưng',
        ex: fullEx,
        exVi: w.exVi || `Trong ngữ cảnh giới thiệu ${name}, «${w.word}» mang nghĩa “${w.vi}”.`
      });
    }
    for (const ext of EXTRA_FIELD_VOCAB_EN) {
      const low = ext.word.toLowerCase();
      if (seenLower.has(low)) continue;
      seenLower.add(low);
      combinedPool.push({
        word: ext.word,
        ipa: ext.ipa,
        cefr: ext.cefr,
        vi: ext.vi,
        ex: ext.ex.replace(/\{NAME\}/g, name),
        exVi: ext.exVi.replace(/\{NAME\}/g, name)
      });
    }
  }

  const distractorsBank = MULTILANG_DISTRACTORS[langId] || MULTILANG_DISTRACTORS.en;
  const QUESTIONS_PER_ROUND = 4;
  const startOffset = (cycleCount * QUESTIONS_PER_ROUND) % Math.max(1, combinedPool.length);
  const questions = [];

  for (let q = 0; q < QUESTIONS_PER_ROUND; q++) {
    const item = combinedPool[(startOffset + q) % combinedPool.length];
    const dFiltered = distractorsBank.filter((d) => d.word.toLowerCase() !== item.word.toLowerCase());
    const dStart = (q * 3 + cycleCount * 2 + name.length) % dFiltered.length;
    const pickedDistractors = [
      dFiltered[dStart % dFiltered.length],
      dFiltered[(dStart + 1) % dFiltered.length],
      dFiltered[(dStart + 2) % dFiltered.length]
    ];

    const rawChoices = [
      { word: item.word, vi: item.vi, isCorrect: true },
      ...pickedDistractors.map((d) => ({ word: d.word, vi: d.vi, isCorrect: false }))
    ];
    const shuffled = rawChoices
      .map((ch, idx) => ({ ch, score: ((idx * 5 + q * 3 + cycleCount * 7 + name.length) % 11) }))
      .sort((a, b) => a.score - b.score)
      .map((x) => x.ch);

    const answerIdx = shuffled.findIndex((c) => c.isCorrect);
    const escapedTarget = item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const hasWordInEx = new RegExp(escapedTarget, 'i').test(item.ex);
    const stem = hasWordInEx
      ? item.ex.replace(new RegExp(escapedTarget, 'i'), '______')
      : `(${LANG_DISPLAY_META[langId]?.nameVi || 'Từ vựng'}) Chọn từ/cụm đúng nghĩa “${item.vi}” khi giới thiệu ${name}:`;

    questions.push({
      qId: `${spotKey}_c${cycleCount}_q${q}`,
      stem,
      hintVi: `Nghĩa gợi ý: ${item.vi}`,
      targetWord: item.word,
      targetVi: item.vi,
      targetIpa: item.ipa || '',
      targetCefr: item.cefr || LANG_DISPLAY_META[langId]?.defaultLevel || 'B2',
      fullSentenceTarget: item.ex,
      fullSentenceVi: item.exVi,
      options: shuffled.map((c) => c.word),
      optionDetails: shuffled,
      answerIdx
    });
  }

  return {
    langId,
    spotKey,
    sig: `${spotKey}::cycle_${cycleCount}`,
    name,
    country,
    isSovereignty,
    accentBadge,
    accentTipVi,
    dialogues,
    fieldVocab: combinedPool.slice(0, 4),
    questions
  };
}

function speakAtlasText(text, langId = 'en', customRate = null, forceLocale = '') {
  if (!text) return;
  const locale = forceLocale || LANG_TTS_LOCALE[langId] || 'en-US';
  if (root.TeleCore?.VoiceStudio?.speak) {
    const opts = { lang: locale, allowHumanDictWord: false };
    if (customRate) opts.rate = customRate;
    root.TeleCore.VoiceStudio.speak(text, opts);
    return;
  }
  speakText?.(text, customRate || 1.0, locale);
}

function buildLangAudioButtons(text, langId) {
  if (langId === 'en') {
    return [
      el('button', { type: 'button', className: 'tele-tiny-tts-btn', text: '🔊 UK', title: 'Nghe giọng Anh-Anh (UK)', onClick: () => speakAtlasText(text, 'en', null, 'en-GB') }),
      el('button', { type: 'button', className: 'tele-tiny-tts-btn', text: '🔊 US', title: 'Nghe giọng Anh-Mỹ (US)', onClick: () => speakAtlasText(text, 'en', null, 'en-US') })
    ];
  }
  const code = LANG_DISPLAY_META[langId]?.code || langId.toUpperCase();
  return [
    el('button', { type: 'button', className: 'tele-tiny-tts-btn', text: `🔊 Nghe (${code})`, title: `Nghe giọng Neural ${LANG_DISPLAY_META[langId]?.nameVi || ''}`, onClick: () => speakAtlasText(text, langId) }),
    el('button', { type: 'button', className: 'tele-tiny-tts-btn', text: '🐢 0.8x', title: 'Nghe chậm rõ từng âm tiết', onClick: () => speakAtlasText(text, langId, 0.8) })
  ];
}

function stopCooldownTicker() {
  if (cooldownTickInterval) {
    clearInterval(cooldownTickInterval);
    cooldownTickInterval = null;
  }
}

function startCooldownTicker(spotKey, countdownEl) {
  stopCooldownTicker();
  cooldownTickInterval = setInterval(async () => {
    const rec = atlasCooldownCache[spotKey];
    if (!rec || !rec.nextAvailableAt) {
      stopCooldownTicker();
      return;
    }
    const remMs = rec.nextAvailableAt - Date.now();
    if (remMs <= 0) {
      stopCooldownTicker();
      const nextCycle = (Number(rec.cycleCount) || 0) + 1;
      await persistSpotCooldownRecord(spotKey, {
        nextAvailableAt: 0,
        cycleCount: nextCycle,
        answeredIds: {}
      });
      smartQuizState = {
        spotKey: '',
        qCursor: 0,
        answeredMap: {},
        xpClaimedSet: {},
        locking: false
      };
      renderDestinationVocabStrip();
      return;
    }
    if (countdownEl && countdownEl.isConnected) {
      countdownEl.textContent = `⏳ Bạn đã hoàn thành thử thách! Bộ câu hỏi mới sẽ mở sau ${formatCooldownMMSS(remMs)}`;
    }
  }, 1000);
}

function renderDestinationVocabStrip() {
  if (!zone2CultureEl || !zone3QuizEl) return;
  stopCooldownTicker();
  zone2CultureEl.replaceChildren();
  zone3QuizEl.replaceChildren();

  const langId = resolveStudyLangNow();
  const langInfo = LANG_DISPLAY_META[langId] || LANG_DISPLAY_META.en;
  const enWords = getActiveVocabWords();
  const activeTarget = explorerSelection || selectedPin;
  const spotKey = normalizeSpotKey(activeTarget, langId);
  const cdRec = atlasCooldownCache[spotKey] || { nextAvailableAt: 0, cycleCount: 0, answeredIds: {} };
  const nowMs = Date.now();
  const isCoolingDown = Number(cdRec.nextAvailableAt) > nowMs;

  const brief = buildMultilangDiscoveryBrief(activeTarget, enWords, Number(cdRec.cycleCount) || 0, langId);

  if (smartQuizState.spotKey !== brief.sig) {
    const persistedAnswers = cdRec.answeredIds && typeof cdRec.answeredIds === 'object' ? { ...cdRec.answeredIds } : {};
    let firstUnanswered = Math.max(0, brief.questions.length - 1);
    for (let i = 0; i < brief.questions.length; i++) {
      if (persistedAnswers[i] === undefined) {
        firstUnanswered = i;
        break;
      }
    }
    smartQuizState = {
      spotKey: brief.sig,
      qCursor: firstUnanswered,
      answeredMap: persistedAnswers,
      xpClaimedSet: Object.keys(persistedAnswers).reduce((acc, k) => { acc[k] = true; return acc; }, {}),
      locking: false
    };
  }

  // =========================================================================
  // KHU 2 — CẨM NANG GIAO TIẾP & VĂN HÓA THỰC ĐỊA (100% ĐỒNG BỘ ACTIVE LANG)
  // =========================================================================
  const flagSvgNode = root.TeleCore?.LearningTracks?.createFlagSvgElement
    ? root.TeleCore.LearningTracks.createFlagSvgElement(langId, { width: 20, height: 14, className: 'tele-svg-flag' })
    : null;

  const dialoguesGrid = el('div', { className: 'tele-atlas-z2-dialogues' },
    brief.dialogues.map((dlg) =>
      el('div', { className: 'tele-atlas-z2-dlg-card' }, [
        el('div', { style: 'font-weight:750;font-size:13.5px;color:var(--text);line-height:1.5;', text: `“${dlg.target}”` }),
        dlg.phonetic ? el('div', { style: 'font-size:11.8px;color:var(--emerald);font-weight:650;', text: dlg.phonetic }) : null,
        el('div', { style: 'font-size:12.4px;color:var(--muted);line-height:1.45;', text: `→ ${dlg.vi}` }),
        el('div', { style: 'display:flex;gap:6px;margin-top:4px;flex-wrap:wrap;align-items:center;' }, [
          ...buildLangAudioButtons(dlg.target, langId),
          el('button', {
            type: 'button',
            className: 'tele-mini-save-sm2',
            style: 'margin-top:0;',
            text: '+ Lưu mẫu câu',
            onClick: async (ev) => {
              if (typeof onSaveVocabWord === 'function') {
                await onSaveVocabWord({
                  lang: langId,
                  word: dlg.target.slice(0, 72),
                  phonetic: dlg.phonetic || brief.accentBadge,
                  translation: dlg.vi,
                  cefrLevel: langInfo.defaultLevel,
                  context: dlg.target,
                  grammarTag: brief.isSovereignty ? 'Sovereignty Phrase' : 'Field Phrase'
                });
                ev.currentTarget.textContent = '✓ Đã lưu!';
                ev.currentTarget.disabled = true;
              }
            }
          })
        ])
      ])
    )
  );

  const vocabGrid = el('div', { className: 'tele-atlas-z2-vocab-grid' },
    brief.fieldVocab.map((w) => {
      const saveBtn = el('button', {
        type: 'button',
        className: 'tele-mini-save-sm2',
        style: 'margin-top:0;',
        text: '+ Lưu SM-2',
        onClick: async () => {
          if (typeof onSaveVocabWord === 'function') {
            await onSaveVocabWord({
              lang: langId,
              word: w.word,
              phonetic: w.ipa || '',
              translation: w.vi,
              cefrLevel: w.cefr || langInfo.defaultLevel,
              context: w.ex,
              grammarTag: 'Field Vocabulary'
            });
            saveBtn.textContent = '✓ Đã lưu!';
            saveBtn.disabled = true;
          }
        }
      });
      return el('div', { className: 'tele-atlas-vocab-chip' }, [
        el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;' }, [
          el('div', { style: 'display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;' }, [
            el('strong', { style: 'font-size:13.8px;', text: w.word }),
            w.ipa ? el('span', { style: 'font-size:11.5px;color:var(--muted);', text: w.ipa }) : null
          ]),
          el('span', { className: 'pill-badge purple', text: w.cefr || langInfo.defaultLevel })
        ]),
        el('div', { className: 'tele-atlas-vocab-vi', text: `→ ${w.vi}` }),
        w.ex ? el('div', { className: 'tele-atlas-vocab-ex', text: `“${w.ex}”` }) : null,
        el('div', { style: 'display:flex;align-items:center;gap:6px;margin-top:4px;flex-wrap:wrap;' }, [
          ...buildLangAudioButtons(w.word, langId),
          saveBtn
        ])
      ]);
    })
  );

  zone2CultureEl.append(
    el('div', { className: 'tele-zone-head-inline' }, [
      el('div', { style: 'display:flex;align-items:center;gap:9px;flex-wrap:wrap;' }, [
        flagSvgNode,
        el('strong', { style: 'font-size:15px;color:var(--text);', text: `🗣️ Khu 2 — Cẩm Nang Giao Tiếp & Văn Hóa Thực Địa (${langInfo.nameVi}): ${brief.name}` })
      ]),
      el('span', { className: 'pill-badge emerald', text: brief.accentBadge })
    ]),
    el('p', { style: 'margin:0;font-size:12.8px;color:var(--text-soft);', text: `💡 ${brief.accentTipVi}` }),
    dialoguesGrid,
    vocabGrid
  );

  // =========================================================================
  // KHU 3 — THỬ THÁCH TỪ VỰNG THỰC ĐỊA (+15 XP, THẺ NHIỆM VỤ ĐỘC LẬP)
  // =========================================================================
  if (isCoolingDown) {
    const remMs = cdRec.nextAvailableAt - nowMs;
    const cdBannerText = el('div', {
      className: 'tele-atlas-cooldown-banner',
      text: `⏳ Bạn đã hoàn thành thử thách! Bộ câu hỏi mới sẽ mở sau ${formatCooldownMMSS(remMs)}`
    });
    startCooldownTicker(spotKey, cdBannerText);

    zone3QuizEl.append(
      el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;' }, [
        el('strong', { style: 'font-size:14.5px;color:var(--emerald);', text: `⚡ Khu 3 — Thử Thách Từ Vựng Thực Địa (${langInfo.nameVi}) · ${brief.name}` }),
        el('span', { className: 'pill-badge teal', text: `Lượt #${(Number(cdRec.cycleCount) || 0) + 1} hoàn tất` })
      ]),
      cdBannerText,
      el('div', {
        style: 'font-size:12.4px;color:var(--muted);',
        text: '💡 Bạn có thể chọn một địa danh khác trên bản đồ hoặc đổi sang ngôn ngữ khác ở cột trái để thử sức ngay!'
      })
    );
    return;
  }

  const totalQ = brief.questions.length;
  const qIdx = Math.max(0, Math.min(totalQ - 1, smartQuizState.qCursor));
  const curQ = brief.questions[qIdx];
  const pickedIdx = smartQuizState.answeredMap[qIdx];
  const isAnswered = typeof pickedIdx === 'number' && pickedIdx >= 0;
  const isCorrectPick = isAnswered && pickedIdx === curQ.answerIdx;
  const correctLetter = ['A', 'B', 'C', 'D'][curQ.answerIdx];

  const optionButtons = curQ.options.map((optText, oIdx) => {
    let cls = 'tele-atlas-quiz-opt';
    if (isAnswered) {
      if (oIdx === curQ.answerIdx) cls += ' is-correct';
      else if (oIdx === pickedIdx) cls += ' is-wrong';
      else cls += ' is-dimmed';
    }
    return el('button', {
      type: 'button',
      className: cls,
      disabled: isAnswered,
      text: `${['A', 'B', 'C', 'D'][oIdx]}. ${optText}`,
      onClick: async () => {
        if (smartQuizState.locking || smartQuizState.answeredMap[qIdx] !== undefined) return;
        smartQuizState.locking = true;
        smartQuizState.answeredMap[qIdx] = oIdx;
        optionButtons.forEach((b) => { b.disabled = true; });
        try {
          const wonRight = oIdx === curQ.answerIdx;
          if (wonRight && !smartQuizState.xpClaimedSet[qIdx]) {
            smartQuizState.xpClaimedSet[qIdx] = true;
            speakAtlasText(curQ.fullSentenceTarget, langId);
            if (root.TeleCore?.Storage?.safeStorageGet && root.TeleCore?.Adaptive?.awardXp) {
              const st = await root.TeleCore.Storage.safeStorageGet(['userLearningProfile']);
              const nextP = root.TeleCore.Adaptive.awardXp(st.userLearningProfile, 15);
              await root.TeleCore.Storage.safeStorageSet({ userLearningProfile: nextP });
            }
          }
          const updatedAnswered = { ...(atlasCooldownCache[spotKey]?.answeredIds || {}), ...smartQuizState.answeredMap };
          await persistSpotCooldownRecord(spotKey, { answeredIds: updatedAnswered });
        } finally {
          smartQuizState.locking = false;
          renderDestinationVocabStrip();
        }
      }
    });
  });

  const feedbackBanner = isAnswered
    ? el('div', { className: `tele-atlas-quiz-verdict ${isCorrectPick ? 'is-ok' : 'is-err'}` }, [
        el('strong', {
          text: isCorrectPick
            ? `🎉 Chính xác! Bạn nhận được +15 XP (${langInfo.nameVi})`
            : `❌ Chưa chính xác! Đáp án đúng là ${correctLetter}. ${curQ.targetWord}`
        })
      ])
    : null;

  const distractorsSummary = curQ.optionDetails
    .filter((d) => !d.isCorrect)
    .map((d) => `• ${d?.word ?? ''}: ${d?.vi ?? ''}`)
    .join('   ');

  const explanationBox = isAnswered
    ? el('div', { className: 'tele-atlas-explain-card' }, [
        el('div', { style: 'font-weight:800;font-size:12.8px;color:var(--emerald);', text: '💡 Giải thích từ vựng & Ngữ cảnh thực địa' }),
        el('div', { style: 'font-size:13px;color:var(--text);line-height:1.5;' }, [
          el('strong', { text: `«${curQ.targetWord}»` }),
          curQ.targetIpa ? ` ${curQ.targetIpa} ` : ' ',
          `(${curQ.targetCefr}): `,
          el('strong', { style: 'color:var(--emerald);', text: curQ.targetVi })
        ]),
        el('div', { style: 'font-size:12.6px;color:var(--text-soft);background:var(--bg-surface);padding:8px 10px;border-radius:9px;border:1px solid var(--border);' }, [
          el('div', { style: 'font-weight:700;color:var(--text);', text: `📝 Câu hoàn chỉnh: “${curQ.fullSentenceTarget ?? ''}”` }),
          el('div', { style: 'color:var(--muted);margin-top:2px;', text: `🇻🇳 Nghĩa câu: ${curQ.fullSentenceVi ?? ''}` })
        ]),
        el('div', { style: 'font-size:11.8px;color:var(--muted);', text: `🔍 Các phương án khác: ${distractorsSummary}` }),
        el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;' }, [
          el('div', { style: 'display:flex;gap:7px;flex-wrap:wrap;' }, [
            el('button', {
              type: 'button',
              className: 'tele-tiny-tts-btn',
              text: `🔊 Nghe cả câu (${langInfo.code})`,
              onClick: () => speakAtlasText(curQ.fullSentenceTarget, langId)
            }),
            el('button', {
              type: 'button',
              className: 'tele-mini-save-sm2',
              style: 'margin-top:0;',
              text: '+ Lưu từ vào SM-2',
              onClick: async (ev) => {
                const saveBtnEl = ev.currentTarget;
                await onSaveVocabWord?.({
                  lang: langId,
                  word: curQ.targetWord,
                  phonetic: curQ.targetIpa,
                  translation: curQ.targetVi,
                  cefrLevel: curQ.targetCefr,
                  context: curQ.fullSentenceTarget,
                  grammarTag: 'Field Vocabulary'
                });
                saveBtnEl.textContent = '✓ Đã lưu vào SM-2!';
                saveBtnEl.disabled = true;
              }
            })
          ]),
          qIdx < totalQ - 1
            ? el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                style: 'height:32px;padding:0 14px;font-size:12.2px;',
                text: `➡️ Câu tiếp theo (${qIdx + 2}/${totalQ})`,
                onClick: () => {
                  smartQuizState.qCursor = qIdx + 1;
                  renderDestinationVocabStrip();
                }
              })
            : el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                style: 'height:32px;padding:0 14px;font-size:12.2px;',
                text: `🏁 Hoàn thành thử thách (${totalQ}/${totalQ})`,
                onClick: async () => {
                  const nextAt = Date.now() + COOLDOWN_DURATION_MS;
                  await persistSpotCooldownRecord(spotKey, {
                    nextAvailableAt: nextAt,
                    lastCompletedAt: Date.now(),
                    answeredIds: {}
                  });
                  renderDestinationVocabStrip();
                }
              })
        ])
      ])
    : null;

  const safeNodes = [
    el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;' }, [
      el('strong', {
        style: 'font-size:14.5px;color:var(--emerald);',
        text: `⚡ Khu 3 — Thử Thách Từ Vựng Thực Địa (+15 XP · ${langInfo.nameVi ?? ''}) • Câu ${qIdx + 1}/${totalQ}`
      }),
      el('span', { className: 'pill-badge teal', text: String(curQ.hintVi ?? '') })
    ]),
    el('div', { style: 'font-size:13.8px;font-weight:750;color:var(--text);line-height:1.45;', text: String(curQ.stem ?? '') }),
    el('div', { className: 'tele-atlas-quiz-opts-row' }, optionButtons),
    ...(isAnswered ? [feedbackBanner, explanationBox] : [])
  ].filter((node) => node instanceof Node);

  zone3QuizEl.replaceChildren(...safeNodes);
}

function refreshPostcardNumbers() {
if (!postcardGridEl) return;
const cards =postcardGridEl.querySelectorAll('.tele-archival-postcard');
cards.forEach((c,idx) => {
const numBadge =c.querySelector('.tele-postcard-num');
if (numBadge) numBadge.textContent =`#${String(idx + 1).padStart(2, '0')}`;
});
}
async function loadScenicGallery(forceRefresh =false) {
if (!postcardGridEl) return;
const reqSeq =++activeFetchSeq;
const activeTarget =explorerSelection || selectedPin;
const query =customSearchText || activeTarget?.query || 'Hallstatt Austria';
const lat =customSearchText ? null :(activeTarget?.lat ?? null);
const lon =customSearchText ? null :(activeTarget?.lon ?? null);
const displayTitle =customSearchText
? `🔎 Khám phá tự do: «${customSearchText}»`
:explorerSelection
? `🧭 ${explorerSelection.name}, ${explorerSelection.country}`
:`📍 ${selectedPin?.name}, ${selectedPin?.country}`;
if (drawerHeaderTitleEl) drawerHeaderTitleEl.textContent =displayTitle;
syncGoogleMapsDirectBar();
if (drawerStatusEl) drawerStatusEl.textContent ='⏳ Đang thu thập bưu thiếp phong cảnh độ phân giải cao...';
postcardGridEl.replaceChildren();
for (let i =0;i < 6;i++) {
postcardGridEl.appendChild(el('div',{className:'tele-postcard-skeleton' }));
}
const resp =await root.TeleCore?.Storage?.safeSendMessage?.({
type:'FETCH_SCENIC_IMAGES',
query,
vibe:activeVibe,
provider:activeProvider,
lat,
lon,
forceRefresh
});
if (reqSeq !==activeFetchSeq) return;
const rawItems =Array.isArray(resp?.items) ? resp.items :[];
const canonicalFn =root.TeleCore?.ScenicEngine?.canonicalScenicImageKey || ((u) => String(u || '').split('?')[0].toLowerCase());
const seenKeys =new Set();
const seenTitles =new Set();
const dedupedItems =[];
for (const item of rawItems) {
if (!item?.imageUrl) continue;
const cKey =canonicalFn(item.imageUrl);
const tKey =String(item.title || '').trim().toLowerCase();
if (!cKey || seenKeys.has(cKey)) continue;
if (tKey && tKey.length > 14 && seenTitles.has(tKey)) continue;
seenKeys.add(cKey);
if (tKey) seenTitles.add(tKey);
dedupedItems.push(item);
}
currentPostcards =dedupedItems;
if (drawerStatusEl) {
drawerStatusEl.textContent =dedupedItems.length > 0
? `${dedupedItems.length} bưu thiếp tuyển chọn không trùng lặp ${resp?.fromCache ? '• ⚡ Bộ nhớ đệm 24h' : '• ✨ Mới tải trực tiếp'}`
:'Không tìm thấy ảnh phù hợp cho bộ lọc này.';
}
postcardGridEl.replaceChildren();
const fallbackPool =root.TeleCore?.ScenicEngine?.selectCuratedFallbacks?.(query,12) || [];
let fallbackCursor =0;
dedupedItems.forEach((card,idx) => {
const imgEl =el('img',{
className:'tele-postcard-img',
src:card.thumbUrl || card.imageUrl,
alt:card.title,
loading:'lazy'
});
let triedFallback =false;
const postcard =el('article',{
className:'tele-archival-postcard',
onClick:() => {
const currentIdx =currentPostcards.indexOf(card);
if (currentIdx >=0) openLightbox(currentIdx);
}
});
imgEl.addEventListener('error',() => {
if (!triedFallback) {
triedFallback =true;
while (fallbackCursor < fallbackPool.length) {
const cand =fallbackPool[fallbackCursor++];
const candKey =canonicalFn(cand?.imageUrl || '');
if (cand?.imageUrl && candKey && !seenKeys.has(candKey)) {
seenKeys.add(candKey);
card.imageUrl =cand.imageUrl;
card.thumbUrl =cand.thumbUrl || cand.imageUrl;
imgEl.src =card.thumbUrl;
return;
}
}
}
const rmIdx =currentPostcards.indexOf(card);
if (rmIdx >=0) currentPostcards.splice(rmIdx,1);
postcard.remove();
refreshPostcardNumbers();
if (drawerStatusEl) {
drawerStatusEl.textContent =`${currentPostcards.length} bưu thiếp hiển thị sắc nét`;
}
});
const stampNum =`#${String(idx + 1).padStart(2, '0')}`;
postcard.append(
el('div',{className:'tele-postcard-photo-wrap' },[
imgEl,
el('span',{className:'tele-postcard-num',text:stampNum }),
el('span',{className:`tele-postcard-source src-${card.source}`,text:card.sourceBadge })
]),
el('div',{className:'tele-postcard-caption' },[
el('strong',{className:'tele-postcard-title',text:card.title }),
el('span',{className:'tele-postcard-author',text:card.author })
])
);
postcardGridEl.appendChild(postcard);
});
}
function openLightbox(idx) {
if (!lightboxBackdropEl || idx < 0 || idx >=currentPostcards.length) return;
lightboxIdx =idx;
const item =currentPostcards[idx];
const activeTarget =explorerSelection || selectedPin;
const locName =customSearchText || `${activeTarget?.name || 'Scenic'}, ${activeTarget?.country || ''}`;
const lbLang = resolveStudyLangNow();
const lbBrief = buildMultilangDiscoveryBrief(activeTarget, getActiveVocabWords(), 0, lbLang);
const words = lbBrief.fieldVocab;
const setWallBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:'🖼 Đặt làm nền Góc Học Tập',
onClick:async () => {
if (typeof onApplyWallpaper ==='function') {
await onApplyWallpaper(item.imageUrl,item.title);
setWallBtn.textContent ='✓ Đã đặt làm hình nền!';
}
}
});
const pinPolBtn =el('button',{
type:'button',
className:'outline-action-btn',
text:'📌 Ghim vào Khung Ảnh Polaroid',
onClick:async () => {
if (typeof onPinPolaroid ==='function') {
await onPinPolaroid({
imageUrl:item.imageUrl,
caption:item.title,
locationTag:locName
});
pinPolBtn.textContent ='✓ Đã ghim lên bàn học!';
}
}
});
const srcLink =el('a',{
href:root.TeleCore?.Schema?.sanitizeHttpsUrl?.(item.sourceUrl) || item.imageUrl,
target:'_blank',
rel:'noopener noreferrer',
className:'outline-action-btn link-btn-clean',
text:'↗ Xem bài gốc tại nguồn'
});
const vocabRow =el('div',{className:'tele-lightbox-vocab-row' });
words.forEach((w) => {
const b =el('button',{
type:'button',
className:'tele-mini-save-sm2',
text:'+ Lưu SM-2',
onClick:async () => {
await onSaveVocabWord?.({
word:w.word,
phonetic:w.ipa,
translation:w.vi,
cefrLevel:w.cefr,
context:w.ex,
grammarTag:w.word.includes(' ') ? 'Collocation' :'Vocabulary'
});
b.textContent ='✓ Đã lưu';
b.disabled =true;
}
});
vocabRow.appendChild(
el('div',{className:'tele-lb-vocab-card' },[
el('div',{style:'display:flex;justify-content:space-between;align-items:center;gap:6px;' },[
el('strong',{text:`${w.word} (${w.cefr})` }),
el('button',{type:'button',className:'tele-tiny-tts-btn',text:'🔊',onClick:() => speakAtlasText(w.word, lbLang) })
]),
el('span',{style:'font-size:12px;color:var(--text-soft);',text:w.vi }),
b
])
);
});
const lbImg =el('img',{src:item.imageUrl,alt:item.title,className:'tele-lightbox-img' });
lbImg.addEventListener('error',() => {
lbImg.src =item.thumbUrl || buildSavedCardSVGPlaceholder(item.title);
});
const cardModal =el('div',{className:'tele-lightbox-dialog',onClick:(e) => e.stopPropagation() },[
el('div',{className:'tele-lightbox-top' },[
el('div',{},[
el('span',{className:'tele-postcard-source',style:'position:static;margin-right:8px;',text:item.sourceBadge }),
el('strong',{text:`${item.title} (${idx + 1}/${currentPostcards.length})` })
]),
el('button',{type:'button',className:'icon-square-btn',text:'✕',onClick:closeLightbox })
]),
el('div',{className:'tele-lightbox-img-stage' },[
el('button',{
type:'button',
className:'tele-lb-nav prev',
text:'←',
onClick:() => openLightbox((idx - 1 + currentPostcards.length) % currentPostcards.length)
}),
lbImg,
el('button',{
type:'button',
className:'tele-lb-nav next',
text:'→',
onClick:() => openLightbox((idx + 1) % currentPostcards.length)
})
]),
el('div',{className:'tele-lightbox-actions' },[setWallBtn,pinPolBtn,srcLink]),
vocabRow
]);
lightboxBackdropEl.replaceChildren(cardModal);
lightboxBackdropEl.classList.remove('hidden');
}
function closeLightbox() {
lightboxIdx =-1;
lightboxBackdropEl?.classList.add('hidden');
}
let gmapsEmbedWrapEl =null;
let gmapsEmbedOpen =false;
let gmapsDirectBtnEl =null;
let sovereigntyBannerEl =null;
function syncGoogleMapsDirectBar() {
const activeTarget =explorerSelection || selectedPin;
const lat =activeTarget?.lat ?? 16.5322;
const lon =activeTarget?.lon ?? 111.6152;
const name =customSearchText || activeTarget?.name || 'Việt Nam';
const isVnSea =Boolean(activeTarget?.isSovereigntyPin || /Hoàng Sa|Trường Sa|Biển Đông/i.test(name));
if (sovereigntyBannerEl) {
sovereigntyBannerEl.classList.toggle('hidden',!isVnSea);
}
if (gmapsDirectBtnEl) {
const directUrl =`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lat},${lon}`)}&hl=vi&gl=VN`;
gmapsDirectBtnEl.href =directUrl;
gmapsDirectBtnEl.textContent =`↗ Google Maps & 360° (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`;
}
if (gmapsEmbedWrapEl && gmapsEmbedOpen) {
const qParam =isVnSea ? `${lat},${lon}` :`${name} ${lat},${lon}`;
const embedSrc =`https://maps.google.com/maps?q=${encodeURIComponent(qParam)}&hl=vi&gl=VN&z=${isVnSea ? 8 : 14}&t=k&output=embed`;
const iframe =gmapsEmbedWrapEl.querySelector('iframe');
if (iframe && iframe.src !==embedSrc) {
iframe.src =embedSrc;
}
}
}
function invalidateMap() {
if (!mapInstance) return;
requestAnimationFrame(() => {
mapInstance?.invalidateSize();
updatePinLabelVisibility();
});
setTimeout(() => {
mapInstance?.invalidateSize();
updatePinLabelVisibility();
},160);
setTimeout(() => {
mapInstance?.invalidateSize();
updatePinLabelVisibility();
},400);
}
function mount(targetNode) {
container =targetNode;
if (!container) return;
const regions =[
['all',`🌏 Toàn Cầu (${SCENIC_LANDMARKS.length})`],
['vietnam','🇻🇳 Việt Nam (Hoàng Sa · Trường Sa)'],
['asia','🌸 Châu Á'],
['europe','🏰 Châu Âu'],
['americas','🏔 Châu Mỹ'],
['mena','🕌 Trung Đông & Phi'],
['islands','🌊 Đảo & Châu Đại Dương']
];
const regionBar =el('div',{className:'tele-pill-group' });
regions.forEach(([key,lbl]) => {
const b =el('button',{
type:'button',
className:`tele-filter-pill ${activeRegion === key ? 'active' : ''}`,
text:lbl,
onClick:() => {
activeRegion =key;
regionBar.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
b.classList.add('active');
renderMapPins();
const camView =REGION_CAMERA_VIEWS[key] || REGION_CAMERA_VIEWS.all;
mapInstance?.flyTo(camView.center,camView.zoom,{duration:1.0 });
}
});
regionBar.appendChild(b);
});
const customSearchInp =el('input',{
type:'text',
className:'search-input tele-atlas-search-inp',
placeholder:'🔎 Tìm thành phố, kỳ quan bất kỳ trên Trái Đất (VD: Paris, Sapa, Tokyo, Swiss Alps)...'
});
const runPlaceSearch =async () => {
const val =customSearchInp.value.trim();
if (!val) return;
const lower =val.toLowerCase();
const matchedPin =SCENIC_LANDMARKS.find(
(p) => p.name.toLowerCase().includes(lower) || p.id ===lower
);
if (matchedPin) {
activeRegion ='all';
regionBar.querySelectorAll('button').forEach((x,idx) => x.classList.toggle('active',idx ===0));
focusMapOnPin(matchedPin);
return;
}
customSearchBtn.disabled =true;
customSearchBtn.textContent ='⏳ Đang bay tới...';
const geo =await searchGeocodeWithFallback(val);
customSearchBtn.disabled =false;
customSearchBtn.textContent ='Khám phá Ảnh';
if (geo?.ok && typeof geo.lat ==='number' && typeof geo.lon ==='number') {
mapInstance?.flyTo([geo.lat,geo.lon],8.5,{duration:1.15 });
explorerSelection ={
id:'search_spot',
name:geo.placeName || val,
country:geo.country || 'World',
lat:geo.lat,
lon:geo.lon,
query:val,
vocab:buildExplorerContextualVocab({
placeName:geo.placeName || val,
country:geo.country || '',
lat:geo.lat,
category:geo.category || ''
})
};
customSearchText ='';
if (root.L && mapInstance) {
if (explorerMarker) mapInstance.removeLayer(explorerMarker);
const node =createCustomMarkerNode({
labelText:`🧭 ${explorerSelection.name}`,
isSelected:true,
isExplorer:true
});
node.querySelector('.tele-leaflet-pin-pill')?.classList.add('label-visible');
explorerMarker =root.L.marker([geo.lat,geo.lon],{
icon:root.L.divIcon({
className:'tele-leaflet-div-icon',
iconSize:[26,34],
iconAnchor:[13,33],
html:node
}),
zIndexOffset:1200
}).addTo(mapInstance);
}
if (coordsReadoutEl) {
coordsReadoutEl.textContent =`🧭 ${explorerSelection.name}${geo.country ? `, ${geo.country}` : ''} (${geo.lat.toFixed(2)}°, ${geo.lon.toFixed(2)}°)`;
}
renderMapPins();
renderDestinationVocabStrip();
loadScenicGallery(false);
} else {
customSearchText =val;
explorerSelection =null;
renderMapPins();
renderDestinationVocabStrip();
loadScenicGallery(false);
}
};
const customSearchBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:'Khám phá Ảnh',
onClick:runPlaceSearch
});
customSearchInp.addEventListener('keydown',(e) => {
if (e.key ==='Enter') runPlaceSearch();
});
const layerSwitcherBar =el('div',{
className:'tele-map-layer-switcher',
role:'group',
'aria-label':'Chế độ lớp bản đồ thật'
});
Object.values(TILE_LAYER_CONFIGS).forEach((cfg) => {
const btn =el('button',{
type:'button',
className:`tele-map-layer-btn ${activeTileKey === cfg.id ? 'active' : ''}`,
text:cfg.label,
onClick:(ev) => {
ev.stopPropagation();
layerSwitcherBar.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
btn.classList.add('active');
switchBaseTileLayer(cfg.id);
}
});
btn.addEventListener('pointerdown',(ev) => ev.stopPropagation());
layerSwitcherBar.appendChild(btn);
});
coordsReadoutEl =el('div',{
className:'tele-map-hint-pill',
text:'✨ Nhấp BẤT KỲ ĐÂU trên bản đồ để khám phá địa danh thật & từ vựng!'
});
coordsReadoutEl.addEventListener('pointerdown',(ev) => ev.stopPropagation());
const resetWorldBtn =el('button',{
type:'button',
className:'tele-map-reset-globe-btn',
title:'Đặt lại góc nhìn Toàn Cầu',
text:'🌏 Toàn cầu',
onClick:(ev) => {
ev.stopPropagation();
mapInstance?.flyTo(REGION_CAMERA_VIEWS.all.center,REGION_CAMERA_VIEWS.all.zoom,{duration:0.9 });
}
});
resetWorldBtn.addEventListener('pointerdown',(ev) => ev.stopPropagation());
mapCanvasEl =el('div',{
id:'teleLeafletWorldMap',
className:'tele-leaflet-canvas',
role:'application',
'aria-label':'Real Interactive World Scenic Map'
});
mapFrameEl =el('div',{
className:'tele-map-frame tele-real-map-frame',
'data-map-layer':activeTileKey
},[
mapCanvasEl,
layerSwitcherBar,
coordsReadoutEl,
resetWorldBtn
]);
const providers =[
['gmaps','📍 Ảnh Thực Tế Google Maps'],
['mix','✨ Tổng Hợp Đa Nguồn'],
['wikimedia','🏛 Wikimedia Địa Danh'],
['unsplash','📷 Nhiếp Ảnh HD'],
['pinterest','📌 Pinterest Scenic'],
['custom','🔗 Nguồn Riêng']
];
const providerSelect =el('select',{
className:'quick-world-select tele-atlas-provider-select',
title:'Chọn nguồn ảnh thực địa'
},providers.map(([key,lbl]) => {
const opt =el('option',{value:key,text:lbl });
if (activeProvider ===key) opt.selected =true;
return opt;
}));
providerSelect.addEventListener('change',() => {
activeProvider =providerSelect.value || 'gmaps';
loadScenicGallery(false);
});

const vibes =[
['all','Tất cả góc chụp'],
['sunset','🌅 Hoàng hôn'],
['autumn','🍂 Mùa thu'],
['street','🏘 Phố xá'],
['architecture','🏛 Kiến trúc'],
['cafe','☕ Góc quán'],
['night','🌃 Đêm'],
['aerial','🦅 Toàn cảnh']
];
const vibeBar =el('div',{className:'tele-pill-group tele-atlas-vibe-strip' });
vibes.forEach(([key,lbl]) => {
const b =el('button',{
type:'button',
className:`tele-filter-pill ${activeVibe === key ? 'active' : ''}`,
text:lbl,
onClick:() => {
activeVibe =key;
vibeBar.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
b.classList.add('active');
loadScenicGallery(false);
}
});
vibeBar.appendChild(b);
});

drawerHeaderTitleEl =el('h3',{text:`📍 ${selectedPin.name}, ${selectedPin.country}` });
drawerStatusEl =el('p',{className:'section-sub',style:'margin:2px 0 0;' });
vocabStripEl =el('div',{className:'hidden' });
zone2CultureEl =el('section',{className:'tele-atlas-zone-card tele-atlas-zone-culture','aria-label':'Khu 2: Cẩm Nang Giao Tiếp & Văn Hóa Thực Địa' });
zone3QuizEl =el('section',{className:'tele-atlas-zone-card tele-atlas-zone-quiz','aria-label':'Khu 3: Thử Thách Từ Vựng Thực Địa' });
postcardGridEl =el('div',{className:'tele-postcards-grid' });
lightboxBackdropEl =el('div',{className:'modal-backdrop hidden',onClick:closeLightbox });
document.addEventListener('keydown',(e) => {
if (lightboxIdx < 0 || !currentPostcards.length) return;
if (e.key ==='Escape') closeLightbox();
else if (e.key ==='ArrowRight') openLightbox((lightboxIdx + 1) % currentPostcards.length);
else if (e.key ==='ArrowLeft') openLightbox((lightboxIdx - 1 + currentPostcards.length) % currentPostcards.length);
});
sovereigntyBannerEl =el('div',{className:'tele-vn-sovereignty-callout' },[
el('strong',{text:'🇻🇳 KHẲNG ĐỊNH CHỦ QUYỀN BIỂN ĐẢO VIỆT NAM: ' }),
el('span',{text:'Quần đảo Hoàng Sa — Đà Nẵng, Việt Nam và Quần đảo Trường Sa — Khánh Hòa, Việt Nam thuộc Biển Đông · Việt Nam là phần lãnh thổ chủ quyền thiêng liêng không thể tách rời của Việt Nam.' })
]);
gmapsEmbedWrapEl =el('div',{className:'tele-gmaps-embed-panel hidden' },[
el('iframe',{
className:'tele-gmaps-iframe',
title:'Google Maps Thực Tế Tại Tọa Độ',
loading:'lazy',
referrerpolicy:'no-referrer-when-downgrade',
src:'about:blank'
})
]);
const randomWonderBtn =el('button',{
type:'button',
className:'outline-action-btn',
text:'🎲 Kỳ quan ngẫu nhiên',
onClick:() => {
const pool =SCENIC_LANDMARKS.filter((p) => p.id !==selectedPin?.id);
const nextPin =pool[Math.floor(Math.random() * pool.length)] || SCENIC_LANDMARKS[0];
focusMapOnPin(nextPin);
}
});
const toggleGmapsEmbedBtn =el('button',{
type:'button',
className:'outline-action-btn',
text:'🗺 Vệ tinh tại chỗ',
onClick:() => {
gmapsEmbedOpen =!gmapsEmbedOpen;
gmapsEmbedWrapEl.classList.toggle('hidden',!gmapsEmbedOpen);
toggleGmapsEmbedBtn.textContent =gmapsEmbedOpen
? '🗺 Ẩn Vệ tinh tại chỗ'
:'🗺 Vệ tinh tại chỗ';
syncGoogleMapsDirectBar();
}
});
gmapsDirectBtnEl =el('a',{
href:'https://www.google.com/maps/@16.047,108.206,6z?hl=vi&gl=VN',
target:'_blank',
rel:'noopener noreferrer',
className:'emerald-action-btn link-btn-clean',
text:'↗ Street View 360°'
});

const compactPhotoFilterStrip =el('div',{className:'tele-atlas-compact-photo-filter' },[
providerSelect,
vibeBar
]);

const zone1VisualCard =el('section',{className:'tele-atlas-drawer-card tele-atlas-zone-visual','aria-label':'Khu 1: Khám Phá Thị Giác & Bản Đồ Vệ Tinh' },[
el('div',{className:'section-head-row' },[
el('div',{},[
el('span',{className:'tele-card-kicker',text:'📸 KHU 1 — KHÁM PHÁ THỊ GIÁC & BẢN ĐỒ VỆ TINH' }),
drawerHeaderTitleEl,
drawerStatusEl
]),
el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;align-items:center;' },[
randomWonderBtn,
toggleGmapsEmbedBtn,
gmapsDirectBtnEl,
el('button',{
type:'button',
className:'outline-action-btn',
text:'↻ Làm mới ảnh',
onClick:() => loadScenicGallery(true)
})
])
]),
gmapsEmbedWrapEl,
compactPhotoFilterStrip,
postcardGridEl
]);

container.replaceChildren(
el('div',{className:'tele-atlas-top-card' },[
sovereigntyBannerEl,
el('div',{className:'tele-explore-filter-row' },[
regionBar,
el('div',{className:'tele-atlas-search-wrap' },[customSearchInp,customSearchBtn])
]),
mapFrameEl
]),
zone1VisualCard,
zone2CultureEl,
zone3QuizEl,
lightboxBackdropEl
);
if (root.L) {
mapInstance =root.L.map(mapCanvasEl,{
center:[15.65,109.35],
zoom:5.25,
minZoom:2,
maxZoom:18,
zoomControl:true,
attributionControl:true,
doubleClickZoom:false
});
switchBaseTileLayer(activeTileKey);
sovereigntyLayerGroup =root.L.layerGroup().addTo(mapInstance);
markersLayerGroup =root.L.layerGroup().addTo(mapInstance);
renderVietnamSovereigntyOverlay();
mapInstance.on('zoom moveend resize',() => {
updatePinLabelVisibility();
});
mapInstance.on('click',(ev) => {
if (!ev?.latlng) return;
handleExplorerMapClick(ev.latlng.lat,ev.latlng.lng);
});
if (typeof ResizeObserver ==='function' && mapCanvasEl) {
const ro =new ResizeObserver(() => {
if (mapCanvasEl.offsetWidth > 0 && mapCanvasEl.offsetHeight > 0) {
mapInstance?.invalidateSize();
}
});
ro.observe(mapCanvasEl);
}
}
renderMapPins();
loadAtlasCooldownsFromStorage().then(() => {
  renderDestinationVocabStrip();
});
if (!mount.__cooldownListenerBound && typeof chrome !== 'undefined' && chrome.storage?.onChanged) {
  mount.__cooldownListenerBound = true;
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    let shouldRedraw = false;
    if (changes[ATLAS_COOLDOWN_KEY]) {
      atlasCooldownCache = changes[ATLAS_COOLDOWN_KEY].newValue && typeof changes[ATLAS_COOLDOWN_KEY].newValue === 'object'
        ? { ...changes[ATLAS_COOLDOWN_KEY].newValue }
        : {};
      shouldRedraw = true;
    }
    if (changes.userLearningProfile?.newValue?.studyLanguage) {
      const norm = root.TeleCore?.Schema?.normalizeStudyLang || ((x) => String(x || 'en').toLowerCase());
      const nextL = norm(changes.userLearningProfile.newValue.studyLanguage);
      if (nextL !== activeStudyLang) {
        activeStudyLang = nextL;
        smartQuizState.spotKey = '';
        shouldRedraw = true;
      }
    }
    if (shouldRedraw && !smartQuizState.locking) {
      renderDestinationVocabStrip();
    }
  });
}
loadScenicGallery(false);
invalidateMap();
}
function syncLanguage(nextLangId) {
  const norm = root.TeleCore?.Schema?.normalizeStudyLang || ((x) => String(x || 'en').toLowerCase());
  activeStudyLang = norm(nextLangId || 'en');
  smartQuizState.spotKey = '';
  renderDestinationVocabStrip();
}
return {mount,focusMapOnPin,loadScenicGallery,invalidateMap,syncLanguage };
}
root.TeleCore.WorldAtlas ={
SCENIC_LANDMARKS,
TILE_LAYER_CONFIGS,
createWorldAtlasController
};
})();
