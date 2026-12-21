// Auftritte: [data-auf] bekommt .ist-da, sobald es zu einem Drittel sichtbar ist. Ohne Skript oder bei
// „weniger Bewegung“ steht alles sofort da (die Ausgangslage gilt nur mit html.auf-bereit).
(function () {
  var e = document.querySelectorAll('[data-auf]');
  if (!e.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('auf-bereit');
  var io = new IntersectionObserver(function (l) {
    l.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('ist-da'); io.unobserve(x.target); } });
  }, { threshold: 0.3 });
  e.forEach(function (x) { io.observe(x); });
})();
