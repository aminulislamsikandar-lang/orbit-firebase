// Meri progress Dashboard: wired in, same sections as the prototype, sample data clearly labelled.
const fs = require('fs'), vm = require('vm');
let p = 0, f = 0; const t = (m, c) => { if (c) p++; else { f++; console.log('FAIL  ' + m); } };
const H = fs.readFileSync(__dirname + '/../public/index.html', 'utf8'), S = fs.readFileSync(__dirname + '/../public/sw.js', 'utf8'), src = fs.readFileSync(__dirname + '/../public/dash.js', 'utf8');
t('sidebar Meri progress opens the dashboard', /item\('dash','class','Meri progress'\)/.test(H) && /VIEW==='dash'\)body=window\.MISSION&&MISSION\.viewHTML\?MISSION\.viewHTML\(true\):\(window\.DASH/.test(H) && /src="\/dash\.js"/.test(H) && /'\/dash\.js'/.test(S));
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const now = new Date(), day = k => iso(new Date(now.getTime() - k * 864e5));
const run = (log, sum) => { const w = { MISSION: { log: () => log, summary: () => sum } }; vm.runInNewContext(src, Object.assign(w, { window: w, globalThis: w })); return w.DASH.viewHTML(); };
const e = run({}, { made: false });
t('empty: zeros, no sample numbers, tells to make a Mission', />0\/60</.test(e) && /0 \/ 7 din/.test(e) && /Mission abhi banaya nahi/.test(e) && !/Sample/.test(e) && !/Science, chapter 1|78%|82%/.test(e));
t('no AI Test / chapter sections of the old sample', !/AI Test<\/h2>|Chapter ki taiyari/.test(e));
const log = {}; log[day(0)] = 2; log[day(1)] = 3; log[day(2)] = 3; log[day(5)] = 3;
const d = run(log, { made: true, start: day(5), exam: iso(new Date(now.getTime() + 30 * 864e5)) });
const monK = (now.getDay() + 6) % 7, inWeek = [0, 1, 2, 5].filter(k => k <= monK && k !== 0).length;   // full days (1, 2, 5 days ago) that fall inside this Mon-Sun week
t('real log: 30 min today, full days counted Monday to Sunday, streak 2', />30\/60</.test(d) && new RegExp(inWeek + ' / 7 din').test(d) && /Streak: 2 din/.test(d) && /&#10003; AI Test/.test(d) && /Somvaar se Ravivaar/.test(d));
t('plan: full days since start and days left', /3 din poore/.test(d) && /6 din mein se/.test(d) && /Exam mein 30 din baaki/.test(d));
t('no innerHTML in the page script', !/innerHTML/.test(src));
console.log(p + ' passed, ' + f + ' failed');
// Mission keeps a per-day log that survives a reload (blocks now finish by time, see mission-lock.test.js).
{
  const store = {}, ms = fs.readFileSync(__dirname + '/../public/mission.js', 'utf8');
  // a fixed clock (11 Dec 2026, 12:00) inside a 11:00 - 14:00 Mission window, so the test does not depend on the time it runs
  const NOW = new Date(2026, 11, 11, 12, 0, 0).getTime(), FD = class extends Date { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } };
  store['orbit.mission.u9'] = JSON.stringify({ uid: 'u9', exam: '2027-02-20', sub: ['Science', 'Maths'], time: '11:00', hours: 3, made: true, start: '2026-12-10' });
  const mkw = () => { const w = { localStorage: { getItem: k => store[k] == null ? null : store[k], setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } }, USER: { uid: 'u9' }, Date: FD, draw() {}, document: { addEventListener() {} } }; vm.runInNewContext(ms, Object.assign(w, { window: w, globalThis: w })); return w; };
  const w = mkw(); (w.MISSION._tab('day'), w.MISSION.viewHTML());
  w.MISSION._start(0); w.MISSION._tick(900); w.MISSION._start(2); w.MISSION._tick(1800);
  const today = '2026-12-11';
  t('two blocks are written to the log', JSON.parse(store['orbit.mission.log.u9'] || '{}')[today] === 2);
  const w2 = mkw();
  t('after a reload the log still says 2 blocks', w2.MISSION.log()[today] === 2);
  console.log(p + ' passed, ' + f + ' failed');
}
// Day page: a countdown to tomorrow sits on the locked "Kal ka Mission" card and on the "starts tomorrow" card.
{
  const ms = fs.readFileSync(__dirname + '/../public/mission.js', 'utf8'), store = {};
  const tom = iso(new Date(Date.now() + 864e5)), far = iso(new Date(Date.now() + 40 * 864e5));
  store['orbit.mission.u7'] = JSON.stringify({ uid: 'u7', exam: far, sub: ['Science', 'Maths'], time: '19:00', hours: 1, made: true, start: tom });
  const w = { localStorage: { getItem: k => store[k] == null ? null : store[k], setItem() {} }, USER: { uid: 'u7' }, draw() {} };
  vm.runInNewContext(ms, Object.assign(w, { window: w, globalThis: w }));
  const h = (w.MISSION._tab('day'), w.MISSION.viewHTML());
  t('starts-tomorrow card has a timer', /Pehla Mission kal se shuru hoga[\s\S]*data-ms-timer>\d\d:\d\d:\d\d</.test(h));
  t('Kal ka Mission card lists the three Missions: Esperto 15, AI Test 15, Mixed Activity 30 (no Video / Audio)', ['Esperto', 'AI Test', 'Mixed Activity'].every(b => h.includes('>' + b + '<')) && !/Video/.test(h) && (h.match(/>15 min</g) || []).length === 2 && (h.match(/>30 min</g) || []).length === 1);
  t('Kal ka Mission card has a timer (HH:MM:SS)', /Kal ka Mission[\s\S]*Khulne mein <b data-ms-timer>\d\d:\d\d:\d\d</.test(h));
  store['orbit.mission.u7'] = JSON.stringify({ uid: 'u7', exam: far, sub: ['Science', 'Maths'], time: '19:00', hours: 1, made: true, start: iso(new Date(Date.now() - 864e5)) });
  const w3 = { localStorage: w.localStorage, USER: w.USER, draw() {} }; vm.runInNewContext(ms, Object.assign(w3, { window: w3, globalThis: w3 }));
  const h3 = (w3.MISSION._tab('day'), w3.MISSION.viewHTML());
  t('when today has a Mission, only the Kal card has the timer', (h3.match(/data-ms-timer/g) || []).length === 1);
  console.log(p + ' passed, ' + f + ' failed');
}
// The countdown ends at tomorrow's Mission time (here 19:00), not at midnight.
{
  const ms = fs.readFileSync(__dirname + '/../public/mission.js', 'utf8'), pad = n => String(n).padStart(2, '0');
  const ymd = x => x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate());
  const st = { 'orbit.mission.u8': JSON.stringify({ uid: 'u8', exam: ymd(new Date(Date.now() + 40 * 864e5)), sub: ['Science'], time: '19:00', hours: 1, made: true, start: ymd(new Date(Date.now() + 864e5)) }) };
  const w = { localStorage: { getItem: k => st[k] == null ? null : st[k], setItem() {} }, USER: { uid: 'u8' }, draw() {} };
  vm.runInNewContext(ms, Object.assign(w, { window: w, globalThis: w }));
  const m = (w.MISSION._tab('day'), w.MISSION.viewHTML()).match(/data-ms-timer>(\d+):(\d\d):(\d\d)</), n = new Date();
  const want = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 19, 0).getTime() - n.getTime()) / 1000), got = m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : -999;
  t('timer ends at tomorrow 7:00 PM (' + got + ' vs ' + want + ')', Math.abs(got - want) <= 2);
  console.log(p + ' passed, ' + f + ' failed');
}

