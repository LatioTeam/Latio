---
name: latio-motion-video
description: Biến một nội dung (danh sách, quy trình, playbook, so sánh, số liệu...) thành video infographic động có âm thanh khớp chuyển động, theo phong cách các bài lead magnet "Bình luận TỪ KHÓA" trên LinkedIn. Dùng khi người dùng muốn làm video/GIF infographic động, gửi link LinkedIn mẫu để làm theo, hoặc muốn một dạng video mới cho LATIO hay cho khách hàng.
---

# Video infographic động có âm thanh (LATIO)

Mọi thứ nằm trong `video-templates/` của repo này:
- `lib/render.mjs`: xuất template ra MP4 có âm thanh và GIF.
- `lib/audio.mjs`: tổng hợp âm thanh từ các "cue" của template, không cần file nhạc.
- `lib/analyze_linkedin.py`: phân tích link LinkedIn mẫu.
- Mỗi dạng video là một thư mục `<dang>/template.html` kèm `examples/*.json`.

## Bước 1: chọn dạng theo loại thông tin

| Loại thông tin người dùng có | Dạng video | Thư mục | Khổ, thời lượng | Trạng thái |
|---|---|---|---|---|
| Một "đội/phòng ban" gồm N vai trò x M kỹ năng, các đầu ra, bước duyệt | Dial: đồng hồ đếm kỹ năng ở giữa, thẻ sáng dần, con trỏ bấm Duyệt | `dial-infographic` | 1080x1350, 12 giây | Có sẵn |
| Playbook/framework gồm 3-6 giai đoạn, mỗi giai đoạn 4 việc | Fan Playbook: rẻ quạt giai đoạn, hàng thẻ quy trình sáng theo từng giai đoạn | `fan-playbook` | 1080x1350, 14 giây | Có sẵn |
| So sánh 2 hành trình/2 cách làm (cũ - mới, Google - AI, trước - sau) | So sánh 2 phễu: sơ đồ luồng 2 làn, hạt sáng chạy dọc đường nối | `funnel-compare` | 1080x608, 8 giây | Có sẵn |
| Lộ trình theo mốc (30-60-90 ngày, roadmap quý): các giai đoạn, mỗi giai đoạn 2-4 cột mốc, kèm mục tiêu cuối kỳ | Roadmap: trục dọc có bộ đếm ngày chạy xuống, cột mốc trượt vào hai bên, mục tiêu đếm lên | `roadmap-track` | 1080x1350, 13 giây | Có sẵn |
| Ma trận ưu tiên/định vị 2x2: 6-10 hạng mục có toạ độ x, y từ 0 đến 1 | Matrix: các chấm bay theo đường cong vào đúng ô, ô trọng tâm sáng lên cuối | `matrix-2x2` | 1080x1080, 11 giây | Có sẵn |
| Vòng lặp tăng trưởng/flywheel: 4-8 khâu nối vòng | Flywheel: sao chổi chạy quanh vòng, mỗi vòng nhanh hơn, hệ số "đà" ở giữa tăng dần | `flywheel` | 1080x1080, 12 giây | Có sẵn |
| Bộ công cụ theo tầng (tech stack, kiến trúc agent): 3-6 tầng, mỗi tầng 2-4 công cụ | Stack: các tầng rơi xuống xếp chồng, dữ liệu chảy qua, đổ vào ô kết quả | `stack-layers` | 1080x1350, 12 giây | Có sẵn |
| Bộ prompt/checklist 6-15 mục, có nhãn nhóm | Grid: thẻ lật ra, được tick lần lượt, thanh tiến độ chạy | `checklist-grid` | 1080x1350, 12 giây | Có sẵn |
| Số liệu kết quả, case study: 1 số chính, 1 chuỗi theo thời gian, 3 chỉ số phụ | Stat counters: số lớn đếm lên, biểu đồ đường tự vẽ, 3 ô chỉ số, câu rút ra | `stat-counters` | 1080x1350, 12 giây | Có sẵn |

Cả 9 dạng đều có sẵn. Nếu thông tin không hợp dạng nào, dựng dạng mới theo Bước 4 rồi thêm một dòng vào bảng.
Nếu không chắc, hỏi người dùng một câu, kèm 2 dạng gợi ý.

## Bước 2: viết nội dung (config JSON)

1. Mở `examples/*.json` của dạng đã chọn làm mẫu. Các khóa đều có trong `DEFAULT` ở đầu `template.html`.
2. Viết tiếng Việt có dấu, câu ngắn. Giới hạn để chữ không tràn:
   - Dial: mỗi vai trò tối đa ~32 ký tự.
   - Fan: tiêu đề thẻ ~24 ký tự, mô tả ~40 ký tự.
   - Funnel: câu hỏi ~38 ký tự.
   - Roadmap: tiêu đề cột mốc ~30 ký tự, mô tả ~40 ký tự, một dòng.
   - Flywheel: tên khâu ~18 ký tự, mô tả ~26 ký tự.
