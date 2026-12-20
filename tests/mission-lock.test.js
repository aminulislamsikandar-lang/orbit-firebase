// Mission lock: from the Mission time (7 PM) one of 3 blocks must be chosen, inside a fixed window (7 PM + the chosen hours).
// Esperto locks the app to its page, AI Test shows 5 AI MCQs on the Mission page, Mixed Activity lets the student use the app (online).
const fs = require('fs'), vm = require('vm');
let p = 0, f = 0; const t = (m, c) => { if (c) p++; else { f++; console.log('FAIL  ' + m); } };
const ms = fs.readFileSync(__dirname + '/../public/mission.js', 'utf8'), H = fs.readFileSync(__dirname + '/../public/index.html', 'utf8'), SW = fs.readFileSync(__dirname + '/../public/sw.js', 'utf8');
const mkDate = at => { let cur = at; const D = class extends Date { constructor(...a) { if (a.length) super(...a); else super(cur); } static now() { return cur; } }; D.set = v => { cur = v; }; return D; };
const at = (h, m, s) => new Date(2026, 11, 11, h, m || 0, s || 0).getTime();   // 11 Dec 2026
const COURSES = [{ id: 'c10-science', title: 'Class 10 Science', class: 10, subject: 'Science', chapters: Array.from({ length: 13 }, (_, i) => ({ no: i + 1, title: 'Chapter ' + (i + 1), ready: true })) }];
const ITEMS = () => Array.from({ length: 5 }, (_, i) => ({ q: 'Test question ' + (i + 1) + '?', o: ['Opt A' + i, 'Opt B' + i, 'Opt C' + i, 'Opt D' + i], a: i % 4, e: 'Reason ' + (i + 1) + '.' }));
// a fresh phone: its own storage, clock and fake server
function phone(o) {
  o = o || {}; const store = {}, calls = [], api = [];
  store['orbit.mission.u1'] = JSON.stringify({ uid: 'u1', exam: '2027-02-20', sub: ['Science', 'Maths'], time: '19:00', hours: o.hours || 1, made: true, start: '2026-12-10' });
  const D = mkDate(o.now || at(18, 0, 0));
  const w = { Date: D, localStorage: { getItem: k => store[k] == null ? null : store[k], setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } }, USER: { uid: 'u1' }, draw() {}, document: { addEventListener() {}, hidden: false }, navigator: { onLine: true }, orbitCourses: () => o.courses || COURSES, errMsg: e => e.message,
    go: v => calls.push(v) };
  if (!o.noApi) w.api = async (path, body) => { api.push({ path, body }); if (o.api) return o.api(path, body); return { items: ITEMS() }; };
  vm.runInNewContext(ms, Object.assign(w, { window: w, globalThis: w })); return { w, M: w.MISSION, D, store, calls, api };
}
const day = M => (M._tab('day'), M.viewHTML());
(async () => {
  // ---- before the Mission time ----
  let { w, M, D, store, calls, api } = phone();
  let h = day(M);
  t('before 7 PM: no start button, countdown shown with the window', !/data-ms="go"/.test(h) && /data-ms-start/.test(h) && /7:00 PM se pehle shuru nahi/.test(h) && /7:00 PM se 8:00 PM/.test(h));
  t('before 7 PM: no locked screen, navigation free', M._need() === false && M.guard('home') === true);
  M._start(0); await M._aitest(); t('before 7 PM: no block can be started', M._sess() === null && calls.length === 0 && api.length === 0);
  // ---- 7 PM: the window is open for 1 hour ----
  D.set(at(19, 0, 1));
  t('7 PM: locked screen is needed and every page is blocked', M._need() === true && M.guard('home') === false && M.guard('esperto') === false);
  t('7 PM: all three blocks fit in the hour (the last one thanks to the 1 minute of tap time)', M._fits(0) && M._fits(1) && M._fits(2));
  // Esperto: locked to its page for 15 minutes
  M._start(0);
  t('Esperto: opens the Esperto page, only that page is allowed', calls.join() === 'esperto' && M.guard('esperto') === true && M.guard('home') === false && M.guard('mission') === false);
  D.set(at(19, 0, 6)); M._tick(600); t('Esperto: still locked after 10 minutes', M._sess() && M._sess().blk === 0 && M.guard('home') === false);
  const w2 = phone(); Object.keys(store).forEach(k => { w2.store[k] = store[k]; });
  w2.D.set(at(19, 0, 7)); t('Esperto: a reload resumes the same block with its time', (r => r && r.blk === 0 && r.el === 600)(w2.M._sess()) && w2.M.guard('home') === false);
  M._tick(300); t('Esperto: block is done after 15 minutes', M._sess() === null && M._done().join() === '0' && JSON.parse(store['orbit.mission.log.u1'])['2026-12-11'] === 1);
  t('Esperto done: Mission page opens, locked screen asks for the next block', calls[calls.length - 1] === 'mission' && M._need() === true && M.guard('home') === false);
  M._start(0); t('a finished block cannot be started again', M._sess() === null);
  // ---- AI Test: 5 AI MCQs on the Mission page, question 1 at once ----
  const pr = M._aitest();
  t('AI Test: while the AI is working no block can start, nothing is locked yet', M._sess() === null && M.guard('home') === false);
  await pr;
  t('AI Test: asks the server for today\'s chapter (Science chapter 1), not the Mock test', api.length === 1 && api[0].path === '/api/mission/aitest' && JSON.stringify(api[0].body) === JSON.stringify({ course: 'c10-science', ch: 1, subject: 'Science', m: 0, l: 0 }) && !calls.includes('mock'));
  h = M.viewHTML(true);
  t('AI Test: question 1 of 5 is on the screen at once with 4 options and no Mission tabs', M._sess() && M._sess().blk === 1 && /AI Test/.test(h) && /Sawaal 1 \/ 5/.test(h) && /Test question 1\?/.test(h) && (h.match(/data-ms="atpick"/g) || []).length === 4 && !/data-ms="tab"/.test(h) && /Class 10 Science · Chapter 1/.test(h));
  t('AI Test: the Mission page is the only page allowed', M.guard('mission') === true && M.guard('esperto') === false && M.guard('home') === false && M.guard('mock') === false);
  M._aipick(1); h = M.viewHTML();   // question 1: the right option is A (index 0), so 1 is wrong
  t('AI Test: a wrong answer shows the right one, the reason and a next button; options are locked', /Galat\./.test(h) && /Reason 1\./.test(h) && /Opt A0 &#10003;/.test(h) && /Opt B0 &#10007;/.test(h) && /data-ms="atpick"[^>]*disabled/.test(h) && /data-ms="atnext">Agla sawaal/.test(h));
  M._aipick(2); t('AI Test: a second pick on the same question is ignored', M._ai().right === 0 && M._ai().pick === 1);
  M._ainext(); h = M.viewHTML(); t('AI Test: next shows question 2', /Sawaal 2 \/ 5/.test(h) && /Test question 2\?/.test(h) && M._ai().n === 1);
  M._ainext(); t('AI Test: next before answering does nothing', M._ai().n === 1);
  const wr = phone(); Object.keys(store).forEach(k => { wr.store[k] = store[k]; }); wr.D.set(at(19, 1, 0));
  t('AI Test: a reload keeps the question and the answers (no new AI call)', /Sawaal 2 \/ 5/.test(wr.M.viewHTML()) && wr.api.length === 0 && wr.M._sess().blk === 1);
  for (let i = 1; i < 5; i++) { M._aipick(ITEMS()[i].a); M._ainext(); }
  t('AI Test: after the 5th question the block is done at once (no waiting for 15 minutes)', M._sess() === null && M._done().join() === '0,1' && M._ai() === null);
  M._tab('day'); h = M.viewHTML(); t('AI Test: the Day card shows the score (4 right of 5) next to AI Test', /AI Test · 4\/5 sahi/.test(h));
  t('AI Test done: the Mission page opens and the locked screen asks for the last block', calls[calls.length - 1] === 'mission' && M._need() === true);
  // ---- Mixed Activity: free use, 30 minutes ----
  M._start(2);
  t('Mixed Activity: any page is allowed', M.guard('home') === true && M.guard('class') === true && M._sess().blk === 2);
  M._tick(1000); M._tick(700); t('Mixed Activity: not done at 28 minutes', M._sess() !== null && M._done().join() === '0,1');
  M._tick(100); t('Mixed Activity: done at 30 minutes, whole Mission complete', M._sess() === null && M._done().join() === '0,1,2' && M._need() === false && M.guard('home') === true);
  t('complete: Day page says the Mission is done', /Aaj ka Mission poora/.test(day(M)) && JSON.parse(store['orbit.mission.log.u1'])['2026-12-11'] === 3);

  // ---- the fixed window ----
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 44, 30) }));
  t('window: at 7:44:30 PM (15.5 min left) Esperto and AI Test fit, Mixed Activity (30 min) does not', M._fits(0) === true && M._fits(1) === true && M._fits(2) === false);
  M._start(2); t('window: a block that does not fit cannot be started', M._sess() === null);
  M._start(0); t('window: one that fits can', M._sess() && M._sess().blk === 0);
  D.set(at(19, 59, 40)); M._tick(1);
  t('window: still running at 7:59:40, still locked', M._sess() !== null && M.guard('home') === false);
  D.set(at(20, 0, 30)); M._tick(1);
  t('window: 30 seconds after 8:00 PM the block is still allowed to run (tap-time margin)', M._sess() !== null);
  D.set(at(20, 1, 5)); M._tick(1);
  t('window: more than a minute after 8:00 PM the unfinished block is stopped and does NOT count', M._sess() === null && M._done().join() === '' && M.guard('home') === true && M._need() === false && calls[calls.length - 1] === 'mission');
  h = day(M);
  t('after the window: no start button, no lock, the Day card says the time is over with the window and the tasks left', !/data-ms="go"/.test(h) && /Aaj ka Mission ka time \(7:00 PM se 8:00 PM\) nikal gaya\. 3 task reh gaye\./.test(h));
  M._start(0); await M._aitest(); t('after the window: nothing can be started any more', M._sess() === null && api.length === 0);
  ({ w, M, D, store, calls, api } = phone({ now: at(23, 20, 0) }));
  t('23:20 (the screenshot case): no locked screen, navigation is free, the Mission time is over', M._need() === false && M.guard('home') === true && /nikal gaya/.test(day(M)));
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 10, 0) }));
  M._start(0); D.set(at(19, 10, 5)); M._tick(900);
  t('window: at 7:10 only 50 minutes are left, so after Esperto the 30 minute block still fits', M._done().join() === '0' && M._fits(2) === true && M._fits(1) === true);
  D.set(at(19, 40, 0)); t('window: at 7:40 only 20 minutes left: AI Test fits, Mixed Activity does not', M._fits(1) === true && M._fits(2) === false);
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 50, 0) }));
  t('window: with nothing able to fit (10 minutes left) there is no locked screen', M._need() === false && M.guard('home') === true);
  ({ w, M, D, store, calls, api } = phone({ now: at(20, 30, 0), hours: 2 }));
  t('2 hours chosen: the window runs to 9:00 PM, at 8:30 PM everything is still open', M._need() === true && M._fits(2) === true && /Mission/.test(day(M)));
  D.set(at(21, 5, 0)); t('2 hours chosen: closed after 9:00 PM', M._need() === false && /7:00 PM se 9:00 PM\) nikal gaya/.test(day(M)));

  // ---- AI Test problems ----
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 0, 5), api: async () => { throw new Error('Aaj ke AI Test (3) ban chuke.'); } }));
  await M._aitest(); t('AI Test: a server error (daily limit) does not start the block, nothing is locked', M._sess() === null && /Aaj ke AI Test/.test(M._err()) && M._need() === true && !calls.includes('mission'));
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 0, 5), api: async () => ({ items: ITEMS().slice(0, 3) }) }));
  await M._aitest(); t('AI Test: fewer than 5 questions is refused, no block starts', M._sess() === null && /samajh nahi aaya/.test(M._err()));
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 0, 5), api: async () => ({ items: ITEMS().map((x, i) => i === 2 ? { ...x, o: ['a', 'b', 'c'] } : x) }) }));
  await M._aitest(); t('AI Test: a question with 3 options is refused', M._sess() === null && /samajh nahi aaya/.test(M._err()));
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 0, 5), noApi: true }));
  await M._aitest(); t('AI Test: no api on the screen -> message, no lock', M._sess() === null && /available nahi/.test(M._err()));
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 0, 5), courses: [{ id: 'c10-maths', title: 'Maths', class: 10, subject: 'Mathematics', chapters: [{ no: 1, title: 'Real Numbers', ready: true }] }] }));
  await M._aitest(); t('AI Test: no course for today\'s subject -> no AI call, a message, no lock', M._sess() === null && api.length === 0 && /ready nahi/.test(M._err()));
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 0, 5), courses: [{ id: 'c10-science', title: 'Class 10 Science', class: 10, subject: 'Science', chapters: [{ no: 1, title: 'Chapter 1', ready: false }, { no: 2, title: 'Chapter 2', ready: true }] }] }));
  await M._aitest(); t('AI Test: today\'s chapter has no notes yet -> the first chapter of the subject that has them is used', api.length === 1 && api[0].body.ch === 2 && M._sess() && M._sess().blk === 1);
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 0, 5) }));
  await M._aitest(); D.set(at(19, 0, 10)); M._tick(600); M._aipick(1); M._tick(300);
  t('AI Test: 15 minutes pass without finishing -> the block does NOT count, the test is dropped, the lock ends', M._sess() === null && M._done().join() === '' && M._ai() === null && M.guard('home') === false && M._need() === true);
  const before = api.length; await M._aitest(); t('AI Test: it can be tried again (a new test) while the window is open', M._sess() && M._sess().blk === 1 && api.length === before + 1);
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 0, 5) }));
  await M._aitest(); delete store['orbit.mission.aitest.u1']; M._tick(1);
  t('AI Test: if the saved test is lost the block is dropped (no one is stuck)', M._sess() === null);
  ({ w, M, D, store, calls, api } = phone({ now: at(19, 0, 5) }));
  await M._aitest(); M._tick(1); const wb = M._sess(); await M._aitest(); t('AI Test: pressing it again while it runs does nothing', api.length === 1 && M._sess().blk === 1 && wb.blk === 1);

  // ---- time does not run while the screen is hidden / phone offline ----
  {
    const x = phone({ now: at(19, 5, 0) });
    x.M._start(2); x.w.document.hidden = true; x.M._tick(600);
    t('screen hidden: the clock does not run', x.M._sess().el === 0);
    x.w.document.hidden = false; x.w.navigator.onLine = false; x.M._tick(600);
    t('offline: the clock does not run', x.M._sess().el === 0);
    x.w.navigator.onLine = true; x.M._tick(600);
    t('online and visible: the clock runs', x.M._sess().el === 600);
    x.D.set(new Date(2026, 11, 12, 0, 0, 1).getTime());   // next day: the old block is dropped, nothing is locked before 7 PM
    t('next day: old block dropped, no lock before 7 PM', x.M._sess() === null && x.M._need() === false);
  }
