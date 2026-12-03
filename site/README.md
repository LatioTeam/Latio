# LATIO Group – Site tập đoàn (latio.com.vn)

Site giới thiệu tập đoàn: hệ sinh thái, pháp nhân, tuyển dụng, hợp tác và nhà đầu tư. Viết bằng HTML/CSS/JS thuần, không cần build.

## Phân vai tên miền

| Tên miền | Vai trò |
|---|---|
| latio.vn | Site bán hàng: dịch vụ, bảng giá, công cụ, blog SEO/GEO |
| latioacademy.com | Đào tạo: khóa học, học phí, đăng ký |
| latio.agency | Portfolio hoặc thị trường quốc tế (chốt một vai trò) |
| **latio.com.vn** | **Site tập đoàn – thư mục này** |

**Quy tắc của site này:** không đăng nội dung dịch vụ, không viết blog SEO, không sao chép nội dung từ latio.vn, không dùng site để đặt backlink về latio.vn. Nút mua dịch vụ hoặc đăng ký học luôn dẫn về latio.vn hoặc latioacademy.com.

## Trang

```
index.html        Trang chủ: lĩnh vực, đơn vị thành viên, nền tảng chung, cam kết
gioi-thieu.html   Về LATIO: hành trình ba vòng, cơ cấu tập đoàn, pháp nhân
tuyen-dung.html   Tuyển dụng
hop-tac.html      Production house cho agency, đối tác sự kiện, nhà đầu tư
lien-he.html      Liên hệ (hợp tác, đầu tư, tuyển dụng, báo chí)
404.html
```

Tài nguyên: `css/style.css` (màu và font ở `:root`), `js/main.js`, `assets/img/`. Cấu hình hosting: `vercel.json`, `.htaccess`. SEO: `robots.txt`, `sitemap.xml`.

## Chạy thử và deploy

```bash
cd site && npx serve .
```

- **Vercel:** import repo, chọn **Root Directory** là `site`, Framework là **Other**, rồi gắn tên miền `latio.com.vn`.
- **cPanel/Apache:** upload toàn bộ nội dung `site/`, kể cả file `.htaccess`, vào `public_html`.
- **Chưa cần site tập đoàn:** dùng thư mục `redirect-latio-vn/` để chuyển hướng 301 về latio.vn.

## Chỗ cần cập nhật thường xuyên

- **Cơ cấu tập đoàn:** khối `#co-cau` trong `gioi-thieu.html`. Cập nhật khi có đơn vị thành viên mới.
- **Vị trí tuyển dụng:** khối `.tiles` trong `tuyen-dung.html`.
- **Hồ sơ năng lực:** hiện gửi theo yêu cầu qua email. Muốn cho tải trực tiếp thì đặt file vào `assets/` và sửa link trong `gioi-thieu.html`.
- **Email:** đang dùng latiodigital@gmail.com. Khi chuyển sang email theo tên miền (ví dụ hello@latio.com.vn), tìm và thay trên toàn thư mục, kể cả thuộc tính `data-mailto` của form.
- **Form liên hệ:** mặc định mở ứng dụng email với nội dung soạn sẵn. Để nhận form trực tiếp (Formspree, Google Sheets, CRM), thêm `action="..." method="POST"` vào `<form id="contact-form">`.

## Logo "Đã thông báo Bộ Công Thương"

Thông báo website với Bộ Công Thương được làm riêng cho từng tên miền. Logo chỉ hợp lệ khi bấm vào sẽ mở đúng hồ sơ của latio.com.vn trên online.gov.vn.

1. Đăng nhập online.gov.vn, mở hồ sơ của tên miền latio.com.vn và lấy đường dẫn chi tiết hồ sơ cùng ảnh logo chính thức.
2. Lưu ảnh logo vào `assets/img/bct-da-thong-bao.png`.
3. Điền đường dẫn hồ sơ vào biến `BCT_URL` trong `tools/build_site.py` rồi chạy `python3 tools/build_site.py` (hoặc chèn thẻ `<a class="bct" href="..."><img src="/assets/img/bct-da-thong-bao.png" alt="Đã thông báo Bộ Công Thương"></a>` vào đầu khối `.footer-bottom` của cả 6 file HTML).

## Sửa nội dung

Header, footer và nội dung 6 trang được sinh từ `tools/build_site.py`. Sửa trong file đó rồi chạy `python3 tools/build_site.py`, thông tin chung như hotline sẽ đổi đồng bộ ở mọi trang. Không sửa tay trực tiếp file HTML, vì lần build sau sẽ ghi đè.
