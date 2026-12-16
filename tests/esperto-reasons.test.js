// Why a Core day was missed: Mission keeps the tapped reason (MISSION.setReason), Esperto shows the four options and tells the talk what was tapped,
// and the reason appears ONLY on the student's own dashboard (Day / Weekly / Monthly). Run: node tests/esperto-reasons.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/^\uFEFF/, '');
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
let JSDOM = null; try { ({ JSDOM } = require('jsdom')); } catch (e) {}
const p2 = n => String(n).padStart(2, '0'), iso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
const addD = (s, k) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + k); return iso(d); };
const today = iso(new Date()), yest = addD(today, -1), d2 = addD(today, -2);

const store = {};
const ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
const resetStore = () => { Object.keys(store).forEach(k => delete store[k]); store['orbit.mission.u9'] = JSON.stringify({ uid: 'u9', exam: addD(today, 60), sub: ['Science', 'Maths'], time: '19:00', hours: 1, made: true, start: addD(today, -6) }); };
const mk = () => { const w = { localStorage: ls, USER: { uid: 'u9' }, draw() {}, document: { addEventListener() {} } }; vm.runInNewContext(src('public/mission.js'), Object.assign(w, { window: w, globalThis: w })); vm.runInNewContext(src('public/dash.js'), w); return w; };

resetStore();
let w = mk();
t('four reasons are offered, in the written order', JSON.stringify(w.MISSION.reasonList().map(r => r[1])) === JSON.stringify(['Time nahi mila', 'Mushkil laga', 'Mann nahi tha', 'Phone ya net ki dikkat']));
t('no reason yet: the three dashboard pages look as before (no reason block)', ['day', 'weekly', 'monthly'].every(s => !/Miss hone ke kaaran/.test(w.DASH.scopeHTML(s))));
t('a wrong reason code or a wrong date is refused and saves nothing', w.MISSION.setReason([yest], 'lazy') === false && w.MISSION.setReason(['yesterday'], 'time') === true && Object.keys(w.MISSION.reasons()).length === 0);
t('a reason is saved for each given day', w.MISSION.setReason([yest, d2], 'hard') === true && w.MISSION.reasons()[yest] === 'hard' && w.MISSION.reasons()[d2] === 'hard');
t('it is kept on the phone per account and survives a reload', !!store['orbit.mission.reasons.u9'] && mk().MISSION.reasons()[yest] === 'hard');
t('the stored value is only the code (no free text)', JSON.parse(store['orbit.mission.reasons.u9'])[yest] === 'hard');
w.MISSION.setReason([yest], 'net');
const day = w.DASH.scopeHTML('day');
t('Day dashboard shows yesterday\'s reason with the word Kal', /Miss hone ka kaaran/.test(day) && /Kal<\/span><b>Phone ya net ki dikkat<\/b>/.test(day));
const mon = (new Date().getDay() + 6) % 7, inWeek = [yest, d2].filter((d, i) => mon >= i + 1).length, inMonth = [yest, d2].filter(d => d.slice(0, 7) === today.slice(0, 7)).length;
const wk = w.DASH.scopeHTML('weekly'), mo = w.DASH.scopeHTML('monthly');
const ones = h => (h.match(/<b>1 din<\/b>/g) || []).length;
t('Weekly counts the reasons of this Monday-to-today week (one day each for two different reasons)', ones(wk) === inWeek && (inWeek === 0) === !/Miss hone ke kaaran/.test(wk), 'inWeek=' + inWeek);
t('Monthly counts the reasons of this month', ones(mo) === inMonth && (inMonth === 0) === !/Miss hone ke kaaran/.test(mo), 'inMonth=' + inMonth);
t('the Overview page is unchanged (no reason block)', !/Miss hone ke kaaran/.test(w.DASH.viewHTML()));
t('reasons are escaped in the page (no raw HTML from storage)', (() => { store['orbit.mission.reasons.u9'] = JSON.stringify({ [yest]: '<img src=x>' }); const h = mk().DASH.scopeHTML('day'); return !/<img src=x>/.test(h); })());

