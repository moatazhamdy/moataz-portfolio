(function () {
  var root = document.querySelector('.pf-root');
  if (!root) { return; }
  var nodes = Array.prototype.slice.call(root.querySelectorAll('[data-reveal]'));
  if (!nodes.length) { return; }
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) { return; }
  var showAll = function () { nodes.forEach(function (n) { n.classList.add('pf-in'); }); };
  root.classList.add('pf-animate');
  var fired = false;
  var io = new IntersectionObserver(function (entries) {
    fired = true;
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('pf-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  nodes.forEach(function (n) { io.observe(n); });
  /* if the observer never reports (odd embeds, headless capture), never leave the page blank */
  window.setTimeout(function () { if (!fired) { showAll(); } }, 900);
})();
