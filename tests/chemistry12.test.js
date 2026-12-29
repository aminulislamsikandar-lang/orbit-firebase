// NCERT Class 12 Chemistry: one full answer per question, shown both in the app and on the public chapter page.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), SOL = require('../seo-solutions-core.js');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const course = require('../chemistry12.js');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const answers = SOL.loadSolutions(path.join(root, 'public'), /^answers-chem12-c\d+\.js$/);
for (const ch of course.chapters) {
  const file = '/answers-chem12-c' + ch.no + '.js';
  const note = JSON.parse(read('seo-content/' + course.id + '-' + ch.no + '.json'));
  ok(note.summary && note.keyPoints.length, 'chapter ' + ch.no + ' has a summary and key points');
  for (const q of ch.sections.flatMap(s => s.questions)) {
    const e = answers[q.id];
    ok(e && SOL.renderSolution(e), q.id + ' has an answer');
    if (!e) continue;
    const figs = e.blocks.filter(b => b.t === 'fig').length;
    ok((SOL.renderSolution(e).match(/<figure>/g) || []).length === figs, q.id + ' shows every diagram on the public page');
  }
  ok(read('public/index.html').includes('src="' + file + '"'), 'index.html loads ' + file);
  ok(read('public/sw.js').includes("'" + file + "'"), 'sw.js caches ' + file);
}
ok(read('build-seo.js').includes('answers-chem12-c'), 'build-seo.js publishes the answers');
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
