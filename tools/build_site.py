# Sinh 6 file HTML trong site/ từ một nguồn chung (header, footer, nội dung).
# Chạy: python3 tools/build_site.py
import pathlib, sys
OUT = pathlib.Path(__file__).resolve().parent.parent / "site"
DOMAIN = "https://latio.com.vn"

NAV = [("index.html", "/", "Hệ sinh thái"), ("gioi-thieu.html", "/gioi-thieu", "Về LATIO"),
       ("tuyen-dung.html", "/tuyen-dung", "Tuyển dụng"), ("hop-tac.html", "/hop-tac", "Hợp tác &amp; Đầu tư")]

def head(title, desc, path):
    return f"""<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <link rel="canonical" href="{DOMAIN}{path}">
  <meta name="theme-color" content="#1f3bff">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="LATIO Group">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:url" content="{DOMAIN}{path}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:image" content="{DOMAIN}/assets/img/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="/assets/img/logo.png">
  <link rel="apple-touch-icon" href="/assets/img/logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&amp;display=swap&amp;subset=vietnamese" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
  <script src="/js/main.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main">Bỏ qua, tới nội dung chính</a>
"""

def header(current):
    links = "\n".join(
        f'      <a href="{href}"' + (' aria-current="page"' if f == current else "") + f">{label}</a>"
        for f, href, label in NAV)
    cur = ' aria-current="page"' if current == "lien-he.html" else ""
    return f"""<header class="site-header">
  <div class="wrap">
    <a class="brand" href="/" aria-label="LATIO Group, về trang chủ">
      <img src="/assets/img/logo.webp" alt="" width="40" height="40">LATIO Group
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
      <span></span><span class="visually-hidden">Mở menu</span>
    </button>
    <nav id="site-nav" class="nav" aria-label="Điều hướng chính">
{links}
      <a class="btn btn-primary" href="/lien-he"{cur}>Liên hệ</a>
    </nav>
  </div>
</header>
"""


CTA = """<section class="cta-band">
  <div class="wrap">
    <div>
      <h2>Bạn đang tìm dịch vụ marketing hay khóa học?</h2>
      <p>Trang này giới thiệu tập đoàn. Dịch vụ và khóa học có trang riêng, cập nhật bảng giá và lịch học mới nhất.</p>
    </div>
    <div class="hero-actions" style="margin:0">
      <a class="btn btn-outline" href="https://latio.vn">Dịch vụ tại latio.vn</a>
      <a class="btn btn-outline" href="https://latioacademy.com">Khóa học tại latioacademy.com</a>
    </div>
  </div>
</section>
"""

FOOTER = """<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/"><img src="/assets/img/logo.webp" alt="" width="40" height="40">LATIO Group</a>
        <p>Tập đoàn đa lĩnh vực ứng dụng AI: truyền thông marketing, giáo dục đào tạo, công nghệ và sự kiện. Trụ sở tại Đà Nẵng.</p>
      </div>
      <div>
        <h2>Hệ sinh thái</h2>
        <ul>
          <li><a href="https://latio.vn">LATIO Agency – latio.vn</a></li>
          <li><a href="https://latioacademy.com">LATIO Academy – latioacademy.com</a></li>
          <li><a href="/#tech">LATIO Tech</a></li>
          <li><a href="/#event">LATIO Event</a></li>
        </ul>
      </div>
      <div>
        <h2>Công ty</h2>
        <ul>
          <li><a href="/gioi-thieu">Về LATIO</a></li>
          <li><a href="/tuyen-dung">Tuyển dụng</a></li>
          <li><a href="/hop-tac">Hợp tác &amp; Nhà đầu tư</a></li>
          <li><a href="/lien-he">Liên hệ</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      {BCT_BADGE}<span>© <span data-year>2026</span> LATIO Group. MST 0402199339. 86 Đoàn Văn Cừ, Hòa Khánh Bắc, Liên Chiểu, Đà Nẵng.</span>
      <span><a href="https://facebook.com/latiodigital" rel="noopener">Facebook</a> &nbsp; <a href="https://zalo.me/0899180086" rel="noopener">Zalo</a></span>
    </div>
  </div>
</footer>
</body>
</html>
"""

