// Builds crawlable static pages (no JS) for every course/chapter + class hubs + /learn/ hub + sitemaps, from questions-public.js.
// Ready-made solutions (public/solutions/*.js) are printed as plain HTML under their question (seo-solutions-core.js); titles/descriptions come from seo-meta-core.js; sitemap dates from seo-lastmod-core.js.
// Runs before deploy (see firebase.json predeploy). Change SITE_URL when you buy your own domain:  SITE_URL=https://yourdomain.in node build-seo.js
// Optional richer content per chapter: seo-content/<courseId>-<chapterNo>.json
//   { "summary": "…", "keyPoints": ["…"], "answers": { "<questionId>": "reviewed answer text" } }
const fs = require('fs'), path = require('path');
const SITE = (process.env.SITE_URL || 'https://jonakiai.in').replace(/\/$/, '');
const MIN_Q = 5; // chapters with fewer questions (and no seo-content) are noindex + left out of the sitemap (thin pages hurt)
const PUB = path.join(__dirname, 'public'), Q = require('./questions-public');
const ADS = require('./ads-config.js'), AD = require('./ads-core.js');
const TH = require('./seo-theme.js');
const SOL = require('./seo-solutions-core.js'), META = require('./seo-meta-core.js'), LM = require('./seo-lastmod-core.js');
// Start clean: public/class-*/ is 100% generated (git-ignored). Without this, pages of a course/chapter that was renamed or moved would stay in public/ and be deployed.
for (const f of fs.readdirSync(PUB)) if (/^class-\d+$/.test(f)) fs.rmSync(path.join(PUB, f), { recursive: true, force: true });
const QZC = require('./seo-quiz-core.js');
const QUIZ_BY_CH = QZC.loadQuizzes(path.join(__dirname, 'seo-content', 'quizzes'));   // approved MCQs with answers, exported from Firestore (empty until you run scripts/export-quizzes.js)
// loadAnswers reads every public/answers-*.js, including answers-chem12-c<unit>.js
const SOLN = Object.assign(SOL.loadAnswers(PUB), SOL.loadSolutions(path.join(PUB, 'solutions')));   // ready-made solutions (Class 10 Maths, Assamese medium): printed as plain HTML on the chapter pages
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const hasAs = s => /[\u0980-\u09FF]/.test(s);
const isAjb = c => /-ajb$/.test(c.id);   // AJB-board course: it must not share a URL with the SEBA-style course of the same class and subject
const board = c => c.class === 10 ? 'SEBA HSLC Class 10' : c.class === 19 ? '' : (isAjb(c) ? 'AJB ' : '') + 'Class ' + c.class;
const fullName = c => [board(c), c.subject].filter(Boolean).join(' ') + (c.medium === 'Assamese' ? ' (Assamese medium)' : '');
const subSlug = c => slug(c.subject) + (c.medium === 'Assamese' ? '-assamese-medium' : '') + (isAjb(c) ? '-ajb' : '');
const chSlug = ch => { const m = /\(([^)]*[A-Za-z][^)]*)\)/.exec(ch.title); return slug(m ? m[1] : ch.title) || 'chapter-' + ch.no; };
// Section heading. An exercise gets the words students search for and an anchor to jump to.
const exHead = (c, s, answered) => {
  const x = META.exNo(s);
  if (!x) return '<h2' + (hasAs(s.title) ? ' lang="as"' : '') + '>' + esc(s.title) + '</h2>';
  const med = c.medium === 'Assamese' ? ' (Assamese medium)' : '', opt = /optional/i.test(s.title) ? ' (Optional)' : '';
  return '<h2 id="ex-' + x.replace('.', '-') + '">Class ' + c.class + ' ' + esc(c.subject === 'Mathematics' ? 'Maths' : c.subject) + ' Exercise ' + x + opt + (answered ? ' Solutions' : ' Questions') + med +
    (hasAs(s.title) ? ' – <span lang="as">অনুশীলনী ' + x + '</span>' : '') + '</h2>';
};
// link from a chapter to the board page(s) of its class (/boards/<board>/<medium>/class-N/, made by seo-portal.js for the same courses)
const boardLinks = c => PORTAL.BOARDS.filter(b => b.has(c)).slice(0, 1).map(b => [['assamese-medium', 'Assamese'], ['english-medium', 'English']]
  .filter(m => CATALOG.inMedium(c, m[1])).map(m => ' · <a href="/boards/' + b.id + '/' + m[0] + '/class-' + c.class + '/">' + b.name + ' Class ' + c.class + ' ' + m[1] + ' medium</a>').join('')).join('');
