# Bản Giải Trình Quyền Truy Cập Chrome Web Store (Permissions Justification — v5.4.0)

Tài liệu này khớp chính xác 1-1 với tệp `manifest.json` của **Tele Language v5.4.0 (Studio Stability & Performance Edition)** để phục vụ biểu mẫu xét duyệt trên **Chrome Web Store Developer Dashboard**.

## 1. Mục đích cốt lõi duy nhất (Single Purpose Description)
> **Vietnamese:** Tiện ích hỗ trợ người Việt học tiếng Anh toàn diện qua phụ đề video song ngữ, tra từ & giải câu hỏi trực tiếp trên trang web, ôn thẻ từ vựng ngắt quãng SM-2, luyện phát âm 44 âm IPA và luyện viết học thuật.  
> **English (for CWS Dashboard):** An all-in-one English learning companion for Vietnamese learners providing bilingual video subtitles, instant on-page dictionary/lemma lookup, SM-2 spaced-repetition flashcards, 44-IPA pronunciation practice, and academic writing tools.

## 2. Giải trình chi tiết từng quyền trong `permissions`

| Quyền khai báo | Giải trình nộp Chrome Web Store ( Tiếng Anh & Tiếng Việt ) |
| :--- | :--- |
| `storage` | Lưu trữ cục bộ thẻ từ vựng SM-2, tiến độ học tập (XP, CEFR), cấu hình phụ đề và đồng bộ chỉ số tiến độ cốt lõi qua `chrome.storage.local`, `chrome.storage.session` và `chrome.storage.sync`. *(Stores SM-2 flashcards, study progress, subtitle preferences, and ephemeral MV3 Service Worker state locally and syncs compact progress metadata.)* |
| `unlimitedStorage` | Đảm bảo người dùng lưu trữ hàng chục nghìn thẻ từ vựng SM-2, lịch sử luyện viết và hình nền không gian học độ phân giải cao trong `IndexedDB` / `chrome.storage.local` mà không bị mất dữ liệu do chạm ngưỡng 10 MB mặc định. *(Allows learners to store large SM-2 flashcard decks, bilingual books, and custom study desk wallpapers locally in IndexedDB without hitting default storage caps.)* |
| `activeTab` | Đọc văn bản đang bôi đen hoặc trạng thái trang hiện tại đúng thời điểm người dùng chủ động bấm biểu tượng tiện ích, mở Side Panel hoặc nhấn tổ hợp phím tắt dịch nhanh. *(Accesses the current tab temporarily when the user explicitly clicks the extension action, Side Panel grab button, or keyboard shortcut to translate selected text.)* |
| `scripting` | Nạp theo nhu cầu (lazy-load) các mô-đun dịch thuật, từ điển và phụ đề video chỉ khi người dùng kích hoạt tính năng trên trang đã cấp quyền, giúp giảm 97,9% dung lượng tải ban đầu. *(Dynamically injects lightweight translation and subtitle overlay modules on demand only when activated by the user on permitted pages.)* |
| `alarms` | Cập nhật định kỳ mỗi 30 phút huy hiệu (badge) số lượng thẻ từ vựng SM-2 đến hạn cần ôn tập trên biểu tượng thanh công cụ theo chuẩn vòng đời Service Worker Manifest V3. *(Periodically updates the toolbar badge count of due SM-2 flashcards every 30 minutes without keeping the MV3 Service Worker awake.)* |
| `sidePanel` | Cung cấp thanh bên học tập cố định (Chrome Side Panel) để người dùng tra từ, giải câu hỏi trắc nghiệm, paraphrase câu và ôn nhanh thẻ SM-2 song song khi đang đọc tài liệu trên web. *(Provides a companion Chrome Side Panel for side-by-side vocabulary lookup, grammar analysis, paraphrasing, and quick SM-2 review.)* |

## 3. Giải trình `host_permissions` & `optional_host_permissions`

- **Các miền API & Nền tảng học Video cốt lõi (`host_permissions`):**
  - `https://translate.googleapis.com/*` & `https://api.dictionaryapi.dev/*`: Tra nghĩa từ vựng, phiên âm IPA và dịch câu ngữ cảnh.
  - `https://generativelanguage.googleapis.com/*`: Gửi yêu cầu chấm bài viết / giải thích ngữ cảnh khi người dùng tự cấu hình khóa API Google Gemini cá nhân.
  - `https://nominatim.openstreetmap.org/*`, `https://commons.wikimedia.org/*`, `https://en.wikipedia.org/*`, `https://www.google.com/*`, `https://unsplash.com/*`, `https://api.unsplash.com/*`, `https://www.pinterest.com/*`, `https://wallhaven.cc/*`, `https://www.reddit.com/*`: Tra cứu tên địa danh tiếng Anh (giới hạn <= 1 yêu cầu/giây) và tìm ảnh phong cảnh thực tế cho Bản đồ Khám phá, Thẻ từ vựng & Hình nền Studio.
  - `https://api.datamuse.com/*` & `https://api.openai.com/*`: Gợi ý từ đồng nghĩa/collocations và chấm bài viết bằng khóa API tùy chọn tương thích OpenAI.
  - `*://*.youtube.com/*`, `*://*.netflix.com/*`, `*://*.ted.com/*`, `*://*.coursera.org/*`: Hiển thị lớp phủ phụ đề song ngữ học tiếng Anh trên 4 nền tảng video giáo dục cốt lõi qua tệp khởi động siêu nhẹ `content_bootstrap.js`.
- **Quyền truy cập trang web tùy chọn (`optional_host_permissions`: `https://*/*`, `http://*/*`):**
  - Không yêu cầu khi cài đặt. Chỉ được yêu cầu động qua `chrome.permissions.request()` khi người dùng chủ động bấm nút **«Cấp quyền 1 chạm»** trên Popup để dùng tính năng bôi đen tra từ hoặc dịch song ngữ trên trang đọc báo/tài liệu cụ thể.

## 4. Cam kết Mã thực thi từ xa (Remote Code Declaration)
- **Sử dụng Remote Code:** **Không (No)**. Toàn bộ 100% mã nguồn JavaScript, thư viện bản đồ Leaflet (`vendor/leaflet/leaflet.js`), bộ phông chữ (`fonts/`) và CSS đều được đóng gói tĩnh bên trong gói tiện ích và kiểm soát bởi chính sách `script-src 'self'; object-src 'self'`.

### `tabCapture`
- Used strictly when the user explicitly clicks **`🎬 Phụ đề`** to generate real-time bilingual subtitles for unsubtitled videos playing in the active browser tab (e.g., personal Google Drive recordings or HTML5 videos). Audio is streamed directly back to the tab's speakers and immediately released when toggled off or when the tab closes.
