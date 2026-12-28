IPA Master V0.2.5 — Online Pro Edition
======================================

ĐƯỜNG DẪN TRỰC TIẾP
- Tên miền đẹp:  https://ipa-master-vn.cloud.run/
- GitHub Pages:  https://linhquan877-byte.github.io/ipa-master/
- GitHub Repo:   https://github.com/linhquan877-byte/ipa-master

CẬP NHẬT MỚI Ở V0.2.5 (LUYỆN NGHE-CHÉP CÂU + DỊCH TỰ NHIÊN + VIDEO AI PRO)
1. Luyện Nghe – Chép & Phản xạ câu Việt → Anh (tab Luyện tập):
   - Kho 180 câu giao tiếp A1–B2 (dictation-bank.js) theo 6 chủ đề + 2 kho động ("Câu hay sai cần ôn", "Từ lịch sử Dịch / Video AI").
   - 2 chế độ: Nghe – Chép (tự đọc Anh–Anh) & Phản xạ dịch (tự nghĩ trước).
   - Hỗ trợ nghe chuẩn 1x, nghe chậm 0.75x và nhắc lại 3 lượt (shadowing).
   - 3 tầng gợi ý: Ngân hàng từ xáo trộn bấm ghép nhanh (bật/tắt), gợi ý khung chữ cái + mở thêm từng từ còn thiếu, và từ khóa IPA.
   - Chấm điểm từng từ bằng thuật toán LCS diff: chuẩn hóa viết tắt (I'm = I am, don't = do not...), chấp nhận nhiều cách diễn đạt đúng, hiển thị xanh/đỏ/vàng, bấm vào từng từ để tra IPA + nghe UK ngay tại chỗ.
   - Tiến độ câu đã đạt và câu hay sai tự động đồng bộ đa thiết bị khi đăng nhập Google (tương thích 100% schema đám mây hiện có).

2. Nâng cấp Dịch Từ & Câu tự nhiên (tab Dịch → Từ & Câu):
   - Dual-endpoint Neural MT (clients5.google.com ưu tiên + translate.googleapis.com dự phòng + MyMemory khẩn cấp), chuẩn hóa Unicode NFC tiếng Việt.
   - Tra từ kết hợp Nghĩa thông dụng nhất (theo tần suất hiện đại) + định nghĩa chuẩn theo từ loại từ Wiktionary tiếng Việt + ví dụ thực tế dịch tự nhiên.
   - Dịch câu hiển thị thêm "Cách diễn đạt tự nhiên khác" và nút 1 chạm "Luyện nghe-chép".

3. Nâng cấp Video AI Studio Pro (tab Dịch → Video AI):
   - Nâng mô hình nhận diện mặc định lên Whisper Small (onnx-community/whisper-small.en, ~240MB), bổ sung Distil-Small (~170MB), Whisper Base (~75MB), Whisper Tiny (~40MB).
   - Tự động nhận diện & tăng tốc WebGPU (fp16/q4) trên thiết bị hỗ trợ, tự fallback WASM (q8) mượt mà.
   - Tiền xử lý âm thanh 16kHz với bộ lọc thông cao 80Hz + chuẩn hóa biên độ RMS/Peak; chống lỗi lặp vô hạn (anti-hallucination) và ghép câu mượt theo dấu câu.
   - Dịch phụ đề theo cụm ngữ cảnh liên hoàn ([0] ... [1] ...), sửa trực tiếp câu thoại (✎ Sửa + tự dịch lại), tra từ kèm khung "NGỮ CẢNH TRONG CÂU NÀY" và nút 1 chạm đưa phụ đề sang Luyện nghe-chép.

4. Hạ tầng & tương thích:
   - Service Worker nâng cấp lên ipa-master-v0250-online (?build=0250), precache dictation-bank.js.
   - Bảo toàn 100% dữ liệu cũ: localStorage (ipa-master-v01, ipa-master-voice-v017, ipa-master-dict-cache-v1, ipa-master-trans-cache-v1) và IndexedDB ipa-human-audio-v1.
