// Auto-publish setup of the exam updates bot: notice text before a short "(View)" link, entry shape, sources config, workflow safety net.
// Run: node tests/exam-updates-auto.test.js
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const C = require('../scripts/exam-updates-check.js'), D = require('../exam-data.js');
const root = path.join(__dirname, '..');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
const html = '<ul><li>Notification dated 28/02/2025 regarding answer key of the written examination for Judicial Assistant in the Principal Seat &ndash; (<a href="/files/a.pdf">View</a>)</li>' +
  '<li>Advertisement dated 06/02/2025 for temporary engagement of Law Clerks &ndash; (<a href="/files/b.pdf">View</a>) (<a href="/files/b2.pdf">Download</a>)</li><li><a href="/files/c.pdf">Download</a></li></ul>';
const L = C.extractLinks(html, 'https://ghconline.gov.in/index.php/recruitment-notices').filter(l => l.text.length >= 12);
ok(L.length === 2 && L[0].text.startsWith('Notification dated 28/02/2025') && !/[(\u2013-]\s*$/.test(L[0].text), 'a short "View" link takes the notice text before it as its title: ' + JSON.stringify(L.map(x => x.text)));
ok(L[1].url.endsWith('/files/b.pdf'), 'two links in one notice give one row; a bare "Download" with no text is dropped');
ok(!/&ndash;/.test(L[0].text + L[1].text), 'dash entities are decoded');

// a full run with a fake page: a notice that is new since the baseline becomes an entry with addedAt, a date only when printed
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'exam-auto-')), f = n => path.join(dir, n);
  fs.writeFileSync(f('sources.json'), JSON.stringify({ allowHosts: [], sources: [{ name: 'ghc', url: 'https://ghconline.gov.in/index.php/recruitment-notices', exam: 'gauhati-high-court', include: [], exclude: ['archive'] }] }));
  fs.writeFileSync(f('seen.json'), JSON.stringify({ ghc: { baseline: '2026-12-01', urls: [] } }));
  fs.writeFileSync(f('updates.json'), '[]');
  const r = await C.run({ write: true, today: '2027-03-01', delay: 0, sourcesFile: f('sources.json'), updatesFile: f('updates.json'), seenFile: f('seen.json'),
    fetchText: async u => u.endsWith('robots.txt') ? { status: 200, text: 'User-agent: *\nAllow: /', url: u } : { status: 200, text: html, url: u } });
  const written = JSON.parse(fs.readFileSync(f('updates.json'), 'utf8'));
  ok(written.length === 2 && written.every(e => e.addedAt === '2027-03-01' && e.exam === 'gauhati-high-court' && /^https:\/\/ghconline\.gov\.in\//.test(e.sourceUrl)), 'entries carry addedAt and an official link: ' + JSON.stringify(written.map(e => e.category)));
  const w1 = written.find(e => e.title.startsWith('Notification dated 28/02/2025')), w2 = written.find(e => e.title.startsWith('Advertisement dated 06/02/2025'));
  ok(w1 && w1.publishedAt === '2025-02-28' && w1.category === 'Notification' && w2 && w2.publishedAt === '2025-02-06', 'the date printed in the notice is kept and the category comes from its words');
  ok(r.drafts.length === 2 && r.manual.length === 0, 'no notice is left over');

  const cfg = JSON.parse(fs.readFileSync(path.join(root, 'seo-content', 'exam-sources.json'), 'utf8')), slugs = D.GROUPS.flatMap(g => g.exams.map(x => x.slug));
  ok(cfg.agent.enabled === false, 'the paid AI search is off by default');
  ok(cfg.sources.every(s => C.hostOk(s.url, cfg.allowHosts) && (s.exam ? slugs.includes(s.exam) : (s.routes || []).length && s.routes.every(x => slugs.includes(x.exam) && new RegExp(x.match, 'i')))), 'every source is https on an allowed host and points to real exams with valid patterns');
  ok(new Set(cfg.sources.map(s => s.name)).size === cfg.sources.length, 'source names are unique');
  const covered = new Set(cfg.sources.flatMap(s => s.exam ? [s.exam] : s.routes.map(x => x.exam)));
  ok(['hslc-class-10', 'hs-class-12', 'apsc-cce', 'adre-grade-3', 'assam-police-constable', 'assam-tet', 'assam-cee', 'gauhati-high-court', 'btr-grade-3-4', 'gauhati-university'].every(x => covered.has(x)), 'the main exams have a source');
  const wf = fs.readFileSync(path.join(root, '.github', 'workflows', 'exam-updates.yml'), 'utf8');
  ok(/git push origin HEAD:main/.test(wf) && /MAX_AUTO/.test(wf) && /exam-updates-bot/.test(wf) && /firebase-tools[^\n]*deploy --only hosting/.test(wf) && /FIREBASE_SERVICE_ACCOUNT/.test(wf), 'the workflow publishes to main, deploys, and has the review-PR safety net');
  ok(/cron: '30 2,12 \* \* \*'/.test(wf), 'it runs at 08:00 and 18:00 IST');
  console.log(n + ' passed, 0 failed');
})().catch(e => { console.error(e.message); process.exit(1); });
