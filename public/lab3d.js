// public/lab3d.js - "Lab aur 3D" for a chapter: 3D models and virtual-lab prototypes the chapter menu (public/chmenu.js) opens on its own page (NAV.page 'chlab').
// ITEMS is the list per chapter, keyed "<course id>|<chapter no>". To add a new prototype later, push one more object into that chapter's list:
//   { t: '3d' | 'lb', ic: emoji, n: name, d: one line, e: equation or topic, u: link of the prototype }
// u is a path inside Orbit such as /lab/mg-ribbon.html (the prototype's single HTML file, copied into public/lab/). It opens INSIDE the app in an iframe (Kholo -> viewer with a Wapas button), never as an outside link.
// An item with u '' shows "Jaldi aa raha hai" (disabled) until its HTML file is added.
// The "Dekha" ticks stay on this phone (localStorage orbit.lab3d.<uid>), like the Chapter test results.
(function () {
  'use strict';
  const g = window;
  const A = '/lab/';
  const CH10_1 = [
    { t: '3d', ic: '⚖️', n: 'Equation Balancer 3D', d: 'Coefficient badhao-ghatao, dono taraf ke atom barabar karo.', e: 'H₂ + O₂ → H₂O', u: A + 'equation-balancer.html' },
    { t: '3d', ic: '🔀', n: 'Reaction Animation 3D', d: '4 types ki reaction me bonds tootte aur bante dekho.', e: 'Combination, Decomposition, Displacement, Double displacement', u: A + 'reaction-animation.html' },
    { t: '3d', ic: '🔥', n: 'Redox 3D', d: 'Oxygen kis se kis ke paas gaya? Oxidation aur reduction.', e: 'CuO + H₂ → Cu + H₂O', u: A + 'redox-3d.html' },
    { t: '3d', ic: '🌡️', n: 'Exothermic vs Endothermic', d: 'Atom level par bond todna aur banana, saath me energy diagram.', e: 'CaO + H₂O  |  NH₄⁺ + OH⁻', u: A + 'exo-endo.html' },
    { t: 'lb', ic: '✨', n: 'Mg ribbon jalana', d: 'Activity 1.1: ribbon saaf karo, jalao, safed ash dekho.', e: '2Mg + O₂ → 2MgO', u: A + 'mg-ribbon.html' },
    { t: 'lb', ic: '🔩', n: 'Fe nail + CuSO₄', d: 'Nail ko CuSO₄ me daalo, rang badalta dekho.', e: 'Fe + CuSO₄ → FeSO₄ + Cu', u: A + 'fe-cuso4.html' },
    { t: 'lb', ic: '⚪', n: 'Na₂SO₄ + BaCl₂', d: 'Boondein daalo aur safed precipitate banta dekho.', e: 'Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl', u: A + 'na2so4-bacl2.html' }
  ];
  const ITEMS = { 'c10-science-as|1': CH10_1, 'c10-science|1': CH10_1 };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => { const u = g.orbitUser ? g.orbitUser() : null; return (u && u.uid) || ''; };
  const KEY = 'orbit.lab3d.';
  const readSeen = () => { try { const o = JSON.parse(g.localStorage.getItem(KEY + uid()) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  const writeSeen = o => { try { g.localStorage.setItem(KEY + uid(), JSON.stringify(o)); } catch (e) { /* storage blocked */ } };
  const S = { flt: 'all', open: null };
  const okUrl = u => /^\/lab\/[A-Za-z0-9._-]+\.html$/.test(u || '');
  const get = (c, ch) => (c && ch && ITEMS[c.id + '|' + ch.no]) || [];

  // the page body (index.html chLabPageHTML adds the Back row and the heading)
  function pageHTML(c, ch) {
    const all = get(c, ch);
    const cur = S.open && all.find(x => x.u === S.open);
    if (cur && okUrl(cur.u)) return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:10px 0"><button class="chip" data-lb="close" style="margin:0">← Wapas</button><b style="font-size:14px">${esc(cur.ic)} ${esc(cur.n)}</b></div>
      <iframe src="${esc(cur.u)}" title="${esc(cur.n)}" sandbox="allow-scripts" loading="lazy" style="width:100%;height:calc(100vh - 190px);min-height:440px;border:1px solid var(--ln);border-radius:12px;background:#fff"></iframe>`;
    if (!all.length) return '<p class="mut" style="margin-top:18px">Abhi is chapter ke 3D aur lab nahi hain.</p>';
    const seen = readSeen(), n = all.filter(x => seen[x.u]).length;
    const list = all.filter(x => S.flt === 'all' || x.t === S.flt);
    const chip = (f, t) => `<button class="chip" data-lb="flt" data-f="${f}" aria-pressed="${S.flt === f}">${t}</button>`;
    return `<p class="mut" style="margin:8px 0">Dekha: ${n} / ${all.length}</p>
      <div class="chips" role="group">${chip('all', 'Sab')}${chip('3d', '3D Model')}${chip('lb', 'Virtual Lab')}</div>
      ${list.map(x => `<div class="card" style="margin:10px 0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="font-size:28px" aria-hidden="true">${esc(x.ic)}</span><b style="font-size:12px">${x.t === '3d' ? '3D' : 'LAB'}</b></div>
        <h2 class="sec" style="margin:4px 0 2px">${esc(x.n)}</h2><p class="mut" style="margin:0 0 4px;font-size:14px">${esc(x.d)}</p><p style="margin:0 0 8px;font-size:13px;font-weight:600">${esc(x.e)}</p>
        <div style="display:flex;gap:8px;align-items:center">${okUrl(x.u) ? `<button class="btn" data-lb="open" data-u="${esc(x.u)}" style="margin:0;flex:1;text-align:center">Kholo</button>` : '<button class="btn" disabled aria-disabled="true" style="margin:0;flex:1;opacity:.6">Jaldi aa raha hai</button>'}<button class="chip" data-lb="seen" data-u="${esc(x.u)}" aria-pressed="${!!seen[x.u]}" style="margin:0">${seen[x.u] ? '✓ Dekha' : 'Dekha?'}</button></div></div>`).join('')}`;
  }

  g.document.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-lb]') : null;
    if (!b) return;
    const a = b.dataset.lb, redraw = () => { if (typeof g.draw === 'function') g.draw(); };
    if (a === 'flt') { S.flt = b.dataset.f === '3d' || b.dataset.f === 'lb' ? b.dataset.f : 'all'; redraw(); }
    else if (a === 'seen') { const o = readSeen(); if (o[b.dataset.u]) delete o[b.dataset.u]; else o[b.dataset.u] = 1; writeSeen(o); redraw(); }
    else if (a === 'open') { if (!okUrl(b.dataset.u)) return; const o = readSeen(); o[b.dataset.u] = 1; writeSeen(o); S.open = b.dataset.u; redraw(); g.scrollTo && g.scrollTo(0, 0); }   // opening counts as seen; the prototype opens inside the app
    else if (a === 'close') { S.open = null; redraw(); }
  });

  g.LAB3D = { ITEMS, get, pageHTML, reset() { S.open = null; }, count: (c, ch) => get(c, ch).length, _state: S };
})();
