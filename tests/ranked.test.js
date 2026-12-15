// Exam > Ranked Questions (public/pyq/ranked.json + public/pyq.js): every ref points at a real question with that many marks,
// no paper question is missed or listed twice, and the page opens a topic with the exact paper question. Run: node tests/ranked.test.js
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { JSDOM = null; }
const fs = require('fs'), path = require('path');
const P = path.join(__dirname, '..', 'public');
const json = f => JSON.parse(fs.readFileSync(path.join(P, 'pyq', f), 'utf8'));
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  ' + x : '')); } };
const data = json('ranked.json');
t('all PYQ subjects are ranked', JSON.stringify(data.subjects.map(s => s.id).sort()) === JSON.stringify(json('index.json').subjects.map(s => s.id).sort()));
data.subjects.forEach(s => {
  t(s.id + ' uses all its papers', JSON.stringify(s.papers.slice().sort()) === JSON.stringify(json('index.json').subjects.find(x => x.id === s.id).papers.map(p => p.id).sort()));
  const papers = {}, want = [], got = [];
  s.papers.forEach(id => {
    papers[id.slice(-2)] = json(id + '.json');
    papers[id.slice(-2)].questions.forEach(q => {
      const two = q.q.split(/\s+OR\s+/).length === 2 && q.type !== 'mcq' && s.id !== 'asm';
      (two ? ['a', 'b'] : ['']).forEach(p => want.push(id.slice(-2) + '.' + q.no + p));
    });
  });
  s.marks.forEach(tier => tier.topics.forEach(tp => {
    tp.refs.forEach(r => {
      got.push(r);
      const m = /^(\d\d)\.(\d+)[ab]?$/.exec(r), q = m && papers[m[1]] && papers[m[1]].questions.find(x => x.no === +m[2]);
      t(s.id + ' ' + r + ' is a ' + tier.m + ' mark question', q && q.marks === tier.m);
    });
    t(s.id + ' ' + tp.name + ' years', tp.years.length >= tp.markYears.length && tp.markYears.every(y => tp.years.includes(y)));
    t(s.id + ' ' + tp.name + ' samples have an answer', tp.samples.every(x => x.q && x.a));
  }));
  t(s.id + ' every question listed exactly once', JSON.stringify(got.slice().sort()) === JSON.stringify(want.sort()), got.length + ' vs ' + want.length);
});
t('service worker caches ranked.json', /'\/pyq\/ranked\.json'/.test(fs.readFileSync(path.join(P, 'sw.js'), 'utf8')));
const done = () => { console.log('ranked: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
if (!JSDOM) { console.log('SKIP jsdom is not installed'); done(); } else {
  const w = new JSDOM('<div id="app"></div>', { runScripts: 'outside-only', url: 'https://x.test/' }).window;
  w.fetch = async u => ({ ok: true, json: async () => json(u.replace('/pyq/', '')) });
  const app = () => w.document.getElementById('app');
  w.draw = () => { app().innerHTML = w.PYQ.rankedHTML(); };
  w.eval(fs.readFileSync(path.join(P, 'pyq.js'), 'utf8'));
  const tick = () => new Promise(r => setTimeout(r, 20));
  const click = s => app().querySelector(s).dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
  (async () => {
    w.draw(); await tick();
    click('[data-px=rsubj]'); await tick(); await tick();
    t('mark tabs follow the papers', [...app().querySelectorAll('[data-px=mark]')].map(b => b.dataset.k).join() === '1,2,3,5');
    click('[data-px=mark][data-k="5"]'); click('[data-px=topic]');
    t('topic opens with paper questions and a sample', /HSLC 20\d\d, Q\d+/.test(app().textContent) && !!app().querySelector('.pyqs'));
    const n = app().querySelectorAll('.pyqq').length;
    click('.pyqq [data-px=show]');
    t('answer shows and the topic stays open', /Model answer/.test(app().textContent) && app().querySelectorAll('.pyqq').length === n);
    click('[data-px=rback]'); t('back returns to subjects', /Subject chuno/.test(app().textContent));
    done();
  })();
}
