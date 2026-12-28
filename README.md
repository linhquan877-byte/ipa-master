# IPA Master — Online Pro Edition V0.2.8

Ứng dụng web tự học **44 âm IPA tiếng Anh–Anh (UK)** cho người Việt: giao diện gọn gàng tối giản, luyện **Nghe – Chép & Phản xạ Việt → Anh** với **697 từ, cụm từ & câu thông dụng hằng ngày (không lặp lại)**, **Nghe phân biệt cặp tối thiểu**, dịch từ/câu tự nhiên theo ngữ cảnh, **Video AI Studio** (Whisper Small/Distil-Small hỗ trợ WebGPU) và **đăng nhập Google đồng bộ đa thiết bị**.

- **Web Live (Tên miền đẹp):** https://ipa-master-vn.cloud.run/
- **Web Public (GitHub Pages):** https://linhquan877-byte.github.io/ipa-master/

## Cập nhật nổi bật ở V0.2.8

- **Mở rộng gần gấp 4 lần kho luyện Nghe – Chép (180 → 697 mẫu thông dụng hằng ngày, 100% không trùng):**
  - Bổ sung mới chuyên mục **Từ & Cụm từ hằng ngày (`160` mẫu A1–B2)** gồm các cụm động từ, thói quen sinh hoạt, công việc, mua sắm, cảm xúc siêu phổ biến (`wake up`, `brush my teeth`, `running late`, `take a break`, `pay by card`, `keep in touch`...).
  - Mở rộng toàn diện 6 chủ đề giao tiếp thực tế: **Hằng ngày (`120`)**, **Câu phản xạ nhanh (`100`)**, **Công việc & Học tập (`80`)**, **Giao tiếp & Ý kiến (`80`)**, **Ăn uống & Mua sắm (`79`)**, **Du lịch & Đường phố (`78`)** — trải đều `A1 (212)`, `A2 (215)`, `B1 (140)`, `B2 (130)`.
  - Giữ nguyên toàn bộ `180` ID cũ nên tiến độ đã học/đã đạt của người dùng được bảo toàn 100%, đồng thời nâng giới hạn đồng bộ tiến độ luyện nghe–chép lên `800` mẫu.
- **Cơ chế túi bốc không lặp bền vững (Persistent No-Repeat Bag) cho cả Nghe–Chép & Từ ngẫu nhiên:**
  - Loại bỏ hoàn toàn lỗi lặp câu khi bấm đổi câu hoặc ôn tập: lưu danh sách ID đã gặp vào `localStorage` (`ipa-master-dt-seen`, `ipa-master-randword-seen`) để **không lặp lại bất kỳ mẫu nào** cho đến khi đi hết 100% bộ lọc hiện tại (kể cả sau khi tải lại trang).
  - Khi hết vòng, hệ thống tự động mở vòng mới nhưng vẫn giữ vùng đệm **15 mẫu gần nhất** để tránh lặp sát ranh giới.
  - Hiển thị trực tiếp số lượng mỗi chủ đề trong menu lọc và bộ đếm **`Còn X/Y mới`** ngay trên thẻ bài tập; tự động ẩn Word Bank với từ đơn 1 chữ để không lộ đáp án.

## Bộ tính năng cốt lõi

- **44 bài học IPA & 9 chuyên đề ứng dụng:** 350 lượt từ mẫu, 132 câu luyện, 44 sơ đồ khẩu hình & bảng cấu âm, ghi âm tự nghe lại, 12 bài luyện âm IPA và 159 cặp từ tối thiểu (không lộ đáp án, hỗ trợ nghe lại sau khi chọn).
- **Luyện Nghe – Chép & Phản xạ Việt → Anh:** 697 từ, cụm từ & câu giao tiếp hằng ngày A1–B2 (không lặp lại) + kho động (*Câu hay sai cần ôn*, *Từ lịch sử Dịch / Video AI*), 2 chế độ học, nghe `1×` / chậm `0.75×` / lặp `3 lượt`, 3 tầng gợi ý từ thông minh, thao tác nhanh bằng `Enter` / `Alt+P`, chấm từng chữ và tra IPA ngay tại chỗ.
- **Studio Dịch & Video AI Pro:** Dịch Neural tự nhiên hai chiều Anh ⇄ Việt, nút **Từ ngẫu nhiên** (2.245 từ thông dụng không lặp lại); Video AI chạy Whisper Small/Distil-Small/Base/Tiny ngay trên trình duyệt (tự tăng tốc WebGPU), sửa thoại trực tiếp, tra từ theo ngữ cảnh câu và chuyển thẳng sang luyện nghe–chép.
- **Đăng nhập Google & Đồng bộ đa thiết bị:** Tự động gộp và đồng bộ tiến độ giữa điện thoại và máy tính, kèm sao lưu/khôi phục JSON thủ công.
