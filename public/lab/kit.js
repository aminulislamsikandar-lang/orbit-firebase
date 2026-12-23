// Jonaki lab kit (public/lab/kit.js). public/lab3d.js puts window.ORBIT = { lang: 'as' | 'en', low } in front of this file (the course's medium).
(function (g) {
  'use strict';
  const O = g.ORBIT || {}, lang = O.lang === 'as' ? 'as' : 'en', low = !!O.low;
  const t = o => typeof o === 'string' ? o : (o[lang] || o.en || '');
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const N = (a, b, c) => c === undefined ? { en: a, as: b } : { en: b, as: c };   // N(en, as); older calls N(hinglish, en, as) still work
  const COM = { play: N('▶ Play', '▶ আৰম্ভ কৰা'), pause: N('❚❚ Pause', '❚❚ ৰখোৱা'), replay: N('↻ Replay', '↻ পুনৰ'), reset: N('Reset', 'পুনৰ'), step: N('Step', 'পদক্ষেপ') };
  // atoms: colour, size, label, name
  const EL = {
    H: [0xf1f1f1, .22, 'H', N('Hydrogen', 'হাইড্ৰ’জেন')], O: [0xe5483f, .32, 'O', N('Oxygen', 'অক্সিজেন')], C: [0x4a4f57, .32, 'C', N('Carbon', 'কাৰ্বন')], N: [0x3b82f6, .3, 'N', N('Nitrogen', 'নাইট্ৰ’জেন')],
    Mg: [0x34d399, .4, 'Mg', N('Magnesium', 'মেগনেছিয়াম')], Ca: [0xc4b5fd, .45, 'Ca', N('Calcium', 'কেলছিয়াম')], Zn: [0x94a3b8, .42, 'Zn', N('Zinc', 'জিংক')], Cu: [0xd97706, .4, 'Cu', N('Copper', 'তাম')],
    S: [0xfacc15, .5, 'SO₄', N('Sulphate', 'ছালফেট')], Ba: [0xa855f7, .5, 'Ba', N('Barium', 'বেৰিয়াম')], Cl: [0x4ade80, .35, 'Cl', N('Chlorine', 'ক্ল’ৰিন')], Na: [0xf59e0b, .38, 'Na', N('Sodium', 'ছডিয়াম')]
  };
  const legend = list => list.map(k => '<b style="color:var(--tx)">' + esc(EL[k][2]) + '</b> = ' + esc(t(EL[k][3]))).join(' · ');
  const lum = n => (((n >> 16) & 255) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) / 255;

  // ---- three.js stage: the canvas fills its box (.view); the camera backs off until a world of vw x vh units fits ----
  function three(cv, o) {
    const box = cv.parentNode, ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, .1, 100);
    scene.add(new THREE.AmbientLight(0xffffff, .75)); const dl = new THREE.DirectionalLight(0xffffff, .9); dl.position.set(3, 6, 8); scene.add(dl);
    const T = { ren, scene, cam, G: new THREE.Group(), vw: o.vw || 8, vh: o.vh || 5, W: 1, H: 1, mats: {}, geos: {}, lt: {} };
    scene.add(T.G);
    const UP = new THREE.Vector3(0, 1, 0), bgeo = new THREE.CylinderGeometry(.06, .06, 1, 10);
    T.label = (txt, r, col) => {
      const key = txt + col; let tx = T.lt[key];
      if (!tx) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = lum(col) > .55 ? '#1b1b1b' : '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold ' + (txt.length < 2 ? 80 : txt.length < 3 ? 64 : 46) + 'px system-ui,sans-serif'; x.fillText(txt, 64, 68); tx = T.lt[key] = new THREE.CanvasTexture(c); }
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthTest: false })); s.scale.setScalar(r * 2.8); s.renderOrder = 10; return s;
    };
    T.atom = sym => {
      const d = EL[sym]; const mat = T.mats[sym] || (T.mats[sym] = new THREE.MeshStandardMaterial({ color: d[0], roughness: .35, metalness: .1 })), geo = T.geos[sym] || (T.geos[sym] = new THREE.SphereGeometry(d[1], 24, 18));
      const m = new THREE.Mesh(geo, mat); m.add(T.label(d[2], d[1], d[0])); return m;
    };
    T.bond = () => new THREE.Mesh(bgeo, new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: .5, transparent: true }));
    T.link = (b, P, Q, op) => { const d = Q.clone().sub(P), L = d.length(); b.visible = op > .02; b.material.opacity = op; b.scale.y = Math.max(.01, L); b.position.copy(P).add(Q).multiplyScalar(.5); b.quaternion.setFromUnitVectors(UP, d.normalize()); };
    T.clear = () => { while (T.G.children.length) T.G.remove(T.G.children[0]); };
    T.fit = () => {
      const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
      ren.setPixelRatio(Math.min(g.devicePixelRatio || 1, 2)); ren.setSize(w, h, false); cam.aspect = w / h;
      const th = Math.tan(22.5 * Math.PI / 180); cam.position.z = Math.max(T.vh / 2 / th, T.vw / 2 / (cam.aspect * th)); cam.updateProjectionMatrix();
      T.H = 2 * th * cam.position.z; T.W = T.H * cam.aspect; if (o.onfit) o.onfit(T);
    };
    if (g.ResizeObserver) new ResizeObserver(T.fit).observe(box); g.addEventListener('resize', T.fit);
    let last = 0;
    function frame(now) { requestAnimationFrame(frame); if (document.hidden) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (o.frame) o.frame(now, dt, T); ren.render(scene, cam); }
    T.fit(); requestAnimationFrame(frame); return T;
  }

  // ---- play button only (no slider): set(p) is called with 0..1 ----
  function player(o) {
    const P = { p: 0, playing: false, last: 0, raf: 0 }, bt = $(o.button);
    const label = () => { if (bt) bt.textContent = t(P.playing ? COM.pause : P.p >= 1 ? COM.replay : COM.play); };
    function set(v) { P.p = Math.max(0, Math.min(1, v)); o.set(P.p); }
    function tick(ts) { if (!P.playing) return; const dt = P.last ? Math.min((ts - P.last) / 1000, .05) : 0; P.last = ts; set(P.p + dt / o.dur); if (P.p >= 1) { P.playing = false; label(); return; } P.raf = requestAnimationFrame(tick); }
    P.stop = () => { P.playing = false; if (P.raf) cancelAnimationFrame(P.raf); label(); };
    P.play = () => { if (P.p >= 1) set(0); P.playing = true; P.last = 0; label(); P.raf = requestAnimationFrame(tick); };
    P.set = set; P.label = label;
    if (bt) bt.onclick = () => P.playing ? P.stop() : P.play();
    return P;
  }
  const chips = (list, cur, a) => list.map(([k, n]) => '<button class="chip" data-' + a + '="' + esc(k) + '" aria-pressed="' + (String(cur) === String(k)) + '">' + n + '</button>').join('');
  const svgEl = (n, at) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); for (const k in at) e.setAttribute(k, at[k]); return e; };
  function steps(names, cur) {
    const n = names.length, c = Math.min(cur, n - 1);
    $('dots').innerHTML = names.map((x, i) => '<i class="' + (cur >= n || i <= c ? 'd' : '') + '"></i>').join('');
    $('stp').innerHTML = esc(t(COM.step)) + ' <b style="color:var(--tx)">' + Math.min(cur + 1, n) + ' / ' + n + '</b> · ' + esc(t(names[c]));
  }
  g.K = { lang, low, t, $, esc, sm, N, COM, EL, legend, three, player, chips, svgEl, steps };
})(window);
