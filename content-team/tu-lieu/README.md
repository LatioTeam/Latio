# Kho tư liệu hình ảnh (không lấy ảnh trên mạng)

Agent Reels/Thiết kế **chỉ dùng ảnh có quyền sử dụng**: ảnh khách hàng cung cấp, ảnh LATIO tự chụp/tự thiết kế, ảnh do đội Thiết kế dựng. **Không tự tải ảnh từ Internet** (rủi ro bản quyền).

## Cách thêm tư liệu cho một khách hàng
1. Bỏ ảnh vào `content-team/san-pham/<slug>/tu-lieu/` (JPG/PNG/WebP).
2. Đặt tên file mô tả nội dung, không dấu, gạch nối: `san-pham-serum-tren-ban-da.jpg`, `doi-ngu-hop-brainstorm.jpg`.
3. Thêm 1 dòng vào `content-team/san-pham/<slug>/tu-lieu/danh-muc.md`: `| đường dẫn | mô tả | nên dùng cho |`.
   Agent chỉ đọc danh mục này để chọn ảnh (không mở ảnh → tiết kiệm token).

## Nguồn khác được phép
- Ảnh đã dựng bởi agent Thiết kế trong `noi-dung/thiet-ke/` (dùng làm cảnh minh họa).
- 112 icon mã nguồn mở Lucide (giấy phép ISC) trong `content-team/reels/icons.json`.
