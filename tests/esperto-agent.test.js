// Esperto knows the student's Mission and progress (public/esperto-agent.js): the summary, the fixed priority of the one check-in topic,
// the "ask once" limits that live in code, the page button, and that esperto.html / sw.js are wired to it. Run: node tests/esperto-agent.test.js
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/^\uFEFF/, '');
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
let JSDOM = null; try { ({ JSDOM } = require('jsdom')); } catch (e) {}

const p2 = n => String(n).padStart(2, '0'), iso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
const addD = (s, k) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + k); return iso(d); };
const today = iso(new Date());

// fake page: the module reads MISSION / MEXTRA from the global (no parent frame in Node) and the day flag from localStorage
const store = {}; globalThis.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } };
const mission = (log, sm) => { globalThis.MISSION = { blocks: () => [['Esperto', 15], ['AI Test', 15], ['Mixed Activity', 30]], log: () => log, summary: () => sm }; };
delete globalThis.MISSION; delete globalThis.MEXTRA;
const A = require('../public/esperto-agent.js');

t('without Mission there is no snapshot, no tools and no prompt lines (Esperto behaves as before)', A._snapshot() === null && A.tools().length === 0 && A.promptLines().length === 0);
t('an unknown tool name is not ours', A.tool('show_on_board', {}) === null);

// scenarios built from today, so the test never goes stale
const full = (from, to) => { const o = {}; for (let d = from; d <= to; d = addD(d, 1)) o[d] = 3; return o; };
const top = (log, sm, when) => A._top(A._snapshot(when ? new Date(when) : undefined));

mission({}, { made: false });
t('no Core Mission made yet: topic no_mission', top({}, {}).topic === 'no_mission');

mission({}, { made: true, start: addD(today, -10) });
let s = A._snapshot();
t('10 days since the start, none done: missed run is 10 and the topic is missed_many', s.missedRun === 10 && A._top(s).topic === 'missed_many');

mission(full(addD(today, -10), addD(today, -2)), { made: true, start: addD(today, -10) });
s = A._snapshot();
t('only yesterday missed: topic missed_yesterday (one day is not "many")', s.missedRun === 1 && A._top(s).topic === 'missed_yesterday');

mission(Object.assign(full(addD(today, -10), addD(today, -1)), { [today]: 1 }), { made: true, start: addD(today, -10) });
s = A._snapshot();
t('yesterday full, today 1 of 3 blocks: topic today_pending naming the two blocks left', A._top(s).topic === 'today_pending' && JSON.stringify(A._top(s).pending) === JSON.stringify(['AI Test', 'Mixed Activity']) && s.coreToday === 15);

mission(full(addD(today, -10), today), { made: true, start: addD(today, -10) });
s = A._snapshot();
t('everything done: nothing to raise and the streak counts today', A._top(s) === null && s.streak === 11 && s.doneToday === 3 && s.pending.length === 0);

// a Thursday: Monday and Tuesday empty, Wednesday and Thursday full -> week_behind (and no missed run)
const thu = '2026-12-17';
mission(Object.assign({}, full('2026-12-01', '2026-12-13'), full('2026-12-16', '2026-12-17')), { made: true, start: '2026-12-01' });
s = A._snapshot(new Date(thu + 'T10:00:00'));
t('Thursday with 2 of 4 days full: topic week_behind', s.wkElapsed === 4 && s.wkFull === 2 && s.missedRun === 0 && A._top(s).topic === 'week_behind');

t('priority is fixed in code: many missed days beat a pending block', (() => { mission({ [today]: 1 }, { made: true, start: addD(today, -5) }); return A._top(A._snapshot()).topic === 'missed_many'; })());

// "ask once" limits
mission({}, { made: true, start: addD(today, -10) });
A.newSession();
const c1 = A.tool('get_check_in'), c2 = A.tool('get_check_in');
t('get_check_in gives the topic the first time', c1.result === 'ok' && c1.topic === 'missed_many' && /without blame/.test(c1.hint));
t('the second get_check_in in the same talk gives nothing (once per session)', c2.result === 'nothing');
A.newSession();
t('a new talk can ask again', A.tool('get_check_in').result === 'ok');
A.newSession(); A.tool('student_declined');
t('after the student said no, nothing is raised for the rest of the day, even in a new talk', A.tool('get_check_in').result === 'nothing');
t('the no-flag is per day (key has the date)', Object.keys(store).some(k => k === 'esperto_agent_no_' + today));
delete store['esperto_agent_no_' + today];