const PORTAL = require('./seo-portal.js'), CATALOG = require('./public/catalog.js');
const qCount = ch => (ch.sections || []).reduce((n, s) => n + s.questions.length, 0);
const NOTES = (() => { try { return require('./freenotes') } catch (e) { return [] } })();   // free notes (no login): their summary and points also fill the chapter page
const noteOf = (c, ch) => NOTES.find(n => n.course === c.id && n.no === ch.no);
const extra = (c, ch) => {
  let f = null; try { f = JSON.parse(fs.readFileSync(path.join(__dirname, 'seo-content', c.id + '-' + ch.no + '.json'), 'utf8')) } catch (e) {}
  const n = noteOf(c, ch);
  if (!f && !n) return null;
  return Object.assign({}, n ? { summary: n.summary, keyPoints: n.points, as: n.as } : {}, f || {});   // a seo-content file wins over the free note
};
const css = 'li p,.sol p{overflow-wrap:anywhere}figure{margin:10px 0}body{font:16px/1.6 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:16px;color:#111;background:#fff}a{color:#0b57d0}h1{font-size:1.5rem;line-height:1.3}h2{font-size:1.15rem;margin-top:1.6em}li{margin:.5em 0}nav,footer{font-size:.9rem;color:#444}.cta{display:inline-block;background:#111;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;margin:12px 0}table{border-collapse:collapse}td,th{border:1px solid #999;padding:4px 8px}@media(prefers-color-scheme:dark){body{background:#111;color:#eee}a{color:#8ab4f8}.cta{background:#eee;color:#111}nav,footer{color:#bbb}.sol{border-color:#555}.sol .sl,.sol .note{color:#bbb}}.sol{margin:.6em 0 1em;padding-left:12px;border-left:3px solid #bbb}.sol h4{margin:.9em 0 .2em;font-size:1rem}.sol p{margin:.4em 0}.sol .sl{margin:0 0 .3em;color:#444}.sol .note{color:#555}.fr sup,.fr sub{font-size:.75em}table.ladder{display:inline-table;margin:4px 12px 4px 0}.ad{margin:1.5em 0;min-height:90px;text-align:center}.ad small{display:block;color:#666;font-size:.75rem;margin-bottom:4px}';
// Social share tags with the wide share image (WhatsApp, Facebook, X).
const SHARE_IMG = SITE + '/og.png';
const shareImage = '<meta property="og:image" content="' + SHARE_IMG + '"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">';
function page({ title, desc, url, body, ld, robots, xcss }) {
  // search results cut long text: drop the site name from a long title, and end a long description on a whole word
  if (title.length > 65) title = title.replace(/\s*\|\s*Jonaki AI$/, '');
  if (desc.length > 165) desc = desc.slice(0, 157).replace(/[\s,;:.|–-]+\S*$/, '') + '…';
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><script>if(location.hostname.indexOf("orbittutorial.")==0)location.replace("https://jonakiai.in"+location.pathname+location.search+location.hash)</script><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(title) + '</title><meta name="description" content="' + esc(desc) + '"><link rel="canonical" href="' + SITE + url + '"><meta name="robots" content="' + (robots || 'index, follow') + '"><meta name="theme-color" content="#2dbe6f"><meta property="og:type" content="website"><meta property="og:site_name" content="Jonaki AI"><meta property="og:title" content="' + esc(title) + '"><meta property="og:description" content="' + esc(desc) + '"><meta property="og:url" content="' + SITE + url + '">' + shareImage + '<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="icon" type="image/png" href="/icon-192.png"><script type="application/ld+json">' + JSON.stringify(ld) + '</script><style>' + css + (xcss || '') + TH.CSS + '</style>' + '</head><body class="jv">' + TH.HEADER + '<main class="jw">' + body.split('<nav>').join('<nav class="bc">') + '</main>' + TH.FOOTER + '</body></html>';
}
function crumbs(items) { return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x[0], item: SITE + x[1] })) } }
function qHtml(q, ans, sol) {
  const L = hasAs(q.text) ? ' lang="as"' : '';
  let h = '<li id="' + esc(q.id) + '"><p' + L + '>' + (q.label ? esc(q.label) + ' ' : '') + esc(q.text) + '</p>';
  if (q.parts && q.parts.length) h += '<ul>' + q.parts.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>';
  if (q.options && q.options.length) h += '<ul>' + q.options.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>';
  if (q.table) h += '<table><tr>' + q.table.head.map(x => '<th>' + esc(x) + '</th>').join('') + '</tr>' + q.table.rows.map(r => '<tr>' + r.map(x => '<td>' + esc(x) + '</td>').join('') + '</tr>').join('') + '</table>';
  h += [].concat(q.fig || [], q.figs || []).map(v => SOL.figure(v)).join('');   // the question's own diagrams (our own SVG), same as in the app
  if (ans) h += '<p><strong>Answer:</strong> ' + esc(ans) + '</p>';
  if (sol) h += sol;   // ready-made solution as plain HTML (only where the solution data really exists)
  return h + '</li>';
}
// Answers of the practice test bank (public/adre-bank.js, the app shows them in the chapter test after sign-in): printed under the same question on the public chapter page too.
const BANK = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(PUB, 'adre-bank.js'), 'utf8'))(w); return w.ADRE_BANK || {} })();
const flat = s => String(s || '').replace(/\s+/g, ' ').trim();
const bankAnswer = (e, q) => '<div class="sol"><p><strong>Answer:</strong> ' + esc((q.options && q.options[e.a]) || e.o[e.a]) + '</p>' + (e.e ? '<p>' + esc(e.e) + '</p>' : '') + '</div>';
const out = (url, html) => { const d = path.join(PUB, url.replace(/^\//, '')); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'index.html'), html) };
const sm = [], hub = {}, seenTitle = new Map(), seenDesc = new Map();
const add = (loc, pr, lm, grp) => { const i = sm.findIndex(u => u.loc === loc), row = { loc, pr, lm: lm || null, grp: grp || 'main' }; if (i < 0) sm.push(row); else sm[i] = row; };   // one row per URL
// every title and description must be unique per URL; two courses that write the same URL (see the report) may share one
const uniq = (seen, text, extra, url) => { let t = text; if (seen.has(t) && seen.get(t) !== url) t = text + ' ' + extra; seen.set(t, url); return t; };
const ORG = { '@type': 'Organization', name: 'Jonaki AI', url: SITE };
const langOf = texts => { const t = texts.filter(Boolean), share = re => t.filter(x => re.test(x)).length / (t.length || 1); return share(/[\u0980-\u09FF]/) > .5 ? 'as' : share(/[\u0900-\u097F]/) > .5 ? 'hi' : share(/[\u0600-\u06FF]/) > .5 ? 'ar' : 'en' };
let made = 0, thin = 0, withSol = 0, solQ = 0;
const chapterList = [];   // indexable chapter pages, for the search page
const noteUrl = {}, c10 = [];   // note id -> chapter page url (when that page exists); class 10 course pages for the SEBA hub
const classes = {};             // class number -> [course hub info], used for the class hub pages
const mediumName = c => c.medium === 'Assamese' ? 'Assamese medium' : (c.medium === 'English' ? 'English medium' : '');
// Chapter-wise maths formula sheets (Class 9 and 10, both mediums): own pages, linked from the class hubs and the chapter pages.
const FSTATIC = {};
const FORMULA = require('./formula-pages.js').build({ courses: Q.courses, out, page, add, crumbs, esc, site: SITE, lastmod: LM.gitDate, statics: FSTATIC });
for (const c of Q.courses) {
  const chs = c.chapters.filter(ch => qCount(ch) > 0);
  if (!chs.length) continue;
  const cBase = '/class-' + c.class + '/' + subSlug(c) + '/', cName = fullName(c), clsBase = '/class-' + c.class + '/';
  const clsName = META.classLabel(c), cFiles = LM.courseFiles(c);
  const links = [], dates = [];
  let cSol = 0, cQ = 0;
  chs.forEach((ch, i) => {
    const ex = extra(c, ch), n = qCount(ch), url = cBase + chSlug(ch) + '/';
    const sols = {}, solFiles = new Set();
    let answered = 0;
    for (const s of ch.sections) for (const q of s.questions) { const h = SOL.renderSolution(SOLN[q.id]); if (h) { sols[q.id] = h; answered++; solFiles.add(SOLN[q.id]._path || 'public/solutions/' + SOLN[q.id]._file); } }
    const bank = new Map((BANK[c.id + '|' + ch.no] || []).map(e => [flat(e.q), e]));
    let fromBank = 0;
    for (const s of ch.sections) for (const q of s.questions) {
      const e = !sols[q.id] && !(ex && ex.answers && ex.answers[q.id]) && bank.get(flat(q.text));
      if (e) { sols[q.id] = bankAnswer(e, q); answered++; fromBank++; solFiles.add('public/adre-bank.js'); }
    }
    const mcq = QUIZ_BY_CH[c.id + '-' + ch.no], mcqN = QZC.count(mcq);
    const rich = !!ex || n >= MIN_Q || answered > 0 || mcqN > 0;
    const meta = META.chapterMeta(c, ch, n, answered), names = META.chapterNames(ch);
    const title = uniq(seenTitle, meta.title, '[' + c.id + ']', url), desc = uniq(seenDesc, meta.desc, '(' + c.id + ')', url);
    const lm = LM.lastmodOf(cFiles.concat([...solFiles], mcq ? ['seo-content/quizzes/' + mcq._file] : [])); if (lm) dates.push(lm);
    const prev = chs[i - 1], next = chs[i + 1];
    const crumb = '<nav><a href="/">Jonaki</a> › <a href="/learn/">Classes</a> › <a href="' + clsBase + '">' + esc(clsName) + '</a> › <a href="' + cBase + '">' + esc(cName) + '</a></nav>';
    let b = crumb + '<h1>' + esc(cName) + ' – Chapter ' + ch.no + ': ' + esc(ch.title) + '</h1>';
    b += '<p>' + (answered
      ? n + ' textbook questions from this chapter, ' + (answered === n ? 'each' : answered + ' of them') + ' with a ready-made solution written out below. Solutions are a study aid: check them with your textbook and your teacher. Open Jonaki to ask the AI tutor to explain any step.'
      : n + ' textbook questions from this chapter. Open Jonaki to get a short, textbook-style answer for any question.') + '</p><a class="cta" href="/">Open Jonaki and get answers</a>';
    if (ex && ex.summary) b += '<h2>Chapter summary</h2><p>' + esc(ex.summary) + '</p>';
    if (ex && ex.keyPoints && ex.keyPoints.length) b += '<h2>Key points</h2><ul>' + ex.keyPoints.map(k => '<li>' + esc(k) + '</li>').join('') + '</ul>';
    if (ex && ex.as && ex.as.summary) b += '<div lang="as"><h2>অসমীয়াত সাৰাংশ আৰু মূল কথা</h2><p>' + esc(ex.as.summary) + '</p><ul>' + ex.as.points.map(k => '<li>' + esc(k) + '</li>').join('') + '</ul></div>';
    // AdSense "low value content": a bare list of textbook questions is not enough, ads need our own solutions, summary or MCQs on the page
    const original = answered > 0 || mcqN > 0 || !!(ex && ex.summary);
    if (original) b += AD.adSlot(ADS, c.class, true);   // ads also only on Class 9+; empty until ads-config.js has a publisher id and slot
    const jump = ch.sections.map(META.exNo).filter(Boolean);
    if (jump.length > 1) b += '<p>Jump to: ' + jump.map(x => '<a href="#ex-' + x.replace('.', '-') + '">Exercise ' + x + '</a>').join(' · ') + '</p>';
    for (const s of ch.sections) b += exHead(c, s, answered) + '<ol>' + s.questions.map(q => qHtml(q, !sols[q.id] && ex && ex.answers && ex.answers[q.id], sols[q.id])).join('') + '</ol>';
    if (mcqN) b += QZC.renderQuiz(mcq);
    if (original) b += AD.adSlot(ADS, c.class, false);
    const nm = x => x ? esc('Chapter ' + x.no + ': ' + (META.chapterNames(x).en || META.chapterNames(x).as)) : '';
    b += '<nav class="jpn" aria-label="Chapters">' + (prev ? '<a href="' + cBase + chSlug(prev) + '/"><small>&larr; Previous</small>' + nm(prev) + '</a>' : '') + (next ? '<a class="jnx" href="' + cBase + chSlug(next) + '/"><small>Next &rarr;</small>' + nm(next) + '</a>' : '') + '</nav>';
    b += '<p>All chapters: <a href="' + cBase + '">' + esc(cName) + '</a> · <a href="' + clsBase + '">All ' + esc(clsName) + ' subjects</a>' + boardLinks(c) + '</p>';
    const hs = c.class === 10 && [[/^(general )?math/i, 'gm'], [/^(general )?science/i, 'gs'], [/social/i, 'ss'], [/english|first flight|footprints/i, 'en'], [/^assamese/i, 'asm']].find(x => x[0].test(c.subject));
    if (hs) b += '<p><a href="/hslc-important-questions/' + hs[1] + '/">HSLC important questions for this subject</a> · <a href="/hslc-pyq/">Previous year papers</a></p>';
    if (FORMULA.link[c.id + '|' + ch.no]) b += '<p><a href="' + FORMULA.link[c.id + '|' + ch.no] + '">' + (c.medium === 'Assamese' ? 'এই অধ্যায়ৰ সূত্ৰ (formula sheet)' : 'Formula sheet of this chapter') + '</a></p>';
    // one tap to report a wrong answer, with the class, subject and chapter already typed
    if (fromBank) b += '<p>The multiple choice answers on this page were prepared by Jonaki AI for practice. They are not an official answer key.</p>';
    if (answered) b += '<p><a href="https://wa.me/919350633795?text=' + encodeURIComponent('Jonaki AI: mistake in ' + cName + ', Chapter ' + ch.no + ', question ') + '" rel="noopener nofollow">Found a mistake? Tell us on WhatsApp · ভুল দেখিলে জনাওক</a></p>';
    const lang = langOf(ch.sections.flatMap(s => s.questions.map(q => q.text)));
    const ld = [crumbs([['Jonaki', '/'], [clsName, clsBase], [cName, cBase], ['Chapter ' + ch.no + ': ' + ch.title, url]]), Object.assign({
      '@context': 'https://schema.org', '@type': 'LearningResource', name: title, description: desc, url: SITE + url, inLanguage: lang,
      educationalLevel: c.class === 19 ? (c.exam === 'SSC CHSL' ? 'SSC CHSL (10+2 level exam)' : c.exam === 'Assam TGT' ? 'Assam TGT (teacher recruitment exam)' : 'ADRE (teacher recruitment exam)') : clsName, learningResourceType: answered ? 'Exercise questions with solutions' : (mcqN ? 'Exercise questions with practice MCQs' : 'Exercise questions'),
      teaches: names.en || names.as, isAccessibleForFree: true, provider: ORG,
      isPartOf: { '@type': 'Course', name: cName, url: SITE + cBase }
    }, lm ? { dateModified: lm } : {})];
    out(url, page({ title, desc, url, body: b, robots: rich ? 'index, follow' : 'noindex, follow', ld }));
    const fn = noteOf(c, ch);
    if (fn && rich) noteUrl[fn.id] = url;
    if (fn && rich) {   // the free-note pages (English + Assamese) share their text with this chapter page: Google should list the chapter page
      for (const lang of ['en', 'as']) {
        try {
          const file = fn.id + (lang === 'as' ? '-as' : '') + '.html', f = path.join(PUB, 'notes', file), old = SITE + '/notes/' + file;
          const link = lang === 'as' ? '<p><a href="' + url + '">এই অধ্যায়ৰ সকলো পাঠ্যপুথিৰ প্ৰশ্ন</a></p>' : '<p><a href="' + url + '">All textbook questions of this chapter</a></p>';
          fs.writeFileSync(f, fs.readFileSync(f, 'utf8').split('<link rel="canonical" href="' + old + '">').join('<link rel="canonical" href="' + SITE + url + '">').split('<meta property="og:url" content="' + old + '">').join('<meta property="og:url" content="' + SITE + url + '">').replace('<!--chapter-link-->', link));
        } catch (e) {}
      }
    }
    links.push('<li><a href="' + url + '">Chapter ' + ch.no + ': ' + esc(ch.title) + '</a> (' + n + ' questions' + (answered ? ', ' + answered + ' with solutions' : '') + ')</li>');
    if (rich) { add(url, '0.8', lm, 'class-' + c.class); chapterList.push({ title: cName + ', Chapter ' + ch.no + ': ' + ch.title, url }); } else thin++;
    if (answered) { withSol++; solQ += answered; }
    cSol += answered; cQ += n;
    made++;
  });
  const cDate = LM.newest(dates), cm = META.courseMeta(c, chs.length, cSol, cQ);
  const sibs = Q.courses.filter(o => o !== c && o.class === c.class && o.subject === c.subject && subSlug(o) !== subSlug(c) && isAjb(o) === isAjb(c) && o.chapters.some(h => qCount(h) > 0));
  const cTitle = uniq(seenTitle, cm.title, '[' + c.id + ']', cBase), cDesc = uniq(seenDesc, cm.desc, '(' + c.id + ')', cBase);
  const cLd = [crumbs([['Jonaki', '/'], [clsName, clsBase], [cName, cBase]]), Object.assign({
    '@context': 'https://schema.org', '@type': 'Course', name: cName, description: cDesc, url: SITE + cBase, provider: ORG,
    inLanguage: langOf(chs.flatMap(h => h.sections.flatMap(s => s.questions.map(q => q.text)))), isAccessibleForFree: true,
    educationalLevel: c.class === 19 ? (c.exam === 'SSC CHSL' ? 'SSC CHSL (10+2 level exam)' : c.exam === 'Assam TGT' ? 'Assam TGT (teacher recruitment exam)' : 'ADRE (teacher recruitment exam)') : clsName
  }, cDate ? { dateModified: cDate } : {})];
  out(cBase, page({ title: cTitle, desc: cDesc, url: cBase, ld: cLd, body: '<nav><a href="/">Jonaki</a> › <a href="/learn/">Classes</a> › <a href="' + clsBase + '">' + esc(clsName) + '</a></nav><h1>' + esc(cName) + '</h1>' +
    '<p>' + chs.length + ' chapters and ' + cQ + ' textbook questions' + (cSol ? ', with ready-made solutions for ' + cSol + ' of them' : '') + '. Free on Jonaki AI.</p><ul>' + links.join('') + '</ul><a class="cta" href="/">Open Jonaki</a>' +
    (sibs.length ? '<h2>Same subject, other medium</h2><ul>' + sibs.map(o => '<li><a href="/class-' + o.class + '/' + subSlug(o) + '/">' + esc(fullName(o)) + '</a></li>').join('') + '</ul>' : '') +
    '<p><a href="' + clsBase + '">All ' + esc(clsName) + ' subjects</a>' + (c.class === 10 ? ' · <a href="/seba-class-10-notes/">SEBA Class 10 notes</a>' : '') + '</p>' }));
  add(cBase, '0.9', cDate, 'class-' + c.class);
  if (c.class === 10) c10.push('<li><a href="' + cBase + '">' + esc(cName) + '</a></li>');
  (classes[c.class] = classes[c.class] || []).push({ c, cBase, cName, nCh: chs.length, nQ: cQ, nSol: cSol, date: cDate, link: '<li><a href="' + cBase + '">' + esc(cName) + '</a> (' + chs.length + ' chapters, ' + cQ + ' questions' + (cSol ? ', ' + cSol + ' with solutions' : '') + ')</li>' });
}
// Hand-written revision pages: seo-static/class-N/<slug>/index.html is copied as it is (build step above wipes public/class-N), listed in the sitemap
// and linked from its class hub. Put a <title> and a canonical link in each file.
const STATIC = {};
// Hand-written pages get the same Jonaki header, cards and footer as the generated ones (their own small <style> stays, the theme comes last).
const themed = h => h.replace('</head>', '<style>' + TH.CSS + '</style></head>').replace(/<body[^>]*>(\s*<p><a href="\/">Jonaki AI<\/a><\/p>)?/, '<body class="jv">' + TH.HEADER + '<main class="jw">').replace('</body>', '</main>' + TH.FOOTER + '</body>');
{ const root = path.join(__dirname, 'seo-static');
  if (fs.existsSync(root)) for (const cd of fs.readdirSync(root).filter(f => /^class-\d+$/.test(f)).sort()) for (const slug of fs.readdirSync(path.join(root, cd)).sort()) {
    const src = path.join(root, cd, slug, 'index.html'); if (!fs.existsSync(src)) continue;
    const html = fs.readFileSync(src, 'utf8'), url = '/' + cd + '/' + slug + '/', t = /<title>([^<]*)<\/title>/.exec(html);
    if (sm.some(u => u.loc === url)) continue;                     // a generated page already owns this address
    const desc = (/<meta name="description" content="([^"]*)"/.exec(html) || [])[1] || '', ttl = t ? t[1].replace(/\s*\|.*$/, '') : slug;
    const ldj = html.includes('application/ld+json') ? '' : '<script type="application/ld+json">' + JSON.stringify([crumbs([['Jonaki', '/'], ['Class ' + cd.replace('class-', ''), '/' + cd + '/'], [ttl, url]]),
      { '@context': 'https://schema.org', '@type': 'LearningResource', name: ttl, description: desc, url: SITE + url, inLanguage: /lang="as"/.test(html) ? ['en', 'as'] : 'en', isAccessibleForFree: true, provider: ORG, educationalLevel: 'Class ' + cd.replace('class-', '') }]).replace(/</g, '\\u003c') + '</script>';
    const d = path.join(PUB, cd, slug); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'index.html'), themed(html.replace('</head>', (html.includes('og:title') ? '' : '<meta property="og:type" content="article"><meta property="og:title" content="' + (t ? t[1] : ttl) + '"><meta property="og:description" content="' + desc + '"><meta property="og:url" content="' + SITE + url + '">' + shareImage) + ldj + '</head>')));
    add(url, '0.7', LM.gitDate('seo-static/' + cd + '/' + slug + '/index.html'), cd);
    (STATIC[cd] = STATIC[cd] || []).push({ url, title: ttl });
  } }
