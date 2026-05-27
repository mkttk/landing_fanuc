(function () {
  "use strict";

  var nav = document.getElementById("nav-menu");
  var toggle = document.getElementById("nav-toggle");
  var faqRoot = document.querySelector("[data-faq]");
  var form = document.getElementById("form-cotizacion");
  var bar1 = document.getElementById("nav-bar-1");
  var bar2 = document.getElementById("nav-bar-2");
  var bar3 = document.getElementById("nav-bar-3");

  function setNavOpen(open) {
    if (!nav || !toggle) return;
    if (open) {
      nav.classList.remove("translate-x-full");
      nav.classList.add("translate-x-0");
    } else {
      nav.classList.add("translate-x-full");
      nav.classList.remove("translate-x-0");
    }
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("overflow-hidden", open);

    if (bar1 && bar2 && bar3) {
      if (open) {
        bar1.classList.add("translate-y-[7px]", "rotate-45");
        bar2.classList.add("opacity-0");
        bar3.classList.add("-translate-y-[7px]", "-rotate-45");
      } else {
        bar1.classList.remove("translate-y-[7px]", "rotate-45");
        bar2.classList.remove("opacity-0");
        bar3.classList.remove("-translate-y-[7px]", "-rotate-45");
      }
    }
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.contains("translate-x-full");
      setNavOpen(open);
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNavOpen(false);
    });

    if (window.matchMedia) {
      var mq = window.matchMedia("(min-width: 64rem)");
      function onNavBreakpoint() {
        if (mq.matches) setNavOpen(false);
      }
      if (mq.addEventListener) {
        mq.addEventListener("change", onNavBreakpoint);
      } else {
        mq.addListener(onNavBreakpoint);
      }
    }
  }

  if (faqRoot) {
    faqRoot.addEventListener("click", function (e) {
      var btn = e.target.closest(".faq-q");
      if (!btn || !faqRoot.contains(btn)) return;

      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panelId = btn.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      var chevron = btn.querySelector(".faq-chevron");

      faqRoot.querySelectorAll(".faq-q").forEach(function (other) {
        if (other === btn) return;
        other.setAttribute("aria-expanded", "false");
        var oid = other.getAttribute("aria-controls");
        var op = oid ? document.getElementById(oid) : null;
        if (op) op.hidden = true;
        var ch = other.querySelector(".faq-chevron");
        if (ch) ch.textContent = "+";
      });

      var nowOpen = !expanded;
      btn.setAttribute("aria-expanded", nowOpen ? "true" : "false");
      if (panel) panel.hidden = !nowOpen;
      if (chevron) chevron.textContent = nowOpen ? "−" : "+";
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var original = btn ? btn.textContent : "";
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Enviando…";
      }
      window.setTimeout(function () {
        if (btn) {
          btn.disabled = false;
          btn.textContent = original;
        }
        window.alert(
          "Gracias. En un sitio en producción aquí enviarías los datos a tu CRM o backend. Por ahora es una demostración estática."
        );
        form.reset();
      }, 600);
    });
  }
})();