// prompt and tools
mission(full(addD(today, -3), addD(today, -1)), { made: true, start: addD(today, -3), exam: addD(today, 20) });
globalThis.MEXTRA = { minToday: () => 10, weekMin: () => 40, monthMin: () => 90 };
const pl = A.promptLines().join('\n');
t('prompt has the numbers: today 0 of 3, exam in 20 days, Extra minutes', /0 of 3 blocks done/.test(pl) && /Days left for the exam: 20/.test(pl) && /Extra Mission minutes: today 10, this week 40, this month 90/.test(pl));
t('prompt says: never guess numbers, never raise it mid-lesson, check-in once, kind not blaming, button not auto-open', /never guess or invent a number/.test(pl) && /Never bring up Mission, progress, missed days or tests during a lesson/.test(pl) && /call get_check_in once/.test(pl) && /never scold or blame/.test(pl) && /show_page_button/.test(pl));
t('prompt only covers Mission and progress: no chat history, no tests, no personal details', !/chat history|past conversation|phone number|address/i.test(pl.replace(/never ask|personal/gi, '')));
const names = A.tools().map(x => x.name);
t('four small tools', JSON.stringify(names) === JSON.stringify(['get_mission_status', 'get_check_in', 'student_declined', 'show_page_button']));
t('get_mission_status returns fresh lines', A.tool('get_mission_status').records.some(l => /Core Mission today/.test(l)));

// the button
if (!JSDOM) { console.log('SKIP  jsdom is not installed - button checks not run'); }
else {
  const dom = new JSDOM('<!doctype html><body><div class="bar"></div></body>', { runScripts: 'outside-only' }), w = dom.window;
  const prev = { document: globalThis.document }; globalThis.document = w.document;
  let went = null; globalThis.go = v => { went = v; };
  const r = A.tool('show_page_button', { page: 'progress' }), b = w.document.querySelector('#agoto .agoto');
  t('a button appears above the bar and says what it opens', r.result === 'ok' && b && b.textContent === 'Meri progress kholo' && w.document.querySelector('#agoto').nextElementSibling.className === 'bar');
  b.click();
  t('tapping it opens the Meri progress page (view dash) in the app, nothing opens by itself before', went === 'dash');
  A.tool('show_page_button', { page: 'mission' });
  t('a second button replaces the first one (only one at a time) and opens Mission', w.document.querySelectorAll('#agoto .agoto').length === 1 && (w.document.querySelector('.agoto').click(), went === 'mission'));
  t('an unknown page is refused and shows no new button', !!A.tool('show_page_button', { page: 'x' }).error && w.document.querySelectorAll('.agoto').length === 1);
  A.clear();
  t('clear removes the button when the talk ends', w.document.querySelectorAll('.agoto').length === 0 && w.document.querySelector('#agoto').classList.contains('hide'));
  globalThis.document = prev.document; delete globalThis.go;
}

// wiring
const html = read('public/esperto.html'), sw = read('public/sw.js'), src = read('public/esperto-agent.js');
t('esperto.html loads esperto-agent.js before its main script', html.indexOf('<script src="/esperto-agent.js"></script>') > 0 && html.indexOf('/esperto-agent.js') < html.indexOf('function buildTools()'));
t('the tools are added to the existing ones (board / animation tools stay)', /return t\.concat\(window\.ESPAGENT\?ESPAGENT\.tools\(\):\[\]\)/.test(html));
t('both prompt branches (study pack and general) include the records and rules', (html.match(/\.\.\.\(window\.ESPAGENT\?ESPAGENT\.promptLines\(\):\[\]\)/g) || []).length === 2);
t('tool calls go to the agent first; the board and animation tools are unchanged', /const ag=window\.ESPAGENT\?ESPAGENT\.tool\(fc\.name,fc\.args\|\|\{\}\):null;\s*if\(ag\)res=ag;\s*else if\(fc\.name==='show_on_board'\)showBoard/.test(html) && /else if\(fc\.name==='show_animation'\)/.test(html) && /else if\(fc\.name==='show_step'&&MBP\)/.test(html));
t('a new talk resets the once-per-talk check-in and the end of a talk clears the button', /ws\.onopen=\(\)=>\{\s*if\(window\.ESPAGENT\)ESPAGENT\.newSession\(\);/.test(html) && /stopPlayback\(\);if\(window\.ESPAGENT\)ESPAGENT\.clear\(\);/.test(html));
t('the service worker keeps esperto-agent.js for offline use', sw.includes("'/esperto-agent.js'"));
t('esperto-agent.js builds no HTML with innerHTML and talks to no server', !/\.innerHTML\s*=/.test(src) && !/fetch\(|XMLHttpRequest|WebSocket/.test(src));
t('the page button has no emoji', !/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(src));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
