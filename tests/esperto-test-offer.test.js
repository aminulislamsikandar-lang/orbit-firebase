// Esperto small test (public/esperto-agent.js): offered last in the fixed priority, once a day, after a clear yes; 5 MCQs on the screen;
// the correct option is revealed only after the answer; tap and spoken answers both work; not a Mission block. Run: node tests/esperto-test-offer.test.js
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/^﻿/, '');
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
let JSDOM = null; try { ({ JSDOM } = require('jsdom')); } catch (e) {}
const p2 = n => String(n).padStart(2, '0'), iso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
const addD = (s, k) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + k); return iso(d); };
const today = iso(new Date());
const store = {}; globalThis.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } };
const items = [0, 1, 2, 3, 4].map(i => ({ q: 'Question ' + (i + 1) + '?', o: ['one', 'two', 'three', 'four'], a: i % 4, e: 'Because ' + i }));
let calls = 0, failFetch = false;
const full = (from, to) => { const o = {}; for (let d = from; d <= to; d = addD(d, 1)) o[d] = 3; return o; };
const mission = (log, sm, withTest) => { globalThis.MISSION = Object.assign({ blocks: () => [['Esperto', 15], ['AI Test', 15], ['Mixed Activity', 30]], log: () => log, summary: () => sm }, withTest === false ? {} : { testTarget: () => ({ label: 'Science · Acids' }), testFetch: async () => { calls++; if (failFetch) throw new Error('limit reached'); return { label: 'Science · Acids', items: JSON.parse(JSON.stringify(items)) }; } }); };
delete globalThis.MEXTRA;
const A = require('../public/esperto-agent.js');
const allDone = { made: true, start: addD(today, -10) };
const wait = () => new Promise(r => setTimeout(r, 20));

mission(full(addD(today, -10), today), allDone);
A.newSession();
t('everything done and a chapter exists: the test offer is the last topic', A._top(A._snapshot()).topic === 'test_offer' && /Science . Acids/.test(A._top(A._snapshot()).hint));
mission(full(addD(today, -10), today), allDone, false);
t('no test route in this page: nothing to offer (old behaviour)', A._top(A._snapshot()) === null && !A.tools().some(x => x.name === 'start_test'));
mission({ [today]: 1, ...full(addD(today, -10), addD(today, -1)) }, allDone);
t('a pending Core block beats the test offer (fixed priority)', A._top(A._snapshot()).topic === 'today_pending');
mission(full(addD(today, -10), today), allDone);
t('three tools are added only when the test route exists', ['start_test', 'answer_test', 'next_question'].every(n => A.tools().some(x => x.name === n)));
t('the prompt has the test rules', /Small test rules/.test(A.promptLines().join('\n')) && /never say or hint the correct option/.test(A.promptLines().join('\n')));

