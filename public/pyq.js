// public/pyq.js - Exam > PYQ: SEBA Class 10 (HSLC) previous year question papers, typed out as text.
//   Data: /pyq/index.json (subjects and papers) and /pyq/<paper id>.json (questions, with a diagram image where the paper has one).
//   MCQ: tap an option to see right or wrong and the reason. Other questions: "Answer dikhao" shows the model answer.
//   The papers have no official answer key, so every answer was worked out by us: the page says so.
//   Same English paper for Assamese and English medium. Nothing is saved or sent anywhere; rendered as strings with esc().
(function () {
  'use strict';
  const g = window;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const S = { idx: null, idxErr: '', papers: {}, perr: {}, busy: {}, subj: '', paper: '', picked: {}, shown: {} };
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
  function qHTML(p, q) {
    const k = p.id + '#' + q.no, mcq = q.type === 'mcq';
    const imgOk = q.img && /^[a-z0-9-]+$/.test(q.img);
    let h = '<div class="card pyqq"><div class="pyqh"><b>Q' + esc(q.no) + '.</b><span class="mut">' + esc(q.marks) + (q.marks === 1 ? ' mark' : ' marks') + '</span></div>';
    h += '<p dir="auto" style="white-space:pre-wrap;margin:8px 0">' + esc(q.q) + '</p>';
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
      h += '<p class="mut" style="font-size:13px;margin:0 0 8px">Is paper ka official answer key nahi hai. Answers Orbit ne khud solve kiye hain, exam se pehle apne teacher se verify karo.</p>';
      return h + p.questions.map(q => qHTML(p, q)).join('');
    }
    if (sub) {
      h += '<button class="btn" data-px="back">Wapas</button><h2 style="margin:12px 0 2px;font-size:20px">' + esc(sub.name) + '</h2>';
      return h + sub.papers.map(p => '<button class="card" style="display:block;width:100%;text-align:left;border:0;color:inherit;cursor:pointer" data-px="paper" data-k="' + esc(p.id) + '"><b>' + esc(p.title) + '</b><div class="mut">' + esc(p.count) + ' sawaal</div></button>').join('');
    }
    h += '<p class="mut" style="margin:0 0 6px">SEBA Class 10 ke pichhle saalon ke question papers. Subject chuno.</p>';
    return h + S.idx.subjects.map(s => '<button class="card" style="display:block;width:100%;text-align:left;border:0;color:inherit;cursor:pointer" data-px="subj" data-k="' + esc(s.id) + '"><b>' + esc(s.name) + '</b><div class="mut">' + s.papers.length + (s.papers.length === 1 ? ' paper' : ' papers') + '</div></button>').join('');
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
    else return;
    redraw();
  });
  g.PYQ = { viewHTML, _state: S, _reset() { S.idx = null; S.idxErr = ''; S.papers = {}; S.perr = {}; S.busy = {}; S.subj = ''; S.paper = ''; S.picked = {}; S.shown = {}; } };
})();
