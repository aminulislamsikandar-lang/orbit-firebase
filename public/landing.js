// Landing scenes are plain HTML/CSS animations (no video files). Only the visible scene runs.
(function(){
  var seen, io, done = false, pages, sound = false, clock = 0, timer;
  var audio = new Audio(); audio.preload = 'none';
  function el(tag, props, kids){
    var n = Object.assign(document.createElement(tag), props || {});
    (kids || []).forEach(function(k){ n.append(k); });
    return n;
  }
  function d(c, kids, text){ var n = el('div', { className: c }, kids); if (text) n.textContent = text; return n; }
  function typed(text, delay, gap){
    return text.split('').map(function(ch, i){ var s = el('span', { textContent: ch }); s.style.animationDelay = (delay + i * gap) + 's'; return s; });
  }
  var SCENES = {
    window: ['#6de6b6', function(){ return [d('win', [
      d('wh', [el('i'), el('i'), el('i'), el('b', { textContent: 'orbit.app' })]),
      d('pill pk welcome pop', null, 'Welcome to Orbit AI'),
      d('big t1', typed('ORBIT', .5, .12)), d('big t2', typed('TUTOR', 1.15, .12)),
      d('start pop', null, 'START ▶')])]; }],
    title: ['#fed74b', function(){ return [d('big ttl pop', null, 'ORBIT'), d('pill dk tut pop', null, 'AI TUTOR'), d('star s1'), d('spark'), d('dot blue')]; }],
    robot: ['#fe6fa4', function(){ return [d('ring r1'), d('ring r2'), d('ring r3'), d('star s2'), d('star s3'), d('dot yl'),
      d('bot', [d('neck'), d('ear e1'), d('ear e2'), d('head', [d('face', [el('i'), el('i'), el('b')])]), d('cap'), d('capb'), d('tas'), d('arm a1'), d('arm a2'), d('body'), d('base')]),
      d('prompt pop', [el('b', { textContent: '> ' })].concat(typed('orbit', 1, .15), [el('em')]))]; }],
    orbit: ['#fdf4e1', function(){ return [d('lg pop', [d('pl')]), d('big ob pop', null, 'ORBIT'), d('pill pk pro pop', null, 'PRO MAX')]; }],
    laptop: ['#fed74b', function(){ return [d('lap slide', [d('scr', [d('orb'), d('pl blue')]), d('deck')]), d('lg mini pop', [d('pl')]), d('name', typed('Orbit AI Tutor', 1.1, .08)), d('wave')]; }]
  };
  // Same timing as the sound track
  var HERO = [['window', 0], ['title', 2.8], ['robot', 3.55], ['orbit', 5.75], ['laptop', 8.3]], LOOP = 2.8, END = 12.8;
  function show(box, name){
    if (box.dataset.s === name) return;
    box.dataset.s = name;
    box.style.background = '';
    var sc = d('sc sc-' + name, [d('bd', SCENES[name][1]())]);
    sc.setAttribute('role', 'img'); sc.setAttribute('aria-label', 'Orbit AI Tutor');
    box.replaceChildren(sc);
  }
  function tint(box, c){ var p = box.closest('.lpv'); if (p) p.style.setProperty('--sc', c); }
  function hero(box){
    var i = HERO.length - 1; while (clock < HERO[i][1]) i--;
    show(box, HERO[i][0]); if (box.dataset.on) tint(box, SCENES[HERO[i][0]][0]);
  }
  function run(box){
    clearInterval(timer);
    var last = Date.now();
    timer = setInterval(function(){
      if (!box.isConnected) return clearInterval(timer);
      var now = Date.now(), dt = (now - last) / 1000; last = now;
      if (!box.dataset.on || document.hidden) { audio.pause(); return; }
      if (box.dataset.hold) return;
      clock += dt;
      if (clock >= END) { clock = LOOP; if (sound) audio.currentTime = LOOP; }
      if (sound && audio.paused) { audio.currentTime = clock; audio.play().catch(function(){}); }
      if (!done && clock >= 2.6) { box.dataset.hold = 1; setTimeout(function(){ if (!done && box.isConnected) morph(box); else delete box.dataset.hold; }, 1000); return; }
      hero(box);
    }, 100);
  }
  function term(root){
    var t = document.createElement('div'); t.className = 'lp-term';
    var input = el('input', { type: 'search', placeholder: 'Search chapter or subject', autocomplete: 'off', ariaLabel: 'Search chapter or subject' });
    var list = el('ul'), form = el('form', { role: 'search' }, [el('span', { textContent: '>' }), input]);
    t.append(el('div', { className: 'lp-th' }, [el('i'), el('i'), el('i'), el('b', { textContent: 'orbit.app' })]), form, list);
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
    t.parentNode.classList.toggle('done', done);
  }
  // The orbit.app window of the first scene shrinks into the search box
  function morph(box){
    var root = box.closest('.lpv'), win = box.querySelector('.win');
    done = true; place();
    if (!win) { delete box.dataset.hold; return; }
    var r = win.getBoundingClientRect(), a = win.parentNode.getBoundingClientRect();
    var t = root.querySelector('.lp-term'), w = t.offsetWidth, h = t.offsetHeight;
    var top = parseFloat(getComputedStyle(root.querySelector('.lp-bar')).height) + 2;
    var ghost = d('bd lp-ghost', [win.cloneNode(true)]);
    ghost.style.cssText = 'left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px;transform-origin:' + (r.left - a.left) + 'px ' + (r.top - a.top) + 'px';
    root.appendChild(ghost); win.style.visibility = 'hidden';
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      ghost.style.transform = 'translate(' + ((innerWidth - w) / 2 - r.left) + 'px,' + (top - r.top) + 'px) scale(' + w / r.width + ',' + h / r.height + ')';
      ghost.style.opacity = 0;
    }); });
    setTimeout(function(){ ghost.remove(); delete box.dataset.hold; }, 1000);
  }
  addEventListener('scroll', place, { passive: true });
  function attach(){
    var root = document.querySelector('.lpv'); if (root === seen) return;
    seen = root; if (io) io.disconnect(); clearInterval(timer); audio.pause(); if (!root) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) done = true;
    io = new IntersectionObserver(function(list){ list.forEach(function(e){
      var box = e.target, n = box.dataset.v;
      if (e.intersectionRatio > .55) {
        box.dataset.on = 1;
        if (n === 'hero') hero(box);
        else { if (SCENES[n]) { delete box.dataset.s; show(box, n); } tint(box, box.dataset.c); }
      } else { delete box.dataset.on; if (n === 'hero') audio.pause(); }
    }); }, { threshold: [0, .56] });
    root.querySelectorAll('.lp-scene').forEach(function(box){
      var n = box.dataset.v; delete box.dataset.on; delete box.dataset.s; delete box.dataset.hold;
      if (n === 'hero') { show(box, 'window'); run(box); }
      else show(box, n);
      io.observe(box);
    });
    term(root);
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-sound]'); if (!b) return;
    sound = !sound; b.textContent = sound ? '🔊' : '🔇';
    if (!sound) return audio.pause();
    if (!audio.src) audio.src = '/landing/sound.m4a';
    var h = document.querySelector('.lp-scene[data-v=hero]'); if (h) h.scrollIntoView();
    audio.currentTime = clock; audio.play().catch(function(){});
  });
  new MutationObserver(attach).observe(document.documentElement, { childList: true, subtree: true });
  attach();
})();
