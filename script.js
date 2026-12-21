/* ==========================================================================
   مدار — site behaviour
   - sticky header state
   - mobile menu
   - active nav link on scroll
   - reveal on scroll
   - animated counters
   - contact form validation, then the request opens in WhatsApp
   ========================================================================== */
(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("primaryNav");
  var navToggle = document.getElementById("navToggle");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isEnglish = (document.documentElement.lang || "ar").toLowerCase().indexOf("en") === 0;

  /* ---------- header shadow ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  function setMenu(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", isEnglish ? (open ? "Close menu" : "Open menu") : (open ? "إغلاق القائمة" : "فتح القائمة"));
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });
  }

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  document.addEventListener("click", function (event) {
    if (!nav || !navToggle) return;
    if (!nav.classList.contains("is-open")) return;
    if (nav.contains(event.target) || navToggle.contains(event.target)) return;
    setMenu(false);
  });

  /* ---------- active link on scroll ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = links
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- reveal on scroll ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var siblings = Array.prototype.slice.call(el.parentElement.children).filter(function (n) {
            return n.classList && n.classList.contains("reveal");
          });
          var index = Math.max(0, siblings.indexOf(el));
          el.style.transitionDelay = Math.min(index * 70, 280) + "ms";
          el.classList.add("is-visible");
          revealObserver.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  /* ---------- counters ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));

  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1200;
    var start = null;
    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
    } else {
      var counterObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach(function (el) { counterObserver.observe(el); });
    }
  }

  /* ---------- contact form ---------- */
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");
  var MSG = isEnglish
    ? { required: "This field is required", contact: "Enter a valid phone number or email", short: "Please write at least 10 characters" }
    : { required: "هذا الحقل مطلوب", contact: "اكتب رقم موبايل صحيح أو بريد إلكتروني", short: "اكتب 10 أحرف على الأقل" };

  function fieldWrap(input) { return input.closest(".field"); }

  function showError(input, message) {
    var wrap = fieldWrap(input);
    if (!wrap) return;
    wrap.classList.add("has-error");
    var slot = wrap.querySelector(".field-error");
    if (slot) slot.textContent = message;
  }

  function clearError(input) {
    var wrap = fieldWrap(input);
    if (!wrap) return;
    wrap.classList.remove("has-error");
    var slot = wrap.querySelector(".field-error");
    if (slot) slot.textContent = "";
  }

  function validPhoneOrEmail(value) {
    var email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phone = /^[0-9+\s\-()]{8,20}$/;
    return email.test(value) || phone.test(value);
  }

  if (form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea"));

    fields.forEach(function (input) {
      input.addEventListener("input", function () { clearError(input); });
      input.addEventListener("change", function () { clearError(input); });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var ok = true;

      fields.forEach(function (input) {
        var value = (input.value || "").trim();
        if (!value) {
          showError(input, MSG.required);
          ok = false;
          return;
        }
        if (input.id === "phone" && !validPhoneOrEmail(value)) {
          showError(input, MSG.contact);
          ok = false;
        }
        if (input.id === "message" && value.length < 10) {
          showError(input, MSG.short);
          ok = false;
        }
      });

      if (!ok) {
        var firstError = form.querySelector(".has-error input, .has-error select, .has-error textarea");
        if (firstError) firstError.focus();
        return;
      }

      var values = {};
      fields.forEach(function (input) { values[input.id] = (input.value || "").trim(); });

      var num = (document.documentElement.getAttribute("data-whatsapp") || "").replace(/\D/g, "");
      if (!num || num === "201000000000") return;

      var lines = isEnglish
        ? [
            "Hello Leader, I would like to request a service from the website:",
            "- Name: " + values.name,
            "- Phone or email: " + values.phone,
            "- Service: " + values.service,
            "- Details: " + values.message
          ]
        : [
            "مرحبًا ليدر، عايز أطلب خدمة من الموقع:",
            "- الاسم: " + values.name,
            "- الموبايل أو الإيميل: " + values.phone,
            "- الخدمة: " + values.service,
            "- التفاصيل: " + values.message
          ];

      window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
      form.reset();
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
        window.setTimeout(function () { success.hidden = true; }, 9000);
      }
    });
  }

  /* ---------- footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
