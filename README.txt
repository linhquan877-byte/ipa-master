IPA Master V0.2.6 — Clean & Polished Edition
============================================

ĐƯỜNG DẪN TRỰC TIẾP
- Tên miền đẹp:  https://ipa-master-vn.cloud.run/
- GitHub Pages:  https://linhquan877-byte.github.io/ipa-master/
- GitHub Repo:   https://github.com/linhquan877-byte/ipa-master

CẬP NHẬT MỚI Ở V0.2.6 (VÁ LỖI LỘ ĐÁP ÁN & TINH GỌN TOÀN BỘ GIAO DIỆN)
1. Vá lỗi lộ đáp án phần Nghe phân biệt (Minimal Pairs & Nghe chọn IPA):
   - Xóa hoàn toàn dòng "Đang phát trực tiếp “từ”…" vốn làm lộ đáp án khi người học bấm Nghe âm thanh.
   - Trạng thái nghe hiển thị tối giản: "Bấm “Nghe âm thanh” để mở khóa đáp án." -> "Đang phát âm thanh…" -> "✓ Đã nghe xong. Hãy chọn đáp án."
   - Giữ nút "Nghe lại" luôn bật sau khi chọn đáp án để người học nghe đối chiếu lại ngay.

2. Loại bỏ toàn bộ nhãn & thông báo rườm rà trên toàn web:
   - Bỏ hoàn toàn các dòng lặp "Phát trực tiếp giọng Anh–Anh (UK) online", "Đang phát trực tiếp · ...", "Đã phát xong · ...", "Đang đọc (dự phòng) · ..." trên mọi trang.
   - Bỏ nhãn "🇬🇧 UK Online" dư thừa trên thanh tiêu đề để giao diện thoáng gọn.
   - Gỡ các nhãn nguồn kỹ thuật ("Từ điển tổng hợp hiện đại", "Đã lưu cache", "Dịch tự nhiên theo ngữ cảnh") trên thẻ kết quả Dịch.
   - Gỡ các đoạn ghi chú/miễn trừ dài dòng ở Bảng IPA, Bài học, Lộ trình, Tiến độ và bỏ khối trùng lặp ở cuối trang Luyện tập.
   - Bổ sung thống kê số câu nghe–chép đã đạt trong trang Tiến độ.

3. Dọn sạch mã thừa & bảo toàn dữ liệu:
   - Xóa các hàm cũ không còn gọi (playSource, audioUI) và nâng Service Worker lên ipa-master-v0260-online (?build=0260).
   - Giữ nguyên 100% dữ liệu người dùng cũ (localStorage, IndexedDB, đồng bộ tài khoản Google).