for (const k of Object.keys(FSTATIC)) STATIC[k] = FSTATIC[k].concat(STATIC[k] || []);
// Class hubs (/class-N/): every subject of a class on one page, so each subject page is two clicks from the home page.
const learnList = [];
for (const k of Object.keys(classes).map(Number).sort((a, b) => a - b)) {
  const list = classes[k], url = '/class-' + k + '/', cm = META.classMeta(k, list.length, list.reduce((n, x) => n + x.nQ, 0)), d = LM.newest(list.map(x => x.date));
  const nm = k === 19 ? 'ADRE and SSC CHSL' : 'Class ' + k;
  out(url, page({ title: uniq(seenTitle, cm.title, '[hub]', url), desc: uniq(seenDesc, cm.desc, '(hub)', url), url, ld: crumbs([['Jonaki', '/'], [nm, url]]),
    body: '<nav><a href="/">Jonaki</a> › <a href="/learn/">Classes</a></nav><h1>' + esc(k === 9 || k === 10 ? 'SEBA ' + nm : nm) + ': subjects and chapters</h1><ul>' + list.map(x => x.link).join('') + '</ul>' +
      (k === 10 ? '<p><a href="/seba-class-10-notes/">SEBA Class 10 notes in English and Assamese</a></p>' : '') +
      (STATIC['class-' + k] ? '<h2>Quick revision pages</h2><ul>' + STATIC['class-' + k].map(x => '<li><a href="' + x.url + '">' + esc(x.title) + '</a></li>').join('') + '</ul>' : '') + '<a class="cta" href="/">Open Jonaki</a>' }));
  add(url, '0.9', d, 'class-' + k);
  learnList.push('<h2><a href="' + url + '">' + esc(nm) + '</a></h2><ul>' + list.map(x => x.link).join('') + '</ul>');
}
// Hub page for the broad queries ("SEBA Class 10 notes"): original intro text + every Class 10 note in both languages + links to the Class 10 course pages.
{
  const n10 = NOTES.filter(n => n.cls === 10), url = '/seba-class-10-notes/';
  const subs = [...new Set(n10.map(n => n.subject))];
  // Both mediums are in the HTML (search engines read both); the switch at the top right shows one. Default is Assamese.
  const asTitle = n => esc(n.as.title.split(' (')[0]);
  const sections = subs.map(sub => '<h2>' + esc(sub) + '</h2><ul>' + n10.filter(n => n.subject === sub).sort((a, b) => a.no - b.no).map(n =>
    '<li><span class="med-en">Chapter ' + n.no + ': <a href="' + (noteUrl[n.id] || '/notes/' + n.id + '.html') + '">' + esc(n.title) + '</a></span>' +
    '<span class="med-as" lang="as">অধ্যায় ' + n.no + ': <a href="/notes/' + n.id + '-as.html">' + asTitle(n) + '</a></span></li>').join('') + '</ul>').join('');
  const medium = '<div class="med-row"><span id="med-lab" class="med-lab">Medium</span><div class="med" role="group" aria-labelledby="med-lab">' +
    '<button type="button" data-m="as" lang="as" aria-pressed="true">অসমীয়া</button><button type="button" data-m="en" aria-pressed="false">English</button></div></div>' +
    '<style>body:not([data-med=en]) .med-en,body[data-med=en] .med-as{display:none}' +
    '.med-row{display:flex;justify-content:flex-end;align-items:center;gap:10px;margin:0 0 6px}.med-lab{font-weight:700;font-size:14px}' +
    '.med{display:inline-flex;border:3px solid #111;border-radius:99px;overflow:hidden;background:#fff;box-shadow:3px 3px 0 #111}' +
    '.med button{font:700 15px inherit;font-family:inherit;border:0;background:transparent;color:#111;padding:8px 18px;cursor:pointer}' +
    '.med button[aria-pressed=true]{background:#6ee7b7}.med button:focus-visible{outline:3px solid #111;outline-offset:-3px}</style>' +
    '<script>(function(){var r=document.body,b=document.querySelectorAll(".med button");function set(m,keep){r.setAttribute("data-med",m);b.forEach(function(x){x.setAttribute("aria-pressed",String(x.dataset.m===m))});if(!keep)try{localStorage.setItem("jonaki-medium",m)}catch(e){}}' +
    'b.forEach(function(x){x.onclick=function(){set(x.dataset.m)}});var s;try{s=localStorage.getItem("jonaki-medium")}catch(e){}if(s==="en"||s==="as")set(s,1)})()</script>';
  if (n10.length) {
    out(url, page({
      title: 'SEBA Class 10 Notes | দশম শ্ৰেণীৰ নোট – Science, Maths',
      desc: 'Free SEBA HSLC Class 10 chapter notes with a short summary and key points, in English and Assamese. Science, Mathematics and Social Science. No login needed.',
      url, ld: crumbs([['Jonaki', '/'], ['SEBA Class 10 notes', url]]),
      body: medium + '<nav><a href="/">Jonaki</a> › <a href="/learn/">Classes</a></nav><h1>SEBA Class 10 notes (HSLC)</h1>' +
        '<p>Short chapter notes for students of Class 10 in Assam. Every note has a summary and the key points you need to revise, and each one is available in English and in Assamese so you can read it in your own medium. Read the note first, then practise the textbook questions of the same chapter in the Jonaki AI app.</p>' +
        sections + (c10.length ? '<h2>Chapter-wise questions</h2><ul>' + c10.join('') + '</ul>' : '') +
        '<p>All notes are free and need no login. For AI answers and whiteboard videos, sign in with Google in the app.</p><a class="cta" href="/">Open Jonaki</a>'
    }));
    add(url, '0.9', LM.lastmodOf(['freenotes.js']));
  }
}
// Info pages: About, FAQ, Privacy, Terms, Contact (static, no JS). Linked from the small footer on the home screen and from every generated page.
{
  const UPDATED = '27 November 2026', UPDATED_ISO = '2026-11-27';   // the legal pages carry this date as text, so it is also their real lastmod
  const WA = '919350633795';   // same WhatsApp number the app already uses for "Request a video"; change it here to change the Contact page
  const waLink = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Jonaki AI: ');
  const nav = name => '<nav><a href="/">Jonaki</a> › ' + name + '</nav>';
  const cta = '<a class="cta" href="/">Open Jonaki</a>';
  const info = (url, title, desc, name, body, pr, extraLd, lm) => {
    out(url, page({ title, desc, url, ld: [crumbs([['Jonaki', '/'], [name, url]])].concat(extraLd || []), body: nav(name) + body }));
    add(url, pr, lm);
  };

  info('/about/', 'About Jonaki AI – Free Study Helper, Assam',
    'Jonaki AI is a free study helper for school students in Assam: chapter-wise textbook questions, free notes in English and Assamese, and an AI study helper.', 'About',
    '<h1>About Jonaki AI</h1>' +
    '<p>Jonaki AI is a free study helper for school students in Assam. It lists the textbook questions chapter by chapter and gives short, textbook-style answers with an AI study helper, so a student can understand a lesson and revise it at home.</p>' +
    '<h2>What you can do on Jonaki</h2><ul>' +
    '<li>Read free chapter notes (a short summary and key points) in English and Assamese. No login is needed. <a href="/notes/">Free notes</a></li>' +
    '<li>Practise chapter-wise textbook questions for several classes and subjects. <a href="/learn/">All classes and subjects</a></li>' +
    '<li>Get an AI answer for a question, translate it, and listen to it.</li>' +
    '<li>Use Bolo, a speaking practice for small children (letters, numbers, tables and poems), in Kid mode.</li>' +
    '<li>Let a parent or mentor set a daily study time and get an alert if the child has not started.</li>' +
    '<li>Let a teacher create a class and give homework.</li></ul>' +
    '<h2>Free to use</h2><p>Jonaki is free to use. Free notes need no login. AI answers and saving your progress need a Google sign-in.</p>' +
    '<h2>About the AI answers</h2><p>AI answers can sometimes be wrong or incomplete. Always check an important answer with your textbook and your teacher. The chapter notes on Jonaki are written in our own words as a revision aid, not as a copy of the textbook.</p>' + cta +
    '<p>Questions or feedback? See <a href="/faq/">FAQ</a> or <a href="/contact/">Contact</a>.</p>', '0.5');

  const FAQ = [
    ['What is Jonaki AI and who is it for?', 'Jonaki AI is a free study helper for school students in Assam. It has chapter-wise textbook questions, free notes in English and Assamese, and an AI study helper that gives short answers. Parents, teachers and mentors can also use it to follow a child’s study.'],
    ['Is Jonaki free?', 'Most of Jonaki is free: the chapter questions, the notes and the study helper. Some video lessons are paid. The price and the number of days are shown in the app before you pay, it is a one-time payment with no automatic renewal, and the Refunds page explains what happens if something goes wrong.'],
    ['Which classes and subjects are available?', 'Jonaki has several classes and subjects, such as Science, Mathematics, English, Social Science and Assamese, and more chapters are added over time. The full list is on the All classes and subjects page (/learn/). Free SEBA Class 10 notes are on the SEBA Class 10 notes page (/seba-class-10-notes/).'],
    ['Why do I need to log in, and does it have to be Google?', 'Free notes need no login. To get AI answers, save answers, and keep your progress, you sign in with your Google account. Google is the only sign-in option for now.'],
    ['Who writes the notes, and are the AI answers always correct?', 'The chapter notes are written in our own words as a revision aid. They are not a copy of the textbook, so please keep reading your textbook. AI answers are produced by an AI and can sometimes be wrong or incomplete, so check important answers with your textbook and your teacher.'],
    ['What are Kid mode and Mentor?', 'Kid mode opens only Bolo, a simple speaking practice for small children. On a parent’s phone, “I am parent” connects to the child’s phone with a code, shows the child’s day, and lets the parent set a daily time limit and turn the microphone on or off. “I am mentor” opens Padhai ka time, where a parent or mentor sets a daily study time and gets an alert if the child has not started.'],
    ['How safe is my child’s data?', 'Jonaki keeps only what it needs to work: the Google account name and email, saved answers, progress and scores. Kid mode shares only a small summary with the parent, such as the minutes practised and how many answers were right. Jonaki does not use the camera. The microphone works only when you allow it. Read the full details on the Privacy page (/privacy/).'],
    ['I found a mistake, or I want a new chapter. What should I do?', 'Please send us a message on the Contact page (/contact/) with the class, subject, chapter and question number. We read every message.']
  ];
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) };
  info('/faq/', 'FAQ – Jonaki AI: Free Study Helper, Assam',
    'Answers to common questions about Jonaki AI: is it free, which classes and subjects it has, login, AI answers, Kid mode, Mentor and your child’s data.', 'FAQ',
    '<h1>Frequently asked questions</h1>' + FAQ.map(f => '<h2>' + esc(f[0]) + '</h2><p>' + esc(f[1]) + '</p>').join('') +
    '<p>Still have a question? <a href="/contact/">Contact us</a>.</p>' + cta, '0.6', [faqLd]);

  info('/privacy/', 'Privacy Policy – Jonaki AI',
    'How Jonaki AI handles your data: Google sign-in, saved study data, Kid mode, microphone, analytics, and how to ask for your data to be deleted.', 'Privacy',
    '<h1>Privacy Policy</h1><p>Last updated: ' + UPDATED + '</p>' +
    '<p>Jonaki AI is a study helper for school students, with free and paid parts. This page explains what Jonaki collects, why, and what you can do about it. We keep it short and plain on purpose.</p>' +
    '<h2>What Jonaki collects</h2><ul>' +
    '<li><b>Account:</b> when you sign in with Google, Jonaki receives your name, email address and profile picture through Google sign-in.</li>' +
    '<li><b>Study data:</b> your chosen course, saved answers and favourites, progress and scores, and class or homework data if you join a class.</li>' +
    '<li><b>Kid mode and study time:</b> a link code between a child’s phone and a parent’s phone, a small daily summary (minutes practised, how many answers were right or need repeating), the limit and microphone setting a parent chooses, and the study-time plan. If a parent turns on alerts, a notification address for that phone is stored.</li>' +
    '<li><b>Microphone:</b> Bolo uses the microphone only when you allow it in your browser. For one exercise (“Saath me bolo”), and only if a parent turns it on, a recording is shared with the parent and deleted after 2 hours.</li>' +
    '<li><b>Payments:</b> if you pay for paid videos, the payment is handled by Razorpay. Jonaki never sees or stores your card, UPI or bank details. Jonaki keeps only the payment id, order id, amount, number of days unlocked and the date, to unlock your videos and to help you if something goes wrong.</li>' +
    AD.privacyAds(ADS) +
    '<li><b>Questions you ask:</b> the text of a question is sent to an AI service to produce the answer.</li>' +
    '<li><b>Usage analytics:</b> Jonaki uses Google Analytics and Microsoft Clarity to see which screens are used and how. Our own analytics events send only ids and numbers (such as a chapter number), never your name, email or the text of your questions. Clarity may record anonymous screen interactions such as taps and scrolling.</li></ul>' +
    '<p>Jonaki does not use the camera and does not collect photos.</p>' +
    '<h2>Why we use it</h2><p>To run the app, show your progress, give AI answers, send study-time alerts when a parent asks for them, keep Jonaki working, and improve it.</p>' +
    '<h2>Who helps us run Jonaki</h2><p>Jonaki uses Google (Firebase sign-in, database, hosting, Analytics and the AI service), Render (our server), Backblaze (video files), Razorpay (payments) and Microsoft (Clarity). These services process data for us to run Jonaki. We do not sell your data.</p>' +
    '<h2>Sharing inside Jonaki</h2><p>A parent who connects with your code can see the child summary described above. A teacher can see homework and scores of the students in their class. Nothing else is shown to other users.</p>' +
    '<h2>Children</h2><p>Kid mode is meant to be set up and watched by a parent. A parent can disconnect at any time from the app (“Sab parent hatao”). A parent can also ask us to delete a child’s data.</p>' +
    '<h2>Your choices</h2><ul><li>Turn the microphone or notifications off any time in your browser or phone settings.</li><li>Sign out from the app.</li><li>Ask us to delete your account data, or to show what we hold, on the <a href="/contact/">Contact</a> page.</li></ul>' +
    '<h2>Changes</h2><p>If this policy changes, we will update the date at the top.</p>' +
    '<p>Questions about privacy? <a href="/contact/">Contact us</a>.</p>', '0.3', null, UPDATED_ISO);

  info('/terms/', 'Terms of Use – Jonaki AI',
    'The simple rules for using Jonaki AI: free use for learning, AI answers can be wrong, respect other users, and how we may change the service.', 'Terms',
    '<h1>Terms of Use</h1><p>Last updated: ' + UPDATED + '</p>' +
    '<p>By using Jonaki AI you agree to these simple terms.</p>' +
    '<h2>Using Jonaki</h2><ul><li>Jonaki is for learning. Please use it for your own study, or to help a child or student you look after.</li><li>Children should use Jonaki with the guidance of a parent or teacher.</li><li>Keep your Google account and any link codes private. You are responsible for what happens on your account.</li></ul>' +
    '<h2>AI answers and notes</h2><p>Answers from the AI and the chapter notes are study aids. They can contain mistakes. Check important answers with your textbook and your teacher. Jonaki does not guarantee that an answer is correct or complete.</p>' +
    '<h2>Please do not</h2><ul><li>try to break, overload or misuse Jonaki or its AI service;</li><li>copy Jonaki’s content in bulk with automated tools;</li><li>use someone else’s account or link code;</li><li>post or share anything harmful or unlawful.</li></ul>' +
    '<h2>Content</h2><p>Textbooks and the questions taken from them belong to their respective owners. Jonaki is an independent project and is not run by, or officially connected to, any school board.</p>' +
    '<h2>Paid video lessons</h2><ul><li>Most of Jonaki is free. Some video lessons are paid.</li><li>One payment unlocks all paid videos for the number of days shown in the payment window, before you pay. The price shown there is the price you pay.</li><li>It is a one-time payment. It does not renew by itself, so there is nothing to cancel. Your access simply ends on the end date. If you pay again before then, the new days are added after the days you still have.</li><li>Payments are handled by Razorpay. Jonaki never sees or stores your card, UPI or bank details.</li><li>The paid videos are for the student who paid, on their own account. Please do not share your account or copy the videos.</li><li>If a payment fails, is taken twice, or the videos do not unlock, see the <a href="/refund/">Refunds</a> page.</li></ul>' +
    '<h2>Changes to the service</h2><p>Jonaki is provided “as is”. We may change, pause or stop any part of Jonaki, and we may limit use to keep it available for everyone. To the extent the law allows, we are not responsible for loss caused by using Jonaki.</p>' +
    '<h2>Privacy</h2><p>How we handle your data is explained on the <a href="/privacy/">Privacy</a> page.</p>' +
    '<p>Questions? <a href="/contact/">Contact us</a>.</p>', '0.3', null, UPDATED_ISO);

  info('/refund/', 'Refund and Cancellation Policy – Jonaki AI',
    'How payments, cancellation and refunds work for the paid video lessons on Jonaki AI: one-time payment, no auto-renewal, failed or double payments.', 'Refunds',
    '<h1>Refund and Cancellation Policy</h1><p>Last updated: ' + UPDATED + '</p>' +
    '<p>This page explains how payments, cancellation and refunds work for the paid video lessons on Jonaki AI. Most of Jonaki is free and never needs a payment.</p>' +
    '<h2>What you pay for</h2><p>A payment unlocks all paid videos for the number of days shown in the payment window, before you pay. It is a one-time payment made through Razorpay. It is not a subscription and it never renews by itself.</p>' +
    '<h2>Cancellation</h2><p>Because nothing renews automatically, there is nothing to cancel. Your access ends on its end date, and you are not charged again unless you choose to pay again.</p>' +
    '<h2>Money was taken, but the videos did not unlock</h2><p>Videos normally unlock within a few minutes, even if you closed the app during the payment. If they do not unlock, please <a href="/contact/">contact us</a> within 7 days with the payment id (it starts with “pay_” and is in your payment message or your UPI or bank app) and the Google account you use on Jonaki. We will unlock the videos or refund the full amount.</p>' +
    '<h2>Failed or double payments</h2><ul><li>If a payment fails and the money was deducted, it is normally returned to you automatically by your bank or by Razorpay.</li><li>If you paid twice for the same thing by mistake, we refund the extra payment.</li></ul>' +
    '<h2>Other refunds</h2><p>Paid lessons are available as soon as the payment is confirmed, so we do not refund a payment that worked properly and unlocked the videos, unless the videos cannot be played because of a problem on our side that we could not fix. <a href="/contact/">Contact us</a> and we will look at your case.</p>' +
    '<h2>How a refund is paid</h2><p>An approved refund goes back to the same payment method you used (UPI, card or bank). It usually reaches you within 5 to 7 working days after it is approved, depending on your bank. When a payment is refunded in full, the days that payment unlocked end.</p>' +
    '<p>Questions? <a href="/contact/">Contact us</a>. Please do not send passwords or one-time codes.</p>', '0.3', null, UPDATED_ISO);

  info('/contact/', 'Contact Jonaki AI',
    'Contact Jonaki AI for questions, feedback, mistakes in a chapter, new chapter requests, or to ask for your data to be deleted.', 'Contact',
    '<h1>Contact Jonaki</h1><p>Write to us for a question, feedback, a mistake you found, a new chapter you want, or to ask for your data to be deleted.</p>' +
    '<p><a class="cta" href="' + waLink + '" rel="noopener">Message us on WhatsApp</a></p>' +
    '<h2>What to include</h2><ul><li>The class, subject and chapter, and the question number if it is about a question.</li><li>A short description of the problem or request.</li></ul>' +
    '<p>Please do not send passwords or one-time codes.</p>' +
    '<p>You can also read the <a href="/faq/">FAQ</a> and the <a href="/privacy/">Privacy</a> page.</p>', '0.4');
}
out('/learn/', page({ title: 'Classes and Subjects – Jonaki AI (Assam)', desc: 'All classes and subjects on Jonaki AI: chapter-wise textbook questions, ready-made solutions and a free AI study helper for school students in Assam.', url: '/learn/', ld: crumbs([['Jonaki', '/'], ['Classes and subjects', '/learn/']]), body: '<nav><a href="/">Jonaki</a></nav><h1>Classes and subjects</h1><p><a href="/videos-and-labs/">Free videos, 3D models and virtual labs</a></p>' + learnList.join('') }));
// ---- Videos and labs: the same free videos and 3D / virtual labs the app has, listed here so they open without sign-in ----
const PVIDEOS = require('./publicvideos.js');
let LAB_EXTRA = [];
const LABS = (() => {   // the app's own list (public/lab3d.js), read without a browser
  const vm = require('vm'), sandbox = { window: {} };
  const src = fs.readFileSync(path.join(PUB, 'lab3d.js'), 'utf8').replace('const ITEMS = {', 'const ITEMS = g.LAB_ITEMS = {');
  vm.createContext(sandbox);
  try { vm.runInContext(src, sandbox, { timeout: 5000 }); } catch (e) { if (!sandbox.window.LAB_ITEMS) throw e; }
  LAB_EXTRA = sandbox.window.LAB_EXTRA || [];
  return sandbox.window.LAB_ITEMS;
})();
{
  const li = (url, name, note) => '<li><a href="' + url + '">' + esc(name) + '</a>' + (note ? ' · ' + esc(note) : '') + '</li>';
  let b = '<nav><a href="/">Jonaki</a> · <a href="/learn/">Classes and subjects</a></nav><h1>Free videos, 3D models and virtual labs</h1><p>Open any of these without signing in.</p>';
  for (const [cls, subject] of [...new Set(PVIDEOS.map(v => v.cls + '|' + v.subject))].map(x => x.split('|')))
    b += '<h2>Class ' + esc(cls) + ' ' + esc(subject) + ' videos</h2><ul>' + PVIDEOS.filter(v => v.cls === +cls && v.subject === subject).map(v => li('/public-videos/' + v.file, v.title, v.med ? v.med + ' medium' : '')).join('') + '</ul>';
  const seen = new Set();
  for (const key of Object.keys(LABS)) {
    const [id, no] = key.split('|'), c = Q.courses.find(x => x.id === id), ch = c && c.chapters.find(h => String(h.no) === no);
    const items = LABS[key].filter(x => x.u && !seen.has(x.u));
    if (!c || !ch || !items.length) continue;
    items.forEach(x => seen.add(x.u));
    b += '<h2>Class ' + c.class + ' ' + esc(c.subject) + ', Chapter ' + ch.no + ': ' + esc(ch.title) + '</h2><ul>' + items.map(x => li(x.u, x.n, x.t === '3d' ? '3D model' : 'virtual lab')).join('') + '</ul>';
  }
  for (const [title, items] of LAB_EXTRA) b += '<h2>' + esc(title) + '</h2><ul>' + items.map(x => li(x.u, x.n, x.t === '3d' ? '3D model' : 'virtual lab')).join('') + '</ul>';
  out('/videos-and-labs/', page({ title: 'Free Videos, 3D Models and Virtual Labs | Jonaki AI', desc: 'Free chapter videos, 3D models and virtual labs for Class 9, 10 and 12 students in Assam. Open them without signing in.', url: '/videos-and-labs/', ld: crumbs([['Jonaki', '/'], ['Videos and labs', '/videos-and-labs/']]), body: b }));
  add('/videos-and-labs/', '0.7', null);
}