// Tab badges: tick when Day is done (4 blocks), dot while it is open; Weekly/Monthly get a dot only on their day.
{
  const ms = fs.readFileSync(__dirname + '/../public/mission.js', 'utf8'), pad = n => String(n).padStart(2, '0');
  const ymd = x => x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate());
  const run = blocks => {
    const st = { 'orbit.mission.u5': JSON.stringify({ uid: 'u5', exam: ymd(new Date(Date.now() + 40 * 864e5)), sub: ['Science'], time: '19:00', hours: 1, made: true, start: ymd(new Date(Date.now() - 864e5)) }), 'orbit.mission.log.u5': JSON.stringify({ [ymd(new Date())]: blocks }) };
    const w = { localStorage: { getItem: k => st[k] == null ? null : st[k], setItem() {} }, USER: { uid: 'u5' }, draw() {} };
    vm.runInNewContext(ms, Object.assign(w, { window: w, globalThis: w })); return (w.MISSION._tab('day'), w.MISSION.viewHTML());
  };
  const tabBadge = (h, tb) => (h.match(new RegExp('data-t="' + tb + '" data-badge="(\\w*)"')) || [])[1];
  t('Day shows a dot while blocks are left', tabBadge(run(2), 'day') === 'dot');
  t('Day shows a tick at 3 blocks', tabBadge(run(3), 'day') === 'tick');
  const n = new Date(), sun = n.getDay() === 0, lastD = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate() === n.getDate();
  t('Weekly dot only on Sunday, Monthly dot only on the last day', tabBadge(run(0), 'weekly') === (sun ? 'dot' : '') && tabBadge(run(0), 'monthly') === (lastD ? 'dot' : ''));
  console.log(p + ' passed, ' + f + ' failed');
}
// Meri progress Day / Weekly / Monthly: dashboard only (Core half here, Extra half in MEXTRA.progressHTML), view only.
{
  const dsrc = fs.readFileSync(__dirname + '/../public/dash.js', 'utf8'), xsrc = fs.readFileSync(__dirname + '/../public/mextra.js', 'utf8');
  const log = {}; log[day(0)] = 3;
  const w = { MISSION: { log: () => log, summary: () => ({ made: false }) } };
  vm.runInNewContext(dsrc, Object.assign(w, { window: w, globalThis: w }));
  const dd = w.DASH.scopeHTML('day'), wk = w.DASH.scopeHTML('weekly'), mo = w.DASH.scopeHTML('monthly');
  t('progress Day: Core ring for today, no buttons', /Day Dashboard/.test(dd) && />60\/60</.test(dd) && />Core</.test(dd) && !/<button/.test(dd));
  t('progress Weekly: weekly goal and the last 7 days chart', /Weekly Dashboard/.test(wk) && /din poore/.test(wk) && /Pichhle 7 din/.test(wk) && !/<button/.test(wk));
  const dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  t('progress Monthly: this month calendar with every day of the month and the Core minutes', /Monthly Dashboard/.test(mo) && new RegExp('>' + dim + '</i>').test(mo) && /minute Core time is mahine/.test(mo) && /1 \/ \d+ din poore/.test(mo) && !/<button/.test(mo));
  t('progress: the full Overview is unchanged', /Pichhle 7 din/.test(w.DASH.viewHTML()) && /Mission ka safar/.test(w.DASH.viewHTML()));
  const store = {}, key = 'orbit.mission.extra.u3', ymd = iso(now);
  store[key] = JSON.stringify({ min: { [ymd]: 20 }, cur: {} });
  const xw = { localStorage: { getItem: k => store[k] == null ? null : store[k], setItem() {} }, USER: { uid: 'u3' } };
  vm.runInNewContext(xsrc, Object.assign(xw, { window: xw, globalThis: xw }));
  ['day', 'weekly', 'monthly'].forEach(s => { const h = xw.MEXTRA.progressHTML(s); t('progress Extra ' + s + ': minutes shown, no running mission, no buttons', />(Aaj|Is hafte|Is mahine): 20 min</.test(h) && /Abhi koi Extra Mission nahi/.test(h) && !/<button/.test(h) && !/data-mx=/.test(h)); });
  console.log(p + ' passed, ' + f + ' failed');
}