// Esperto + real Mission
globalThis.localStorage = ls; resetStore();
w = mk(); globalThis.MISSION = w.MISSION; delete globalThis.MEXTRA;
const A = require('../public/esperto-agent.js');
let s = A._snapshot();
t('Esperto sees 6 missed days, none with a reason yet, and that reasons can be saved', s.missedRun === 6 && s.unreasoned.length === 6 && s.canReason === true);
t('the show_reason_options tool exists only when Mission can save reasons', A.tools().some(x => x.name === 'show_reason_options'));
A.newSession();
const ci = A.tool('get_check_in');
t('check-in for many missed days tells Esperto to use the on-screen buttons and not to list options', ci.topic === 'missed_many' && /call show_reason_options/.test(ci.hint) && /do not list the options yourself/.test(ci.hint));
t('the prompt rule says: wait for the tap, never read the options aloud', /never read the options aloud/.test(A.promptLines().join('\n')));

if (!JSDOM) { console.log('SKIP  jsdom is not installed - button checks not run'); }
else {
  const dom = new JSDOM('<!doctype html><body><div class="bar"></div></body>', { runScripts: 'outside-only' }), dw = dom.window;
  globalThis.document = dw.document;
  const said = []; A.onPick(x => said.push(x));
  const r = A.tool('show_reason_options'), btns = () => [...dw.document.querySelectorAll('#agreason button')];
  t('four reason buttons and Abhi nahi appear above the bar', r.result === 'ok' && JSON.stringify(btns().map(b => b.textContent)) === JSON.stringify(['Time nahi mila', 'Mushkil laga', 'Mann nahi tha', 'Phone ya net ki dikkat', 'Abhi nahi']) && dw.document.querySelector('#agreason').nextElementSibling.className === 'bar');
  btns()[1].click();
  const R = w.MISSION.reasons();
  t('tapping "Mushkil laga" saves it for all 6 missed days', Object.keys(R).length === 6 && Object.values(R).every(v => v === 'hard'));
  t('the buttons disappear after the tap', btns().length === 0 && dw.document.querySelector('#agreason').classList.contains('hide'));
  t('Esperto is told the tapped reason with a kind next step (no lecture)', said.length === 1 && /"Mushkil laga"/.test(said[0]) && /found it hard/.test(said[0]) && /No lecture/.test(said[0]));
  t('the tapped reason is on the dashboard', /Mushkil laga/.test(w.DASH.scopeHTML('day')) || /Mushkil laga/.test(w.DASH.scopeHTML('monthly')));
  A.newSession();
  t('days that already have a reason are never asked again: the topic moves on', A.tool('get_check_in').topic === 'today_pending');
  t('asking for options again says there is nothing to ask', A.tool('show_reason_options').result === 'nothing');

  // the child does not want to answer
  resetStore(); w = mk(); globalThis.MISSION = w.MISSION; Object.keys(store).forEach(k => { if (/agent_no/.test(k)) delete store[k]; }); said.length = 0;
  A.newSession(); A.tool('show_reason_options'); btns()[4].click();
  t('"Abhi nahi" saves no reason, hides the buttons and tells Esperto to say goodbye', Object.keys(w.MISSION.reasons()).length === 0 && btns().length === 0 && /chose not to answer/.test(said[0]) && /Do not ask again today/.test(said[0]));
  A.newSession();
  t('and nothing about Mission is raised again today', A.tool('get_check_in').result === 'nothing');
  delete globalThis.document;
}

// wiring and safety
const html = src('public/esperto.html'), agent = src('public/esperto-agent.js'), mis = src('public/mission.js'), dash = src('public/dash.js');
t('esperto.html sends the tapped reason into the live talk', /ESPAGENT\.onPick\(txt=>\{try\{if\(ws&&ws\.readyState===1\)ws\.send\(JSON\.stringify\(\{realtimeInput:\{text:txt\}\}\)\)\}catch\(e\)\{\}\}\);/.test(html));
t('the reason buttons are styled like the page button, wrapped, no emoji', /#agoto,#agreason\{/.test(html) && !/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(agent));
t('the reason is shown only on the student dashboard: not in the Mentor/Parent report code', !/reasons|setReason/.test(src('public/sandesh.js')) && !/reasons|setReason/.test(src('public/kidlink.js')));
t('no innerHTML in the agent or dash scripts, and the agent still talks to no server', !/\.innerHTML\s*=/.test(agent) && !/innerHTML/.test(dash) && !/fetch\(|XMLHttpRequest|WebSocket/.test(agent));
t('mission.js keeps only a code per day (no free text) and the last 90 days', /slice\(-90\)/.test(mis.slice(mis.indexOf('const setReason'))) && /REASONS\.some\(r => r\[0\] === code\)/.test(mis));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
