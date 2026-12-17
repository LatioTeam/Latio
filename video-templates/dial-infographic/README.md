# Template video "Dial Infographic" (khổ 1080×1350, 12 giây)

Dạng video infographic động dùng làm lead magnet trên LinkedIn/Facebook:
một đồng hồ ở giữa đếm số kỹ năng, 10 thẻ sáng lần lượt, con trỏ bấm "Duyệt",
cuối video là lời kêu gọi *Bình luận "TỪ KHÓA"* để nhận tài liệu.

## Làm video mới
1. Sao chép `config.example.json` thành file mới, ví dụ `spa.json`, rồi sửa tiêu đề, 10 vai trò, đầu ra, từ khóa CTA và màu.
2. Chạy:
   ```bash
   node render.mjs spa.json spa-video
   ```
3. Lấy `out/spa-video.mp4` (để đăng) và `out/spa-video.gif` (để làm ảnh động).

MP4 có sẵn âm thanh khớp chuyển động (thêm `NO_AUDIO=1` trước lệnh nếu muốn bản không tiếng). Mất khoảng 40 giây mỗi video. Cần Node, Playwright (Chromium) và ffmpeg.

## Xem nhanh
Mở `template.html#play` trong trình duyệt để xem animation chạy vòng lặp.

## Ghi chú
- Số kỹ năng tự tính = số vai trò × `dotsPerItem`. Ví dụ 10 × 15 = 150.
- `pill` và `sub` cho phép dùng `<b>` để in đậm hoặc tô màu.
- Có thể đổi `duration` (giây). Các mốc animation tự co giãn theo số vai trò.

## Âm thanh
`audio.mjs` tự tạo âm thanh theo đúng timeline của video:
- Nhạc nền pad nhẹ, kèm nhịp kick 120 BPM.
- Tiếng "whoosh" và một nốt nhạc đi lên mỗi khi một thẻ bật sáng (thẻ bên trái phát ở loa trái, thẻ bên phải ở loa phải).
- Tiếng "tick" cho từng chấm kỹ năng.
- Tiếng chuông khi đồng hồ đủ số.
- Tiếng "pop" khi các thẻ đầu ra hiện lên.
- Tiếng click chuột và "ting" khi bấm Duyệt.

Muốn thêm tiếng cho một MP4 đã xuất: `node add-audio.mjs out/ten.mp4 cau-hinh.json`.
Nếu đổi timeline trong `template.html`, nhớ đổi các mốc tương ứng trong `audio.mjs`.

## Mẫu theo ngành
Có sẵn trong `examples/`: `spa.json`, `bat-dong-san.json`, `fnb.json`.