def page(file, path, title, desc, body, cta=True, extra_head=""):
    html = head(title.replace("&", "&amp;"), desc.replace("&", "&amp;"), path)
    if extra_head:
        html = html.replace("</head>", extra_head + "</head>")
    body = body.replace("{BCT_LINK}", BCT_LINK)
    html += header(file) + '<main id="main">\n' + body + (CTA if cta else "") + "</main>\n" + FOOTER
    (OUT / file).write_text(html, encoding="utf-8")

# Link hồ sơ thông báo website trên online.gov.vn (dạng http://online.gov.vn/Website/chi-tiet-xxxxx).
# Để trống thì không hiện logo Bộ Công Thương.
BCT_URL = ""
BCT_BADGE = (f'<a class="bct" href="{BCT_URL}" rel="noopener" target="_blank"><img src="/assets/img/bct-da-thong-bao.png" alt="Đã thông báo Bộ Công Thương" width="150" height="57" loading="lazy"></a>' if BCT_URL else "")
FOOTER = FOOTER.replace("{BCT_BADGE}", BCT_BADGE)
BCT_LINK = (f' (<a href="{BCT_URL}" rel="noopener" target="_blank">xem hồ sơ</a>)' if BCT_URL else "")

ORG_LD = """<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization","name":"LATIO Group","url":"https://latio.com.vn","logo":"https://latio.com.vn/assets/img/logo.png","email":"latiodigital@gmail.com","telephone":"+84899180086","taxID":"0402199339","foundingDate":"2020","numberOfEmployees":{"@type":"QuantitativeValue","minValue":50},"sameAs":["https://facebook.com/latiodigital"],"address":{"@type":"PostalAddress","streetAddress":"86 Đoàn Văn Cừ, Hòa Khánh Bắc","addressLocality":"Liên Chiểu, Đà Nẵng","addressCountry":"VN"},
"subOrganization":[{"@type":"Organization","name":"LATIO Agency","url":"https://latio.vn"},{"@type":"EducationalOrganization","name":"LATIO Academy","url":"https://latioacademy.com"}]}
</script>
"""

