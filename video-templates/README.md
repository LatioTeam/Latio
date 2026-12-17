# Video infographic động của LATIO

Biến nội dung thành video infographic có âm thanh khớp chuyển động, xuất ra MP4 và GIF.
Hướng dẫn đầy đủ (chọn dạng theo loại thông tin, dựng dạng mới từ link LinkedIn) nằm trong skill: `.claude/skills/latio-motion-video/SKILL.md`.

## Các dạng có sẵn
| Dạng | Dùng cho | Khổ |
|---|---|---|
| `dial-infographic` | Đội/phòng ban N vai trò x M kỹ năng | 1080x1350, 12 giây |
| `fan-playbook` | Playbook nhiều giai đoạn, mỗi giai đoạn 4 việc | 1080x1350, 14 giây |
| `funnel-compare` | So sánh 2 hành trình | 1080x608, 8 giây |
| `roadmap-track` | Lộ trình theo mốc (30-60-90 ngày) | 1080x1350, 13 giây |
| `flywheel` | Vòng lặp tăng trưởng | 1080x1080, 12 giây |
| `matrix-2x2` | Ma trận ưu tiên/định vị | 1080x1080, 11 giây |
| `stack-layers` | Bộ công cụ theo tầng | 1080x1350, 12 giây |
| `checklist-grid` | Bộ prompt/checklist | 1080x1350, 12 giây |
| `stat-counters` | Case study, số liệu kết quả | 1080x1350, 12 giây |

## Xuất video
```bash
cd video-templates
node lib/render.mjs fan-playbook fan-playbook/examples/latio.json ten-video
```
Kết quả ở `fan-playbook/out/`. Thêm `NO_AUDIO=1` trước lệnh nếu muốn bản không tiếng.
Mở `<dạng>/template.html#play` trong trình duyệt để xem nhanh.

## Phân tích mẫu mới từ LinkedIn
```bash
python3 -I video-templates/lib/analyze_linkedin.py <link> /tmp/mau-moi
```
