// Landing page: scroll reveal for the sections under the study portal, and the top bar menus.
(function(){
  var seen, rio;
  function still(){ return matchMedia('(prefers-reduced-motion: reduce)').matches; }
  // Only items still below the fold are hidden, so the first screen is complete at rest.
  function reveal(root){
    if (rio) rio.disconnect();
    var long = root.querySelector('.lp-long'); if (!long || still() || !('IntersectionObserver' in window)) return;
    var vh = innerHeight, items = [];
    function add(sel, cls, step){ long.querySelectorAll(sel).forEach(function(n, i){ n.classList.add('rv'); if (cls) n.classList.add(cls); n.style.setProperty('--d', (i * step).toFixed(2) + 's'); items.push(n); }); }
    add('.lp-k', 'pop', .1); add('h2', '', .1); add('.lp-sub', '', .1);
    add('.lp-card', 'pop', .09); add('.lp-cls a', 'pop', .06); add('.lp-list li', 'slide', .1);
    add('.lp-chat .m', '', .3); add('.lp-steps>div', 'slide', .15); add('#join .lp-b', 'pop', .1);
    rio = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }); }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function(n){ if (n.getBoundingClientRect().top < vh * .9) n.classList.add('in'); else rio.observe(n); });
  }
  function attach(){
    var root = document.querySelector('.lpv'); if (root === seen) return;
    seen = root; if (root) reveal(root);
  }
  new MutationObserver(attach).observe(document.documentElement, { childList: true, subtree: true });
  attach();
})();

// Top bar menus (event delegation: the landing header is drawn again after login checks)
(function(){
  function closeAll(except){
    document.querySelectorAll('.lpv .lp-dd.open,.lpv .lp-nav.open').forEach(function(n){ if (n !== except && !(except && n.contains(except))) n.classList.remove('open'); });
    document.querySelectorAll('.lpv .lp-dt,.lpv .lp-mt').forEach(function(b){ b.setAttribute('aria-expanded', 'false'); });
  }
  document.addEventListener('click', function(e){
    var t = e.target.closest && e.target.closest('.lpv .lp-dt, .lpv .lp-mt');
    if (t) {
      var host = t.classList.contains('lp-mt') ? t.closest('.lp-nav') : t.closest('.lp-dd'), was = host.classList.contains('open');
      closeAll(was ? null : host); host.classList.toggle('open', !was); t.setAttribute('aria-expanded', String(!was));
      return;
    }
    closeAll();
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeAll(); });
})();