# ---------------- Trang chủ: hệ sinh thái ----------------
page("index.html", "/", "LATIO Group – Tập đoàn đa lĩnh vực ứng dụng AI",
     "LATIO Group là tập đoàn đa lĩnh vực ứng dụng AI tại Việt Nam: truyền thông marketing, giáo dục đào tạo, công nghệ và sự kiện.",
     """<section class="hero">
  <div class="wrap">
    <div>
      <h1>Tập đoàn đa lĩnh vực, vận hành trên nền tảng AI.</h1>
      <p class="hero-lead">Thành lập năm 2020, LATIO Group hoạt động trong bốn lĩnh vực: truyền thông marketing, giáo dục đào tạo, công nghệ và sự kiện. Các đơn vị thành viên dùng chung dữ liệu, công nghệ AI và đội ngũ, dưới một pháp nhân minh bạch tại Việt Nam.</p>
      <div class="hero-actions">
        <a class="btn btn-sun" href="#he-sinh-thai">Xem hệ sinh thái</a>
        <a class="btn btn-ghost" href="/hop-tac">Hợp tác &amp; đầu tư</a>
      </div>
      <dl class="figures figures-3 hero-figures">
        <div><dt>năm thành lập</dt><dd>2020</dd></div>
        <div><dt>nhân sự</dt><dd>50+</dd></div>
        <div><dt>lĩnh vực hoạt động</dt><dd>4</dd></div>
      </dl>
    </div>
    <figure class="rings">
      <div class="rings-art" role="img" aria-label="Ba vòng phát triển: Agency ở lõi, Academy và Tech ở vòng giữa, LATIO Group bao ngoài cùng">
        <div class="ring ring-group"><span>LATIO Group</span></div>
        <div class="ring ring-mid"><span>Academy &amp; Tech</span></div>
        <div class="ring ring-core"><span>Agency</span></div>
      </div>
      <figcaption>Agency là lõi. Academy và Tech mở rộng từ lõi. Group kết nối tất cả.</figcaption>
    </figure>
  </div>
</section>

<section class="section" id="he-sinh-thai">
  <div class="wrap">
    <div class="section-head">
      <h2>Đơn vị thành viên</h2>
      <p>Mỗi đơn vị phụ trách một lĩnh vực, có đội ngũ và kênh riêng, chịu sự quản trị chung của LATIO Group.</p>
    </div>
    <div class="units">
      <article class="unit" id="agency">
        <h3>LATIO Agency</h3>
        <p class="domain">Truyền thông &amp; marketing</p>
        <p>Dịch vụ marketing ứng dụng AI cho doanh nghiệp: quảng cáo đa nền tảng, sản xuất nội dung, phòng marketing thuê ngoài.</p>
        <a class="go" href="https://latio.vn">Đến latio.vn</a>
      </article>
      <article class="unit" id="academy">
        <h3>LATIO Academy</h3>
        <p class="domain">Giáo dục &amp; đào tạo</p>
        <p>Đào tạo AI marketing cho doanh nghiệp và người làm marketing, học từ chính quy trình LATIO đang vận hành.</p>
        <a class="go" href="https://latioacademy.com">Đến latioacademy.com</a>
      </article>
      <article class="unit" id="tech">
        <h3>LATIO Tech</h3>
        <p class="domain">Công nghệ &amp; phần mềm</p>
        <p>Phát triển phần mềm và công cụ SaaS cho doanh nghiệp, bắt đầu với công cụ phân tích fanpage trên latio.vn.</p>
        <a class="go" href="https://latio.vn">Dùng thử công cụ</a>
      </article>
      <article class="unit" id="event">
        <h3>LATIO Event</h3>
        <p class="domain">Sự kiện &amp; truyền thông</p>
        <p>Tổ chức sự kiện doanh nghiệp, hội thảo chuyên ngành và đồng hành truyền thông cho các chương trình.</p>
        <a class="go" href="/hop-tac#doi-tac">Hợp tác sự kiện</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-ink">
  <div class="wrap">
    <div class="section-head">
      <h2>Nền tảng dùng chung của tập đoàn</h2>
      <p>Điều làm nên sức mạnh của một tập đoàn đa lĩnh vực là những gì các đơn vị chia sẻ với nhau.</p>
    </div>
    <div class="values values-ink">
      <div><h3>Công nghệ AI</h3><p>Quy trình và công cụ AI được phát triển một lần, áp dụng cho cả bốn đơn vị.</p></div>
      <div><h3>Dữ liệu và kinh nghiệm thực chiến</h3><p>Kết quả từ dự án Agency trở thành giáo trình cho Academy và yêu cầu sản phẩm cho Tech.</p></div>
      <div><h3>Đội ngũ liên ngành</h3><p>Chiến lược, sáng tạo, quảng cáo, đào tạo và kỹ thuật làm việc chung một mái nhà.</p></div>
      <div><h3>Quản trị tập trung</h3><p>Tài chính, pháp lý, nhân sự và tiêu chuẩn chất lượng do tập đoàn quản lý thống nhất.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2>Cam kết với khách hàng và đối tác</h2>
      <p>Làm việc với LATIO là làm việc với một doanh nghiệp có pháp nhân, có trách nhiệm pháp lý rõ ràng.</p>
    </div>
    <div class="tiles">
      <div class="tile"><h3>Pháp nhân rõ ràng</h3><p>Doanh nghiệp đăng ký tại Việt Nam từ năm 2020, mã số thuế 0402199339, trụ sở tại Đà Nẵng, website đã thông báo với Bộ Công Thương.</p></div>
      <div class="tile"><h3>Hợp đồng và hóa đơn</h3><p>Mọi hợp tác đều có hợp đồng, phạm vi công việc rõ ràng và xuất hóa đơn theo quy định.</p></div>
      <div class="tile"><h3>Bảo mật thông tin</h3><p>Dữ liệu khách hàng và đối tác chỉ dùng cho mục đích đã thỏa thuận.</p></div>
    </div>
  </div>
</section>

<section class="section section-mist">
  <div class="wrap split">
    <div>
      <div class="section-head"><h2>Làm việc với LATIO Group</h2></div>
      <div class="prose">
        <p>Trang này dành cho <strong>ứng viên, đối tác và nhà đầu tư</strong>. Bạn có thể tìm hiểu cơ hội nghề nghiệp, chương trình hợp tác production house cho agency và thông tin đầu tư vào LATIO Academy.</p>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/tuyen-dung">Xem tuyển dụng</a>
        <a class="btn btn-outline" href="/hop-tac">Hợp tác &amp; đầu tư</a>
      </div>
    </div>
    <img src="/assets/img/office.webp" alt="Văn phòng LATIO" width="1200" height="900" loading="lazy">
  </div>
</section>
""", extra_head=ORG_LD)

