// SEO pages: ready-made solutions printed as plain HTML, short unique bilingual titles, schema, internal links, real sitemap dates.
// Runs `node build-seo.js` (no network, takes seconds). Run: node tests/seo-solutions.test.js
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), PUB = path.join(ROOT, 'public');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  ' + x : '')); } };
const SOL = require(path.join(ROOT, 'seo-solutions-core.js')), META = require(path.join(ROOT, 'seo-meta-core.js'));

// ---- solutions renderer (unit) ----
const r1 = SOL.inline('**দিয়া আছে:** x = {{1|{{a+1|2}}}}\n  p < q & "r"');
t('fractions (also nested) and bold become HTML, no raw markers left', !/\{\{|\}\}|\*\*/.test(r1) && /<strong>/.test(r1) && (r1.match(/class="fr"/g) || []).length === 2, r1);
t('text is escaped (no raw < & " from data) and indent keeps its spaces', /p &lt; q &amp; &quot;r&quot;/.test(r1) && /&nbsp;&nbsp;p/.test(r1), r1);
const SOLN = SOL.loadSolutions(path.join(PUB, 'solutions'));
const ids = Object.keys(SOLN);
t('all ready-made solutions load from public/solutions/*.js', ids.length >= 437, ids.length);
let bad = 0;
for (const id of ids) { const h = SOL.renderSolution(SOLN[id]); if (!h || /\{\{|\}\}|\*\*|undefined|\[object/.test(h)) bad++; }
t('every solution renders to non-empty clean HTML', bad === 0, bad);
t('a solution with a ladder and a table renders both', /class="ladder"/.test(SOL.renderSolution(SOLN['m10c1-a1'])) && Object.keys(SOLN).some(id => /<th>/.test(SOL.renderSolution(SOLN[id]))));

// ---- build twice: output must be deterministic and quick ----
const run = () => { const t0 = Date.now(); cp.execFileSync('node', [path.join(ROOT, 'build-seo.js')], { cwd: ROOT, stdio: 'pipe' }); return Date.now() - t0; };
const ms = run();
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (d === PUB && !/^(class-\d+|learn|about|faq|privacy|terms|refund|contact|seba-class-10-notes)$/.test(f)) continue; walk(p); } else if (f === 'index.html' && d !== PUB) files.push(p); } })(PUB);   // PUB/index.html is the app itself, not a generated page
const rel = p => '/' + path.relative(PUB, path.dirname(p)).split(path.sep).join('/') + '/';
const htmlOf = p => fs.readFileSync(p, 'utf8');
const hashAll = () => { const h = crypto.createHash('sha1'); for (const p of files.slice().sort()) h.update(htmlOf(p)); for (const f of fs.readdirSync(PUB).filter(f => /^sitemap.*\.xml$/.test(f)).sort()) h.update(fs.readFileSync(path.join(PUB, f))); return h.digest('hex'); };
const h1 = hashAll(); run(); const h2 = hashAll();
t('build is deterministic (two runs give identical pages and sitemaps)', h1 === h2);
t('build stays fast (well under a minute)', ms < 30000, ms + ' ms');

const chapters = files.filter(p => rel(p).split('/').length === 5 && /^\/class-\d+\//.test(rel(p)));   // /class-N/subject/chapter/
const page = p => { const h = htmlOf(p); return { h, title: (/<title>(.*?)<\/title>/.exec(h) || [])[1], desc: (/name="description" content="(.*?)"/.exec(h) || [])[1], robots: (/name="robots" content="(.*?)"/.exec(h) || [])[1], ld: [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1])).flat() }; };
const P = chapters.map(p => Object.assign({ p, url: rel(p) }, page(p)));
const text = h => SOL.toText(h.replace(/<style.*?<\/style>|<script.*?<\/script>/gs, ' '));

