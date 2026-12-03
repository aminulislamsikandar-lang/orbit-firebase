// public/chpractice.js - the top part of a chapter's Practice page (the page the book button's "Practice" opens):
//   a bar that stays at the TOP of the screen with the "AI se sawaal banao" button, the score and the History button,
//   ONE multiple-choice question below it (instant right / wrong with a reason), and the History of the earlier questions of this chapter.
// The AI question is made by the server (/api/practice, notes of the chapter only) and only for a student whose parent connected a Gemini key (BYOAK). Everybody else sees a short note with a link to the BYOAK page.
// Every answered question is saved on THIS phone (localStorage orbit.chprac.<uid>, last 50 per chapter, never sent anywhere). From History a question can be practised again, with its options in a new order (this needs no AI and no key).
// index.html calls CHPRACTICE.pageHTML(c, ch) while it draws the Practice page; clicks are handled here (data-cp="...").
(function () {
  'use strict';
  const g = window, K = g.CHMENU_CORE;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const redraw = () => { if (typeof g.draw === 'function') g.draw(); };
  const uid = () => { const u = g.orbitUser ? g.orbitUser() : null; return (u && u.uid) || ''; };
  const HKEY = 'orbit.chprac.', MAX_H = 50, SEEN_MAX = 30;
  const norm = s => String(s == null ? '' : s).toLowerCase().replace(/\s+/g, ' ').trim();
  const lab = i => String.fromCharCode(65 + i);
  const hasKey = () => !!(g.PARENT_KEY && g.PARENT_KEY.has && g.PARENT_KEY.has());

  const readAll = () => { try { const o = JSON.parse(g.localStorage.getItem(HKEY + uid()) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  const histOf = k => { const a = readAll()[k]; return Array.isArray(a) ? a.filter(r => r && typeof r.q === 'string' && Array.isArray(r.o) && r.o.length === 4 && Number.isInteger(r.a)) : []; };
  // one record per question text, newest first; answering the same question again counts a try and moves it to the front
  function saveResult(k, it, ok) {
    try {
      const all = readAll(), list = histOf(k), at = Date.now(), i = list.findIndex(r => norm(r.q) === norm(it.q));
      const old = i >= 0 ? list.splice(i, 1)[0] : null;
      list.unshift({ q: it.q, o: it.o, a: it.a, e: it.e, l: it.l || '', ok: !!ok, tries: (old ? (old.tries | 0) : 0) + 1, at });
      all[k] = list.slice(0, MAX_H);
      g.localStorage.setItem(HKEY + uid(), JSON.stringify(all));
    } catch (e) { /* storage blocked: the question still works, it is just not saved */ }
  }

  // S = what is on screen. cur = the question; done = it was answered; view = 'q' (the question) or 'h' (the history)
  const S = { key: '', ctx: null, cur: null, picked: null, done: true, view: 'q', busy: false, err: '', right: 0, total: 0 };
  function reset(key) { Object.assign(S, { key, cur: null, picked: null, done: true, view: 'q', busy: false, err: '', right: 0, total: 0 }); }

  const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.25em;height:1.25em;flex:none;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round">${d}</svg>`;
  const I_AI = ico('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"/>');
  const I_HIST = ico('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 8v4l3 2"/>');
  const I_OK = ico('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
  const I_NO = ico('<path d="M6 6l12 12M18 6L6 18"/>');
  const OKBG = 'rgba(46,160,67,.2)', NOBG = 'rgba(220,53,69,.2)';

  let styled = false;
  function addStyle() {
    if (styled || !g.document.head) return; styled = true;
    const st = g.document.createElement('style');
    st.textContent = '.cpbar{position:sticky;top:env(safe-area-inset-top,0px);z-index:14;background:var(--bg);padding:8px 0 6px;margin-top:6px}.cpbar .cprow{display:flex;gap:8px}.cpb{border:0;background:var(--card);color:var(--tx);border-radius:12px;padding:11px 14px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:600;min-height:44px}.cpb:disabled{opacity:.6}.cpb.grow{flex:1}.cpo{display:block;width:100%;text-align:left;border:0;background:var(--card);color:var(--tx);border-radius:12px;padding:12px 14px;margin:8px 0;min-height:44px}.cph{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;background:var(--card);color:var(--tx);border-radius:12px;padding:12px 14px;margin:8px 0}';
    g.document.head.appendChild(st);
  }

  function seenList(k) { return histOf(k).slice(0, SEEN_MAX).map(r => r.q); }

  function show(item) {   // put a question on screen, with the options in a new order (the right one is followed by "a")
    const rng = K ? K.rngFrom((Date.now() ^ (K.hash ? K.hash(item.q) : 7)) >>> 0) : Math.random;
    S.cur = K && K.mixOptions ? K.mixOptions(item, rng) : item; S.picked = null; S.done = false; S.view = 'q'; S.err = '';
    S.cur.l = item.l || '';
  }

  async function generate() {
    const x = S.ctx; if (!x || S.busy || !g.api) return;
    if (S.cur && !S.done && S.view === 'q') { S.err = 'Pehle is sawaal ka jawab chuno.'; redraw(); return; }
    S.busy = true; S.err = ''; redraw();
    try {
      const j = await g.api('/api/practice', { course: x.c.id, ch: x.ch.no, level: 'medium', seen: seenList(S.key) });
      if (S.key === x.c.id + '|' + x.ch.no) {
        const it = j && j.item;
        if (it && typeof it.q === 'string' && Array.isArray(it.o) && it.o.length === 4 && Number.isInteger(it.a)) show(it); else S.err = 'AI ka jawab samajh nahi aaya. Dobara dabao.';
      }
    } catch (e) { S.err = g.errMsg ? g.errMsg(e) : (e && e.message) || 'Kuch gadbad hui. Dobara try karo.'; }
    S.busy = false; redraw();
  }

  function pick(i) {
    const q = S.cur; if (!q || S.done || !(i >= 0 && i < 4)) return;
    S.picked = i; S.done = true; S.total++;
    const ok = i === q.a; if (ok) S.right++;
    saveResult(S.key, q, ok);
    redraw();
  }

  // ---- screens ----
  function barHTML(hn) {
    const key = hasKey();
    const aiLabel = S.busy ? 'AI sawaal bana raha hai…' : S.cur ? 'Agla sawaal (AI)' : 'AI se sawaal banao';
    const ai = key ? `<button class="cpb grow" data-cp="gen" ${S.busy ? 'disabled' : ''}>${I_AI}<span>${aiLabel}</span></button>` : '';
    const hist = `<button class="cpb" data-cp="hist" aria-pressed="${S.view === 'h'}" aria-label="Pichhle sawaal">${I_HIST}<span>${S.view === 'h' ? 'Sawaal par wapas' : 'History (' + hn + ')'}</span></button>`;
    return `<div class="cpbar"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px"><b>Practice</b><span class="mut" aria-live="polite">${S.right} sahi / ${S.total} sawaal</span></div><div class="cprow">${ai}${hist}</div>${S.err ? `<p class="err" role="alert" style="margin:8px 0 0;font-size:14px">${esc(S.err)}</p>` : ''}</div>`;
  }
  function noKeyHTML() {
    return `<div class="card"><p style="margin:0 0 8px">AI se practice sawaal ke liye parent ki Gemini key (BYOAK) lagani hoti hai. Key ka kharcha parent ki apni free key se hota hai.</p><button class="btn" data-act="nav" data-v="ai" style="margin:0">BYOAK kholo</button></div>`;
  }
  function questionHTML() {
    const q = S.cur;
    if (!q) return hasKey() ? '<p class="mut" style="margin:14px 0">Upar ka button dabao, AI is chapter ka ek MCQ sawaal dega. Jawab dene ke baad agla sawaal maango.</p>' : '';
    const opts = q.o.map((o, i) => {
      let bg = '';
      if (S.done) bg = i === q.a ? OKBG : i === S.picked ? NOBG : '';
      return `<button class="cpo" data-cp="pick" data-i="${i}" ${S.done ? 'disabled aria-disabled="true"' : ''} style="${bg ? 'background:' + bg + ';' : ''}${S.done ? 'opacity:1;cursor:default' : ''}">${lab(i)}) ${esc(o)}</button>`;
    }).join('');
    const why = S.done ? `<p style="margin:10px 0 0;font-size:14px" role="status"><b>${S.picked === q.a ? 'Sahi jawab.' : 'Galat jawab. Sahi jawab ' + lab(q.a) + ' hai.'}</b> ${esc(q.e)}</p>` : '';
    return `<div style="margin-top:6px"><p style="font-weight:600;font-size:17px;margin:10px 0 6px">${esc(q.q)}</p>${opts}${why}</div>`;
  }
  function historyHTML(list) {
    if (!list.length) return '<p class="mut" style="margin:14px 0">Abhi koi sawaal save nahi hua. Pehla sawaal solve karo.</p>';
    return `<p class="mut" style="margin:10px 0 2px">Kisi sawaal par dabao, wo dobara practice ke liye khulega.</p>` + list.map((r, i) => `<button class="cph" data-cp="redo" data-i="${i}"><span style="color:var(--mut);display:inline-flex">${r.ok ? I_OK : I_NO}</span><span style="flex:1">${esc(r.q)}</span><span class="mut" style="font-size:12px">${r.tries | 0} baar</span></button>`).join('');
  }

  // called while index.html draws the Practice page: the bar, then the question (or the history)
  function pageHTML(c, ch) {
    if (!c || !ch || c.custom || !uid()) return '';
    addStyle();
    const key = c.id + '|' + ch.no;
    if (S.key !== key) reset(key);
    S.ctx = { c, ch };
    const list = histOf(key);
    return barHTML(list.length) + (!hasKey() && S.view !== 'h' ? noKeyHTML() : '') + (S.view === 'h' ? historyHTML(list) : questionHTML());
  }

  g.document.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-cp]') : null;
    if (!b || b.disabled) return;
    const a = b.dataset.cp;
    if (a === 'gen') { if (S.view === 'h' && S.cur && !S.done) S.view = 'q'; generate(); }
    else if (a === 'hist') { S.err = ''; S.view = S.view === 'h' ? 'q' : 'h'; redraw(); }
    else if (a === 'pick') pick(parseInt(b.dataset.i, 10));
    else if (a === 'redo') { const r = histOf(S.key)[parseInt(b.dataset.i, 10)]; if (r) { show({ q: r.q, o: r.o, a: r.a, e: r.e, l: r.l }); redraw(); } }
  });

  g.CHPRACTICE = {
    pageHTML,
    count(c, ch) { return c && ch && uid() ? histOf(c.id + '|' + ch.no).length : 0; },
    _state: S, _reset() { reset(''); }, _norm: norm, _hist: histOf, _save: saveResult, MAX_H
  };
})();
