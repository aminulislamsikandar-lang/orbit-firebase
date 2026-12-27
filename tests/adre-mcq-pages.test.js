// ADRE practice MCQ pages: built from public/adre-bank.js, answers behind <details>, no script, linked from the ADRE exam pages.
// Run: node tests/adre-mcq-pages.test.js
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), PUB = path.join(ROOT, 'public');
cp.execFileSync('node', ['build-seo.js'], { cwd: ROOT, stdio: 'ignore' });
try { cp.execFileSync('git', ['checkout', 'public/sitemap.xml'], { cwd: ROOT, stdio: 'ignore' }) } catch (e) {}
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  ' + x : '')); } };
const rd = u => fs.readFileSync(path.join(PUB, u, 'index.html'), 'utf8');
const P = { '/adre-gk-mcq/': 54, '/adre-gk-mcq-as/': 54, '/adre-maths-reasoning-english-mcq/': 48, '/adre-maths-reasoning-english-mcq-as/': 48, '/assam-history-culture-mcq/': 31 };
for (const u of Object.keys(P)) {
  const h = rd(u), n = (h.match(/<li id="q\d+"/g) || []).length;
  t(u + ' has ' + P[u] + ' questions', n === P[u], 'got ' + n);
  t(u + ' every question has an answer in <details>', (h.match(/<details>/g) || []).length === n);
  t(u + ' is indexable, has one h1, canonical and no script in the body', /content="index, follow"/.test(h) && (h.match(/<h1/g) || []).length === 1 && /rel="canonical"/.test(h) && !/<script/.test(h.split('</nav>')[1] || ''));
  t(u + ' says the questions are not official', /not official|চৰকাৰী প্ৰশ্নকাকত নহয়/.test(h));
  t(u + ' is in the sitemap', fs.readFileSync(path.join(PUB, 'sitemap-main.xml'), 'utf8').includes(u));
}
t('Assamese page is marked lang=as', /lang="as"/.test(rd('/adre-gk-mcq-as/')));
t('Assam history page: answer letters are spread over A-D', (() => { const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'seo-content', 'assam-history-culture-mcq.json'), 'utf8')).items; return [0, 1, 2, 3].every(k => j.filter(x => x.a === k).length >= 5) && j.every(x => new Set(x.o).size === 4) })());
for (const s of ['adre-grade-3', 'adre-grade-4']) t(s + ' page links to all practice pages', Object.keys(P).every(u => rd('/exam-updates/' + s + '/').includes('href="' + u + '"')));
console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