// Mission page: no Overview. A 3-icon fixed bar (Day, Weekly, Monthly) and a Core / Extra switch under the title.
// Meri progress page (viewHTML(true)): the 4-icon bar stays (Day, Weekly, Monthly, Overview) but it only shows the dashboard, never the mission blocks.
{
  const x4 = phone({ now: new Date(2026, 11, 12, 10, 0, 0).getTime() }), w4 = x4.w, M4 = x4.M;
  w4.DASH = { viewHTML: () => '<div data-dash>OVERVIEW-PAGE</div>', scopeHTML: s => '<div data-dash>CORE-' + s + '</div>' };
  w4.MEXTRA = Object.assign(w4.MEXTRA || {}, { summaryHTML: () => '<div>EXTRA-SUM</div>', progressHTML: s => '<div>EXTRA-' + s + '</div>' });
  const tabs = h => (h.match(/data-ms="tab" data-t="(\w+)"/g) || []).map(x => x.match(/data-t="(\w+)"/)[1]).join();
  const ptabs = h => (h.match(/data-ms="ptab" data-t="(\w+)"/g) || []).map(x => x.match(/data-t="(\w+)"/)[1]).join();
  const subs = h => (h.match(/data-ms="sub" data-k="(\w+)"/g) || []).map(x => x.match(/data-k="(\w+)"/)[1]).join();
  M4.enter();
  let h = M4.viewHTML();
  t('mission: opens on Day, the Overview page is gone', !/OVERVIEW-PAGE/.test(h) && /Day Mission/.test(h) && !/Overview/.test(h) && !/data-t="overview"/.test(h));
  t('mission: bottom bar has 3 icons in order Day, Weekly, Monthly, fixed to the bottom', tabs(h) === 'day,weekly,monthly' && ptabs(h) === '' && /<nav aria-label="Mission" style="position:fixed;[^"]*bottom:var\(--mbar,0px\)/.test(h));
  ['day', 'weekly', 'monthly'].forEach(x => {
    M4._tab(x); h = M4.viewHTML();
    t('mission: ' + x + ' page has the Core / Extra switch and the 3-icon bar with ' + x + ' current', subs(h) === 'core,extra' && tabs(h) === 'day,weekly,monthly' && new RegExp('data-t="' + x + '"[^>]*aria-current="page"').test(h) && !/Overview/.test(h));
    t('mission: ' + x + ' Core is current and shows the Mission', /data-k="core"[^>]*aria-current="page"/.test(h) && new RegExp({ day: 'Day Mission', weekly: 'Weekly Mission', monthly: 'Monthly Mission' }[x]).test(h));
  });
  M4._tab('day', 'extra'); h = M4.viewHTML();
  t('mission: Extra shows its own page, not the Core blocks', /Extra Mission/.test(h) && !/Aaj ka Mission/.test(h) && /data-k="extra"[^>]*aria-current="page"/.test(h));
  M4._tab('overview'); h = M4.viewHTML();
  t('mission: an unknown / old "overview" tab falls back to Day', /Day Mission/.test(h) && !/OVERVIEW-PAGE/.test(h));
  M4._tab('monthly'); M4.enter(); t('mission: opening Mission from the menu lands on Day', /Day Mission/.test(M4.viewHTML()));
  h = M4.viewHTML(true);
  t('progress: opens on Overview with the 4 icons Day, Weekly, Monthly, Overview (view only buttons)', /OVERVIEW-PAGE/.test(h) && /EXTRA-SUM/.test(h) && ptabs(h) === 'day,weekly,monthly,overview' && tabs(h) === '' && /data-t="overview"[^>]*aria-current="page"/.test(h) && /<nav aria-label="Meri progress" style="position:fixed;/.test(h));
  ['day', 'weekly', 'monthly'].forEach(x => {
    M4._ptab(x); h = M4.viewHTML(true);
    t('progress: ' + x + ' shows the Core and Extra dashboard only, no mission blocks or buttons', new RegExp('CORE-' + x).test(h) && new RegExp('EXTRA-' + x).test(h) && !/data-ms="(blk|go|sub|set)"/.test(h) && !/Mission shuru karo/.test(h) && !/data-mx=/.test(h) && ptabs(h) === 'day,weekly,monthly,overview' && new RegExp('data-t="' + x + '"[^>]*aria-current="page"').test(h));
  });
  M4._ptab('overview');
  M4._tab('weekly'); h = M4.viewHTML();
  t('progress tab does not change the Mission page tab', /Weekly Mission/.test(h));
}
// wiring
t('go() and Back are guarded by Mission', /function go\(v\)\{\n if\(kidOn\(\)\)return;[^\n]*\n if\(window\.MISSION&&MISSION\.guard&&!MISSION\.guard\(v\)\)return;/.test(H) && /MISSION\.guard\(\(e\.state&&e\.state\.view\)\|\|'home'\)/.test(H));
t('the phone tells which chapters have notes (ready) so Mission can pick one', /ready:!ch\.locked&&\(ch\.sections\|\|\[\]\)\.some\(s=>\(s\.questions\|\|\[\]\)\.length>0\)/.test(H));
t('service worker cache version bumped', Number((/orbit-shell-v(\d+)/.exec(SW) || [])[1]) >= 183);
t('no innerHTML in the Mission script', !/innerHTML/.test(ms));
t('the AI Test no longer opens the Mock test', !/g\.go\('mock'\)/.test(ms) && !/setSecs/.test(ms));
console.log(p + ' passed, ' + f + ' failed');
})();
