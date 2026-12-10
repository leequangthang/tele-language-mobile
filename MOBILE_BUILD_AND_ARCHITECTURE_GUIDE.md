# Tele Language v1.2 (Build 6.0.5 — Stability & Release Edition)
**Native / Hybrid Mobile Application cho iOS, iPadOS & Android**
- **Package ID / Bundle ID**: `com.leequangthang.telelanguage`
- **iOS App Group ID**: `group.com.leequangthang.telelanguage`
- **Custom Deep Link Scheme**: `telelanguage://` (`auth-callback`, `lookup`, `browser`)
- **Tác giả & Bản quyền**: `Lee Quang Thang (thang13108@gmail.com)` — Bảo vệ toàn vẹn 53/53 tệp cốt lõi bằng chữ ký số **RSA-2048 + SHA-256** (`COPYRIGHT_SEAL.json` + `core/copyright_guard.js`).

## 1. Cấu trúc Thư mục Hoàn chỉnh

```text
tele-language-mobile/
├── COPYRIGHT_SEAL.json                 # Chữ ký số RSA-2048 bảo vệ 53/53 tệp cốt lõi (ok: true)
├── manifest.json                       # Định danh gốc & cấu hình Extension / Hybrid
├── capacitor.config.json               # Cấu hình Capacitor 6+ (com.leequangthang.telelanguage)
├── package.json                        # Scripts niêm phong, đồng bộ tài nguyên, kiểm thử & build
├── index.html                          # Giao diện Studio 6 trụ cột thích ứng Điện thoại & Máy tính bảng
├── sidepanel.html / sidepanel.js       # Khay học song song (Adaptive Split-Pane >= 768px)
├── popup.html / popup.js               # Khung điều khiển nhanh cho Safari Web Extension
├── flashcards.js / flashcards.css      # Bộ điều phối 6 trụ cột, SM-2, 216 video YouTube, Sao lưu JSON
├── studio_motion.css                   # Chuyển động 60fps/120fps & hỗ trợ prefers-reduced-motion
├── background.js                       # Lõi xử lý từ điển 0ms, AI, Đề thi, Pomodoro & Neural TTS
├── bg_worker.js                        # Worker Host đồng bộ Native Storage & Edge TTS WebSocket Proxy
├── content_bootstrap.js                # Bộ nạp thông minh & lọc tên miền nhạy cảm SENSITIVE_HOST_RE
├── content_global.js                   # Chạm 1 lần dịch từ (Tap-to-Translate) & Chạm giữ lưu SM-2
├── content_media.js                    # Phụ đề song ngữ thời gian thực trên video Web / YouTube / TED
├── pwa/
│   ├── chrome_pwa_bridge.js            # Native Hybrid Bridge (iOS WKWebView + Android Kotlin + Smart Browser)
│   └── ios_pwa.css                     # Thiết kế 100dvh, Safe Area, Drawer, 6-Tab Glass Bar, Split-Pane
├── core/                               # Toàn bộ 35 mô-đun cốt lõi (5 ngôn ngữ, 6 giọng Việt TTS 24kHz, IPA, Atlas...)
├── tools/
│   ├── reseal_copyright.mjs            # Công cụ ký số & kiểm định RSA-2048 (--verify)
│   └── sync_mobile_assets.mjs          # Đồng bộ 53 tệp lõi sang Android assets, iOS WebBundle & Safari Extension
├── tests/
│   ├── run_mobile_qa_suite.py          # Bộ kiểm thử tự động Zero-Defect QA Gate (24/24 PASS)
│   └── qa_test_results.json            # Báo cáo kết quả chạy kiểm thử thực tế
├── ios/                                # Dự án Native iOS / iPadOS (Swift 5.9, iOS 16.0+)
│   ├── project.yml                     # Cấu hình XcodeGen sinh dự án 3 targets chuẩn xác
│   ├── TeleLanguage.xcworkspace/       # Workspace Xcode
│   ├── Shared/
│   │   ├── AppGroupStorageManager.swift        # SQLite WAL + UserDefaults + Darwin IPC (App Groups)
│   │   └── TeleNetworkAndEdgeTtsProxy.swift    # URLSessionWebSocketTask Edge TTS 24kHz + Zero-CORS Proxy
│   ├── TeleLanguageApp/
│   │   ├── TeleLanguageApp.swift               # AVAudioSession (.playback), MPNowPlayingInfoCenter, DeepLink
│   │   ├── TeleStudioViewController.swift      # WKURLSchemeHandler (teleapp://), Haptics, Keyboard, Share MP3/JSON
│   │   ├── TeleSmartStudyBrowserViewController.swift # In-App Multi-Tab Browser + PiP + SENSITIVE_HOST_RE
│   │   ├── Info.plist & TeleLanguageApp.entitlements
│   │   └── WebBundle/                          # 53 tệp lõi đã đồng bộ & niêm phong RSA-2048
│   ├── TeleLanguageSafariExtension/
│   │   ├── SafariWebExtensionHandler.swift     # Đồng bộ từ SM-2 tức thì từ Safari về App qua App Groups
│   │   ├── Info.plist & TeleLanguageSafariExtension.entitlements
│   │   └── Resources/                          # Safari MV3 Extension (Tap-to-Translate + Phụ đề song ngữ)
│   └── TeleLanguageActionExtension/
│       ├── ActionLookupViewController.swift    # Share Sheet "Tra từ Tele Language" đè trên mọi app iOS
│       └── Info.plist & TeleLanguageActionExtension.entitlements
└── android/                            # Dự án Native Android (Kotlin 1.9, SDK 26–35, Material 3)
    ├── settings.gradle.kts & build.gradle.kts
    └── app/
        ├── build.gradle.kts & proguard-rules.pro
        └── src/main/
            ├── AndroidManifest.xml             # Khai báo quyền, Predictive Back, Deep Link, Services
            ├── assets/public/                  # 53 tệp lõi đã đồng bộ & niêm phong RSA-2048
            ├── res/                            # strings.xml, styles.xml, tele_accessibility_service_config.xml
            └── java/com/leequangthang/telelanguage/
                ├── MainActivity.kt             # WebViewAssetLoader https://appassets.telelanguage.local, IME, MediaStore
                ├── TeleSharedStorageRepository.kt # SQLite hai chiều cho App, Browser, Bubble, Accessibility, Menu
                ├── TeleNetworkProxyEngine.kt   # OkHttp Edge TTS 24kHz WebSocket (Sec-MS-GEC v2) + SENSITIVE_HOST_RE
                ├── SmartStudyBrowserActivity.kt # Trình duyệt Học tập đa tab + PiP + tự nhúng content scripts
                ├── FloatingBubbleService.kt    # Nút nổi linh thú (Tra 0ms, Clipboard, Ôn 5 thẻ SM-2, Công tắc dịch)
                ├── TeleTapTranslateAccessibilityService.kt # Chạm để dịch ngoài màn hình (tự tắt trên app ngân hàng)
                └── ProcessTextBottomSheetActivity.kt       # Menu bôi đen hệ thống "Dịch với Tele Language"
```