# ---------------- Về LATIO ----------------
page("gioi-thieu.html", "/gioi-thieu", "Về LATIO Group – Pháp nhân, cơ cấu, sứ mệnh",
     "Thông tin về LATIO Group: pháp nhân, cơ cấu tập đoàn, sứ mệnh và giá trị cốt lõi.",
     """<section class="page-hero">
  <div class="wrap">
    <p class="crumbs"><a href="/">Trang chủ</a> / Về LATIO</p>
    <h1>Về LATIO Group</h1>
    <p>Thành lập năm 2020 tại Đà Nẵng, hơn 50 nhân sự, phát triển theo ba vòng: Agency, rồi Academy và Tech, rồi Group.</p>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div>
      <div class="section-head"><h2>Hành trình ba vòng</h2></div>
      <div class="prose">
        <p><strong>Vòng một là Agency.</strong> Năm 2020, LATIO bắt đầu bằng dịch vụ marketing ứng dụng AI. Đây là nơi chúng tôi xây và kiểm chứng quy trình trên dự án thật.</p>
        <p><strong>Vòng hai là Academy và Tech.</strong> Những gì đã chạy tốt được đóng gói thành khóa học và công cụ, để nhiều doanh nghiệp hơn dùng được.</p>
        <p><strong>Vòng ba là LATIO Group.</strong> Một pháp nhân đứng tên, quản trị và kết nối các mảng với đội ngũ hơn 50 nhân sự, làm việc với đối tác và nhà đầu tư.</p>
      </div>
    </div>
    <img src="/assets/img/team.webp" alt="Đội ngũ LATIO" width="1200" height="900" loading="lazy">
  </div>
</section>

<section class="section section-mist">
  <div class="wrap">
    <div class="section-head"><h2>Sứ mệnh và giá trị</h2>
      <p>Đưa AI vào truyền thông, giáo dục, công nghệ và sự kiện, để doanh nghiệp và người lao động Việt Nam phát triển nhanh hơn. Tầm nhìn của chúng tôi là trở thành tập đoàn đa lĩnh vực ứng dụng AI được tin chọn tại Việt Nam và khu vực châu Á.</p>
    </div>
    <div class="values">
      <div><h3>Minh bạch số liệu</h3><p>Khách hàng, đối tác và nhà đầu tư xem cùng một bộ số liệu với chúng tôi.</p></div>
      <div><h3>Chịu trách nhiệm kết quả</h3><p>Mỗi đơn vị thành viên đo bằng kết quả kinh doanh, không đo bằng hoạt động.</p></div>
      <div><h3>Học nhanh, làm thật</h3><p>Thử trên dự án của chính mình trước khi đưa vào khóa học hay công cụ.</p></div>
      <div><h3>Phát triển cùng con người</h3><p>Nhân sự được đào tạo qua Academy và có lộ trình đi cùng các mảng mới.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Thông tin pháp nhân</h2></div>
    <dl class="contact-list" style="max-width:44rem">
      <div><dt>Mã số thuế</dt><dd>0402199339</dd></div>
      <div><dt>Năm thành lập</dt><dd>2020</dd></div>
      <div><dt>Quy mô</dt><dd>Hơn 50 nhân sự</dd></div>
      <div><dt>Thông báo website</dt><dd>Đã thông báo với Bộ Công Thương{BCT_LINK}</dd></div>
      <div><dt>Trụ sở</dt><dd>86 Đoàn Văn Cừ, Hòa Khánh Bắc, Liên Chiểu, Đà Nẵng</dd></div>
      <div><dt>Lĩnh vực</dt><dd>Truyền thông marketing, giáo dục đào tạo, công nghệ phần mềm, tổ chức sự kiện</dd></div>
      <div><dt>Hồ sơ năng lực</dt><dd><a href="mailto:latiodigital@gmail.com?subject=Đề%20nghị%20nhận%20hồ%20sơ%20năng%20lực%20LATIO">Gửi yêu cầu nhận bản PDF</a></dd></div>
    </dl>
  </div>
</section>

<section class="section section-mist" id="co-cau">
  <div class="wrap">
    <div class="section-head">
      <h2>Cơ cấu tập đoàn</h2>
      <p>LATIO Group quản trị chung, bốn đơn vị thành viên vận hành theo lĩnh vực, cùng dựa trên một nền tảng dùng chung.</p>
    </div>
    <div class="org" role="img" aria-label="Sơ đồ cơ cấu: LATIO Group quản trị bốn đơn vị Agency, Academy, Tech, Event, cùng dựa trên nền tảng dùng chung">
      <div class="org-top"><strong>LATIO Group</strong><span>Chiến lược, tài chính, pháp lý, nhân sự</span></div>
      <div class="org-units">
        <div><strong>LATIO Agency</strong><span>Truyền thông &amp; marketing</span></div>
        <div><strong>LATIO Academy</strong><span>Giáo dục &amp; đào tạo</span></div>
        <div><strong>LATIO Tech</strong><span>Công nghệ &amp; phần mềm</span></div>
        <div><strong>LATIO Event</strong><span>Sự kiện &amp; truyền thông</span></div>
      </div>
      <div class="org-base"><strong>Nền tảng dùng chung</strong><span>Công nghệ AI, dữ liệu, đội ngũ sáng tạo và kỹ thuật</span></div>
    </div>
  </div>
</section>
""")

