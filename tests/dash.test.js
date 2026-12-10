// Meri progress Dashboard: wired in, same sections as the prototype, sample data clearly labelled.
const fs = require('fs'), vm = require('vm');
let p = 0, f = 0; const t = (m, c) => { if (c) p++; else { f++; console.log('FAIL  ' + m); } };
const H = fs.readFileSync(__dirname + '/../public/index.html', 'utf8'), S = fs.readFileSync(__dirname + '/../public/sw.js', 'utf8'), src = fs.readFileSync(__dirname + '/../public/dash.js', 'utf8');
t('sidebar Meri progress opens the dashboard', /item\('dash','class','Meri progress'\)/.test(H) && /VIEW==='dash'\)body=window\.DASH/.test(H) && /src="\/dash\.js"/.test(H) && /'\/dash\.js'/.test(S));
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const now = new Date(), day = k => iso(new Date(now.getTime() - k * 864e5));
const run = (log, sum) => { const w = { MISSION: { log: () => log, summary: () => sum } }; vm.runInNewContext(src, Object.assign(w, { window: w, globalThis: w })); return w.DASH.viewHTML(); };
const e = run({}, { made: false });
t('empty: zeros, no sample numbers, tells to make a Mission', />0\/60</.test(e) && /0 \/ 7 din/.test(e) && /Mission abhi banaya nahi/.test(e) && !/Sample/.test(e) && !/Science, chapter 1|78%|82%/.test(e));
t('no AI Test / chapter sections of the old sample', !/AI Test<\/h2>|Chapter ki taiyari/.test(e));
const log = {}; log[day(0)] = 2; log[day(1)] = 4; log[day(2)] = 4; log[day(5)] = 4;
const d = run(log, { made: true, start: day(5), exam: iso(new Date(now.getTime() + 30 * 864e5)) });
t('real log: 30 min today, 3 full days in the week, streak 0 today unfinished then 2', />30\/60</.test(d) && /3 \/ 7 din/.test(d) && /Streak: 2 din/.test(d) && /&#10003; Video/.test(d));
t('plan: full days since start and days left', /3 din poore/.test(d) && /6 din mein se/.test(d) && /Exam mein 30 din baaki/.test(d));
t('no innerHTML in the page script', !/innerHTML/.test(src));
console.log(p + ' passed, ' + f + ' failed');
// Mission keeps a per-day log that survives a reload.
{
  const store = {}, hand = {}, ms = fs.readFileSync(__dirname + '/../public/mission.js', 'utf8');
  const w = { localStorage: { getItem: k => store[k] == null ? null : store[k], setItem: (k, v) => { store[k] = String(v); } }, USER: { uid: 'u9' }, draw() {}, document: { addEventListener: (n, fn) => { hand[n] = fn; } } };
  vm.runInNewContext(ms, Object.assign(w, { window: w, globalThis: w, document: w.document, localStorage: w.localStorage, USER: w.USER }));
  w.MISSION.viewHTML();
  const click = { target: { closest: () => ({ dataset: { ms: 'go' } }) } };
  hand.click(click); hand.click(click);
  const today = iso(new Date());
  t('two blocks are written to the log', JSON.parse(store['orbit.mission.log.u9'] || '{}')[today] === 2);
  const w2 = Object.assign({}, w, { document: { addEventListener() {} } });
  vm.runInNewContext(ms, Object.assign(w2, { window: w2, globalThis: w2, document: w2.document, localStorage: w.localStorage, USER: w.USER }));
  t('after a reload the log still says 2 blocks', w2.MISSION.log()[today] === 2);
  console.log(p + ' passed, ' + f + ' failed');
}