## 2. Hướng dẫn Build & Cài đặt Thực tế lên Thiết bị Android (`.apk` / `.aab`)

### Yêu cầu môi trường
- **Node.js 18+**, **JDK 17**, **Android SDK (API 35)** hoặc **Android Studio Ladybug+**.

### Các bước thực hiện
1. Kiểm định chữ ký số RSA-2048 và đồng bộ tài nguyên Web/Core vào Android:
   ```bash
   node tools/reseal_copyright.mjs --verify
   node tools/sync_mobile_assets.mjs
   ```
2. Build tệp cài đặt thử nghiệm **`.apk` (Debug)** để cài ngay lên điện thoại qua cáp USB / ADB:
   ```bash
   cd android
   gradle wrapper
   ./gradlew assembleDebug
   # Tệp đầu ra: android/app/build/outputs/apk/debug/app-debug.apk
   adb install -r app/build/outputs/apk/debug/app-debug.apk
   ```
3. Build gói phát hành Google Play **`.aab` (Release Bundle)** hoặc **`.apk` (Signed Release)**:
   ```bash
   cd android
   ./gradlew bundleRelease
   # Tệp đầu ra: android/app/build/outputs/bundle/release/app-release.aab
   ./gradlew assembleRelease
   # Tệp đầu ra: android/app/build/outputs/apk/release/app-release-unsigned.apk
   ```
