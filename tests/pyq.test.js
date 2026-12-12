// PYQ papers (public/pyq/*.json + public/pyq.js): the data is well formed, diagrams exist, and the page lets a student pick and see answers.
// Run: node tests/pyq.test.js
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { JSDOM = null; }
const fs = require('fs'), path = require('path');
const P = path.join(__dirname, '..', 'public');
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  ' + x : '')); } };
const idx = JSON.parse(fs.readFileSync(path.join(P, 'pyq', 'index.json'), 'utf8'));
t('index lists subjects with papers', idx.subjects.length >= 1 && idx.subjects.every(s => s.id && s.name && s.papers.length >= 1));
idx.subjects.forEach(s => s.papers.forEach(p => {
  const f = path.join(P, 'pyq', p.id + '.json'); t(p.id + ' file exists', fs.existsSync(f)); if (!fs.existsSync(f)) return;
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  t(p.id + ' count matches index', d.questions.length === p.count, d.questions.length + ' vs ' + p.count);
  t(p.id + ' question numbers run 1..n', d.questions.every((q, i) => q.no === i + 1));
  t(p.id + ' every question has text, marks, an answer', d.questions.every(q => q.q && q.marks > 0 && q.e));
  const m = d.questions.filter(q => q.type === 'mcq');
  t(p.id + ' every MCQ has 4 options and a valid answer', m.length > 0 && m.every(q => q.o.length === 4 && q.o.every(Boolean) && Number.isInteger(q.a) && q.a >= 0 && q.a < 4));
  t(p.id + ' diagram files exist', d.questions.filter(q => q.img).every(q => /^[a-z0-9-]+$/.test(q.img) && fs.existsSync(path.join(P, 'pyq', 'img', q.img + '.png'))));
}));
const sw = fs.readFileSync(path.join(P, 'sw.js'), 'utf8');
t('service worker caches pyq.js', /'\/pyq\.js'/.test(sw));
if (JSDOM) {
  const d = JSON.parse(fs.readFileSync(path.join(P, 'pyq', 'gm-2025.json'), 'utf8'));
  const dom = new JSDOM('<div id="app"></div>', { runScripts: 'outside-only', url: 'https://x.test/' });
  const w = dom.window; let n = 0;
  w.fetch = async u => ({ ok: true, json: async () => (/index/.test(u) ? idx : d) });
  w.draw = () => { n++; w.document.getElementById('app').innerHTML = w.PYQ.viewHTML(); };
  w.eval(fs.readFileSync(path.join(P, 'pyq.js'), 'utf8'));
  const tick = () => new Promise(r => setTimeout(r, 20)), app = () => w.document.getElementById('app');
  const click = s => app().querySelector(s).dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
  (async () => {
    w.draw(); await tick();
    t('subject list shows General Maths', /General Maths/.test(app().textContent));
    click('[data-px=subj]'); await tick(); click('[data-px=paper]'); await tick(); await tick();
    t('paper shows all 61 questions', app().querySelectorAll('.pyqq').length === 61);
    t('page says the answers are not official', /official answer key nahi/.test(app().textContent));
    t('diagram question shows its image', app().querySelectorAll('img.pyqimg').length === 5);
    const q1 = app().querySelector('[data-k="gm-2025#1"][data-px=pick][data-i="0"]'); q1.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
    t('wrong pick shows Galat and the right option', /Galat\. Sahi answer \(b\)/.test(app().textContent) && app().querySelector('.pyqopt.ok') && app().querySelector('.pyqopt.bad'));
    click('[data-px=show]'); t('long answer shows after tap', /Model answer/.test(app().textContent));
    click('[data-px=back]'); click('[data-px=back]');
    t('back twice returns to subjects', /Subject chuno/.test(app().textContent));
    console.log(fail ? fail + ' FAILED' : 'pyq: ' + pass + ' passed, 0 failed'); process.exit(fail ? 1 : 0);
  })();
} else { console.log(fail ? fail + ' FAILED' : 'pyq: ' + pass + ' passed, 0 failed'); process.exit(fail ? 1 : 0); }
