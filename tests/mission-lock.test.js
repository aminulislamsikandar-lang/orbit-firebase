// Mission lock: from the Mission time (7 PM) one of 3 blocks must be chosen; Esperto / AI Test lock the app to one page, Mixed Activity does not.
const fs = require('fs'), vm = require('vm');
let p = 0, f = 0; const t = (m, c) => { if (c) p++; else { f++; console.log('FAIL  ' + m); } };
const ms = fs.readFileSync(__dirname + '/../public/mission.js', 'utf8'), H = fs.readFileSync(__dirname + '/../public/index.html', 'utf8'), EX = fs.readFileSync(__dirname + '/../public/exam.js', 'utf8'), SW = fs.readFileSync(__dirname + '/../public/sw.js', 'utf8');
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const mkDate = at => { let cur = at; const D = class extends Date { constructor(...a) { if (a.length) super(...a); else super(cur); } static now() { return cur; } }; D.set = v => { cur = v; }; return D; };
const base = new Date(2026, 11, 11, 18, 0, 0).getTime();   // 11 Dec 2026, 6:00 PM
const store = {};
store['orbit.mission.u1'] = JSON.stringify({ uid: 'u1', exam: '2027-02-20', sub: ['Science', 'Maths'], time: '19:00', hours: 1, made: true, start: '2026-12-10' });
const mk = D => {
  const calls = [], secs = [];
  const w = { Date: D, localStorage: { getItem: k => store[k] == null ? null : store[k], setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } }, USER: { uid: 'u1' }, draw() {}, document: { addEventListener() {} }, go: v => calls.push(v), EXAM: { setSecs: v => secs.push(v) } };
  vm.runInNewContext(ms, Object.assign(w, { window: w, globalThis: w })); w._calls = calls; w._secs = secs; return w;
};
const D = mkDate(base), w = mk(D), M = w.MISSION;
// 6 PM: nothing is locked, no start button, a countdown instead
let h = M.viewHTML();
t('before 7 PM: no start button, countdown shown', !/data-ms="go"/.test(h) && /data-ms-start/.test(h) && /7:00 PM se pehle shuru nahi/.test(h));
t('before 7 PM: no locked screen, navigation free', M._need() === false && M.guard('home') === true);
M._start(0); t('before 7 PM: a block cannot be started', M._sess() === null && w._calls.length === 0);
// 7 PM: locked screen
D.set(new Date(2026, 11, 11, 19, 0, 1).getTime());
t('7 PM: locked screen is needed and every page is blocked', M._need() === true && M.guard('home') === false && M.guard('esperto') === false);
// Esperto: locked to its page for 15 minutes
M._start(0);
t('Esperto: opens the Esperto page, only that page is allowed', w._calls.join() === 'esperto' && M.guard('esperto') === true && M.guard('home') === false && M.guard('mock') === false);
D.set(new Date(2026, 11, 11, 19, 0, 6).getTime()); M._tick(600); t('Esperto: still locked after 10 minutes', M._sess() && M._sess().blk === 0 && M.guard('home') === false);
const w2 = mk(D);   // reload in the middle of the block
t('Esperto: reload resumes the same block with its time', w2.MISSION._sess() && w2.MISSION._sess().blk === 0 && w2.MISSION._sess().el === 600 && w2.MISSION.guard('home') === false);
M._tick(300); t('Esperto: block is done after 15 minutes', M._sess() === null && M._done().join() === '0' && JSON.parse(store['orbit.mission.log.u1'])['2026-12-11'] === 1);
t('Esperto done: Mission page opens, locked screen asks for the next block', w._calls[w._calls.length - 1] === 'mission' && M._need() === true && M.guard('home') === false);
M._start(0); t('a finished block cannot be started again', M._sess() === null);
// AI Test: locked to the Mock test, 15 minute clock
M._start(1);
t('AI Test: Mock test page only, mock clock set to what is left', w._calls[w._calls.length - 1] === 'mock' && M.guard('mock') === true && M.guard('esperto') === false && typeof w._secs[0] === 'function' && w._secs[0]() === 900);
M._tick(900); t('AI Test: done after 15 minutes', M._done().join() === '0,1' && w._secs[w._secs.length - 1] === 0);
// Mixed Activity: free use, 30 minutes
M._start(2);
t('Mixed Activity: any page is allowed', M.guard('home') === true && M.guard('class') === true && M._sess().blk === 2);
M._tick(1000); M._tick(700); t('Mixed Activity: not done at 28 minutes', M._sess() !== null && M._done().join() === '0,1');
M._tick(100); t('Mixed Activity: done at 30 minutes, whole Mission complete', M._sess() === null && M._done().join() === '0,1,2' && M._need() === false && M.guard('home') === true);
t('complete: Day page says the Mission is done', /Aaj ka Mission poora/.test(M.viewHTML()) && JSON.parse(store['orbit.mission.log.u1'])['2026-12-11'] === 3);
// time does not run while the screen is hidden / phone offline
{
  const store2 = {}; store2['orbit.mission.u3'] = store['orbit.mission.u1'].replace('u1', 'u3');
  const D3 = mkDate(new Date(2026, 11, 11, 19, 5, 0).getTime());
  const w3 = { Date: D3, localStorage: { getItem: k => store2[k] == null ? null : store2[k], setItem: (k, v) => { store2[k] = String(v); }, removeItem: k => { delete store2[k]; } }, USER: { uid: 'u3' }, draw() {}, go() {}, document: { addEventListener() {}, hidden: true }, navigator: { onLine: true } };
  vm.runInNewContext(ms, Object.assign(w3, { window: w3, globalThis: w3 }));
  w3.MISSION._start(2); w3.MISSION._tick(600);
  t('screen hidden: the clock does not run', w3.MISSION._sess().el === 0);
  w3.document.hidden = false; w3.navigator.onLine = false; w3.MISSION._tick(600);
  t('offline: the clock does not run', w3.MISSION._sess().el === 0);
  w3.navigator.onLine = true; w3.MISSION._tick(600);
  t('online and visible: the clock runs', w3.MISSION._sess().el === 600);
  D3.set(new Date(2026, 12, 12, 0, 0, 1).getTime());   // next day: the old block is dropped, nothing is locked before 7 PM
  t('next day: old block dropped, no lock before 7 PM', w3.MISSION._sess() === null && w3.MISSION._need() === false);
}
// wiring
t('go() and Back are guarded by Mission', /function go\(v\)\{\n if\(kidOn\(\)\)return;[^\n]*\n if\(window\.MISSION&&MISSION\.guard&&!MISSION\.guard\(v\)\)return;/.test(H) && /MISSION\.guard\(\(e\.state&&e\.state\.view\)\|\|'home'\)/.test(H));
t('Mock test length can be set (default unchanged)', /setSecs\(v\)/.test(EX) && /MOCK_SECS = 1200/.test(EX) && /endsAt: Date\.now\(\) \+ secsNow\(\) \* 1000/.test(EX));
t('service worker cache version bumped', /orbit-shell-v17[3456789]/.test(SW));
t('no innerHTML in the Mission script', !/innerHTML/.test(ms));
console.log(p + ' passed, ' + f + ' failed');
