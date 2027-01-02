// Public chapter-wise maths formula sheets (Class 9 and 10, English and Assamese medium), called from build-seo.js.
// Static HTML with inline SVG figures; content in formula-data.js, chapter names from the courses.
const DATA = require('./formula-data.js');
const SETS = [
  { cls: 10, as: false, id: 'c10-maths-en' }, { cls: 10, as: true, id: 'c10-maths' },
  { cls: 9, as: false, id: 'c9-maths' }, { cls: 9, as: true, id: 'c9-maths-as' }
];
const baseUrl = (cls, as) => '/class-' + cls + '/maths-formulas' + (as ? '-assamese' : '') + '/';
const COLORS = [['#0b7a43', '#e7f6ee'], ['#1d4ed8', '#e8eefc'], ['#b4236c', '#fdeaf3'], ['#b45309', '#fdf1e0'], ['#6d28d9', '#f1eafd'], ['#0e7490', '#e2f5f9'], ['#be123c', '#fde8ec']];
const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const slug = s => String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const names = t => { const m = /^(.*?)\s*\(([^)]*[A-Za-z][^)]*)\)\s*$/.exec(t); return m && /[\u0980-\u09FF]/.test(m[1]) ? { as: m[1], en: m[2] } : { as: t, en: t }; };
function math(s, esc) {
  let h = esc(s).replace(/_\{([^{}|]+)\}/g, '<sub>$1</sub>').replace(/_([0-9a-z])/g, '<sub>$1</sub>').replace(/a\^\(m\/n\)/g, 'a<sup>m/n</sup>');
  for (let i = 0; i < 3; i++) h = h.replace(/\{([^{}|]*)\|([^{}]*)\}/g, '<span class="fq"><span>$1</span><span>$2</span></span>');
  return h.replace(/ {2,}/g, ' &ensp; ');
}
const fit = list => list.find(x => x.length <= 60) || list[list.length - 1];   // search results cut long titles
const T = (x, as) => Array.isArray(x) ? x[as ? 1 : 0] : x;

