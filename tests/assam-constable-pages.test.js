// Solved-paper practice pages (official papers, answers by Jonaki AI): public, honest about the missing key, review-flagged questions hidden, answers match the data.
const fs = require('fs'), path = require('path'), cp = require('child_process');
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m) } };
const root = path.join(__dirname, '..'), dir = path.join(root, 'seo-content', 'pyq');
cp.execFileSync(process.execPath, [path.join(root, 'build-seo.js')], { cwd: root, stdio: 'ignore' });
const papers = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))).filter(P => P.kind === 'solved-unverified');
ok(papers.filter(P => P.publicUrl).length >= 3, 'three Constable papers have a public page');
const sm = fs.readFileSync(path.join(root, 'public', 'sitemap-main.xml'), 'utf8');
for (const P of papers) {
  ok(P.source.officialKey === false && P.source.officialVerified === false, P.id + ': unverified');
  if (!P.publicUrl) { ok(!fs.existsSync(path.join(root, 'public', P.id)), P.id + ': partial paper is not published'); continue; }
  const h = fs.readFileSync(path.join(root, 'public', P.publicUrl, 'index.html'), 'utf8'), shown = P.questions.filter(q => !q.review), hidden = P.questions.filter(q => q.review);
  ok(/Answers are not from an official key/.test(h), P.id + ': says the answers are not official');
  ok((h.match(/<details>/g) || []).length === shown.length, P.id + ': one answer block per shown question');
  for (const q of shown) ok(h.includes('id="q' + q.no + '"') && h.includes('<summary>Show answer</summary><p>' + 'ABCD'[q.a] + '. '), P.id + ' Q' + q.no + ' shown with its answer');
  for (const q of hidden) ok(!h.includes('id="q' + q.no + '"'), P.id + ' Q' + q.no + ' (review flag) hidden');
  ok(!/Series-[A-D]|CWT.2025\/P|P\.T\.O|SPACE FOR ROUGH/.test(h), P.id + ': no leftover page headers or footers from the PDF');
  ok(sm.includes(P.publicUrl), P.id + ': in the sitemap');
  ok(fs.readFileSync(path.join(root, 'public', 'exam-updates', P.examSlug, 'index.html'), 'utf8').includes(P.publicUrl), P.id + ': linked from the exam page');
}
console.log(pass + ' passed, ' + fail + ' failed'); if (fail) process.exit(1);
