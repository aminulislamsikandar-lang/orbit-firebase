// public/pyq.js - Exam > PYQ: SEBA Class 10 (HSLC) previous year question papers, typed out as text.
//   Data: /pyq/index.json (subjects and papers) and /pyq/<paper id>.json (questions, with a diagram image where the paper has one).
//   MCQ: tap an option to see right or wrong and the reason. Other questions: "Answer dikhao" shows the model answer.
//   The papers have no official answer key, so every answer was worked out by us: the page says so.
//   Same English paper for Assamese and English medium. Nothing is saved or sent anywhere; rendered as strings with esc().
(function () {
  'use strict';
  const g = window;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const S = { idx: null, idxErr: '', papers: {}, perr: {}, busy: {}, subj: '', paper: '', picked: {}, shown: {}, rk: null, rkErr: '', rsubj: '', rmark: 1, open: {} };
  const redraw = () => { if (typeof g.draw === 'function') g.draw(); };
  const get = (url, done) => {
    fetch(url).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(j => done(null, j)).catch(e => done(e));
  };
  function loadIdx() {
    if (S.idx || S.busy.idx) return; S.busy.idx = 1;
    get('/pyq/index.json', (e, j) => { S.busy.idx = 0; if (e || !j || !Array.isArray(j.subjects)) S.idxErr = 'Papers load nahi hue. Internet check karke dobara kholo.'; else S.idx = j; redraw(); });
  }
  function loadPaper(id) {
    if (S.papers[id] || S.busy[id] || !/^[a-z0-9-]+$/.test(id)) return; S.busy[id] = 1;
    get('/pyq/' + id + '.json', (e, j) => { S.busy[id] = 0; if (e || !j || !Array.isArray(j.questions)) S.perr[id] = 'Paper load nahi hua. Dobara try karo.'; else S.papers[id] = j; redraw(); });
  }
  const letters = ['a', 'b', 'c', 'd'];
  // o (only for Ranked Questions): { head: line above the question, text: one half of an "OR" question, part: 'a' or 'b' }
  function qHTML(p, q, o) {
    const k = p.id + '#' + q.no + (o && o.part || ''), mcq = q.type === 'mcq';
    const imgOk = q.img && /^[a-z0-9-]+$/.test(q.img);
    let h = '<div class="card pyqq"><div class="pyqh"><b>' + (o ? esc(o.head) : 'Q' + esc(q.no) + '.') + '</b><span class="mut">' + esc(q.marks) + (q.marks === 1 ? ' mark' : ' marks') + '</span></div>';
    h += '<p dir="auto" style="white-space:pre-wrap;margin:8px 0">' + esc(o && o.text || q.q) + '</p>';
    if (imgOk) h += '<img class="pyqimg" src="/pyq/img/' + esc(q.img) + '.png" alt="Q' + esc(q.no) + ' ka diagram" loading="lazy">';
    if (mcq) {
      const pk = S.picked[k];
      h += '<div class="pyqo">' + q.o.map((o, i) => {
        const cls = pk == null ? '' : i === q.a ? ' ok' : i === pk ? ' bad' : '';
        return '<button class="btn pyqopt' + cls + '" data-px="pick" data-k="' + esc(k) + '" data-i="' + i + '"' + (pk != null ? ' disabled' : '') + '><b>(' + letters[i] + ')</b> ' + esc(o) + '</button>';
      }).join('') + '</div>';
      if (pk != null) h += '<p class="pyqe"><b>' + (pk === q.a ? 'Sahi.' : 'Galat. Sahi answer (' + letters[q.a] + ').') + '</b> ' + esc(q.e) + '</p>';
    } else {
      h += S.shown[k] ? '<div class="pyqe"><b>Model answer</b><p style="white-space:pre-wrap;margin:6px 0 0">' + esc(q.e) + '</p></div>'
        : '<button class="btn" data-px="show" data-k="' + esc(k) + '">Answer dikhao</button>';
    }
    return h + '</div>';
  }
  const css = '<style>.pyqq{padding:14px}.pyqh{display:flex;justify-content:space-between;align-items:center}.pyqimg{max-width:100%;height:auto;border-radius:10px;background:#fff;margin:4px 0}.pyqo{display:grid;gap:8px;margin-top:8px}.pyqopt{text-align:left;justify-content:flex-start;background:transparent;color:inherit;border:1px solid var(--ln)}.pyqopt.ok{border-color:#1a7f37;background:rgba(26,127,55,.12)}.pyqopt.bad{border-color:#cf222e;background:rgba(207,34,46,.12)}.pyqe{margin:10px 0 0;font-size:15px}</style>';
  function viewHTML() {
    loadIdx();
    let h = css + '<h1 style="font-size:26px;margin-top:14px">PYQ</h1>';
    if (S.idxErr) return h + '<p class="err" role="alert">' + esc(S.idxErr) + '</p>';
    if (!S.idx) return h + '<p class="mut">Papers load ho rahe hain…</p>';
    const sub = S.idx.subjects.find(s => s.id === S.subj);
    const paper = sub && sub.papers.find(p => p.id === S.paper);
    if (paper) {
      loadPaper(paper.id);
      h += '<button class="btn" data-px="back">Wapas</button><h2 style="margin:12px 0 2px;font-size:20px">' + esc(sub.name) + ' ' + esc(paper.year) + '</h2>';
      const p = S.papers[paper.id];
      if (S.perr[paper.id]) return h + '<p class="err" role="alert">' + esc(S.perr[paper.id]) + '</p>';
      if (!p) return h + '<p class="mut">Paper load ho raha hai…</p>';
      h += '<p class="mut" style="margin:0 0 6px">SEBA HSLC (Class 10) ' + esc(p.year) + ' · ' + esc(p.minutes) + ' min · ' + esc(p.marks) + ' marks · same paper Assamese aur English medium ke liye</p>';
      h += '<p class="mut" style="font-size:13px;margin:0 0 8px">Is paper ka official answer key nahi hai. Answers Jonaki ne khud solve kiye hain, exam se pehle apne teacher se verify karo.</p>';
      return h + p.questions.map(q => qHTML(p, q)).join('');
    }
    if (sub) {
      h += '<button class="btn" data-px="back">Wapas</button><h2 style="margin:12px 0 2px;font-size:20px">' + esc(sub.name) + '</h2>';
      return h + sub.papers.map(p => '<button class="card" style="display:block;width:100%;text-align:left;border:0;color:inherit;cursor:pointer" data-px="paper" data-k="' + esc(p.id) + '"><b>' + esc(p.title) + '</b><div class="mut">' + esc(p.count) + ' sawaal</div></button>').join('');
    }
    h += '<p class="mut" style="margin:0 0 6px">SEBA Class 10 ke pichhle saalon ke question papers. Subject chuno.</p>';
    return h + S.idx.subjects.map(s => '<button class="card" style="display:block;width:100%;text-align:left;border:0;color:inherit;cursor:pointer" data-px="subj" data-k="' + esc(s.id) + '"><b>' + esc(s.name) + '</b><div class="mut">' + s.papers.length + (s.papers.length === 1 ? ' paper' : ' papers') + '</div></button>').join('');
  }
  // Ranked Questions: /pyq/ranked.json lists topics per mark value; each ref "21.41a" = HSLC 2021, Q41, first half of an OR question.
  // The question text is always read from the paper itself, so it is exactly what was asked.
  function loadRanked() {
    if (S.rk || S.busy.rk) return; S.busy.rk = 1;
    get('/pyq/ranked.json', (e, j) => { S.busy.rk = 0; if (e || !j || !Array.isArray(j.subjects)) S.rkErr = 'Ranked questions load nahi hue. Internet check karke dobara kholo.'; else S.rk = j; redraw(); });
  }
  // How often the topic came: in 3 of 4 papers or more = Zyada, in half or more = Medium.
  const chance = r => r >= 0.75 ? 'Zyada' : r >= 0.5 ? 'Medium' : 'Kam';
  function refHTML(subj, ref) {
    const m = /^(\d\d)\.(\d+)([ab]?)$/.exec(ref), p = m && S.papers[subj + '-20' + m[1]];
    const q = p && p.questions.find(x => x.no === Number(m[2]));
    if (!q) return '';
    const text = m[3] ? String(q.q).split(/\s+OR\s+/)[m[3] === 'a' ? 0 : 1] : '';
    return qHTML(p, q, { head: 'HSLC ' + p.year + ', Q' + q.no, text, part: m[3] });
  }
  function topicHTML(sub, mk, t, i) {
    const k = sub.id + '|' + mk + '|' + t.name, open = !!S.open[k];
    let h = '<button class="card" style="display:block;width:100%;text-align:left;border:0;color:inherit;cursor:pointer" data-px="topic" data-k="' + esc(k) + '" aria-expanded="' + open + '"><b>' + (i + 1) + '. ' + esc(t.name) + '</b><div class="mut">Chance: ' + chance(t.years.length / sub.papers.length) + ' · ' + sub.papers.length + ' me se ' + t.years.length + ' saal aaya · ' + esc(mk) + ' mark me: ' + esc(t.markYears.join(', ')) + '</div></button>';
    if (!open) return h;
    h += t.refs.map(r => refHTML(sub.id, r)).join('');
    return h + t.samples.map((x, n) => {
      const sk = 's|' + k + '|' + n;
      return '<div class="card pyqq pyqs"><div class="pyqh"><b>Sample question</b><span class="mut">' + esc(mk) + (mk === 1 ? ' mark' : ' marks') + '</span></div><p class="mut" style="font-size:13px;margin:2px 0 0">Jonaki ne banaya hai, paper me nahi aaya.</p><p dir="auto" style="white-space:pre-wrap;margin:8px 0">' + esc(x.q) + '</p>'
        + (S.shown[sk] ? '<div class="pyqe"><b>Model answer</b><p style="white-space:pre-wrap;margin:6px 0 0">' + esc(x.a) + '</p></div>' : '<button class="btn" data-px="show" data-k="' + esc(sk) + '">Answer dikhao</button>') + '</div>';
    }).join('');
  }
  function rankedHTML() {
    loadRanked();
    let h = css + '<h1 style="font-size:26px;margin-top:14px">Ranked Questions</h1>';
    if (S.rkErr) return h + '<p class="err" role="alert">' + esc(S.rkErr) + '</p>';
    if (!S.rk) return h + '<p class="mut">Load ho raha hai…</p>';
    const sub = S.rk.subjects.find(s => s.id === S.rsubj);
    if (!sub) {
      h += '<p class="mut" style="margin:0 0 6px">SEBA Class 10: pichhle papers me jo topic zyada aaya, woh upar. Subject chuno.</p>';
      return h + S.rk.subjects.map(s => '<button class="card" style="display:block;width:100%;text-align:left;border:0;color:inherit;cursor:pointer" data-px="rsubj" data-k="' + esc(s.id) + '"><b>' + esc(s.name) + '</b><div class="mut">' + s.papers.length + ' papers se</div></button>').join('');
    }
    h += '<button class="btn" data-px="rback">Wapas</button><h2 style="margin:12px 0 2px;font-size:20px">' + esc(sub.name) + '</h2>';
    h += '<p class="mut" style="font-size:13px;margin:0 0 8px">Sirf ' + sub.papers.length + ' papers (' + esc(sub.papers.map(id => id.slice(-4)).sort().join(', ')) + ') ke pattern se andaza hai, guarantee nahi. Answers Jonaki ne khud banaye hain, official key nahi.</p>';
    sub.papers.forEach(loadPaper);
    const bad = sub.papers.find(id => S.perr[id]);
    if (bad) return h + '<p class="err" role="alert">' + esc(S.perr[bad]) + '</p>';
    if (!sub.papers.every(id => S.papers[id])) return h + '<p class="mut">Papers load ho rahe hain…</p>';
    const tier = sub.marks.find(x => x.m === S.rmark) || sub.marks[0];
    h += '<div class="chips" role="group" aria-label="Marks">' + sub.marks.map(x => '<button class="chip" data-px="mark" data-k="' + x.m + '" aria-pressed="' + (x === tier) + '">' + x.m + ' mark</button>').join('') + '</div>';
    return h + tier.topics.map((t, i) => topicHTML(sub, tier.m, t, i)).join('');
  }
  g.document.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-px]') : null;
    if (!b || b.disabled) return;
    const a = b.dataset.px, k = b.dataset.k || '';
    if (a === 'subj') { S.subj = k; S.paper = ''; }
    else if (a === 'paper') S.paper = k;
    else if (a === 'back') { if (S.paper) S.paper = ''; else S.subj = ''; }
    else if (a === 'pick') { if (S.picked[k] == null) S.picked[k] = Number(b.dataset.i); }
    else if (a === 'show') S.shown[k] = true;
    else if (a === 'rsubj') { S.rsubj = k; S.rmark = 1; }
    else if (a === 'rback') S.rsubj = '';
    else if (a === 'mark') S.rmark = Number(k);
    else if (a === 'topic') S.open[k] = !S.open[k];
    else return;
    redraw();
  });
  g.PYQ = { viewHTML, rankedHTML, _state: S, _reset() { S.idx = null; S.idxErr = ''; S.papers = {}; S.perr = {}; S.busy = {}; S.subj = ''; S.paper = ''; S.picked = {}; S.shown = {}; S.rk = null; S.rkErr = ''; S.rsubj = ''; S.rmark = 1; S.open = {}; } };
})();
