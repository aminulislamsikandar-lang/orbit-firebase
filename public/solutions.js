// solutions.js - "Solution" (সমাধান) button next to "AI Answer": opens a ready-made, exam-format answer from solutions-data.js.
// The answer is drawn as its own standalone page inside a full-screen frame, so it has its own fonts and colours and does NOT follow the app theme.
// A small see-through button at the bottom-right minimises it (hides it; opening again keeps the scroll position).
// No AI call. The answers are split by chapter: /solutions-data.js is a small index (which question ids have a Solution) and /solutions/<chapter>.js holds the answers of one chapter.
// A chapter file is downloaded the first time a Solution of that chapter is shown or opened, and the service worker keeps it, so it works offline after that.
// A scissor button beside it ("Snip") lets the student drag a rectangle over a part of the solution; a small chat sheet at the bottom then explains that part with AI.
(function (g) {
  const data = () => g.SOLN_DATA || {};
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FRAC = (t, b) => '<span style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.5;margin:0 4px"><span style="display:block;border-bottom:1.5px solid #222;padding:0 8px">' + t + '</span><span style="display:block">' + b + '</span></span>';
  // {{top|bottom}} -> stacked fraction; the top and the bottom may hold fractions themselves ({{1 – {{9|16}}|1 + {{9|16}}}})
  function fracs(s) {
    let out = '', i = 0;
    while (i < s.length) {
      if (s[i] === '{' && s[i + 1] === '{') {
        let d = 1, j = i + 2;
        while (j < s.length && d > 0) {
          if (s[j] === '{' && s[j + 1] === '{') { d++; j += 2; } else if (s[j] === '}' && s[j + 1] === '}') { d--; j += 2; } else j++;
        }
        if (d !== 0) { out += s.slice(i); break; }
        const inner = s.slice(i + 2, j - 2);
        let k = 0, dd = 0, cut = -1;
        for (; k < inner.length; k++) {
          if (inner[k] === '{' && inner[k + 1] === '{') { dd++; k++; } else if (inner[k] === '}' && inner[k + 1] === '}') { dd--; k++; } else if (inner[k] === '|' && dd === 0) { cut = k; break; }
        }
        out += cut < 0 ? s.slice(i, j) : FRAC(fracs(inner.slice(0, cut)), fracs(inner.slice(cut + 1)));
        i = j;
      } else { out += s[i]; i++; }
    }
    return out;
  }
  // text -> html: escape first, then **bold**, {{top|bottom}} fractions, line breaks (spaces after a line break become an indent)
  const rich = s => fracs(esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'))
    .replace(/\n( *)/g, (m, sp) => '<br>' + '&nbsp;'.repeat(sp.length));
  const ladder = rows => '<table>' + (rows || []).map(r => '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>';
  const figHTML = (svg, cap) => '<div style="text-align:center;margin:10px 0">' + String(svg || '').replace(/^<svg /, '<svg style="max-width:100%;height:auto" ') + (cap ? '<p style="color:#555;font-size:13px;margin:2px 0 0">' + rich(cap) + '</p>' : '') + '</div>';
  function block(b) {
    if (!b) return '';
    if (b.t === 'p') return '<p>' + rich(b.x) + '</p>';
    if (b.t === 'lbl') return '<p class="sol">' + rich(b.x) + '</p>';
    if (b.t === 'ans') return '<p class="ans">' + rich(b.x) + '</p>';
    if (b.t === 'ar') return '<p class="ar" dir="rtl">' + rich(b.x) + '</p>';   // an Arabic line; **bold** marks the answer word (green highlight)
    if (b.t === 'tr') return '<p class="tr">' + rich(b.x) + '</p>';   // its translation under it
    if (b.t === 'note') return '<p style="color:#666;font-size:14px">' + rich(b.x) + '</p>';
    if (b.t === 'table') {   // frequency / working tables: b.head = [column titles], b.rows = [[cells]] (cells may use **bold** and {{fractions}})
      const th = h => '<th style="border:1px solid #b8c4bd;background:#eef3f0;padding:4px 10px;text-align:center;font-weight:600">' + rich(h) + '</th>';
      const td = c => '<td style="border:1px solid #cdd6d0;padding:4px 10px;text-align:center">' + rich(c) + '</td>';
      return '<div style="overflow-x:auto;margin:8px 0"><table style="border-collapse:collapse;margin:0 auto"><tr>' + (b.head || []).map(th).join('') + '</tr>' + (b.rows || []).map(r => '<tr>' + r.map(td).join('') + '</tr>').join('') + '</table></div>';
    }
    if (b.t === 'fig') return figHTML(b.svg, b.cap);   // a drawn diagram (plain SVG kept in the data), centred, never wider than the page
    if (b.t === 'ladder') return '<div class="w">' + (b.cols || []).map(ladder).join('') + (b.eq ? '<div class="eq">' + rich(b.eq) + '</div>' : '') + '</div>';
    return '';
  }
  const blocks = a => (a || []).map(block).join('');
  function body(s) {
    if (!s) return '';
    const lead = (Array.isArray(s.fig) ? s.fig : s.fig ? [s.fig] : []).map(v => figHTML(v)).join('');   // s.fig: the diagram(s) that belong to the whole question, shown before the working
    if (s.parts) return lead + s.parts.map(p => '<section><h3>' + rich(p.h || '') + '</h3>' + blocks(p.blocks) + '</section>').join('') + (s.tail ? '<section>' + blocks(s.tail) + '</section>' : '');
    return lead + '<section>' + blocks(s.blocks) + '</section>';
  }
  // Same look as the approved preview pages (Exercise 1.1 Q1-Q4). The last rule only leaves room under the text for the minimise button.
  const PAGE_CSS = 'body{margin:0;background:#f4f6f5;color:#161616;font:16px/1.7 "Noto Sans Bengali",system-ui,sans-serif}main{max-width:640px;margin:auto;padding:16px}\n'
    + '.card{background:#fff;border:1px solid #dde3df;border-radius:14px;padding:16px}h2{font-size:15px;margin:0;color:#1b7f4b}h3{font-size:17px;margin:0 0 8px}p{margin:8px 0}\n'
    + 'section{border-top:1px solid #e6e9e7;padding-top:14px;margin-top:14px}.w{display:flex;gap:24px;align-items:center;flex-wrap:wrap}\n'
    + 'table{border-collapse:collapse;font-variant-numeric:tabular-nums}th{border-right:2px solid #333;padding:0 10px;font-weight:600;text-align:right}td{padding:0 12px;text-align:right}tr:not(:last-child) td{border-bottom:1px solid #999}\n'
    + '.eq{font-size:17px}.ans{background:#eaf5ee;border-radius:8px;padding:6px 10px;font-weight:700}.sol{font-weight:700;text-decoration:underline}main{padding-bottom:72px}';
  // ---- which ids have a Solution (small index) and on-demand loading of a chapter file ----
  const pref = id => String(id).split('-')[0];                        // 'm10c6-f2' -> 'm10c6'
  let SET = null;
  const idset = () => { if (!SET) { SET = new Set(); const I = g.SOLN_INDEX || {}; Object.keys(I).forEach(k => I[k].forEach(i => SET.add(i))); } return SET; };
  // An entry may carry med:'Assamese' (shown only to students in that medium; unknown medium = shown) and lang:'ar' (Arabic page: right-to-left lines, Arabic font).
  const has = id => {
    const s = data()[id];
    if (s) {
      if (s.med) { try { const m = (typeof NAV !== 'undefined' && NAV && NAV.med) || ''; if (m && m !== s.med) return false; } catch (e) { /* unknown medium: show it */ } }
      return true;
    }
    return idset().has(id);
  };
  const word = id => String(((data()[id] || {}).lbl) || 'সমাধান:').replace(/:\s*$/, '');   // "সমাধান" for maths, "উত্তৰ" for the Arabic Answer pages
  const LOADING = {};                                                    // chapter prefix -> pending load (one download per chapter)
  const ensure = id => {
    if (data()[id]) return Promise.resolve();
    const pf = pref(id);
    if (!/^[A-Za-z0-9]+$/.test(pf) || !has(id) || !g.document || !g.document.head) return Promise.reject(new Error('no solution file for ' + id));
    if (LOADING[pf]) return LOADING[pf];
    LOADING[pf] = new Promise((resolve, reject) => {
      const sc = g.document.createElement('script');
      sc.async = true;
      sc.onload = () => { if (data()[id]) resolve(); else { delete LOADING[pf]; reject(new Error('chapter file has no ' + id)); } };
      sc.onerror = () => { delete LOADING[pf]; reject(new Error('could not load ' + pf)); };
      sc.src = '/solutions/' + pf + '.js';
      g.document.head.appendChild(sc);
    });
    return LOADING[pf];
  };
  // only the button row follows the app theme; the solution itself never does
  const BTN_CSS = '.btn.sec{background:transparent;color:var(--tx);border:1px solid var(--ln)}.sl-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}';
  try { if (g.document && !g.document.getElementById('sl-css')) { const st = g.document.createElement('style'); st.id = 'sl-css'; st.textContent = BTN_CSS; g.document.head.appendChild(st); } } catch (e) {}
  const AR_CSS = '\n.ar{font-family:"Noto Naskh Arabic","Amiri","Scheherazade New",serif;font-size:24px;line-height:2;margin:6px 0;text-align:right}.ar b{background:#eaf5ee;color:#1b7f4b;border-radius:6px;padding:0 6px;font-weight:700}.tr{color:#3d4a44;font-size:15px;margin:2px 0 10px}';
  // the complete standalone HTML page of one solution
  function doc(id) {
    const s = data()[id];
    if (!s) return '';
    return '<!doctype html><html lang="as"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc((s.ex || '') + ' Q' + (s.no || '')) + '</title>'
      + '<link href="https://fonts.googleapis.com/css2?family=' + (s.lang === 'ar' ? 'Noto+Naskh+Arabic:wght@400;700&family=' : '') + 'Noto+Sans+Bengali:wght@400;600;700&display=swap" rel="stylesheet"><style>' + PAGE_CSS + (s.lang === 'ar' ? AR_CSS : '') + '</style>'
      + '<main><div class="card"><h2>' + (s.title ? esc(s.title) : esc(s.ex || '') + (s.lang === 'en' ? ' · Question ' : ' · প্ৰশ্ন ') + esc(s.no || '')) + '</h2><p><b>' + esc(s.q || '') + '</b></p>' + (s.qa ? '<p class="ar" dir="rtl">' + esc(s.qa) + '</p>' : '') + '<p class="sol">' + esc(s.lbl || (s.lang === 'en' ? 'Solution:' : 'সমাধান:')) + '</p>' + body(s) + '</div></main></html>';
  }
  const FULL = {};   // id -> its full-screen layer (kept after minimise so reopening is instant and keeps the scroll position)
  let current = null;
  const doc_ = () => g.document;
  function lock(on) { try { doc_().body.style.overflow = on ? 'hidden' : ''; } catch (e) {} }
  function hide() {   // the minimise itself; it leaves the browser history alone
    if (!current) return;
    stopSnip(current);
    const el = FULL[current];
    if (el) el.style.display = 'none';
    current = null;
    lock(false);
  }
  // Mobile Back button: opening a solution adds ONE history entry (a copy of the app's own state + soln:1). Back then minimises the solution, exactly like the
  // minimise button, and the app page behind it stays as it was. The button / Esc / SOLN.minimise take that entry off again, so the history is left as it was found.
  let hist = false, quiet = 0, y0 = 0;   // hist: our entry is on the stack. quiet: until when the next popstate is our own history.back() and must be ignored
  const hh = () => { try { return g.history || null; } catch (e) { return null; } };
  function pushEntry() {
    if (hist) return;   // switching from one solution to another reuses the entry
    const h = hh(); if (!h || !h.pushState) return;
    try { h.pushState(Object.assign({}, h.state || {}, { soln: 1 }), ''); hist = true; } catch (e) {}
  }
  function dropEntry() {
    if (!hist) return;
    hist = false;
    const h = hh(); if (!h || !h.back) return;
    quiet = Date.now() + 1500;
    try { h.back(); } catch (e) { quiet = 0; }
  }
  function minimise() { hide(); dropEntry(); }
  // ---------------------------------------------------------------- Snip: scissor button -> drag a rectangle on the solution -> a small chat sheet explains that part.
  // The solution page lives in a frame with no scripts. Its sandbox allows only "same-origin", so the app (not the page) can look at it: where the lines are, and a picture of the
  // picked part (html2canvas, loaded only when the scissor is used). While the chat is open only the frame's SIZE changes, never its content.
  const PART = {};   // id -> { fr, min, snipB, ov, sheet, ... } (the pieces around one full-screen layer)
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, css, text) => { const e = doc_().createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = text; return e; };
  function svgIcon(items, stroke) {
    const d = doc_(), sv = d.createElementNS(NS, 'svg');
    [['viewBox', '0 0 24 24'], ['width', '18'], ['height', '18'], ['aria-hidden', 'true'], ['fill', 'none'], ['stroke', stroke || '#fff'], ['stroke-width', '2.2'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round']].forEach(a => sv.setAttribute(a[0], a[1]));
    items.forEach(it => { const n = d.createElementNS(NS, it[0]); Object.keys(it[1]).forEach(k => n.setAttribute(k, it[1][k])); sv.appendChild(n); });
    return sv;
  }
  const SCISSORS = [['circle', { cx: 6, cy: 6, r: 3 }], ['path', { d: 'M8.1 8.1L12 12' }], ['path', { d: 'M20 4L8.1 15.9' }], ['circle', { cx: 6, cy: 18, r: 3 }], ['path', { d: 'M14.8 14.8L20 20' }]];
  const wait = ms => new Promise(r => g.setTimeout(r, ms));

  // ---- readable text of the solution page: fractions as (a)/(b), division ladders as "n ÷ d = q"
  const tidy = s => String(s).replace(/ /g, ' ').split('\n').map(l => l.replace(/[ \t]+/g, ' ').trim()).filter(Boolean).join('\n');
  function ladderText(tb) {
    const rows = Array.from(tb.rows || []).map(r => [String((r.cells[0] || {}).textContent || '').trim(), String((r.cells[1] || {}).textContent || '').trim()]);
    const out = [];
    for (let i = 0; i < rows.length - 1; i++) if (rows[i][0] !== '') out.push(rows[i][1] + ' ÷ ' + rows[i][0] + ' = ' + rows[i + 1][1]);
    return out.length ? out.join(', ') : tidy(tb.textContent || '');
  }
  function nodeText(n) {
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return '';
    const tag = n.tagName;
    if (tag === 'BR') return '\n';
    if (tag === 'TABLE') return '\n' + ladderText(n) + '\n';
    if (tag === 'SPAN' && /inline-block/.test(n.getAttribute('style') || '') && n.children.length === 2) return '(' + tidy(nodeText(n.children[0])) + ')/(' + tidy(nodeText(n.children[1])) + ')';
    const inner = Array.from(n.childNodes).map(nodeText).join('');
    return tag === 'DIV' ? '\n' + inner + '\n' : inner;
  }
  // text of the lines that the rectangle touches (rect in frame pixels), or of the whole page when rect is null
  function collect(d, rect) {
    const out = [];
    d.querySelectorAll('h2,h3,p,.w').forEach(e => {
      if (rect) {
        const r = e.getBoundingClientRect(), oy = Math.min(r.bottom, rect.bottom) - Math.max(r.top, rect.top), ox = Math.min(r.right, rect.right) - Math.max(r.left, rect.left);
        if (oy <= 0 || ox <= 0 || oy < Math.min(r.height, rect.bottom - rect.top) * 0.35) return;
      }
      const t = tidy(nodeText(e));
      if (t) out.push(t);
    });
    return out.join('\n');
  }

  // ---- picture of the picked part
  let h2cP = null;
  function loadH2C() {
    if (g.html2canvas) return Promise.resolve(g.html2canvas);
    if (h2cP) return h2cP;
    h2cP = new Promise((ok, no) => {
      const s = doc_().createElement('script'); s.src = '/html2canvas.min.js';
      s.onload = () => (g.html2canvas ? ok(g.html2canvas) : no(new Error('html2canvas'))); s.onerror = () => no(new Error('html2canvas'));
      doc_().head.appendChild(s);
    }).catch(e => { h2cP = null; throw e; });
    return h2cP;
  }
  async function snapshot(P, rect, sel, all) {   // rect: the picked part in page pixels (scroll already added)
    const w = P.fr.contentWindow, d = P.fr.contentDocument;
    if (!d || !w) throw new Error('frame');
    let url = '', b64 = '';
    try {
      const h2c = await loadH2C();
      if (d.fonts && d.fonts.ready) await Promise.race([d.fonts.ready, wait(1500)]);
      const de = d.documentElement;
      const cv = await h2c(de, { backgroundColor: '#f4f6f5', logging: false, useCORS: true, scale: Math.min(2, Math.max(1, g.devicePixelRatio || 1)), windowWidth: w.innerWidth, windowHeight: Math.max(w.innerHeight, de.scrollHeight) });
      const k = cv.width / Math.max(1, de.clientWidth);
      const cx = Math.max(0, Math.round(rect.left * k)), cy = Math.max(0, Math.round(rect.top * k));
      const cw = Math.min(cv.width - cx, Math.round((rect.right - rect.left) * k)), ch = Math.min(cv.height - cy, Math.round((rect.bottom - rect.top) * k));
      if (cw > 8 && ch > 8) {
        const f = Math.min(1, 1400 / Math.max(cw, ch)), out = doc_().createElement('canvas');
        out.width = Math.max(1, Math.round(cw * f)); out.height = Math.max(1, Math.round(ch * f));
        const c2 = out.getContext('2d'); c2.fillStyle = '#fff'; c2.fillRect(0, 0, out.width, out.height); c2.drawImage(cv, cx, cy, cw, ch, 0, 0, out.width, out.height);
        url = out.toDataURL('image/jpeg', 0.85);
        if (url.length > 700000) url = out.toDataURL('image/jpeg', 0.65);
        b64 = url.split(',')[1] || '';
      }
    } catch (e) { /* no picture (offline, or the library did not load): the text of the picked part is still enough for the AI */ }
    return { sel, all, url, b64 };
  }

  // ---- placing things: the frame shrinks above the chat sheet; the two round buttons ride on top of it; the sheet follows the phone keyboard
  function layout(P) {
    const vv = g.visualViewport, lift = vv ? Math.max(0, Math.round(g.innerHeight - vv.height - vv.offsetTop)) : 0;
    const shown = !!(P.sheet && P.sheet.style.display !== 'none'), h = shown ? P.sheet.offsetHeight : 0, total = h + lift;
    if (P.sheet) P.sheet.style.bottom = lift + 'px';
    P.fr.style.height = shown ? 'calc(100% - ' + total + 'px)' : '100%';
    const bb = 'calc(' + (14 + total) + 'px + env(safe-area-inset-bottom,0px))';
    P.min.style.bottom = bb; P.snipB.style.bottom = bb;
    if (P.ov) P.ov.style.bottom = total + 'px';
  }
  try { if (g.visualViewport) { const re = () => { for (const k in PART) if (FULL[k] && FULL[k].style.display !== 'none') layout(PART[k]); }; g.visualViewport.addEventListener('resize', re); g.visualViewport.addEventListener('scroll', re); } } catch (e) {}

  // ---- the chat sheet
  function setRich(node, text) {   // text + **bold**, built from DOM nodes (never innerHTML)
    node.textContent = '';
    String(text).split(/(\*\*[^*]+\*\*)/).forEach(part => {
      if (/^\*\*[^*]+\*\*$/.test(part)) node.appendChild(mk('b', '', part.slice(2, -2)));
      else if (part) node.appendChild(doc_().createTextNode(part));
    });
  }
  function addMsg(P, who, text) {
    const m = mk('div', 'margin:6px 0;padding:8px 12px;border-radius:12px;max-width:92%;white-space:pre-wrap;overflow-wrap:anywhere;' + (who === 'me' ? 'margin-left:auto;background:#eaf5ee' : 'margin-right:auto;background:#f4f6f5') + (who === 'wait' ? ';color:#666' : '') + (who === 'err' ? ';color:#b3261e;background:#fdecea' : ''));
    if (who === 'wait') {   // the app's green warp stars + the text, until the answer replaces this bubble (public/warp-loader.js animates every canvas.warp)
      m.style.display = 'flex'; m.style.alignItems = 'center'; m.style.gap = '10px';
      const cv = mk('canvas', 'flex:none;display:block;width:36px;height:36px;background:transparent'); cv.className = 'warp'; cv.setAttribute('aria-hidden', 'true');
      m.setAttribute('role', 'status'); m.appendChild(cv); m.appendChild(mk('span', '', text));
    } else setRich(m, text);
    P.msgs.appendChild(m);
    if (who === 'wait' && g.WARP) g.setTimeout(g.WARP.start, 0);
    if (who === 'ai') P.msgs.scrollTop = Math.max(0, m.offsetTop - 4); else P.msgs.scrollTop = P.msgs.scrollHeight;
    return m;
  }
  function buildSheet(id) {
    const P = PART[id], el = FULL[id];
    const sh = mk('div', 'position:absolute;left:0;right:0;margin:0 auto;max-width:680px;bottom:0;z-index:5;display:none;flex-direction:column;max-height:46%;background:#fff;color:#161616;border-radius:16px 16px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.2);border-top:1px solid #dde3df;font:15px/1.6 system-ui,"Noto Sans Bengali",sans-serif;transform:translateY(14px);opacity:0;transition:transform .22s ease,opacity .22s ease');
    sh.setAttribute('role', 'region'); sh.setAttribute('aria-label', 'AI se poochho');
    const head = mk('div', 'display:flex;align-items:center;gap:10px;padding:10px 12px 4px 14px');
    head.appendChild(mk('b', 'flex:1;font-size:14px;color:#1b7f4b', 'AI se poochho'));
    const img = mk('img', 'display:none;height:40px;max-width:36%;object-fit:cover;border-radius:6px;border:1px solid #dde3df;background:#fff');
    img.alt = 'Chuna hua hissa';
    const x = mk('button', 'width:32px;height:32px;border:0;border-radius:50%;background:#f1f3f2;color:#333;font:20px/1 system-ui;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent', '×');
    x.type = 'button'; x.setAttribute('aria-label', 'Chat band karo');
    head.appendChild(img); head.appendChild(x);
    const msgs = mk('div', 'position:relative;flex:1 1 auto;min-height:48px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:2px 14px 6px');
    msgs.setAttribute('aria-live', 'polite');
    const form = mk('div', 'display:flex;gap:8px;align-items:flex-end;padding:6px 12px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid #eef0ef');
    const ta = mk('textarea', 'flex:1;min-width:0;resize:none;border:1px solid #cfd6d2;border-radius:12px;padding:8px 12px;font:15px/1.5 system-ui,"Noto Sans Bengali",sans-serif;max-height:96px;outline:none;background:#fff;color:#161616');
    ta.rows = 1; ta.maxLength = 500; ta.placeholder = 'Is hisse ke baare mein poochho…'; ta.setAttribute('aria-label', 'Apna doubt likho');
    const send = mk('button', 'width:40px;height:40px;flex:none;border:0;border-radius:50%;background:#1b7f4b;color:#fff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .15s ease');
    send.type = 'button'; send.setAttribute('aria-label', 'Bhejo'); send.appendChild(svgIcon([['path', { d: 'M12 19V6' }], ['path', { d: 'M6.5 11.5L12 6l5.5 5.5' }]]));
    form.appendChild(ta); form.appendChild(send);
    const grip = mk('div', 'flex:none;display:flex;justify-content:center;align-items:center;height:22px;cursor:ns-resize;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent');   // drag handle: the whole thin strip at the top of the sheet
    grip.appendChild(mk('div', 'width:40px;height:4px;border-radius:2px;background:#c4cbc7'));
    grip.setAttribute('role', 'separator'); grip.setAttribute('aria-orientation', 'horizontal'); grip.setAttribute('aria-label', 'Chat ka size badlo'); grip.tabIndex = 0;
    sh.appendChild(grip); sh.appendChild(head); sh.appendChild(msgs); sh.appendChild(form);
    el.appendChild(sh);
    Object.assign(P, { sheet: sh, msgs, ta, send, img, busy: false, snap: null });
    // drag the strip up = bigger sheet, down = smaller. Between a small floor and 80% of the visible height; the frame above follows through layout() (ResizeObserver below).
    const limits = () => { const vv = g.visualViewport, base = vv ? vv.height : g.innerHeight; return [Math.min(170, Math.round(base * 0.5)), Math.round(base * 0.8)]; };
    const setH = v => { const L = limits(), h = Math.round(Math.min(L[1], Math.max(L[0], v))); sh.style.height = h + 'px'; sh.style.maxHeight = h + 'px'; };
    let dy0 = 0, h0 = 0, dragging = false;
    grip.addEventListener('pointerdown', e => { if (e.button) return; dragging = true; dy0 = e.clientY; h0 = sh.offsetHeight; try { grip.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    grip.addEventListener('pointermove', e => { if (dragging) setH(h0 + (dy0 - e.clientY)); });
    const endDrag = () => { dragging = false; };
    grip.addEventListener('pointerup', endDrag); grip.addEventListener('pointercancel', endDrag);
    grip.addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); setH(sh.offsetHeight + (e.key === 'ArrowUp' ? 24 : -24)); } });
    x.addEventListener('click', () => closeSheet(id));
    const go = () => { const t = ta.value.trim(); if (t.length >= 2) { ta.value = ''; ta.style.height = 'auto'; askAI(id, t); } };
    send.addEventListener('click', go);
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); go(); } });
    ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.min(96, ta.scrollHeight) + 'px'; });
    try { if (g.ResizeObserver) new g.ResizeObserver(() => layout(P)).observe(sh); } catch (e) {}
    return P;
  }
  function showSheet(id) {
    const P = PART[id]; if (!P.sheet) buildSheet(id);
    P.sheet.style.display = 'flex'; layout(P);
    g.requestAnimationFrame(() => { P.sheet.style.transform = 'none'; P.sheet.style.opacity = '1'; });
  }
  function closeSheet(id) {
    const P = PART[id]; if (!P || !P.sheet) return;
    P.sheet.style.height = ''; P.sheet.style.maxHeight = '46%';   // the next opening starts at the default size again
    P.sheet.style.display = 'none'; P.sheet.style.transform = 'translateY(14px)'; P.sheet.style.opacity = '0'; layout(P);
  }
  const AUTO = 'এই অংশটো সহজ ভাষাত বুজাই দিয়া।';   // "explain this part in simple language" (Assamese: the book is Assamese medium)
  async function askAI(id, text) {
    const P = PART[id], s = data()[id], B = g.PROMPTBOX;
    if (!P || P.busy || !P.snap) return;
    addMsg(P, 'me', text);
    if (!B || typeof B.ask !== 'function') { addMsg(P, 'err', 'Chat abhi taiyar nahi hai. Page dobara kholo.'); return; }
    P.busy = true; P.send.disabled = true; P.send.style.opacity = '.5';
    const wt = addMsg(P, 'wait', 'Soch raha hoon…');
    const body = { text, qctx: ((s && ((s.ex || '') + ' Q' + (s.no || '') + ': ' + (s.q || ''))) || '').slice(0, 1500), qsel: P.snap.sel, qans: P.snap.all };
    if (P.snap.b64 && (!P.snap.sel || !P.asked)) body.files = [{ mime: 'image/jpeg', data: P.snap.b64 }];   // the picture goes with the first ask (and always when no text was found in the part); follow-ups send only the text
    try {
      const r = await B.ask(body);
      wt.remove();
      if (r && r.refuse) addMsg(P, 'err', r.message || 'Sirf padhai ka sawal puchho.');
      else { addMsg(P, 'ai', (r && r.answer) || 'Jawab nahi mila. Dobara try karo.'); P.asked = true; }
    } catch (e) {
      wt.remove();
      const m = addMsg(P, 'err', (typeof B.errText === 'function' ? B.errText(e) : (e && e.message)) || 'Kuch gadbad hui. Dobara try karo.');
      const rb = mk('button', 'display:block;margin-top:6px;border:1px solid #b3261e;background:transparent;color:#b3261e;border-radius:99px;padding:3px 12px;font:600 13px system-ui;cursor:pointer', 'Dobara try karo');
      rb.type = 'button'; const mine = m.previousElementSibling; rb.addEventListener('click', () => { m.remove(); if (mine) mine.remove(); askAI(id, text); });
      m.appendChild(rb);
    }
    P.busy = false; P.send.disabled = false; P.send.style.opacity = '1';
  }

  // ---- the rectangle
  function stopSnip(id) {
    const P = PART[id]; if (!P) return;
    if (P.ov) { P.ov.remove(); P.ov = null; }
    P.snipB.setAttribute('aria-pressed', 'false'); P.snipB.style.background = 'rgba(0,0,0,.28)'; P.snipB.style.opacity = '.6';
  }
  function startSnip(id) {
    const P = PART[id], el = FULL[id]; if (!P || !el || el.style.display === 'none') return;
    if (P.ov) { stopSnip(id); return; }
    const ov = mk('div', 'position:absolute;top:0;left:0;right:0;bottom:0;z-index:3;cursor:crosshair;touch-action:none;-webkit-user-select:none;user-select:none;background:rgba(0,0,0,.16)');
    ov.setAttribute('role', 'presentation');
    const tip = mk('div', 'position:absolute;top:calc(12px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);background:rgba(20,20,20,.88);color:#fff;font:600 14px/1.4 system-ui,"Noto Sans Bengali",sans-serif;padding:8px 16px;border-radius:99px;max-width:90%;text-align:center;pointer-events:none', 'Jo hissa poochhna hai, usko drag karke chuno');
    const box = mk('div', 'position:absolute;display:none;border:2px solid #1fb36b;border-radius:4px;background:rgba(255,255,255,.08);box-shadow:0 0 0 9999px rgba(0,0,0,.38);pointer-events:none');
    ov.appendChild(box); ov.appendChild(tip);
    el.insertBefore(ov, P.snipB);
    P.ov = ov; P.snipB.setAttribute('aria-pressed', 'true'); P.snipB.style.background = '#1b7f4b'; P.snipB.style.opacity = '1';
    layout(P);
    let sx = 0, sy = 0, on = false;
    const pos = e => { const r = ov.getBoundingClientRect(); return [Math.min(Math.max(e.clientX - r.left, 0), r.width), Math.min(Math.max(e.clientY - r.top, 0), r.height)]; };
    const draw = e => {
      const p = pos(e), l = Math.min(sx, p[0]), t = Math.min(sy, p[1]), w = Math.abs(sx - p[0]), h = Math.abs(sy - p[1]);
      box.style.display = 'block'; box.style.left = l + 'px'; box.style.top = t + 'px'; box.style.width = w + 'px'; box.style.height = h + 'px';
      return { left: l, top: t, right: l + w, bottom: t + h };
    };
    ov.addEventListener('pointerdown', e => {
      if (e.button) return;
      on = true; const p = pos(e); sx = p[0]; sy = p[1]; tip.style.display = 'none'; ov.style.background = 'transparent';
      try { ov.setPointerCapture(e.pointerId); } catch (x) {}
      draw(e); e.preventDefault();
    });
    ov.addEventListener('pointermove', e => { if (on) draw(e); });
    ov.addEventListener('pointercancel', () => { on = false; box.style.display = 'none'; tip.style.display = ''; ov.style.background = 'rgba(0,0,0,.16)'; });
    ov.addEventListener('pointerup', e => {
      if (!on) return; on = false;
      const r = draw(e);
      if (r.right - r.left < 24 || r.bottom - r.top < 24) { box.style.display = 'none'; tip.textContent = 'Thoda bada hissa chuno'; tip.style.display = ''; ov.style.background = 'rgba(0,0,0,.16)'; return; }
      stopSnip(id); pick(id, r);
    });
    ov.addEventListener('wheel', e => { try { P.fr.contentWindow.scrollBy(0, e.deltaY); } catch (x) {} e.preventDefault(); }, { passive: false });
  }
  async function pick(id, rect) {
    const P = PART[id]; if (!P) return;
    let sel = '', all = '', rd = rect;
    try {   // read the lines and the page position now, before the chat sheet changes the frame's height
      const w = P.fr.contentWindow, d = P.fr.contentDocument;
      sel = collect(d, rect); all = collect(d, null);
      rd = { left: rect.left + (w.scrollX || 0), top: rect.top + (w.scrollY || 0), right: rect.right + (w.scrollX || 0), bottom: rect.bottom + (w.scrollY || 0) };
    } catch (e) { /* the frame cannot be read: the check below says so */ }
    if (!P.sheet) buildSheet(id);
    P.msgs.textContent = ''; P.asked = false; P.snap = null; P.img.style.display = 'none'; P.send.disabled = true; P.send.style.opacity = '.5';
    showSheet(id);
    const wt = addMsg(P, 'wait', 'Hissa taiyar ho raha hai…');
    let snap;
    try { snap = await snapshot(P, rd, sel, all); } catch (e) { snap = null; }
    wt.remove();
    if (!snap || (!snap.sel && !snap.b64)) { addMsg(P, 'err', 'Is jagah par kuch nahi mila. ✂ dabakar dobara hissa chuno.'); P.send.disabled = false; P.send.style.opacity = '1'; return; }
    P.snap = snap;
    if (snap.url) { P.img.src = snap.url; P.img.style.display = 'block'; }
    P.send.disabled = false; P.send.style.opacity = '1';
    askAI(id, (data()[id] || {}).lang === 'en' ? 'Explain this part in simple English.' : AUTO);
  }

  function open(id) {
    const d = doc_();
    if (!d || !has(id) || !data()[id]) return;
    if (current && current !== id) hide();   // the history entry is kept for the next solution
    let el = FULL[id];
    if (!el) {
      el = d.createElement('div');
      el.className = 'sl-full';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', word(id));
      el.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;z-index:2147483000;background:#f4f6f5;margin:0;padding:0';
      const fr = d.createElement('iframe');
      fr.title = word(id);
      fr.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;border:0;display:block;background:#f4f6f5';
      fr.setAttribute('sandbox', 'allow-same-origin'); fr.srcdoc = doc(id);   // no scripts, forms or popups can run in it; same-origin only lets the app look at the page for Snip. The page is plain HTML + CSS
      const bt = d.createElement('button');
      bt.type = 'button';
      bt.className = 'sl-min';
      bt.setAttribute('aria-label', word(id) + ' chhota karo');
      bt.title = 'Minimise';
      const NS = 'http://www.w3.org/2000/svg', sv = d.createElementNS(NS, 'svg'), pa = d.createElementNS(NS, 'path');   // arrow icon built from DOM nodes (no innerHTML)
      [['viewBox', '0 0 24 24'], ['width', '18'], ['height', '18'], ['aria-hidden', 'true']].forEach(a => sv.setAttribute(a[0], a[1]));
      [['d', 'M5 9l7 7 7-7'], ['fill', 'none'], ['stroke', '#fff'], ['stroke-width', '2.6'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round']].forEach(a => pa.setAttribute(a[0], a[1]));
      sv.appendChild(pa); bt.appendChild(sv);
      bt.style.cssText = 'position:absolute;z-index:6;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.28);opacity:.6;display:flex;align-items:center;justify-content:center;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:bottom .2s ease';
      bt.addEventListener('click', minimise);
      const sb = d.createElement('button');   // scissor: same look as the minimise button, one button-width to its left
      sb.type = 'button'; sb.className = 'sl-snip';
      sb.setAttribute('aria-label', word(id) + ' ka hissa chuno aur AI se poochho'); sb.setAttribute('aria-pressed', 'false'); sb.title = 'Hissa chuno aur poochho';
      sb.appendChild(svgIcon(SCISSORS));
      sb.style.cssText = bt.style.cssText + ';right:64px';
      sb.addEventListener('click', () => startSnip(id));
      el.appendChild(fr);
      el.appendChild(sb);
      el.appendChild(bt);
      PART[id] = { fr, min: bt, snipB: sb };
      d.body.appendChild(el);
      FULL[id] = el;
    }
    el.style.display = 'block';
    current = id;
    lock(true);
    try { y0 = g.scrollY || g.pageYOffset || 0; } catch (e) {}
    pushEntry();
    if (PART[id]) layout(PART[id]);
  }
  // Back / swipe-back: minimise, and keep that one Back away from the app (its popstate handler would redraw the page and scroll it to the top).
  try { if (g.addEventListener) g.addEventListener('popstate', e => {
    if (quiet && Date.now() < quiet) { quiet = 0; e.stopImmediatePropagation(); return; }   // the Back we asked for ourselves (button / Esc)
    quiet = 0;
    if (current && hist) {
      hist = false; e.stopImmediatePropagation(); hide();
      try { g.setTimeout(() => { if (g.scrollTo && g.scrollY !== y0) g.scrollTo(0, y0); }, 0); } catch (x) {}   // safety net for old browsers that ran the app's handler first
      return;
    }
    if (!current && e.state && e.state.soln) e.stopImmediatePropagation();   // Forward onto an entry whose solution is gone: nothing to show, nothing to redraw
  }, true); } catch (e) {}
  // a reload keeps the browser's current entry: do not let a stale soln:1 sit in it
  try { const h = hh(), st = h && h.state; if (st && st.soln && h.replaceState) { const c = Object.assign({}, st); delete c.soln; h.replaceState(c, ''); } } catch (e) {}
  // Esc: first closes the rectangle, then the chat sheet, then minimises
  try { if (g.document) g.document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !current) return;
    const P = PART[current];
    if (P && P.ov) { stopSnip(current); return; }
    if (P && P.sheet && P.sheet.style.display !== 'none') { closeSheet(current); return; }
    minimise();
  }); } catch (e) {}
  // small status line at the bottom ("loading ..." / "could not load"); plain text only, no markup
  let NOTE = null, NOTE_T = null, want = null;
  function hush() {
    if (NOTE_T && g.clearTimeout) g.clearTimeout(NOTE_T);
    NOTE_T = null;
    if (NOTE && NOTE.parentNode) NOTE.parentNode.removeChild(NOTE);
    NOTE = null;
  }
  function say(msg, fade) {
    const d = doc_();
    if (!d || !d.body) return;
    hush();
    NOTE = d.createElement('div');
    NOTE.className = 'sl-note';
    NOTE.setAttribute('role', 'status');
    NOTE.style.cssText = 'position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483001;background:rgba(20,20,20,.88);color:#fff;padding:10px 16px;border-radius:10px;font:14px/1.4 system-ui,sans-serif;max-width:88%;text-align:center';
    NOTE.textContent = msg;
    d.body.appendChild(NOTE);
    if (fade && g.setTimeout) NOTE_T = g.setTimeout(hush, 3500);
  }
  function show(id) {
    if (!has(id)) return;
    if (data()[id]) { want = null; hush(); open(id); return; }
    want = id;
    say('সমাধান লোড হৈ আছে…', false);
    ensure(id).then(() => { if (want === id) { want = null; hush(); open(id); } })
      .catch(() => { if (want === id) { want = null; say('সমাধান লোড নহ\'ল। ইণ্টাৰনেট চাই আকৌ চেষ্টা কৰক।', true); } });
  }
  g.SOLN = {
    has,
    isOpen: id => current === id,
    // the button that sits next to "AI Answer" ('' when this question has no ready solution)
    // (showing the button also starts downloading that chapter's answers in the background, so the tap opens instantly)
    btn: id => { if (!has(id)) return ''; ensure(id).catch(() => {}); return '<button class="btn sec" data-act="soln" data-id="' + esc(id) + '" aria-haspopup="dialog">' + esc((data()[id] || {}).btn || 'Solution') + '</button>'; },
    // the answer no longer sits inside the question card: it opens full-screen, so nothing is drawn here
    panel: () => '',
    toggle: show,
    minimise,
    snip: startSnip,
    load: ensure,
    loaded: id => !!data()[id],
    doc,
    _rich: rich,
    _t: { collect, nodeText, tidy, ladderText }
  };
})(typeof window !== 'undefined' ? window : globalThis);
