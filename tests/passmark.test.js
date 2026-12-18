// Exam > Pass mark (public/pyq/pass-*.json + public/passmark.js): every question is a real past-paper question, each subject has more than
// 30 marks of questions (MCQ and descriptive both about 20+), answers exist in English and Assamese, and the page works.
// Run: node tests/passmark.test.js
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { JSDOM = null; }
const fs = require('fs'), path = require('path');
const P = path.join(__dirname, '..', 'public');
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  ' + x : '')); } };
const J = f => JSON.parse(fs.readFileSync(path.join(P, 'pyq', f), 'utf8'));
const idx = J('pass-index.json');
t('index lists the 5 subjects', idx.pass === 30 && idx.subjects.map(s => s.id).join() === 'gm,gs,en,ss,asm');
const assamese = s => /[\u0980-\u09FF]/.test(s);
idx.subjects.forEach(s => {
  const f = 'pass-' + s.id + '.json'; t(s.id + ' file exists', fs.existsSync(path.join(P, 'pyq', f))); if (!fs.existsSync(path.join(P, 'pyq', f))) return;
  const d = J(f), items = d.items;
  t(s.id + ' count matches index', items.length === s.count && d.id === s.id);
  t(s.id + ' ids are unique', new Set(items.map(i => i.id)).size === items.length);
  const mcq = items.filter(i => i.o), desc = items.filter(i => !i.o), sum = l => l.reduce((a, i) => a + i.m, 0);
  t(s.id + ' marks in the index are right', sum(mcq) === s.mcq && sum(desc) === s.desc && s.marks === s.mcq + s.desc, sum(mcq) + '+' + sum(desc));
  t(s.id + ' has more than 30 marks, with a buffer (40+)', s.marks >= 40, String(s.marks));
  if (s.id !== 'asm') t(s.id + ' MCQ part and descriptive part both have 20+ marks (each part is passed separately)', sum(mcq) >= 20 && sum(desc) >= 20);
  t(s.id + ' items are sorted by marks', items.every((i, k) => k === 0 || items[k - 1].m <= i.m));
  items.forEach(i => {
    const m = /^([a-z]+)-(\d\d)\.(\d+)([ab]?)$/.exec(i.id); if (!m) { t(i.id + ' id format', false); return; }
    const paper = J(m[1] + '-20' + m[2] + '.json'), q = paper.questions.find(x => x.no === Number(m[3]));
    t(i.id + ' is a real question with the same marks', !!q && q.marks === i.m && i.src.indexOf('HSLC 20' + m[2] + ' Q' + m[3]) === 0);
    if (!q) return;
    const whole = q.q.trim(), part = i.q.trim();
    t(i.id + ' question text comes from the paper', s.id === 'asm' ? !!part : (m[4] ? whole.indexOf(part) >= 0 || whole.replace(/\s+/g, ' ').indexOf(part.replace(/\s+/g, ' ')) >= 0 : part === whole), part.slice(0, 40));
    if (i.o) t(i.id + ' MCQ options and key match the paper', JSON.stringify(i.o) === JSON.stringify(q.o) && i.a === q.a && q.type === 'mcq');
    if (s.id === 'asm') t(i.id + ' has an Assamese answer', !!i.as && assamese(i.as));
    else t(i.id + ' has an English and an Assamese answer (a pure calculation may be the same in both)', !!i.en && !!i.as && !assamese(i.en) && (assamese(i.as) || !/[A-Za-z]{3,}/.test(i.en)));
  });
});
const sw = fs.readFileSync(path.join(P, 'sw.js'), 'utf8'), html = fs.readFileSync(path.join(P, 'index.html'), 'utf8');
t('service worker caches passmark.js and the data', /'\/passmark\.js'/.test(sw) && /'\/pyq\/pass-index\.json'/.test(sw) && idx.subjects.every(s => sw.indexOf("'/pyq/pass-" + s.id + ".json'") >= 0));
t('index.html loads passmark.js and draws the Pass mark tab', /<script src="\/passmark\.js"><\/script>/.test(html) && /VIEW==='pass'\)body=window\.PASSMARK\?PASSMARK\.viewHTML\(COURSE&&COURSE\.med\)/.test(html));
t('Pass mark is no longer a Coming soon page', !/const SOON=\{pass:/.test(html));
if (JSDOM) {
  const dom = new JSDOM('<div id="app"></div>', { runScripts: 'outside-only', url: 'https://x.test/' });
  const w = dom.window; let med = 'Assamese';
  w.fetch = async u => { const m = /pass-([a-z]+)\.json/.exec(u); if (!m) throw new Error('unexpected ' + u); return { ok: true, json: async () => J('pass-' + m[1] + '.json') }; };
  w.draw = () => { w.document.getElementById('app').innerHTML = w.PASSMARK.viewHTML(med); };
  w.eval(fs.readFileSync(path.join(P, 'passmark.js'), 'utf8'));
  const tick = () => new Promise(r => setTimeout(r, 20)), app = () => w.document.getElementById('app');
  const click = s => { const e = app().querySelector(s); if (!e) throw new Error('no ' + s); e.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
  (async () => {
    w.draw(); await tick();
    t('subject list shows all five with their marks', ['General Maths', 'General Science', 'English', 'Social Science', 'Assamese MIL'].every(n => app().textContent.indexOf(n) >= 0) && /43 marks \(MCQ 20 \+ descriptive 23\)/.test(app().textContent));
    click('[data-pm=subj][data-k=gm]'); await tick(); await tick();
    t('General Maths shows all its questions in sections by marks', app().querySelectorAll('.pmq').length === 28 && /MCQ \(1 mark ke\)/.test(app().textContent) && /2 marks ke sawaal/.test(app().textContent) && /4 marks ke sawaal/.test(app().textContent));
    t('page says the answers are not official and that passing needs 30', /official answer key nahi/.test(app().textContent) && /pass ke liye 30/.test(app().textContent));
    t('page explains the separate MCQ / descriptive pass', /alag-alag pass/.test(app().textContent));
    t('an Assamese-medium student starts with Assamese answers', app().querySelector('[data-pm=lang][data-k=as]').getAttribute('aria-pressed') === 'true');
    click('[data-pm=pick][data-k="gm-25.1"][data-i="0"]');
    t('wrong pick shows Galat, the right option and the Assamese reason', /Galat\. Sahi answer \(b\)/.test(app().textContent) && /অমূলদ/.test(app().textContent) && app().querySelector('.pmopt.ok') && app().querySelector('.pmopt.bad'));
    click('[data-pm=lang][data-k=en]');
    t('switching to English shows the English reason', /is irrational/.test(app().textContent) && app().querySelector('[data-pm=lang][data-k=en]').getAttribute('aria-pressed') === 'true');
    click('[data-pm=show][data-k="gm-25.60"]');
    t('a long answer shows after tap', /Steps of construction/.test(app().textContent));
    click('[data-pm=done][data-k="gm-25.1"]');
    t('ticking a question adds its marks to Tayyar', /Tayyar: 1 marks/.test(app().textContent) && /MCQ: 1 \/ 20/.test(app().textContent));
    t('the tick is saved in this browser', JSON.parse(w.localStorage.getItem('orbit.pass.done.v1'))['gm-25.1'] === 1);
    click('[data-pm=done][data-k="gm-25.1"]');
    t('ticking again removes it', /Tayyar: 0 marks/.test(app().textContent) && !JSON.parse(w.localStorage.getItem('orbit.pass.done.v1'))['gm-25.1']);
    click('[data-pm=back]');
    t('back returns to the subject list', /Subject chuno/.test(app().textContent));
    click('[data-pm=subj][data-k=asm]'); await tick(); await tick();
    t('Assamese MIL has Assamese answers only (no language switch)', !app().querySelector('[data-pm=lang]') && /Assamese ka paper/.test(app().textContent));
    click('[data-pm=show][data-k="asm-25.25"]');
    t('MIL answer shows', /অম্বিকাগিৰি ৰায়চৌধুৰী/.test(app().textContent));
    w.PASSMARK._reset(); med = 'English'; click('[data-pm=back]'); w.draw(); await tick(); click('[data-pm=subj][data-k=ss]'); await tick(); await tick();
    t('an English-medium student starts with English answers', app().querySelector('[data-pm=lang][data-k=en]').getAttribute('aria-pressed') === 'true');
    console.log(fail ? fail + ' FAILED' : 'passmark: ' + pass + ' passed, 0 failed'); process.exit(fail ? 1 : 0);
  })().catch(e => { console.log('FAIL  ' + e.message); process.exit(1); });
} else { console.log(fail ? fail + ' FAILED' : 'passmark: ' + pass + ' passed, 0 failed (DOM tests skipped: jsdom missing)'); process.exit(fail ? 1 : 0); }
