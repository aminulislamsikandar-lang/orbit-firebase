// The Assam Police SI 2020 practice page: public, says it is memory-based, hides the review-flagged questions, answers match the data.
const fs = require('fs'), path = require('path'), cp = require('child_process');
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m) } };
const root = path.join(__dirname, '..');
cp.execFileSync(process.execPath, [path.join(root, 'build-seo.js')], { cwd: root, stdio: 'ignore' });
const P = JSON.parse(fs.readFileSync(path.join(root, 'seo-content', 'pyq', 'assam-police-si-2020-memory-based.json'), 'utf8'));
const h = fs.readFileSync(path.join(root, 'public', 'assam-police-si-2020-pyq', 'index.html'), 'utf8');
const shown = P.questions.filter(q => !q.review), hidden = P.questions.filter(q => q.review);
ok(/Memory-based paper/.test(h) && /not the official question paper/.test(h), 'page says it is not the official paper');
ok((h.match(/<details>/g) || []).length === shown.length, 'one answer block per shown question');
for (const q of shown) ok(h.includes('id="q' + q.no + '"') && h.includes('<summary>Show answer</summary><p>' + 'ABCD'[q.a] + '. '), 'Q' + q.no + ' shown with its answer');
for (const q of hidden) ok(!h.includes('id="q' + q.no + '"'), 'Q' + q.no + ' (review flag) is not shown');
ok(!/<script(?![^>]*ld\+json)(?![^>]*>if\(location)/.test(h), 'no scripts besides JSON-LD and the redirect');
ok(fs.readFileSync(path.join(root, 'public', 'sitemap-main.xml'), 'utf8').includes('/assam-police-si-2020-pyq/'), 'listed in the sitemap');
ok(fs.readFileSync(path.join(root, 'public', 'exam-updates', 'assam-police-si', 'index.html'), 'utf8').includes('/assam-police-si-2020-pyq/'), 'linked from the Police SI exam page');
console.log(pass + ' passed, ' + fail + ' failed'); if (fail) process.exit(1);
