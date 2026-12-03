# Chuyển hướng 301 latio.com.vn → latio.vn

Dùng trong giai đoạn chưa cần site tập đoàn: mọi đường dẫn trên latio.com.vn chuyển hẳn (301) về trang chủ latio.vn.

**Vercel:** tạo project từ repo này, đặt **Root Directory** là `redirect-latio-vn`, gắn tên miền `latio.com.vn`.

**Cách khác, không cần hosting:** đặt chuyển hướng 301 ngay tại nhà đăng ký tên miền (mục URL Forwarding / Redirect).

Khi muốn bật site tập đoàn, đổi Root Directory của project sang `site` rồi redeploy.
