// Ready-made solutions: the drawn diagrams (fig blocks / entry-level fig). Run: node tests/solutions-figs.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const win = { document: {}, draw() {} };
const ctx = vm.createContext(win); win.window = win;
vm.runInContext(read('public/solutions-data.js'), ctx);
const CH = Object.keys(win.SOLN_INDEX);
CH.forEach(c => vm.runInContext(read('public/solutions/' + c + '.js'), ctx));
vm.runInContext(read('public/solutions.js'), ctx);
const S = win.SOLN, D = win.SOLN_DATA;
const q = require(path.join(ROOT, 'maths10.js'));
const extra8 = [];
require(path.join(ROOT, 'science8ajb.js')).chapters.forEach(c => c.sections.forEach(s => s.questions.forEach(y => extra8.push(y.id))));
require(path.join(ROOT, 'maths8ajb.js')).chapters.forEach(c => c.sections.forEach(s => s.questions.forEach(y => extra8.push(y.id))));
const qids = new Set(q.chapters.flatMap(c => (c.sections || []).flatMap(s => s.questions.map(x => x.id))));
require(path.join(ROOT, 'maths7as.js')).chapters.forEach(c => c.sections.forEach(x => x.questions.forEach(y => qids.add(y.id))));   // Class 7 Maths (Assamese medium)
require(path.join(ROOT, 'questions.js')).courses.find(c => c.id === 'c10-science-as').chapters.forEach(c => c.sections.forEach(s => s.questions.forEach(x => qids.add(x.id))));
extra8.forEach(id => qids.add(id));
require(path.join(ROOT, 'maths11.js')).chapters.forEach(c => c.sections.forEach(x => x.questions.forEach(y => qids.add(y.id))));   // NCERT Class 11 Maths has Venn diagrams
const sci = require(path.join(ROOT, 'questions.js')).courses.find(c => c.id === 'c10-science');   // Class 10 Science solutions have electron-dot diagrams too
sci.chapters.forEach(c => (c.sections || []).forEach(x => x.questions.forEach(y => qids.add(y.id))));

require(path.join(ROOT, 'social9.js')).chapters.forEach(c => c.sections.forEach(x => x.questions.forEach(y => qids.add(y.id))));   // Class 9 Social Science has geography diagrams
require(path.join(ROOT, 'maths9as.js')).chapters.forEach(c => (c.sections || []).forEach(x => x.questions.forEach(y => qids.add(y.id))));   // Class 9 Maths (Assamese medium) has geometry diagrams (circles)
require(path.join(ROOT, 'biology12.js')).chapters.forEach(c => c.sections.forEach(x => x.questions.forEach(y => qids.add(y.id))));   // Class 12 Biology has labelled diagrams
require(path.join(ROOT, 'maths10en.js')).chapters.forEach(c => c.sections.forEach(x => x.questions.forEach(y => qids.add(y.id))));   // Class 10 Maths (English medium) has graphs

// every figure of every solution
const figs = [];   // [id, svg]
for (const [id, e] of Object.entries(D)) {
  const lead = Array.isArray(e.fig) ? e.fig : e.fig ? [e.fig] : [];
  lead.forEach(s => figs.push([id, s]));
  (e.blocks || []).filter(b => b.t === 'fig').forEach(b => figs.push([id, b.svg]));
  (e.parts || []).forEach(p => (p.blocks || []).filter(b => b.t === 'fig').forEach(b => figs.push([id, b.svg])));
}
const withFig = [...new Set(figs.map(f => f[0]))];
t('solutions: ' + withFig.length + ' solutions carry a diagram', withFig.length >= 150, String(withFig.length));
t('every diagram is a plain SVG: no script, link, image or event handler', figs.every(([, s]) => typeof s === 'string' && /^<svg[\s>]/.test(s) && /<\/svg>$/.test(s) && !/<script|javascript:|href=|on\w+=|<image|<foreignObject|<iframe/i.test(s)));
t('no diagram has an empty or NaN coordinate', figs.every(([, s]) => !/NaN|undefined|Infinity/.test(s)));
t('each diagram is small (under 20 KB)', figs.every(([, s]) => s.length < 20000));
t('every solution with a diagram belongs to a real question', withFig.every(id => qids.has(id)));
t('a diagram is drawn inside the solution page, centred and never wider than the page', withFig.every(id => { const h = S.doc(id); return h.includes('<svg style="max-width:100%;height:auto" ') && h.includes('text-align:center'); }));
t('the page still escapes everything else (no diagram text leaks as plain text)', withFig.every(id => !/&lt;svg/.test(S.doc(id))));
t('a question with one diagram per item has as many diagrams as items', Object.entries(D).every(([id, e]) => !e.parts || e.parts.filter(p => p.blocks.some(b => b.t === 'fig')).length === 0 || e.parts.every(p => p.blocks.some(b => b.t === 'fig'))));
t('a diagram comes before the working (right after the "Solution" label)', ['m10c9-a4', 'm10c10-b4', 'm10c6-b7'].every(id => { const h = S.doc(id); return h.indexOf('<svg') > -1 && h.indexOf('<svg') < h.indexOf('<section>'); }));
t('geometry chapters have their diagrams: ch6 >= 40, ch9 >= 18, ch10 >= 12, ch11 >= 20, ch12 >= 14', [['m10c6-', 40], ['m10c9-', 18], ['m10c10-', 12], ['m10c11-', 20], ['m10c12-', 14]].every(([p, n]) => withFig.filter(i => i.startsWith(p)).length >= n));
t('a block of type fig renders by itself', S.doc('m10c2-a1').includes('<svg') && (S.doc('m10c2-a1').match(/<svg /g) || []).length === 6);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
