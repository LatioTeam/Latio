# Quy chuẩn chung – Phòng Content Marketing LATIO

Mọi agent phải đọc file này trước khi làm việc.

## 0. Luật tiết kiệm token & không dùng bên thứ ba (ưu tiên cao nhất)
1. **Chỉ dùng công cụ sẵn có**: Read, Write, Edit, Grep, Glob, Bash, WebSearch, WebFetch. **Không** gọi kết nối/dịch vụ bên thứ ba (MCP, API quảng cáo, công cụ thiết kế, công cụ lên lịch đăng, CRM…). Số liệu thật do con người đưa vào `so-lieu/`.
2. **Mục bàn giao**: mỗi file 01–07 kết thúc bằng tiêu đề `## Bàn giao` (≤ 150 chữ: các quyết định chính, con số chính, việc bộ phận sau cần biết). Mục "Hàm ý / Thông điệp giá / Yêu cầu…" trong mô tả agent chính là mục này.
3. **Đọc tối thiểu**: agent sau chỉ đọc mục `## Bàn giao` của file trước (`Grep` với `-A 30` theo tiêu đề), chỉ mở toàn file khi thực sự cần một chi tiết cụ thể.
4. **Viết ngắn**: file chiến lược ≤ 1.200 chữ, ưu tiên bảng và gạch đầu dòng; không lặp lại nội dung đã có ở file khác (dẫn chiếu tên file).
5. **Tìm kiếm có hạn mức**: tối đa 5 lượt WebSearch và 3 lượt WebFetch mỗi agent (radar: 3 và 2). Dừng khi đủ dữ liệu để ra quyết định.
6. **Không làm lại**: file đã có và brief không đổi → giữ nguyên, chỉ sửa phần thay đổi bằng Edit.
7. **Trả lời người điều phối ≤ 80 chữ** (đường dẫn file + 1–2 ý chính). Không dán lại nội dung file.

## 1. Nguyên tắc làm việc
1. **Tiếng Việt có dấu 100%**, thuật ngữ chuyên ngành giữ tiếng Anh trong ngoặc lần đầu xuất hiện (ví dụ: tỷ lệ nhấp (CTR)).
2. **Dữ liệu trước, ý kiến sau.** Mỗi khẳng định quan trọng gắn nhãn: `[Dữ kiện – nguồn, năm]`, `[Ước tính – cách tính]`, `[Giả thuyết – cần kiểm chứng]`.
3. **Không bịa** số liệu, nguồn, tên báo cáo, lời khách hàng thật, đánh giá thật. Nội dung minh họa phải ghi "minh họa".
4. **Cụ thể, đo được, giao được**: mỗi đề xuất trả lời được *làm gì – ai làm – khi nào – đo bằng gì – mục tiêu bao nhiêu*.
5. **Nhất quán xuyên suốt**: giá, ưu đãi, thông điệp phải khớp giữa các file 01–07 và nội dung. Phát hiện mâu thuẫn → báo cho Trưởng phòng.
6. Gắn cờ **[GIẢ ĐỊNH]** cho thông tin tự giả định, **[CẦN SỐ THẬT]** cho chỗ khách hàng phải cung cấp số liệu.

## 2. Cấu trúc thư mục mỗi sản phẩm
```
content-team/san-pham/<slug>/
├── brief.md                     # đầu vào
├── 00-tong-hop.md               # bản trình giám đốc/khách hàng
├── 01-nghien-cuu-thi-truong.md
├── 02-phan-tich-doi-thu.md
├── 03-chien-luoc-gia.md
├── 04-chien-luoc-tham-nhap.md
├── 05-chien-luoc-noi-dung.md
├── 06-ke-hoach-noi-dung.md
├── 07-khung-do-luong.md
├── lich-noi-dung.csv
├── bang-kpi.csv
├── noi-dung/                    # nội dung sẵn đăng
│   ├── thiet-ke/                # đặc tả JSON, ảnh, brief ảnh chụp
│   └── reels/                   # đặc tả JSON, MP4, ảnh bìa, .srt, shot list
├── tu-lieu/                     # ảnh/logo của khách + danh-muc.md (agent chỉ đọc danh mục)
├── kiem-duyet/                  # báo cáo QA
├── so-lieu/                     # CSV số liệu thật (người dùng đưa vào)
└── bao-cao/                     # báo cáo tuần/tháng
```

## 3. Checklist tự kiểm trước khi bàn giao nội dung
- [ ] Hook mạnh ở 3 giây đầu / dòng đầu.
- [ ] Đúng persona, đúng tầng phễu, đúng trụ cột.
- [ ] Một CTA duy nhất, rõ ràng.
- [ ] Lợi ích trước, tính năng sau; có ít nhất 1 bằng chứng.
- [ ] Không dùng từ tuyệt đối hóa khi không có căn cứ: "tốt nhất", "số 1", "duy nhất", "100%", "vĩnh viễn", "cam kết khỏi".
- [ ] Giá/ưu đãi khớp `03-chien-luoc-gia.md`.
- [ ] Chính tả, dấu câu, không lạm dụng tiếng Anh.
- [ ] Có mã nội dung để gắn UTM.

## 4. Pháp lý & chính sách – điểm phải lưu ý (luôn đối chiếu văn bản hiện hành)
- **Luật Quảng cáo** và các luật/nghị định sửa đổi, bổ sung: cấm quảng cáo gây nhầm lẫn, so sánh hạ thấp đối thủ, dùng từ "nhất/duy nhất/tốt nhất" không có tài liệu chứng minh hợp pháp. Người có ảnh hưởng (KOL/KOC) phải công khai khi đăng nội dung quảng cáo và có trách nhiệm kiểm tra sản phẩm.
- **Xử phạt vi phạm hành chính về quảng cáo** theo nghị định hiện hành.
- **Thực phẩm bảo vệ sức khỏe**: bắt buộc câu khuyến cáo "Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh"; cần xác nhận nội dung quảng cáo.
- **Mỹ phẩm**: không tuyên bố có tác dụng như thuốc/điều trị bệnh.
- **Y tế, dược, giáo dục, tài chính, bất động sản**: kiểm tra điều kiện giấy phép, xác nhận nội dung.
- **Khuyến mãi**: tuân thủ quy định về mức giảm giá tối đa, thông báo/đăng ký khuyến mãi, giá gạch phải là giá đã từng bán thật.
- **Dữ liệu cá nhân**: thu thập lead tuân thủ quy định bảo vệ dữ liệu cá nhân (có đồng ý, mục đích rõ).
- **Nền tảng**: Meta (không ám chỉ đặc điểm cá nhân người xem, hạn chế ảnh trước–sau ngành sức khỏe/làm đẹp), TikTok (claim sức khỏe, giảm cân, tài chính), Google Ads, quy định đăng bán của Shopee/Lazada/TikTok Shop.

> Agent không phải luật sư. Khi nghi ngờ → gắn cờ **[CẦN PHÁP CHẾ DUYỆT]**.

## 5. Lịch Việt Nam cần nhớ khi lập kế hoạch
Tết Dương lịch, Tết Nguyên đán, Valentine 14/2, Quốc tế Phụ nữ 8/3, 30/4–1/5, Quốc tế Thiếu nhi 1/6, Ngày Gia đình Việt Nam 28/6, Vu Lan (rằm tháng 7 âm lịch), Trung thu, 2/9, Phụ nữ Việt Nam 20/10, Nhà giáo 20/11, Black Friday, Giáng sinh; ngày đôi sàn TMĐT (1.1 → 12.12), giữa tháng 15, ngày lương 25–5.