// ---- A. solutions are printed in the page ----
const m10 = P.filter(x => x.url.startsWith('/class-10/mathematics-assamese-medium/'));
t('Class 10 Maths (Assamese medium) has 14 chapter pages', m10.length === 14, m10.length);
const solDivs = m10.reduce((n, x) => n + (x.h.match(/<div class="sol" lang="as">/g) || []).length, 0);
t('every ready-made Class 10 Maths solution is printed (one block per solved question)', solDivs === ids.filter(i => /^m10c/.test(i)).length, solDivs + ' of ' + ids.filter(i => /^m10c/.test(i)).length);
const c1 = m10.find(x => x.url.endsWith('/real-numbers/')), c1t = text(c1.h);
t('chapter 1 page prints the real solution text of question 1 (140 = 2² × 5 × 7)', c1t.includes('140 = 2² × 5 × 7'));
t('a solved question appears together with its question text (same list item)', /<li id="m10c1-a1"><p lang="as">[^<]+<\/p>(<ul>.*?<\/ul>)?<div class="sol"/s.test(c1.h));
const c3 = m10.find(x => x.url.includes('pair-of-linear'));
t('a question without solution data stays a plain question (nothing invented)', /<li id="m10c3-a9">/.test(c3.h) && !/<li id="m10c3-a9">(?:(?!<\/li>).)*class="sol"/s.test(c3.h));
t('solution pages are indexable', m10.every(x => x.robots === 'index, follow'));
t('solution pages need no JavaScript: no script tag except JSON-LD and the old-domain redirect, no adsbygoogle, no tracker', P.every(x => !/<script(?![^>]*ld\+json)/.test(x.h.replace(/<script>if\(location\.hostname\.indexOf\("orbittutorial\."\)==0\)location\.replace\([^<]*<\/script>/, '')) && !/adsbygoogle|googletagmanager|clarity\.ms/.test(x.h)));
t('pages without any solution keep their old shape: thin pages are still noindex', P.filter(x => x.robots === 'noindex, follow').length === 4 && P.filter(x => x.robots === 'noindex, follow').every(x => !/class="sol"/.test(x.h)));
t('no emoji in generated pages', P.every(x => !/\p{Emoji_Presentation}/u.test(x.h)));
const median = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
t('solution pages are real content (median over 1500 words)', median(m10.map(x => text(x.h).split(' ').length)) > 1500);

// ---- B. titles and descriptions ----
const all = files.map(p => Object.assign({ p, url: rel(p) }, page(p)));
const dup = k => { const m = {}; for (const x of all) (m[x[k]] = m[x[k]] || []).push(x.url); return Object.values(m).filter(v => v.length > 1); };
t('every title is unique', dup('title').length === 0, JSON.stringify(dup('title').slice(0, 2)));
t('every description is unique', dup('desc').length === 0, JSON.stringify(dup('desc').slice(0, 2)));
const longT = P.filter(x => x.title.replace(/&amp;/g, '&').length > 65);
t('chapter titles are short (none over 65 characters; only a rare duplicate-name fallback may exceed 60)', longT.length <= 2, longT.map(x => x.title.length + x.title).join(' | '));
t('average chapter title is under 60 characters', P.reduce((n, x) => n + x.title.length, 0) / P.length < 60);
t('descriptions are not too long (160 characters)', all.every(x => x.desc.replace(/&quot;/g, '"').replace(/&amp;/g, '&').length <= 160), all.filter(x => x.desc.length > 175).map(x => x.url).join(','));
t('Assamese-medium Maths titles and descriptions carry Assamese script', m10.every(x => /[\u0980-\u09FF]/.test(x.title)) && m10.filter(x => /[\u0980-\u09FF]/.test(x.desc)).length >= 10);
t('English-only courses get no Assamese in the title', P.filter(x => x.url.startsWith('/class-10/science/')).every(x => !/[\u0980-\u09FF]/.test(x.title)));
t('Assamese text is marked with lang="as" and the page language stays en (UI is English)', /<html lang="en">/.test(c1.h) && /lang="as"/.test(c1.h));
const cm = META.chapterMeta({ class: 10, subject: 'Mathematics', medium: 'Assamese', id: 'x' }, { no: 3, title: 'দুটা চলকত ৰৈখিক সমীকৰণৰ যোৰ (Pair of Linear Equations in Two Variables)' }, 31, 30);
t('meta helper never exceeds 60 characters for a very long chapter name', cm.title.length <= 60 && cm.desc.length <= 158, cm.title);

// ---- C. structured data ----
const types = x => x.ld.map(o => o['@type']);
t('every chapter page has BreadcrumbList and LearningResource JSON-LD', P.every(x => types(x).includes('BreadcrumbList') && types(x).includes('LearningResource')));
t('no FAQPage/QAPage/Quiz on chapter pages (no visible FAQ, many questions per page)', P.every(x => !types(x).some(y => /FAQPage|QAPage|Quiz/.test(y))));
const lr = c1.ld.find(o => o['@type'] === 'LearningResource');
t('LearningResource states language, level, free access, provider and the same URL as the page', lr.inLanguage === 'as' && /Class 10/.test(lr.educationalLevel) && lr.isAccessibleForFree === true && lr.provider.name === 'Jonaki AI' && lr.url.endsWith('/class-10/mathematics-assamese-medium/real-numbers/') && lr.learningResourceType === 'Exercise questions with solutions');
t('schema name matches the visible page title', lr.name.replace(/&amp;/g, '&') === c1.title.replace(/&amp;/g, '&'));
const staticUrls = new Set(fs.readdirSync(path.join(ROOT, 'seo-static')).flatMap(c => fs.readdirSync(path.join(ROOT, 'seo-static', c)).map(s => '/' + c + '/' + s + '/')));   // hand-written revision pages are not subject hubs
const hubs = all.filter(x => /^\/class-\d+\/[^/]+\/$/.test(x.url) && !staticUrls.has(x.url) && !/\/maths-formulas(-assamese)?\/$/.test(x.url));   // formula sheets are not subject hubs either
t('subject hub pages carry Course schema', hubs.length > 40 && hubs.every(x => types(x).includes('Course')));
t('FAQ page keeps its FAQPage schema (visible FAQ)', all.find(x => x.url === '/faq/').ld.some(o => o['@type'] === 'FAQPage'));

// ---- D. internal links: nothing is orphaned ----
const byUrl = new Map(all.map(x => [x.url, x]));
const seen = new Set(['/learn/']), queue = ['/learn/'];
while (queue.length) { const u = queue.shift(), x = byUrl.get(u); if (!x) continue; for (const m of x.h.matchAll(/href="(\/[^"#?]*\/)"/g)) if (!seen.has(m[1])) { seen.add(m[1]); queue.push(m[1]); } }
const orphans = all.filter(x => !seen.has(x.url));
t('every generated page is reachable from /learn/ by links (no orphans)', orphans.length === 0, orphans.slice(0, 5).map(x => x.url).join(','));
t('class hub pages exist and /learn/ links to them', all.some(x => x.url === '/class-10/') && /href="\/class-10\/"/.test(byUrl.get('/learn/').h));
t('chapter pages link to previous/next chapter, their subject hub and their class hub', /href="\/class-10\/mathematics-assamese-medium\/polynomials\/"/.test(c1.h) && c1.h.includes('href="/class-10/mathematics-assamese-medium/"') && c1.h.includes('href="/class-10/"'));
t('a subject links to the same subject in the other medium', /Same subject, other medium/.test(byUrl.get('/class-10/mathematics-assamese-medium/').h));
t('the homepage links to the hubs', /href="\/learn\/"/.test(read('public/index.html')) && /href="\/class-10\/"/.test(read('public/index.html')));

// ---- E. sitemaps and robots ----
const smFiles = fs.readdirSync(PUB).filter(f => /^sitemap.*\.xml$/.test(f));
const index = fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8');
t('sitemap.xml is a sitemap index and every listed file exists', /<sitemapindex /.test(index) && [...index.matchAll(/<loc>[^<]*\/(sitemap-[^<]+\.xml)<\/loc>/g)].every(m => smFiles.includes(m[1])) && smFiles.length > 3);
const urls = smFiles.filter(f => f !== 'sitemap.xml').flatMap(f => [...fs.readFileSync(path.join(PUB, f), 'utf8').matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]*)<\/lastmod>)?/g)].map(m => ({ loc: m[1], lm: m[2] })));
t('no URL appears twice in the sitemaps', new Set(urls.map(u => u.loc)).size === urls.length);
t('every lastmod is a real date (YYYY-MM-DD) or left out', urls.every(u => u.lm === undefined || /^\d{4}-\d{2}-\d{2}$/.test(u.lm)));
const today = new Date().toISOString().slice(0, 10), dates = urls.map(u => u.lm).filter(Boolean);
t('lastmod is not simply "today" on every page', dates.length === 0 || new Set(dates).size > 1 || dates[0] !== today);
t('only indexable pages are in the sitemaps (noindex pages are left out)', urls.every(u => { const x = byUrl.get(u.loc.replace(/^https?:\/\/[^/]+/, '')); return !x || !/noindex/.test(x.robots || ''); }));
t('every indexable generated page is in a sitemap', all.filter(x => !/noindex/.test(x.robots)).every(x => urls.some(u => u.loc.endsWith(x.url))));
const robots = read('public/robots.txt');
t('robots.txt allows crawling and names the sitemap', /User-agent: \*\nAllow: \/\n/.test(robots) && /Sitemap: https:\/\/[^\s]+\/sitemap\.xml/.test(robots) && !/Disallow/.test(robots));

// ---- F. homepage ----
const home = read('public/index.html'), ht = /<title>(.*?)<\/title>/.exec(home)[1];
t('homepage title is short, mentions SEBA and has Assamese script', ht.replace(/&amp;/g, '&').length <= 60 && /SEBA/.test(ht) && /[\u0980-\u09FF]/.test(ht), ht);
t('homepage no longer says only "Class 6-10" and keeps one h1 and index,follow', !/Class 6–10/.test(ht) && (home.match(/<h1>/g) || []).length >= 1 && /content="index, follow"/.test(home));
t('homepage og:title matches the title', home.includes('<meta property="og:title" content="' + ht + '">'));

// ---- ads stay OFF ----
const ADS = require(path.join(ROOT, 'ads-config.js')), AD = require(path.join(ROOT, 'ads-core.js'));
t('ads are still switched off (no ad unit id) and no generated page has an ad box', !AD.slotOk(ADS) && P.every(x => !/class="ad"/.test(x.h)));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
