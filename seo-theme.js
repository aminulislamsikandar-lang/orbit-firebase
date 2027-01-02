// Shared look of every generated content page: same green top bar, dropdown menu, cream cards and black borders as the Jonaki landing page.
// Pure HTML + CSS (no script), because the content pages must stay JavaScript-free for crawlers.
const LOGO = '<svg viewBox="65 25 250 250" width="26" height="26" aria-hidden="true"><circle cx="190" cy="150" r="125" fill="#0B0D0E"/><rect x="112" y="90" width="156" height="102" rx="10" fill="none" stroke="#fff" stroke-width="10"/><path d="M90 208H290" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M186 122Q165 110 138 115V165Q165 160 186 172Z" fill="#2FBF5B"/><path d="M194 122Q215 110 242 115V165Q215 160 194 172Z" fill="#8A9096"/></svg>';
const GROUPS = [
  ['Boards', [['/boards/', 'All boards'], ['/boards/seba/', 'SEBA'], ['/boards/ncert/', 'NCERT'], ['/boards/ajb/', 'AJB'], ['/boards/scert/', 'SCERT'], ['/seba-class-10-notes/', 'SEBA Class 10 notes']]],
  ['Govt exams', [['/govt-exams/', 'All govt exams'], ['/govt-exams/adre/', 'ADRE'], ['/govt-exams/assam-police-si/', 'Police SI'], ['/govt-exams/assam-police-constable/', 'Police Constable'], ['/exam-updates/adre-grade-3/', 'ADRE Grade III'], ['/exam-updates/adre-grade-4/', 'ADRE Grade IV'], ['/exam-updates/apsc-cce/', 'APSC CCE'], ['/exam-updates/assam-police-si/', 'Assam Police SI'], ['/exam-updates/assam-police-constable/', 'Assam Police Constable'], ['/exam-updates/assam-tet/', 'Assam TET'], ['/adre-book.html', 'ADRE guide book'], ['/class-19/', 'ADRE and SSC practice']]],
  ['Notes', [['/class-12/', 'Class 12'], ['/class-11/', 'Class 11'], ['/class-10/', 'Class 10'], ['/class-9/', 'Class 9'], ['/class-8/', 'Class 8'], ['/class-7/', 'Class 7'], ['/class-6/', 'Class 6'], ['/learn/', 'All classes'], ['/notes/', 'Free notes']]],
  ['Books', [['--', 'ADRE books'], ['/adre-book-complete.html', 'Complete guide book'], ['/adre-book-maths.html', 'Maths guide book'], ['/adre-book-gk.html', 'GK guide book'], ['/police-si-book.html', 'Police SI guide book'], ['/adre-book-assamese.html', 'ADRE book in Assamese'], ['--', 'Previous year papers'], ['/hslc-pyq/', 'HSLC Class 10 papers'], ['/assam-police-si-2025-pyq/', 'Assam Police SI 2025'], ['/assam-police-si-2020-pyq/', 'Assam Police SI 2020'], ['/assam-police-constable-cwt-2025-paper-2-pyq/', 'Constable 2025 Paper II'], ['/assam-police-constable-2020-set-1-pyq/', 'Constable 2020 Set 1'], ['/assam-police-constable-2020-set-2-pyq/', 'Constable 2020 Set 2'], ['/class-19/', 'ADRE and SSC practice'], ['--', 'Revision and practice'], ['/class-10/maths-formulas/', 'Class 10 Maths formulas'], ['/class-10/maths-formulas-assamese/', 'দশম শ্ৰেণী গণিতৰ সূত্ৰ'], ['/class-9/maths-formulas/', 'Class 9 Maths formulas'], ['/class-9/maths-formulas-assamese/', 'নৱম শ্ৰেণী গণিতৰ সূত্ৰ'], ['/class-10/science-quick-revision/', 'Class 10 Science revision'], ['/class-10/science-practice-questions/', 'Class 10 Science practice'], ['/class-9/quick-revision/', 'Quick revision Class 9'], ['/class-8/quick-revision/', 'Quick revision Class 8'], ['/class-7/quick-revision/', 'Quick revision Class 7'], ['/class-6/quick-revision/', 'Quick revision Class 6']]],
  ['Exam updates', [['/exam-updates/', 'Latest notices'], ['/exam-updates/hslc-class-10/', 'HSLC Class 10'], ['/exam-updates/hs-class-12/', 'HS Class 12'], ['/exam-updates/gauhati-university/', 'Gauhati University'], ['/exam-updates/dibrugarh-university/', 'Dibrugarh University']]],
  ['More', [['/about/', 'About'], ['/faq/', 'FAQ'], ['/contact/', 'Contact'], ['/privacy/', 'Privacy'], ['/terms/', 'Terms'], ['/refund/', 'Refund']]]
];
const links = l => l.map(x => x[0] === '--' ? '<p class="jh">' + x[1] + '</p>' : '<a href="' + x[0] + '">' + x[1] + '</a>').join('');
const ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
const SEARCH = '<form class="js" action="/search/" role="search"><input name="q" type="search" placeholder="Search class, subject, chapter, exam" aria-label="Search"><button aria-label="Search">' + ICON + '</button></form>';
const HEADER = '<header class="jb"><a class="jl" href="/">' + LOGO + '<span>Jonaki AI</span></a><nav class="jn" aria-label="Main">' +
  GROUPS.map(g => '<div class="jd"><span class="jt" tabindex="0">' + g[0] + ' <i>&#9662;</i></span><div class="jm">' + links(g[1]) + '</div></div>').join('') + '</nav>' +
  SEARCH + '<a class="jc" href="/">Open Jonaki AI</a>' +
  '<details class="jx"><summary>Menu</summary><div class="jp">' + GROUPS.map(g => '<p class="jh">' + g[0] + '</p>' + links(g[1])).join('') + '</div></details></header>' +
  '<nav class="jq" aria-label="Quick links"><a href="/boards/seba/">SEBA</a><a href="/boards/ncert/">NCERT</a><a href="/boards/ajb/">AJB</a><a href="/boards/scert/">SCERT</a><a href="/govt-exams/adre/">ADRE</a><a href="/govt-exams/assam-police-si/">Police SI</a><a href="/exam-updates/">Exam updates</a><a href="/notes/">Free notes</a></nav>';
