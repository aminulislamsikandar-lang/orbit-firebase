// Shared look of every generated content page: same green top bar, dropdown menu, cream cards and black borders as the Jonaki landing page.
// Pure HTML + CSS (no script), because the content pages must stay JavaScript-free for crawlers.
const LOGO = '<svg viewBox="65 25 250 250" width="26" height="26" aria-hidden="true"><circle cx="190" cy="150" r="125" fill="#0B0D0E"/><rect x="112" y="90" width="156" height="102" rx="10" fill="none" stroke="#fff" stroke-width="10"/><path d="M90 208H290" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M186 122Q165 110 138 115V165Q165 160 186 172Z" fill="#2FBF5B"/><path d="M194 122Q215 110 242 115V165Q215 160 194 172Z" fill="#8A9096"/></svg>';
const GROUPS = [
  ['Notes', [['/class-10/', 'Class 10'], ['/class-9/', 'Class 9'], ['/class-8/', 'Class 8'], ['/class-7/', 'Class 7'], ['/class-6/', 'Class 6'], ['/learn/', 'All classes'], ['/notes/', 'Free notes']]],
  ['Books', [['--', 'ADRE books'], ['/adre-book-complete.html', 'Complete guide book'], ['/adre-book-maths.html', 'Maths guide book'], ['/adre-book-gk.html', 'GK guide book'], ['/police-si-book.html', 'Police SI guide book'], ['/adre-book-assamese.html', 'ADRE book in Assamese'], ['--', 'Previous year papers'], ['/assam-police-si-2025-pyq/', 'Assam Police SI 2025'], ['/assam-police-si-2020-pyq/', 'Assam Police SI 2020'], ['/assam-police-constable-cwt-2025-paper-2-pyq/', 'Constable 2025 Paper II'], ['/assam-police-constable-2020-set-1-pyq/', 'Constable 2020 Set 1'], ['/assam-police-constable-2020-set-2-pyq/', 'Constable 2020 Set 2'], ['/class-19/', 'ADRE and SSC practice'], ['--', 'Revision and practice'], ['/class-10/maths-formulas/', 'Class 10 Maths formulas'], ['/class-10/science-quick-revision/', 'Class 10 Science revision'], ['/class-10/science-practice-questions/', 'Class 10 Science practice'], ['/class-9/quick-revision/', 'Quick revision Class 9'], ['/class-8/quick-revision/', 'Quick revision Class 8'], ['/class-7/quick-revision/', 'Quick revision Class 7'], ['/class-6/quick-revision/', 'Quick revision Class 6']]],
  ['Boards', [['/seba-class-10-notes/', 'SEBA Class 10'], ['/learn/', 'All boards and classes']]],
  ['Govt exams', [['/exam-updates/adre-grade-3/', 'ADRE Grade III'], ['/exam-updates/adre-grade-4/', 'ADRE Grade IV'], ['/exam-updates/apsc-cce/', 'APSC CCE'], ['/exam-updates/assam-police-si/', 'Assam Police SI'], ['/exam-updates/assam-police-constable/', 'Assam Police Constable'], ['/exam-updates/assam-tet/', 'Assam TET'], ['/adre-book.html', 'ADRE guide book'], ['/class-19/', 'ADRE and SSC practice']]],
  ['Exam updates', [['/exam-updates/', 'Latest notices'], ['/exam-updates/hslc-class-10/', 'HSLC Class 10'], ['/exam-updates/hs-class-12/', 'HS Class 12'], ['/exam-updates/gauhati-university/', 'Gauhati University'], ['/exam-updates/dibrugarh-university/', 'Dibrugarh University']]],
  ['More', [['/about/', 'About'], ['/faq/', 'FAQ'], ['/contact/', 'Contact'], ['/privacy/', 'Privacy'], ['/terms/', 'Terms'], ['/refund/', 'Refund']]]
];
const links = l => l.map(x => x[0] === '--' ? '<p class="jh">' + x[1] + '</p>' : '<a href="' + x[0] + '">' + x[1] + '</a>').join('');
const HEADER = '<header class="jb"><a class="jl" href="/">' + LOGO + '<span>Jonaki AI</span></a><nav class="jn" aria-label="Main">' +
  GROUPS.map(g => '<div class="jd"><span class="jt" tabindex="0">' + g[0] + ' <i>&#9662;</i></span><div class="jm">' + links(g[1]) + '</div></div>').join('') + '</nav>' +
  '<details class="jx"><summary>Menu</summary><div class="jp">' + GROUPS.map(g => '<p class="jh">' + g[0] + '</p>' + links(g[1])).join('') + '</div></details>' +
  '<a class="jc" href="/">Open Jonaki AI</a></header>';
