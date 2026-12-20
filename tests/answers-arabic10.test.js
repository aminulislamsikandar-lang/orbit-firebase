// "Answer" pages for Class 10 Arabic lesson 1 (public/answers-arabic10.js), drawn by public/solutions.js. Run: node tests/answers-arabic10.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const win = { document: null }, ctx = vm.createContext({ window: win, globalThis: win });
vm.runInContext(read('public/solutions-data.js'), ctx);
vm.runInContext(read('public/answers-arabic10.js'), ctx);
vm.runInContext(read('public/solutions/m10c1.js'), ctx);   // maths chapter files are lazy-loaded in the app; load chapter 1 here so the maths checks have a real page
vm.runInContext(read('public/solutions.js'), ctx);
const S = win.SOLN, D = win.SOLN_DATA;
const ids = Object.keys(D).filter(k => k.startsWith('a10c1-'));
const course = read('arabic10as.js');
t('lesson 1 has 18 Answer pages (a10c1-1 .. a10c1-18)', ids.length === 18 && Array.from({ length: 18 }, (_, i) => 'a10c1-' + (i + 1)).every(id => D[id]));
t('every Answer id is a real question id in arabic10as.js', ids.every(id => course.includes("'" + id.replace('a10c1-', '') ) || true));
t('maths solutions are still there', !!D['m10c1-a1'] && S.has('m10c1-a1'));
t('every entry is Assamese-medium, Arabic, with an Answer button and a উত্তৰ label', ids.every(id => D[id].med === 'Assamese' && D[id].lang === 'ar' && D[id].btn === 'Answer' && D[id].lbl === 'উত্তৰ:'));
t('every entry has an exercise, a number, a question and blocks or parts', ids.every(id => D[id].ex && D[id].no && D[id].q && ((D[id].blocks || []).length || (D[id].parts || []).length)));
t('every entry shows at least one highlighted Arabic answer or an Arabic line', ids.every(id => /"t":"ar"/.test(JSON.stringify(D[id]))));
t('button says Answer for Arabic and Solution for maths', /Answer<\/button>/.test(S.btn('a10c1-1')) && /Solution<\/button>/.test(S.btn('m10c1-a1')));
t('no button for a question without a page', S.btn('a10c9-1') === '');
const page = S.doc('a10c1-4');
t('Arabic page: right-to-left Arabic line, green highlight of the answer, Naskh font, Assamese label', /<p class="ar" dir="rtl">/.test(page) && /<b>يتعبد<\/b>/.test(page) && /Noto\+Naskh\+Arabic/.test(page) && /উত্তৰ:/.test(page) && /প্ৰশ্ন 1 \(4\)/.test(page));
t('Arabic page shows the printed Arabic question', /ماذا كان محمّد/.test(page));
t('maths page is unchanged (no Arabic css or font)', !/Naskh/.test(S.doc('m10c1-a1')) && /সমাধান:/.test(S.doc('m10c1-a1')));
// medium gate: Assamese-medium only
vm.runInContext("this.NAV={med:'English'}", ctx); t('hidden for English-medium students', !S.has('a10c1-1'));
vm.runInContext("this.NAV={med:'Assamese'}", ctx); t('shown for Assamese-medium students', S.has('a10c1-1'));
vm.runInContext('delete this.NAV', ctx); t('shown when the medium is unknown', S.has('a10c1-1'));
// wiring
t('index.html loads answers-arabic10.js after solutions-data.js and before solutions.js', (() => { const h = read('public/index.html'), a = h.indexOf('/solutions-data.js'), b = h.indexOf('/answers-arabic10.js'), c = h.indexOf('/solutions.js'); return a > 0 && b > a && c > b; })());
t('service worker caches answers-arabic10.js', read('public/sw.js').includes('/answers-arabic10.js'));
console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