(async () => {
  let picks = [];
  A.onPick(m => picks.push(m));
  let dom = null;
  if (JSDOM) { dom = new JSDOM('<!doctype html><body><div class="bar"></div></body>', { runScripts: 'outside-only' }); globalThis.document = dom.window.document; }
  const q = () => dom && dom.window.document.querySelector('#agtest');
  // a "yes" starts it
  A.newSession();
  t('start_test is refused when the offer was never raised in this talk (code, not prompt)', A.tool('start_test').result === 'nothing');
  A.tool('get_check_in');
  const st = A.tool('start_test');
  t('start_test answers at once (no long wait) and hides the questions', st.result === 'ok' && !/Question 1/.test(JSON.stringify(st)));
  await wait();
  t('the questions came from the Mission AI Test route, once', calls === 1);
  t('Esperto gets question 1 with the four options, and NO answer key', picks.length === 1 && /Question 1\?/.test(picks[0]) && /A\) one/.test(picks[0]) && /D\) four/.test(picks[0]) && !/CORRECT|correct option/i.test(picks[0].replace(/Never say or hint which option is correct/, '')));
  if (dom) t('the card shows the question and 4 options, plus the Abhi nahi button', q().querySelectorAll('.agopt').length === 4 && /Question 1\?/.test(q().textContent) && /Abhi nahi/.test(q().textContent) && q().nextElementSibling.className === 'bar');
  t('the offer is not repeated today after the test started', A._top(A._snapshot()) === null || A._top(A._snapshot()).topic !== 'test_offer');
  // tap a wrong option (question 1 answer is index 0; tap index 2)
  if (dom) {
    q().querySelectorAll('.agopt')[2].click();
    t('a tap marks the right and the wrong option and shows the explanation', q().querySelectorAll('.agok').length === 1 && q().querySelectorAll('.agbad').length === 1 && /Because 0/.test(q().textContent));
    t('after a tap Esperto is told it was WRONG, the correct letter and the explanation', /WRONG/.test(picks[1]) && /correct option is A/.test(picks[1]) && /Because 0/.test(picks[1]));
    t('options are locked after the answer', [...q().querySelectorAll('.agopt')].every(b => b.disabled));
  }
  const again = A.tool('answer_test', { option: 'B' });
  if (dom) t('a second answer on the same question is ignored', again.result === 'nothing');
  else A.tool('answer_test', { option: 'C' });
  if (dom) { [...q().querySelectorAll('.agoto')].find(b => /Agla/.test(b.textContent)).click(); t('the next button shows question 2 and tells Esperto', /Question 2\?/.test(q().textContent) && /Question 2\?/.test(picks[2])); }
  else A.tool('next_question');
  // spoken answer: question 2 right option is index 1 = B
  const sp = A.tool('answer_test', { option: 'b' });
  t('a spoken answer works the same way, returns right and the explanation', sp.result === 'ok' && sp.correct === true && sp.correct_option === 'B' && /Because 1/.test(sp.explanation));
  t('a bad option is refused', A.tool('next_question').result === 'ok' && !!A.tool('answer_test', { option: 'Z' }).error);
  // finish the rest by voice: q3 (a=2) right, q4 (a=3) wrong, q5 (a=0) right
  A.tool('answer_test', { option: 'C' }); A.tool('next_question');
  A.tool('answer_test', { option: 'A' }); A.tool('next_question');
  A.tool('answer_test', { option: 'A' });
  const end = A.tool('next_question');
  t('after question 5 the score comes back and the test is over', end.result === 'done' && /of 5 correct/.test(end.note) && typeof end.right === 'number');
  t('the score is saved for today and shows in the records', new RegExp('^done:' + end.right + '$').test(store['esperto_agent_test_' + today]) && A.tool('get_mission_status').records.some(l => /small test today: \d of 5/.test(l)));
  if (dom) t('the card is gone at the end', !q() || q().classList.contains('hide'));
  t('a second test the same day is refused', A.tool('start_test').result === 'nothing');
  // skip and failure paths
  delete store['esperto_agent_test_' + today];
  A.newSession(); A.tool('get_check_in'); picks = []; A.tool('start_test'); await wait();
  if (dom) { [...q().querySelectorAll('.agoto')].find(b => /Abhi nahi/.test(b.textContent)).click(); t('Abhi nahi stops the test and nothing more is asked today', store['esperto_agent_no_' + today] === '1' && /stopped the test/.test(picks[picks.length - 1]) && A.tool('start_test').result === 'nothing'); }
  delete store['esperto_agent_no_' + today]; delete store['esperto_agent_test_' + today];
  failFetch = true; A.newSession(); A.tool('get_check_in'); picks = []; A.tool('start_test'); await wait();
  t('if the questions cannot be made (limit, net) Esperto is told, kindly, and the offer is not repeated today', /could not be made/.test(picks[0]) && store['esperto_agent_test_' + today] === 'failed' && A._top(A._snapshot()) === null);
  failFetch = false;
  t('answer_test without a running test does nothing', A.tool('answer_test', { option: 'A' }).result === 'nothing' && A.tool('next_question').result === 'nothing');
  delete store['esperto_agent_test_' + today];
  if (dom) { A.newSession(); A.tool('get_check_in'); A.tool('start_test'); await wait(); A.clear(); t('end of the talk clears the card and the test', !q() || q().classList.contains('hide')); }

  const src = read('public/esperto-agent.js'), html = read('public/esperto.html'), ms = read('public/mission.js');
  t('no innerHTML, no direct network call, no emoji in the agent', !/\.innerHTML\s*=/.test(src) && !/fetch\(|XMLHttpRequest|WebSocket/.test(src) && !/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(src));
  t('esperto.html has the test card styles', /#agtest\{/.test(html) && /\.agopt\.agok/.test(html));
  t('mission.js hands over the test route but marks no Mission block', /testFetch: aiFetchItems/.test(ms) && !/async function aiFetchItems[\s\S]*?markDone[\s\S]*?async function startAITest/.test(ms));
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