4. Với Stat counters: chỉ dùng số thật khi khách đã đồng ý công bố. Nếu không, giữ nhãn "SỐ LIỆU MINH HỌA" và không ghi tên thật của khách.
   Mục tiêu và hệ số trong Roadmap, Flywheel là số minh họa. Gọi là "mục tiêu", không gọi là "kết quả".
3. Không đặt số liệu như thể là kết quả thật nếu người dùng không đưa. Ghi rõ là số minh họa và nhắc người dùng duyệt.
5. Màu mặc định là màu LATIO (`#8900ff`, `#64cefb` trên nền `#07050d`). Làm cho ngành/khách khác thì đổi `colors`.
6. Từ khóa CTA ngắn, viết hoa (ví dụ "SPA", "SEO"). Không dùng logo hay thương hiệu của bên khác.

## Bước 3: xem trước rồi xuất

```bash
cd video-templates
node lib/render.mjs <dang> <dang>/examples/<ten>.json <ten-file-ra>
```

- Ra `<dang>/out/<ten>.mp4` (có âm thanh) và `<dang>/out/<ten>.gif` (không tiếng).
- Mất khoảng 40-60 giây mỗi video.
- Cần Node, Playwright có Chromium, và ffmpeg.
- Thêm `NO_AUDIO=1` trước lệnh nếu muốn bản không tiếng.

Trước khi xuất cả video, chụp 2-3 khung để soát chữ tràn và bố cục:
```bash
node -e "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});await p.addInitScript(c=>{window.CONFIG=c},require('./<dang>/examples/<ten>.json'));await p.goto('file://'+process.cwd()+'/<dang>/template.html');await p.evaluate(()=>document.fonts.ready);for(const t of [3,8]){await p.evaluate(t=>renderAt(t),t);await p.screenshot({path:'/tmp/preview-'+t+'.png'})}await b.close()})()"
```
Đọc ảnh xem trước, sửa nội dung hoặc CSS rồi mới xuất. Gửi MP4 cho người dùng và nói rõ nội dung nào là bản nháp.

## Bước 4: dựng dạng mới từ link mẫu

1. Phân tích mẫu:
   ```bash
   python3 -I video-templates/lib/analyze_linkedin.py <link> /tmp/mau-moi
   ```
   Đọc các file sau:
   - `sheet.png`: 8 khung trải đều, để thấy chuyển động.
   - `last.png`: bố cục đầy đủ.
   - `post.txt`: thông điệp và CTA.
   - `info.json`: khổ hình, thời lượng.
   LinkedIn chỉ cho xem bài công khai; nếu không lấy được ảnh, nhờ người dùng tải GIF về và gửi file.
2. Mô tả lại mẫu: khổ, thời lượng, cấu trúc thông tin, thứ tự chuyển động, CTA.
3. Chỉ lấy **dạng** của mẫu, không sao chép thiết kế, chữ hay thương hiệu của tác giả. Dùng màu LATIO, nội dung tiếng Việt của LATIO.
4. Tạo `video-templates/<dang-moi>/template.html` theo hợp đồng chung:
   - `<html data-size="RxC">` khai báo khổ hình.
   - `DEFAULT` config; ghép với `window.CONFIG`.
   - `window.renderAt(t)` vẽ trạng thái tại giây `t`. Hàm phải xác định: cùng `t` luôn ra cùng hình, không dùng `Math.random` hay `Date`.
   - `window.TEMPLATE_DURATION`: số giây; 0,3 giây đầu và 0,6 giây cuối fade để lặp mượt.
   - `window.getCues()`: danh sách `{t, type, pan, pitch}` khớp từng chuyển động.
   - Hỗ trợ `#play` để xem trực tiếp.
   Mẫu tốt nhất để chép khung là template có sẵn gần giống nhất.
5. Âm thanh. Các loại cue trong `lib/audio.mjs`:
   - `whoosh`: khi một khối lớn xuất hiện.
   - `pluck`: nốt nhạc theo bậc; cho `pitch` tăng dần để tạo cảm giác tiến lên.
   - `tick`: từng hạng mục nhỏ.
   - `pop`: thẻ hoặc nút hiện ra.
   - `chime`: khi hoàn tất hoặc đủ số.
   - `click` + `ding`: khi bấm duyệt.

   Dùng `pan` âm cho vật bên trái, dương cho vật bên phải. Nhạc nền pad và nhịp kick được thêm tự động.
6. Thêm `examples/latio.json`, xuất thử, soát khung hình, cập nhật bảng ở Bước 1.

## Kiểm tra trước khi giao
- [ ] Không chữ nào tràn khỏi thẻ ở khung cuối.
- [ ] Video lặp mượt (khung đầu và cuối gần giống nhau).
- [ ] MP4 có luồng âm thanh: `ffprobe` thấy `audio`. Âm thanh khớp với lúc vật sáng lên.
- [ ] Nội dung tiếng Việt có dấu; số minh họa được ghi rõ là minh họa.
- [ ] Không có logo hay tên thương hiệu của bên khác như thể là của LATIO.
