// Current year. No inline scripts, so the site can run under a strict Content-Security-Policy.
(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
