// Landing videos: play only the visible scene, match the bars to its colour. Re-attaches after every re-render.
(function(){
  var seen, io, pos = 0, sound = false, done = false, pages, anim, step = 0;
  function el(tag, props, kids){
    var n = Object.assign(document.createElement(tag), props || {});
    (kids || []).forEach(function(k){ n.append(k); });
    return n;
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
        var words = q.split(/\s+/), hit = all.filter(function(p){ var n = ' ' + p.name + ' '; return words.every(function(w){ return /^\d+$/.test(w) ? n.indexOf(' ' + w + ' ') >= 0 : n.indexOf(w) >= 0; }); }).slice(0, 6);
        var rows = hit.map(function(p){ return el('li', null, [el('a', { href: p.path, textContent: p.name })]); });
        if (!rows.length) { var more = el('button', { type: 'button', textContent: 'No match. Open free notes' }); more.dataset.act = 'freeopen'; rows = [el('li', null, [more])]; }
        list.replaceChildren.apply(list, rows);
      });
    }
    input.oninput = search;
    input.onfocus = function(){ t.classList.add('dock'); load(); };
    input.onblur = place;
    form.onsubmit = function(e){ e.preventDefault(); var a = list.querySelector('a'); if (a) location.href = a.href; };
    place();
  }
  function place(){
    var t = document.querySelector('.lp-term'); if (!t || t.contains(document.activeElement)) return;
    if (scrollY > innerHeight * .4) done = true;
    t.classList.toggle('dock', done); t.classList.toggle('on', done);
    t.parentNode.classList.toggle('done', done);
  }
  // The video's own orbit.app window (its last typed frame) shrinks into the search box
  function morph(v){
    var root = v.closest('.lpv'), r = v.getBoundingClientRect(), k = Math.min(r.width / 720, r.height / 1030);
    var img = el('img', { className: 'lp-win', src: '/landing/window-box.jpg', alt: '' });
    function box(x, y, w, h){ img.style.left = x + 'px'; img.style.top = y + 'px'; img.style.width = w + 'px'; img.style.height = h + 'px'; }
    box(r.left + (r.width - 720 * k) / 2 + 50 * k, r.top + (r.height - 1030 * k) / 2 + 40 * k, 646 * k, 612 * k);
    root.appendChild(img);
    done = true; place();
    var t = root.querySelector('.lp-term');
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      var w = t.offsetWidth; box((innerWidth - w) / 2, parseFloat(getComputedStyle(root.querySelector('.lp-bar')).height) + 2, w, t.offsetHeight); img.style.opacity = 0;
    }); });
    setTimeout(function(){ img.remove(); if (v.dataset.on) v.play().catch(function(){}); }, 1000);
  }
  addEventListener('scroll', place, { passive: true });
  // Esperto picture animation, drawn from the app's own scenes in esperto-anim.js
  function esperto(box){
    var stage = el('div', { className: 'lp-stage' }), els = {};
    box.replaceChildren(el('div', { className: 'lp-es' }, [el('p', { textContent: 'Esperto explains with pictures' }), stage]));
    function draw(){
      var st = window.ESPERTO_ANIMS[0].steps[step];
      stage.style.backgroundImage = 'url("' + window.ESPERTO_ANIM_BG(st.bg) + '")';
      var keep = {};
      st.items.forEach(function(i){
        var el = els[i[0]], o = i[5] || {};
        if (!el) { el = els[i[0]] = new Image(); el.alt = ''; stage.appendChild(el); }
        el.src = '/esperto-anim/' + i[1] + '.webp'; keep[i[0]] = 1;
        el.style.cssText = 'left:' + i[2] + '%;top:' + i[3] + '%;width:' + i[4] + '%;opacity:1;transform:translate(-50%,-100%)' + (o.fl ? ' scaleX(-1)' : '');
        el.className = o.fly ? 'fly' : '';
      });
      for (var k in els) if (!keep[k]) els[k].style.opacity = 0;
    }
    function start(){
      step = 0; draw(); clearInterval(anim);
      anim = setInterval(function(){ if (!stage.isConnected) return clearInterval(anim); if (box.dataset.on) { step = (step + 1) % window.ESPERTO_ANIMS[0].steps.length; draw(); } }, 2600);
    }
    if (window.ESPERTO_ANIMS) return start();
    var sc = document.createElement('script'); sc.src = '/esperto-anim.js'; sc.onload = start; document.head.appendChild(sc);
  }
  function colour(v){
    var t = v.currentTime, c = v.dataset.c;
    if (!c) c = t < 2.8 ? '#6de6b6' : t < 3.55 ? '#fed74b' : t < 5.75 ? '#fe6fa4' : t < 8.3 ? '#fdf4e1' : '#fed74b';
    var p = v.closest('.lpv'); if (p) p.style.setProperty('--sc', c);
  }
  function attach(){
    var root = document.querySelector('.lpv'); if (root === seen) return;
    seen = root; if (io) io.disconnect(); if (!root) return;
    io = new IntersectionObserver(function(list){ list.forEach(function(e){
      var v = e.target;
      if (v.tagName !== 'VIDEO') { if (e.isIntersecting) { v.dataset.on = 1; var p = v.closest('.lpv'); p.style.setProperty('--sc', v.dataset.c); } else delete v.dataset.on; return; }
      if (e.intersectionRatio > .55) { v.dataset.on = 1; if (!v.dataset.hold || done) v.play().catch(function(){ if (!v.dataset.c) { done = true; place(); } }); colour(v); }
      else { delete v.dataset.on; v.pause(); }
    }); }, { threshold: [0, .56] });
    root.querySelectorAll('.lp-scene').forEach(function(box){
      var n = box.dataset.v;
      if (n === 'esperto') { esperto(box); io.observe(box); return; }
      var v = document.createElement('video');
      v.src = '/landing/' + n + '.mp4'; v.poster = '/landing/' + n + '.jpg'; v.loop = v.playsInline = true;
      v.preload = n === 'hero' ? 'auto' : 'none'; v.setAttribute('aria-label', 'Orbit AI Tutor');
      if (box.dataset.c) v.dataset.c = box.dataset.c;
      box.replaceChildren(v);
      v.muted = true;
      v.ontimeupdate = function(){
        if (v.dataset.on) colour(v); if (v.dataset.c) return; pos = v.currentTime;
        if (!done && !v.dataset.hold && pos >= 2.4) { v.dataset.hold = 1; v.pause(); setTimeout(function(){ if (!done && v.isConnected) morph(v); else v.play().catch(function(){}); }, 1200); }
      };
      if (!v.dataset.c) {
        v.muted = !sound; v.loop = false; if (pos) v.currentTime = pos;
        v.onended = function(){ v.currentTime = 2.8; v.play().catch(function(){}); };
        v.onerror = function(){ done = true; place(); };
      }
      io.observe(v);
    });
    term(root);
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-sound]'); if (!b) return;
    var v = document.querySelector('.lpv video'); sound = v.muted; v.muted = !sound;
    b.textContent = sound ? '🔊' : '🔇';
    if (sound) { v.scrollIntoView(); v.play().catch(function(){}); }
  });
  new MutationObserver(attach).observe(document.documentElement, { childList: true, subtree: true });
  attach();
})();