// ---- Exam updates: /exam-updates/ hub + one page per exam (exam-data.js). Updates come from seo-content/exam-updates.json. ----
const EXD = require('./exam-data.js');
// Ordering and age use addedAt (the day the bot first saw a notice) and fall back to publishedAt; entries older than 180 days are not shown.
const exKey = u => String(u.addedAt || u.publishedAt || '');
const EXU = (() => {
  let a = []; try { a = JSON.parse(fs.readFileSync(path.join(__dirname, 'seo-content', 'exam-updates.json'), 'utf8')) } catch (e) {}
  const slugs = new Set(EXD.GROUPS.flatMap(g => g.exams.map(x => x.slug)));
  return (Array.isArray(a) ? a : []).filter(u => u && slugs.has(u.exam) && u.title && /^https:\/\//.test(u.sourceUrl || '') && EXD.CATEGORIES.includes(u.category))
    .filter(u => { const k = exKey(u), cut = new Date(Date.now() - 180 * 864e5).toISOString().slice(0, 10); return !k || k >= cut })
    .sort((x, y) => exKey(y).localeCompare(exKey(x)));
})();
const XCSS = ':root{--ac:#8a5200;--cb:#f6f3ec;--ln:#d8d2c4;--mut:#555}@media(prefers-color-scheme:dark){:root{--ac:#ffb454;--cb:#171716;--ln:#2e2e2b;--mut:#b4b4ae}}body{max-width:1100px;padding:16px 20px 32px}.xk{color:var(--ac);font-size:12px;font-weight:600;letter-spacing:.06em;margin:0}.xg{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));padding:0;list-style:none}.xg li{margin:0}.xc{display:flex;flex-direction:column;gap:6px;min-height:132px;height:100%;padding:20px;border:1px solid var(--ln);border-radius:16px;background:var(--cb);color:inherit;text-decoration:none;box-sizing:border-box}a.xc:hover{border-color:var(--ac)}.xc h3{margin:0;font-size:1.2rem;line-height:1.25}.xc p{margin:0;color:var(--mut);font-size:.9rem}.xc .go{margin-top:auto;font-weight:600;font-size:.9rem;color:inherit}.xs{width:100%;max-width:520px;min-height:48px;padding:0 14px;border:1px solid var(--ln);border-radius:12px;background:var(--cb);color:inherit;font:inherit;box-sizing:border-box}.xu{margin:12px 0;padding:18px;border:1px solid var(--ln);border-radius:14px;background:var(--cb)}.xu h3{margin:6px 0;font-size:1.1rem}.xd{display:inline-block;padding:3px 10px;border-radius:8px;background:rgba(255,180,84,.16);font-size:.85rem}.xm{color:var(--mut);font-size:.85rem}';
const exUpdate = (u, showExam) => { const ex = EXD.GROUPS.flatMap(g => g.exams).find(x => x.slug === u.exam);
  return '<article class="xu"><p class="xk">' + esc(showExam ? ex.name.toUpperCase() + ' · ' : '') + esc(u.category.toUpperCase()) + '</p><h3>' + esc(u.title) + '</h3><p>' + (u.keyDate ? '<span class="xd">' + esc(u.keyDate) + '</span> ' : '') +
    '<a href="' + esc(u.sourceUrl) + '" rel="noopener nofollow">Source: ' + esc(u.sourceName || u.sourceUrl.replace(/^https:\/\/(www\.)?/, '').split('/')[0]) + '</a>' + (u.publishedAt ? ' <span class="xm">· <time datetime="' + esc(u.publishedAt) + '">' + esc(u.publishedAt) + '</time></span>' : (u.addedAt ? ' <span class="xm">· Added <time datetime="' + esc(u.addedAt) + '">' + esc(u.addedAt) + '</time></span>' : '')) + '</p></article>'; };
// ADRE practice MCQ pages (ready-made test bank public/adre-bank.js; written by Jonaki AI for practice, not official papers): 4 pages, English and Assamese.
const ADRE_BANK = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(PUB, 'adre-bank.js'), 'utf8'))(w); return w.ADRE_BANK || {} })();
const ADREP = [
  { url: '/adre-gk-mcq/', as: false, courses: ['adre-gk'], title: 'ADRE GK MCQs with Answers: Assam GK, Polity, History, Economy, Science | Jonaki AI', h1: 'ADRE GK MCQs with answers',
    desc: 'Practice GK questions for ADRE Grade III and IV with the answer and a short reason for each: Assam geography and rivers, Indian polity, current affairs, history, economy and general science.',
    intro: 'Multiple choice questions for the General Knowledge paper of the Assam Direct Recruitment Examination (ADRE). Tap "Show answer" under a question to see the answer and why it is right.',
    note: 'These questions were written by Jonaki AI for practice. They are not official ADRE papers. Facts such as the number of districts can change, so check them on the official notification.', cta: 'Practise ADRE GK with Jonaki AI', other: ['/adre-gk-mcq-as/', 'অসমীয়াত পঢ়ক'], sib: ['/adre-maths-reasoning-english-mcq/', 'ADRE Maths, Reasoning and English MCQs'] },
  { url: '/adre-gk-mcq-as/', as: true, courses: ['adre-as-gk'], title: 'ADRE GK MCQ অসমীয়াত উত্তৰ সহ: অসম, ইতিহাস, ৰাজনীতি, অৰ্থনীতি | Jonaki AI', h1: 'ADRE GK MCQ – উত্তৰ সহ (অসমীয়া)',
    desc: 'ADRE পৰীক্ষাৰ বাবে GK অনুশীলনী প্ৰশ্ন: অসমৰ ভূগোল, ভাৰতীয় ৰাজনীতি, সাম্প্ৰতিক ঘটনা, ইতিহাস, অৰ্থনীতি আৰু বিজ্ঞান। প্ৰতিটো প্ৰশ্নৰ উত্তৰ আৰু ব্যাখ্যা আছে।',
    intro: 'ADRE (Assam Direct Recruitment Examination) ৰ GK পত্ৰৰ বাবে বহুবিকল্পীয় প্ৰশ্ন। প্ৰশ্নৰ তলত "উত্তৰ চাওক" টিপিলে উত্তৰ আৰু কাৰণ দেখা যাব।',
    note: 'এই প্ৰশ্নবোৰ Jonaki AI এ অনুশীলনৰ বাবে প্ৰস্তুত কৰিছে, চৰকাৰী প্ৰশ্নকাকত নহয়। জিলাৰ সংখ্যাৰ দৰে তথ্য সলনি হ’ব পাৰে, গতিকে চৰকাৰী জাননীত মিলাই চাব।', cta: 'Jonaki AI ত ADRE GK অনুশীলন কৰক', other: ['/adre-gk-mcq/', 'Read in English'], sib: ['/adre-maths-reasoning-english-mcq-as/', 'ADRE গণিত, যুক্তি আৰু ইংৰাজী MCQ'] },
  { url: '/adre-maths-reasoning-english-mcq/', as: false, courses: ['adre-maths', 'adre-reasoning', 'adre-english'], title: 'ADRE Maths, Reasoning and English MCQs with Answers | Jonaki AI', h1: 'ADRE Maths, Reasoning and English MCQs with answers',
    desc: 'Practice ADRE questions on number system, algebra and mensuration, syllogism, seating arrangement, reading comprehension and error spotting. Every question has an answer and a short explanation.',
    intro: 'Practice questions for the Maths, Reasoning and English sections of ADRE Grade III and IV. Open "Show answer" after you try a question.',
    note: 'These questions were written by Jonaki AI for practice. They are not official ADRE papers.', cta: 'Practise ADRE with Jonaki AI', other: ['/adre-maths-reasoning-english-mcq-as/', 'অসমীয়াত পঢ়ক'], sib: ['/adre-gk-mcq/', 'ADRE GK MCQs'] },
  { url: '/adre-maths-reasoning-english-mcq-as/', as: true, courses: ['adre-as-maths', 'adre-as-reasoning', 'adre-as-english'], title: 'ADRE গণিত, যুক্তি আৰু ইংৰাজী MCQ উত্তৰ সহ | Jonaki AI', h1: 'ADRE গণিত, যুক্তি আৰু ইংৰাজী MCQ – উত্তৰ সহ',
    desc: 'ADRE ৰ গণিত (সংখ্যা পদ্ধতি, বীজগণিত, ক্ষেত্ৰমিতি), যুক্তি আৰু ইংৰাজী বিভাগৰ অনুশীলনী প্ৰশ্ন। প্ৰতিটো প্ৰশ্নৰ উত্তৰ আৰু ব্যাখ্যা আছে।',
    intro: 'ADRE Grade III আৰু IV ৰ গণিত, যুক্তি আৰু ইংৰাজী বিভাগৰ অনুশীলনী প্ৰশ্ন। নিজে চেষ্টা কৰি "উত্তৰ চাওক" টিপক।',
    note: 'এই প্ৰশ্নবোৰ Jonaki AI এ অনুশীলনৰ বাবে প্ৰস্তুত কৰিছে, চৰকাৰী প্ৰশ্নকাকত নহয়।', cta: 'Jonaki AI ত ADRE অনুশীলন কৰক', other: ['/adre-maths-reasoning-english-mcq/', 'Read in English'], sib: ['/adre-gk-mcq-as/', 'ADRE GK MCQ অসমীয়াত'] }
];
const adreCards = slug => (slug === 'adre-grade-3' || slug === 'adre-grade-4') ? '<div class="xu"><h3>Practice: ADRE MCQs with answers</h3><p>' + ADREP.filter(x => !x.as).map(x => '<a href="' + x.url + '">' + esc(x.h1) + '</a>').join(' · ') + '. In Assamese: ' + ADREP.filter(x => x.as).map(x => '<a href="' + x.url + '" lang="as">' + esc(x.h1) + '</a>').join(' · ') + '. Also: <a href="/assam-history-culture-mcq/">Assam history and culture MCQs</a></p></div>' : '';
const exNote = '<p class="xm">Updates are collected from official websites. Always confirm dates and details on the source link.</p>';
let exPages = 0;
// Current status per exam (seo-content/exam-status.json): direct answer on top of the page and in the search title.
const EXS = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'seo-content', 'exam-status.json'), 'utf8')) } catch (e) { return {} } })();
const exStatus = s => !s ? '' : '<div class="xu"><h2>' + esc(s.heading) + '</h2><p><strong>' + esc(s.answer) + '</strong></p><ul>' + s.points.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul><p class="xm">Last checked <time datetime="' + esc(s.checked) + '">' + esc(s.checked) + '</time>. ' + (s.reportUrl ? 'Reported by <a href="' + esc(s.reportUrl) + '" rel="noopener nofollow">' + esc(s.reportName) + '</a>. ' : '') + 'Confirm on the <a href="' + esc(s.officialUrl) + '" rel="noopener nofollow">official website</a>.</p></div>';
// Solved-paper practice pages (official papers, answers by Jonaki AI, unverified): one card per page on the matching exam-updates page.
const PYQ_DIR = path.join(__dirname, 'seo-content', 'pyq'), PYQ_SOLVED = [];
for (const f of fs.existsSync(PYQ_DIR) ? fs.readdirSync(PYQ_DIR).sort() : []) { if (!f.endsWith('.json')) continue; const P = JSON.parse(fs.readFileSync(path.join(PYQ_DIR, f), 'utf8')); if (P.kind === 'solved-unverified' && P.publicUrl) PYQ_SOLVED.push(P); }
const GUIDES = require('./exam-guides.js');
const exGuide = slug => { const g = GUIDES[slug]; return !g ? '' : '<div class="xu">' + g.sections.map(([h, list]) => '<h2>' + esc(h) + '</h2><ul>' + list.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>').join('') + '<p class="xm">Based on: ' + esc(g.basis) + ' Official sources: ' + g.links.map(([n, u]) => '<a href="' + esc(u) + '" rel="noopener nofollow">' + esc(n) + '</a>').join(', ') + '. Last checked ' + esc(g.checked) + '.</p></div>'; };
const pyqCards = slug => PYQ_SOLVED.filter(P => P.examSlug === slug).map(P => '<div class="xu"><h3>Practice: ' + esc(P.title) + '</h3><p>' + P.questions.filter(q => !q.review).length + ' questions with answers. <a href="' + P.publicUrl + '">Open the practice page</a></p></div>').join('');
for (const g of EXD.GROUPS) for (const x of g.exams) {
  const ups = EXU.filter(u => u.exam === x.slug), url = '/exam-updates/' + x.slug + '/';
  const st = EXS[x.slug];
  out(url, page({ title: st ? st.title : x.name + (GUIDES[x.slug] ? ' Eligibility, Syllabus, Job Roles' : ' Updates – Results, Admit Card, Dates') + ' | Jonaki AI', desc: st ? st.description : x.desc, url, xcss: XCSS, robots: ups.length || GUIDES[x.slug] || (st && !st.thin) ? 'index, follow' : 'noindex, follow',
    ld: crumbs([['Jonaki', '/'], ['Exam updates', '/exam-updates/'], [x.name, url]]),
    body: '<nav><a href="/">Jonaki</a> › <a href="/exam-updates/">Exam updates</a></nav><p class="xk">' + esc(x.body.toUpperCase()) + '</p><h1>' + esc(x.name) + ' updates</h1><p>' + esc(x.desc) + '</p>' + exStatus(st) + exGuide(x.slug) +
      (x.slug === 'hslc-class-10' ? '<div class="xu"><h3>Previous year question papers</h3><p><a href="/hslc-pyq/">HSLC papers with answers</a></p></div>' : '') +
      pyqCards(x.slug) + adreCards(x.slug) + (x.slug === 'assam-police-si' ? '<div class="xu"><h3>Practice: Assam Police SI 2020 paper</h3><p>35 recalled GK questions with answers. <a href="/assam-police-si-2020-pyq/">Open the practice page</a></p></div>' : '') + (ups.length ? ups.slice(0, 40).map(u => exUpdate(u, false)).join('') : st || GUIDES[x.slug] ? '' : '<div class="xu"><h3>No updates yet</h3><p>New notices appear here after Jonaki checks the official websites. Check back soon, or see <a href="/exam-updates/">all Assam exams</a>.</p></div>') + exNote }));
  if (ups.length || GUIDES[x.slug] || (st && !st.thin)) add(url, '0.7', (GUIDES[x.slug] && GUIDES[x.slug].checked) || (st && st.checked) || exKey(ups[0]) || null);
  exPages++;
}
const exCards = EXD.GROUPS.map(g => '<h2>' + esc(g.name) + '</h2><p class="xm">' + esc(g.blurb) + '</p><ul class="xg">' + g.exams.map(x => '<li data-x="' + esc((x.name + ' ' + x.body + ' ' + x.note).toLowerCase()) + '"><a class="xc" href="/exam-updates/' + x.slug + '/"><span class="xk">' + esc(x.body.toUpperCase()) + '</span><h3>' + esc(x.name) + '</h3><p>' + (EXS[x.slug] && !EXS[x.slug].thin && EXS[x.slug].short ? '<strong>' + esc(EXS[x.slug].short) + '</strong> <span class="xm">Checked ' + esc(EXS[x.slug].checked) + '</span>' : esc(x.note)) + '</p><span class="go">View updates →</span></a></li>').join('') + '</ul>').join('');
out('/exam-updates/', page({ title: 'Assam Exams List and Updates – HSLC, HS, APSC, ADRE, SLPRB, TET | Jonaki AI',
  desc: 'All Assam exams in one place: HSLC, HS, APSC CCE, ADRE Grade III and IV, Assam Police, Assam TET, Assam CEE and university exams. Open an exam to see its latest updates.', url: '/exam-updates/', xcss: XCSS,
  ld: [crumbs([['Jonaki', '/'], ['Exam updates', '/exam-updates/']]), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: EXD.GROUPS.flatMap(g => g.exams).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: SITE + '/exam-updates/' + x.slug + '/' })) }],
  body: '<nav><a href="/">Jonaki</a></nav><p class="xk">EXAM UPDATES</p><h1>Choose your Assam exam</h1><p>Open an exam to see its latest results, admit cards, dates and notices from official websites.</p>' +
    '<p><input id="xs" class="xs" type="search" placeholder="Search an exam, for example ADRE" aria-label="Search exams"></p>' +
    (EXU.length ? '<h2>Latest updates</h2>' + EXU.slice(0, 10).map(u => exUpdate(u, true)).join('') : '') + exCards + exNote +
    '<script>(function(){var i=document.getElementById("xs");if(!i)return;i.addEventListener("input",function(){var q=i.value.toLowerCase();document.querySelectorAll("[data-x]").forEach(function(e){e.hidden=!!q&&e.getAttribute("data-x").indexOf(q)<0})})})()</script>' }));