const col = (t, l) => '<div><p class="jh">' + t + '</p>' + l.map(x => '<a href="' + x[0] + '">' + x[1] + '</a>').join('') + '</div>';
const FOOTER = '<footer class="jf"><div class="jg4">' +
  col('Boards', [['/boards/seba/', 'SEBA'], ['/boards/ncert/', 'NCERT'], ['/boards/ajb/', 'AJB'], ['/boards/scert/', 'SCERT'], ['/learn/', 'All classes and subjects']]) +
  col('Govt exams', [['/govt-exams/adre/', 'ADRE'], ['/govt-exams/assam-police-si/', 'Assam Police SI'], ['/govt-exams/assam-police-constable/', 'Police Constable'], ['/exam-updates/', 'Exam updates']]) +
  col('Study', [['/seba-class-10-notes/', 'SEBA Class 10 notes'], ['/notes/', 'Free notes'], ['/videos-and-labs/', 'Videos and labs'], ['/search/', 'Search']]) +
  col('Jonaki AI', [['/about/', 'About'], ['/faq/', 'FAQ'], ['/contact/', 'Contact'], ['/privacy/', 'Privacy'], ['/terms/', 'Terms'], ['/refund/', 'Refunds']]) +
  '</div><p class="jz">Free study helper for students in Assam. Jonaki is independent and is not run by any school board.</p></footer>';
