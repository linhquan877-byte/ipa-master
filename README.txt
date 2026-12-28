IPA Master V0.2.8 — 697 Everyday Words & Sentences + No-Repeat Bag
==================================================================

ĐƯỜNG DẪN TRỰC TIẾP
- Tên miền đẹp:  https://ipa-master-vn.cloud.run/
- GitHub Pages:  https://linhquan877-byte.github.io/ipa-master/
- GitHub Repo:   https://github.com/linhquan877-byte/ipa-master

CẬP NHẬT MỚI Ở V0.2.8
1. Mở rộng kho luyện Nghe – Chép & Phản xạ từ 180 lên 697 mẫu thông dụng hằng ngày (0 trùng lặp):
   - Chủ đề mới "Từ & Cụm từ hằng ngày" (160 mẫu A1–B2: wake up, brush my teeth, running late, take a break, pay by card, keep in touch...).
   - Mở rộng 6 chủ đề câu giao tiếp: Hằng ngày (120), Câu phản xạ nhanh (100), Công việc & Học tập (80), Giao tiếp & Ý kiến (80), Ăn uống & Mua sắm (79), Du lịch & Đường phố (78).
   - Bảo toàn 100% 180 ID cũ để giữ nguyên dữ liệu học trước đây; nâng hạn mức lưu & đồng bộ đám mây câu đã đạt lên 800 mẫu.
2. Thuật toán chọn ngẫu nhiên không lặp bền vững (Persistent No-Repeat Bag):
   - Áp dụng cho cả bài tập Nghe – Chép (ipa-master-dt-seen) và nút "Từ ngẫu nhiên" ở tab Dịch (ipa-master-randword-seen).
   - Gỡ bỏ cơ chế chèn lặp 35% câu sai gây cảm giác lặp đi lặp lại; chỉ xoay vòng khi đã đi hết 100% bộ lọc hiện tại và giữ vùng đệm 15 mẫu gần nhất không lặp sát vòng.
   - Lưu lịch sử đã gặp qua localStorage nên tải lại trang vẫn tiếp tục đi tiếp các mẫu mới chưa gặp.
3. Tinh chỉnh UI & trải nghiệm:
   - Hiện số lượng mẫu ngay trên từng chủ đề lọc và hiển thị trực tiếp "Còn X/Y mới" trên thẻ câu hỏi.
   - Đổi nhãn thông minh sang "TỪ / CỤM TỪ TIẾNG VIỆT" cho chủ đề Từ & Cụm từ hằng ngày và tự ẩn Word Bank với từ đơn 1 chữ để tránh lộ đáp án.
   - Nâng Service Worker lên ipa-master-v0280-online (?build=0280).
