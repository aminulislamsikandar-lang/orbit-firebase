// Maths board for Esperto (esperto.html). Used for questions that have a ready-made pack in mboard-packs.js.
// The Esperto character gets small, this board gets big: the question, an animated diagram (a coordinate plane) and the solution steps.
// Nothing here is tapped by the student. Esperto talks and calls the tool show_step(n); the step card and its drawing then appear on their own.
//   MBOARD.packFor(id)        -> the pack for a question id, or null
//   MBOARD.open(pack, root)   -> builds the board inside root (question, empty plane, no steps yet)
//   MBOARD.show(n)            -> reveals steps up to n (the last one animated), marks n as current, returns what Esperto should know
//   MBOARD.tool()             -> the function declaration for Gemini Live
//   MBOARD.promptLines(pack)  -> the instruction lines for Esperto's system prompt
(function (g) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', U = 40, PAD = 12;   // 40 px per unit; the viewBox gets PAD all round
  const S = { pack: null, root: null, shown: 0, cur: 0, svg: null, layers: null, list: null, W: 0, H: 0 };
  const doc = () => g.document;
  const reduced = () => !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const mn = v => String(v).replace('-', '\u2212');   // proper minus sign
  const packFor = id => {
    const P = g.MBOARD_PACKS || {}; id = String(id == null ? '' : id);
    if (P[id]) return P[id];
    const m = id.match(/m10c\d+-[a-z]\d+/); return (m && P[m[0]]) || null;
  };

  // -- maths helpers (also used by the tests) --------------------------------------------------------------
  // where a line ax + by + c = 0 enters and leaves the plane box -> [[x1,y1],[x2,y2]] (null if it misses the box)
  function clipLine(plane, eq) {
    const [a, b, c] = eq, [x0, x1] = plane.x, [y0, y1] = plane.y, pts = [];
    const add = (x, y) => { if (x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9 && !pts.some(p => Math.abs(p[0] - x) < 1e-9 && Math.abs(p[1] - y) < 1e-9)) pts.push([x, y]); };
    if (b !== 0) { add(x0, (-c - a * x0) / b); add(x1, (-c - a * x1) / b); }
    if (a !== 0) { add((-c - b * y0) / a, y0); add((-c - b * y1) / a, y1); }
    return pts.length >= 2 ? [pts[0], pts[1]] : null;
  }
  const onLine = (eq, x, y) => Math.abs(eq[0] * x + eq[1] * y + eq[2]) < 1e-9;

  // -- dom helpers -------------------------------------------------------------------------------------------
  function h(tag, attrs, kids) {
    const e = doc().createElement(tag);
    Object.keys(attrs || {}).forEach(k => k === 'text' ? (e.textContent = attrs[k]) : e.setAttribute(k, attrs[k]));
    (kids || []).forEach(k => k && e.appendChild(k));
    return e;
  }
  function sv(tag, attrs) {
    const e = doc().createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(k => e.setAttribute(k, attrs[k]));
    return e;
  }
  const CSS = `
#mboard{--mbacc:var(--accent,#ff5c93)}
.mb-q{background:var(--surface,#fff);border:1px solid var(--soft,#e8eaef);border-radius:14px;padding:10px 12px;font-size:15px;line-height:1.5;margin:0 0 8px}
.mb-q b{display:block;color:var(--mbacc);font-size:12px;letter-spacing:.3px;margin-bottom:2px}
.mb-fig{position:sticky;top:0;z-index:2;background:var(--bg,#f2f3f6);padding:2px 0 8px}
.mb-fig svg{display:block;width:min(100%,calc(46dvh*var(--mbar,1)));margin:0 auto;background:var(--surface,#fff);border:1px solid var(--soft,#e8eaef);border-radius:14px;max-height:46dvh}
.mb-grid{stroke:var(--soft,#e8eaef);stroke-width:1}
.mb-axis{stroke:var(--muted,#7a8190);stroke-width:1.6}
.mb-tick{fill:var(--muted,#7a8190);font-size:10px;font-family:system-ui,sans-serif}
.mb-pt{fill:var(--text,#1c1f26);transform-box:fill-box;transform-origin:center;animation:mbpop .4s ease both}
.mb-lab{font-size:12.5px;font-weight:700;font-family:system-ui,sans-serif;fill:var(--text,#1c1f26);paint-order:stroke;stroke:var(--surface,#fff);stroke-width:3px;animation:mbfade .5s ease both}
.mb-line{fill:none;stroke-width:2.6;stroke-linecap:round}
.mb-ln{font-size:12px;font-weight:700;font-family:system-ui,sans-serif;paint-order:stroke;stroke:var(--surface,#fff);stroke-width:3px;animation:mbfade .5s ease both}
.mb-ring{fill:none;stroke:#16a34a;stroke-width:2.4;transform-box:fill-box;transform-origin:center;animation:mbring 1s ease-out 3 both}
.mb-poly{animation:mbfadep .9s ease both}
.mb-steps{display:flex;flex-direction:column;gap:8px}
.mb-step{background:var(--surface,#fff);border:1px solid var(--soft,#e8eaef);border-left:4px solid var(--soft,#e8eaef);border-radius:12px;padding:9px 12px;opacity:.62;transition:opacity .4s,border-color .4s}
.mb-step.cur{opacity:1;border-left-color:var(--mbacc)}
.mb-step.new{animation:mbslide .5s ease both}
.mb-step h3{margin:0 0 4px;font-size:15px}
.mb-step h3 i{font-style:normal;color:var(--mbacc);margin-right:6px}
.mb-step div.l{font-size:15px;line-height:1.55}
.mb-step table{border-collapse:collapse;margin:4px 0;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px}
.mb-step td{border:1px solid var(--soft,#e8eaef);padding:3px 12px;text-align:center}
.mb-step td:first-child{font-weight:700;color:var(--mbacc)}
.mb-wait{color:var(--muted,#7a8190);text-align:center;font-size:14px;padding:10px 0}
@keyframes mbpop{0%{transform:scale(0)}70%{transform:scale(1.5)}100%{transform:scale(1)}}
@keyframes mbfade{from{opacity:0}to{opacity:1}}
@keyframes mbfadep{from{opacity:0}to{opacity:.26}}
@keyframes mbring{0%{transform:scale(.4);opacity:1}100%{transform:scale(2.2);opacity:0}}
@keyframes mbslide{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.mb-pt,.mb-lab,.mb-ln,.mb-ring,.mb-poly,.mb-step.new{animation:none}.mb-poly{opacity:.26}.mb-line{transition:none!important}}
`;
  function injectCss() {
    const d = doc(); if (!d || d.getElementById('mb-css')) return;
    const s = d.createElement('style'); s.id = 'mb-css'; s.textContent = CSS; (d.head || d.documentElement).appendChild(s);
  }

  // -- the plane ---------------------------------------------------------------------------------------------
  const X = x => (x - S.pack.plane.x[0]) * U + PAD, Y = y => (S.pack.plane.y[1] - y) * U + PAD;
  function buildPlane() {
    const pl = S.pack.plane, [x0, x1] = pl.x, [y0, y1] = pl.y;
    S.W = (x1 - x0) * U + PAD * 2; S.H = (y1 - y0) * U + PAD * 2;
    const svg = sv('svg', { viewBox: '0 0 ' + S.W + ' ' + S.H, role: 'img', 'aria-label': 'Graph', xmlns: NS });
    svg.style.setProperty('--mbar', String(S.W / S.H));
    const L = { grid: sv('g'), poly: sv('g'), line: sv('g'), pt: sv('g'), lab: sv('g') };
    for (let x = x0; x <= x1; x++) L.grid.appendChild(sv('line', { x1: X(x), y1: Y(y0), x2: X(x), y2: Y(y1), class: x === 0 ? 'mb-axis' : 'mb-grid' }));
    for (let y = y0; y <= y1; y++) L.grid.appendChild(sv('line', { x1: X(x0), y1: Y(y), x2: X(x1), y2: Y(y), class: y === 0 ? 'mb-axis' : 'mb-grid' }));
    for (let x = x0; x <= x1; x++) if (x !== 0) { const t = sv('text', { x: X(x), y: Y(0) + 13, 'text-anchor': 'middle', class: 'mb-tick' }); t.textContent = mn(x); L.grid.appendChild(t); }
    for (let y = y0; y <= y1; y++) if (y !== 0) { const t = sv('text', { x: X(0) - 5, y: Y(y) + 3.5, 'text-anchor': 'end', class: 'mb-tick' }); t.textContent = mn(y); L.grid.appendChild(t); }
    [['x', X(x1) - 8, Y(0) - 6], ['y', X(0) + 8, Y(y1) + 10]].forEach(a => { const t = sv('text', { x: a[1], y: a[2], class: 'mb-tick', style: 'font-style:italic;font-size:12px' }); t.textContent = a[0]; L.grid.appendChild(t); });
    const o = sv('text', { x: X(0) - 5, y: Y(0) + 13, 'text-anchor': 'end', class: 'mb-tick' }); o.textContent = 'O'; L.grid.appendChild(o);
    ['grid', 'poly', 'line', 'pt', 'lab'].forEach(k => svg.appendChild(L[k]));
    S.svg = svg; S.layers = L;
    return svg;
  }
  // draws what step n adds to the diagram. animate = false puts the final picture there at once.
  function drawStep(n, animate) {
    const p = S.pack, st = p.steps[n - 1], L = S.layers, quick = !animate || reduced();
    let at = 0;   // ms: ops of one step play one after another
    (st.draw || []).forEach(op => {
      const tag = e => { e.setAttribute('data-s', String(n)); return e; }, dl = e => { if (!quick) e.style.animationDelay = at + 'ms'; return e; };
      if (op.t === 'pt') {
        L.pt.appendChild(tag(dl(sv('circle', { cx: X(op.x), cy: Y(op.y), r: 4.6, class: 'mb-pt' })))); at += 260;
      } else if (op.t === 'line') {
        const seg = clipLine(p.plane, op.eq); if (!seg) return;
        const ln = tag(sv('line', { x1: X(seg[0][0]), y1: Y(seg[0][1]), x2: X(seg[1][0]), y2: Y(seg[1][1]), class: 'mb-line', stroke: op.c || '#2563eb', 'data-id': op.id || '' }));
        const len = Math.hypot(X(seg[1][0]) - X(seg[0][0]), Y(seg[1][1]) - Y(seg[0][1]));
        L.line.appendChild(ln);
        if (!quick) {
          ln.style.strokeDasharray = String(len); ln.style.strokeDashoffset = String(len);
          ln.style.transition = 'stroke-dashoffset 1s ease ' + at + 'ms';
          (g.requestAnimationFrame || (f => setTimeout(f, 16)))(() => (g.requestAnimationFrame || (f => setTimeout(f, 16)))(() => { ln.style.strokeDashoffset = '0'; }));
          at += 1000;
        }
        if (op.label && op.at) { const t = tag(dl(sv('text', { x: X(op.at[0]), y: Y(op.at[1]), class: 'mb-ln', fill: op.c || '#2563eb', 'text-anchor': op.anchor || 'start' }))); t.textContent = op.label; if (!quick) t.style.animationDelay = (at - 100) + 'ms'; L.lab.appendChild(t); }
      } else if (op.t === 'ring') {
        L.pt.appendChild(tag(dl(sv('circle', { cx: X(op.x), cy: Y(op.y), r: 9, class: 'mb-ring' })))); at += 300;
      } else if (op.t === 'lab') {
        const t = tag(dl(sv('text', { x: X(op.x) + (op.dx || 6), y: Y(op.y) + (op.dy || -8), class: 'mb-lab', 'text-anchor': (op.dx || 6) < 0 ? 'end' : 'start' }))); t.textContent = op.v; L.lab.appendChild(t); at += 200;
      } else if (op.t === 'poly') {
        const pl = tag(dl(sv('polygon', { points: op.pts.map(q => X(q[0]) + ',' + Y(q[1])).join(' '), fill: op.c || '#16a34a', class: 'mb-poly' })));
        if (quick) pl.style.opacity = '.26';
        L.poly.appendChild(pl); at += 900;
      }
    });
  }
  function clearStep(n) { S.svg.querySelectorAll('[data-s="' + n + '"]').forEach(e => e.remove()); }

  // -- the step cards ----------------------------------------------------------------------------------------
  function stepCard(n, isNew) {
    const st = S.pack.steps[n - 1];
    const card = h('div', { class: 'mb-step' + (isNew && !reduced() ? ' new' : ''), 'data-n': String(n) }, [h('h3', {}, [h('i', { text: String(n) + '.' }), doc().createTextNode(st.title)])]);
    if (st.table) {
      const T = st.table, row = (k, a) => h('tr', {}, [h('td', { text: k })].concat(a.map(v => h('td', { text: mn(v) }))));
      card.appendChild(h('table', {}, [row('x', T.xs), row('y', T.ys)]));
    }
    (st.lines || []).forEach((l, i) => { const d = h('div', { class: 'l', text: l }); if (isNew && !reduced()) { d.style.animation = 'mbfade .5s ease ' + (150 + i * 180) + 'ms both'; } card.appendChild(d); });
    return card;
  }
  function mark(n) {
    S.list.querySelectorAll('.mb-step').forEach(c => c.classList.toggle('cur', c.getAttribute('data-n') === String(n)));
    const c = S.list.querySelector('.mb-step.cur');
    if (c && c.scrollIntoView) { try { c.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); } catch (e) { /* old browser */ } }
  }

  // -- public ------------------------------------------------------------------------------------------------
  function open(pack, root) {
    if (!pack || !root) return false;
    injectCss();
    S.pack = pack; S.root = root; S.shown = 0; S.cur = 0;
    root.textContent = '';
    root.appendChild(h('div', { class: 'mb-q' }, [h('b', { text: pack.label || '' }), doc().createTextNode(pack.question)]));
    const fig = h('div', { class: 'mb-fig' }); fig.appendChild(buildPlane()); root.appendChild(fig);
    S.list = h('div', { class: 'mb-steps' }, [h('div', { class: 'mb-wait', id: 'mbwait', text: '…' })]); root.appendChild(S.list);
    return true;
  }
  function info(n) {
    const p = S.pack, st = p.steps[n - 1];
    return {
      result: 'ok', step: n, of: p.steps.length, title: st.title, on_board: (st.lines || []).join(' | '),
      next: n < p.steps.length ? 'Step ' + (n + 1) + ' of ' + p.steps.length + ': ' + p.steps[n].title : 'This was the last step. Now say the final answer once, slowly: ' + p.answer
    };
  }
  // reveals steps up to n; the last new one is animated. A step number already shown replays that step's drawing (Esperto explains it again).
  function show(n) {
    const p = S.pack; if (!p) return { error: 'no board is open' };
    n = Math.floor(Number(n));
    if (!(n >= 1 && n <= p.steps.length)) return { error: 'step must be a whole number from 1 to ' + p.steps.length };
    const w = S.list.querySelector('#mbwait'); if (w) w.remove();
    if (n > S.shown) {
      for (let i = S.shown + 1; i <= n; i++) { S.list.appendChild(stepCard(i, i === n)); drawStep(i, i === n); }
      S.shown = n;
    } else { clearStep(n); drawStep(n, true); }
    S.cur = n; mark(n);
    return info(n);
  }
  const state = () => ({ shown: S.shown, cur: S.cur, steps: S.pack ? S.pack.steps.length : 0 });
  const active = () => !!S.pack;
  function close() { if (S.root) S.root.textContent = ''; S.pack = null; S.root = null; S.shown = S.cur = 0; }

  const tool = () => ({
    name: 'show_step',
    description: 'Show step n of the prepared solution on the student board, with its drawing. Call it at the moment you start explaining step n (1 for the first). Calling it again with a step already shown replays that step.',
    parameters: { type: 'OBJECT', properties: { n: { type: 'INTEGER', description: 'Step number, starting at 1.' } }, required: ['n'] }
  });
  function promptLines(pack) {
    const N = pack.steps.length;
    return [
      'MATHS BOARD MODE. The student opened this exact textbook question in the Jonaki app: """' + pack.question + '""" (' + (pack.label || '') + ').',
      'A prepared and CHECKED solution of ' + N + ' steps is shown on a big board with an animated diagram; your robot face is small on top. Do not greet. Do not solve or calculate on your own: follow the prepared solution below, it is correct.',
      'How to teach: say in one short sentence what the question asks. Then for each step call show_step(n) at the moment you start it (the card and the drawing appear and animate by themselves), and explain it in your own spoken words in 2 to 4 short sentences: what we do and why. Do not read the board word by word. Then check with ONE tiny question or wait for the student to react, and move to the next step only when they are ready. Never call show_step with a number above ' + N + '.',
      'If the student did not understand a step, explain that same step again in a different, simpler way (you may call show_step with the same number to replay the drawing). If the student asks a doubt, answer it, then continue where you were. Never ask the student to press anything, everything moves when you call show_step.',
      'After the last step say the final answer once, slowly, and ask if the student wants to try a similar question. Use only the show_step tool to put things on the board.',
      'The prepared solution (teaching notes for you, the student does not see the notes):'
    ].concat(pack.steps.map((s, i) => 'Step ' + (i + 1) + ' - ' + s.title + '. On the board: ' + (s.lines || []).join(' ; ') + (s.table ? ' (a table of x and y values)' : '') + '. Note: ' + s.note))
      .concat(['Final answer: ' + pack.answer]);
  }

  g.MBOARD = { packFor, open, show, tool, promptLines, active, close, state, _t: { clipLine, onLine } };
})(typeof window !== 'undefined' ? window : globalThis);
