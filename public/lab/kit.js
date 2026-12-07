// Orbit lab kit (public/lab/kit.js): small helpers shared by the lab pages. No library, no download: atoms are drawn on a 2D canvas
// with a tiny perspective projection, exactly like public/models3d.js, so a lab stays light on slow phones.
// public/lab3d.js puts window.ORBIT = { lang, low } in front of this file: the child's language and the low-data switch.
(function (g) {
  'use strict';
  const O = g.ORBIT || {};
  const lang = ['hing', 'en', 'as', 'bn'].indexOf(O.lang) >= 0 ? O.lang : 'hing';
  const low = !!O.low;
  const t = o => typeof o === 'string' ? o : (o[lang] || (lang === 'bn' ? o.en : '') || o.hing || o.en || '');
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const N = (hing, en, as) => ({ hing, en, as });
  const COM = {
    play: N('▶ Chalao', '▶ Play', '▶ আৰম্ভ কৰা'), pause: N('❚❚ Roko', '❚❚ Pause', '❚❚ ৰখোৱা'), replay: N('↻ Dobara', '↻ Replay', '↻ পুনৰ'),
    reset: N('Dobara', 'Reset', 'পুনৰ'), names: N('Naam', 'Names', 'নাম'), prog: N('Progress', 'Progress', 'অগ্ৰগতি'), step: N('Step', 'Step', 'পদক্ষেপ'),
    safety: N('Safety', 'Safety', 'সুৰক্ষা')
  };

  // ---- atoms: colour, size (world units), shown label, names in 2 languages (Hinglish uses the English name) ----
  const EL = {
    H: ['#f1f1f1', .22, 'H', N('Hydrogen', 'Hydrogen', 'হাইড্ৰ’জেন')], O: ['#e5483f', .32, 'O', N('Oxygen', 'Oxygen', 'অক্সিজেন')],
    C: ['#4a4f57', .32, 'C', N('Carbon', 'Carbon', 'কাৰ্বন')], N: ['#3b82f6', .3, 'N', N('Nitrogen', 'Nitrogen', 'নাইট্ৰ’জেন')],
    Mg: ['#34d399', .4, 'Mg', N('Magnesium', 'Magnesium', 'মেগনেছিয়াম')], Ca: ['#c4b5fd', .45, 'Ca', N('Calcium', 'Calcium', 'কেলছিয়াম')],
    Zn: ['#94a3b8', .42, 'Zn', N('Zinc', 'Zinc', 'জিংক')], Cu: ['#d97706', .4, 'Cu', N('Copper', 'Copper', 'তাম')],
    S: ['#facc15', .5, 'SO₄', N('Sulphate', 'Sulphate', 'ছালফেট')], Ba: ['#a855f7', .5, 'Ba', N('Barium', 'Barium', 'বেৰিয়াম')],
    Cl: ['#4ade80', .35, 'Cl', N('Chlorine', 'Chlorine', 'ক্ল’ৰিন')], Na: ['#f59e0b', .38, 'Na', N('Sodium', 'Sodium', 'ছডিয়াম')]
  };
  const legend = list => list.map(k => `<span style="white-space:nowrap"><b style="color:var(--tx)">${esc(EL[k][2])}</b> = ${esc(t(EL[k][3]))}</span>`).join(' &middot; ');

  function shade(hex, f) {   // f < 1 darker, f > 1 lighter
    const n = parseInt(hex.slice(1), 16), c = i => Math.max(0, Math.min(255, Math.round(((n >> i) & 255) * f)));
    return 'rgb(' + c(16) + ',' + c(8) + ',' + c(0) + ')';
  }
  const lum = hex => { const n = parseInt(hex.slice(1), 16); return (((n >> 16) & 255) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) / 255; };
  function proj(p, V) {
    const cy = Math.cos(V.yaw), sy = Math.sin(V.yaw), cp = Math.cos(V.pitch), sp = Math.sin(V.pitch), D = V.D || 14;
    const x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy, y2 = p[1] * cp - z * sp, z2 = p[1] * sp + z * cp, k = D / (D - z2);
    return { x: V.cx + x * k * V.S, y: V.cy - y2 * k * V.S, z: z2, k };
  }

  // ---- draw atoms and bonds. atom: {x,y,z,e,sc,halo,glow}  bond: {a,b,o} (a, b = atom index, o = opacity 0..1) ----
  function draw(ctx, V, atoms, bonds, o) {
    o = o || {};
    const P = atoms.map(a => proj([a.x, a.y, a.z || 0], V)), items = [];
    (bonds || []).forEach(b => { if (b.o > .02) items.push({ z: (P[b.a].z + P[b.b].z) / 2 - .01, b }); });
    atoms.forEach((a, i) => items.push({ z: P[i].z, a, i }));
    items.sort((p, q) => p.z - q.z);
    for (const it of items) {
      if (it.b) {
        const p = P[it.b.a], q = P[it.b.b];
        ctx.globalAlpha = Math.min(1, it.b.o); ctx.strokeStyle = '#8a8f98'; ctx.lineCap = 'round';
        ctx.lineWidth = Math.max(2, .13 * V.S * (p.k + q.k) / 2 * (o.bw || 1));
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.globalAlpha = 1; continue;
      }
      const a = it.a, q = P[it.i], d = EL[a.e], R = d[1] * (a.sc || 1) * q.k * V.S * 1.15;
      if (a.glow) { const gr = ctx.createRadialGradient(q.x, q.y, R * .6, q.x, q.y, R * 2.4); gr.addColorStop(0, 'rgba(255,196,60,' + a.glow * .85 + ')'); gr.addColorStop(1, 'rgba(255,196,60,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(q.x, q.y, R * 2.4, 0, 7); ctx.fill(); }
      const gr = ctx.createRadialGradient(q.x - R * .35, q.y - R * .4, R * .1, q.x, q.y, R);
      gr.addColorStop(0, shade(d[0], 1.25)); gr.addColorStop(.6, d[0]); gr.addColorStop(1, shade(d[0], .72));
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(q.x, q.y, R, 0, 7); ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(128,128,128,.6)'; ctx.stroke();
      if (a.halo) { ctx.lineWidth = Math.max(2, R * .17); ctx.strokeStyle = a.halo; ctx.beginPath(); ctx.arc(q.x, q.y, R + ctx.lineWidth, 0, 7); ctx.stroke(); }
      if (o.names !== false && R > 8) {
        const s = d[2], fs = Math.max(9, Math.round(R * (s.length > 2 ? .62 : s.length > 1 ? .85 : 1)));
        ctx.font = '700 ' + fs + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = lum(d[0]) > .55 ? '#1b1b1b' : '#fff'; ctx.fillText(s, q.x, q.y + 1);
      }
    }
  }

  // ---- canvas stage: sizes the canvas, draws only when something changed (about 30 frames a second at most), drag turns the view ----
  function stage(cv, o) {
    const ctx = cv.getContext('2d'); if (!ctx) return null;
    const S = { yaw: o.yaw || 0, pitch: o.pitch || 0, names: true, dirty: true, drag: null, moved: false, t: 0, last: 0, size: 0, raf: 0 };
    cv.style.aspectRatio = '1 / ' + (o.ratio || .75);
    const dirty = () => { S.dirty = true; };
    cv.onpointerdown = e => { S.drag = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (x) { } };
    cv.onpointermove = e => {
      if (!S.drag) return;
      S.yaw += (e.clientX - S.drag.x) * .01; S.moved = true;
      if (e.pointerType === 'mouse') S.pitch = Math.max(-1.2, Math.min(1.2, S.pitch + (e.clientY - S.drag.y) * .01));
      S.drag = { x: e.clientX, y: e.clientY }; dirty();
    };
    cv.onpointerup = cv.onpointercancel = () => { S.drag = null; };
    function frame(ts) {
      S.raf = requestAnimationFrame(frame);
      if (document.hidden || ts - S.last < 33) return;
      const dt = S.last ? Math.min((ts - S.last) / 1000, .1) : 0; S.last = ts; S.t += dt;
      const anim = o.anim && o.anim(S);
      const w = Math.round(cv.clientWidth); if (!w) return;
      const dpr = Math.min(g.devicePixelRatio || 1, 2);
      if (w !== S.size) { S.size = w; cv.width = Math.round(w * dpr); cv.height = Math.round(w * (o.ratio || .75) * dpr); S.dirty = true; }
      if (!S.dirty && !anim) return; S.dirty = false;
      const W = w, H = Math.round(w * (o.ratio || .75));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const sway = (!low && !S.moved && o.sway) ? o.sway * Math.sin(S.t * .8) : 0;
      o.render(ctx, { yaw: S.yaw + sway, pitch: S.pitch, cx: W / 2, cy: H / 2, S: W / (2 * (o.fit || 4.4)), W, H, D: o.D || 14, names: S.names }, S);
    }
    S.raf = requestAnimationFrame(frame);
    S.setDirty = dirty;
    return S;
  }

  // ---- play button + progress slider: set(p) is called with 0..1 ----
  function player(o) {
    const P = { p: 0, playing: false, raf: 0, last: 0 };
    const sl = $(o.slider), pv = $(o.value), bt = $(o.button);
    function set(v) {
      P.p = Math.max(0, Math.min(1, v)); if (sl) sl.value = Math.round(P.p * 1000);
      if (pv) pv.textContent = Math.round(P.p * 100) + '%'; o.set(P.p);
    }
    function label() { if (bt) bt.textContent = t(P.playing ? COM.pause : P.p >= 1 ? COM.replay : COM.play); }
    function tick(ts) {
      if (!P.playing) return;
      const dt = P.last ? Math.min((ts - P.last) / 1000, .05) : 0; P.last = ts;
      set(P.p + dt / o.dur); if (P.p >= 1) { P.playing = false; label(); return; }
      P.raf = requestAnimationFrame(tick);
    }
    function stop() { P.playing = false; if (P.raf) cancelAnimationFrame(P.raf); label(); }
    if (bt) bt.onclick = () => { if (P.playing) { stop(); return; } if (P.p >= 1) set(0); P.playing = true; P.last = 0; label(); P.raf = requestAnimationFrame(tick); };
    if (sl) sl.oninput = e => { stop(); set(+e.target.value / 1000); };
    P.set = set; P.stop = stop; P.label = label; return P;
  }

  // fixed "chips" row for chosen items: buttons with data-k
  const chips = (list, cur, a) => `<div class="chips" role="group">${list.map(([k, n]) => `<button class="chip" data-${a}="${esc(k)}" aria-pressed="${String(cur) === String(k)}">${n}</button>`).join('')}</div>`;
  const svgEl = (n, at) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); for (const k in at) e.setAttribute(k, at[k]); return e; };
  // step dots + "Step 2 / 4 · name" line for the three step-by-step labs (needs #dots and #stp)
  function steps(names, cur) {
    const n = names.length, c = Math.min(cur, n - 1);
    $('dots').innerHTML = names.map((x, i) => '<i class="' + (cur >= n || i <= c ? 'd' : '') + '"></i>').join('');
    $('stp').innerHTML = esc(t(COM.step)) + ' <b style="color:var(--tx)">' + Math.min(cur + 1, n) + ' / ' + n + '</b> &middot; ' + esc(t(names[c]));
  }
  g.K = { steps, lang, low, t, $, esc, sm, N, COM, EL, legend, shade, proj, draw, stage, player, chips, svgEl };
})(window);
