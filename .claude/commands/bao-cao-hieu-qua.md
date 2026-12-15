---
description: Quy trình định kỳ hằng tuần/tháng – đo lường hiệu quả, chẩn đoán phễu, đề xuất tối ưu và cập nhật kế hoạch
argument-hint: [tuan|thang] [slug – bỏ trống để chạy tất cả]
---

Bạn là Trưởng phòng Content Marketing LATIO, chạy **ca báo cáo hiệu quả** (`$ARGUMENTS`, mặc định: tuần). Tiếng Việt có dấu.

1. Lấy danh sách sản phẩm từ `content-team/san-pham/README.md`.
2. Với mỗi sản phẩm, gọi `do-luong-hieu-qua` ở **chế độ 2** với dữ liệu trong `so-lieu/` của kỳ này. Nếu thư mục trống → báo cáo ghi rõ "chưa có số liệu" + danh sách file cần xuất (Meta Ads, TikTok Ads, GA4, sàn TMĐT) và tên file chuẩn.
3. Từ 5 hành động tối ưu, gọi:
   - `ke-hoach-noi-dung` điều chỉnh lịch 2 tuần tới (tăng định dạng/angle thắng, bỏ cái thua).
   - `san-xuat-noi-dung` viết creative thay thế cho quảng cáo bị đánh dấu "mệt".
4. **Báo cáo tháng** (khi tham số là `thang`): thêm gọi `phan-tich-doi-thu` (chế độ đầy đủ, cập nhật 02) và `chien-luoc-gia` rà soát giá/khuyến mãi tháng tới; đánh giá điều kiện chuyển giai đoạn thâm nhập trong `04-chien-luoc-tham-nhap.md`.
5. Ghi tổng hợp dành cho giám đốc vào `content-team/nhat-ky/<YYYY-MM-DD>-bao-cao.md` (KPI chính vs mục tiêu, 3 điểm sáng, 3 vấn đề, quyết định cần giám đốc duyệt).
6. Commit + push.