add('/exam-updates/', '0.8', EXU.length ? (exKey(EXU[0]) || LM.gitDate('exam-data.js')) : LM.gitDate('exam-data.js'));
add('/', '1.0', LM.gitDate('public/index.html'));
// Study portal: Boards, Govt exams and Search (seo-portal.js)
require('./seo-portal.js').build({ classes, chapters: chapterList, STATIC, out, page, add, crumbs, esc, lastmod: LM.newest,
  exams: EXD.GROUPS.flatMap(g => g.exams).map(x => x.slug), write: (name, text) => fs.writeFileSync(path.join(PUB, name), text), clean: d => fs.rmSync(path.join(PUB, d), { recursive: true, force: true }) });
// Page-turn books are hand-written pages in public/, so list them here.
['adre-book', 'adre-book-complete', 'adre-book-maths', 'adre-book-gk', 'adre-book-assamese', 'police-si-book', 'python-book', 'haloalkanes-solutions-book'].forEach(n => add('/' + n + '.html', '0.8', LM.gitDate('public/' + n + '.html')));
add('/learn/', '0.9', LM.newest(Object.values(classes).flat().map(x => x.date)));
add('/notes/', '0.7', LM.gitDate('freenotes.js'));
// Sitemaps: sitemap.xml is an index; one file for the general pages and one per class, so Search Console shows indexing per class.
// lastmod is the real last-change date of the page's source files (git); when it is not known the tag is left out.
const xml = (tag, rows) => '<?xml version="1.0" encoding="UTF-8"?>\n<' + tag + ' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + rows.join('\n') + '\n</' + tag + '>\n';
const groups = {};