// Figures: our own small inline SVG drawings.
const svg = (label, body) => '<figure class="ff"><svg viewBox="0 0 240 150" role="img" aria-label="' + label + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">' + body + '</svg></figure>';
const t = (x, y, s) => '<text x="' + x + '" y="' + y + '" fill="currentColor" stroke="none" font-size="13" font-weight="700">' + s + '</text>';
const tint = 'fill="var(--fc)" fill-opacity=".14"';
const FIG = {
  trig: () => svg('Right triangle with angle theta', '<path d="M35 125H195V30Z" ' + tint + '/><path d="M180 125V110H195"/><path d="M62 125A28 28 0 0 0 58 110"/>' + t(68, 118, 'θ') + t(105, 142, 'B') + t(203, 82, 'P') + t(100, 70, 'H')),
  height: () => svg('Angle of elevation of a tower', '<path d="M20 125H220M185 125V25M40 125L185 25"/><path d="M68 125A28 28 0 0 0 63 109"/>' + t(72, 119, 'θ') + t(195, 80, 'h') + t(105, 142, 'd')),
  bpt: () => svg('Triangle ABC with DE parallel to BC', '<path d="M120 20L35 125H205Z" ' + tint + '/><path d="M74 77H166"/>' + t(115, 16, 'A') + t(22, 138, 'B') + t(208, 138, 'C') + t(58, 76, 'D') + t(172, 76, 'E')),
  coord: () => svg('Two points on the coordinate plane', '<path d="M20 125H225M35 140V15"/><path d="M60 105L190 40" stroke="var(--fc)" stroke-width="3"/><path d="M60 105H190V40" stroke-dasharray="4 4"/><circle cx="60" cy="105" r="4" fill="var(--fc)"/><circle cx="190" cy="40" r="4" fill="var(--fc)"/>' + t(52, 98, 'A') + t(197, 38, 'B') + t(212, 142, 'x') + t(20, 22, 'y')),
  tangent: () => svg('Two tangents from an external point', '<circle cx="85" cy="75" r="45" ' + tint + '/><path d="M220 75L104 34M220 75L104 116M85 75L104 34M85 75L104 116M85 75H220"/>' + t(70, 80, 'O') + t(225, 80, 'P') + t(102, 24, 'A') + t(102, 134, 'B')),
  sector: () => svg('Sector of a circle', '<circle cx="120" cy="75" r="60"/><path d="M120 75H180A60 60 0 0 0 120 15Z" ' + tint + '/>' + t(128, 66, 'θ') + t(148, 92, 'r') + t(172, 30, 'l')),
  solids: () => svg('Cylinder, cone and sphere', '<ellipse cx="45" cy="35" rx="28" ry="9" ' + tint + '/><path d="M17 35V115M73 35V115"/><path d="M17 115A28 9 0 0 0 73 115"/><path d="M125 25L95 115M125 25L155 115"/><ellipse cx="125" cy="115" rx="30" ry="9" ' + tint + '/><circle cx="198" cy="87" r="33" ' + tint + '/><ellipse cx="198" cy="87" rx="33" ry="10" stroke-dasharray="4 4"/>'),
  parallel: () => svg('Parallel lines cut by a transversal', '<path d="M25 45H215M25 105H215" stroke="var(--fc)" stroke-width="3"/><path d="M70 140L170 10"/>' + t(147, 38, '1') + t(100, 120, '2') + t(220, 49, 'l') + t(220, 109, 'm')),
  midpoint: () => svg('Mid-point theorem', '<path d="M100 20L30 125H210Z" ' + tint + '/><path d="M65 72H155" stroke="var(--fc)" stroke-width="3"/>' + t(95, 16, 'A') + t(18, 138, 'B') + t(212, 138, 'C') + t(48, 72, 'D') + t(162, 72, 'E')),
  pgram: () => svg('Parallelogram and triangle on the same base', '<path d="M30 120L70 30H200L160 120Z"/><path d="M30 120L130 30L160 120Z" ' + tint + '/><path d="M70 30V120" stroke-dasharray="4 4"/>' + t(76, 80, 'h') + t(88, 138, 'b')),
  arc: () => svg('Angle at the centre and at the circle', '<circle cx="120" cy="75" r="62"/><path d="M66 106L120 75L174 106"/><path d="M66 106L120 13L174 106" stroke="var(--fc)"/>' + t(115, 68, 'O') + t(116, 11, 'C') + t(50, 118, 'A') + t(178, 118, 'B')),
  heron: () => svg('Triangle with sides a, b and c', '<path d="M90 25L30 120H215Z" ' + tint + '/>' + t(48, 70, 'c') + t(160, 68, 'b') + t(118, 138, 'a'))
};

const CSS = '.jv .jw{max-width:860px}.fh{border-radius:18px;padding:18px;margin:0 0 14px;color:#fff;background:linear-gradient(120deg,var(--fc),#10261b)}.jv .fh h1{margin:.1em 0;color:#fff}.fh p{margin:.3em 0;opacity:.94}' +
  '.fs{display:grid;gap:14px}.fg{background:#fff;border:1px solid var(--jl);border-top:6px solid var(--fc);border-radius:14px;padding:4px 14px 10px}.jv .fg h2{color:var(--fc);margin:.5em 0 .4em}' +
  '.fr1{display:grid;grid-template-columns:minmax(110px,34%) 1fr;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;margin:4px 0}.fr1:nth-child(even){background:var(--fb)}.fr1>b{font-size:.92rem;color:var(--jt)}.fr1>div{font-size:1.08rem;font-weight:600;overflow-x:auto}' +
  '.fq{display:inline-block;vertical-align:middle;text-align:center;margin:0 .15em;line-height:1.35}.fq>span{display:block;padding:0 .3em}.fq>span+span{border-top:2px solid currentColor}' +
  '.ff{margin:0;background:var(--fb);border-radius:14px;padding:8px;text-align:center;color:var(--jk)}.ff svg{width:100%;max-width:340px;height:auto}' +
  '.fe,.ft{border-radius:14px;padding:6px 16px 10px}.fe{background:var(--fb);border:2px dashed var(--fc)}.ft{background:#fff7e6;border:1px solid #f0c36a}.jv .fe h2,.jv .ft h2{margin:.5em 0 .2em}.fe p,.ft p{margin:.35em 0}' +
  '.jv .fl{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));padding:0;list-style:none}.jv .fl li{margin:0}.jv .fl a{display:block;height:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;text-decoration:none;font-weight:700;border:1px solid var(--fc);border-left:8px solid var(--fc);background:var(--fb);color:var(--jk)}.fl small{display:block;color:var(--fc);font-weight:700}' +
  '.fx{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.jv .fx a,.fx button{padding:8px 14px;border-radius:99px;border:1px solid var(--jl);background:#fff;color:var(--jk);font:600 14px Hind,sans-serif;text-decoration:none;cursor:pointer}' +
  '@media(max-width:560px){.fr1{grid-template-columns:1fr;gap:2px}}' +
  '@media print{.jb,.jq,.jf,.fx,.bc,.cta,.jpn{display:none!important}.jv .jw{max-width:none;padding:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}.fg,.fe,.ft,.ff{break-inside:avoid}}';

