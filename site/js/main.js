/* LATIO — script dùng chung: menu mobile, năm bản quyền, form liên hệ */
(function () {
  "use strict";

  // Menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  // Năm hiện tại ở footer
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Chọn sẵn dịch vụ khi đi từ trang Dịch vụ (?dich-vu=ads ...)
  var select = document.getElementById("f-service");
  var key = new URLSearchParams(window.location.search).get("dich-vu");
  if (select && key) {
    var opt = select.querySelector('option[data-key="' + key + '"]');
    if (opt) opt.selected = true;
  }

  // Form liên hệ: site tĩnh nên soạn sẵn email gửi tới LATIO.
  // Khi có backend/Formspree, chỉ cần thêm thuộc tính action cho <form>.
  var form = document.getElementById("contact-form");
  if (form && !form.getAttribute("action")) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        status.textContent = "Vui lòng điền họ tên, số điện thoại và nhu cầu.";
        status.classList.add("is-error");
        return;
      }
      var d = new FormData(form);
      var body =
        "Họ tên: " + d.get("name") + "\n" +
        "Công ty: " + (d.get("company") || "-") + "\n" +
        "Điện thoại: " + d.get("phone") + "\n" +
        "Email: " + (d.get("email") || "-") + "\n" +
        "Dịch vụ quan tâm: " + d.get("service") + "\n\n" +
        d.get("message");
      var subject = "Yêu cầu tư vấn từ " + d.get("name");
      window.location.href =
        "mailto:" + form.dataset.mailto +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      status.classList.remove("is-error");
      status.textContent = "Đã mở ứng dụng email với nội dung soạn sẵn. Bấm Gửi để hoàn tất, hoặc nhắn Zalo 0899 180 086.";
    });
  }
})();