const FOOTER = '<footer class="jf"><p><a href="/">Jonaki AI</a> · <a href="/learn/">All classes and subjects</a> · <a href="/seba-class-10-notes/">SEBA Class 10 notes</a> · <a href="/notes/">Free notes</a></p><p>Free AI study helper for school students in Assam.</p><p><a href="/about/">About</a> · <a href="/faq/">FAQ</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="/refund/">Refunds</a> · <a href="/contact/">Contact</a></p></footer>';
const CSS = '@import url("https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700&family=Hind:wght@400;500;600&display=swap");' +
':root{color-scheme:light;--jg:#2dbe6f;--jc:#fdf4e1;--jk:#111;--jm:#6ee7b7;--jt:#4a4a42}' +
'html{background:var(--jc)}body.jv{margin:0;padding:0;max-width:none;background:var(--jc);color:var(--jk);font:17px/1.65 Hind,system-ui,sans-serif}' +
'.jv a{color:#0a7a45}.jv h1,.jv h2,.jv h3,.jv .jl,.jv .jt,.jv .jc,.jv .cta{font-family:"Baloo 2",Hind,system-ui,sans-serif}' +
'.jb{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;min-height:60px;padding:0 16px;background:var(--jg);border-bottom:3px solid var(--jk)}' +
'.jv .jl{display:flex;align-items:center;gap:8px;color:var(--jk);font-weight:700;font-size:21px;text-decoration:none}' +
'.jn{display:flex;gap:2px;margin:0 auto 0 8px}.jd{position:relative}' +
'.jt{display:block;padding:8px 10px;border-radius:12px;font-weight:700;font-size:15px;cursor:pointer;color:var(--jk);white-space:nowrap}.jt i{font-style:normal;font-size:11px}' +
'.jd:hover .jt,.jd:focus-within .jt{background:rgba(255,255,255,.45)}' +
'.jm{max-height:calc(100vh - 90px);overflow-y:auto;display:none;position:absolute;left:0;top:100%;min-width:200px;padding:6px;background:var(--jc);border:3px solid var(--jk);border-radius:14px;box-shadow:5px 5px 0 var(--jk)}' +
'.jm::before{content:"";position:absolute;left:0;right:0;top:-12px;height:12px}.jd:hover .jm,.jd:focus-within .jm{display:block}' +
'.jv .jm a,.jv .jp a{display:block;padding:8px 12px;border-radius:10px;color:var(--jk);font:600 15px "Baloo 2",Hind,sans-serif;text-decoration:none;white-space:nowrap}.jv .jm a:hover,.jv .jp a:hover,.jv .jm a:focus-visible,.jv .jp a:focus-visible{background:var(--jm);outline:0}' +
'.jv .jc{margin-left:auto;padding:7px 14px;border:2.5px solid var(--jk);border-radius:12px;background:var(--jc);color:var(--jk);font-weight:700;font-size:15px;text-decoration:none;box-shadow:3px 3px 0 var(--jk);white-space:nowrap}.jn+.jx+.jc{margin-left:0}' +
'.jx{display:none;margin-left:auto;position:relative}.jx summary{list-style:none;cursor:pointer;min-height:42px;display:flex;align-items:center;padding:0 14px;border:2.5px solid var(--jk);border-radius:12px;background:var(--jc);font:700 15px "Baloo 2",sans-serif;box-shadow:3px 3px 0 var(--jk)}.jx summary::-webkit-details-marker{display:none}' +
'.jp{position:fixed;left:8px;right:8px;top:70px;max-height:calc(100vh - 90px);overflow:auto;padding:10px;background:var(--jc);border:3px solid var(--jk);border-radius:16px;box-shadow:6px 6px 0 var(--jk)}.jh{margin:8px 12px 2px;font:700 12px "Baloo 2",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--jt)}' +
'.jv main,.jv .jw{display:block}.jw{max-width:860px;margin:0 auto;padding:22px 18px 40px}' +
'.jv nav.bc{font-size:.88rem;color:var(--jt);margin:0 0 10px}.jv nav.bc a{color:var(--jt)}' +
'.jv h1{font-size:clamp(1.6rem,4.6vw,2.3rem);line-height:1.2;margin:.2em 0 .5em}.jv h2{font-size:1.35rem;line-height:1.3;margin:1.6em 0 .5em;padding-bottom:6px;border-bottom:3px solid var(--jk)}' +
'.jv .cta{display:inline-block;margin:12px 0;padding:10px 18px;border:3px solid var(--jk);border-radius:14px;background:var(--jg);color:var(--jk);font-weight:700;text-decoration:none;box-shadow:4px 4px 0 var(--jk)}.jv .cta:hover{background:var(--jm)}' +
'.jv ul.jg,.jv .jw>ul,.jv .jw>ol{padding:0;list-style:none;display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}' +
'.jv .jw>ul>li,.jv .jw>ol>li{margin:0;padding:12px 14px;background:#fff;border:2.5px solid var(--jk);border-radius:14px;box-shadow:4px 4px 0 var(--jk)}' +
'.jv .jw>ul.xg>li{padding:0;background:none;border:0;box-shadow:none}.jv .jw>ul>li>a:first-child{font-weight:600}.jv .xu{background:#fff;border:2.5px solid var(--jk);box-shadow:4px 4px 0 var(--jk)}' +
'.jv .jw>ol{display:block}.jv .jw>ol>li{margin:0 0 14px}' +
'.jv .jw li p{margin:.3em 0}.jv .jw>p{max-width:70ch}' +
'.jv table{border-collapse:collapse;background:#fff}.jv td,.jv th{border:2px solid var(--jk);padding:6px 10px}' +
'.jv .sol{border-left:4px solid var(--jg);background:#f4fbf6;border-radius:0 12px 12px 0;padding:6px 12px;margin:.8em 0}.jv .sol .sl,.jv .sol .note{color:var(--jt)}' +
'.jv .ad small{color:var(--jt)}' +
'.jf{margin-top:24px;padding:22px 18px 30px;background:var(--jk);color:#e8e8e0;text-align:center;font-size:.92rem}.jf p{margin:.35em 0}.jv .jf a{color:var(--jm)}' +
'@media(max-width:820px){.jn{display:none}.jx{display:block}.jv .jc{display:none}.jb{padding:0 12px}}' +
// the exam-updates pages bring their own card classes (xcss): put them in the same theme
'.jv{--ac:#0a7a45;--cb:#fff;--ln:#111;--mut:#4a4a42}.jv .xc{border:2.5px solid var(--jk);border-radius:14px;box-shadow:4px 4px 0 var(--jk)}.jv a.xc:hover{background:var(--jm);border-color:var(--jk)}.jv .jw{max-width:1100px}';
module.exports = { HEADER, FOOTER, CSS, LOGO };
