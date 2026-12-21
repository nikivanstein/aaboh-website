// Small progressive enhancements; the site works fully without JavaScript.
(function () {
  "use strict";

  // Sticky-header shadow
  var header = document.querySelector("[data-header]");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu
  var toggle = document.querySelector("[data-nav-toggle]");
  if (toggle) {
    var nav = document.getElementById(toggle.getAttribute("aria-controls"));
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); }
    });
  }

  // Dates: mark past / next items (computed in the visitor's browser,
  // so the page stays correct without rebuilding the site).
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var parse = function (s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); };
  var nextFound = false;
  document.querySelectorAll(".timeline__item[data-date]").forEach(function (li) {
    var d = parse(li.getAttribute("data-date"));
    if (d < today) li.classList.add("is-past");
    else if (!nextFound) { li.classList.add("is-next"); nextFound = true; }
  });

  // Countdown to the submission deadline in the hero
  var cd = document.querySelector("[data-countdown]");
  if (cd) {
    var days = Math.round((parse(cd.getAttribute("data-countdown")) - today) / 864e5);
    if (days >= 0) {
      cd.innerHTML = days === 0 ? "Submission deadline is <strong>today</strong>"
        : "Submission deadline in <strong>" + days + " day" + (days === 1 ? "" : "s") + "</strong>";
      cd.hidden = false;
    }
  }

  // Copy-to-clipboard for code snippets
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var src = btn.parentElement.querySelector("[data-copy-source]");
      if (!src || !navigator.clipboard) return;
      navigator.clipboard.writeText(src.textContent.trim()).then(function () {
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = "Copy"; }, 1600);
      });
    });
  });
})();
