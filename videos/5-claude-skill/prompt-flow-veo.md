# Bộ prompt Google Flow (Veo) - video "5 Claude Skill bắt buộc phải cài"

## Cài đặt chung trong Flow
- Chế độ: **Ingredients to Video** (hoặc Frames to Video), tải ảnh chân dung của anh lên làm nguyên liệu.
- Khung hình: **9:16 dọc**. Mỗi clip 8 giây, có âm thanh.
- Dán nguyên phần "Prompt" của từng clip. Lời thoại nằm trong ngoặc kép, giữ nguyên tiếng Việt có dấu.
- Mỗi clip tạo 2 phương án, chọn bản phát âm rõ nhất. Bản nào sai lời thì tạo lại riêng clip đó.
- Đặt tên file theo số clip (01.mp4, 02.mp4...) rồi lưu vào một thư mục Google Drive.

**Phần mở đầu dùng chung** (dán vào đầu mỗi prompt):
> Vertical 9:16 talking-head video. The man from the reference photo (short black hair, glasses, dark navy suit, white shirt, small pin on the lapel) stands in a modern, warm-lit office with bookshelves softly blurred behind him. Medium close-up, eye level, he looks straight into the camera and speaks Vietnamese clearly and confidently with natural hand gestures, Vietnamese accent from central Vietnam. Natural light, cinematic, sharp focus on his face. No on-screen text, no subtitles, no music.

## 10 clip

| # | Hành động / máy quay | Lời thoại (nói đúng nguyên văn) |
|---|---|---|
| 01 | Hơi nhoài người về phía máy, chau mày nhẹ, nhấn mạnh. Máy đẩy chậm vào. | "Cài Claude mà chưa cài skill, là bạn đang bỏ phí phần lớn sức mạnh của nó." |
| 02 | Giơ bàn tay xòe năm ngón, rồi đặt ngón trỏ lên môi như giữ bí mật. | "Đây là năm skill đội LATIO dùng mỗi ngày. Xem đến cuối, có một bí mật." |
| 03 | Giơ một ngón tay, nét mặt hào hứng. | "Số một: Marketing Skills của Corey Haines. Hơn năm mươi skill trong một lần cài." |
| 04 | Đếm trên ngón tay, gật đầu nhẹ. | "Từ copywriting, SEO đến tối ưu chuyển đổi, cài một lần là có hết." |
| 05 | Giơ hai ngón tay, hơi nghiêng đầu. | "Số hai: Frontend Design của Anthropic. Landing page hết kiểu na ná AI, mà có gu thật sự." |
| 06 | Giơ ba ngón tay, tay kia làm động tác như cầm tài liệu. | "Số ba: bộ văn phòng của Anthropic. Claude xuất thẳng PowerPoint, Word, Excel. Proposal xong trong vài phút." |
| 07 | Giơ bốn ngón tay, tay làm động tác như bấm nút play. | "Số bốn: Remotion. Claude viết code để dựng video, có chữ động, có nhạc, có giọng đọc." |
| 08 | Giơ năm ngón tay, hai tay làm động tác gói một chiếc hộp. | "Số năm: Skill Creator. Bạn kể quy trình, Claude đóng gói thành skill riêng, dùng lại mãi mãi." |
| 09 | Cười tự tin, chỉ tay về phía máy quay. Máy đẩy nhanh vào mặt. | "Và bí mật là: video bạn đang xem được làm bằng Claude và AI. Chi phí gần như bằng không." |
| 10 | Nghiêm túc, chậm rãi rồi mỉm cười, kết bằng ngón cái. | "Skill không làm bạn giỏi hơn, nó làm quy trình tốt chạy nhanh hơn. Bình luận SKILL để nhận link, và theo dõi LATIO nhé." |

Prompt hoàn chỉnh = Phần mở đầu chung + "Action: [Hành động / máy quay]. He says in Vietnamese: [Lời thoại]".

Ví dụ clip 01:
> Vertical 9:16 talking-head video. The man from the reference photo (...như phần mở đầu chung...). Action: he leans slightly toward the camera, frowning a little for emphasis, slow push-in. He says in Vietnamese: "Cài Claude mà chưa cài skill, là bạn đang bỏ phí phần lớn sức mạnh của nó."

## Lưu ý
- Câu 09 đã sửa thành "làm bằng Claude và AI", vì phần hình giờ do Veo tạo, không còn "100% bằng Claude".
- Veo có thể đọc sai dấu tiếng Việt. Nếu đọc sai nhiều, tạo clip **không thoại** (bỏ câu "He says..." và thêm "he is silently gesturing as if talking, mouth closed between gestures"). Mình sẽ lồng giọng đọc vào sau.
- Nếu muốn khớp miệng tuyệt đối, anh thu giọng thật từng câu bằng điện thoại, mình ghép vào. Khâu khớp miệng phải làm ở công cụ có tính phí.