4. Kích hoạt các tính năng liên ứng dụng trên máy Android thật:
   - **Menu bôi đen "Dịch với Tele Language"**: Tự động xuất hiện ngay sau khi cài đặt ở mọi trình duyệt và ứng dụng đọc văn bản (`ACTION_PROCESS_TEXT`).
   - **Bong bóng linh thú nổi (`FloatingBubbleService`)**: Cấp quyền *Hiển thị trên ứng dụng khác (`SYSTEM_ALERT_WINDOW`)* khi bật nút nổi.
   - **Chạm để dịch ngoài màn hình (`AccessibilityService`)**: Bật công tắc trên bong bóng nổi -> Hệ thống dẫn tới *Cài đặt -> Trợ năng -> Tele Language · Chạm để dịch*.

## 3. Hướng dẫn Build & Cài đặt Thực tế lên iPhone / iPad (`.xcworkspace` / `.ipa`)

### Yêu cầu môi trường
- **macOS 14+**, **Xcode 15.4 / 16+**, **XcodeGen** (`brew install xcodegen`), tài khoản Apple Developer.

### Các bước thực hiện
1. Kiểm định chữ ký số bản quyền và đồng bộ gói WebBundle + Safari Extension:
   ```bash
   node tools/reseal_copyright.mjs --verify
   node tools/sync_mobile_assets.mjs
   ```
2. Sinh dự án Xcode đa target từ `ios/project.yml` và mở trong Xcode:
   ```bash
   cd ios
   xcodegen generate
   open TeleLanguage.xcodeproj
   ```
3. Cấu hình Signing & App Groups trên Xcode (chỉ làm 1 lần):
   - Chọn cả 3 targets (`TeleLanguageApp`, `TeleLanguageSafariExtension`, `TeleLanguageActionExtension`) -> Tab **Signing & Capabilities** -> Chọn **Team** Apple Developer của bạn.
   - Xác nhận cả 3 targets đều bật Capability **App Groups** với cùng định danh:
     `group.com.leequangthang.telelanguage`
   - Trên `TeleLanguageApp`, xác nhận Capability **Background Modes** đã tích chọn *Audio, AirPlay, and Picture in Picture* và *Background fetch*.
4. Chạy trực tiếp lên iPhone/iPad thật hoặc xuất tệp **`.ipa`**:
   ```bash
   # Build Archive từ dòng lệnh:
   xcodebuild -project ios/TeleLanguage.xcodeproj \
     -scheme TeleLanguageApp \
     -configuration Release \
     -sdk iphoneos \
     -archivePath build/TeleLanguage.xcarchive \
     archive

   # Xuất tệp .ipa:
   xcodebuild -exportArchive \
     -archivePath build/TeleLanguage.xcarchive \
     -exportOptionsPlist ExportOptions.plist \
     -exportPath build/ipa
   ```
5. Bật Tiện ích mở rộng trên Safari iOS/iPadOS:
   - Mở **Cài đặt (Settings) -> Ứng dụng -> Safari -> Phần mở rộng (Extensions) -> Tele Language Safari** -> Bật công tắc cho phép trên các trang web để dùng trực tiếp **Chạm vào từ để dịch (Tap-to-Translate)** và **Phụ đề song ngữ** ngay trong trình duyệt Safari gốc.
