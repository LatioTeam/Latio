# Đội Agent Content Marketing 24/7 – LATIO Agency

Đội gồm **1 Trưởng phòng điều phối + 11 chuyên viên AI** có thể làm chiến dịch cho **bất kỳ sản phẩm nào**: từ nghiên cứu đến chiến lược, kế hoạch, nội dung sẵn đăng, rồi đo lường và tối ưu liên tục.

## 1. Sơ đồ tổ chức

```
                    TRƯỞNG PHÒNG (lệnh /content-team)
                 điều phối · kiểm soát · tổng hợp 00-tong-hop
                                  │
     ┌──────────── THẤU HIỂU ─────┼──────── CHIẾN LƯỢC KINH DOANH ────────┐
     │ nghien-cuu-thi-truong (01) │ chien-luoc-gia (03)                    │
     │ phan-tich-doi-thu     (02) │ chien-luoc-tham-nhap (04)              │
     └────────────────────────────┼────────────────────────────────────────┘
                                  │
                      chien-luoc-noi-dung (05)
                                  │
          ┌───────────────────────┴───────────────────────┐
   ke-hoach-noi-dung (06 + CSV)               do-luong-hieu-qua (07 + KPI)
          │                                               ▲
   san-xuat-noi-dung ──► thiet-ke (ảnh) + san-xuat-reels (MP4) ──► kiem-duyet-chat-luong │ số liệu thật
          │                                               │
          └──────────── đăng bài / chạy quảng cáo ─────────┘
```

| Agent | Vai trò | Đầu ra |
|---|---|---|
| `nghien-cuu-thi-truong` | TAM/SAM/SOM, xu hướng, persona, hành trình khách, insight | `01-nghien-cuu-thi-truong.md` |
| `phan-tich-doi-thu` | Bản đồ đối thủ, quảng cáo đang chạy, SWOT, khoảng trống; radar hằng ngày | `02-phan-tich-doi-thu.md`, `nhat-ky/*-radar.md` |
| `chien-luoc-gia` | Giá sàn/trần, kiến trúc gói, tâm lý giá, lịch khuyến mãi, hòa vốn | `03-chien-luoc-gia.md` |
| `chien-luoc-tham-nhap` | Phân khúc đầu cầu, kênh, lộ trình 90 ngày, KOL/KOC, ngân sách | `04-chien-luoc-tham-nhap.md` |
| `chien-luoc-noi-dung` | Big Idea, message house, tông giọng, trụ cột, phễu, ad angles, SEO | `05-chien-luoc-noi-dung.md` |
| `ke-hoach-noi-dung` | Lịch 90 ngày, lịch chi tiết 30 ngày, sản xuất, ngân sách | `06-ke-hoach-noi-dung.md`, `lich-noi-dung.csv` |
| `san-xuat-noi-dung` | Bài đăng, kịch bản video, carousel, quảng cáo A/B, blog SEO, email, livestream | `noi-dung/` |
| `thiet-ke` | Dựng PNG từ mẫu (carousel, quote, ưu đãi, số liệu, thumbnail, story); brief + prompt cho ảnh chụp/video | `noi-dung/thiet-ke/` |
| `san-xuat-reels` | Dựng video MP4 chữ chuyển động 1080×1920 + ảnh bìa + phụ đề .srt; shot list cho video quay thật | `noi-dung/reels/` |
| `do-luong-hieu-qua` | North Star, cây KPI, tính ngược phễu, tracking, báo cáo & tối ưu | `07-khung-do-luong.md`, `bang-kpi.csv`, `bao-cao/` |
| `kiem-duyet-chat-luong` | Chấm điểm, pháp lý quảng cáo VN, chính sách nền tảng, bản sửa | `kiem-duyet/` |

Bảng điều khiển trực quan: mở `content-team/bang-dieu-khien.html` bằng trình duyệt.

Định nghĩa agent: `.claude/agents/` · Lệnh điều phối: `.claude/commands/` · Quy chuẩn: `content-team/playbooks/`.

## 2. Cách dùng

**Khởi tạo chiến dịch cho một sản phẩm** (trong Claude Code, tại thư mục repo):
```
/content-team Serum Vitamin C Hana – mỹ phẩm nội địa, giá 390k, bán Shopee + TikTok Shop, ngân sách 80 triệu/tháng, mục tiêu 3.000 đơn trong 90 ngày
```
Hoặc điền `content-team/templates/brief-san-pham.md` trước rồi chạy `/content-team <tên sản phẩm>`.

**Gọi riêng từng chuyên viên** – chỉ cần yêu cầu tự nhiên, ví dụ:
"Dùng agent chien-luoc-gia định giá lại gói combo cho serum-vitamin-c-hana".

**Các quy trình định kỳ:**
| Lệnh | Việc |
|---|---|
| `/radar-doi-thu [slug]` | Quét đối thủ + xu hướng, phản ứng nhanh |
| `/san-xuat-hang-ngay [slug]` | Viết + duyệt nội dung cho 3 ngày tới theo lịch |
| `/bao-cao-hieu-qua tuan\|thang [slug]` | Đo lường, chẩn đoán phễu, tối ưu, cập nhật kế hoạch |