# ---------------- Tuyển dụng ----------------
page("tuyen-dung.html", "/tuyen-dung", "Tuyển dụng – Làm việc tại LATIO Group, Đà Nẵng",
     "Cơ hội nghề nghiệp tại LATIO Group: marketing, nội dung, thiết kế, đào tạo và công nghệ. Làm việc tại Đà Nẵng, ứng dụng AI hằng ngày.",
     """<section class="page-hero">
  <div class="wrap">
    <p class="crumbs"><a href="/">Trang chủ</a> / Tuyển dụng</p>
    <h1>Làm việc tại LATIO</h1>
    <p>Bạn sẽ dùng AI trong công việc mỗi ngày, trên dự án thật của nhiều ngành, cùng đội ngũ hơn 50 người tại Đà Nẵng.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Vì sao chọn LATIO</h2></div>
    <div class="values">
      <div><h3>Học AI trên việc thật</h3><p>Quy trình làm việc đã tích hợp công cụ AI. Bạn học bằng cách làm, không chỉ qua khóa học.</p></div>
      <div><h3>Được đào tạo qua Academy</h3><p>Nhân sự mới được học các chương trình nội bộ của LATIO Academy.</p></div>
      <div><h3>Nhiều hướng phát triển</h3><p>Agency, Academy, Tech, Event: bạn có thể chuyển mảng khi muốn thử sức mới.</p></div>
      <div><h3>Kết quả rõ ràng</h3><p>Mục tiêu đo được, đánh giá dựa trên kết quả công việc.</p></div>
    </div>
  </div>
</section>

<section class="section section-mist">
  <div class="wrap">
    <div class="section-head">
      <h2>Các mảng chúng tôi tuyển</h2>
      <p>Vị trí đang mở được cập nhật theo từng đợt. Nếu chưa thấy vị trí phù hợp, bạn vẫn có thể gửi CV để chúng tôi liên hệ khi có nhu cầu.</p>
    </div>
    <!-- Cập nhật danh sách vị trí đang mở tại đây. -->
    <div class="tiles">
      <div class="tile"><h3>Quảng cáo &amp; tăng trưởng</h3><p>Chạy và tối ưu Facebook, TikTok, Google, Zalo Ads cho khách hàng của Agency.</p></div>
      <div class="tile"><h3>Nội dung &amp; sáng tạo</h3><p>Viết nội dung, lên ý tưởng chiến dịch, sản xuất cùng công cụ AI.</p></div>
      <div class="tile"><h3>Thiết kế &amp; video</h3><p>Thiết kế hình ảnh, quay dựng video ngắn cho thương hiệu và production house.</p></div>
      <div class="tile"><h3>Đào tạo</h3><p>Trợ giảng, phát triển nội dung khóa học cho LATIO Academy.</p></div>
      <div class="tile"><h3>Công nghệ</h3><p>Xây dựng công cụ và sản phẩm SaaS cho LATIO Tech.</p></div>
      <div class="tile"><h3>Kinh doanh</h3><p>Tư vấn giải pháp, chăm sóc khách hàng doanh nghiệp.</p></div>
    </div>
  </div>
</section>

<section class="section section-ink">
  <div class="wrap">
    <div class="section-head">
      <h2>Cách ứng tuyển</h2>
      <p>Gửi CV về <a href="mailto:latiodigital@gmail.com?subject=Ứng%20tuyển%20-%20[Vị%20trí]%20-%20[Họ%20tên]" style="color:var(--sun)">latiodigital@gmail.com</a>, tiêu đề ghi rõ: Ứng tuyển – Vị trí – Họ tên.</p>
    </div>
    <ol class="steps">
      <li><div><h3>Gửi CV và sản phẩm</h3><p>Đính kèm CV, nếu có thì gửi kèm link sản phẩm hoặc dự án bạn đã làm.</p></div></li>
      <li><div><h3>Trao đổi sơ bộ</h3><p>Chúng tôi liên hệ lại với hồ sơ phù hợp để trao đổi về công việc và mong muốn của bạn.</p></div></li>
      <li><div><h3>Phỏng vấn</h3><p>Gặp trưởng bộ phận, có thể kèm một bài tập nhỏ sát với công việc thực tế.</p></div></li>
      <li><div><h3>Nhận việc</h3><p>Thống nhất thời gian bắt đầu và lộ trình đào tạo trong tháng đầu.</p></div></li>
    </ol>
  </div>
</section>
""", cta=False)

