// Mission Extra, phone side (public/mextra.js): form, AI mission, tasks, MCQ flow, Extra minutes, saved state. Core is never touched.
// Run: node tests/mextra.test.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'mextra.js'), 'utf8');
let p = 0, f = 0; const t = (m, c) => { if (c) p++; else { f++; console.log('FAIL  ' + m); } };
const mkDate = at => class extends Date { constructor(...a) { if (a.length) super(...a); else super(at); } static now() { return at; } };
const FRI = new Date(2026, 11, 11, 20, 0, 0).getTime();   // Friday 11 Dec 2026
const COURSES = [{ id: 'c10-science', title: 'Class 10 Science', class: 10, subject: 'Science', chapters: [{ no: 1, title: 'Chemical Reactions' }, { no: 2, title: 'Acids <b>Bases</b>' }] }, { id: 'c10-maths', title: 'Class 10 Maths', class: 10, subject: 'Mathematics', chapters: [{ no: 1, title: 'Real Numbers' }] }];
const MCQ = (n, a) => ({ q: 'Question number ' + n + '?', o: ['Opt A' + n, 'Opt B' + n, 'Opt C' + n, 'Opt D' + n], a: a == null ? 1 : a, e: 'Because of reason ' + n + '.' });
const MISSION = (scope, over) => Object.assign({ v: 1, scope, minutes: scope === 'day' ? 30 : 45, kind: 'mixed', title: 'Extra: Chemical Reactions', tasks: [{ type: 'revise', mins: 15, title: 'Padho', text: 'Notes dobara padho aur dhyan do.' }, { type: 'mcq', mins: scope === 'day' ? 15 : 30, title: 'Sawaal', text: 'Jawab chuno.', items: [MCQ(1), MCQ(2, 0)] }] }, over || {});
function mk(store, o) {
  o = o || {};
  const calls = [], handlers = {}, w = {
    Date: mkDate(o.now || FRI), USER: { uid: 'u1' }, draws: 0, draw() { w.draws++; }, orbitCourses: () => o.courses || COURSES,
    localStorage: { getItem: k => store[k] == null ? null : store[k], setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    document: { addEventListener: (ev, fn) => { handlers[ev] = fn; } }, errMsg: e => e.message, _calls: calls, _h: handlers, _store: store
  };
  if (!o.noApi) w.api = async (path, body) => { calls.push({ path, body }); if (o.api) return o.api(path, body, calls.length); return { mission: MISSION(body.scope) }; };
  vm.runInNewContext(src, Object.assign(w, { window: w, globalThis: w })); return w;
}
const KEY = 'orbit.mission.extra.u1';
(async () => {
  // ---- screens ----
  let s = {}, w = mk(s, { noApi: true }), M = w.MEXTRA;
  t('no api on this screen: a plain message, no form', /abhi is screen par available nahi/.test(M.viewHTML('day')) && !/data-mx="gen"/.test(M.viewHTML('day')));
  w = mk({}, { courses: [] }); t('no course yet: asks to pick a course first', /Pehle apna course chuno/.test(w.MEXTRA.viewHTML('day')) && !/data-mx="gen"/.test(w.MEXTRA.viewHTML('day')));
  s = {}; w = mk(s); M = w.MEXTRA; let h = M.viewHTML('day');
  t('form: subject and chapter selects with the student\'s courses and chapters', /<select data-mx="course"/.test(h) && /Class 10 Science/.test(h) && /Class 10 Maths/.test(h) && /<select data-mx="ch"/.test(h) && /Chemical Reactions/.test(h) && !/Real Numbers/.test(h));
  t('form: Day minutes 10/15/20/30, 15 is pressed', [10, 15, 20, 30].every(m => h.includes('data-v="' + m + '"')) && /data-mx="min" data-v="15"[^>]*aria-pressed="true"/.test(h) && !h.includes('data-v="45"'));
  t('form: Weekly 30/45/60 (45 pressed) and Monthly 60/90/120 (90 pressed)', (x => [30, 45, 60].every(m => x.includes('data-v="' + m + '"')) && /data-v="45"[^>]*aria-pressed="true"/.test(x))(M.viewHTML('weekly')) && (x => [60, 90, 120].every(m => x.includes('data-v="' + m + '"')) && /data-v="90"[^>]*aria-pressed="true"/.test(x))(M.viewHTML('monthly')));
  t('form: four task kinds, Mixed pressed, optional note box limited to 200 characters', ['mixed', 'mcq', 'revise', 'write'].every(k => h.includes('data-mx="kind" data-v="' + k + '"')) && /data-v="mixed"[^>]*aria-pressed="true"/.test(h) && /<textarea data-mx="ask"[^>]*maxlength="200"/.test(h) && /optional/.test(h));
  t('form: the Extra time is said not to count in Core', /Core ke 60 minute me nahi ginega/.test(h));
  t('form text from chapter titles is escaped', /Acids &lt;b&gt;Bases&lt;\/b&gt;/.test(M.viewHTML('day')));
  w = mk({}, { courses: [{ id: 'x', title: '<img src=x onerror=alert(1)>', chapters: [{ no: 1, title: '"><script>alert(2)</script>' }] }] });
  h = w.MEXTRA.viewHTML('day'); t('XSS: course and chapter names are escaped', !/<img src=x/.test(h) && !/<script>alert/.test(h) && /&lt;img/.test(h));
  // ---- choices ----
  s = {}; w = mk(s); M = w.MEXTRA; M.viewHTML('day');
  M.act('course', { v: 'c10-maths' }, 'day'); h = M.viewHTML('day');
  t('choosing another subject switches the chapter list to it', /Real Numbers/.test(h) && !/Chemical Reactions/.test(h) && M._form.ch === '1');
  M.act('min', { v: '20' }, 'day'); M.act('min', { v: '45' }, 'day'); t('minutes: a value not offered on that page is ignored', M._form.minutes.day === 20);
  M.act('min', { v: '60' }, 'weekly'); t('minutes are kept per page', M._form.minutes.weekly === 60 && M._form.minutes.day === 20);
  M.act('kind', { v: 'write' }, 'day'); M.act('kind', { v: 'cheat' }, 'day'); t('kind: an unknown kind is ignored', M._form.kind === 'write');
  M.act('ask', { v: 'x'.repeat(500) }, 'day'); t('note: cut to 200 and typing does not redraw the page', M._form.ask.length === 200 && (() => { const d = w.draws; M.act('ask', { v: 'abc' }, 'day'); return w.draws === d; })());
  // ---- generate ----
  s = {}; w = mk(s); M = w.MEXTRA; M.viewHTML('day'); M.act('course', { v: 'c10-science' }, 'day'); M.act('ch', { v: '2' }, 'day'); M.act('min', { v: '30' }, 'day'); M.act('kind', { v: 'mixed' }, 'day'); M.act('ask', { v: 'stomata' }, 'day');
  await M.act('gen', {}, 'day');
  t('generate: the server gets exactly course, chapter (number), page, minutes, kind and note', w._calls.length === 1 && JSON.stringify(w._calls[0]) === JSON.stringify({ path: '/api/extra/generate', body: { course: 'c10-science', ch: 2, scope: 'day', minutes: 30, kind: 'mixed', ask: 'stomata' } }));
  h = M.viewHTML('day');
  t('generate: the mission shows with title, subject and chapter, 0 / 30 min and the first task open', /Extra: Chemical Reactions/.test(h) && /Class 10 Science/.test(h) && /0 \/ 30 min/.test(h) && /data-mx="tdone" data-i="0"/.test(h) && !/data-mx="gen"/.test(h));
  t('generate: it is saved on the phone', (o => o.cur.day && o.cur.day.mission.tasks.length === 2 && o.cur.day.done.join() === 'false,false')(JSON.parse(s[KEY])));
  t('the Weekly page does not show the Day mission (each page has its own)', /data-mx="gen"/.test(M.viewHTML('weekly')) && !/Extra: Chemical/.test(M.viewHTML('weekly')));
  // ---- errors ----
  s = {}; w = mk(s, { api: async () => { throw new Error('Aaj ke Extra Mission (3) ban chuke.'); } }); M = w.MEXTRA; M.viewHTML('day'); await M.act('gen', {}, 'day'); h = M.viewHTML('day');
  t('a server error (like the daily limit) is shown, the form stays, nothing is saved', /role="alert"[^>]*>Aaj ke Extra Mission \(3\) ban chuke/.test(h) && /data-mx="gen"/.test(h) && !s[KEY] && !M._form.busy);
  s = {}; w = mk(s, { api: async () => ({ mission: MISSION('day', { tasks: [{ type: 'mcq', mins: 15, title: 'S', text: 'Jawab chuno.', items: [{ q: 'Three options only?', o: ['a', 'b', 'c'], a: 0, e: 'e' }] }] }) }) }); M = w.MEXTRA; M.viewHTML('day'); await M.act('gen', {}, 'day');
  t('a mission with a broken question (3 options) is refused, nothing saved', /AI ka jawab samajh nahi aaya/.test(M.viewHTML('day')) && !s[KEY]);
  s = {}; w = mk(s, { api: async () => ({ mission: MISSION('weekly') }) }); M = w.MEXTRA; M.viewHTML('day'); await M.act('gen', {}, 'day');
  t('a mission for another page is refused', /AI ka jawab samajh nahi aaya/.test(M.viewHTML('day')) && !s[KEY]);
  s = {}; w = mk(s, { api: async () => ({}) }); M = w.MEXTRA; M.viewHTML('day'); await M.act('gen', {}, 'day'); t('an empty answer is refused', /AI ka jawab samajh nahi aaya/.test(M.viewHTML('day')));
  s = {}; let release; w = mk(s, { api: () => new Promise(r => { release = () => r({ mission: MISSION('day') }); }) }); M = w.MEXTRA; M.viewHTML('day');
  const p1 = M.act('gen', {}, 'day'), p2 = M.act('gen', {}, 'day');
  t('while busy: the button says so, is disabled, and a second tap makes no second call', /AI mission bana raha hai/.test(M.viewHTML('day')) && /data-mx="gen" disabled/.test(M.viewHTML('day')) && w._calls.length === 1);
  release(); await p1; await p2; t('after it finishes: one call in total and the mission is there', w._calls.length === 1 && /Extra: Chemical/.test(M.viewHTML('day')));
  w = mk({}, { courses: [{ id: 'c', title: 'C', chapters: [] }] }); await w.MEXTRA.act('gen', {}, 'day'); t('no chapter: asks to pick one, no call', w._calls.length === 0 && /subject aur chapter chuno/.test(w.MEXTRA.viewHTML('day')));
  // ---- tasks and Extra minutes ----
  s = {}; w = mk(s); M = w.MEXTRA; M.viewHTML('day'); await M.act('gen', {}, 'day');
  M.act('tdone', { i: '1' }, 'day'); t('the second task cannot be ticked before the first', M.minToday() === 0 && JSON.parse(s[KEY]).cur.day.done.join() === 'false,false');
  M.act('tdone', { i: '0' }, 'day'); M.act('tdone', { i: '0' }, 'day');
  t('revise task: ticking it adds its minutes once (not twice)', M.minToday() === 15 && /15 \/ 30 min/.test(M.viewHTML('day')));
  h = M.viewHTML('day'); t('now the MCQ task is open with question 1 and 4 options', /Sawaal 1 \/ 2/.test(h) && /Question number 1\?/.test(h) && (h.match(/data-mx="pick"/g) || []).length === 4);
  M.act('pick', { i: '1', v: '0' }, 'day'); h = M.viewHTML('day');
  t('a wrong answer: marked, explanation shown, options locked, right answer marked', /Galat\./.test(h) && /Because of reason 1\./.test(h) && /data-mx="pick"[^>]*disabled/.test(h) && /Opt B1 &#10003;/.test(h) && /Opt A1 &#10007;/.test(h) && /data-mx="next"/.test(h));
  M.act('pick', { i: '1', v: '1' }, 'day'); t('a second pick on the same question is ignored', JSON.parse(s[KEY]).cur.day.q[1].pick === 0 && JSON.parse(s[KEY]).cur.day.q[1].right === 0);
  M.act('next', { i: '1' }, 'day'); h = M.viewHTML('day'); t('next: question 2 and the minutes are not given yet', /Sawaal 2 \/ 2/.test(h) && /Question number 2\?/.test(h) && M.minToday() === 15);
  M.act('next', { i: '1' }, 'day'); t('next before answering does nothing', /Sawaal 2 \/ 2/.test(M.viewHTML('day')));
  M.act('pick', { i: '1', v: '0' }, 'day'); h = M.viewHTML('day'); t('a right answer: Sahi, the last button gives the minutes', /Sahi!/.test(h) && /Task poora \(\+15 min\)/.test(h) && /1 sahi/.test(h));
  M.act('next', { i: '1' }, 'day'); h = M.viewHTML('day');
  t('finishing the last task: mission done, +30 min today, button for a new one', /Extra Mission poora! \+30 min/.test(h) && M.minToday() === 30 && /data-mx="new">Naya Extra Mission/.test(h) && /30 \/ 30 min/.test(h));
  t('Weekly numbers: this week (Mon 7 Dec to Sun 13 Dec) counts it', M.weekMin() === 30);
  const reset = JSON.parse(s[KEY]);
  M.act('new', {}, 'day'); h = M.viewHTML('day'); t('"Naya Extra Mission" after a finished one: back to the form and the old one is removed', /data-mx="gen"/.test(h) && !JSON.parse(s[KEY]).cur.day && reset.cur.day);
  t('the minutes stay after the mission is removed', M.minToday() === 30);
  // tasks must be done in order (two plain tasks, the second cannot be ticked first)
  s = {}; w = mk(s, { api: async () => ({ mission: MISSION('day', { minutes: 30, tasks: [{ type: 'revise', mins: 10, title: 'Pehla', text: 'Pehla kaam karo abhi.' }, { type: 'write', mins: 10, title: 'Doosra', text: 'Doosra kaam karo baad me.' }, MISSION('day').tasks[1]] }) }) }); M = w.MEXTRA; M.viewHTML('day'); await M.act('gen', {}, 'day');
  M.act('tdone', { i: '1' }, 'day'); t('a later plain task cannot be ticked before the first one', M.minToday() === 0 && JSON.parse(s[KEY]).cur.day.done.join() === 'false,false,false');
  M.act('tdone', { i: '0' }, 'day'); M.act('tdone', { i: '1' }, 'day'); t('in order it works and each gives its own minutes', M.minToday() === 20 && JSON.parse(s[KEY]).cur.day.done.join() === 'true,true,false');
  // leaving a mission half way
  s = {}; w = mk(s); M = w.MEXTRA; M.viewHTML('day'); await M.act('gen', {}, 'day'); M.act('new', {}, 'day');
  t('"Ye chhodo, naya banao" shows the form; the mission stays saved until a new one is made', /data-mx="gen"/.test(M.viewHTML('day')) && !!JSON.parse(s[KEY]).cur.day);
  await M.act('gen', {}, 'day'); t('making a new mission replaces it', /Extra: Chemical/.test(M.viewHTML('day')) && /data-mx="new">Ye chhodo|data-mx="new"/.test(M.viewHTML('day')) && w._calls.length === 2);
  // ---- saved state ----
  s = {}; w = mk(s); M = w.MEXTRA; M.viewHTML('day'); await M.act('gen', {}, 'day'); M.act('tdone', { i: '0' }, 'day'); M.act('pick', { i: '1', v: '1' }, 'day');
  const w2 = mk(s); h = w2.MEXTRA.viewHTML('day');
  t('after a reload the mission, ticks, the open question and the minutes are all back', /15 \/ 30 min/.test(h) && /Sahi!/.test(h) && w2.MEXTRA.minToday() === 15);
  const w3 = mk(s); w3.USER = { uid: 'u2' }; t('another account on the same phone does not see it', /data-mx="gen"/.test(w3.MEXTRA.viewHTML('day')) && w3.MEXTRA.minToday() === 0);
  w = mk({ [KEY]: '{not json' }); t('broken saved data: starts clean, no crash', /data-mx="gen"/.test(w.MEXTRA.viewHTML('day')) && w.MEXTRA.minToday() === 0);
  w = mk({ [KEY]: JSON.stringify({ min: { '2026-12-11': 'lots', 'bad-date': 5, '2026-12-10': -4 }, cur: { day: { mission: { title: 'x', scope: 'day', tasks: [{ type: 'hack', mins: 5, title: 't', text: 'tt' }] }, done: [false], q: {} }, weekly: { mission: MISSION('weekly'), done: [false], q: {} } } }) });
  t('tampered saved data: bad minutes, dates and missions are dropped, a mission in the wrong shape is not shown', w.MEXTRA.minToday() === 0 && /data-mx="gen"/.test(w.MEXTRA.viewHTML('day')) && /data-mx="gen"/.test(w.MEXTRA.viewHTML('weekly')));
  // ---- deadlines: Day = tonight, Weekly = Sunday, Monthly = last day of the month (11:59 PM) ----
  { const dl = async scope => { const st = {}, x = mk(st); x.MEXTRA.viewHTML(scope); await x.MEXTRA.act('gen', {}, scope); return { st, x, c: JSON.parse(st[KEY]).cur[scope] }; };
    const near = (ms, y, mo, d) => { const e = new Date(y, mo, d, 23, 59, 59, 999).getTime(); return ms === e; };
    let r = await dl('day'); t('deadline Day: tonight 11:59:59 PM (Fri 11 Dec)', near(r.c.deadline, 2026, 11, 11));
    r = await dl('weekly'); t('deadline Weekly: Sunday 13 Dec 11:59:59 PM', near(r.c.deadline, 2026, 11, 13));
    r = await dl('monthly'); t('deadline Monthly: the last day of December, 31 Dec 11:59:59 PM', near(r.c.deadline, 2026, 11, 31));
    const sun = mk({}, { now: new Date(2026, 11, 13, 9, 0, 0).getTime() }); sun.MEXTRA.viewHTML('weekly'); await sun.MEXTRA.act('gen', {}, 'weekly');
    t('deadline Weekly on a Sunday: that same night', near(JSON.parse(sun._store[KEY]).cur.weekly.deadline, 2026, 11, 13));
    const feb = mk({}, { now: new Date(2028, 1, 10, 9, 0, 0).getTime() }); feb.MEXTRA.viewHTML('monthly'); await feb.MEXTRA.act('gen', {}, 'monthly');
    t('deadline Monthly in a leap year: 29 Feb', near(JSON.parse(feb._store[KEY]).cur.monthly.deadline, 2028, 1, 29));
    t('the form says the deadline for each page', /aaj raat 11:59 PM tak/.test(mk({}).MEXTRA.viewHTML('day')) && /Ravivaar raat 11:59 PM tak/.test(mk({}).MEXTRA.viewHTML('weekly')) && /mahine ke aakhri din raat 11:59 PM tak/.test(mk({}).MEXTRA.viewHTML('monthly')));
    t('a running mission shows its deadline (Aaj / Ravivaar 13/12 / 31/12)', /Deadline: Aaj raat 11:59 PM/.test((await dl('day')).x.MEXTRA.viewHTML('day')) && /Deadline: Ravivaar 13\/12 raat 11:59 PM/.test((await dl('weekly')).x.MEXTRA.viewHTML('weekly')) && /Deadline: 31\/12 raat 11:59 PM/.test((await dl('monthly')).x.MEXTRA.viewHTML('monthly')));
    // after the deadline
    const st = {}, a1 = mk(st); a1.MEXTRA.viewHTML('day'); await a1.MEXTRA.act('gen', {}, 'day'); a1.MEXTRA.act('tdone', { i: '0' }, 'day');   // 15 min done, the MCQ task still open
    const late = mk(st, { now: new Date(2026, 11, 12, 0, 0, 5).getTime() }); h = late.MEXTRA.viewHTML('day');
    t('after the deadline: "Deadline nikal gaya", the minutes already done are kept, a button for a new mission, no task buttons', /Deadline nikal gaya/.test(h) && /15 \/ 30 min/.test(h) && /data-mx="new">Naya Extra Mission/.test(h) && !/data-mx="(tdone|pick|next)"/.test(h));
    late.MEXTRA.act('pick', { i: '1', v: '0' }, 'day'); late.MEXTRA.act('tdone', { i: '1' }, 'day'); late.MEXTRA.act('next', { i: '1' }, 'day');
    t('after the deadline: taps on the old tasks do nothing (no minutes, no answers)', JSON.parse(st[KEY]).min['2026-12-12'] === undefined && !JSON.parse(st[KEY]).cur.day.q[1]);
    late.MEXTRA.act('new', {}, 'day'); t('after the deadline: "Naya Extra Mission" removes it and shows the form, yesterday\'s minutes stay', /data-mx="gen"/.test(late.MEXTRA.viewHTML('day')) && !JSON.parse(st[KEY]).cur.day && JSON.parse(st[KEY]).min['2026-12-11'] === 15);
    // a finished mission stays "finished" after its deadline
    const st2 = {}, b1 = mk(st2); b1.MEXTRA.viewHTML('day'); await b1.MEXTRA.act('gen', {}, 'day'); b1.MEXTRA.act('tdone', { i: '0' }, 'day'); b1.MEXTRA.act('pick', { i: '1', v: '1' }, 'day'); b1.MEXTRA.act('next', { i: '1' }, 'day'); b1.MEXTRA.act('pick', { i: '1', v: '0' }, 'day'); b1.MEXTRA.act('next', { i: '1' }, 'day');
    h = mk(st2, { now: new Date(2026, 11, 14, 8, 0, 0).getTime() }).MEXTRA.viewHTML('day'); t('a finished mission still shows as finished after its deadline', /Extra Mission poora! \+30 min/.test(h) && !/Deadline nikal gaya/.test(h)); }
  // ---- only chapters that have notes ----
  { const C2 = [{ id: 's', title: 'Science', chapters: [{ no: 1, title: 'Soon One', ready: false }, { no: 2, title: 'Ready Two', ready: true }, { no: 3, title: 'No flag' }] }];
    const x = mk({}, { courses: C2 }); h = x.MEXTRA.viewHTML('day');
    t('chapters without notes are shown but disabled with "(jaldi aa raha hai)"; a chapter with no flag counts as ready', /<option value="1" disabled>1\. Soon One \(jaldi aa raha hai\)/.test(h) && /<option value="2" selected>2\. Ready Two/.test(h) && !/<option value="3"[^>]*disabled/.test(h));
    x.MEXTRA.act('ch', { v: '1' }, 'day'); await x.MEXTRA.act('gen', {}, 'day');
    t('a chapter without notes can never be sent: the choice falls back to a chapter that has notes', x._calls.length === 1 && x._calls[0].body.ch === 2);
    const y = mk({}, { courses: [{ id: 's', title: 'Science', chapters: [{ no: 1, title: 'A', ready: false }, { no: 2, title: 'B', ready: false }] }] }); h = y.MEXTRA.viewHTML('day');
    t('a subject with no ready chapter: the button is disabled and it says so', /data-mx="gen" disabled/.test(h) && /chapters abhi ready nahi hain/.test(h)); }
  // ---- Overview numbers ----
  w = mk({ [KEY]: JSON.stringify({ min: { '2026-12-06': 50, '2026-12-07': 10, '2026-12-11': 20, '2026-12-14': 99 }, cur: {} }) }); h = w.MEXTRA.summaryHTML();
  t('Overview: today 20 min, this week (Mon-Sun) 30 min; last Sunday and next Monday are not counted', /Aaj: 20 min/.test(h) && /Is hafte: 30 min/.test(h));
  t('Overview says Extra does not count in Core', /Core ke 60 minute, tick aur streak me nahi ginta/.test(h));
  // ---- Core is never touched ----
  s = {}; w = mk(s); M = w.MEXTRA; M.viewHTML('day'); await M.act('gen', {}, 'day'); M.act('tdone', { i: '0' }, 'day'); M.act('pick', { i: '1', v: '0' }, 'day'); M.act('next', { i: '1' }, 'day'); M.act('pick', { i: '1', v: '0' }, 'day'); M.act('next', { i: '1' }, 'day');
  t('Core is untouched: the only thing written is the Extra key (no Mission log, no done list)', Object.keys(s).join() === KEY);
  // ---- events ----
  s = {}; w = mk(s); M = w.MEXTRA; M.viewHTML('day'); w.MISSION = { scope: () => 'weekly' }; M.viewHTML('weekly');
  const btn = (mx, ds, tag) => ({ target: { closest: sel => (/data-mx/.test(sel) && /data-mission/.test(sel) ? { tagName: tag || 'BUTTON', dataset: Object.assign({ mx }, ds) } : null) } });
  w._h.click(btn('min', { v: '60' })); t('a tap on a Mission button runs the action for the page that is open (Weekly)', M._form.minutes.weekly === 60 && M._form.minutes.day === 15);
  w._h.click({ target: { closest: () => null } }); w._h.click(btn('min', { v: '10' }, 'SELECT')); t('taps elsewhere and on selects/boxes by click are ignored', M._form.minutes.day === 15);
  w._h.change({ target: { closest: sel => (/select\[data-mx\]/.test(sel) ? { dataset: { mx: 'course' }, value: 'c10-maths' } : null) } }); t('changing the subject select runs the action', M._form.course === 'c10-maths');
  w._h.input({ target: { closest: sel => (/textarea\[data-mx="ask"\]/.test(sel) ? { dataset: { mx: 'ask' }, value: 'hello' } : null) } }); t('typing in the note box saves the text', M._form.ask === 'hello');
  console.log(p + ' passed, ' + f + ' failed');
})();
