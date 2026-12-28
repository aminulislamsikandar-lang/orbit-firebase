// NCERT Class 12 Chemistry: every question has a public answer (before sign-in) and an app answer (after sign-in).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const course = require('../chemistry12.js');
global.window = global;
for (const ch of course.chapters) {
  const hasApp = fs.existsSync(path.join(root, 'public/answers-chem12-c' + ch.no + '.js'));   // a chapter's app answers come in its second commit
  if (hasApp) require('../public/answers-chem12-c' + ch.no + '.js');
  const pub = JSON.parse(fs.readFileSync(path.join(root, 'seo-content', course.id + '-' + ch.no + '.json'), 'utf8'));
  for (const q of ch.sections.flatMap(s => s.questions)) {
    ok(pub.answers[q.id], q.id + ' has a public answer');
    if (hasApp) ok(global.SOLN_DATA[q.id] && global.SOLN_DATA[q.id].blocks.length, q.id + ' has an app answer');
  }
  if (!hasApp) continue;
  const file = '/answers-chem12-c' + ch.no + '.js';
  ok(fs.readFileSync(path.join(root, 'public/index.html'), 'utf8').includes('src="' + file + '"'), 'index.html loads ' + file);
  ok(fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8').includes("'" + file + "'"), 'sw.js caches ' + file);
}
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
