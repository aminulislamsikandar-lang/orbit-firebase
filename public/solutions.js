// solutions.js - "Solution" (সমাধান) button next to "AI Answer": shows a ready-made, exam-format answer from solutions-data.js.
// No AI call and no network: the data file is cached by the service worker, so it also works offline.
// One renderer draws every solution, so a design change here changes all answers at once.
(function (g) {
  const OPEN = {};
  const data = () => g.SOLN_DATA || {};
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // text -> html: escape first, then **bold**, {{top|bottom}} fractions and line breaks
  const rich = s => esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\{\{([^|{}]+)\|([^|{}]+)\}\}/g, '<span class="sl-fr"><span>$1</span><span>$2</span></span>')
    .replace(/\n/g, '<br>');
  const ladder = rows => '<table class="sl-lad">' + (rows || []).map(r => '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>';
  function block(b) {
    if (!b) return '';
    if (b.t === 'p') return '<p>' + rich(b.x) + '</p>';
    if (b.t === 'lbl') return '<p class="sl-lbl">' + rich(b.x) + '</p>';
    if (b.t === 'ans') return '<p class="sl-ans">' + rich(b.x) + '</p>';
    if (b.t === 'note') return '<p class="sl-note">' + rich(b.x) + '</p>';
    if (b.t === 'ladder') return '<div class="sl-w">' + (b.cols || []).map(ladder).join('') + (b.eq ? '<div class="sl-eq">' + rich(b.eq) + '</div>' : '') + '</div>';
    return '';
  }
  const blocks = a => (a || []).map(block).join('');
  function body(s) {
    if (!s) return '';
    if (s.parts) return s.parts.map(p => '<div class="sl-part"><h4>' + esc(p.h || '') + '</h4>' + blocks(p.blocks) + '</div>').join('') + blocks(s.tail);
    return blocks(s.blocks);
  }
  const has = id => !!data()[id];
  const CSS = '.btn.sec{background:transparent;color:var(--tx);border:1px solid var(--ln)}'
    + '.sl-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}'
    + '.sl-box{background:var(--ans);border-radius:14px;padding:12px 14px;margin-top:12px;overflow-wrap:anywhere}'
    + '.sl-head{font-weight:700;text-decoration:underline;margin:0 0 4px}'
    + '.sl-box p{margin:8px 0}.sl-box h4{margin:0 0 6px;font-size:16px}'
    + '.sl-part{border-top:1px solid var(--ln);padding-top:10px;margin-top:10px}.sl-part:first-of-type{border-top:0;padding-top:0;margin-top:4px}'
    + '.sl-w{display:flex;gap:20px;align-items:center;flex-wrap:wrap;margin:8px 0}'
    + '.sl-lad{border-collapse:collapse;font-variant-numeric:tabular-nums}.sl-lad th{border-right:2px solid var(--tx);padding:0 10px;font-weight:600;text-align:right}.sl-lad td{padding:0 12px;text-align:right}.sl-lad tr:not(:last-child) td{border-bottom:1px solid var(--mut)}'
    + '.sl-eq{font-size:17px}.sl-lbl{font-weight:700;text-decoration:underline}.sl-note{color:var(--mut);font-size:14px}'
    + '.sl-ans{background:var(--card);border:1px solid var(--ln);border-radius:8px;padding:6px 10px;font-weight:700}'
    + '.sl-fr{display:inline-block;vertical-align:middle;text-align:center;line-height:1.5;margin:0 3px}.sl-fr>span{display:block;padding:0 6px}.sl-fr>span:first-child{border-bottom:1.5px solid currentColor}';
  try { if (g.document && !g.document.getElementById('sl-css')) { const st = g.document.createElement('style'); st.id = 'sl-css'; st.textContent = CSS; g.document.head.appendChild(st); } } catch (e) {}
  const redraw = () => { if (typeof g.draw === 'function') g.draw(); };
  g.SOLN = {
    has,
    isOpen: id => !!OPEN[id],
    // the button that sits next to "AI Answer" ('' when this question has no ready solution)
    btn: id => has(id) ? '<button class="btn sec" data-act="soln" data-id="' + esc(id) + '" aria-expanded="' + !!OPEN[id] + '">Solution</button>' : '',
    // the answer itself, drawn under the buttons while the Solution button is on
    panel: id => has(id) && OPEN[id] ? '<div class="sl-box"><p class="sl-head">সমাধান:</p>' + body(data()[id]) + '</div>' : '',
    toggle: id => { if (has(id)) { OPEN[id] = !OPEN[id]; redraw(); } },
    render: id => body(data()[id]),
    _rich: rich
  };
})(typeof window !== 'undefined' ? window : globalThis);