# ---------------- Hợp tác & Nhà đầu tư ----------------
page("hop-tac.html", "/hop-tac", "Hợp tác & Nhà đầu tư – LATIO Group",
     "Chương trình production house cho agency, hợp tác sự kiện và thông tin dành cho nhà đầu tư của LATIO Group.",
     """<section class="page-hero">
  <div class="wrap">
    <p class="crumbs"><a href="/">Trang chủ</a> / Hợp tác &amp; Nhà đầu tư</p>
    <h1>Hợp tác &amp; Nhà đầu tư</h1>
    <p>Dành cho agency, đơn vị tổ chức sự kiện và nhà đầu tư muốn làm việc cùng LATIO Group.</p>
  </div>
</section>

<section class="section" id="production-house">
  <div class="wrap split">
    <div>
      <div class="section-head"><h2>Production house cho agency</h2></div>
      <div class="prose">
        <p>LATIO nhận sản xuất nội dung cho các agency khác: bài viết, hình ảnh, video ngắn và mẫu quảng cáo, với quy trình có AI hỗ trợ giúp giao hàng nhanh và chi phí ổn định.</p>
        <p>Phù hợp với agency cần mở rộng năng lực sản xuất mà chưa muốn tăng nhân sự cố định.</p>
      </div>
      <p class="mt-l"><a class="btn btn-primary" href="/lien-he?chu-de=production">Đăng ký hợp tác</a></p>
    </div>
    <img src="/assets/img/automation.webp" alt="Quy trình sản xuất nội dung có AI hỗ trợ" width="1200" height="900" loading="lazy">
  </div>
</section>

<section class="section section-mist" id="doi-tac">
  <div class="wrap split reverse">
    <div>
      <div class="section-head"><h2>Đối tác sự kiện &amp; truyền thông</h2></div>
      <div class="prose">
        <p>LATIO Event tổ chức sự kiện doanh nghiệp, hội thảo chuyên ngành và đồng hành truyền thông cho các chương trình cộng đồng.</p>
        <p>Nếu bạn đang tìm đơn vị bảo trợ truyền thông hoặc đối tác tổ chức, hãy gửi thông tin chương trình cho chúng tôi.</p>
      </div>
      <p class="mt-l"><a class="btn btn-primary" href="/lien-he?chu-de=su-kien">Gửi đề xuất sự kiện</a></p>
    </div>
    <img src="/assets/img/ads.webp" alt="Truyền thông đa nền tảng cho sự kiện" width="1200" height="900" loading="lazy">
  </div>
</section>

<section class="section section-ink" id="nha-dau-tu">
  <div class="wrap">
    <div class="section-head">
      <h2>Dành cho nhà đầu tư</h2>
      <p>LATIO Academy đang tìm kiếm nhà đầu tư đồng hành mở rộng mảng đào tạo AI marketing. Hồ sơ gọi vốn được gửi trực tiếp theo yêu cầu.</p>
    </div>
    <div class="values" style="--line: rgba(255,255,255,.18)">
      <div><h3>Nền tảng đã vận hành</h3><p style="color:rgba(255,255,255,.72)">Quy trình đào tạo được xây từ dự án thực tế của LATIO Agency.</p></div>
      <div><h3>Hệ sinh thái hỗ trợ nhau</h3><p style="color:rgba(255,255,255,.72)">Agency, Academy và Tech dùng chung đội ngũ, dữ liệu và kênh tiếp cận khách hàng.</p></div>
    </div>
    <p class="mt-l"><a class="btn btn-sun" href="/lien-he?chu-de=dau-tu">Yêu cầu hồ sơ gọi vốn</a></p>
  </div>
</section>
""")

