/* LATIO Group — script dùng chung: menu mobile, năm bản quyền, form liên hệ */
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

  // Chọn sẵn chủ đề khi đi từ trang Hợp tác (?chu-de=dau-tu ...)
  var select = document.getElementById("f-topic");
  var key = new URLSearchParams(window.location.search).get("chu-de");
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
        status.textContent = "Vui lòng điền họ tên, số điện thoại và nội dung.";
        status.classList.add("is-error");
        return;
      }
      var d = new FormData(form);
      var body =
        "Họ tên: " + d.get("name") + "\n" +
        "Tổ chức: " + (d.get("company") || "-") + "\n" +
        "Điện thoại: " + d.get("phone") + "\n" +
        "Email: " + (d.get("email") || "-") + "\n" +
        "Chủ đề: " + d.get("topic") + "\n\n" +
        d.get("message");
      var subject = "[" + d.get("topic") + "] " + d.get("name");
      window.location.href =
        "mailto:" + form.dataset.mailto +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      status.classList.remove("is-error");
      status.textContent = "Đã mở ứng dụng email với nội dung soạn sẵn. Bấm Gửi để hoàn tất, hoặc gọi 0899 180 086.";
    });
  }
})();
