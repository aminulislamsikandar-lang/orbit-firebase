// /exam-updates/ hub: exam list data is valid, build-seo.js writes the hub and one page per exam, and the landing card links to it.
// Run: node tests/exam-updates.test.js
const fs = require('fs'), path = require('path'), assert = require('assert'), cp = require('child_process');
const root = path.join(__dirname, '..');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
const D = require(path.join(root, 'exam-data.js'));
const exams = D.GROUPS.flatMap(g => g.exams), slugs = exams.map(x => x.slug);
ok(exams.length >= 15, 'the exam list is not empty');
ok(new Set(slugs).size === slugs.length, 'every exam has a unique slug');
ok(slugs.every(s => /^[a-z0-9-]+$/.test(s)), 'slugs are url-safe');
ok(exams.every(x => x.name && x.body && x.note && x.desc), 'every exam has a name, conducting body, note and description');
const src = fs.readFileSync(path.join(root, 'public', 'index.html'), 'utf8');
const ST = JSON.parse(fs.readFileSync(path.join(root, 'seo-content', 'exam-status.json'), 'utf8'));
ok(Object.keys(ST).filter(s => !ST[s].thin).every(s => ST[s].short && ST[s].short.length <= 60), 'every exam with a current status has a short status line (60 characters at most)');
ok(['adre-grade-3', 'adre-grade-4', 'apsc-cce', 'assam-police-si', 'hslc-class-10', 'hs-class-12'].every(s => src.split('href="/exam-updates/' + s + '/"').slice(1).filter(seg => seg.slice(0, 260).includes(ST[s].short)).length === 2), 'landing exam boxes show the same short status as exam-status.json (both headers)');
ok((src.match(/<li><a href="\/exam-updates\/">Latest notices /g) || []).length === 2, 'the Exam updates section links to /exam-updates/ ("Latest notices") in the static HTML and in the login page');
ok(!/<h3>Exam updates<\/h3><p class="d">[^<]*<\/p><span class="tag">Coming soon/.test(src), 'the Exam updates card no longer says Coming soon');
const upd = path.join(root, 'seo-content', 'exam-updates.json'), keep = fs.existsSync(upd) ? fs.readFileSync(upd, 'utf8') : null;
try {
  fs.writeFileSync(upd, JSON.stringify([
    { exam: 'adre-grade-3', category: 'Admit card', title: 'Test notice', keyDate: 'Exam: 12 Feb', sourceUrl: 'https://example.gov.in/n', sourceName: 'example.gov.in', publishedAt: '2027-01-17' },
    { exam: 'dme-assam', category: 'Results', title: 'No https source', sourceUrl: 'http://x', publishedAt: '2027-01-18' },
    { exam: 'adre-grade-3', category: 'Notification', title: 'Undated notice', sourceUrl: 'https://example.gov.in/u', addedAt: '2027-02-01' },
    { exam: 'no-such-exam', category: 'Results', title: 'Unknown exam', sourceUrl: 'https://x.in', publishedAt: '2027-01-18' }]));
  cp.execFileSync(process.execPath, [path.join(root, 'build-seo.js')], { cwd: root, stdio: 'ignore' });
  const hub = fs.readFileSync(path.join(root, 'public', 'exam-updates', 'index.html'), 'utf8');
  const a3 = fs.readFileSync(path.join(root, 'public', 'exam-updates', 'adre-grade-3', 'index.html'), 'utf8');
  const a4 = fs.readFileSync(path.join(root, 'public', 'exam-updates', 'dme-assam', 'index.html'), 'utf8');
  ok(exams.every(x => fs.existsSync(path.join(root, 'public', 'exam-updates', x.slug, 'index.html'))), 'one page per exam is written');
  ok(hub.includes('Choose your Assam exam') && hub.includes('Test notice'), 'the hub shows the exam list and the latest update');
  ok(/content="index, follow"/.test(a3) && a3.includes('Source: example.gov.in'), 'an exam with a valid update is indexable and shows its source');
  ok(/content="noindex, follow"/.test(a4) && !a4.includes('No https source'), 'an update without an https source is dropped, so that exam page stays noindex');
  ok(!hub.includes('Unknown exam'), 'an update for an unknown exam is dropped');
  ok(hub.indexOf('Undated notice') > 0 && hub.indexOf('Undated notice') < hub.indexOf('Test notice') && a3.includes('Added <time datetime="2027-02-01"'), 'a notice with only addedAt is ordered by that day and shows "Added" instead of a notice date');
  ok(fs.readFileSync(path.join(root, 'public', 'sitemap-main.xml'), 'utf8').includes('/exam-updates/adre-grade-3/'), 'an exam page with updates is in the sitemap');
} finally {
  if (keep === null) fs.unlinkSync(upd); else fs.writeFileSync(upd, keep);
  cp.execFileSync(process.execPath, [path.join(root, 'build-seo.js')], { cwd: root, stdio: 'ignore' });
}
console.log(n + ' passed, 0 failed');