// Assam Police SI 2020 memory-based paper: public practice page (answers behind <details>, no script). Questions with a review note are left out until checked.
{ const f = path.join(__dirname, 'seo-content', 'pyq', 'assam-police-si-2020-memory-based.json');
  if (fs.existsSync(f)) {
    const P = JSON.parse(fs.readFileSync(f, 'utf8')), url = '/assam-police-si-2020-pyq/', qs = P.questions.filter(q => !q.review);
    const topics = [...new Set(qs.map(q => q.topic))];
    out(url, page({ title: 'Assam Police SI 2020 Previous Year Questions with Answers (GK) | Jonaki AI', xcss: '.opts{list-style:none;padding:0}.opts li{margin:.25em 0}details{margin:.5em 0}summary{cursor:pointer;font-weight:600;color:#0a7a45}',
      desc: 'Assam Police Sub-Inspector 2020 recalled GK questions on Assam history, geography, polity and culture, each with the answer. Memory-based paper, not the official one.', url,
      ld: crumbs([['Jonaki', '/'], ['Exam updates', '/exam-updates/'], ['Police SI', '/exam-updates/assam-police-si/'], ['SI 2020 questions', url]]),
      body: '<nav><a href="/">Jonaki</a> › <a href="/exam-updates/">Exam updates</a> › <a href="/exam-updates/assam-police-si/">Police SI</a></nav><h1>Assam Police SI 2020: previous year questions</h1>' +
        '<p><b>Memory-based paper.</b> These questions were recalled by candidates after the exam on 22 November 2020 and published by Adda247. They are not the official question paper, and the answers come from the same recalled key. Check them against the official key from SLPRB Assam. ' + (P.questions.length - qs.length) + ' questions whose answer we could not confirm are left out.</p>' +
        '<p>Topics: ' + topics.map(esc).join(', ') + '.</p><a class="cta" href="/">Practise with Jonaki AI</a>' +
        '<ol>' + qs.map(q => '<li id="q' + q.no + '"><p>' + esc(q.q) + '</p><ul class="opts">' + q.o.map((o, i) => '<li>' + 'ABCD'[i] + '. ' + esc(o) + '</li>').join('') + '</ul><details><summary>Show answer</summary><p>' + 'ABCD'[q.a] + '. ' + esc(q.o[q.a]) + '</p></details></li>').join('') + '</ol>' }));
    add(url, '0.6', P.examDate ? null : null);
  } }

