// Everything a signed-in student can read as a ready-made answer must also be on the public chapter pages (no sign-in).
// Run after build-seo.js (npm test builds the pages the same way the other seo tests do). Run: node tests/public-answers-parity.test.js
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), PUB = path.join(ROOT, 'public');
const SOL = require(path.join(ROOT, 'seo-solutions-core.js')), Q = require(path.join(ROOT, 'questions.js'));
let pass = 0, fail = 0;
const t = (name, ok) => { if (ok) pass++; else { fail++; console.log('FAIL ' + name); } };
cp.execFileSync(process.execPath, ['build-seo.js'], { cwd: ROOT, stdio: 'ignore' });

const all = Object.assign(SOL.loadAnswers(PUB), SOL.loadSolutions(path.join(PUB, 'solutions')));
const onPage = {};
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name === 'index.html') for (const part of fs.readFileSync(p, 'utf8').split('<li id="').slice(1)) { const id = part.slice(0, part.indexOf('"')); if (!onPage[id] || part.includes('class="sol"')) onPage[id] = part; }
  }
})(PUB);

const qs = [];
for (const c of Q.courses) for (const ch of c.chapters) for (const s of ch.sections) for (const q of s.questions) qs.push(q);
const noQ = qs.filter(q => !onPage[q.id]).map(q => q.id);
const noA = qs.filter(q => all[q.id] && !(onPage[q.id] || '').includes('class="sol"')).map(q => q.id);
t('every question of every course is on a public page ' + noQ.slice(0, 5), !noQ.length);
t('every ready-made answer is on the public page ' + noA.slice(0, 5), !noA.length);
const svgs = [];
for (const q of qs) {
  svgs.push(...[].concat(q.fig || [], q.figs || []).filter(Boolean));
  const e = all[q.id];
  if (e) svgs.push(...[].concat(e.fig || []), ...[].concat(e.blocks || [], ...(e.parts || []).map(p => p.blocks || []), e.tail || []).filter(b => b.t === 'fig').map(b => b.svg));
}
t('every diagram is a safe SVG, so none is left out', svgs.every(SOL.safeSvg));
t('unsafe SVG is never printed', SOL.figure('<svg onload="x()"></svg>') === '' && SOL.figure('<svg><script>1</script></svg>') === '');
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
