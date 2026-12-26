// Landing page: the intro animation (canvas + HTML, no video file; it rests while off screen) and the search box.
(function(){
  var seen, io, done = false, pages;
  function el(tag, props, kids){
    var n = Object.assign(document.createElement(tag), props || {});
    (kids || []).forEach(function(k){ n.append(k); });
    return n;
  }
  function d(c, kids, text){ var n = el('div', { className: c }, kids); if (text) n.textContent = text; return n; }
  // The intro: a study terminal types what Jonaki does, then the name card. 11 seconds, loops. No video file.
  var DUR = 11, END_FRAME = 10.5;
  // [mark, text, typing starts, typing ends, top inside the artboard (px of a 1080 wide drawing)]
  var LINES = [['\u25cf ', 'Welcome to Jonaki AI', .85, 2.3, 156], ['$ ', 'jonaki open class-10', 3, 3.9, 227], ['\u2713 ', 'Notes, PYQs, ready answers', 4.2, 5.3, 294], ['\u2713 ', 'AI doubts in Assamese & English', 5.45, 6.7, 360], ['\u2713 ', 'ADRE \u00b7 SSC \u00b7 exam updates', 6.8, 7.8, 426]];
  // background stars: x and y as a share of the screen, size as a share of its shorter side, start angle, turn speed, way out on the name card
  var STARS = [[.06, .14, .42, .15, .07, -1], [.95, .12, .26, .4, -.11, -1], [.05, .9, .28, .05, -.09, 1], [.9, .97, .5, .3, .06, 1]];
  var frame, clock = 0, last = 0;
  function c01(x){ return Math.max(0, Math.min(1, x)); }
  function still(){ return matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function build(box){
    var lines = LINES.map(function(l, i){ var n = d('ji-ln' + (i ? '' : ' ji-h'), [el('b'), el('span'), el('em')]); n.style.top = (l[4] / 10.8) + 'cqw'; return n; });
    var win = d('ji-term', [d('ji-bar', [el('i'), el('i'), el('i'), el('b', { textContent: 'jonaki: study' })])].concat(lines));
    var as = d('ji-as', null, '\u099c\u09cb\u09a8\u09be\u0995\u09c0'); as.lang = 'as';
    var end = d('ji-end', [d('ji-title', null, 'Jonaki AI'), as, d('ji-tag', null, 'A little light for every exam.'), d('ji-url', null, 'jonakiai.in')]);
    var canvas = el('canvas'), sc = d('sc', [canvas, d('ji-art', [win, end])]);
    sc.setAttribute('role', 'img'); sc.setAttribute('aria-label', 'Jonaki AI: a little light for every exam');
    box.replaceChildren(sc);
    box.ji = { canvas: canvas, win: win, end: end, lines: lines };
  }
  function stars(c, t){
    var w = c.clientWidth, h = c.clientHeight, ratio = Math.min(window.devicePixelRatio || 1, 2);
    var ctx = w && h && c.getContext('2d'); if (!ctx) return;
    if (c.width !== Math.round(w * ratio) || c.height !== Math.round(h * ratio)) { c.width = Math.round(w * ratio); c.height = Math.round(h * ratio); }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0); ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#070605';
    var k = c01((t - 8) / .9), size = Math.min(w, h);
    STARS.forEach(function(st){
      var r = st[2] * size * (1 - .28 * k);
      ctx.save(); ctx.translate(st[0] * w, st[1] * h + st[5] * k * h * .08); ctx.rotate(st[3] + t * st[4]);
      for (var i = 0; i < 11; i++) {
        var len = r * (i % 3 ? (i % 2 ? .86 : .94) : 1), wd = r * (i % 2 ? .12 : .16);
        ctx.save(); ctx.rotate(i * Math.PI * 2 / 11);
        ctx.beginPath(); ctx.moveTo(r * .09, -wd * .24); ctx.lineTo(len, -wd / 2); ctx.lineTo(len, wd / 2); ctx.lineTo(r * .09, wd * .24); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    });
  }
  function render(box, t){
    var p = box.ji; if (!p) return;
    stars(p.canvas, t);
    var inn = still() ? 1 : c01(t / .6), out = c01((t - 7.95) / .65);
    p.win.style.opacity = inn * (1 - out);
    p.win.style.transform = 'translateY(' + ((1 - inn) * 4 - out * 6) + '%) scale(' + (.96 + .04 * inn) + ')';
    var active = 0; LINES.forEach(function(l, i){ if (t >= l[2]) active = i; });
    LINES.forEach(function(l, i){
      var kids = p.lines[i].children, on = t >= l[2];
      kids[0].textContent = on ? l[0] : '';
      kids[1].textContent = on ? l[1].slice(0, Math.floor(c01((t - l[2]) / (l[3] - l[2])) * l[1].length)) : '';
      kids[2].style.display = i === active ? '' : 'none';
    });
    var e = c01((t - 8.3) / .7);
    p.end.style.opacity = e; p.end.style.visibility = e ? 'visible' : 'hidden'; p.end.style.transform = 'translateY(' + ((1 - e) * 5) + '%)';
    p.end.lastChild.style.opacity = c01((t - 9.6) / .45);
  }
  function run(box){
    cancelAnimationFrame(frame); clock = 0; last = 0;
    var shown = 0;
    function step(now){
      if (!box.isConnected) return;
      var dt = last ? Math.min(.1, (now - last) / 1000) : 0; last = now;
      if (box.dataset.on && !document.hidden) {
        if (still()) render(box, END_FRAME);
        else { clock = (clock + dt) % DUR; render(box, clock); }
        shown += dt;
        if (!done && shown >= 3.6) { done = true; place(); }   // the search box comes in while the terminal is typing
      }
      frame = requestAnimationFrame(step);
    }
    render(box, still() ? END_FRAME : 0);
    frame = requestAnimationFrame(step);
  }
  function term(root){
    var t = document.createElement('div'); t.className = 'lp-term';
    var input = el('input', { type: 'search', placeholder: 'Search chapter or subject', autocomplete: 'off', ariaLabel: 'Search chapter or subject' });
    var list = el('ul'), form = el('form', { role: 'search' }, [el('span', { textContent: '>' }), input]);
    t.append(el('div', { className: 'lp-th' }, [el('i'), el('i'), el('i'), el('b', { textContent: 'jonakiai.in' })]), form, list);
    root.appendChild(t);
    input.setAttribute('aria-label', 'Search chapter or subject');
    function load(){
      return pages || (pages = Promise.all([2,3,6,7,8,9,10,19].map(function(n){
        return fetch('/sitemap-class-' + n + '.xml').then(function(r){ return r.ok ? r.text() : ''; }).catch(function(){ return ''; });
      })).then(function(x){
        return (x.join('').match(/<loc>[^<]+/g) || []).map(function(u){ var path = new URL(u.slice(5)).pathname; return { path: path, name: path.replace(/[\/-]+/g, ' ').trim() }; });
      }));
    }
    function search(){
      var q = input.value.toLowerCase().replace(/class\s*(\d+)/, 'class $1').trim();
      if (!q) { list.replaceChildren(); return; }
      load().then(function(all){
        if (q !== input.value.toLowerCase().replace(/class\s*(\d+)/, 'class $1').trim()) return;
        var words = q.split(/\s+/), hit = all.filter(function(p){ var n = ' ' + p.name + ' '; return words.every(function(w){ return /^\d+$/.test(w) ? n.indexOf(' ' + w + ' ') >= 0 : n.indexOf(w) >= 0; }); }).slice(0, 6);
        var rows = hit.map(function(p){ return el('li', null, [el('a', { href: p.path, textContent: p.name })]); });
        if (!rows.length) { var more = el('button', { type: 'button', textContent: 'No match. Open free notes' }); more.dataset.act = 'freeopen'; rows = [el('li', null, [more])]; }
        list.replaceChildren.apply(list, rows);
      });
    }
    input.oninput = search;
    input.onfocus = function(){ t.classList.add('dock'); load(); };
    input.onblur = function(){ setTimeout(function(){ if (!t.contains(document.activeElement)) { list.replaceChildren(); place(); } }, 250); };
    input.onkeydown = function(e){ if (e.key === 'Escape') { input.value = ''; list.replaceChildren(); input.blur(); } };
    form.onsubmit = function(e){ e.preventDefault(); var a = list.querySelector('a'); if (a) location.href = a.href; };
    place();
  }
  function place(){
    var t = document.querySelector('.lp-term'); if (!t || t.contains(document.activeElement)) return;
    if (scrollY > innerHeight * .4) done = true;
    t.classList.toggle('dock', done); t.classList.toggle('on', done);
    t.classList.toggle('away', scrollY > innerHeight * .75);   // long page: the docked search leaves once the hero is scrolled past
    t.parentNode.classList.toggle('done', done);
  }
  addEventListener('scroll', place, { passive: true });
  // Scroll reveal for the sections under the hero. Only items still below the fold are hidden, so the first screen is complete at rest.
  var rio;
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
    seen = root; if (io) io.disconnect(); cancelAnimationFrame(frame); if (!root) return;
    var box = root.querySelector('.lp-scene[data-v=hero]');
    if (still()) done = true;
    if (box) {
      build(box); box.dataset.on = 1; run(box);
      io = new IntersectionObserver(function(list){ list.forEach(function(e){
        if (e.intersectionRatio > .2) box.dataset.on = 1; else delete box.dataset.on;
      }); }, { threshold: [0, .21] });
      io.observe(box);
    }
    term(root);
    reveal(root);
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
