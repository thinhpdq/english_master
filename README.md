<div align="center">

# 🎓 English Master

**Ứng dụng tự học tiếng Anh toàn diện, chạy Offline chỉ với một file HTML duy nhất trên mọi thiết bị.**

![Version](https://img.shields.io/badge/Version-3.9.5-be185d?style=for-the-badge)
![Release Date](https://img.shields.io/badge/Release-Dec%202026-6366f1?style=for-the-badge)
![Platform](https://img.shields.io/badge/Platform-Single--File%20%2B%20PWA-8b5cf6?style=for-the-badge)
![Vocabulary](https://img.shields.io/badge/Vocabulary-15%2C000%2B%20Words-ec4899?style=for-the-badge)

🌐 **[English Master Online — Trang Chủ & Phiên Bản Mới Nhất](https://thinhpdq.github.io/english_master/version)**

</div>

---

## ✨ Điểm Nổi Bật

| 📚 Kho Từ Vựng | 💾 Nền Tảng | 🔊 Động Cơ Âm Thanh | 🏆 Thi Thử & Bằng |
| :--- | :--- | :--- | :--- |
| **15,000+ Words** | **100% Offline** | **Dual Engine** | **Certificates** |
| 48 Bài IELTS + A1/A2/B1/B2 | Single-File HTML Bundle | PCM WAV & TTS Fallback | Cấp bằng chứng nhận động |

---

## 👥 Tác Giả & Phát Triển

| Vai Trò | Tên |
| :--- | :--- |
| 👤 **Author** | **Phan Đăng Quốc Thịnh** |
| ✨ **AI Assistant** | **Google Antigravity AI** |

---

## 📋 Nhật Ký Cập Nhật

### `3.9.5` — Cross-Platform Offline Voice & iPhone PWA *(12/2026)*
- 📲 **Cài đặt App trên iPhone / iPad (iOS PWA)**: Bổ sung thanh gợi ý & hướng dẫn trực quan từng bước đưa ứng dụng ra Màn hình chính để học Offline 100%.
- 🐧 **Phát âm Offline trên Linux**: Cho phép tải gói giọng đọc AI tự nhiên (1 lần) trong mục **⚙️ Giọng Đọc** để nghe phát âm ngay cả khi mất Internet.
- 🎙️ **Cải thiện Luyện Nói & Micro trên Laptop**: Hỗ trợ nhận diện giọng nói Offline khi cài PWA trên máy tính, tăng độ nhạy khi đọc từng từ đơn và hiển thị hiệu ứng Micro nhấp nháy rõ ràng hơn khi chờ thu âm.

### `3.9.0` — Platform Evolution: Dual-Target PWA & AppState Refactor *(12/2026)*
- 🧩 **Kiến trúc `window.AppState`**: Quy tụ hơn 35 biến trạng thái rời rạc (`nav`, `scores`, `vocab`, `timers`, `audio`, `features`, `mockExam`) về một namespace thống nhất kèm alias tương thích ngược 100%.
- 📱 **Dual-Target Build (Single-File Offline + PWA)**: Nâng cấp `build_single_file.py` vừa xuất tệp độc lập `english_master_3_9_0.html` (chạy trực tiếp `file://` qua USB/Zalo), vừa đồng bộ `manifest.json`, Service Worker `sw.js` (pre-cache toàn bộ 248 tệp dữ liệu) và gói `deploy/pwa/` để cài đặt ra màn hình chính trên iOS/Android.

### `3.8.0` — Content Depth: Daily Grammar, Reading Passage, IELTS Builder & IPA *(12/2026)*
- 💬 **Ngữ pháp Giao Tiếp Hàng Ngày (`data/grammar/daily_grammar.js`)**: 8 chủ điểm khẩu ngữ thực dụng × 7 bài tập tương tác, hoàn thiện 8/8 trình độ đều có lộ trình Ngữ pháp và đồng bộ qua Import/Export.
- 📖 **Thẻ chuyên đề Đọc Hiểu (`📖 Đọc Hiểu` — chỉ hiển thị ở A2/B1/B2/IELTS)**: 16 đoạn văn đọc hiểu đúng theo trình độ đang chọn, kèm 64 câu hỏi MCQ & True/False/Not Given, đọc mẫu TTS và bôi sáng trực tiếp câu dẫn chứng.
- 🏛️ **Thẻ chuyên đề IELTS Writing (`🏛️ IELTS Writing` — chỉ hiển thị ở trình độ IELTS)**: Hỗ trợ ghép khung câu Task 1/Task 2 kết nối trực tiếp kho cụm từ học thuật (`ielts_part39–44`), bộ đếm từ mục tiêu và checklist tự kiểm tra 4 tiêu chí.
- 🔤 **Thẻ chuyên đề Phát Âm IPA (`🔤 Phát Âm IPA`)**: Bảng 44 âm IPA tương tác lọc từ thực tế theo đúng trình độ đang chọn, kết hợp luyện phân biệt 24 cặp âm tối thiểu (Minimal Pairs) phân tầng theo trình độ.

### `3.7.0` — Daily Habits, Custom Decks & Per-Level Lists *(12/2026)*
- 🎯 **Mục tiêu học hằng ngày (`em_daily_goal`)**: Theo dõi số từ/câu & số phút học mỗi ngày bằng thanh tiến độ trực quan ngay dưới bảng điểm và tùy chỉnh mục tiêu cá nhân.
- 🗓️ **Heatmap Học Tập 90 ngày**: Lịch nhiệt trực quan ngay trong `📊 Theo Dõi Học Tập` (tự thích ứng cả **6 Themes**), lưu lịch sử tối đa 90 ngày.
- 🃏 **Bộ Thẻ Tự Tạo (`em_custom_decks`) & 📝 Ghi Chú Mẹo Nhớ (`em_word_notes`)**: Tự tạo bộ từ cá nhân bằng cách dán nhanh danh sách hoặc thêm trực tiếp từ thẻ đang học; ghi chú mẹo nhớ cá nhân hiển thị ngay mặt sau thẻ.
- 🗂️ **Tách danh sách Yêu Thích & Chưa Thuộc theo từng trình độ (`em_<Level>_*`)**: Tự động di chuyển (Auto-Migration) dữ liệu cũ không mất từ, đồng thời giữ tương thích ngược 100% khi nhập file backup cũ qua Import/Export.

### `3.6.0` — True SRS & Deep Listening (Dictation + Shadowing) *(12/2026)*
- 🧠 **Lặp lại ngắt quãng chuẩn SM-2 (True SRS)**: 4 mức đánh giá trí nhớ (**Chưa nhớ / Khó nhớ / Đã nhớ / Quá dễ**) với lịch ôn động (`em_srs_<Level>`), nhãn mức nhớ trên thẻ, phím tắt `1`–`4` & bộ lọc **🔔 Đến Hạn**.
- 🎧 **Nghe sâu 3 chế độ (Deep Listening)**: Bổ sung **✍️ Nghe Chép Câu (Dictation)** so khớp từng từ sai/thiếu trực quan kèm gợi ý và **🎙️ Nhại Âm (Shadowing)** ghi âm giọng nói qua Microphone, vẽ sóng âm trực tiếp & phát đối chiếu Audio mẫu.
- 💾 **Đồng bộ Dữ Liệu SRS**: Hỗ trợ sao lưu, kiểm tra và hợp nhất thông minh (Smart Merge) lịch sử SRS theo từng trình độ.

### `3.5.5` — Flashcard UX, Keyboard Shortcuts & Code Hygiene *(12/2026)*
- 🔁 **Thẻ học ngược (Việt → Anh)**: Luyện nhớ chủ động (Active Recall), đảo mặt trước/sau và tự động ẩn nút phát âm mặt trước cho đến khi kiểm tra.
- ▶️ **Chế độ Tự động học (Auto-Play)**: Tự phát âm, lật thẻ, đọc câu mẫu và chuyển thẻ kế tiếp rảnh tay (tự dừng khi chuyển tab/chế độ).
- ⌨️ **Phím tắt bàn phím toàn diện**: Hỗ trợ lật thẻ (`Space`), chuyển thẻ (`←`/`→`), nghe lại (`R`/`E`/`S`), đánh dấu (`1`/`2`), yêu thích (`F`), chọn đáp án Quiz/Ngữ pháp (`1`–`4`) và đóng modal (`Esc`).
- 🧹 **Dọn dẹp các hàm JS trùng tên** trong mã nguồn & nâng cấp bộ kiểm tra build tự động.

### `3.5.4` — Enhance application with advanced features *(12/2026)*
- 🎨 Mở rộng tùy chỉnh Giao diện (Themes) với 6 bộ màu sắc mới: **Sky** (Xanh da trời), **Emerald** (Xanh ngọc lục bảo), **Violet** (Tím mộng mơ), **Rose** (Hồng quyến rũ), **Midnight** (Tối huyền bí), **Amber** (Vàng hổ phách).
- 💾 Import/Export dữ liệu ứng dụng: Sao lưu & khôi phục dữ liệu theo từng nhóm hoặc tất cả.
- ✨ Bổ sung và tối ưu hóa các tính năng nâng cao giúp cải thiện hiệu suất ứng dụng.

### `3.5.3` — Grammar Module & Irregular Verb Lookup *(11/2026)*
- ⚡ **Tra cứu Động từ Bất quy tắc**: Gõ bất kỳ động từ bất quy tắc nào vào ô tìm kiếm (ví dụ: `send`, `keep`, `buy`...) — hệ thống tự động hiển thị flashcard với đầy đủ nghĩa tiếng Việt, V1 → V2 → V3, câu ví dụ kèm bản dịch và phát âm. Hỗ trợ 160+ động từ phổ biến.
- 📐 **Module Học Ngữ Pháp**: Lộ trình học ngữ pháp theo nhiều cấp độ, gồm 3 bước: **Lý thuyết → Luyện tập sửa câu sai (7 câu/chủ điểm) → Kiểm tra**. Hệ thống tự động phát hiện và highlight đúng lỗi sai, đưa ra gợi ý có cấu trúc (lỗi ở đâu → tại sao sai → đáp án đúng) và chấp nhận linh hoạt nhiều cách diễn đạt đúng khác nhau.

### `3.5.2` — Enhance application with advanced features *(11/2026)*
- 📊 Tính năng **Theo Dõi Học Tập** giúp bạn dễ dàng nắm bắt tiến độ, thói quen học daily, phân tích chi tiết điểm mạnh - điểm yếu theo từng chủ đề và tự động gợi ý lộ trình cải thiện từ vựng lẫn ngữ pháp hiệu quả. Đồng thời hệ thống tự động dọn dẹp nhật ký sau 60 ngày hoặc cho phép bạn chủ động xóa dữ liệu bất cứ lúc nào.
- 🔖 **Ghi nhớ tiến độ**: Ứng dụng tự động lưu lại thẻ học bạn đang xem dở và hiển thị ngay khi bạn mở lại app, giúp bạn học tiếp không gián đoạn.
- 🛠️ Sửa một số lỗi.

### `3.5.1` — Enhance application with advanced features *(10/2026)*
- 🔍 Cho phép mở rộng tra cứu từ trên tất cả các trình độ.
- ⏱️ Cho phép cấu hình thời gian đếm ngược (`Timeout`).
- 🗣️ Hướng dẫn cài đặt giọng đọc chất lượng cao trên iPhone / iPad.
- ℹ️ Bổ sung phần Hướng Dẫn Kỹ Năng Thi. Tổ chức lại phần Bảng Kết Quả.
- 🛠️ Sửa một số lỗi.

### `3.5.0` — iOS Audio & UI Polish *(10/2026)*
- 🔊 Tối ưu động cơ phát âm thanh PCM WAV độc lập cho iPhone/iPad (iOS).
- ⏰ Bổ sung âm cảnh báo hết thời gian (`timeout`) đồng bộ cho Thi thử & Trắc nghiệm.
- ⚙️ Nâng cấp giao diện Cài đặt Giọng đọc gọn gàng, hiển thị chuẩn 1 dòng trên Mobile.
- ℹ️ Bổ sung Popup About hiển thị thông tin phiên bản & lịch sử cập nhật.

### `3.2.0` — IELTS Academic & AWL Expansion *(09/2026)*
- 📚 Mở rộng bộ dữ liệu IELTS Academic & Academic Word List (AWL) lên 48 Bài học (4,800 từ).
- ✅ Kiểm tra tính độc lập 100% không trùng lặp từ vựng trên toàn hệ thống.

### `3.0.0` — Multi-Level Mock Exam & Certificates *(08/2026)*
- 📝 Hệ thống Thi thử tự động theo trình độ (A2 Flyers • B1 PET • B2 First).
- 🏆 Cấp Bằng Chứng Nhận Động (Dynamic Certificate) hỗ trợ in ấn & lưu hình ảnh.

### `2.0.0` — Speech Recognition & IPA Voice Engine *(07/2026)*
- 🎙️ Tích hợp Web Speech API Luyện nói (Speaking) & Phiên âm IPA Anh-Anh chuẩn.
- 🔄 Hỗ trợ chuyển đổi giọng đọc hệ thống & Google TTS fallback.

### `1.0.0` — First Release *(06/2026)*
- 🚀 Hỗ trợ ôn tập và luyện thi trình độ A1 Movers (CEFR).

---

<div align="center">

<sub>© 2026 English Master. All rights reserved.</sub>

</div>