for (const P of PYQ_SOLVED) {   // answers behind <details>, no script; questions with a review note stay out until checked
  const url = P.publicUrl, qs = P.questions.filter(q => !q.review), left = P.questions.length - qs.length; let prev = '';
  out(url, page({ title: P.title + ' with Answers | Jonaki AI',
    desc: P.exam + ' ' + P.year + ' question paper with answers worked out by Jonaki AI: ' + qs.length + ' questions, each with an answer. Answers are not from an official key.', url,
    xcss: '.opts{list-style:none;padding:0}.opts li{margin:.25em 0}details{margin:.5em 0}summary{cursor:pointer;font-weight:600;color:#0a7a45}.ctx{background:#f4fbf6;border-left:4px solid #2dbe6f;padding:8px 12px;border-radius:0 12px 12px 0}',
    ld: crumbs([['Jonaki', '/'], ['Exam updates', '/exam-updates/'], [P.examLabel || 'Police Constable', '/exam-updates/' + P.examSlug + '/'], [P.title, url]]),
    body: '<nav><a href="/">Jonaki</a> › <a href="/exam-updates/">Exam updates</a> › <a href="/exam-updates/' + P.examSlug + '/">' + esc(P.examLabel || 'Police Constable') + '</a></nav><h1>' + esc(P.title) + '</h1>' +
      '<p><b>Answers are not from an official key.</b> The questions come from the question paper issued by SLPRB Assam' + (P.duration ? ' (' + esc(P.duration) + '; ' + esc(P.marking) + ')' : '') + '. The board key was not available, so Jonaki AI worked out each answer. Check them against the official key. Questions that need a figure or a table, and ' + left + ' whose answer we could not confirm, are left out.' + (P.partial ? ' Only part of the paper is listed.' : '') + '</p>' +
      '<a class="cta" href="/">Practise with Jonaki AI</a><ol>' + qs.map(q => { const c = q.ctx && q.ctx !== prev ? '<p class="ctx">' + esc(q.ctx) + '</p>' : ''; prev = q.ctx || ''; return '<li id="q' + q.no + '" value="' + q.no + '">' + c + '<p>' + esc(q.q) + '</p><ul class="opts">' + q.o.map((o, i) => '<li>' + 'ABCD'[i] + '. ' + esc(o) + '</li>').join('') + '</ul><details><summary>Show answer</summary><p>' + 'ABCD'[q.a] + '. ' + esc(q.o[q.a]) + '</p></details></li>'; }).join('') + '</ol>' }));
  add(url, '0.6', null);
}

// SEBA HSLC previous year papers: the same public/pyq/*.json the app shows, as crawlable pages (answers behind <details>).
{
  const dir = path.join(PUB, 'pyq'), file = n => JSON.parse(fs.readFileSync(path.join(dir, n + '.json'), 'utf8'));
  const IDX = file('index'), root = '/hslc-pyq/', list = [];
  const xcss = '.opts{list-style:none;padding:0}.opts li{margin:.25em 0}details{margin:.5em 0}summary{cursor:pointer;font-weight:600;color:#0a7a45}.q{white-space:pre-wrap}img{max-width:100%;height:auto;background:#fff}';
  const L = t => /[\u0980-\u09FF]/.test(t) ? ' lang="as"' : '';
  const note = '<p><b>These papers have no official answer key.</b> Jonaki AI worked out the answers (explanations are mostly in Hinglish). Check them with your teacher before the exam.</p>';
  const nav = '<nav><a href="/">Jonaki</a> › <a href="' + root + '">HSLC question papers</a></nav>';
  fs.rmSync(path.join(PUB, 'hslc-pyq'), { recursive: true, force: true });
  fs.rmSync(path.join(PUB, 'hslc-important-questions'), { recursive: true, force: true });
  for (const sub of IDX.subjects) for (const meta of sub.papers) {
    const P = file(meta.id), url = root + meta.id + '/', name = 'HSLC ' + P.year + ' ' + sub.name + ' Question Paper', part = /adhura/.test(meta.title);
    list.push({ sub: sub.name, year: P.year, url, part });
    out(url, page({ title: name + ' with Answers | Jonaki AI', url, xcss,
      desc: 'SEBA Class 10 ' + sub.name + ' ' + P.year + ' question paper' + (part ? ' (partial)' : '') + ': ' + P.questions.length + ' questions with answers. Free to read, no login.',
      ld: crumbs([['Jonaki', '/'], ['HSLC question papers', root], [name, url]]),
      body: nav + '<h1>' + esc('SEBA ' + name) + '</h1>' + (part ? '<p><b>Only part of this paper is listed.</b></p>' : '') + note + '<ol>' +
        P.questions.map(q => '<li id="q' + q.no + '" value="' + q.no + '"><p class="q"' + L(q.q) + '>' + (/^\s*\d/.test(q.q) ? '' : '<b>Q' + q.no + '.</b> ') + esc(q.q) + ' <small>(' + esc(q.marks) + (q.marks === 1 ? ' mark' : ' marks') + ')</small></p>' +
          (q.img ? '<img src="/pyq/img/' + esc(q.img) + '.png" alt="Diagram for question ' + q.no + '" loading="lazy">' : '') +
          (q.o ? '<ul class="opts">' + q.o.map((o, i) => '<li' + L(o) + '>' + 'ABCD'[i] + '. ' + esc(o) + '</li>').join('') + '</ul>' : '') +
          '<details><summary>Show answer</summary>' + (q.o ? '<p' + L(q.o[q.a]) + '><strong>' + 'ABCD'[q.a] + '. ' + esc(q.o[q.a]) + '</strong></p>' : '') + '<p class="q">' + esc(q.e) + '</p></details></li>').join('') +
        '</ol><p><a href="' + root + '">All HSLC question papers</a></p>' }));
    add(url, '0.7', LM.gitDate('public/pyq/' + meta.id + '.json'));
  }
  // Important questions by marks: the app's Ranked Questions (public/pyq/ranked.json). Paper questions are links into the pages above.
  const R = file('ranked'), imp = [];
  for (const s of R.subjects) {
    const url = '/hslc-important-questions/' + s.id + '/', name = 'HSLC ' + s.name + ' Important Questions', years = s.papers.map(id => id.slice(-4)).sort().join(', ');
    const link = ref => { const r = /^(\d\d)\.(\d+)[ab]?$/.exec(ref); if (!r) return ''; const id = s.id + '-20' + r[1]; return '<li><a href="' + root + id + '/#q' + r[2] + '">HSLC 20' + r[1] + ', Q' + r[2] + '</a></li>'; };
    imp.push({ url, name });
    out(url, page({ title: name + ' with Answers | Jonaki AI', url, xcss,
      desc: 'SEBA Class 10 ' + s.name + ' important questions by marks, from the topics in HSLC ' + years + ' papers. Free, no login.',
      ld: crumbs([['Jonaki', '/'], ['HSLC question papers', root], [name, url]]),
      body: nav + '<h1>' + esc('SEBA ' + name) + '</h1><p><b>This is not a guarantee of what will be asked.</b> Topics are ranked from only ' + s.papers.length + ' papers (' + years + '). Sample questions and their answers were written by Jonaki AI and are not from any paper or official key.</p>' +
        s.marks.map(x => '<h2>' + x.m + ' mark</h2>' + x.topics.map(t => '<h3' + L(t.name) + '>' + esc(t.name) + '</h3><p>Came in ' + t.years.length + ' of ' + s.papers.length + ' papers.</p><ul>' + t.refs.map(link).join('') + '</ul>' +
          t.samples.map(q => '<p class="q"' + L(q.q) + '><b>Sample:</b> ' + esc(q.q) + '</p><details><summary>Show answer</summary><p class="q"' + L(q.a) + '>' + esc(q.a) + '</p></details>').join('')).join('')).join('') }));
    add(url, '0.7', LM.gitDate('public/pyq/ranked.json'));
  }
  out(root, page({ title: 'HSLC Previous Year Question Papers with Answers | Jonaki AI', url: root,
    desc: 'SEBA Class 10 HSLC previous year question papers with answers: General Maths, General Science, English, Social Science and Assamese.',
    ld: crumbs([['Jonaki', '/'], ['HSLC question papers', root]]),
    body: '<nav><a href="/">Jonaki</a></nav><h1>SEBA HSLC Class 10 previous year question papers</h1>' + note +
      '<h2>Important questions</h2><ul>' + imp.map(x => '<li><a href="' + x.url + '">' + esc(x.name) + '</a></li>').join('') + '</ul>' +
      IDX.subjects.map(s => '<h2>' + esc(s.name) + '</h2><ul>' + list.filter(x => x.sub === s.name).map(x => '<li><a href="' + x.url + '">HSLC ' + x.year + ' ' + esc(s.name) + (x.part ? ' (partial)' : '') + '</a></li>').join('') + '</ul>').join('') }));
  add(root, '0.8', LM.gitDate('public/pyq/index.json'));
}