const CSS = '@import url("https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700&family=Hind:wght@400;500;600&display=swap");' +
':root{color-scheme:light;--jg:#0b7a43;--jg2:#e7f6ee;--jc:#f5f7f6;--jk:#14201a;--jt:#56645d;--jl:#dbe3df}' +
'html{background:var(--jc);-webkit-text-size-adjust:100%}body.jv{margin:0;padding:0;max-width:none;background:var(--jc);color:var(--jk);font:17px/1.65 Hind,system-ui,sans-serif}' +
'.jv a{color:var(--jg)}.jv h1,.jv h2,.jv h3,.jv .jl,.jv .jt,.jv .jc,.jv .cta{font-family:"Baloo 2",Hind,system-ui,sans-serif}' +
'.jb{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;min-height:60px;padding:0 16px;background:#fff;border-bottom:1px solid var(--jl)}' +
'.jv .jl{display:flex;align-items:center;gap:8px;color:var(--jk);font-weight:700;font-size:20px;text-decoration:none;white-space:nowrap}' +
'.jn{display:flex;margin-left:6px}.jd{position:relative}' +
'.jt{display:block;padding:8px 9px;border-radius:8px;font-weight:600;font-size:15px;cursor:pointer;color:var(--jk);white-space:nowrap}.jt i{font-style:normal;font-size:11px;color:var(--jt)}' +
'.jd:hover .jt,.jd:focus-within .jt{background:var(--jg2)}' +
'.jm{max-height:calc(100vh - 90px);overflow-y:auto;display:none;position:absolute;left:0;top:100%;min-width:210px;padding:6px;background:#fff;border:1px solid var(--jl);border-radius:12px;box-shadow:0 12px 28px rgba(10,40,25,.14)}' +
'.jm::before{content:"";position:absolute;left:0;right:0;top:-12px;height:12px}.jd:hover .jm,.jd:focus-within .jm{display:block}' +
'.jv .jm a,.jv .jp a{display:block;padding:8px 12px;border-radius:8px;color:var(--jk);font:500 15px Hind,sans-serif;text-decoration:none;white-space:nowrap}.jv .jm a:hover,.jv .jp a:hover,.jv .jm a:focus-visible,.jv .jp a:focus-visible{background:var(--jg2);outline:0}' +
'.jv .js{display:flex;flex:1;min-width:0;max-width:340px;margin:0 0 0 auto;border:1px solid var(--jl);border-radius:10px;background:var(--jc);overflow:hidden}' +
'.js input{flex:1;min-width:0;border:0;background:transparent;padding:9px 12px;font:15px Hind,sans-serif;color:var(--jk)}.js button{border:0;background:var(--jg);color:#fff;padding:0 12px;cursor:pointer;display:flex;align-items:center}.js:focus-within{border-color:var(--jg)}' +
'.jv .jc{padding:7px 14px;border-radius:10px;background:var(--jg);color:#fff;font-weight:700;font-size:15px;text-decoration:none;white-space:nowrap}' +
'.jx{display:none;position:relative}.jx summary{list-style:none;cursor:pointer;min-height:40px;display:flex;align-items:center;padding:0 12px;border:1px solid var(--jl);border-radius:10px;font:600 15px "Baloo 2",sans-serif}.jx summary::-webkit-details-marker{display:none}' +
'.jp{position:fixed;left:8px;right:8px;top:68px;max-height:calc(100vh - 90px);overflow:auto;padding:10px;background:#fff;border:1px solid var(--jl);border-radius:14px;box-shadow:0 16px 40px rgba(10,40,25,.2)}.jh{margin:10px 12px 4px;font:700 12px "Baloo 2",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--jt)}' +
'.jv .jq{display:flex;gap:8px;overflow-x:auto;padding:8px 16px;margin:0;background:#fff;border-bottom:1px solid var(--jl);scrollbar-width:none}.jq::-webkit-scrollbar{display:none}' +
'.jv .jq a{flex:none;padding:4px 14px;border:1px solid var(--jl);border-radius:99px;background:#fff;color:var(--jk);font-size:14px;font-weight:600;text-decoration:none}.jv .jq a:hover{background:var(--jg2);border-color:var(--jg)}' +
'.jv main,.jv .jw{display:block}.jw{max-width:860px;margin:0 auto;padding:18px 16px 44px}' +
'.jv nav.bc{font-size:.88rem;color:var(--jt);margin:0 0 8px}.jv nav.bc a{color:var(--jt)}' +
'.jv h1{font-size:clamp(1.55rem,4.4vw,2.1rem);line-height:1.22;margin:.2em 0 .4em}.jv h2{font-size:1.25rem;line-height:1.3;margin:1.5em 0 .6em}' +
'.jv .cta{display:inline-block;margin:12px 0;padding:10px 18px;border-radius:10px;background:var(--jg);color:#fff;font-weight:700;text-decoration:none}.jv .cta:hover{background:#09683a}' +
'.jv ul.jg,.jv .jw>ul,.jv .jw>ol{padding:0;list-style:none;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}' +
'.jv .jw>ul>li,.jv .jw>ol>li{margin:0;padding:12px 14px;background:#fff;border:1px solid var(--jl);border-radius:12px}' +
'.jv .jw>ul.xg>li{padding:0;background:none;border:0}.jv .jw>ul>li>a:first-child{font-weight:600}.jv .xu{background:#fff;border:1px solid var(--jl)}' +
'.jv .jw>ol{display:block}.jv .jw>ol>li{margin:0 0 12px}' +
'.jv .jw li p{margin:.3em 0}.jv .jw>p{max-width:70ch}' +
'.jv table{border-collapse:collapse;background:#fff}.jv td,.jv th{border:1px solid #b9c6c0;padding:6px 10px}' +
'.jv .sol{border-left:4px solid var(--jg);background:var(--jg2);border-radius:0 10px 10px 0;padding:6px 12px;margin:.8em 0}.jv .sol .sl,.jv .sol .note{color:var(--jt)}' +
'.jv .ad small{color:var(--jt)}' +
'.jpn{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin:24px 0 12px}.jv .jpn a{display:block;padding:10px 14px;background:#fff;border:1px solid var(--jl);border-radius:12px;color:var(--jk);font-weight:600;line-height:1.4;text-decoration:none}.jv .jpn a:hover{background:var(--jg2);border-color:var(--jg)}.jpn small{display:block;color:var(--jg);font-weight:700}.jpn .jnx{text-align:right}' +
// portal pages (boards, govt exams, search)
'.jv .pl{color:var(--jt);margin:0 0 12px}.pg{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));margin:0 0 8px}' +
'.jv .pt,.jv .ps{display:flex;flex-direction:column;justify-content:center;gap:2px;min-height:64px;padding:10px 14px;border-radius:12px;line-height:1.35}' +
'.jv .pt{background:#fff;border:1px solid var(--jl);border-left:4px solid var(--jg);color:var(--jk);text-decoration:none}.jv a.pt:hover{background:var(--jg2);border-color:var(--jg)}' +
'.pt strong{font:700 17px "Baloo 2",Hind,sans-serif}.pt strong i{font-style:normal;font-weight:600;font-size:14px;color:var(--jt);margin-left:6px}.pt span{font-size:13.5px;color:var(--jt)}' +
'.ps{border:1px dashed #b9c6c0;color:var(--jt);font-weight:600}.ps em{font-style:normal;font-size:12px;font-weight:700;letter-spacing:.04em;color:#8a5a00}' +
'.jv .pc h2{margin-top:1.4em;scroll-margin-top:72px}.jv .pc h3{font-size:1.05rem;margin:1em 0 .5em;scroll-margin-top:72px}.pc,.pc h3{scroll-margin-top:72px}' +
'.jv .pj,.jv .pm{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px;max-width:none}.pj a,.pm a,.pm b{padding:5px 14px;border:1px solid var(--jl);border-radius:99px;background:#fff;font-size:14px;font-weight:600;text-decoration:none}.jv .pm b{background:var(--jg);border-color:var(--jg);color:#fff}' +
'.jv .pf{display:flex;gap:8px;margin:0 0 14px}.pf input{flex:1;min-width:0;padding:12px 14px;border:1px solid #b9c6c0;border-radius:10px;font:16px Hind,sans-serif}.pf button{padding:0 18px;border:0;border-radius:10px;background:var(--jg);color:#fff;font:700 15px "Baloo 2",sans-serif}' +
'.jf{margin-top:24px;padding:26px 18px 30px;background:#10261b;color:#cfded6;font-size:.95rem}.jg4{max-width:860px;margin:0 auto;display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(160px,1fr))}.jf .jh{margin:0 0 6px;color:#8fb3a0}.jv .jf a{display:block;padding:3px 0;color:#eaf3ee;text-decoration:none}.jv .jf a:hover{text-decoration:underline}.jf .jz{max-width:860px;margin:18px auto 0;font-size:.85rem;color:#8fb3a0}' +
'@media(max-width:1100px){.jn{display:none}.jx{display:block}.jv .jc{display:none}}' +
'@media(max-width:560px){.jb{padding:0 10px;gap:8px}.jv .jl span{display:none}.js input{font-size:14px}.pg{grid-template-columns:repeat(2,minmax(0,1fr))}.jv .pt,.jv .ps{padding:9px 10px}.pt strong{font-size:16px}}' +
// the exam-updates pages bring their own card classes (xcss): put them in the same theme
'.jv{--ac:#0b7a43;--cb:#fff;--ln:#dbe3df;--mut:#56645d}.jv .xc{border:1px solid var(--jl);border-radius:12px}.jv a.xc:hover{background:var(--jg2);border-color:var(--jg)}.jv .jw{max-width:980px}';
module.exports = { HEADER, FOOTER, CSS, LOGO };
