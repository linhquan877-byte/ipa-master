IPA Master V0.2.3 — Online Edition
==================================

TRIỂN KHAI (NETLIFY DROP / WEB TĨNH)
1. Giải nén ZIP. Kéo thả toàn bộ thư mục chứa `index.html`, `sw.js`, `manifest.webmanifest`, `_headers`, `icon-192.png`, `icon-512.png` lên Netlify Drop (hoặc host web tĩnh bất kỳ).
2. Nếu nâng cấp từ V0.2.0 / V0.2.1 / V0.2.2, deploy lên đúng site/domain cũ để giữ trọn bộ tiến độ (`ipa-master-v01`), cài đặt tốc độ/giọng đọc (`ipa-master-voice-v017`), bản tự ghi âm của người học (`recordings` trong IndexedDB `ipa-human-audio-v1`) và cache từ điển/câu dịch (`ipa-master-dict-cache-v1`, `ipa-master-trans-cache-v1`).
3. Mở URL HTTPS trong Chrome/Edge/Safari. Tải lại trang sau khi Service Worker mới (`v0230`) đã kích hoạt. Có thể cài PWA lên màn hình chính.
4. 100% static frontend (HTML/CSS/JS thuần): không cần backend, không cần API key, không cần bước build.

CẬP NHẬT MỚI Ở V0.2.3 (ONLINE-FIRST DIRECT AUDIO)
- **Kiến trúc âm thanh Online-First phát trực tiếp (không còn tải gói audio offline):**
  1. Khi nghe **từ đơn**, ứng dụng tìm song song bản thu người thật Anh–Anh (UK) từ **Wikimedia Commons UK** và **Free Dictionary API**, nếu từ đó không có bản thu sẵn sẽ tự động phát **giọng Anh–Anh online (UK)** trực tiếp — không cần tải gói từ vựng về máy, không chiếm dung lượng IndexedDB.
  2. Khi nghe **câu luyện, hướng dẫn khẩu hình, bản dịch tiếng Anh / tiếng Việt**, ứng dụng phát trực tiếp luồng âm thanh online (`en-GB` / `vi`) theo đúng tốc độ người học chọn (`60%–110%`), tự động chia đoạn gọn cho câu dài.
  3. Dùng cache URL nhẹ ngay trong RAM theo phiên (`onlineAudioCache`) để nghe lại cùng một từ tức thì; chỉ dự phòng giọng thiết bị (Web Speech API) khi người dùng thực sự mất mạng.
- **Mở khóa 100% chế độ Luyện nghe (159 cặp từ tối thiểu):**
  - Chế độ **Nghe phân biệt** và **Nghe chọn IPA** nay chạy trực tiếp qua luồng âm thanh UK online (`streamWordAudio`), hoạt động mượt trên mọi trình duyệt và điện thoại ngay khi có mạng — không còn bị khóa chờ tải gói âm thanh offline hay cài gói giọng hệ điều hành.
- **Tinh gọn giao diện Header & Ngăn cài đặt `Âm thanh`:**
  - Gỡ bỏ hoàn toàn thanh `Âm thanh & cài đặt` cồng kềnh ở đầu trang, các nút tải từ vựng offline, nhập file audio thủ công và nhãn `Offline` rườm rà trong bài học.
  - Thay bằng cụm pill gọn ở góc phải header (`🇬🇧 UK Online` · `X/44 âm` · nút `Âm thanh`) mở ngăn điều chỉnh nhanh tốc độ đọc, nút nghe thử trực tiếp giọng UK / Tiếng Việt và mục dự phòng khi mất mạng. Đóng/mở ngăn `Âm thanh` giữ nguyên trạng thái trình phát Video AI mà không làm tải lại video.
- **Service Worker & Bảo toàn dữ liệu cũ:**
  - Nâng cấp Service Worker lên `ipa-master-v0230-online` (`?build=0230`, `Online Edition V0.2.3`).
  - Giữ nguyên IndexedDB `ipa-human-audio-v1` (objectStore `clips` & `recordings`) để tính năng **tự ghi âm giọng nói** (tối đa 60 giây) và các bản thu tự ghi cũ của người dùng vẫn hoạt động trọn vẹn.

CÁC TÍNH NĂNG ĐƯỢC GIỮ NGUYÊN TỪ V0.2.2 / V0.2.1 / V0.2.0
- 44 âm IPA Anh–Anh truyền thống; 350 lượt từ mẫu, 132 câu luyện; 159 cặp từ tối thiểu; 44 sơ đồ cấu âm và bảng cấu âm.
- 9 chuyên đề ứng dụng và 12 chế độ luyện tập theo kỹ năng, lịch ôn tập 1/3/7/14/30 ngày.
- Giao diện Studio 5 tab (`Trang chủ · Bảng IPA · Dịch · Luyện tập · Tiến độ`), tương thích tốt Desktop 1280×800 và Mobile 360×800.
- Tab **Dịch** gồm 2 chế độ:
  - **Từ & Câu (Anh ⇄ Việt):** tra IPA 3 tầng theo từ loại (Free Dictionary → Wiktionary VI → MyMemory ngữ cảnh), dịch câu song ngữ hai chiều kèm chip tra IPA từng từ, kho ~2.245 từ ngẫu nhiên A1–B2.
  - **Video AI:** chạy **Whisper AI** ngay trên trình duyệt (Web Worker / WASM, không tải video lên máy chủ), tự tách lời thoại & dịch song ngữ, hỗ trợ nạp/xuất `.srt`/`.vtt`, phụ đề chạy đồng bộ, lặp câu shadowing (`↻ Lặp`) và bấm trực tiếp vào từ để tra IPA.
- Ghi âm tối đa 60 giây lưu cục bộ bằng IndexedDB; xuất/khôi phục tiến độ bằng JSON.

THAM KHẢO & NGUỒN MỞ
- British Council: https://learnenglish.britishcouncil.org/apps/learnenglish-sounds-right
- Cambridge Dictionary: https://dictionary.cambridge.org/pronunciation/
- Wikimedia Commons UK: https://commons.wikimedia.org/wiki/Category:British_English_pronunciation
- Free Dictionary API: https://dictionaryapi.dev/
- Wiktionary tiếng Việt: https://vi.wiktionary.org/
- MyMemory Translation API: https://mymemory.translated.net/
- Transformers.js (Whisper in-browser): https://huggingface.co/docs/transformers.js
