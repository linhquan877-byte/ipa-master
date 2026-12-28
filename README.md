# IPA Master — Online Pro Edition V0.2.6

Ứng dụng web tự học **44 âm IPA tiếng Anh–Anh (UK)** cho người Việt: giao diện gọn gàng tối giản, luyện **Nghe – Chép & Phản xạ câu Việt → Anh**, **Nghe phân biệt cặp tối thiểu**, dịch từ/câu tự nhiên theo ngữ cảnh, **Video AI Studio** (Whisper Small/Distil-Small hỗ trợ WebGPU) và **đăng nhập Google đồng bộ đa thiết bị**.

- **Web Live (Tên miền đẹp):** https://ipa-master-vn.cloud.run/
- **Web Public (GitHub Pages):** https://linhquan877-byte.github.io/ipa-master/

## Cập nhật nổi bật ở V0.2.6

- **Vá triệt để lỗi lộ đáp án trong Nghe phân biệt (`Nghe phân biệt` & `Nghe chọn IPA`):** Khi bấm *Nghe âm thanh*, ứng dụng tuyệt đối không hiển thị từ đang phát hay nguồn phát, chỉ hiện trạng thái gọn (`Đang phát âm thanh…` → `✓ Đã nghe xong. Hãy chọn đáp án.`) và giữ nút **Nghe lại** sau khi chọn đáp án để đối chiếu tai nghe.
- **Lọc bỏ toàn bộ thông báo & nhãn thừa trên giao diện:** Gỡ bỏ toàn bộ dòng lặp *"Phát trực tiếp giọng Anh–Anh (UK) online"*, thẻ `🇬🇧 UK Online` trên thanh tiêu đề, các dòng trạng thái phát âm rườm rà, các nhãn kỹ thuật nguồn từ điển/cache, các đoạn chú thích miễn trừ trùng lặp và mục trùng ở cuối trang Luyện tập.
- **Dọn sạch mã thừa & nâng trải nghiệm:** Loại bỏ hàm phát âm thanh cũ không còn dùng, hiển thị tiến độ câu nghe–chép đã đạt ngay trong trang **Tiến độ**, nâng cấp Service Worker lên `V0.2.6`.

## Bộ tính năng cốt lõi

- **44 bài học IPA & 9 chuyên đề ứng dụng:** 350 lượt từ mẫu, 132 câu luyện, 44 sơ đồ khẩu hình & bảng cấu âm, ghi âm tự nghe lại, 12 bài luyện âm IPA và 159 cặp từ tối thiểu.
- **Luyện Nghe – Chép & Phản xạ câu Việt → Anh:** 180 câu giao tiếp A1–B2 + kho động (*Câu hay sai cần ôn*, *Từ lịch sử Dịch / Video AI*), 2 chế độ học, nghe `1×` / chậm `0.75×` / lặp `3 lượt`, 3 tầng gợi ý từ, chấm từng chữ chuẩn hóa viết tắt và tra IPA ngay tại chỗ.
- **Studio Dịch & Video AI Pro:** Dịch Neural tự nhiên hai chiều Anh ⇄ Việt kèm nghĩa thông dụng nhất & cách diễn đạt thay thế; Video AI chạy Whisper Small/Distil-Small/Base/Tiny ngay trên trình duyệt (tự tăng tốc WebGPU), sửa thoại trực tiếp, tra từ theo ngữ cảnh câu và chuyển thẳng sang luyện nghe–chép.
- **Đăng nhập Google & Đồng bộ đa thiết bị:** Tự động gộp và đồng bộ tiến độ giữa điện thoại và máy tính, kèm sao lưu/khôi phục JSON thủ công.
