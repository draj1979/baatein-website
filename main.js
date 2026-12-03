// Current year. No inline scripts, so the site can run under a strict Content-Security-Policy.
(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();

// Header state, mobile menu and gentle scroll reveal.
(function () {
  document.documentElement.classList.add("js");

  var header = document.querySelector(".site-header");
  if (!header) return;
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 12); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var toggle = header.querySelector(".menu-toggle");
  if (toggle) {
    var setOpen = function (open) {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", function () { setOpen(!header.classList.contains("is-open")); });
    header.querySelector(".menu").addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      seen.unobserve(e.target);
      // Hand the element back to its own hover styles once it has appeared.
      setTimeout(function () { e.target.classList.remove("reveal", "in"); }, 700);
    });
  });
  document.querySelectorAll(".section-head, .flow, .grid > *, .cta-box").forEach(function (el) {
    el.classList.add("reveal");
    seen.observe(el);
  });
})();
