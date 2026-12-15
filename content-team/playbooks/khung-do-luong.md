# Khung đo lường hiệu quả – Phòng Content Marketing LATIO

## 1. Bộ công thức chuẩn
| Nhóm | Chỉ số | Công thức |
|---|---|---|
| Hiển thị | CPM | Chi phí / Lượt hiển thị × 1.000 |
| | Tần suất (Frequency) | Lượt hiển thị / Lượt tiếp cận |
| | Share of Voice (SOV) | Lượt nhắc thương hiệu / Tổng lượt nhắc ngành × 100% |
| Tương tác | Tỷ lệ tương tác (ER) theo tiếp cận | (Thích + Bình luận + Chia sẻ + Lưu) / Lượt tiếp cận × 100% |
| | Hook rate (video) | Lượt xem 3 giây / Lượt hiển thị × 100% |
| | Hold rate (video) | Lượt xem hết (ThruPlay/hoàn thành) / Lượt xem 3 giây × 100% |
| | Tỷ lệ chia sẻ | Chia sẻ / Lượt tiếp cận × 100% |
| Lưu lượng | CTR | Lượt nhấp / Lượt hiển thị × 100% |
| | CPC | Chi phí / Lượt nhấp |
| Chuyển đổi | CVR | Chuyển đổi / Lượt nhấp (hoặc phiên) × 100% |
| | CPL | Chi phí / Số lead |
| | CPA / CAC | Tổng chi phí marketing (+ bán hàng) / Số khách mới |
| | AOV | Doanh thu / Số đơn |
| Doanh thu | ROAS | Doanh thu từ quảng cáo / Chi phí quảng cáo |
| | ROAS hòa vốn | 1 / Biên lợi nhuận gộp (%) |
| | ROI marketing | (Lợi nhuận gộp tăng thêm − Chi phí marketing) / Chi phí marketing × 100% |
| | MER (hiệu quả tổng) | Tổng doanh thu / Tổng chi phí marketing |
| Giữ chân | Tỷ lệ mua lại | Khách mua ≥ 2 lần / Tổng khách × 100% |
| | LTV | AOV × Số lần mua TB/năm × Số năm gắn bó × Biên gộp |
| | LTV : CAC | LTV / CAC (mục tiêu ≥ 3) |
| | Thời gian hoàn vốn CAC | CAC / (Lợi nhuận gộp TB mỗi khách mỗi tháng) |

## 2. Tính ngược phễu (mẫu)
```
Mục tiêu doanh thu       = R
Số đơn cần               = R / AOV
Số lượt nhấp cần          = Số đơn / CVR
Số hiển thị cần           = Số lượt nhấp / CTR
Ngân sách quảng cáo       = Số hiển thị / 1.000 × CPM
Kiểm tra: ROAS dự kiến   = R / Ngân sách ≥ ROAS hòa vốn ?
```
Mọi phép tính nhiều bước phải chạy bằng script (node/python), lưu công thức trong báo cáo.

## 3. Ngưỡng tham khảo ban đầu
> Chỉ dùng để khởi động khi chưa có dữ liệu riêng. Phải thay bằng số liệu thực tế của tài khoản sau 2–4 tuần. Mức chuẩn thay đổi mạnh theo ngành, mùa vụ, chất lượng creative.

| Chỉ số | Cần xem lại | Ổn | Tốt |
|---|---|---|---|
| CTR quảng cáo link (Meta) | < 0,8% | 0,8–1,5% | > 1,5% |
| Hook rate video | < 25% | 25–40% | > 40% |
| Hold rate video | < 10% | 10–25% | > 25% |
| ER bài tự nhiên (theo tiếp cận) | < 1% | 1–3% | > 3% |
| Tần suất 7 ngày (prospecting) | > 3,5 | 1,5–3,5 | — |
| LTV : CAC | < 1,5 | 1,5–3 | > 3 |

## 4. Quy tắc hành động "Nếu – Thì"
| Nếu | Thì |
|---|---|
| CTR < ngưỡng sau ≥ 3.000 hiển thị | Thay hook/ảnh đầu, giữ nguyên phần thân |
| Hook rate tốt nhưng CTR thấp | Sửa CTA, ưu đãi, landing page |
| CTR tốt nhưng CVR thấp | Kiểm tra landing page, giá, tốc độ trang, phí ship, đánh giá |
| Tần suất > 3,5 và CPM tăng > 30% | Làm mới creative / mở rộng tệp |
| ROAS < ROAS hòa vốn 3 ngày liên tiếp | Giảm 20–30% ngân sách, chuyển sang nhóm thắng |
| ROAS > 1,5 × ROAS hòa vốn ổn định 3–5 ngày | Tăng ngân sách 20%/lần, mỗi 2–3 ngày |
| Một trụ cột ER thấp hơn trung bình 40% trong 3 tuần | Đổi định dạng hoặc giảm tỷ trọng trụ cột |

## 5. Quy ước UTM
`utm_source` = nền tảng (facebook, tiktok, google, zalo, shopee, kol-<ten>) ·
`utm_medium` = loại (paid-social, organic-social, cpc, email, affiliate) ·
`utm_campaign` = `<slug>-<giai-doan>-<yyyymm>` ·
`utm_content` = mã nội dung trong lịch (ví dụ `FB-0412-A2`).

## 6. Tên file số liệu chuẩn (đặt trong `so-lieu/`)
`meta-ads_<YYYY-MM-DD>_<YYYY-MM-DD>.csv`, `tiktok-ads_...csv`, `ga4_...csv`, `shopee_...csv`, `fanpage-organic_...csv`, `tiktok-organic_...csv`.
