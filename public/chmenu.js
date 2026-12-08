// public/chmenu.js - the chapter menu: a book button left of "EX" on a chapter page. It opens a small card BELOW the button with what this chapter has: Videos, Practice, Test and Lab aur 3D.
// Each row opens its OWN page (index.html NAV.page 'chvideos' / 'chpractice' / 'chtest' / 'chlab', through window.orbitChGo), so the chapter page itself stays clean:
//   Videos   the chapter's video lessons (the videos the admin added). In Admin mode (public/qvideo.js) the top of that page has "Chapter video add karo" and a Hatao button per chapter video (videosAdminHTML).
//   Practice the AI question bar + History (public/chpractice.js) and the Chapter quiz card (public/quiz.js: Easy / Medium / Hard, one question at a time, instant right or wrong with a reason).
//   Lab aur 3D  the chapter's 3D models and virtual-lab prototypes (public/lab3d.js; only shown enabled when the chapter has some).
//   Test     a timed test of up to 10 questions mixed from every level of the chapter's approved quizzes (no hints until the end, then score, pass mark and a review of the wrong ones). testPageHTML draws it.
// The Test uses only the quizzes the admin approved: no AI call is made here and the questions never change from the approved ones. Results stay on this phone (localStorage orbit.chtest.<uid>), like the Chapter quiz history.
// index.html calls CHMENU.render(c, ch, { vids, qn, low, adm }) while it draws a chapter page -> { btn, panel }, and the button has data-act="chmenu" (handled by index.html, so EX and the menu close each other).
(function () {
  'use strict';
  const g = window, K = g.CHMENU_CORE;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const redraw = () => { if (typeof g.draw === 'function') g.draw(); };
  const uid = () => { const u = g.orbitUser ? g.orbitUser() : null; return (u && u.uid) || ''; };
  const HKEY = 'orbit.chtest.';
  const readH = () => { try { const o = JSON.parse(g.localStorage.getItem(HKEY + uid()) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  const pushH = (k, rec) => { try { const o = readH(); o[k] = (Array.isArray(o[k]) ? o[k] : []).concat([rec]).slice(-10); g.localStorage.setItem(HKEY + uid(), JSON.stringify(o)); } catch (e) { /* storage blocked */ } };
  const M = { key: '', open: false, t: null, tick: null, ctx: null, ai: { busy: false, msg: '' } };   // t = the test: { stage: 'setup'|'run'|'done', qs, ans, i, endsAt, res }
  const BOOK = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.2em;height:1.2em;vertical-align:-0.2em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/></svg>';

  const left = () => (M.t && M.t.endsAt ? Math.max(0, Math.ceil((M.t.endsAt - Date.now()) / 1000)) : 0);
  function stopTick() { if (M.tick) { clearInterval(M.tick); M.tick = null; } }
  function startTick() {
    stopTick();
    M.tick = setInterval(() => {
      if (!M.t || M.t.stage !== 'run') return stopTick();
      const e = g.document.getElementById('cm-tm');
      if (!e) return;   // not on screen (another page): the time still runs, it is checked when the page comes back
      if (left() <= 0) { finish(true); redraw(); return; }
      e.textContent = K.fmt(left());
    }, 1000);
  }
  function finish(timeUp) {
    const t = M.t; if (!t || t.stage !== 'run') return;
    stopTick();
    t.res = K.score(t.qs, t.ans); t.res.timeUp = !!timeUp; t.stage = 'done';
    pushH(M.key, { p: t.res.pct, n: t.res.total, at: Date.now() });
  }
  function reset(key) { stopTick(); Object.assign(M, { key, open: false, t: null }); }

  function start() {
    const c = M.ctx; if (!c || !g.QUIZ) return;
    const pool = g.QUIZ.pool(c.c, c.ch);
    if (pool.length < K.MIN_Q) return;
    const rng = K.rngFrom((Date.now() ^ K.hash(M.key)) >>> 0), qs = K.build(pool, K.MAX_Q, rng);
    M.t = { stage: 'run', qs, ans: qs.map(() => null), i: 0, endsAt: Date.now() + K.secsFor(qs.length) * 1000, res: null };
    startTick();
  }
  const go = page => { M.open = false; if (typeof g.orbitChGo === 'function') g.orbitChGo(page); else redraw(); };   // index.html opens the page (Back returns to the chapter)

  // ---- screens ----
  const row = (act, title, sub, ok) => `<button class="btn" role="menuitem" data-cm="${act}" ${ok ? '' : 'disabled aria-disabled="true"'} style="display:block;width:100%;text-align:left;margin:8px 0;${ok ? '' : 'opacity:.6'}"><b>${title}</b><br><span style="font-weight:400;font-size:13px">${esc(sub)}</span></button>`;
  function menuHTML() {
    const x = M.ctx, vids = (x.vids || []).length, qn = x.qn | 0, st = g.QUIZ && g.QUIZ.status ? g.QUIZ.status(x.c, x.ch) : { s: 'none', n: 0 }, h = (readH()[M.key] || []), last = h.length ? h[h.length - 1] : null;
    const vsub = x.low ? 'Low data mode me video band hain.' : vids ? vids + ' video' + (qn ? ' · ' + qn + ' sawaal ke video sawaal ke neeche hain' : '') : qn ? 'Chapter ke video nahi, par ' + qn + ' sawaal ke video sawaal ke neeche hain.' : x.adm ? 'Abhi video nahi hain. Admin: yahan se add karo.' : 'Abhi is chapter ke video nahi hain.';
    const ready = st.s === 'ready', loading = st.s === 'loading', testOk = ready && st.n >= K.MIN_Q, running = !!(M.t && M.t.stage === 'run');
    const psub = ready ? 'Easy, Medium, Hard quiz aur AI se ek ek sawaal.' : 'AI se ek ek sawaal aur pichhle sawaal ki History.';
    const tsub = running ? 'Test chal raha hai. Wapas jaane ke liye dabao.' : testOk ? Math.min(K.MAX_Q, st.n) + ' sawaal, ' + Math.min(K.MAX_Q, st.n) + ' minute' + (last ? ' · pichhli baar ' + last.p + '%' : '') : loading ? 'Quiz load ho raha hai…' : ready ? 'Test ke liye kam se kam ' + K.MIN_Q + ' sawaal chahiye.' : 'Is chapter ka quiz abhi nahi bana.';
    const ln = g.LAB3D ? g.LAB3D.count(x.c, x.ch) : 0, lsub = ln ? ln + ' 3D model aur virtual lab, khud chala kar dekho.' : 'Abhi is chapter ke 3D aur lab nahi hain.';
    return `<div class="card exp" role="menu" aria-label="Is chapter ke liye"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h2 class="sec" style="margin:0">Is chapter ke liye</h2><button class="chip" data-cm="close" aria-label="Menu band karo">✕</button></div>
      ${row('videos', 'Videos', vsub, (vids > 0 || qn > 0 || !!x.adm) && (!x.low || !!x.adm))}${row('practice', 'Practice', psub, true)}${row('test', 'Test', tsub, testOk || running)}${row('lab', 'Lab aur 3D', lsub, ln > 0)}</div>`;
  }
  // Admin mode only (the Videos page): add a one-shot chapter video and remove the ones this admin may remove. adm = [{id,title}] or null.
  function videosAdminHTML(adm) {
    if (!adm) return '';
    return `<div class="card" style="margin:10px 0"><button class="btn" data-cm="addvid" style="margin:0;display:block;width:100%">＋ Chapter video add karo</button><p class="mut" style="margin:6px 0 0;font-size:13px">Admin: poore chapter ka one-shot video (.mp4, .html ya .json).</p>${adm.map(v => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><span style="font-size:14px">${esc(v.title)}</span><button class="chip" data-cm="delvid" data-id="${esc(v.id)}" style="margin:0" aria-label="Ye video hatao">Hatao</button></div>`).join('')}</div>`;
  }
  const lab = i => String.fromCharCode(65 + i);
  function runHTML() {
    const t = M.t, q = t.qs[t.i], last = t.i + 1 >= t.qs.length, picked = t.ans[t.i];
    return `<div class="card exp"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span class="mut">Chapter test · bina hint ke</span><b>Time <span id="cm-tm" role="timer" aria-live="off">${K.fmt(left())}</span></b></div>
      <p class="mut" style="margin:10px 0 4px">Sawaal ${t.i + 1} / ${t.qs.length}</p><p style="font-weight:600;margin:0 0 8px">${esc(q.q)}</p>
      ${q.o.map((o, i) => `<button class="btn" data-cm="pick" data-i="${i}" aria-pressed="${picked === i}" style="display:block;width:100%;text-align:left;margin:6px 0;${picked === i ? 'outline:2px solid var(--on)' : ''}">${lab(i)}) ${esc(o)}</button>`).join('')}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn" data-cm="next" style="margin:0">${last ? 'Test jama karo' : 'Agla sawaal'}</button><button class="chip" data-cm="quit" style="margin:0">Test chhodo</button></div></div>`;
  }
  function doneHTML() {
    const t = M.t, r = t.res, pass = r.pct >= K.PASS;
    const review = r.wrong.length ? `<h3 style="margin:14px 0 4px;font-size:15px">Galat ya chhoote hue sawaal</h3>` + r.wrong.map(i => { const q = t.qs[i], a = t.ans[i]; return `<div style="padding:10px 0;border-top:1px solid var(--ln)"><p style="margin:0 0 4px"><b>${esc(q.q)}</b></p><p style="margin:0;font-size:14px">Aapka jawab: ${a == null ? '<i>chhoda</i>' : esc(lab(a) + ') ' + q.o[a])}<br>Sahi jawab: <b>${esc(lab(q.a) + ') ' + q.o[q.a])}</b><br><span class="mut">${esc(q.e)}</span></p></div>`; }).join('') : '<p style="margin:10px 0 0"><b>Saare jawab sahi!</b></p>';
    return `<div class="card exp"><p class="mut" style="margin:0">Chapter test${r.timeUp ? ' · time khatam' : ''}</p><p style="font-size:34px;font-weight:700;margin:6px 0 0">${r.right}<span class="mut" style="font-size:18px"> / ${r.total}</span> <span style="font-size:18px">(${r.pct}%)</span></p>
      <p style="margin:0 0 8px"><b>${esc(K.verdict(r.pct))}</b> ${pass ? 'Pass' : 'Pass marks ' + K.PASS + '%'}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-cm="again" style="margin:0">Dobara test</button><button class="chip" data-cm="close" style="margin:0">Band karo</button></div>${review}</div>`;
  }
  function setCtx(c, ch, o) {
    const key = c.id + '|' + ch.no;
    if (M.key !== key) reset(key);
    M.ctx = { c, ch, vids: (o && o.vids) || (M.ctx && M.ctx.key === key ? M.ctx.vids : []) || [], qn: (o && o.qn) || 0, low: !!(o && o.low), adm: (o && o.adm) || null, key };
    if (M.t && M.t.stage === 'run' && left() <= 0) finish(true);
  }
  // called while index.html draws a chapter page
  function render(c, ch, o) {
    if (!c || !ch || c.custom || !uid() || !K) return { btn: '', panel: '' };
    setCtx(c, ch, o);
    const btn = `<button class="chip exbtn" data-act="chmenu" aria-expanded="${M.open}" aria-label="Is chapter ke videos, practice, test aur lab" title="Videos, Practice, Test, Lab aur 3D">${BOOK}</button>`;
    return { btn, panel: M.open ? menuHTML() : '' };
  }
  // ADRE (exam) chapters only: add 5 fresh AI questions to the Test pool (needs the parent's Gemini key; the server checks it)
  function aiHTML(c, ch) {
    if (!g.QUIZ || !g.QUIZ.isBank || !g.QUIZ.isBank(c, ch)) return '';
    return `<button class="btn" data-cm="aitest" ${M.ai.busy ? 'disabled aria-disabled="true"' : ''} style="margin:8px 0 0;display:block">${M.ai.busy ? 'AI sawaal bana raha hai…' : 'AI se naye sawaal jodo'}</button>${M.ai.msg ? '<p class="mut" style="margin:6px 0 0;font-size:13px">' + String(M.ai.msg).replace(/[<>&]/g, ' ') + '</p>' : ''}`;
  }
  async function aiAdd() {
    const x = M.ctx; if (!x || M.ai.busy || !g.api) return;
    M.ai = { busy: true, msg: '' }; redraw();
    try {
      const list = await g.QUIZ.fetchLive(x.c, x.ch);
      M.ai = { busy: false, msg: list.length + ' naye AI sawaal pool mein jud gaye.' };
    } catch (e) { M.ai = { busy: false, msg: g.errMsg ? g.errMsg(e) : (e && e.message) || 'Kuch gadbad hui. Dobara try karo.' }; }
    redraw();
  }

  // the Test page: a start card, then the running test, then the result
  function testPageHTML(c, ch) {
    if (!c || !ch || c.custom || !uid() || !K) return '';
    setCtx(c, ch, null);
    if (M.t) return M.t.stage === 'run' ? runHTML() : doneHTML();
    const st = g.QUIZ && g.QUIZ.status ? g.QUIZ.status(c, ch) : { s: 'none', n: 0 }, h = (readH()[M.key] || []), last = h.length ? h[h.length - 1] : null;
    const n = Math.min(K.MAX_Q, st.n | 0);
    if (st.s === 'loading') return '<div class="card"><p class="mut" style="margin:0">Quiz load ho raha hai…</p></div>';
    if (!(st.s === 'ready' && st.n >= K.MIN_Q)) return `<div class="card"><p style="margin:0">${st.s === 'ready' ? 'Test ke liye kam se kam ' + K.MIN_Q + ' sawaal chahiye.' : 'Is chapter ka quiz abhi nahi bana.'}</p><p class="mut" style="margin:6px 0 0">Test admin ke approve kiye hue quiz se banta hai.</p></div>`;
    return `<div class="card"><p style="margin:0 0 4px"><b>${n} sawaal, ${n} minute</b></p><p class="mut" style="margin:0 0 4px">Easy, Medium aur Hard sawaal mix hote hain. Test ke beech mein hint nahi milta. Aakhir mein score aur galat sawaal ka review milta hai.${last ? ' Pichhli baar: ' + last.p + '%.' : ''}</p><button class="btn" data-cm="test" style="margin:8px 0 0">Test shuru karo</button>${aiHTML(c, ch)}</div>`;
  }

  g.document.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-cm]') : null;
    if (!b || b.disabled) return;
    const a = b.dataset.cm, t = M.t;
    if (a === 'close') { if (t && t.stage === 'run' && g.orbitChPage && g.orbitChPage() === 'chtest') return; M.open = false; if (t && t.stage !== 'run') M.t = null; redraw(); }
    else if (a === 'videos') go('chvideos');
    else if (a === 'addvid') { const x = M.ctx; if (x && g.QVideo) g.QVideo.openChapter(x.c.id, x.ch.no); }
    else if (a === 'delvid') { if (g.QVideo) g.QVideo.remove(b.dataset.id); }
    else if (a === 'practice') go('chpractice');
    else if (a === 'lab') { if (g.LAB3D) g.LAB3D.reset(); go('chlab'); }
    else if (a === 'test') { if (M.t && M.t.stage === 'run') go('chtest'); else if (g.orbitChPage && g.orbitChPage() === 'chtest') { start(); redraw(); } else go('chtest'); }
    else if (a === 'pick' && t && t.stage === 'run') { t.ans[t.i] = parseInt(b.dataset.i, 10); redraw(); }
    else if (a === 'next' && t && t.stage === 'run') { if (t.i + 1 >= t.qs.length) finish(false); else t.i++; redraw(); }
    else if (a === 'quit' && t && t.stage === 'run') { stopTick(); M.t = null; M.open = false; redraw(); }
    else if (a === 'aitest') aiAdd();
    else if (a === 'again') { M.t = null; start(); redraw(); }
  });

  g.CHMENU = {
    render, testPageHTML, videosAdminHTML,
    toggle() { M.open = !M.open; },   // the book button
    close() { M.open = false; },
    _state: M, _reset() { reset(''); }
  };
})();
