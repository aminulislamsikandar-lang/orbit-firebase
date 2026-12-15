// solutions.js - "Solution" (সমাধান) button next to "AI Answer": opens a ready-made, exam-format answer from solutions-data.js.
// The answer is drawn as its own standalone page inside a full-screen frame, so it has its own fonts and colours and does NOT follow the app theme.
// A small see-through button at the bottom-right minimises it (hides it; opening again keeps the scroll position).
// No AI call and no network except the font: the data file is cached by the service worker, so it also works offline.
(function (g) {
  const data = () => g.SOLN_DATA || {};
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // text -> html: escape first, then **bold**, {{top|bottom}} fractions, line breaks (spaces after a line break become an indent)
  const rich = s => esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\{\{([^|{}]+)\|([^|{}]+)\}\}/g, '<span style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.5;margin:0 4px"><span style="display:block;border-bottom:1.5px solid #222;padding:0 8px">$1</span><span style="display:block">$2</span></span>')
    .replace(/\n( *)/g, (m, sp) => '<br>' + '&nbsp;'.repeat(sp.length));
  const ladder = rows => '<table>' + (rows || []).map(r => '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>';
  function block(b) {
    if (!b) return '';
    if (b.t === 'p') return '<p>' + rich(b.x) + '</p>';
    if (b.t === 'lbl') return '<p class="sol">' + rich(b.x) + '</p>';
    if (b.t === 'ans') return '<p class="ans">' + rich(b.x) + '</p>';
    if (b.t === 'note') return '<p style="color:#666;font-size:14px">' + rich(b.x) + '</p>';
    if (b.t === 'ladder') return '<div class="w">' + (b.cols || []).map(ladder).join('') + (b.eq ? '<div class="eq">' + rich(b.eq) + '</div>' : '') + '</div>';
    return '';
  }
  const blocks = a => (a || []).map(block).join('');
  function body(s) {
    if (!s) return '';
    if (s.parts) return s.parts.map(p => '<section><h3>' + esc(p.h || '') + '</h3>' + blocks(p.blocks) + '</section>').join('') + (s.tail ? '<section>' + blocks(s.tail) + '</section>' : '');
    return '<section>' + blocks(s.blocks) + '</section>';
  }
  // Same look as the approved preview pages (Exercise 1.1 Q1-Q4). The last rule only leaves room under the text for the minimise button.
  const PAGE_CSS = 'body{margin:0;background:#f4f6f5;color:#161616;font:16px/1.7 "Noto Sans Bengali",system-ui,sans-serif}main{max-width:640px;margin:auto;padding:16px}\n'
    + '.card{background:#fff;border:1px solid #dde3df;border-radius:14px;padding:16px}h2{font-size:15px;margin:0;color:#1b7f4b}h3{font-size:17px;margin:0 0 8px}p{margin:8px 0}\n'
    + 'section{border-top:1px solid #e6e9e7;padding-top:14px;margin-top:14px}.w{display:flex;gap:24px;align-items:center;flex-wrap:wrap}\n'
    + 'table{border-collapse:collapse;font-variant-numeric:tabular-nums}th{border-right:2px solid #333;padding:0 10px;font-weight:600;text-align:right}td{padding:0 12px;text-align:right}tr:not(:last-child) td{border-bottom:1px solid #999}\n'
    + '.eq{font-size:17px}.ans{background:#eaf5ee;border-radius:8px;padding:6px 10px;font-weight:700}.sol{font-weight:700;text-decoration:underline}main{padding-bottom:72px}';
  const has = id => !!data()[id];
  // only the button row follows the app theme; the solution itself never does
  const BTN_CSS = '.btn.sec{background:transparent;color:var(--tx);border:1px solid var(--ln)}.sl-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}';
  try { if (g.document && !g.document.getElementById('sl-css')) { const st = g.document.createElement('style'); st.id = 'sl-css'; st.textContent = BTN_CSS; g.document.head.appendChild(st); } } catch (e) {}
  // the complete standalone HTML page of one solution
  function doc(id) {
    const s = data()[id];
    if (!s) return '';
    return '<!doctype html><html lang="as"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc((s.ex || '') + ' Q' + (s.no || '')) + '</title>'
      + '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700&display=swap" rel="stylesheet"><style>' + PAGE_CSS + '</style>'
      + '<main><div class="card"><h2>' + esc(s.ex || '') + ' · প্ৰশ্ন ' + esc(s.no || '') + '</h2><p><b>' + esc(s.q || '') + '</b></p><p class="sol">সমাধান:</p>' + body(s) + '</div></main></html>';
  }
  const FULL = {};   // id -> its full-screen layer (kept after minimise so reopening is instant and keeps the scroll position)
  let current = null;
  const doc_ = () => g.document;
  function lock(on) { try { doc_().body.style.overflow = on ? 'hidden' : ''; } catch (e) {} }
  function minimise() {
    if (!current) return;
    const el = FULL[current];
    if (el) el.style.display = 'none';
    current = null;
    lock(false);
  }
  function open(id) {
    const d = doc_();
    if (!d || !has(id)) return;
    if (current && current !== id) minimise();
    let el = FULL[id];
    if (!el) {
      el = d.createElement('div');
      el.className = 'sl-full';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', 'সমাধান');
      el.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;z-index:2147483000;background:#f4f6f5;margin:0;padding:0';
      const fr = d.createElement('iframe');
      fr.title = 'সমাধান';
      fr.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;border:0;display:block;background:#f4f6f5';
      fr.setAttribute('sandbox', ''); fr.srcdoc = doc(id);   // empty sandbox: no scripts, no storage, no access to the app; the page is plain HTML + CSS
      const bt = d.createElement('button');
      bt.type = 'button';
      bt.className = 'sl-min';
      bt.setAttribute('aria-label', 'Solution chhota karo');
      bt.title = 'Minimise';
      const NS = 'http://www.w3.org/2000/svg', sv = d.createElementNS(NS, 'svg'), pa = d.createElementNS(NS, 'path');   // arrow icon built from DOM nodes (no innerHTML)
      [['viewBox', '0 0 24 24'], ['width', '18'], ['height', '18'], ['aria-hidden', 'true']].forEach(a => sv.setAttribute(a[0], a[1]));
      [['d', 'M5 9l7 7 7-7'], ['fill', 'none'], ['stroke', '#fff'], ['stroke-width', '2.6'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round']].forEach(a => pa.setAttribute(a[0], a[1]));
      sv.appendChild(pa); bt.appendChild(sv);
      bt.style.cssText = 'position:absolute;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.28);opacity:.6;display:flex;align-items:center;justify-content:center;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent';
      bt.addEventListener('click', minimise);
      el.appendChild(fr);
      el.appendChild(bt);
      d.body.appendChild(el);
      FULL[id] = el;
    }
    el.style.display = 'block';
    current = id;
    lock(true);
  }
  try { if (g.document) g.document.addEventListener('keydown', e => { if (e.key === 'Escape' && current) minimise(); }); } catch (e) {}
  g.SOLN = {
    has,
    isOpen: id => current === id,
    // the button that sits next to "AI Answer" ('' when this question has no ready solution)
    btn: id => has(id) ? '<button class="btn sec" data-act="soln" data-id="' + esc(id) + '" aria-haspopup="dialog">Solution</button>' : '',
    // the answer no longer sits inside the question card: it opens full-screen, so nothing is drawn here
    panel: () => '',
    toggle: id => { if (has(id)) open(id); },
    minimise,
    doc,
    _rich: rich
  };
})(typeof window !== 'undefined' ? window : globalThis);
