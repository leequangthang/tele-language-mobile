# Chính Sách Quyền Riêng Tư — Tele Language v5.4 (Privacy Policy)

**Cập nhật lần cuối:** 06/12/2026  
**Tên tiện ích:** Tele Language — Studio Stability & Performance Edition (`v5.4.0`)  
**Tác giả & Đơn vị phát triển:** Lee Quang Thang (`thang13108@gmail.com`)

## 1. Cam kết cốt lõi về quyền riêng tư (Core Privacy Commitment)
Tele Language được thiết kế theo nguyên tắc **Local-First & Least-Privilege (Ưu tiên cục bộ & Tối thiểu hóa quyền truy cập)**:
- Chúng tôi **KHÔNG** sở hữu máy chủ thu thập dữ liệu cá nhân, **KHÔNG** theo dõi lịch sử duyệt web, **KHÔNG** gắn mã phân tích quảng cáo của bên thứ ba và **KHÔNG** bán hay chia sẻ dữ liệu người dùng cho bất kỳ bên nào.
- Toàn bộ thẻ từ vựng SM-2, tiến độ học tập (Level, XP, CEFR), ghi chú cá nhân, ảnh nền tải lên và cấu hình giao diện đều được lưu trữ trực tiếp trên trình duyệt của người dùng thông qua `chrome.storage.local`, `IndexedDB` và đồng bộ nhẹ tiến độ cốt lõi qua tài khoản trình duyệt cá nhân của chính người dùng (`chrome.storage.sync`).

## 2. Dữ liệu tiện ích xử lý và mục đích sử dụng
1. **Dữ liệu học tập & Cá nhân hóa cục bộ:**
   - Gồm danh sách từ vựng đã lưu, lịch ôn ngắt quãng SM-2, điểm XP, chuỗi ngày học và cấu hình hiển thị phụ đề.
   - Chỉ phục vụ trực tiếp việc ôn tập của người dùng trên thiết bị và đồng bộ qua `chrome.storage.sync` (dưới ngưỡng 8 KB).
2. **Văn bản do người dùng chủ động chọn để dịch hoặc tra từ:**
   - Khi người dùng bôi đen từ/câu, nhấp đúp chuột, bật phụ đề song ngữ hoặc dùng Thanh bên (Side Panel), đoạn văn bản cần tra cứu sẽ được gửi trực tiếp qua HTTPS tới dịch vụ dịch thuật/từ điển công khai (`translate.googleapis.com`, `api.dictionaryapi.dev`) để trả về nghĩa và phiên âm.
3. **Khóa API AI cá nhân (Bring Your Own Key — Tùy chọn):**
   - Người dùng có thể tùy chọn nhập khóa API riêng (Google Gemini hoặc dịch vụ tương thích OpenAI) để chấm bài viết hoặc giải thích ngữ cảnh sâu.
   - Khóa API chỉ lưu cục bộ trong `chrome.storage.local`, tự động bị loại bỏ khỏi mọi bản ghi lỗi và không xuất ra tệp sao lưu `.JSON`/`.CSV` mặc định (trừ khi người dùng chủ động bật mã hóa `AES-256-GCM` bằng mật khẩu riêng).
4. **Truy vấn địa danh trên Bản đồ Khám phá:**
   - Khi người dùng nhấp chọn một tọa độ trên Bản đồ Khám phá trong trang Studio, tọa độ làm tròn sẽ được truy vấn qua `nominatim.openstreetmap.org` và `commons.wikimedia.org` (giới hạn tốc độ tối đa 1 yêu cầu/giây và lưu đệm cục bộ) để hiển thị tên địa danh tiếng Anh và bưu thiếp minh họa.

## 3. Phạm vi quyền truy cập trang web & Bảo vệ trang nhạy cảm
- Tiện ích **không** yêu cầu quyền `<all_urls>` mặc định khi cài đặt. Các trang web thông thường chỉ được kích hoạt khi người dùng chủ động cấp quyền qua `optional_host_permissions`.
- Tiện ích tích hợp danh sách bảo vệ tự động, tuyệt đối không can thiệp vào các trang quản trị trình duyệt (`chrome://`, Chrome Web Store), trang đăng nhập tài khoản và các cổng thanh toán/ngân hàng trực tuyến.

## 4. Quyền kiểm soát, Sao lưu & Xóa dữ liệu của người dùng
- Người dùng có toàn quyền xuất dữ liệu học tập ra định dạng `.JSON` / `.CSV`, khôi phục từ bản sao lưu tự động hoặc xóa sạch toàn bộ bộ nhớ đệm ngay trong mục **Cài đặt** của tiện ích. Gỡ cài đặt tiện ích khỏi Chrome sẽ xóa hoàn toàn toàn bộ dữ liệu cục bộ liên quan.

## 5. Liên hệ (Contact)
Mọi câu hỏi về bảo mật và quyền riêng tư xin liên hệ trực tiếp nhà phát triển: **Lee Quang Thang** — Email: `thang13108@gmail.com`.
