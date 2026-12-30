/* Ad-matched workshop pages. Pages read fully without this file.
   1) carries the ad's query string (UTMs, fbclid, Hyros ids) onto every workshop link,
   2) transform-only scroll reveal, 3) bottom bar after the hero button scrolls away. */
(function () {
  var d = document, qs = location.search;
  d.documentElement.classList.add("js");
  function all(s) { return Array.prototype.slice.call(d.querySelectorAll(s)); }
  if (qs && qs.length > 1) {
    all("a.js-cta").forEach(function (a) {
      var h = a.getAttribute("href");
      a.setAttribute("href", h + (h.indexOf("?") > -1 ? "&" + qs.slice(1) : qs));
    });
  }
  var els = all(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
    var sticky = d.querySelector(".sticky-cta"), anchor = d.querySelector("[data-sticky-after]");
    if (sticky && anchor) {
      new IntersectionObserver(function (es) {
        sticky.classList.toggle("show", !es[0].isIntersecting && es[0].boundingClientRect.top < 0);
      }).observe(anchor);
    }
  } else { els.forEach(function (el) { el.classList.add("in"); }); }
})();