# ---------------- Liên hệ ----------------
page("lien-he.html", "/lien-he", "Liên hệ LATIO Group",
     "Liên hệ LATIO Group về hợp tác, đầu tư, tuyển dụng và báo chí. 86 Đoàn Văn Cừ, Liên Chiểu, Đà Nẵng. Hotline 0899 180 086.",
     """<section class="page-hero">
  <div class="wrap">
    <p class="crumbs"><a href="/">Trang chủ</a> / Liên hệ</p>
    <h1>Liên hệ LATIO Group</h1>
    <p>Dùng form này cho hợp tác, đầu tư, tuyển dụng và báo chí. Cần mua dịch vụ marketing, vào <a href="https://latio.vn" style="color:#fff">latio.vn</a>. Muốn đăng ký học, vào <a href="https://latioacademy.com" style="color:#fff">latioacademy.com</a>.</p>
  </div>
</section>

<section class="section">
  <div class="wrap contact-grid">
    <div>
      <dl class="contact-list">
        <div><dt>Hotline</dt><dd><a href="tel:0899180086">0899 180 086</a> – <a href="tel:0868651224">0868 651 224</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:latiodigital@gmail.com">latiodigital@gmail.com</a></dd></div>
        <div><dt>Trụ sở</dt><dd>86 Đoàn Văn Cừ, Hòa Khánh Bắc, Liên Chiểu, Đà Nẵng</dd></div>
        <div><dt>Giờ làm việc</dt><dd>Thứ 2 – Thứ 7, 08:00 – 17:30</dd></div>
      </dl>
      <div class="map">
        <iframe title="Bản đồ trụ sở LATIO tại Đà Nẵng" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=86%20%C4%90o%C3%A0n%20V%C4%83n%20C%E1%BB%AB%2C%20H%C3%B2a%20Kh%C3%A1nh%20B%E1%BA%AFc%2C%20Li%C3%AAn%20Chi%E1%BB%83u%2C%20%C4%90%C3%A0%20N%E1%BA%B5ng&amp;output=embed"></iframe>
      </div>
    </div>

    <form id="contact-form" class="form" data-mailto="latiodigital@gmail.com" novalidate>
      <h2 style="font-size:var(--fs-lg)">Gửi lời nhắn</h2>
      <div class="row">
        <div class="field"><label for="f-name">Họ và tên *</label><input id="f-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="f-company">Tổ chức</label><input id="f-company" name="company" autocomplete="organization"></div>
      </div>
      <div class="row">
        <div class="field"><label for="f-phone">Số điện thoại *</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" pattern="[0-9 +.]{9,15}" required></div>
        <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email"></div>
      </div>
      <div class="field">
        <label for="f-topic">Chủ đề</label>
        <select id="f-topic" name="topic">
          <option value="Hợp tác production house" data-key="production">Hợp tác production house</option>
          <option value="Sự kiện & bảo trợ truyền thông" data-key="su-kien">Sự kiện &amp; bảo trợ truyền thông</option>
          <option value="Nhà đầu tư" data-key="dau-tu">Nhà đầu tư</option>
          <option value="Tuyển dụng" data-key="tuyen-dung">Tuyển dụng</option>
          <option value="Báo chí" data-key="bao-chi">Báo chí</option>
          <option value="Khác">Khác</option>
        </select>
      </div>
      <div class="field"><label for="f-message">Nội dung *</label><textarea id="f-message" name="message" required></textarea></div>
      <button class="btn btn-primary" type="submit">Gửi lời nhắn</button>
      <p class="form-status" role="status" aria-live="polite"></p>
      <p class="form-note">Thông tin chỉ dùng để LATIO phản hồi bạn, không chia sẻ cho bên thứ ba.</p>
    </form>
  </div>
</section>
""", cta=False)

# ---------------- 404 ----------------
page("404.html", "/404", "Không tìm thấy trang | LATIO Group", "Trang bạn tìm không tồn tại.",
     """<section class="page-hero">
  <div class="wrap">
    <h1>Không tìm thấy trang này</h1>
    <p>Nếu bạn tìm dịch vụ marketing, hãy vào latio.vn.</p>
    <div class="hero-actions"><a class="btn btn-sun" href="/">Về trang chủ</a><a class="btn btn-ghost" href="https://latio.vn">Đến latio.vn</a></div>
  </div>
</section>
""", cta=False)
print("ok")
