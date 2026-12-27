# IPA Master — Online Edition V0.2.3

Ứng dụng web tự học **44 âm IPA tiếng Anh–Anh (UK)** cho người Việt: nghe phát âm UK trực tiếp online, dịch song ngữ Anh ⇄ Việt theo từ loại, và tách lời phụ đề song ngữ từ video ngay trên trình duyệt bằng Whisper AI.

- **Web Public (GitHub Pages):** https://linhquan877-byte.github.io/ipa-master/
- **Kiến trúc:** 100% static frontend (HTML/CSS/JS thuần) — không backend, không API key, không bước build.

## Tính năng chính

- **44 bài học IPA chuẩn Anh–Anh:** 350 lượt từ mẫu, 132 câu luyện, 44 sơ đồ khẩu hình & bảng cấu âm, 9 chuyên đề ứng dụng.
- **Âm thanh UK Online-First:** Ưu tiên bản thu người thật UK (Wikimedia Commons / Free Dictionary), tự động phát trực tiếp giọng Anh–Anh / Tiếng Việt online, tùy chỉnh tốc độ 60%–110%, không cần tải gói âm thanh offline.
- **12 chế độ luyện tập & lịch ôn tập:** Mở khóa toàn bộ 159 cặp từ tối thiểu (Nghe phân biệt, Nghe chọn IPA), lịch ôn tập 1/3/7/14/30 ngày, tự ghi âm giọng nói tối đa 60 giây lưu cục bộ.
- **Studio Dịch song ngữ (`Từ & Câu`):** Tra IPA 3 tầng theo từ loại (Free Dictionary → Wiktionary VI → MyMemory ngữ cảnh), dịch câu song ngữ hai chiều Anh ⇄ Việt và kho ~2.245 từ ngẫu nhiên A1–B2.
- **Video AI Studio:** Nhận diện lời nói tiếng Anh từ video/audio ngay trên trình duyệt bằng Whisper AI (WASM Web Worker, không tải video lên máy chủ), dịch phụ đề song ngữ, hỗ trợ nạp/xuất `.srt`/`.vtt`, lặp câu shadowing và bấm vào từng từ để tra IPA.

## Cài đặt thành App (PWA)

Mở link web công khai trên trình duyệt:
- **Android (Chrome):** Bấm menu `⋮` → **Cài đặt ứng dụng** (hoặc **Thêm vào màn hình chính**).
- **iPhone / iPad (Safari):** Bấm nút **Chia sẻ** → **Thêm vào màn hình chính**.
- **Windows / macOS (Chrome / Edge):** Bấm biểu tượng **Cài đặt** ngay cuối thanh địa chỉ.
