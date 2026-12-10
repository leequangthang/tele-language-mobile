/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :self;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__SCENIC_ENGINE_LOADED__) return;
root.TeleCore.__SCENIC_ENGINE_LOADED__ =true;
const CACHE_STORAGE_KEY ='teleScenicCacheV3';
const GEO_CACHE_STORAGE_KEY ='teleGeoCacheV3';
const CACHE_TTL_MS =24 * 60 * 60 * 1000;
const MAX_CACHED_QUERIES =55;
const VIBE_QUERY_MAP ={
all:'',
sunset:'golden hour sunset',
autumn:'autumn foliage cozy',
street:'street view old town',
architecture:'architecture landmark',
cafe:'cozy cafe window aesthetic',
night:'night lights evening',
aerial:'aerial drone view landscape'
};
function safeHttps(raw) {
if (!raw || typeof raw !=='string') return '';
const cleaned =raw
.replace(/\\u002F/gi,'/')
.replace(/\\u0026/gi,'&')
.replace(/&amp;/gi,'&')
.trim();
if (/^(?:assets|icons|fonts)\/[A-Za-z0-9_./-]+$/i.test(cleaned)) {
try {
if (typeof chrome !=='undefined' && chrome.runtime?.getURL) return chrome.runtime.getURL(cleaned);
} catch {}
return cleaned;
}
if (cleaned.startsWith('chrome-extension://')) return cleaned;
try {
const u =new URL(cleaned);
if (u.protocol !=='https:') return '';
return u.toString();
} catch {
return '';
}
}
function cleanText(raw,maxLen =110) {
const str =String(raw || '')
.replace(/<[^>]*>/g,' ')
.replace(/&quot;/gi,'"')
.replace(/&#39;|&apos;/gi,"'")
.replace(/&amp;/gi,'&')
.replace(/&lt;/gi,'<')
.replace(/&gt;/gi,'>')
.replace(/\s+/g,' ')
.trim();
return str.length > maxLen ? `${str.slice(0, maxLen - 1)}…` :str;
}
async function fetchTimeout(url,options ={},timeoutMs =8500,maxRetries =2) {
const EH =root.TeleCore?.ErrorHandler;
if (EH?.fetchApiWithRetry) {
return EH.fetchApiWithRetry(url,options,{
timeoutMs,
maxRetries,
baseDelayMs:400,
location:'Scenic & Geocoding API'
});
}
const ctrl =new AbortController();
const timer =setTimeout(() => ctrl.abort(),timeoutMs);
try {
return await fetch(url,{...options,signal:ctrl.signal });
} finally {
clearTimeout(timer);
}
}
function canonicalScenicImageKey(rawUrl) {
const valid =safeHttps(rawUrl);
if (!valid) return '';
try {
const u =new URL(valid);
const host =u.hostname.toLowerCase();
let path =decodeURIComponent(u.pathname || '').replace(/\/+/g,'/');
if (host.includes('pinimg.com')) {
const baseFile =path.split('/').pop()?.toLowerCase() || path.toLowerCase();
const stem =baseFile.replace(/\.[a-z0-9]+$/i,'');
return `pinimg::${stem}`;
}
if (host.includes('wikimedia.org')) {
const thumbMatch =path.match(/\/wikipedia\/commons\/thumb\/[^/]+\/[^/]+\/([^/]+)\//i);
if (thumbMatch?.[1]) {
return `wikimedia::${thumbMatch[1].toLowerCase().replace(/\s+/g, '_')}`;
}
const directMatch =path.match(/\/wikipedia\/commons\/[^/]+\/[^/]+\/([^/]+)$/i);
if (directMatch?.[1]) {
return `wikimedia::${directMatch[1].toLowerCase().replace(/\s+/g, '_')}`;
}
}
if (host.includes('unsplash.com')) {
const photoMatch =path.match(/(photo-[a-z0-9-]+)/i);
if (photoMatch?.[1]) return `unsplash::${photoMatch[1].toLowerCase()}`;
}
if (host.includes('redd.it') || host.includes('redditmedia.com')) {
const rFile =path.split('/').pop()?.toLowerCase() || path.toLowerCase();
const cleanedR =rFile.replace(/^(?:award_images|v0)_+/i,'');
return `reddit::${cleanedR}`;
}
if (host.includes('googleusercontent.com') || host.includes('ggpht.com')) {
const gMatch =path.match(/\/(AF1Qip[A-Za-z0-9_-]+|CIHM0ogKEIC[A-Za-z0-9_-]+)/);
if (gMatch?.[1]) return `gmaps::${gMatch[1]}`;
const baseG =path.split('=')[0];
return `gmaps::${baseG}`;
}
if (host.includes('wallhaven.cc')) {
const whMatch =path.match(/(?:wallhaven-)?([a-z0-9]{6})\.(?:jpg|jpeg|png|webp)$/i);
if (whMatch?.[1]) return `wallhaven::${whMatch[1].toLowerCase()}`;
}
path =path.replace(/[-_]\d{2,4}x\d{2,4}(?=\.[a-z0-9]+$)/i,'');
return `${host}${path.toLowerCase()}`;
} catch {
return valid.split('?')[0].split('#')[0].toLowerCase();
}
}
function canonicalTitleFingerprint(rawTitle,queryHint ='') {
const cleaned =String(rawTitle || '')
.toLowerCase()
.replace(/\bpin\s*#?\d+\b/gi,' ')
.replace(/\baesthetic\s+pin\b/gi,' ')
.replace(/\(\d+\s*[x×]\s*\d+[^)]*\)/gi,' ')
.replace(/\b\d{3,4}\s*[x×]\s*\d{3,4}\b/gi,' ')
.replace(/[^\p{L}\p{N}\s]/gu,' ')
.replace(/\b(the|and|in|of|at|from|with|view|photo|scenic|hd|16|9|jpg|png)\b/gi,' ')
.replace(/\s+/g,' ')
.trim();
if (!cleaned) return '';
const qNorm =String(queryHint || '')
.toLowerCase()
.replace(/[^\p{L}\p{N}\s]/gu,' ')
.replace(/\s+/g,' ')
.trim();
if (cleaned ===qNorm || cleaned.split(' ').length < 3) return '';
return cleaned;
}
const CURATED_SCENIC_POOL =[
...(root.TeleCore?.Schema?.BUNDLED_STUDIO_WALLPAPERS || []),
{
tags:['hoang sa','hoàng sa','da nang','đà nẵng','bien dong','vietnam','island','archipelago'],
title:'Quần đảo Hoàng Sa (TP. Đà Nẵng, Việt Nam) — Biển Ngọc & Rạn San Hô Tổ Quốc',
author:'Tư liệu Biển Đảo Việt Nam',
imageUrl:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://www.google.com/maps/place/16.5322,111.6152/@16.5322,111.6152,9z?hl=vi&gl=VN',
source:'gmaps',
sourceBadge:'🇻🇳 Hoàng Sa · VN'
},
{
tags:['truong sa','trường sa','khanh hoa','khánh hòa','bien dong','vietnam','lighthouse','coral'],
title:'Quần đảo Trường Sa (Tỉnh Khánh Hòa, Việt Nam) — Hải Đăng & Bình Minh Biển Đông',
author:'Tư liệu Biển Đảo Việt Nam',
imageUrl:'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://www.google.com/maps/place/8.6442,111.9197/@8.6442,111.9197,9z?hl=vi&gl=VN',
source:'gmaps',
sourceBadge:'🇻🇳 Trường Sa · VN'
},
{
tags:['hoang sa','hoàng sa','truong sa','trường sa','bien dong','vietnam','ocean','island'],
title:'Làn Nước Xanh Ngọc Bích Tại Quần Đảo Tiền Tiêu Biển Đông Việt Nam',
author:'Nhiếp ảnh Biển Đảo Việt Nam',
imageUrl:'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Islands_of_Vietnam',
source:'gmaps',
sourceBadge:'🇻🇳 Chủ Quyền VN'
},
{
tags:['halong','hạ long','vietnam','bay','ocean','aerial'],
title:'Emerald Karst Islands of Hạ Long Bay at Dawn',
author:'Unsplash Scenic Featured',
imageUrl:'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Ha_Long_Bay',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['hoi an','hội an','vietnam','lantern','night','street','cafe'],
title:'Warm Silk Lanterns Reflecting on Hoài River, Hội An',
author:'Unsplash Vietnam Travel',
imageUrl:'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Hoi_An',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['ninh binh','ninh bình','trang an','vietnam','river','mountain'],
title:'Limestone Valleys & Rowing Boats of Tràng An, Ninh Bình',
author:'Unsplash Vietnam Scenic',
imageUrl:'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Ninh_Binh',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['da lat','đà lạt','ha giang','vietnam','pine','forest','cafe','mist'],
title:'Misty Morning Highlands & Terraced Valleys of Vietnam',
author:'Unsplash Highlands',
imageUrl:'https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Da_Lat',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['kyoto','japan','autumn','street','architecture','temple'],
title:'Pagoda & Crimson Maple Leaves in Kyoto at Sunset',
author:'Unsplash Japan',
imageUrl:'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Kyoto',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['hallstatt','austria','alps','lake','village','europe','autumn'],
title:'Lakeside Alpine Timber Houses of Hallstatt, Austria',
author:'Scenic Alps Archive',
imageUrl:'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Hallstatt',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['amalfi','positano','italy','coast','sunset','mediterranean'],
title:'Pastel Cliffside Terraces of Positano, Amalfi Coast',
author:'Scenic Italy Archive',
imageUrl:'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Positano',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['dolomites','italy','mountains','alps','aerial','sunset'],
title:'Alpenglow over Jagged Peaks in the Italian Dolomites',
author:'Alpine Panorama Archive',
imageUrl:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Dolomites',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['santorini','oia','greece','sunset','architecture','island'],
title:'Whitewashed Cycladic Domes Overlooking Caldera, Santorini',
author:'Aegean Scenic Archive',
imageUrl:'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Oia,_Greece',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['lofoten','reine','norway','nordic','fjord','night'],
title:'Red Rorbuer Cabins & Dramatic Fjord Peaks in Reine, Lofoten',
author:'Nordic Fjord Archive',
imageUrl:'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Reine',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['edinburgh','scotland','architecture','street','autumn','bookstore'],
title:'Historic Stone Architecture & Spires of Old Town Edinburgh',
author:'UK Heritage Archive',
imageUrl:'https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Edinburgh',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['banff','moraine','canada','lake','mountain','forest'],
title:'Glacial Turquoise Waters of Moraine Lake, Banff National Park',
author:'Canadian Rockies Archive',
imageUrl:'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Moraine_Lake',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['patagonia','torres del paine','chile','andes','sunset'],
title:'Granite Towers of Torres del Paine Illuminated at Sunrise',
author:'Patagonia Scenic Archive',
imageUrl:'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Torres_del_Paine_National_Park',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['marrakech','chefchaouen','morocco','architecture','street','courtyard'],
title:'Cobalt Blue Andalusian Alleyways of Chefchaouen, Morocco',
author:'Morocco Heritage Archive',
imageUrl:'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Chefchaouen',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['fuji','kawaguchiko','japan','cherry','mountain','jiufen','taiwan'],
title:'Mount Fuji Framed Over Tranquil Lake Kawaguchiko',
author:'East Asia Scenic Archive',
imageUrl:'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Mount_Fuji',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['lauterbrunnen','switzerland','alps','waterfall','valley'],
title:'Staubbach Falls & Emerald Meadow Valley of Lauterbrunnen',
author:'Swiss Alps Archive',
imageUrl:'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1280&q=82',
thumbUrl:'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://commons.wikimedia.org/wiki/Category:Lauterbrunnen',
source:'unsplash',
sourceBadge:'📷 HD Curated'
},
{
tags:['pastel','minimalist','sky','clouds','aesthetic','soft','pink'],
title:'Pastel Cotton Candy Clouds at Soft Dawn',
author:'Pastel Minimalist Collection',
imageUrl:'https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?auto=format&fit=crop&w=1400&q=84',
thumbUrl:'https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://unsplash.com/photos/white-clouds-1517483000871-1dbf64a6e1c6',
source:'unsplash',
sourceBadge:'🌸 Pastel HD'
},
{
tags:['pastel','minimalist','architecture','clean','aesthetic','ceramic'],
title:'Minimalist Sunlit Pastel Archways & Calm Geometry',
author:'Pastel Minimalist Collection',
imageUrl:'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1400&q=84',
thumbUrl:'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://unsplash.com/photos/pastel-minimal-1513542789411-b6a5d4f31634',
source:'unsplash',
sourceBadge:'🌸 Pastel HD'
},
{
tags:['cyberamoled','cyber','amoled','dark','neon','night','tokyo','city'],
title:'Cyberpunk Neon Reflections on Rainy Midnight Street',
author:'Dark AMOLED Cyber Collection',
imageUrl:'https://images.unsplash.com/photo-1515260268569-9271009adfdb?auto=format&fit=crop&w=1400&q=84',
thumbUrl:'https://images.unsplash.com/photo-1515260268569-9271009adfdb?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://unsplash.com/photos/neon-street-1515260268569-9271009adfdb',
source:'unsplash',
sourceBadge:'🌌 Cyber AMOLED'
},
{
tags:['cyberamoled','cyber','amoled','dark','aurora','space','nebula','night'],
title:'Deep Space Indigo Aurora over Obsidian Peaks',
author:'Dark AMOLED Cyber Collection',
imageUrl:'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1400&q=84',
thumbUrl:'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://unsplash.com/photos/northern-lights-1531366936337-7c912a4589a7',
source:'unsplash',
sourceBadge:'🌌 Cyber AMOLED'
},
{
tags:['cozy','lofi','cafe','rain','forest','cabin','desk','study','warm'],
title:'Cozy Wooden Study Desk Overlooking Misty Pine Forest',
author:'Nature & Cozy Lo-fi Collection',
imageUrl:'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=84',
thumbUrl:'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://unsplash.com/photos/misty-forest-1448375240586-882707db888b',
source:'unsplash',
sourceBadge:'🌲 Cozy Lo-fi'
},
{
tags:['cozy','lofi','cafe','coffee','rain','window','book','evening'],
title:'Warm Coffee Shop Window Light on a Quiet Rainy Evening',
author:'Nature & Cozy Lo-fi Collection',
imageUrl:'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=84',
thumbUrl:'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://unsplash.com/photos/warm-cafe-1501339847302-ac426a4a7cbb',
source:'unsplash',
sourceBadge:'☕ Cozy Lo-fi'
},
{
tags:['editorial','library','warm','paper','books','bookstore','classic','architecture'],
title:'Sunlit Classic Library Bookshelves & Warm Parchment Reading Hall',
author:'Paper & Editorial Warm Collection',
imageUrl:'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=84',
thumbUrl:'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://unsplash.com/photos/classic-library-1507842217343-583bb7270b66',
source:'unsplash',
sourceBadge:'📜 Editorial'
},
{
tags:['glass','gradient','abstract','prism','aurora','minimalist','pastel'],
title:'Iridescent Glassmorphism Light Waves & Soft Silk Gradient',
author:'Gradient Glassmorphism Collection',
imageUrl:'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1400&q=84',
thumbUrl:'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=640&q=80',
sourceUrl:'https://unsplash.com/photos/gradient-waves-1557683316-973673baf926',
source:'unsplash',
sourceBadge:'💎 Glass HD'
}
].map((it) => ({
...it,
imageUrl:safeHttps(it.imageUrl),
thumbUrl:safeHttps(it.thumbUrl) || safeHttps(it.imageUrl),
sourceUrl:safeHttps(it.sourceUrl)
})).filter((it) => it.imageUrl);
function selectCuratedFallbacks(query,count =8) {
const qTokens =String(query || '')
.toLowerCase()
.split(/\s+/)
.filter((t) => t.length >=2);
const scored =CURATED_SCENIC_POOL.map((item,idx) => {
let score =0;
const hay =`${item.title} ${item.tags.join(' ')}`.toLowerCase();
for (const tok of qTokens) {
if (hay.includes(tok)) score +=10;
}
return {item,score,idx };
});
scored.sort((a,b) => b.score - a.score || a.idx - b.idx);
return scored.slice(0,count).map((s) => ({...s.item }));
}
async function fetchFromPinterest(query,limit =12) {
const results =[];
const seenLocalKeys =new Set();
const searchUrl =`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(query)}&rs=typed`;
try {
const res =await fetchTimeout(
searchUrl,
{
headers:{
Accept:'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
'Accept-Language':'en-US,en;q=0.9'
}
},
7500
);
if (!res.ok) return results;
const html =await res.text();
const pwsMatch =html.match(/<script[^>]*id="__PWS_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
if (pwsMatch?.[1]) {
try {
const jsonText =pwsMatch[1];
const pinBlockRegex =/"id"\s*:\s*"(\d{8,24})"[\s\S]{0,1400}?"url"\s*:\s*"(https:\/\/i\.pinimg\.com\/(?:originals|736x|564x)\/[^"]+)"/g;
let pm;
while ((pm =pinBlockRegex.exec(jsonText)) !==null && results.length < limit) {
const pinId =pm[1];
const rawImg =safeHttps(pm[2].replace('/564x/','/736x/'));
const cKey =canonicalScenicImageKey(rawImg);
if (!rawImg || !cKey || seenLocalKeys.has(cKey)) continue;
seenLocalKeys.add(cKey);
results.push({
title:`${cleanText(query, 60)} • Pin #${pinId.slice(-5)}`,
author:'Pinterest Scenic Board',
imageUrl:rawImg,
thumbUrl:rawImg,
sourceUrl:`https://www.pinterest.com/pin/${pinId}/`,
source:'pinterest',
sourceBadge:'📌 Pinterest'
});
}
} catch {
}
}
if (results.length < 4) {
const imgRegex =/https:\/\/i\.pinimg\.com\/(?:originals|736x|564x)\/[a-zA-Z0-9/_-]+\.(?:jpg|jpeg|png|webp)/gi;
const pinIds =Array.from(html.matchAll(/\/pin\/(\d{8,24})\/?/g)).map((m) => m[1]);
let match;
let idx =0;
while ((match =imgRegex.exec(html)) !==null && results.length < limit) {
const hiUrl =safeHttps(match[0].replace('/564x/','/736x/'));
const cKey =canonicalScenicImageKey(hiUrl);
if (!hiUrl || !cKey || seenLocalKeys.has(cKey)) continue;
seenLocalKeys.add(cKey);
const pid =pinIds[idx] || '';
idx +=1;
results.push({
title:`${cleanText(query, 65)} • Pin #${idx}`,
author:'Pinterest Curated',
imageUrl:hiUrl,
thumbUrl:hiUrl,
sourceUrl:pid ? `https://www.pinterest.com/pin/${pid}/` :searchUrl,
source:'pinterest',
sourceBadge:'📌 Pinterest'
});
}
}
} catch {
}
return results;
}
async function fetchFromGoogleMapsPlace({query,lat =null,lon =null,limit =12 }) {
const results =[];
const seenG =new Set();
const gmapsLink =(typeof lat ==='number' && typeof lon ==='number' && !Number.isNaN(lat) && !Number.isNaN(lon))
? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lat},${lon}`)}&hl=vi&gl=VN`
:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}&hl=vi&gl=VN`;
try {
const searchTarget =(typeof lat ==='number' && typeof lon ==='number' && !Number.isNaN(lat) && !Number.isNaN(lon))
? `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${lat},${lon},14z?hl=vi&gl=VN`
:`https://www.google.com/maps/search/${encodeURIComponent(query)}?hl=vi&gl=VN`;
const gRes =await fetchTimeout(
searchTarget,
{
headers:{
Accept:'text/html,application/xhtml+xml,*/*;q=0.8',
'Accept-Language':'vi-VN,vi;q=0.9,en-US;q=0.8'
}
},
7200
);
if (gRes.ok) {
const rawHtml =await gRes.text();
const unescaped =rawHtml
.replace(/\\u003d/gi,'=')
.replace(/\\u0026/gi,'&')
.replace(/\\u002f/gi,'/')
.replace(/\\"/g,'"');
const gPhotoRe =/https:\/\/lh[3-6]\.googleusercontent\.com\/(?:p|gps-cs-s|gps-proxy)\/[A-Za-z0-9_-]{18,}/g;
let gm;
let idx =0;
while ((gm =gPhotoRe.exec(unescaped)) !==null && results.length < limit) {
const basePhoto =gm[0].split('=')[0];
if (seenG.has(basePhoto)) continue;
seenG.add(basePhoto);
idx +=1;
const fullUrl =safeHttps(`${basePhoto}=w1280-h860-k-no`);
const thumbUrl =safeHttps(`${basePhoto}=w640-h440-k-no`);
if (!fullUrl) continue;
results.push({
title:`${sanitizeSovereigntyText(cleanText(query, 68))} • Ảnh thực tế #${idx}`,
author:'Google Maps Địa Điểm Thực Tế',
imageUrl:fullUrl,
thumbUrl:thumbUrl || fullUrl,
sourceUrl:gmapsLink,
source:'gmaps',
sourceBadge:'📍 Google Maps'
});
}
}
} catch {
}
if (results.length < limit && typeof lat ==='number' && typeof lon ==='number' && !Number.isNaN(lat) && !Number.isNaN(lon)) {
for (const wikiLang of ['vi','en']) {
if (results.length >=limit) break;
try {
const wpUrl =`https://${wikiLang}.wikipedia.org/w/api.php?action=query&generator=geosearch&ggscoord=${encodeURIComponent(`${lat}|${lon}`)}&ggsradius=10000&ggslimit=10&prop=pageimages|coordinates|info&piprop=original|thumbnail&pithumbsize=1080&inprop=url&format=json&origin=*`;
const wpRes =await fetchTimeout(wpUrl,{},6500);
if (wpRes.ok) {
const wpJson =await wpRes.json();
const pages =wpJson?.query?.pages || {};
for (const pg of Object.values(pages)) {
if (results.length >=limit) break;
const rawImg =pg?.original?.source || pg?.thumbnail?.source || '';
if (!rawImg || /\.(svg|gif|tif|ogg|webm)$/i.test(rawImg)) continue;
const fullUrl =safeHttps(rawImg);
const thumbUrl =safeHttps(pg?.thumbnail?.source || rawImg);
const cKey =canonicalScenicImageKey(fullUrl);
if (!fullUrl || !cKey || seenG.has(cKey)) continue;
seenG.add(cKey);
const cleanPgTitle =sanitizeSovereigntyText(cleanText(pg.title || query,82));
results.push({
title:cleanPgTitle,
author:`Địa danh thực tế (${lat.toFixed(3)}°, ${lon.toFixed(3)}°)`,
imageUrl:fullUrl,
thumbUrl:thumbUrl || fullUrl,
sourceUrl:gmapsLink,
source:'gmaps',
sourceBadge:'📍 Ảnh Tại Tọa Độ'
});
}
}
} catch {}
}
}
return results;
}
async function fetchFromWikimediaCommons({query,lat =null,lon =null,limit =14 }) {
const results =[];
const seenWikiKeys =new Set();
const parsePages =(pagesObj) => {
if (!pagesObj || typeof pagesObj !=='object') return;
for (const page of Object.values(pagesObj)) {
const info =page?.imageinfo?.[0];
if (!info) continue;
const fullUrl =safeHttps(info.thumburl || info.url);
const thumbUrl =safeHttps(info.thumburl || info.url);
const cKey =canonicalScenicImageKey(fullUrl);
if (!fullUrl || !cKey || seenWikiKeys.has(cKey)) continue;
if (/\.(svg|gif|pdf|tif|tiff|ogg|webm)$/i.test(info.url || '')) continue;
if (info.width && info.height && info.width < 500) continue;
const meta =info.extmetadata || {};
const rawTitle =meta.ObjectName?.value || String(page.title || '').replace(/^File:/i,'').replace(/\.[a-z0-9]+$/i,'').replace(/_/g,' ');
if (/\b(map|locator|coat of arms|flag|logo|icon|diagram|chart|stamp|signature)\b/i.test(rawTitle)) continue;
seenWikiKeys.add(cKey);
const artist =cleanText(meta.Artist?.value || 'Wikimedia Photographer',42);
const desc =cleanText(meta.ImageDescription?.value || rawTitle,90);
const descUrl =safeHttps(info.descriptionurl) || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title || '')}`;
results.push({
title:cleanText(desc || rawTitle || query,88),
author:artist || 'Wikimedia Commons',
imageUrl:fullUrl,
thumbUrl:thumbUrl || fullUrl,
sourceUrl:descUrl,
source:'wikimedia',
sourceBadge:'🏛 Commons'
});
}
};
try {
if (typeof lat ==='number' && typeof lon ==='number' && !Number.isNaN(lat) && !Number.isNaN(lon)) {
const geoEndpoint =`https://commons.wikimedia.org/w/api.php?action=query&generator=geosearch&ggscoord=${encodeURIComponent(`${lat}|${lon}`)}&ggsradius=10000&ggsnamespace=6&ggslimit=${Math.min(12, limit)}&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1280&format=json&origin=*`;
const geoRes =await fetchTimeout(geoEndpoint,{},7500);
if (geoRes.ok) {
const geoJson =await geoRes.json();
parsePages(geoJson?.query?.pages);
}
}
if (results.length < limit) {
const searchEndpoint =`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(`filetype:bitmap ${query}`)}&gsrlimit=${limit}&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1280&format=json&origin=*`;
const sRes =await fetchTimeout(searchEndpoint,{},7500);
if (sRes.ok) {
const sJson =await sRes.json();
parsePages(sJson?.query?.pages);
}
}
} catch {
}
return results.slice(0,limit);
}
async function fetchFromRedditScenic(query,limit =12) {
const results =[];
const seenReddit =new Set();
const subreddits ='EarthPorn+CityPorn+VillagePorn+CozyPlaces+ArchitecturePorn+TravelNoPics';
const endpoint =`https://www.reddit.com/r/${subreddits}/search.json?q=${encodeURIComponent(query)}&restrict_sr=on&sort=top&t=all&limit=24&raw_json=1`;
try {
const res =await fetchTimeout(
endpoint,
{headers:{Accept:'application/json' } },
7500
);
if (!res.ok) return results;
const data =await res.json();
const children =data?.data?.children || [];
for (const child of children) {
if (results.length >=limit) break;
const post =child?.data;
if (!post || post.over_18) continue;
let imgUrl ='';
if (typeof post.url_overridden_by_dest ==='string' && /\.(jpg|jpeg|png|webp)$/i.test(post.url_overridden_by_dest)) {
imgUrl =safeHttps(post.url_overridden_by_dest);
} else if (post.preview?.images?.[0]?.source?.url) {
imgUrl =safeHttps(post.preview.images[0].source.url);
}
const cKey =canonicalScenicImageKey(imgUrl);
if (!imgUrl || !cKey || seenReddit.has(cKey)) continue;
seenReddit.add(cKey);
const thumbCand =post.preview?.images?.[0]?.resolutions?.slice(-1)?.[0]?.url;
const thumbUrl =safeHttps(thumbCand) || imgUrl;
const rawTitle =cleanText(post.title?.replace(/\[[^\]]*\]|\([^)]*\d+\s*[x×]\s*\d+[^)]*\)/gi,''),88);
const permalink =post.permalink ? safeHttps(`https://www.reddit.com${post.permalink}`) :'https://www.reddit.com/r/EarthPorn/';
results.push({
title:rawTitle || cleanText(query,70),
author:`u/${cleanText(post.author || 'photographer', 28)} • r/${cleanText(post.subreddit || 'Scenic', 20)}`,
imageUrl:imgUrl,
thumbUrl,
sourceUrl:permalink,
source:'reddit',
sourceBadge:'🌍 Reddit'
});
}
} catch {
}
return results;
}
async function fetchFromOpenHdScenic(query,unsplashApiKey ='',limit =12) {
const results =[];
if (unsplashApiKey && unsplashApiKey.trim().length > 10) {
try {
const uRes =await fetchTimeout(
`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${limit}&orientation=landscape`,
{headers:{Authorization:`Client-ID ${unsplashApiKey.trim()}` } },
7500
);
if (uRes.ok) {
const uData =await uRes.json();
for (const item of uData?.results || []) {
const full =safeHttps(item?.urls?.regular || item?.urls?.full);
const thumb =safeHttps(item?.urls?.small) || full;
const link =safeHttps(item?.links?.html) || 'https://unsplash.com';
if (!full) continue;
results.push({
title:cleanText(item.description || item.alt_description || query,88),
author:`${cleanText(item?.user?.name || 'Unsplash Artist', 36)} • Unsplash`,
imageUrl:full,
thumbUrl:thumb,
sourceUrl:link,
source:'unsplash',
sourceBadge:'📷 HD'
});
}
}
} catch {}
}
if (results.length < limit) {
try {
const pubRes =await fetchTimeout(
`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=${limit}&orientation=landscape`,
{headers:{Accept:'application/json' } },
6500
);
if (pubRes.ok) {
const pubData =await pubRes.json();
for (const item of pubData?.results || []) {
if (item?.premium || item?.plus) continue;
const full =safeHttps(item?.urls?.regular);
const thumb =safeHttps(item?.urls?.small) || full;
const link =safeHttps(item?.links?.html) || 'https://unsplash.com';
if (!full) continue;
results.push({
title:cleanText(item.description || item.alt_description || query,88),
author:`${cleanText(item?.user?.name || 'Photographer', 34)} • Unsplash`,
imageUrl:full,
thumbUrl:thumb,
sourceUrl:link,
source:'unsplash',
sourceBadge:'📷 HD'
});
if (results.length >=limit) break;
}
}
} catch {}
}
if (results.length < Math.min(6,limit)) {
try {
const whUrl =`https://wallhaven.cc/api/v1/search?q=${encodeURIComponent(`${query} landscape`)}&categories=100&purity=100&atleast=1920x1080&ratios=16x9&sorting=favorites`;
const whRes =await fetchTimeout(whUrl,{headers:{Accept:'application/json' } },6800);
if (whRes.ok) {
const whJson =await whRes.json();
for (const w of whJson?.data || []) {
const full =safeHttps(w?.path);
const thumb =safeHttps(w?.thumbs?.large || w?.thumbs?.original) || full;
const src =safeHttps(w?.url) || 'https://wallhaven.cc';
if (!full) continue;
results.push({
title:`${cleanText(query, 64)} (${w.resolution || '16:9 HD'})`,
author:'Wallhaven Scenic HD',
imageUrl:full,
thumbUrl:thumb,
sourceUrl:src,
source:'unsplash',
sourceBadge:'📷 HD'
});
if (results.length >=limit) break;
}
}
} catch {}
}
return results;
}
async function fetchFromCustomFeed(feedUrl,query ='',limit =12) {
const validFeed =safeHttps(feedUrl);
if (!validFeed) return [];
const results =[];
if (/\.(?:jpg|jpeg|png|webp|gif|avif)(?:\?.*)?$/i.test(validFeed) || /images\.unsplash\.com\/photo-/i.test(validFeed)) {
return [{
title:cleanText(query || 'Ảnh nền trực tiếp từ URL nguồn của bạn',88),
author:'Nguồn ảnh riêng',
imageUrl:validFeed,
thumbUrl:validFeed,
sourceUrl:validFeed,
source:'custom',
sourceBadge:'🔗 Nguồn riêng'
}];
}
try {
const sep =validFeed.includes('?') ? '&' :'?';
const targetUrl =validFeed.includes('{query}')
? validFeed.replace(/\{query\}/gi,encodeURIComponent(query))
:(query && /api|search|json|rss|feed/i.test(validFeed) ? `${validFeed}${sep}q=${encodeURIComponent(query)}` :validFeed);
const res =await fetchTimeout(targetUrl,{},7500);
if (!res.ok) return [];
const contentType =String(res.headers?.get?.('content-type') || '').toLowerCase();
if (contentType.startsWith('image/')) {
return [{
title:cleanText(query || 'Ảnh nền trực tiếp từ URL nguồn',88),
author:'Nguồn ảnh riêng',
imageUrl:validFeed,
thumbUrl:validFeed,
sourceUrl:validFeed,
source:'custom',
sourceBadge:'🔗 Nguồn riêng'
}];
}
const raw =await res.text();
const trimmed =raw.trim();
if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
const parsed =JSON.parse(trimmed);
let arr =[];
if (Array.isArray(parsed)) arr =parsed;
else if (Array.isArray(parsed?.data?.children)) arr =parsed.data.children.map((c) => c?.data || c);
else arr =parsed.items || parsed.results || parsed.photos || parsed.hits || parsed.data || [];
for (const item of arr) {
if (results.length >=limit) break;
const img =safeHttps(
item?.imageUrl ||
item?.largeImageURL ||
item?.webformatURL ||
item?.path ||
item?.url_overridden_by_dest ||
item?.url ||
item?.src?.large2x ||
item?.src?.large ||
item?.urls?.regular ||
item?.urls?.full ||
item?.media?.m
);
if (!img) continue;
results.push({
title:cleanText(item?.title || item?.description || item?.alt_description || item?.tags || query || 'Ảnh từ Nguồn riêng',88),
author:cleanText(item?.author || item?.photographer || item?.user?.name || item?.user || 'Nguồn riêng',36),
imageUrl:img,
thumbUrl:safeHttps(item?.thumbUrl || item?.previewURL || item?.thumbnail || item?.urls?.small || item?.thumbs?.large || img) || img,
sourceUrl:safeHttps(item?.sourceUrl || item?.link || item?.pageURL || item?.links?.html) || validFeed,
source:'custom',
sourceBadge:'🔗 Nguồn riêng'
});
}
} else {
const itemBlocks =trimmed.split(/<item\b|<entry\b/i).slice(1);
if (itemBlocks.length > 0) {
for (const blk of itemBlocks) {
if (results.length >=limit) break;
const mediaMatch =
blk.match(/(?:url|href)=["'](https:\/\/[^"']+\.(?:jpg|jpeg|png|webp|gif)[^"']*)["']/i) ||
blk.match(/https:\/\/[^\s"<']+\.(?:jpg|jpeg|png|webp|gif)/i);
const img =safeHttps(mediaMatch?.[1] || mediaMatch?.[0] || '');
if (!img) continue;
const titleMatch =blk.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
const linkMatch =blk.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || blk.match(/<link[^>]*href=["']([^"']+)["']/i);
results.push({
title:cleanText(titleMatch?.[1]?.replace(/<!\[CDATA\[|\]\]>/g,'') || query || 'Ảnh RSS',88),
author:'RSS Nguồn riêng',
imageUrl:img,
thumbUrl:img,
sourceUrl:safeHttps(linkMatch?.[1]?.replace(/<!\[CDATA\[|\]\]>/g,'')) || validFeed,
source:'custom',
sourceBadge:'🔗 Nguồn riêng'
});
}
} else {
const imgMatches =[...trimmed.matchAll(/https:\/\/[^\s"'<>()]+\.(?:jpg|jpeg|png|webp)/gi)];
const seen =new Set();
for (const m of imgMatches) {
if (results.length >=limit) break;
const u =safeHttps(m[0]);
if (!u || seen.has(u) || /avatar|icon|logo|sprite|pixel|1x1/i.test(u)) continue;
seen.add(u);
results.push({
title:cleanText(query || 'Ảnh từ Trang Nguồn riêng',88),
author:'Web Nguồn riêng',
imageUrl:u,
thumbUrl:u,
sourceUrl:validFeed,
source:'custom',
sourceBadge:'🔗 Nguồn riêng'
});
}
}
}
} catch {
}
return results;
}
const NOMINATIM_MIN_INTERVAL_MS =1100;
const GEO_PERSISTENT_TTL_MS =30 * 24 * 60 * 60 * 1000;
const MAX_GEO_CACHE_ITEMS =250;
let nominatimQueueChain =Promise.resolve();
let lastNominatimLocalTs =0;
const inFlightNominatim =new Map();
async function readGeoCache(key) {
try {
const SM =root.TeleCore?.StorageManager;
const res =SM?.readLocal
? await SM.readLocal([GEO_CACHE_STORAGE_KEY])
:{ok:true,data:await root.TeleCore?.Storage?.safeStorageGet?.([GEO_CACHE_STORAGE_KEY]) };
const map =res?.ok ? res.data?.[GEO_CACHE_STORAGE_KEY] :null;
if (!map || typeof map !=='object') return null;
const entry =map[key];
if (!entry || Date.now() - (Number(entry.ts) || 0) > GEO_PERSISTENT_TTL_MS) return null;
return entry.data || null;
} catch {
return null;
}
}
async function writeGeoCache(key,data) {
try {
const SM =root.TeleCore?.StorageManager;
if (SM?.transact) {
await SM.transact('geocache',[GEO_CACHE_STORAGE_KEY],async (cur) => {
const map =cur?.[GEO_CACHE_STORAGE_KEY] && typeof cur[GEO_CACHE_STORAGE_KEY] ==='object'
? {...cur[GEO_CACHE_STORAGE_KEY] }
:{};
map[key] ={ts:Date.now(),data };
const keys =Object.keys(map);
if (keys.length > MAX_GEO_CACHE_ITEMS) {
keys.sort((a,b) => (map[a]?.ts || 0) - (map[b]?.ts || 0));
while (keys.length > MAX_GEO_CACHE_ITEMS) {
const oldest =keys.shift();
if (oldest) delete map[oldest];
}
}
return {[GEO_CACHE_STORAGE_KEY]:map };
});
}
} catch {}
}
 
function scheduleNominatimRequest(dedupKey,networkTaskFn) {
if (inFlightNominatim.has(dedupKey)) {
return inFlightNominatim.get(dedupKey);
}
const runPromise =(async () => {
const prev =nominatimQueueChain;
let releaseNext;
nominatimQueueChain =new Promise((r) => {releaseNext =r;});
await prev.catch(() => {});
try {
const SM =root.TeleCore?.StorageManager;
let lastSessionTs =lastNominatimLocalTs;
if (SM?.getSession) {
const sess =await SM.getSession(['__lastNominatimAtMs']);
lastSessionTs =Math.max(lastSessionTs,Number(sess?.__lastNominatimAtMs) || 0);
}
const elapsed =Date.now() - lastSessionTs;
if (elapsed < NOMINATIM_MIN_INTERVAL_MS) {
await new Promise((r) => setTimeout(r,NOMINATIM_MIN_INTERVAL_MS - elapsed));
}
const now =Date.now();
lastNominatimLocalTs =now;
if (SM?.setSession) {
await SM.setSession({__lastNominatimAtMs:now });
}
return await networkTaskFn();
} finally {
releaseNext();
}
})().finally(() => {
inFlightNominatim.delete(dedupKey);
});
inFlightNominatim.set(dedupKey,runPromise);
return runPromise;
}
function resolveVietnamMaritimeSovereignty(lat,lon) {
const la =Number(lat);
const lo =Number(lon);
if (!Number.isFinite(la) || !Number.isFinite(lo)) return null;
if (la >=15.4 && la <=17.35 && lo >=110.8 && lo <=113.25) {
return {
placeName:'Quần đảo Hoàng Sa (Đà Nẵng)',
country:'Việt Nam',
state:'Thành phố Đà Nẵng',
category:'island archipelago',
displayName:'Quần đảo Hoàng Sa, Thành phố Đà Nẵng, Việt Nam',
query:'Vietnam tropical island turquoise sea lighthouse coral',
lat:la,
lon:lo,
isVietnamSovereignty:true
};
}
if (la >=6.8 && la <=11.85 && lo >=111.0 && lo <=116.3) {
return {
placeName:'Quần đảo Trường Sa (Khánh Hòa)',
country:'Việt Nam',
state:'Tỉnh Khánh Hòa',
category:'island archipelago',
displayName:'Quần đảo Trường Sa, Tỉnh Khánh Hòa, Việt Nam',
query:'Vietnam island lighthouse turquoise ocean sunrise',
lat:la,
lon:lo,
isVietnamSovereignty:true
};
}
if (la > 11.85 && la < 15.4 && lo >=109.8 && lo <=116.0) {
return {
placeName:'Biển Đông (East Sea)',
country:'Việt Nam',
state:'Biển Đông',
category:'ocean sea',
displayName:'Biển Đông (East Sea), Vùng biển Việt Nam',
query:'Vietnam East Sea ocean sunrise fishing boats horizon',
lat:la,
lon:lo,
isVietnamSovereignty:true
};
}
return null;
}
function sanitizeSovereigntyText(text) {
return String(text || '')
.replace(/\b(Xisha(\s+Islands|\s+Qundao)?|Paracel\s+Islands?|Paracels|Sansha(\s+City)?|Woody\s+Island|Yongxing)\b/gi,'Quần đảo Hoàng Sa (Đà Nẵng, Việt Nam)')
.replace(/(?:西沙群岛|西沙|三沙市|三沙|永兴岛)/g,'Quần đảo Hoàng Sa (Đà Nẵng, Việt Nam)')
.replace(/\b(Nansha(\s+Islands|\s+Qundao)?|Spratly\s+Islands?|Spratlys|Itu\s+Aba|Taiping\s+Island|Fiery\s+Cross)\b/gi,'Quần đảo Trường Sa (Khánh Hòa, Việt Nam)')
.replace(/(?:南沙群岛|南沙|太平岛)/g,'Quần đảo Trường Sa (Khánh Hòa, Việt Nam)')
.replace(/\bSouth\s+China\s+Sea\b/gi,'Biển Đông (Việt Nam)')
.replace(/(?:南海|南中国海)/g,'Biển Đông (Việt Nam)');
}
async function reverseGeocodeCoordinate(lat,lon) {
const safeLat =Number(Number(lat).toFixed(4));
const safeLon =Number(Number(lon).toFixed(4));
if (!Number.isFinite(safeLat) || !Number.isFinite(safeLon)) {
return {ok:false,error:'Tọa độ không hợp lệ.' };
}
const vnMaritime =resolveVietnamMaritimeSovereignty(safeLat,safeLon);
if (vnMaritime) {
return {ok:true,...vnMaritime,fromCache:true };
}
const cacheKey =`rev::${safeLat.toFixed(2)},${safeLon.toFixed(2)}`;
const cached =await readGeoCache(cacheKey);
if (cached) return {ok:true,...cached,fromCache:true };
return scheduleNominatimRequest(cacheKey,async () => {
const recheck =await readGeoCache(cacheKey);
if (recheck) return {ok:true,...recheck,fromCache:true };
try {
const url =`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(safeLat)}&lon=${encodeURIComponent(safeLon)}&zoom=10&accept-language=en`;
const res =await fetchTimeout(
url,
{headers:{Accept:'application/json','Accept-Language':'en' } },
7500,
1
);
const json =await res.json();
if (json?.error) {
const oceanFallback ={
placeName:`Open Waters (${safeLat.toFixed(2)}°, ${safeLon.toFixed(2)}°)`,
country:'Global Ocean',
category:'ocean',
query:'ocean horizon seascape sunset',
lat:safeLat,
lon:safeLon
};
await writeGeoCache(cacheKey,oceanFallback);
return {ok:true,...oceanFallback };
}
const addr =json?.address || {};
const locality =
json?.name || addr.tourism || addr.attraction || addr.natural || addr.peak ||
addr.island || addr.city || addr.town || addr.village || addr.municipality ||
addr.county || addr.state || addr.region || 'Scenic Horizon';
const country =addr.country || addr.continent || 'Earth';
const category =String(json?.category || json?.type || 'place').toLowerCase();
const placeName =cleanText(sanitizeSovereigntyText(locality),56);
const cleanCountry =/Hoàng Sa|Trường Sa|Biển Đông/i.test(placeName)
? 'Việt Nam'
:cleanText(sanitizeSovereigntyText(country),42);
const query =cleanText(
placeName.toLowerCase() ===cleanCountry.toLowerCase()
? `${placeName} landscape scenic`
:`${placeName} ${cleanCountry}`,
72
);
const payload ={
placeName,
country:cleanCountry,
state:cleanText(addr.state || addr.region || '',40),
category,
displayName:cleanText(sanitizeSovereigntyText(json?.display_name || `${placeName}, ${cleanCountry}`),110),
query,
lat:safeLat,
lon:safeLon
};
await writeGeoCache(cacheKey,payload);
return {ok:true,...payload,fromCache:false };
} catch {
return {
ok:true,
placeName:`Explorer Spot (${safeLat.toFixed(2)}°, ${safeLon.toFixed(2)}°)`,
country:'World Atlas',
category:'landscape',
query:'scenic landscape mountains coast',
lat:safeLat,
lon:safeLon,
fallback:true
};
}
});
}
async function searchGeocodePlace(queryText) {
const q =cleanText(queryText,80);
if (!q) return {ok:false };
const qLow =q.toLowerCase();
if (/hoàng\s*sa|hoang\s*sa|paracel|xisha/i.test(qLow)) {
return {
ok:true,
lat:16.5322,
lon:111.6152,
placeName:'Quần đảo Hoàng Sa (Đà Nẵng)',
country:'Việt Nam',
category:'island archipelago',
displayName:'Quần đảo Hoàng Sa, Thành phố Đà Nẵng, Việt Nam',
fromCache:true
};
}
if (/trường\s*sa|truong\s*sa|spratly|nansha/i.test(qLow)) {
return {
ok:true,
lat:8.6442,
lon:111.9197,
placeName:'Quần đảo Trường Sa (Khánh Hòa)',
country:'Việt Nam',
category:'island archipelago',
displayName:'Quần đảo Trường Sa, Tỉnh Khánh Hòa, Việt Nam',
fromCache:true
};
}
if (/biển\s*đông|bien\s*dong|east\s*sea/i.test(qLow)) {
return {
ok:true,
lat:13.55,
lon:113.5,
placeName:'Biển Đông (East Sea)',
country:'Việt Nam',
category:'ocean sea',
displayName:'Biển Đông, Vùng biển Việt Nam',
fromCache:true
};
}
const cacheKey =`fwd::${qLow}`;
const cached =await readGeoCache(cacheKey);
if (cached) return {ok:true,...cached,fromCache:true };
return scheduleNominatimRequest(cacheKey,async () => {
const recheck =await readGeoCache(cacheKey);
if (recheck) return {ok:true,...recheck,fromCache:true };
try {
const url =`https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(q)}&limit=1&addressdetails=1&accept-language=en`;
const res =await fetchTimeout(
url,
{headers:{Accept:'application/json','Accept-Language':'en' } },
7500,
1
);
const arr =await res.json();
const top =Array.isArray(arr) ? arr[0] :null;
if (!top || top.lat ===undefined || top.lon ===undefined) return {ok:false };
const addr =top.address || {};
const placeName =cleanText(
sanitizeSovereigntyText(top.name || addr.city || addr.town || addr.village || addr.state || q),
56
);
const country =/Hoàng Sa|Trường Sa|Biển Đông/i.test(placeName)
? 'Việt Nam'
:cleanText(sanitizeSovereigntyText(addr.country || ''),42);
const payload ={
lat:Number(top.lat),
lon:Number(top.lon),
placeName,
country,
category:String(top.category || top.type || 'place').toLowerCase(),
displayName:cleanText(sanitizeSovereigntyText(top.display_name || placeName),110)
};
await writeGeoCache(cacheKey,payload);
return {ok:true,...payload,fromCache:false };
} catch {
return {ok:false };
}
});
}
async function readCachedQuery(cacheKey) {
try {
const store =await root.TeleCore.Storage.safeStorageGet([CACHE_STORAGE_KEY]);
const map =store[CACHE_STORAGE_KEY];
if (!map || typeof map !=='object') return null;
const entry =map[cacheKey];
if (!entry || !Array.isArray(entry.items)) return null;
if (Date.now() - (entry.ts || 0) > CACHE_TTL_MS) return null;
return entry.items;
} catch {
return null;
}
}
async function writeCachedQuery(cacheKey,items) {
try {
const store =await root.TeleCore.Storage.safeStorageGet([CACHE_STORAGE_KEY]);
const map =store[CACHE_STORAGE_KEY] && typeof store[CACHE_STORAGE_KEY] ==='object'
? {...store[CACHE_STORAGE_KEY] }
:{};
map[cacheKey] ={ts:Date.now(),items:items.slice(0,28) };
const keys =Object.keys(map);
if (keys.length > MAX_CACHED_QUERIES) {
keys.sort((a,b) => (map[a]?.ts || 0) - (map[b]?.ts || 0));
while (keys.length > MAX_CACHED_QUERIES) {
const oldest =keys.shift();
if (oldest) delete map[oldest];
}
}
await root.TeleCore.StorageManager.writeLocal({[CACHE_STORAGE_KEY]:map },{namespace:'sceniccache' });
} catch {
}
}
function deduplicateAndSanitize(rawList,maxItems =24,queryHint ='') {
const seenCanonicalUrls =new Set();
const seenTitleFingerprints =new Set();
const clean =[];
for (const item of rawList) {
if (!item) continue;
const imageUrl =safeHttps(item.imageUrl);
if (!imageUrl) continue;
const canonicalKey =canonicalScenicImageKey(imageUrl);
if (!canonicalKey || seenCanonicalUrls.has(canonicalKey)) continue;
const thumbCanonical =item.thumbUrl ? canonicalScenicImageKey(item.thumbUrl) :'';
if (thumbCanonical && thumbCanonical !==canonicalKey && seenCanonicalUrls.has(thumbCanonical)) {
continue;
}
const titleText =cleanText(item.title || 'Scenic View',92);
const titleFp =canonicalTitleFingerprint(titleText,queryHint);
if (titleFp && seenTitleFingerprints.has(titleFp)) continue;
seenCanonicalUrls.add(canonicalKey);
if (thumbCanonical) seenCanonicalUrls.add(thumbCanonical);
if (titleFp) seenTitleFingerprints.add(titleFp);
clean.push({
id:`scenic_${clean.length + 1}_${Math.abs(canonicalKey.split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0)).toString(36)}`,
canonicalKey,
title:titleText,
author:cleanText(item.author || 'Scenic Photographer',48),
imageUrl,
thumbUrl:safeHttps(item.thumbUrl) || imageUrl,
sourceUrl:safeHttps(item.sourceUrl) || imageUrl,
source:String(item.source || 'hd'),
sourceBadge:cleanText(item.sourceBadge || '📷 HD',20)
});
if (clean.length >=maxItems) break;
}
return clean;
}
async function fetchScenicImages({
query ='Hallstatt Austria',
vibe ='all',
provider ='mix',
lat =null,
lon =null,
forceRefresh =false
} ={}) {
const baseQuery =cleanText(query || 'Kyoto',70);
const vibeSuffix =VIBE_QUERY_MAP[String(vibe || 'all').toLowerCase()] || '';
const fullQuery =vibeSuffix ? `${baseQuery} ${vibeSuffix}` :baseQuery;
const cacheKey =`${provider}::${fullQuery.toLowerCase()}::${lat ?? ''},${lon ?? ''}`;
if (!forceRefresh) {
const cached =await readCachedQuery(cacheKey);
if (cached && cached.length > 0) {
const dedupedCached =deduplicateAndSanitize(cached,22,fullQuery);
return {ok:true,items:dedupedCached,fromCache:true,query:fullQuery,provider };
}
}
const stored =await root.TeleCore.Storage.safeStorageGet(['deskCustomization']);
const desk =stored.deskCustomization || {};
const customFeedUrl =desk.customImageFeedUrl || '';
const unsplashKey =desk.unsplashApiKey || '';
let gathered =[];
const useCoords =vibe ==='all' ? {lat,lon } :{lat:null,lon:null };
if (provider ==='gmaps') {
const [gmItems,wikiGeo] =await Promise.all([
fetchFromGoogleMapsPlace({query:fullQuery,lat:lat,lon:lon,limit:14 }),
fetchFromWikimediaCommons({query:fullQuery,lat:lat,lon:lon,limit:10 })
]);
gathered =[...gmItems,...wikiGeo];
} else if (provider ==='pinterest') {
gathered =await fetchFromPinterest(fullQuery,16);
} else if (provider ==='wikimedia') {
gathered =await fetchFromWikimediaCommons({query:fullQuery,lat:useCoords.lat,lon:useCoords.lon,limit:18 });
} else if (provider ==='reddit') {
gathered =await fetchFromRedditScenic(fullQuery,16);
} else if (provider ==='unsplash') {
gathered =await fetchFromOpenHdScenic(fullQuery,unsplashKey,16);
} else if (provider ==='offline') {
const offItems =(root.TeleCore?.Schema?.BUNDLED_STUDIO_WALLPAPERS || []).map((it) => ({
...it,
imageUrl:safeHttps(it.imageUrl),
thumbUrl:safeHttps(it.thumbUrl || it.imageUrl)
}));
return {ok:true,provider:'offline',cached:true,items:offItems };
}
if (provider ==='custom') {
gathered =await fetchFromCustomFeed(customFeedUrl,fullQuery,16);
} else {
const [customItems,gmapsItems,wikiItems,hdItems,pinItems] =await Promise.all([
customFeedUrl ? fetchFromCustomFeed(customFeedUrl,fullQuery,6) :Promise.resolve([]),
fetchFromGoogleMapsPlace({query:fullQuery,lat:lat,lon:lon,limit:9 }),
fetchFromWikimediaCommons({query:fullQuery,lat:useCoords.lat,lon:useCoords.lon,limit:8 }),
fetchFromOpenHdScenic(fullQuery,unsplashKey,7),
fetchFromPinterest(fullQuery,6)
]);
const buckets =[customItems,gmapsItems,wikiItems,hdItems,pinItems];
const maxLen =Math.max(...buckets.map((b) => b.length),0);
for (let i =0;i < maxLen;i++) {
for (const b of buckets) {
if (b[i]) gathered.push(b[i]);
}
}
}
if (gathered.length < 4 && provider !=='mix') {
const backupWiki =await fetchFromWikimediaCommons({query:fullQuery,lat:useCoords.lat,lon:useCoords.lon,limit:8 });
gathered.push(...backupWiki);
}
if (gathered.length < 6) {
gathered.push(...selectCuratedFallbacks(fullQuery,8));
}
const finalItems =deduplicateAndSanitize(gathered,22,fullQuery);
if (finalItems.length > 0) {
await writeCachedQuery(cacheKey,finalItems);
}
return {
ok:true,
items:finalItems,
fromCache:false,
query:fullQuery,
provider
};
}
root.TeleCore.NominatimCoordinator ={
NOMINATIM_MIN_INTERVAL_MS,
scheduleNominatimRequest,
reverseGeocodeCoordinate,
searchGeocodePlace,
readGeoCache
};
root.TeleCore.ScenicEngine ={
canonicalScenicImageKey,
deduplicateAndSanitize,
fetchScenicImages,
selectCuratedFallbacks,
resolveVietnamMaritimeSovereignty,
sanitizeSovereigntyText,
fetchFromGoogleMapsPlace,
reverseGeocodeCoordinate,
searchGeocodePlace
};
})();