function build({ courses, out, page, add, crumbs, esc, site, lastmod, statics }) {
  const chapterList = s => { const c = courses.find(x => x.id === s.id); if (!c) return []; return c.chapters.map(ch => { const d = DATA[s.cls].find(x => x.no === ch.no); if (!d) return null; const n = names(ch.title); return { d, no: ch.no, n, en: n.en }; }).filter(Boolean); };
  // The web address of a chapter comes from its English name (taken from the English course), so both mediums share it.
  const EN = {}; for (const s of SETS.filter(x => !x.as)) for (const c of chapterList(s)) EN[s.cls + ':' + c.no] = c.en;
  const LISTS = SETS.map(s => Object.assign({}, s, { chs: chapterList(s).map(c => Object.assign(c, { slug: slug(EN[s.cls + ':' + c.no] || c.en) })) }));
  const has = (cls, as, no) => LISTS.some(l => l.cls === cls && l.as === as && l.chs.some(c => c.no === no));
  const head = (url, alt, asLang) => '<link rel="alternate" hreflang="' + (asLang ? 'as' : 'en') + '" href="' + site + url + '">' + (alt ? '<link rel="alternate" hreflang="' + (asLang ? 'en' : 'as') + '" href="' + site + alt + '">' : '');
  const date = lastmod('formula-data.js');
  const emit = (url, o, alt, as, cls) => { out(url, page(Object.assign({ xcss: CSS, url }, o)).replace('</head>', head(url, alt, as) + '</head>').replace('<html lang="en">', '<html lang="' + (as ? 'as' : 'en') + '">')); add(url, '0.8', date, 'class-' + cls); };
  const learning = (name, url, as, cls) => ({ '@context': 'https://schema.org', '@type': 'LearningResource', name, url: site + url, inLanguage: as ? 'as' : 'en', learningResourceType: 'Formula sheet', educationalLevel: 'Class ' + cls, isAccessibleForFree: true });
  const card = (x, i) => '<section class="fg" style="--fc:' + x.c[0] + ';--fb:' + x.c[1] + '">' + x.html + '</section>';
  const groups = (d, as, esc2, off) => d.groups.map((g, i) => { const c = COLORS[(off + i) % COLORS.length]; return card({ c, html: '<h2>' + math(T(g.h, as), esc2) + '</h2>' + g.rows.map(r => '<div class="fr1"><b>' + math(T(r[0], as), esc2) + '</b><div>' + math(T(r[1], as), esc2) + '</div></div>').join('') }); }).join('');
  const print = as => '<button type="button" onclick="window.print()">' + (as ? 'প্ৰিন্ট কৰা বা PDF ছেভ কৰা' : 'Print or save as PDF') + '</button>';
  let pages = 0;
  for (const s of LISTS) {
    if (!s.chs.length) continue;
    const { cls, as } = s, hub = baseUrl(cls, as), other = baseUrl(cls, !as), med = as ? 'অসমীয়া মাধ্যম' : 'English medium';
    const clsName = as ? (cls === 10 ? 'দশম শ্ৰেণী' : 'নৱম শ্ৰেণী') : 'Class ' + cls;
    const nav = '<nav><a href="/">Jonaki</a> › <a href="/class-' + cls + '/">Class ' + cls + '</a> › ';
    const sw = '<a href="' + other + '"' + (as ? '' : ' lang="as"') + '>' + (as ? 'English medium' : 'অসমীয়া মাধ্যম') + '</a><a href="' + baseUrl(cls === 10 ? 9 : 10, as) + '">' + (as ? (cls === 10 ? 'নৱম শ্ৰেণীৰ সূত্ৰ' : 'দশম শ্ৰেণীৰ সূত্ৰ') : 'Class ' + (cls === 10 ? 9 : 10) + ' formulas') + '</a>';
    s.chs.forEach((c, k) => {
      const url = hub + c.slug + '/', alt = has(cls, !as, c.no) ? other + c.slug + '/' : '', name = as ? c.n.as : c.en, col = COLORS[k % COLORS.length], d = c.d;
      const title = as ? fit([clsName + ' গণিত: ' + name + 'ৰ সূত্ৰ (Class ' + cls + ' Maths)', clsName + ' গণিত: ' + name + 'ৰ সূত্ৰ', name + 'ৰ সূত্ৰ, ' + clsName, name + 'ৰ সূত্ৰ'])
        : fit([name + ' Formulas Class ' + cls + ' Maths Chapter ' + c.no, name + ' Formulas Class ' + cls + ' Maths', name + ' Formulas Class ' + cls, name + ' Class ' + cls]);
      const h1 = as ? clsName + ' গণিত অধ্যায় ' + bn(c.no) + ': ' + name + 'ৰ সূত্ৰ' : 'Class ' + cls + ' Maths Chapter ' + c.no + ': ' + name + ' formulas';
      const desc = as ? 'SEBA ' + clsName + ' গণিতৰ ' + name + ' অধ্যায়ৰ সকলো সূত্ৰ, চিত্ৰ, সমাধান কৰা উদাহৰণ আৰু সাধাৰণ ভুল। বিনামূলীয়া, লগ ইন নালাগে।' : 'All ' + name + ' formulas for SEBA Class ' + cls + ' Maths with a solved example and a common mistake to avoid. Free, no login, printable.';
      const prev = s.chs[k - 1], next = s.chs[k + 1], pn = (x, cl, w) => x ? '<a' + cl + ' href="' + hub + x.slug + '/"><small>' + w + '</small>' + esc(as ? x.n.as : x.en) + '</a>' : '<span></span>';
      const body = nav + '<a href="' + hub + '">' + (as ? 'গণিতৰ সূত্ৰ' : 'Maths formulas') + '</a></nav>' +
        '<div class="fh" style="--fc:' + col[0] + '"><p>SEBA · ' + esc(clsName) + ' · ' + med + '</p><h1>' + esc(h1) + '</h1><p>' + (as ? 'পুনৰীক্ষণৰ বাবে এটা পৃষ্ঠাতে সকলো সূত্ৰ।' : 'Every formula of the chapter on one page, for quick revision.') + '</p></div>' +
        '<div class="fx">' + print(as) + (alt ? '<a href="' + alt + '"' + (as ? '' : ' lang="as"') + '>' + (as ? 'English ত পঢ়া' : 'অসমীয়াত পঢ়া') + '</a>' : '') + '<a href="' + hub + '">' + (as ? 'সকলো অধ্যায়' : 'All chapters') + '</a></div>' +
        '<div class="fs" style="--fc:' + col[0] + ';--fb:' + col[1] + '">' + (FIG[d.fig] ? FIG[d.fig]() : '') + groups(d, as, esc, k) +
        '<div class="fe"><h2>' + (as ? 'সমাধান কৰা উদাহৰণ' : 'Solved example') + '</h2><p><b>' + math(T(d.ex.q, as), esc) + '</b></p>' + d.ex.s.map(l => '<p>' + math(T(l, as), esc) + '</p>').join('') + '</div>' +
        '<div class="ft"><h2>' + (as ? 'এই ভুলটো নকৰিবা' : 'Avoid this mistake') + '</h2><p>' + math(T(d.tip, as), esc) + '</p></div></div>' +
        '<div class="jpn">' + pn(prev, '', as ? 'আগৰ অধ্যায়' : 'Previous chapter') + pn(next, ' class="jnx"', as ? 'পিছৰ অধ্যায়' : 'Next chapter') + '</div><div class="fx">' + sw + '</div><a class="cta" href="/">' + (as ? 'Jonaki AI ত অভ্যাস কৰা' : 'Practise with Jonaki AI') + '</a>';
      emit(url, { title, desc, body, ld: [crumbs([['Jonaki', '/'], ['Class ' + cls, '/class-' + cls + '/'], [as ? 'গণিতৰ সূত্ৰ' : 'Maths formulas', hub], [name, url]]), learning(h1, url, as, cls)] }, alt, as, cls); pages++;
    });
    const h1 = as ? clsName + ' গণিতৰ সূত্ৰ: অধ্যায় অনুসৰি' : 'Class ' + cls + ' Maths formula sheet: chapter wise';
    const title = as ? clsName + ' গণিতৰ সকলো সূত্ৰ (Class ' + cls + ' Maths Formula)' : 'Class ' + cls + ' Maths All Formulas Chapter Wise, SEBA 2027';
    const desc = as ? 'SEBA ' + clsName + ' গণিতৰ অধ্যায় অনুসৰি সূত্ৰ অসমীয়াত, চিত্ৰ আৰু উদাহৰণসহ। প্ৰিন্ট বা PDF ছেভ কৰিব পাৰি।' : 'SEBA Class ' + cls + ' Maths formulas chapter by chapter with figures and solved examples. Free, printable, English and Assamese medium.';
    const list = '<ul class="fl">' + s.chs.map((c, k) => { const col = COLORS[k % COLORS.length]; return '<li style="--fc:' + col[0] + ';--fb:' + col[1] + '"><a href="' + hub + c.slug + '/"><small>' + (as ? 'অধ্যায় ' + bn(c.no) : 'Chapter ' + c.no) + '</small>' + esc(as ? c.n.as : c.en) + '</a></li>'; }).join('') + '</ul>';
    const all = s.chs.map((c, k) => { const col = COLORS[k % COLORS.length]; return '<h2 id="' + c.slug + '">' + (as ? bn(c.no) : c.no) + '. ' + esc(as ? c.n.as : c.en) + '</h2><div class="fs" style="--fc:' + col[0] + ';--fb:' + col[1] + '">' + groups(c.d, as, esc, k) + '</div>'; }).join('');
    emit(hub, { title, desc, ld: [crumbs([['Jonaki', '/'], ['Class ' + cls, '/class-' + cls + '/'], [h1, hub]]), learning(h1, hub, as, cls)],
      body: nav + (as ? 'গণিতৰ সূত্ৰ' : 'Maths formulas') + '</nav><div class="fh" style="--fc:#0b7a43"><p>SEBA · ' + esc(clsName) + ' · ' + med + '</p><h1>' + esc(h1) + '</h1><p>' + (as ? 'অধ্যায় বাছি লোৱা, নাইবা তললৈ গৈ সকলো সূত্ৰ একেলগে চোৱা।' : 'Open a chapter for its figure and solved example, or scroll down for every formula together.') + '</p></div><div class="fx">' + print(as) + sw + '</div>' + list + all +
        '<p>' + (as ? 'বৰ্তমানৰ পাঠ্যক্ৰমত বাদ পৰা বিষয় আছে নেকি শিক্ষকৰ পৰা নিশ্চিত হৈ লোৱা।' : 'Check the current syllabus for any removed topics. Jonaki AI is not run by any school board.') + '</p>' }, other, as, cls);
    (statics['class-' + cls] = statics['class-' + cls] || []).push({ url: hub, title: as ? clsName + ' গণিতৰ সূত্ৰ' : 'Class ' + cls + ' Maths formulas' }); pages++;
  }
  // chapter id -> formula page, for the link on the ordinary chapter pages
  const link = {}; for (const s of LISTS) for (const c of s.chs) link[s.id + '|' + c.no] = baseUrl(s.cls, s.as) + c.slug + '/';
  return { pages, link };
}
module.exports = { build, baseUrl };