## 3. Vận hành định kỳ – chế độ tiết kiệm token (mặc định)

| Ca | Giờ (Việt Nam) | Lệnh | Ghi chú |
|---|---|---|---|
| Ca tuần gộp | Thứ Hai 07:53 | `/ca-tuan` | Báo cáo + radar + sản xuất & duyệt nội dung 7 ngày, **1 lần chạy/tuần** |
| Rà soát tháng | Ngày 1 hằng tháng 09:07 | `/bao-cao-hieu-qua thang` | Cập nhật đối thủ, giá, giai đoạn thâm nhập |

Vì sao ít tốn token:
- Gộp các ca vào 1 lần chạy/tuần (thay vì 5 ca/ngày), nên ngữ cảnh chỉ phải nạp một lần.
- Chuyên viên chạy Sonnet/Haiku, rẻ hơn nhiều so với mô hình chính. Người điều phối chỉ đọc mục `## Bàn giao` (≤ 150 chữ) của mỗi file.
- Giới hạn độ dài file, số lượt tìm kiếm, số vòng sửa; không làm lại phần đã có (mục 0 – `playbooks/quy-chuan-chung.md`).
- Khi cần phản ứng nhanh, chạy tay `/radar-doi-thu` hoặc `/san-xuat-hang-ngay`. Các lệnh này vẫn có sẵn nhưng không đặt lịch.

Mỗi lần chạy là một phiên mới, đọc trạng thái từ repo rồi commit + push, nên đội có "trí nhớ" liên tục qua thư mục `content-team/`.

## 4. Thiết kế không cần bên thứ ba
- Agent `thiet-ke` chỉ viết file JSON ngắn; script `content-team/thiet-ke/render.cjs` dựng ảnh JPG (hoặc PNG) bằng trình duyệt trên máy (Playwright), nên rất ít token.
- Thử ngay: `node content-team/thiet-ke/render.cjs content-team/thiet-ke/vi-du/dac-ta.json` → ảnh mẫu trong `content-team/thiet-ke/vi-du/xuat/`.
- Mỗi khách hàng một hồ sơ màu/font/logo: `content-team/thiet-ke/thuong-hieu/<slug>.json`.
- Thêm mẫu mới: tạo file HTML trong `content-team/thiet-ke/mau/` theo cùng cấu trúc (dòng chú thích kích thước + trường ở đầu file).
- Ảnh chụp, video, ảnh có người hoặc sản phẩm thật: agent viết brief + prompt, **designer người** thực hiện.
- Máy chạy cần Node.js và Playwright (Chromium). Trên phiên Claude Code cloud đã có sẵn.

### Video ngắn (Reels/TikTok/Shorts)
- Agent `san-xuat-reels` viết JSON cảnh; `content-team/reels/render-reels.cjs` dựng MP4 trên máy bằng Chromium + ffmpeg (video 20 giây ≈ 40 giây dựng, ~3 MB).
- Thử: `node content-team/reels/render-reels.cjs content-team/reels/vi-du/dac-ta.json`.
- **Âm thanh tự tạo trên máy**: nhạc nền theo tâm trạng (sôi động, công nghệ, nhẹ nhàng, lễ hội) + hiệu ứng khớp từng chữ, chuyển cảnh, con số. Không bản quyền. Có thể ghép giọng đọc do người thu.
- **Minh họa**: ảnh từ kho tư liệu của khách (`san-pham/<slug>/tu-lieu/danh-muc.md`, xem `content-team/tu-lieu/README.md`) và 112 icon mã nguồn mở. Không tự lấy ảnh trên mạng.
- Video quay người/sản phẩm thật: agent viết shot list + hướng dẫn dựng + phụ đề cho người quay dựng.

## 5. Đưa số liệu thật vào để đo lường
Xuất CSV từ Meta Ads Manager, TikTok Ads, GA4, Shopee… đặt vào `content-team/san-pham/<slug>/so-lieu/` theo tên file chuẩn trong `playbooks/khung-do-luong.md`. Ca báo cáo sẽ tự tính và đề xuất tối ưu. Không có số liệu → báo cáo ghi rõ, không bịa số.

## 6. Ranh giới an toàn
- Đội **không tự đăng bài, không tự chạy hay đổi ngân sách quảng cáo**: mọi nội dung ở trạng thái "Đã duyệt" chờ người phụ trách đăng. **Không dùng dịch vụ bên thứ ba**: không kết nối API quảng cáo, công cụ thiết kế, công cụ lên lịch đăng hay CRM. Số liệu do con người xuất CSV đưa vào; đầu ra là file văn bản trong repo.
- Nội dung ngành nhạy cảm được gắn cờ **[CẦN PHÁP CHẾ DUYỆT]**.
