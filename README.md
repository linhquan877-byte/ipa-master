# IPA Master — Online Pro Edition V0.2.5

Ứng dụng web tự học **44 âm IPA tiếng Anh–Anh (UK)** cho người Việt: luyện **Nghe – Chép & Phản xạ câu Việt → Anh**, dịch từ/câu tự nhiên theo ngữ cảnh, **Video AI Studio** dùng Whisper Small/Distil-Small hỗ trợ WebGPU, nghe phát âm UK trực tiếp online và **đăng nhập Google đồng bộ đa thiết bị**.

- **Web Live (Tên miền đẹp):** https://ipa-master-vn.cloud.run/
- **Web Public (GitHub Pages):** https://linhquan877-byte.github.io/ipa-master/

## Tính năng mới nổi bật (V0.2.5)

- **Luyện Nghe – Chép & Phản xạ câu Việt → Anh (Dictation Trainer):**
  - Kho **180 câu giao tiếp chuẩn A1–B2** chia theo 6 chủ đề (`Giao tiếp hằng ngày`, `Công việc & Học tập`, `Du lịch & Chỉ đường`, `Ăn uống & Mua sắm`, `Hẹn hò & Kết nối`, `Câu phản xạ nhanh`) cùng 2 kho động: **Câu hay sai cần ôn** và **Câu từ lịch sử Dịch / Video AI**.
  - **2 chế độ học:** *Nghe – Chép (tự đọc)* và *Phản xạ dịch (tự nghĩ trước)*, hỗ trợ nghe Anh–Anh `1×`, nghe chậm `0.75×` và lặp `3 lượt` shadowing.
  - **3 tầng gợi ý thông minh:** Ngân hàng từ xáo trộn bấm ghép nhanh (bật/tắt), gợi ý khung chữ cái + mở dần từng từ còn thiếu, và thẻ từ khóa kèm phiên âm IPA.
  - **Chấm điểm từng từ (LCS diff):** Tự chuẩn hóa viết tắt (`I'm = I am`, `don't = do not`), chấp nhận nhiều cách diễn đạt đúng, tô màu xanh/đỏ/vàng từng từ, bấm vào từng từ để tra IPA + nghe UK ngay tại chỗ và đồng bộ danh sách câu đã đạt / hay sai lên tài khoản Google.
- **Nâng cấp Dịch Từ & Câu tự nhiên (Dual-endpoint Neural MT):**
  - Kết hợp dịch Neural hiện đại (ưu tiên `clients5.google.com` + dự phòng `gtx`) chuẩn hóa dấu tiếng Việt NFC, hiển thị **Nghĩa thông dụng nhất** theo tần suất thực tế, ghép định nghĩa sạch từ Wiktionary tiếng Việt và đề xuất **Cách diễn đạt tự nhiên khác**.
  - Có nút **Luyện nghe-chép** 1 chạm để đưa ngay câu vừa dịch sang bài luyện nghe – viết.
- **Nâng cấp Video AI Studio Pro:**
  - Nâng mô hình mặc định lên **Whisper Small (`onnx-community/whisper-small.en`, ~240MB)** cùng 3 tùy chọn **Distil-Small (~170MB)**, **Whisper Base (~75MB)** và **Whisper Tiny (~40MB)**; tự động tận dụng tăng tốc **WebGPU** (fallback **WASM** an toàn).
  - Tiền xử lý âm thanh bằng bộ lọc thông cao 80 Hz + chuẩn hóa âm lượng RMS/Peak, lọc lỗi lặp vô hạn (anti-hallucination) và nối câu mượt theo dấu câu.
  - Dịch phụ đề theo cụm ngữ cảnh liên hoàn, **sửa trực tiếp câu thoại (`✎ Sửa` + tự dịch lại)**, **tra từ trong ngữ cảnh câu thoại (`NGỮ CẢNH TRONG CÂU NÀY`)**, và 1 chạm chuyển phụ đề sang **Luyện nghe-chép**.

## Nền tảng cốt lõi được duy trì

- **44 bài học IPA chuẩn Anh–Anh:** 350 lượt từ mẫu, 132 câu luyện, 44 sơ đồ khẩu hình & bảng cấu âm, 9 chuyên đề ứng dụng, 12 bài luyện âm IPA và 159 cặp từ tối thiểu luyện nghe.
- **Đăng nhập Google & Đồng bộ đa thiết bị thời gian thực:** Tự động gộp & đồng bộ tiến độ 44 âm, điểm kiểm tra, lịch ôn 1/3/7/14/30 ngày, tiến độ luyện câu nghe-chép và từ đã tra; vẫn giữ nguyên xuất/khôi phục JSON thủ công.

## Cài đặt thành App (PWA)

Mở link web công khai trên trình duyệt:
- **Android (Chrome):** Bấm menu `⋮` → **Cài đặt ứng dụng** (hoặc **Thêm vào màn hình chính**).
- **iPhone / iPad (Safari):** Bấm nút **Chia sẻ** → **Thêm vào màn hình chính**.
- **Windows / macOS (Chrome / Edge):** Bấm biểu tượng **Cài đặt** ngay cuối thanh địa chỉ.
