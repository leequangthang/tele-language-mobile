/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :self;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__ERROR_HANDLER_LOADED__) return;
root.TeleCore.__ERROR_HANDLER_LOADED__ =true;
const ERROR_CATEGORIES =Object.freeze({
NETWORK:'NetworkError',
API:'APIError',
STORAGE:'StorageError',
PERMISSION:'PermissionError',
UNSUPPORTED_SITE:'UnsupportedWebsite',
CONTEXT_INVALID:'ExtensionContextInvalid'
});
const DEFAULT_NEXT_ACTIONS =Object.freeze({
NetworkError:'Hãy kiểm tra kết nối mạng và bấm Thử lại sau vài giây.',
APIError:'Hãy mở Cài đặt → Kết nối AI để kiểm tra lại API Key hoặc hạn mức tài khoản.',
StorageError:'Hãy kiểm tra dung lượng trống trình duyệt hoặc khôi phục từ bản sao lưu tự động.',
PermissionError:'Hãy mở Popup Tele Language và bấm «Cấp quyền trên trang này» để kích hoạt.',
UnsupportedWebsite:'Trang hệ thống hoặc trang bảo mật này không cho phép tiện ích can thiệp nội dung.',
ExtensionContextInvalid:'Tiện ích vừa được cập nhật — hãy nhấn F5 tải lại trang để tiếp tục.'
});
 
