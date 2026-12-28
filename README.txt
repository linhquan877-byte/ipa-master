IPA Master V0.2.4 — Online & Cloud Sync Edition
===============================================

ĐƯỜNG DẪN TRỰC TIẾP
- Google Cloud Run: https://ipa-master-rhtch7ur2a-as.a.run.app/
- GitHub Pages:     https://linhquan877-byte.github.io/ipa-master/
- GitHub Repo:      https://github.com/linhquan877-byte/ipa-master

CẬP NHẬT MỚI Ở V0.2.4 (ĐĂNG NHẬP GOOGLE & ĐỒNG BỘ ĐA THIẾT BỊ)
- **Đăng nhập Google (Firebase Auth) & Đồng bộ đám mây thời gian thực (Firestore Enterprise `ipa-master-db`, vùng `asia-southeast1`):**
  - Bấm nút **Đăng nhập** trên góc phải header (hoặc trong tab **Tiến độ**) để đăng nhập bằng tài khoản Google qua cửa sổ popup an toàn.
  - Tự động gộp thông minh tiến độ hiện có trên máy với dữ liệu đám mây, sau đó tự động đồng bộ thời gian thực 2 chiều giữa điện thoại và máy tính: 44 âm đã học, điểm bài kiểm tra, lịch ôn 1/3/7/14/30 ngày, năng lực theo âm, tốc độ nghe và danh sách từ vựng đã tra (tối đa 200 từ).
  - Bảo mật dữ liệu riêng tư theo từng tài khoản (`firestore.rules` đạt 5/5 điểm kiểm định độc lập — chỉ chủ tài khoản mới đọc/ghi được bản ghi của chính mình).
  - Không ép đăng nhập khi mới vào web: người học vẫn dùng đầy đủ mọi tính năng như bình thường và có thể bật đồng bộ đám mây bất cứ lúc nào.
- **Tương thích song song Cloud Run & GitHub Pages / Netlify Drop:**
  - Chạy trực tiếp trên Google Cloud Run qua máy chủ Node.js tĩnh nhẹ ([server.js], không cần build) và đồng thời chạy 100% static trên GitHub Pages / Netlify Drop (`index.html`, `cloud-sync.js`, `firebase-applet-config.json`, `sw.js`, `manifest.webmanifest`, icon).
  - Service Worker nâng cấp lên `ipa-master-v0240-online` (`?build=0240`, ưu tiên tải mới `cloud-sync.js` và `firebase-applet-config.json`).
  - Bảo toàn trọn vẹn dữ liệu cục bộ cũ (`ipa-master-v01`, `ipa-master-voice-v017`, `ipa-master-dict-cache-v1`, `ipa-master-trans-cache-v1`) và kho tự ghi âm giọng nói (`recordings` trong IndexedDB `ipa-human-audio-v1`).

CÁC TÍNH NĂNG ĐƯỢC GIỮ NGUYÊN TỪ V0.2.3 / V0.2.2
- Phát âm thanh UK Online-First trực tiếp (Wikimedia Commons UK + Free Dictionary + luồng UK/VI online), mở khóa 100% 159 cặp từ tối thiểu luyện nghe.
- 44 âm IPA, 350 lượt từ mẫu, 132 câu luyện, 9 chuyên đề ứng dụng, 12 chế độ luyện tập.
- Tab Dịch gồm Từ & Câu (Anh ⇄ Việt, tra IPA 3 tầng theo từ loại) và Video AI (Whisper in-browser WASM, phụ đề song ngữ, lặp shadowing, tra IPA từng từ).
- Ghi âm tối đa 60 giây lưu cục bộ; sao lưu/khôi phục thủ công bằng JSON.