for (const A of ADREP) {   // answers behind <details>, no script
  const Q = require('./questions.js'); let n = 0, body = '';
  for (const cid of A.courses) { const c = Q.courses.find(z => z.id === cid); if (!c) continue;
    const secs = c.chapters.filter(ch => (ADRE_BANK[cid + '|' + ch.no] || []).length);
    for (const ch of secs) { const qs = ADRE_BANK[cid + '|' + ch.no];
      body += '<h2' + (A.as && /[\u0980-\u09FF]/.test(ch.title) ? ' lang="as"' : '') + '>' + esc(ch.title) + '</h2><ol start="' + (n + 1) + '">' + qs.map(q => { n++; const L = A.as ? ' lang="as"' : '';
        return '<li id="q' + n + '"><p' + L + '>' + esc(q.q) + '</p><ul class="opts">' + q.o.map((o, i) => '<li' + L + '>' + 'ABCD'[i] + '. ' + esc(o) + '</li>').join('') + '</ul><details><summary>' + (A.as ? 'উত্তৰ চাওক' : 'Show answer') + '</summary><p' + L + '><strong>' + 'ABCD'[q.a] + '. ' + esc(q.o[q.a]) + '</strong>' + (q.e ? ' – ' + esc(q.e) : '') + '</p></details></li>' }).join('') + '</ol>'; } }
  out(A.url, page({ title: A.title, desc: A.desc, url: A.url, robots: n >= 30 ? 'index, follow' : 'noindex, follow', xcss: '.opts{list-style:none;padding:0}.opts li{margin:.25em 0}details{margin:.5em 0}summary{cursor:pointer;font-weight:600;color:#0a7a45}',
    ld: crumbs([['Jonaki', '/'], ['Exam updates', '/exam-updates/'], ['ADRE Grade III', '/exam-updates/adre-grade-3/'], [A.h1, A.url]]),
    body: '<nav><a href="/">Jonaki</a> › <a href="/exam-updates/">Exam updates</a> › <a href="/exam-updates/adre-grade-3/">ADRE Grade III</a></nav><h1' + (A.as ? ' lang="as"' : '') + '>' + esc(A.h1) + '</h1><p' + (A.as ? ' lang="as"' : '') + '>' + esc(A.intro) + ' (' + n + (A.as ? ' টা প্ৰশ্ন' : ' questions') + ')</p><p' + (A.as ? ' lang="as"' : '') + '><b>' + (A.as ? 'টোকা:' : 'Note:') + '</b> ' + esc(A.note) + '</p>' +
      '<a class="cta" href="/">' + esc(A.cta) + '</a>' + AD.adSlotAdult(ADS, true) + body + AD.adSlotAdult(ADS, false) + '<p><a href="' + A.other[0] + '"' + (A.other[1] === 'Read in English' ? '' : ' lang="as"') + '>' + esc(A.other[1]) + '</a> · <a href="' + A.sib[0] + '"' + (A.as ? ' lang="as"' : '') + '>' + esc(A.sib[1]) + '</a> · <a href="/exam-updates/adre-grade-3/">ADRE Grade III updates</a> · <a href="/exam-updates/adre-grade-4/">ADRE Grade IV updates</a></p>' }));
  if (n >= 30) add(A.url, '0.6', LM.gitDate('public/adre-bank.js'));
}

{ const f = path.join(__dirname, 'seo-content', 'assam-history-culture-mcq.json');   // Assam history and culture practice MCQs (written by Jonaki AI; answers behind <details>, no script)
  if (fs.existsSync(f)) {
    const D = JSON.parse(fs.readFileSync(f, 'utf8')), url = '/assam-history-culture-mcq/', qs = D.items;
    out(url, page({ title: 'Assam History and Culture MCQs with Answers: Ahom, Sankardev, Bihu, Freedom Fighters | Jonaki AI',
      desc: 'Assam history and culture GK for ADRE, Assam Police and APSC: Ahom kingdom, Battle of Saraighat, Sankardev, Bihu, Sattriya, famous personalities and state symbols. ' + qs.length + ' MCQs with answers and reasons.', url,
      robots: qs.length >= 30 ? 'index, follow' : 'noindex, follow', xcss: '.opts{list-style:none;padding:0}.opts li{margin:.25em 0}details{margin:.5em 0}summary{cursor:pointer;font-weight:600;color:#0a7a45}',
      ld: crumbs([['Jonaki', '/'], ['Exam updates', '/exam-updates/'], ['ADRE Grade III', '/exam-updates/adre-grade-3/'], ['Assam history and culture MCQs', url]]),
      body: '<nav><a href="/">Jonaki</a> › <a href="/exam-updates/">Exam updates</a> › <a href="/exam-updates/adre-grade-3/">ADRE Grade III</a></nav><h1>Assam history and culture MCQs with answers</h1>' +
        '<p>' + qs.length + ' practice questions on the Ahom kingdom, the Neo-Vaishnavite movement, festivals, art, freedom fighters and state symbols of Assam. They help in ADRE, Assam Police, APSC and other Assam exams. Tap "Show answer" to see the answer and why.</p>' +
        '<p><b>Note:</b> These questions were written by Jonaki AI for practice. They are not official exam papers. Check important dates and names against your textbook or the official syllabus.</p>' +
        '<a class="cta" href="/">Practise ADRE GK with Jonaki AI</a>' + AD.adSlotAdult(ADS, true) +
        '<ol>' + qs.map((q, i) => '<li id="q' + (i + 1) + '"><p>' + esc(q.q) + '</p><ul class="opts">' + q.o.map((o, j) => '<li>' + 'ABCD'[j] + '. ' + esc(o) + '</li>').join('') + '</ul><details><summary>Show answer</summary><p><strong>' + 'ABCD'[q.a] + '. ' + esc(q.o[q.a]) + '</strong> – ' + esc(q.e) + '</p></details></li>').join('') + '</ol>' + AD.adSlotAdult(ADS, false) +
        '<p><a href="/adre-gk-mcq/">More ADRE GK MCQs</a> · <a href="/adre-gk-mcq-as/" lang="as">অসমীয়াত ADRE GK</a> · <a href="/assam-police-si-2020-pyq/">Assam Police SI 2020 questions</a> · <a href="/exam-updates/adre-grade-3/">ADRE Grade III updates</a></p>' }));
    if (qs.length >= 30) add(url, '0.6', LM.gitDate('seo-content/assam-history-culture-mcq.json'));
  } }
for (const u of sm) (groups[u.grp] = groups[u.grp] || []).push(u);
for (const f of fs.readdirSync(PUB)) if (/^sitemap-.*\.xml$/.test(f)) fs.unlinkSync(path.join(PUB, f));   // drop files of classes that no longer exist
const gnames = Object.keys(groups).sort((x, y) => x === 'main' ? -1 : y === 'main' ? 1 : x.localeCompare(y, 'en', { numeric: true }));
for (const g of gnames) fs.writeFileSync(path.join(PUB, 'sitemap-' + g + '.xml'), xml('urlset', groups[g].map(u => '  <url><loc>' + SITE + u.loc + '</loc>' + (u.lm ? '<lastmod>' + u.lm + '</lastmod>' : '') + '<priority>' + u.pr + '</priority></url>')));
fs.writeFileSync(path.join(PUB, 'sitemap.xml'), xml('sitemapindex', gnames.map(g => { const d = LM.newest(groups[g].map(u => u.lm)); return '  <sitemap><loc>' + SITE + '/sitemap-' + g + '.xml</loc>' + (d ? '<lastmod>' + d + '</lastmod>' : '') + '</sitemap>'; })));
if (AD.enabled(ADS)) fs.writeFileSync(path.join(PUB, 'ads.txt'), AD.adsTxt(ADS)); else try { fs.unlinkSync(path.join(PUB, 'ads.txt')); } catch (e) {}
fs.writeFileSync(path.join(PUB, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + SITE + '/sitemap.xml\n');
console.log('SEO pages: ' + made + ' chapter pages (' + thin + ' noindex as thin, ' + withSol + ' with ready-made solutions = ' + solQ + ' solved questions), ' + sm.length + ' URLs in sitemap, base ' + SITE);
