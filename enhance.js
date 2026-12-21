/* ==========================================================================
   Leader — interaction layer
   theme, typing headline, hero network canvas, counters, estimator, WhatsApp
   ========================================================================== */
(function () {
  "use strict";

  var doc = document.documentElement;
  var isEN = (doc.lang || "ar").toLowerCase().indexOf("en") === 0;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var T = function (en, ar) { return isEN ? en : ar; };

  /* ---------- theme ---------- */
  var THEME_KEY = "leader-theme";
  function applyTheme(theme) {
    if (theme === "dark") doc.setAttribute("data-theme", "dark");
    else doc.removeAttribute("data-theme");
    var btns = document.querySelectorAll("[data-theme-toggle]");
    Array.prototype.forEach.call(btns, function (b) {
      b.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      b.setAttribute("aria-label", theme === "dark" ? T("Switch to light mode", "الوضع الفاتح") : T("Switch to dark mode", "الوضع الغامق"));
    });
  }
  var stored = null;
  try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
  applyTheme(stored === "dark" ? "dark" : "light");
  Array.prototype.forEach.call(document.querySelectorAll("[data-theme-toggle]"), function (btn) {
    btn.addEventListener("click", function () {
      var next = doc.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  });

  /* ---------- reveal safety net ---------- */
  // Anything still hidden shortly after load is shown, so a missed observer
  // can never leave a blank gap on the page.
  function revealAll() {
    Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el) {
      el.classList.add("is-visible");
    });
  }
  window.setTimeout(revealAll, 1400);
  window.addEventListener("load", function () { window.setTimeout(revealAll, 600); });

  /* ---------- typing headline ---------- */
  var typed = document.querySelector("[data-typed]");
  if (typed) {
    var full = typed.getAttribute("data-typed");
    typed.setAttribute("aria-label", full);
    if (reduceMotion) {
      typed.textContent = full;
    } else {
      typed.textContent = "";
      var i = 0;
      var start = function () {
        var tick = window.setInterval(function () {
          i++;
          typed.textContent = full.slice(0, i);
          if (i >= full.length) {
            window.clearInterval(tick);
            typed.classList.add("is-done");
          }
        }, 70);
      };
      window.setTimeout(start, 420);
    }
  }

  /* ---------- hero network canvas ---------- */
  var canvas = document.getElementById("heroCanvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var dots = [];
    var raf = null;
    var w = 0, h = 0;

    function size() {
      var r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.round(Math.min(90, Math.max(26, (w * h) / 22000)));
      dots = [];
      for (var i = 0; i < target; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: Math.random() * 1.6 + 0.9
        });
      }
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        if (!reduceMotion) {
          d.x += d.vx; d.y += d.vy;
          if (d.x < 0 || d.x > w) d.vx *= -1;
          if (d.y < 0 || d.y > h) d.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(150, 232, 220, .55)";
        ctx.fill();
      }
      var max = w < 700 ? 110 : 150;
      for (var a = 0; a < dots.length; a++) {
        for (var b = a + 1; b < dots.length; b++) {
          var dx = dots[a].x - dots[b].x;
          var dy = dots[a].y - dots[b].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < max) {
            ctx.beginPath();
            ctx.moveTo(dots[a].x, dots[a].y);
            ctx.lineTo(dots[b].x, dots[b].y);
            ctx.strokeStyle = "rgba(95, 211, 196, " + (0.16 * (1 - dist / max)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      if (!reduceMotion) raf = window.requestAnimationFrame(frame);
    }

    size();
    frame();
    window.addEventListener("resize", function () {
      size();
      if (reduceMotion) frame();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (raf) window.cancelAnimationFrame(raf);
        raf = null;
      } else if (!reduceMotion && !raf) {
        frame();
      }
    });
  }

  /* ---------- project estimator ---------- */
  var EST = {
    currency: T("EGP", "ج.م"),
    types: {
      website:   { label: T("Corporate website", "موقع شركة"), from: 14000, to: 30000 },
      store:     { label: T("Online store", "متجر إلكتروني"), from: 28000, to: 70000 },
      mobile:    { label: T("Mobile app", "تطبيق موبايل"), from: 70000, to: 180000 },
      system:    { label: T("Business system", "نظام أعمال"), from: 50000, to: 150000 },
      network:   { label: T("Network setup", "تأسيس شبكة"), from: 18000, to: 55000 },
      cctv:      { label: T("CCTV system", "نظام كاميرات"), from: 12000, to: 45000 },
      cloud:     { label: T("Cloud migration", "نقل للسحابة"), from: 25000, to: 75000 },
      security:  { label: T("Security review", "مراجعة أمنية"), from: 18000, to: 60000 },
      ai:        { label: T("Automation project", "مشروع أتمتة"), from: 35000, to: 110000 }
    },
    sizes: {
      small:  { label: T("Small", "صغير"), mult: 0.7 },
      medium: { label: T("Medium", "متوسط"), mult: 1 },
      large:  { label: T("Large", "كبير"), mult: 1.65 }
    },
    addons: {
      bilingual:    { label: T("Second language", "لغة ثانية"), add: 0.15 },
      payments:     { label: T("Online payments", "مدفوعات أونلاين"), add: 0.18 },
      integrations: { label: T("Integration with your systems", "تكامل مع أنظمتك"), add: 0.25 }
    }
  };

  var form = document.getElementById("estimator-form");
  if (form) {
    var typeEl = form.querySelector("[name=type]");
    var sizeEl = form.querySelector("[name=size]");
    var addEls = Array.prototype.slice.call(form.querySelectorAll("[name=addon]"));
    var outLow = form.querySelector("[data-out=low]");
    var outHigh = form.querySelector("[data-out=high]");
    var summary = form.querySelector("[data-out=summary]");
    var waBtn = form.querySelector("[data-estimator-wa]");

    var fmt = function (n) {
      var s = String(Math.round(n));
      return s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    function calc() {
      var t = EST.types[typeEl.value] || EST.types.website;
      var s = EST.sizes[sizeEl.value] || EST.sizes.medium;
      var extra = 0;
      var picked = [];
      addEls.forEach(function (el) {
        if (el.checked) {
          extra += EST.addons[el.value].add;
          picked.push(EST.addons[el.value].label);
        }
      });
      var low = Math.round((t.from * s.mult * (1 + extra)) / 1000) * 1000;
      var high = Math.round((t.to * s.mult * (1 + extra)) / 1000) * 1000;
      if (outLow) outLow.textContent = fmt(low);
      if (outHigh) outHigh.textContent = fmt(high);
      if (summary) {
        var parts = [t.label, s.label].concat(picked);
        summary.textContent = parts.join(" · ");
      }
      return { t: t, s: s, low: low, high: high, picked: picked };
    }

    var current = calc();
    form.addEventListener("input", function () { current = calc(); });
    form.addEventListener("change", function () { current = calc(); });

    if (waBtn) {
      waBtn.addEventListener("click", function (event) {
        event.preventDefault();
        var num = (doc.getAttribute("data-whatsapp") || "").replace(/\D/g, "");
        if (!num || num === "201000000000") {
          var note = form.querySelector("[data-wa-note]");
          if (note) note.hidden = false;
          return;
        }
        var lines = [
          T("Hello Leader, I would like an estimate for:", "مرحبًا ليدر، عايز أعرف تكلفة تقريبية لـ:"),
          "- " + T("Project", "المشروع") + ": " + current.t.label,
          "- " + T("Size", "الحجم") + ": " + current.s.label
        ];
        current.picked.forEach(function (p) { lines.push("- " + p); });
        lines.push(T("Rough range shown on the site", "النطاق التقريبي اللي ظهر على الموقع") + ": " + fmt(current.low) + " - " + fmt(current.high) + " " + EST.currency);
        var url = "https://wa.me/" + num + "?text=" + encodeURIComponent(lines.join("\n"));
        window.open(url, "_blank", "noopener");
      });
    }
  }

  /* ---------- WhatsApp float ---------- */
  var float = document.querySelector("[data-wa-float]");
  if (float) {
    float.addEventListener("click", function (event) {
      var num = (doc.getAttribute("data-whatsapp") || "").replace(/\D/g, "");
      if (!num || num === "201000000000") {
        event.preventDefault();
        var tip = document.querySelector("[data-wa-tip]");
        if (tip) {
          tip.hidden = false;
          window.setTimeout(function () { tip.hidden = true; }, 4200);
        }
      }
    });
  }
})();
