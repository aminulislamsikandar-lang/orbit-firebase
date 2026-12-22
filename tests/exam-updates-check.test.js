// scripts/exam-updates-check.js: date/category/route helpers, robots.txt, first-run baseline, drafts, nothing is guessed.
// Run: node tests/exam-updates-check.test.js
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const C = require('../scripts/exam-updates-check.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// parseDate: Indian dd-mm, "06-Mar-2025", "March 6, 2025"; invalid or future dates are not guessed
ok(C.parseDate('Notice 06-Mar-2025', '2026-12-22').date === '2025-03-06', 'dd-Mon-yyyy');
ok(C.parseDate('Saturday, November 15, 2025 - 17:49', '2026-12-22').date === '2025-11-15', 'Month d, yyyy');
ok(C.parseDate('dated 14/09/2024', '2026-12-22').date === '2024-09-14' && !C.parseDate('dated 14/09/2024', '2026-12-22').ambiguous, 'dd/mm/yyyy, day above 12 is not ambiguous');
ok(C.parseDate('dated 03-04-2025', '2026-12-22').ambiguous === true, 'day and month both <= 12 is flagged ambiguous');
ok(C.parseDate('no date here', '2026-12-22') === null, 'no date -> null');
ok(C.parseDate('31-02-2025', '2026-12-22') === null, 'impossible date -> null');
ok(C.parseDate('Result on 01-01-2030', '2026-12-22') === null, 'far-future date is rejected');

// classify
ok(C.classify('Notice regarding download admit card of SLRC Class-IV posts') === 'Admit card', 'admit card');
ok(C.classify('Provisional Results of the Written Examination for Class III') === 'Results', 'results beat "examination"');
ok(C.classify('Exam date notice for the HSSLC level written examination') === 'Date sheet', 'date sheet');
ok(C.classify('Notice: Raising objection against Answer Key') === null, 'no category -> null, not guessed');
ok(C.classify('Detailed vacancy List of Class-III Posts') === 'Notification', 'vacancy -> Notification');

// routes, including the "Class-llI" typo that really appears on the official list
const slugs = new Set(['adre-grade-3', 'adre-grade-4']);
const src = { routes: [{ match: 'class[\\s-]*[il1]{3}\\b', exam: 'adre-grade-3' }, { match: 'class[\\s-]*iv\\b', exam: 'adre-grade-4' }] };
ok(C.routeExams('Marking pattern for Class-llI posts', src, slugs).join() === 'adre-grade-3', 'Class-llI typo routes to Grade III');
ok(C.routeExams('Class IV posts', src, slugs).join() === 'adre-grade-4', 'Class IV');
ok(C.routeExams('Grade III and Grade IV', { routes: [{ match: 'iii', exam: 'adre-grade-3' }, { match: 'iv', exam: 'adre-grade-4' }] }, slugs).length === 2, 'both exams');
ok(C.routeExams('anything', { exam: 'unknown-slug' }, slugs).length === 0, 'unknown exam slug is dropped');

// hosts and robots
ok(C.hostOk('https://assam.gov.in/x.pdf', []) && C.hostOk('https://slrcg3.sebaonline.org/a', ['sebaonline.org']), 'official hosts');
ok(!C.hostOk('http://assam.gov.in/x', []) && !C.hostOk('https://example.com/x', []) && !C.hostOk('https://evilgov.in/x', []), 'http, unknown and look-alike hosts rejected');
ok(!C.robotsAllows('User-agent: *\nDisallow: /private', '/private/a') && C.robotsAllows('User-agent: *\nDisallow: /private', '/public'), 'robots disallow');
ok(C.robotsAllows('User-agent: *\nDisallow: /a\nAllow: /a/b', '/a/b/c'), 'longer Allow wins');
ok(C.robotsAllows('', '/anything'), 'empty robots allows');

// extractLinks: relative url, entity, date text after the link
const html = '<li><a href="/docs/n1.pdf?a=1&amp;b=2"><h3>Notice regarding download admit card of SLRC Class-IV posts</h3></a><span>06-Mar-2025</span></li><a href="#top">Top</a><a href="/x">Home</a>';
const ls = C.extractLinks(html, 'https://assam.gov.in/list');
ok(ls[0].url === 'https://assam.gov.in/docs/n1.pdf?a=1&b=2' && ls.length === 2, 'relative url + entity decoded, #anchor skipped');
ok(/06-Mar-2025/.test(ls[0].after), 'text after the link is captured');

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'exu-'));
  const f = (x) => path.join(tmp, x);
  fs.writeFileSync(f('sources.json'), JSON.stringify({ allowHosts: [], sources: [{ name: 's1', url: 'https://assam.gov.in/list', include: ['class', 'slrc'], routes: src.routes }] }));
  fs.writeFileSync(f('updates.json'), '[]'); fs.writeFileSync(f('seen.json'), '{}');
  const page = (items) => '<ul>' + items.map(([u, t, d]) => '<li><a href="' + u + '">' + t + '</a> ' + (d || '') + '</li>').join('') + '</ul>';
  let current = page([['/old.pdf', 'Notice regarding download admit card of SLRC Class-IV posts', '06-Mar-2025']]);
  let robots = 'User-agent: *\nDisallow: /nothing';
  const fetchText = async (u) => u.endsWith('/robots.txt') ? { status: 200, text: robots } : { status: 200, text: current, url: u };
  const base = { sourcesFile: f('sources.json'), updatesFile: f('updates.json'), seenFile: f('seen.json'), fetchText, delay: 0, today: '2026-12-22', write: true, log() {} };

  let r = await C.run(base);                                     // 1st run = baseline only
  ok(r.drafts.length === 0 && r.baselined.length === 1, 'first run only remembers links');
  ok(JSON.parse(fs.readFileSync(f('updates.json'), 'utf8')).length === 0, 'baseline writes no updates');

  current = page([['/old.pdf', 'Notice regarding download admit card of SLRC Class-IV posts', '06-Mar-2025'],
    ['/new1.pdf', 'Notice Regarding the Provisional Results of the Written Examination for Various Class III Posts Under SLRC', '10-Mar-2026'],
    ['/new2.pdf', 'Notice: Raising objection against Answer Key of ADRE class III posts', '11-Mar-2026'],
    ['/new3.pdf', 'Notice for Document Verification of Class IV posts under SLRC (Notification)', ''],
    ['/new4.pdf', 'Result of an unrelated scheme with the word class', '']]);
  r = await C.run(Object.assign({}, base, { write: false }));   // dry run
  ok(r.drafts.length === 2 && JSON.parse(fs.readFileSync(f('updates.json'), 'utf8')).length === 0, 'dry run drafts but writes nothing');
  r = await C.run(base);
  const up = JSON.parse(fs.readFileSync(f('updates.json'), 'utf8'));
  ok(up.length === 2, '2 drafts written: ' + up.length);
  const a = up.find((x) => x.exam === 'adre-grade-3'), b = up.find((x) => x.exam === 'adre-grade-4');
  ok(a.category === 'Results' && a.publishedAt === '2026-03-10' && a.sourceUrl === 'https://assam.gov.in/new1.pdf' && a.sourceName === 'assam.gov.in', 'Grade III results draft is complete');
  ok(b.category === 'Notification' && !('publishedAt' in b), 'no date found -> no publishedAt (not guessed)');
  ok(!Object.keys(a).some((k) => k.startsWith('_')), 'internal notes are not written into the JSON');
  ok(r.manual.length === 2 && r.manual.some((m) => /no category/.test(m.why)) && r.manual.some((m) => /no exam matched/.test(m.why)), 'answer key (no category) and unrelated (no exam) go to the manual list');
  ok(/\*\*none\*\*/.test(r.report) && /Needs a person/.test(r.report), 'report lists the missing date and the manual items');

  r = await C.run(base);                                          // same page again
  ok(r.drafts.length === 0 && r.manual.length === 0, 'nothing is drafted twice');
  ok(JSON.parse(fs.readFileSync(f('updates.json'), 'utf8')).length === 2, 'updates unchanged on repeat');

  const ed = require('../exam-data.js');                          // output must pass the real build filter rules
  ok(up.every((u) => ed.CATEGORIES.includes(u.category) && /^https:\/\//.test(u.sourceUrl)), 'drafts satisfy the rules build-seo.js applies');

  robots = 'User-agent: *\nDisallow: /list';
  r = await C.run(Object.assign({}, base, { write: false }));
  ok(/robots\.txt does not allow/.test(r.warnings.join()) && r.checked === 0 && r.failedSources === 1, 'robots.txt disallow is respected');
  robots = '';
  current = '<html>blocked</html>';
  r = await C.run(Object.assign({}, base, { write: false }));
  ok(/0 matching links/.test(r.warnings.join()), 'layout change / block page is warned about');
  const failing = async (u) => { throw new Error('ECONNRESET'); };
  r = await C.run(Object.assign({}, base, { write: false, fetchText: failing }));
  ok(r.failedSources === 1 && r.checked === 0, 'network failure is counted, nothing crashes');
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(n + ' passed, 0 failed');
})().catch((e) => { console.log('FAIL: ' + e.message); console.log('0 passed, 1 failed'); process.exit(1); });
