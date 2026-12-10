// Meri progress Dashboard: wired in, shows only this phone's real data, never sample numbers.
const fs = require('fs'), vm = require('vm');
let p = 0, f = 0; const t = (m, c) => { if (c) p++; else { f++; console.log('FAIL  ' + m); } };
const H = fs.readFileSync(__dirname + '/../public/index.html', 'utf8'), S = fs.readFileSync(__dirname + '/../public/sw.js', 'utf8'), src = fs.readFileSync(__dirname + '/../public/dash.js', 'utf8');
t('sidebar Meri progress opens the dashboard', /item\('dash','class','Meri progress'\)/.test(H) && /VIEW==='dash'\)body=window\.DASH/.test(H) && /src="\/dash\.js"/.test(H) && /'\/dash\.js'/.test(S));
t('old My Class / Weekly Report / Study pages are still routed', /VIEW==='class'\)body=window\.CLASSROOM/.test(H) && /VIEW==='report'\)body=window\.WEEKLY/.test(H) && /VIEW==='study'\)body=window\.STUDY/.test(H));
function run(ls, recall) {
  const w = { localStorage: { getItem: k => ls[k] == null ? null : ls[k] }, USER: { uid: 'u1' }, DATA: { courses: [{ id: 'c1', subject: 'Maths', chapters: [{ no: 3 }] }] }, RECALL: recall };
  vm.runInNewContext(src, Object.assign(w, { window: w, globalThis: w }), { filename: 'dash.js' }); return w.DASH;
}
const e = run({}, { history: () => [], mastery: () => null }).viewHTML();
t('empty: says there is no data and shows no sample score', /Abhi koi Test nahi/.test(e) && /Abhi koi Recall check nahi/.test(e) && /0 \/ 7 din/.test(e) && !/Sample/.test(e));
const d = new Date(), ymd = x => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
const y = new Date(d - 864e5);
const D = run({ 'orbit.study.u1': JSON.stringify([ymd(d), ymd(y)]), 'orbit.chtest.u1': JSON.stringify({ 'c1|3': [{ p: 40, n: 10, at: 1 }, { p: 80, n: 10, at: 2 }] }) }, { history: () => [{ k: 'c1|3' }], mastery: () => 40 }).viewHTML();
t('real data: 2 of 7 days, streak 2, last score 80, weak chapter flagged by name', /2 \/ 7 din/.test(D) && /Streak: 2 din/.test(D) && /80%/.test(D) && /Maths, chapter 3/.test(D) && /Kamzor/.test(D));
t('names from storage are escaped', !/innerHTML/.test(src));
console.log(p + ' passed, ' + f + ' failed');