function redactSecrets(input) {
if (input ===null || input ===undefined) return '';
const raw =typeof input ==='string' ? input :(() => {
try {return JSON.stringify(input);} catch {return String(input);}
})();
return raw
.replace(/AIza[0-9A-Za-z_-]{20,}/g,'[REDACTED_GEMINI_KEY]')
.replace(/\bsk-[A-Za-z0-9_-]{16,}\b/g,'[REDACTED_OPENAI_KEY]')
.replace(/\bgsk_[A-Za-z0-9_-]{16,}\b/g,'[REDACTED_GROQ_KEY]')
.replace(/([?&](?:key|api_key|apikey|token|access_token)=)[^&\s"']+/gi,'$1[REDACTED]')
.replace(/(Bearer\s+)[A-Za-z0-9._~+/=-]{10,}/gi,'$1[REDACTED_TOKEN]')
.replace(/(Client-ID\s+)[A-Za-z0-9._~+/=-]{8,}/gi,'$1[REDACTED_CLIENT_ID]')
.replace(/("(?:aiApiKey|unsplashApiKey|apiKey)"\s*:\s*)"[^"]*"/gi,'$1"[REDACTED]"');
}
class TeleError extends Error {
constructor(category,message,options ={}) {
const validCat =Object.values(ERROR_CATEGORIES).includes(category)
? category
:ERROR_CATEGORIES.NETWORK;
const cleanMsg =redactSecrets(message || 'Đã xảy ra lỗi không xác định.');
super(cleanMsg);
this.name =validCat;
this.category =validCat;
this.code =options.code || validCat;
this.location =options.location || 'Hệ thống';
this.actionHint =options.actionHint || DEFAULT_NEXT_ACTIONS[validCat];
this.retryable =Boolean(options.retryable ?? (validCat ===ERROR_CATEGORIES.NETWORK));
this.status =Number.isFinite(Number(options.status)) ? Number(options.status) :0;
this.timestamp =Date.now();
}
toPayload() {
return {
ok:false,
errorCategory:this.category,
errorCode:this.code,
location:this.location,
error:this.toUserMessage(),
actionHint:this.actionHint,
retryable:this.retryable,
status:this.status
};
}
toUserMessage() {
const prefix =this.location ? `[${this.location}] ` :'';
const base =this.message.endsWith('.') ? this.message :`${this.message}.`;
return `${prefix}${base} ${this.actionHint}`.trim();
}
}
function isContextInvalidError(err) {
if (!err) return false;
if (err?.category ===ERROR_CATEGORIES.CONTEXT_INVALID) return true;
const msg =String(err?.message || err || '').toLowerCase();
return (
msg.includes('extension context invalidated') ||
msg.includes('context invalidated') ||
msg.includes('cannot access a chrome://') && msg.includes('extension')
);
}
function isExtensionRuntimeAlive() {
try {
return Boolean(typeof chrome !=='undefined' && chrome.runtime && chrome.runtime.id);
} catch {
return false;
}
}
function classifyError(rawErr,location ='Tiện ích',fallbackCategory =ERROR_CATEGORIES.NETWORK) {
if (rawErr instanceof TeleError) {
if (location && rawErr.location ==='Hệ thống') rawErr.location =location;
return rawErr;
}
if (!isExtensionRuntimeAlive() || isContextInvalidError(rawErr)) {
return new TeleError(
ERROR_CATEGORIES.CONTEXT_INVALID,
'Kết nối với tiến trình nền đã thay đổi sau khi cập nhật tiện ích',
{location,retryable:false }
);
}
const rawMsg =redactSecrets(rawErr?.message || String(rawErr || ''));
const lower =rawMsg.toLowerCase();
const status =Number(rawErr?.status) || 0;
if (
lower.includes('permission') ||
lower.includes('host permission') ||
lower.includes('cannot access contents of url') ||
lower.includes('missing host')
) {
return new TeleError(
ERROR_CATEGORIES.PERMISSION,
'Chưa có quyền truy cập nội dung trên trang web này',
{location,status,retryable:false }
);
}
if (
lower.includes('chrome://') ||
lower.includes('chromewebstore') ||
lower.includes('edge://') ||
lower.includes('unsupported') ||
lower.includes('trang hệ thống')
) {
return new TeleError(
ERROR_CATEGORIES.UNSUPPORTED_SITE,
'Trang hiện tại thuộc vùng bảo vệ của trình duyệt',
{location,status,retryable:false }
);
}
if (
lower.includes('quota') && lower.includes('storage') ||
lower.includes('quota_bytes') ||
lower.includes('indexeddb') ||
lower.includes('lưu trữ')
) {
return new TeleError(
ERROR_CATEGORIES.STORAGE,
rawMsg || 'Không thể đọc/ghi bộ nhớ cục bộ',
{location,status,retryable:false }
);
}
if (
status ===401 ||
status ===403 ||
lower.includes('api key') ||
lower.includes('chưa có api key') ||
lower.includes('invalid_api_key') ||
lower.includes('insufficient_quota') ||
lower.includes('json từ ai')
) {
return new TeleError(
ERROR_CATEGORIES.API,
rawMsg || 'Dịch vụ AI / API từ chối yêu cầu hoặc hết hạn mức',
{location,status,retryable:false }
);
}
if (
rawErr?.name ==='AbortError' ||
lower.includes('aborted') ||
lower.includes('timeout') ||
lower.includes('quá thời gian') ||
lower.includes('failed to fetch') ||
lower.includes('networkerror') ||
status ===429 ||
status >=500
) {
const msg =status ===429
? 'Máy chủ đang giới hạn tốc độ truy vấn tạm thời (HTTP 429)'
:(rawErr?.name ==='AbortError' ? 'Yêu cầu mạng vượt quá thời gian chờ' :(rawMsg || 'Kết nối mạng tạm thời gián đoạn'));
return new TeleError(ERROR_CATEGORIES.NETWORK,msg,{
location,
status,
retryable:true
});
}
return new TeleError(fallbackCategory,rawMsg || 'Thao tác chưa hoàn tất',{
location,
status,
retryable:fallbackCategory ===ERROR_CATEGORIES.NETWORK
});
}
function toUserFeedback(err,location ='Tiện ích') {
return classifyError(err,location).toPayload();
}
function sleepMs(ms) {
return new Promise((resolve) => setTimeout(resolve,ms));
}
async function fetchApiWithRetry(url,options ={},config ={}) {
const {
timeoutMs =12000,
maxRetries =2,
baseDelayMs =420,
location ='Kết nối API',
retryOnStatuses =[408,429,500,502,503,504]
} =config;
if (typeof navigator !== 'undefined' && navigator.onLine === false) {
  throw new TeleError(ERROR_CATEGORIES.NETWORK, 'Thiết bị đang ngoại tuyến (offline).', { location, status: 0, retryable: false });
}
let lastError =null;
for (let attempt =0;attempt <=maxRetries;attempt++) {
const ctrl =new AbortController();
const timer =setTimeout(() => ctrl.abort(),timeoutMs);
try {
const res =await fetch(url,{
...options,
signal:ctrl.signal
});
clearTimeout(timer);
if (res.ok) return res;
const canRetry =attempt < maxRetries && retryOnStatuses.includes(res.status);
if (canRetry) {
let retryAfterMs =0;
const retryHeader =res.headers?.get?.('Retry-After');
if (retryHeader && /^\d+$/.test(retryHeader.trim())) {
retryAfterMs =Math.min(5000,Number(retryHeader.trim()) * 1000);
}
const jitter =Math.floor(Math.random() * 260);
const backoff =Math.max(retryAfterMs,baseDelayMs * Math.pow(2,attempt) + jitter);
await sleepMs(backoff);
continue;
}
let errDetail =`HTTP ${res.status}`;
try {
const cloneTxt =await res.clone().text();
if (cloneTxt) {
const parsed =JSON.parse(cloneTxt);
errDetail =parsed?.error?.message || parsed?.message || errDetail;
}
} catch {}
const cat =(res.status ===401 || res.status ===403 || res.status ===400)
? ERROR_CATEGORIES.API
:ERROR_CATEGORIES.NETWORK;
throw new TeleError(cat,redactSecrets(errDetail),{
location,
status:res.status,
retryable:retryOnStatuses.includes(res.status)
});
} catch (err) {
clearTimeout(timer);
lastError =classifyError(err,location);
const isTransient =
attempt < maxRetries &&
lastError.category ===ERROR_CATEGORIES.NETWORK &&
lastError.retryable;
if (isTransient) {
const jitter =Math.floor(Math.random() * 260);
await sleepMs(baseDelayMs * Math.pow(2,attempt) + jitter);
continue;
}
throw lastError;
}
}
throw lastError || new TeleError(ERROR_CATEGORIES.NETWORK,'Không thể kết nối máy chủ',{location });
}
const cleanupCallbacks =new Set();
let contextTeardownDone =false;
let reloadBannerShown =false;
function registerContextCleanup(fn) {
if (typeof fn ==='function') cleanupCallbacks.add(fn);
return () => cleanupCallbacks.delete(fn);
}
function showSubtleContextReloadNotice() {
if (reloadBannerShown || typeof document ==='undefined' || !document.body) return;
reloadBannerShown =true;
try {
const pill =document.createElement('div');
pill.setAttribute('role','status');
Object.assign(pill.style,{
position:'fixed',
right:'16px',
bottom:'18px',
zIndex:'2147483647',
display:'inline-flex',
alignItems:'center',
gap:'10px',
padding:'9px 14px',
borderRadius:'999px',
background:'#191F36',
color:'#F1F5FF',
border:'1px solid rgba(99, 116, 255, 0.55)',
boxShadow:'0 14px 32px rgba(6, 10, 24, 0.45)',
fontFamily:'"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
fontSize:'12.5px',
fontWeight:'600'
});
const txt =document.createElement('span');
txt.textContent ='🔄 Tele Language vừa cập nhật — tải lại tab để tiếp tục';
const btn =document.createElement('button');
btn.type ='button';
btn.textContent ='Tải lại';
Object.assign(btn.style,{
border:'none',
borderRadius:'999px',
padding:'4px 10px',
background:'#4B6BFB',
color:'#FFFFFF',
fontWeight:'700',
fontSize:'12px',
cursor:'pointer'
});
btn.addEventListener('click',() => location.reload());
const closeBtn =document.createElement('button');
closeBtn.type ='button';
closeBtn.textContent ='✕';
Object.assign(closeBtn.style,{
border:'none',
background:'transparent',
color:'#94A3B8',
cursor:'pointer',
fontSize:'12px',
padding:'0 2px'
});
closeBtn.addEventListener('click',() => pill.remove());
pill.append(txt,btn,closeBtn);
document.body.appendChild(pill);
setTimeout(() => {try {pill.remove();} catch {} },12000);
} catch {}
}
function triggerContextInvalidTeardown(withBanner =false) {
if (!contextTeardownDone) {
contextTeardownDone =true;
for (const fn of cleanupCallbacks) {
try {fn();} catch {}
}
cleanupCallbacks.clear();
}
if (withBanner) showSubtleContextReloadNotice();
}
function guardContentCall(fn,withBannerOnUserAction =false) {
return (...args) => {
if (!isExtensionRuntimeAlive()) {
triggerContextInvalidTeardown(withBannerOnUserAction);
return undefined;
}
try {
const res =fn(...args);
if (res && typeof res.catch ==='function') {
return res.catch((err) => {
if (isContextInvalidError(err) || !isExtensionRuntimeAlive()) {
triggerContextInvalidTeardown(withBannerOnUserAction);
return undefined;
}
throw err;
});
}
return res;
} catch (err) {
if (isContextInvalidError(err) || !isExtensionRuntimeAlive()) {
triggerContextInvalidTeardown(withBannerOnUserAction);
return undefined;
}
throw err;
}
};
}
root.TeleCore.ErrorHandler ={
ERROR_CATEGORIES,
TeleError,
redactSecrets,
isContextInvalidError,
isExtensionRuntimeAlive,
classifyError,
toUserFeedback,
fetchApiWithRetry,
registerContextCleanup,
triggerContextInvalidTeardown,
guardContentCall
};
})();
