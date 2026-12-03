# LATIO – Website doanh nghiệp (latio.com.vn)

Site tĩnh 5 trang, viết bằng HTML/CSS/JS thuần, không cần build. Chạy được trên Vercel, Netlify, Cloudflare Pages, GitHub Pages hoặc hosting cPanel/Apache.

## Cấu trúc

```
site/
├── index.html         Trang chủ
├── gioi-thieu.html    Giới thiệu
├── dich-vu.html       Dịch vụ + quy trình hợp tác
├── du-an.html         Dự án tiêu biểu
├── lien-he.html       Liên hệ + form tư vấn + bản đồ
├── 404.html
├── css/style.css      Toàn bộ giao diện (biến màu, chữ ở đầu file)
├── js/main.js         Menu mobile, form liên hệ
├── assets/img/        Logo, ảnh (WebP đã nén)
├── vercel.json        URL gọn (/dich-vu), cache, header bảo mật
├── .htaccess          URL gọn cho hosting Apache/cPanel
├── robots.txt, sitemap.xml
```

## Chạy thử trên máy

```bash
cd site && npx serve .
```

## Deploy lên Vercel

1. Import repo trên vercel.com.
2. Ở mục **Root Directory**, chọn `site`.
3. Framework Preset: **Other**. Không cần Build Command.
4. Gắn tên miền `latio.com.vn` trong Settings → Domains.

## Hosting cPanel

Upload toàn bộ nội dung thư mục `site/` (kể cả `.htaccess`) vào `public_html`.

## Chỉnh nội dung

- **Hotline, email, địa chỉ** nằm ở footer, lặp lại trong cả 5 file HTML. Khi đổi thông tin, dùng tìm và thay thế trên toàn thư mục.
- **Màu và font**: sửa biến trong `:root` ở đầu `css/style.css`.
- **Dự án**: `du-an.html` đang mô tả các dạng bài toán, chưa có tên khách hàng hay số liệu. Thay bằng case study thật khi khách đồng ý công bố.
- **Form liên hệ**: hiện mở ứng dụng email với nội dung soạn sẵn gửi tới `latiodigital@gmail.com`. Muốn nhận form trực tiếp (Formspree, Google Sheets, CRM), thêm `action="..." method="POST"` vào thẻ `<form id="contact-form">`, script sẽ tự nhường cho form gửi thật.
