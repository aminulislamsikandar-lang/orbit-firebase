// public/passmark.js - Exam > Pass mark: the fewest questions a weak student has to learn to pass each SEBA Class 10 (HSLC) subject.
//   Data: /pyq/pass-index.json (subjects and their marks) and /pyq/pass-<subject>.json (the questions, with answers in English and Assamese).
//   The questions are picked from the past papers (topics that came again and again) and sorted by marks. Each subject has about 40-45 marks
//   of questions, more than the 30 needed to pass, so a few misses do not matter. English, Maths, Science and Social Science must be passed
//   in the MCQ part and in the descriptive part separately, so both kinds are given (about 20+ marks each).
//   The answer language follows the student's medium (Assamese or English) and can be switched. Assamese MIL answers are Assamese only.
//   The papers have no official answer key, so the page says that every answer was worked out by us.
//   "Yaad ho gaya" ticks are kept in this browser only (localStorage). Everything is rendered as strings with esc().
(function () {
  'use strict';
  const g = window;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = 'orbit.pass.done.v1';
  const readDone = () => { try { const j = JSON.parse(g.localStorage.getItem(KEY) || '{}'); return j && typeof j === 'object' && !Array.isArray(j) ? j : {}; } catch (e) { return {}; } };
  const S = { idx: null, idxErr: '', subj: '', data: {}, err: {}, busy: {}, lang: '', picked: {}, shown: {}, done: readDone() };
  const redraw = () => { if (typeof g.draw === 'function') g.draw(); };
  const get = (url, done) => {
    fetch(url).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(j => done(null, j)).catch(e => done(e));
  };
  function loadIdx() {
    if (S.idx || S.busy.idx) return; S.busy.idx = 1;
    get('/pyq/pass-index.json', (e, j) => { S.busy.idx = 0; if (e || !j || !Array.isArray(j.subjects)) S.idxErr = 'Pass mark ke sawaal load nahi hue. Internet check karke dobara kholo.'; else S.idx = j; redraw(); });
  }
  function loadSubj(id) {
    if (S.data[id] || S.busy[id] || !/^[a-z]+$/.test(id)) return; S.busy[id] = 1;
    get('/pyq/pass-' + id + '.json', (e, j) => { S.busy[id] = 0; if (e || !j || !Array.isArray(j.items)) S.err[id] = 'Is subject ke sawaal load nahi hue. Dobara try karo.'; else S.data[id] = j; redraw(); });
  }
  function saveDone() { try { g.localStorage.setItem(KEY, JSON.stringify(S.done)); } catch (e) { /* private mode: the ticks last until the page is closed */ } }
  const letters = ['a', 'b', 'c', 'd'];
  const markWord = m => m + (m === 1 ? ' mark' : ' marks');
  // How often the topic came in the past papers: 3 of 4 or more = Zyada, half or more = Medium.
  function chance(seen) {
    const m = /^(\d+)\/(\d+)$/.exec(seen || ''); if (!m || !Number(m[2])) return '';
    const r = Number(m[1]) / Number(m[2]);
    return (r >= 0.75 ? 'Zyada aata hai' : r >= 0.5 ? 'Medium' : 'Kam aata hai') + ' · ' + m[2] + ' me se ' + m[1] + ' saal aaya';
  }
  const ansText = (it, lang) => (lang === 'en' && it.en) || it.as || it.en || '';
  const isMcq = it => Array.isArray(it.o);
  const sum = (list, f) => list.reduce((a, it) => a + (f(it) ? it.m : 0), 0);

  function cardHTML(it, lang) {
    const k = it.id, mcq = isMcq(it), text = ansText(it, lang), done = !!S.done[k];
    let h = '<div class="card pmq"><div class="pmh"><b>' + esc(markWord(it.m)) + '</b><span class="mut">' + esc(chance(it.seen)) + '</span></div>';
    h += '<p class="mut pms">' + esc(it.src) + (it.topic ? ' · ' + esc(it.topic) : '') + '</p>';
    h += '<p dir="auto" class="pmt">' + esc(it.q) + '</p>';
    if (/^[a-z0-9-]+$/.test(it.img || '')) h += '<img src="/pyq/img/' + it.img + '.png" alt="' + esc(it.src) + ' ka figure" loading="lazy" style="display:block;max-width:100%;height:auto;background:#fff;border-radius:6px">';
    if (mcq) {
      const pk = S.picked[k];
      h += '<div class="pmo">' + it.o.map((o, i) => {
        const cls = pk == null ? '' : i === it.a ? ' ok' : i === pk ? ' bad' : '';
        return '<button class="btn pmopt' + cls + '" data-pm="pick" data-k="' + esc(k) + '" data-i="' + i + '"' + (pk != null ? ' disabled' : '') + '><b>(' + letters[i] + ')</b> ' + esc(o) + '</button>';
      }).join('') + '</div>';
      if (pk != null) h += '<p class="pme" dir="auto"><b>' + (pk === it.a ? 'Sahi.' : 'Galat. Sahi answer (' + letters[it.a] + ').') + '</b> ' + esc(text) + '</p>';
    } else {
      h += S.shown[k] ? '<div class="pme" dir="auto"><b>Answer</b><p class="pmt" style="margin:6px 0 0">' + esc(text) + '</p></div>'
        : '<button class="btn" data-pm="show" data-k="' + esc(k) + '">Answer dikhao</button>';
    }
    return h + '<div style="margin-top:10px"><button class="btn pmdone" data-pm="done" data-k="' + esc(k) + '" aria-pressed="' + done + '">' + (done ? '✓ Yaad ho gaya' : 'Yaad ho gaya?') + '</button></div></div>';
  }
  const css = '<style>.pmq{padding:14px}.pmh{display:flex;justify-content:space-between;align-items:center;gap:8px}.pms{font-size:13px;margin:2px 0 0}.pmt{white-space:pre-wrap;margin:8px 0}.pmo{display:grid;gap:8px;margin-top:8px}.pmopt{text-align:left;justify-content:flex-start;background:transparent;color:inherit;border:1px solid var(--ln)}.pmopt.ok{border-color:#1a7f37;background:rgba(26,127,55,.12)}.pmopt.bad{border-color:#cf222e;background:rgba(207,34,46,.12)}.pme{margin:10px 0 0;font-size:15px}.pmdone{background:transparent;color:inherit;border:1px solid var(--ln)}.pmdone[aria-pressed=true]{border-color:#1a7f37;background:rgba(26,127,55,.12)}.pmbar{height:10px;border-radius:6px;background:rgba(127,127,127,.25);overflow:hidden;margin:6px 0}.pmbar span{display:block;height:100%;background:#1a7f37}.pmsec{font-size:18px;margin:18px 0 4px}</style>';
  const cardBtn = 'display:block;width:100%;text-align:left;border:0;color:inherit;cursor:pointer';

  function subjectHTML(sub, d) {
    const items = d.items, asOnly = !!sub.asOnly, lang = asOnly ? 'as' : S.lang;
    const total = sub.marks, ready = sum(items, it => S.done[it.id]);
    let h = '<button class="btn" data-pm="back">Wapas</button><h2 style="margin:12px 0 2px;font-size:20px">' + esc(sub.name) + '</h2>';
    h += '<p class="mut" style="margin:0 0 6px">' + items.length + ' sawaal, kul ' + total + ' marks ke. Pass hone ke liye 30 marks chahiye, isliye thoda extra diya hai.</p>';
    if (asOnly) h += '<p class="mut" style="font-size:13px;margin:0 0 8px">Ye Assamese ka paper hai, isliye answers Assamese mein hain. Sirf wahi sawaal liye hain jinka answer paath ke bina likha ja sakta hai. Paath/kavita ke sawaal apne textbook aur teacher se taiyaar karo.</p>';
    else h += '<p class="mut" style="font-size:13px;margin:0 0 8px">Is subject mein MCQ aur descriptive dono hisse alag-alag pass karne padte hain (SEBA ki 2025 guidelines ke mutabik har hisse mein 45 me se kam se kam 13 marks). Isliye yahan dono tarah ke sawaal hain: MCQ ' + sub.mcq + ' marks, descriptive ' + sub.desc + ' marks. Exact marks SEBA ki latest notice se confirm kar lo.</p>';
    if (!asOnly) h += '<div class="chips" role="group" aria-label="Answer ki bhasha"><button class="chip" data-pm="lang" data-k="as" aria-pressed="' + (lang === 'as') + '">অসমীয়া</button><button class="chip" data-pm="lang" data-k="en" aria-pressed="' + (lang === 'en') + '">English</button></div>';
    const mc = sum(items, it => isMcq(it) && S.done[it.id]), ds = ready - mc;
    h += '<div style="margin-top:10px"><b>Tayyar: ' + ready + ' marks</b> <span class="mut">(pass ke liye 30)</span></div>';
    h += '<div class="pmbar" role="progressbar" aria-valuemin="0" aria-valuemax="30" aria-valuenow="' + Math.min(ready, 30) + '"><span style="width:' + Math.min(100, Math.round(ready * 100 / 30)) + '%"></span></div>';
    if (!asOnly) h += '<p class="mut" style="font-size:13px;margin:0">MCQ: ' + mc + ' / ' + sub.mcq + ' marks tayyar · Descriptive: ' + ds + ' / ' + sub.desc + ' marks tayyar</p>';
    h += '<p class="mut" style="font-size:13px;margin:8px 0 0">Answers Jonaki ne khud solve kiye hain, official answer key nahi hai. ' + (lang === 'as' ? 'Assamese answers bhi exam se pehle apne teacher se ek baar dekh lo. ' : '') + 'Sawaal pichhle saalon ke papers se hain, exam mein wahi aayenge iski guarantee nahi.</p>';
    const groups = [], mcqItems = items.filter(isMcq);
    if (mcqItems.length) groups.push(['MCQ (1 mark ke)', mcqItems]);
    [...new Set(items.filter(it => !isMcq(it)).map(it => it.m))].sort((a, b) => a - b).forEach(m => groups.push([markWord(m) + ' ke sawaal', items.filter(it => !isMcq(it) && it.m === m)]));
    groups.forEach(([title, list]) => {
      h += '<h3 class="pmsec">' + esc(title) + ' <span class="mut" style="font-size:14px">· ' + list.length + ' sawaal, ' + sum(list, () => true) + ' marks</span></h3>';
      h += list.map(it => cardHTML(it, lang)).join('');
    });
    return h;
  }
  function viewHTML(med) {
    if (!S.lang) S.lang = /assam/i.test(String(med || '')) ? 'as' : 'en';
    loadIdx();
    let h = css + '<h1 style="font-size:26px;margin-top:14px">Pass mark</h1>';
    if (S.idxErr) return h + '<p class="err" role="alert">' + esc(S.idxErr) + '</p>';
    if (!S.idx) return h + '<p class="mut">Load ho raha hai…</p>';
    const sub = S.idx.subjects.find(s => s.id === S.subj);
    if (sub) {
      loadSubj(sub.id);
      if (S.err[sub.id]) return h + '<button class="btn" data-pm="back">Wapas</button><p class="err" role="alert">' + esc(S.err[sub.id]) + '</p>';
      if (!S.data[sub.id]) return h + '<button class="btn" data-pm="back">Wapas</button><p class="mut">Sawaal load ho rahe hain…</p>';
      return h + subjectHTML(sub, S.data[sub.id]);
    }
    h += '<p class="mut" style="margin:0 0 6px">SEBA Class 10 mein har subject mein 30 marks (100 me se) chahiye. Har subject ke sabse zaroori sawaal yahan marks ke hisaab se diye hain: inhe pakka kar lo to pass hona aasaan ho jayega. Subject chuno.</p>';
    return h + S.idx.subjects.map(s => '<button class="card" style="' + cardBtn + '" data-pm="subj" data-k="' + esc(s.id) + '"><b>' + esc(s.name) + '</b><div class="mut">' + s.count + ' sawaal · ' + s.marks + ' marks'
      + (s.asOnly ? '' : ' (MCQ ' + s.mcq + ' + descriptive ' + s.desc + ')') + '</div>' + (S.data[s.id] ? '<div class="mut">Tayyar: ' + sum(S.data[s.id].items, it => S.done[it.id]) + ' marks</div>' : '') + '</button>').join('');
  }
  g.document.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-pm]') : null;
    if (!b || b.disabled) return;
    const a = b.dataset.pm, k = b.dataset.k || '';
    if (a === 'subj') S.subj = k;
    else if (a === 'back') S.subj = '';
    else if (a === 'lang') { if (k === 'as' || k === 'en') S.lang = k; }
    else if (a === 'pick') { if (S.picked[k] == null) S.picked[k] = Number(b.dataset.i); }
    else if (a === 'show') S.shown[k] = true;
    else if (a === 'done') { if (S.done[k]) delete S.done[k]; else S.done[k] = 1; saveDone(); }
    else return;
    redraw();
  });
  g.PASSMARK = { viewHTML, _state: S, _reset() { S.idx = null; S.idxErr = ''; S.subj = ''; S.data = {}; S.err = {}; S.busy = {}; S.lang = ''; S.picked = {}; S.shown = {}; S.done = readDone(); } };
})();
