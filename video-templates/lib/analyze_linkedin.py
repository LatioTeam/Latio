"""Phân tích một bài LinkedIn có ảnh/GIF động để dựng template mới.

Dùng:  python3 -I video-templates/lib/analyze_linkedin.py <link lnkd.in hoặc linkedin.com/posts/...> <thư-mục-ra>

Kết quả trong thư mục ra:
  post.txt     nội dung bài (để hiểu thông điệp, CTA)
  media.*      file ảnh/GIF gốc
  sheet.png    8 khung hình trải đều thời lượng (để xem chuyển động)
  last.png     khung gần cuối (để xem bố cục đầy đủ)
  info.json    kích thước, số khung, thời lượng
Chỉ hoạt động với bài công khai; LinkedIn không cho xem bài riêng tư khi chưa đăng nhập.
"""
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

from PIL import Image

UA = {"User-Agent": "Mozilla/5.0"}


def fetch(url: str) -> tuple[str, bytes]:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.geturl(), r.read()


def main() -> None:
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    url, out = sys.argv[1], Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    final, body = fetch(url)
    page = body.decode("utf-8", "replace")
    m = re.search(r'<meta property="og:image" content="([^"]+)', page)
    text = re.search(r"commentary[^>]*>(.*?)</p>", page, re.S)
    post = re.sub(r"<[^>]+>", "", html.unescape(text.group(1))) if text else ""
    (out / "post.txt").write_text(f"URL: {final}\n\n{post}\n", encoding="utf-8")
    info = {"url": final}
    if m:
        _, data = fetch(html.unescape(m.group(1)))
        media = out / "media.bin"
        media.write_bytes(data)
        im = Image.open(media)
        ext = (im.format or "bin").lower()
        media = media.rename(out / f"media.{ext}")
        n = getattr(im, "n_frames", 1)
        durs = []
        for i in range(n):
            im.seek(i)
            durs.append(im.info.get("duration", 0))
        info.update(size=list(im.size), frames=n, duration_s=round(sum(durs) / 1000, 2), format=ext)
        w = 360
        h = int(w * im.size[1] / im.size[0])
        idx = [int(i * (n - 1) / 7) for i in range(8)] if n > 1 else [0]
        sheet = Image.new("RGB", (w * 4, h * 2), "white")
        for k, i in enumerate(idx):
            im.seek(i)
            sheet.paste(im.convert("RGB").resize((w, h)), ((k % 4) * w, (k // 4) * h))
        sheet.save(out / "sheet.png")
        im.seek(int((n - 1) * 0.9))
        im.convert("RGB").save(out / "last.png")
    else:
        info["note"] = "Không tìm thấy ảnh/GIF công khai trong bài."
    (out / "info.json").write_text(json.dumps(info, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(info, ensure_ascii=False))


if __name__ == "__main__":
    main()
