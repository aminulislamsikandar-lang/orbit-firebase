// public/esperto-agent.js - Esperto knows the student's Mission and "Meri progress" (and nothing else about their history).
// esperto.html runs in an iframe of the Orbit app, so the records are read from the parent page (MISSION, MEXTRA): nothing is stored or sent anywhere new.
// What this file gives esperto.html: prompt lines with a short summary, 4 small tools, and a button to open the Mission or progress page.
// The "do not annoy the child" rules are enforced HERE in code, not only in the prompt: the check-in comes once per session, never when the child said no today,
// and only ONE topic (the most important one) is ever returned.
// Small test (Phase 3): offered only when nothing more important is left, once per day, after a clear yes. The 5 MCQs come from the Mission AI Test route (MISSION.testFetch);
// the correct answer stays inside this file until the student has answered, so Esperto can never read it out early. It is not a Mission block and is not sent anywhere.
(function () {
  'use strict';
  var g = typeof window !== 'undefined' ? window : globalThis;
  var p2 = function (n) { return String(n).padStart(2, '0'); };
  var iso = function (d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); };
  var d2 = function (t) { return new Date(t + 'T00:00:00'); };
  var addD = function (t, k) { var d = d2(t); d.setDate(d.getDate() + k); return iso(d); };
  var MISSED_MANY = 3;   // this many Core days missed in a row = the most important topic

  var REASON_TEXT = { time: 'no time', hard: 'it was hard', mood: 'no mood', net: 'phone or internet problem' };
  var REASON_NEXT = {
    time: 'The student had no time. Answer kindly in one or two short sentences and suggest one small step: a short 10 minute Mission today. No lecture.',
    hard: 'The student found it hard. Answer kindly and say that is okay; offer to explain the difficult part together right now or start with an easier chapter. No lecture.',
    mood: 'The student had no mood to study. Answer warmly in one or two short sentences, say a small start is enough, and encourage without scolding.',
    net: 'The student had a phone or internet problem. Answer kindly, say it is not their fault, and suggest trying again today.'
  };
  var asked = false;   // the check-in was already given in this talk
  var host = function () { try { var p = g.parent; if (p && p !== g) return p; } catch (e) {} return g; };

  // the chapter the small test would be about (today's Mission chapter), or '' when a test cannot be made here
  function testLabel(M) { try { if (M && typeof M.testFetch === 'function' && typeof M.testTarget === 'function') { var t = M.testTarget(); return t && t.label ? String(t.label) : ''; } } catch (e) {} return ''; }

  // Everything worked out from the Mission log and plan (same numbers as the Meri progress page). null when Mission is not available.
  function snapshot(nowDate) {
    var h = host(), M = h.MISSION, X = h.MEXTRA;
    if (!M || typeof M.log !== 'function' || typeof M.blocks !== 'function') return null;
    var log = {}, sm = { made: false }, bl = [];
    try { log = M.log() || {}; } catch (e) {}
    try { sm = M.summary() || sm; } catch (e) {}
    try { bl = M.blocks() || []; } catch (e) {}
    if (!bl.length) return null;
    var NB = bl.length, now = iso(nowDate || new Date());
    var blk = function (d) { return Math.min(NB, Math.max(0, +log[d] || 0)); };
    var minOf = function (d) { return bl.slice(0, blk(d)).reduce(function (a, b) { return a + b[1]; }, 0); };
    var doneToday = blk(now);
    var streak = 0; for (var i = doneToday === NB ? 0 : 1; blk(addD(now, -i)) === NB && i < 400; i++) streak++;
    // Core days missed in a row before today (only days since the Mission started)
    var R = {}; try { if (typeof M.reasons === 'function') R = M.reasons() || {}; } catch (e) {}
    var missedRun = 0, missedDays = [];
    if (sm.made) for (var k = 1; k <= 30; k++) { var dd = addD(now, -k); if (sm.start && dd < sm.start) break; if (blk(dd) === NB) break; missedRun++; missedDays.push(dd); }
    var unreasoned = missedDays.filter(function (d) { return !R[d]; });
    var mon = addD(now, -((d2(now).getDay() + 6) % 7)), wkElapsed = (d2(now).getDay() + 6) % 7 + 1, wkFull = 0;
    for (var j = 0; j < 7; j++) { var wd = addD(mon, j); if (wd <= now && blk(wd) === NB) wkFull++; }
    var ym = now.slice(0, 7), moElapsed = +now.slice(8), moFull = 0, moMin = 0;
    for (var m = 1; m <= moElapsed; m++) { var md = ym + '-' + p2(m); if (blk(md) === NB) moFull++; moMin += minOf(md); }
    var examLeft = sm.made && sm.exam ? Math.max(0, Math.round((d2(sm.exam) - d2(now)) / 864e5)) : null;
    var ex = null;
    try { if (X && typeof X.minToday === 'function') ex = { today: X.minToday(), week: X.weekMin(), month: X.monthMin() }; } catch (e) {}
    return {
      now: now, made: !!sm.made, NB: NB, names: bl.map(function (b) { return b[0]; }), mins: bl.map(function (b) { return b[1]; }),
      doneToday: doneToday, coreToday: minOf(now), coreTotal: bl.reduce(function (a, b) { return a + b[1]; }, 0),
      pending: bl.slice(doneToday).map(function (b) { return b[0]; }), blkYesterday: blk(addD(now, -1)),
      streak: streak, missedRun: missedRun, missedDays: missedDays, unreasoned: unreasoned, reasons: R, canReason: typeof M.setReason === 'function', wkFull: wkFull, wkElapsed: wkElapsed, moFull: moFull, moElapsed: moElapsed, moMin: moMin,
      examLeft: examLeft, extra: ex, testLabel: testLabel(M)
    };
  }

  // Short facts for Esperto (English; Esperto says them in the student's language).
  function lines(s) {
    var o = [];
    if (!s.made) o.push('- The student has not made a Core Mission yet (it is made on the Mission page with Mission Maker).');
    o.push('- Core Mission today: ' + s.doneToday + ' of ' + s.NB + ' blocks done (' + s.coreToday + ' of ' + s.coreTotal + ' minutes).' + (s.pending.length && s.made ? ' Still to do today: ' + s.pending.join(', ') + '.' : ''));
    if (s.made) {
      o.push('- Core days missed in a row before today: ' + s.missedRun + '. Current streak of full days: ' + s.streak + '.');
      o.push('- This week (Monday to today): ' + s.wkFull + ' full days out of ' + s.wkElapsed + '. This month: ' + s.moFull + ' full days out of ' + s.moElapsed + ', ' + s.moMin + ' Core minutes.');
      if (s.examLeft != null) o.push('- Days left for the exam: ' + s.examLeft + '.');
    }
    var rc = {}; Object.keys(s.reasons || {}).forEach(function (d) { if (d >= addD(s.now, -30)) rc[s.reasons[d]] = (rc[s.reasons[d]] || 0) + 1; });
    if (Object.keys(rc).length) o.push('- Reasons the student chose for missed days in the last 30 days (private to the student): ' + Object.keys(rc).map(function (c) { return (REASON_TEXT[c] || c) + ' ' + rc[c]; }).join(', ') + '.');
    var ts = testState(); if (ts.done) o.push('- Esperto small test today: ' + ts.right + ' of ' + NQ + ' correct.');
    if (s.extra) o.push('- Extra Mission minutes: today ' + s.extra.today + ', this week ' + s.extra.week + ', this month ' + s.extra.month + '.');
    return o;
  }

  // The single most important thing to say at the end of the talk, or null. Order is fixed here (not left to the AI).
  function topItem(s) {
    if (!s.made) return { topic: 'no_mission', hint: 'The student has no Core Mission yet. Mention once, kindly, that a Mission can be made on the Mission page, and offer the button.' };
    var ask = s.canReason ? ' Then call show_reason_options so the student can tap the reason on the screen (do not list the options yourself), and wait for the tap.' : ' Then offer the Mission page button.';
    if (s.missedRun >= MISSED_MANY && s.unreasoned.length) return { topic: 'missed_many', days: s.missedRun, hint: 'The Core Mission was missed ' + s.missedRun + ' days in a row. Say it gently and without blame, in one short sentence, and ask if there was any difficulty.' + ask };
    if (s.missedRun >= 1 && s.missedDays[0] === addD(s.now, -1) && s.unreasoned.indexOf(s.missedDays[0]) >= 0 && s.doneToday < s.NB) return { topic: 'missed_yesterday', hint: 'Yesterday\'s Core Mission was not finished. Say it gently in one short sentence and ask if there was any difficulty.' + ask };
    if (s.pending.length) return { topic: 'today_pending', pending: s.pending, hint: 'Today\'s Core Mission is not finished yet (left: ' + s.pending.join(', ') + '). Remind in one short friendly sentence and offer the Mission page button.' };
    if (s.wkElapsed >= 3 && s.wkFull < s.wkElapsed - 1) return { topic: 'week_behind', hint: 'This week only ' + s.wkFull + ' of ' + s.wkElapsed + ' days are full. Say it in one short encouraging sentence and offer the progress page button.' };
    if (s.testLabel && !testState().started) return { topic: 'test_offer', label: s.testLabel, hint: 'Nothing is urgent. Ask ONE short friendly question: shall we do a small 5 question test on "' + s.testLabel + '"? Wait for the answer. Only if the student clearly says yes, call start_test. If the student says no or later, call student_declined and drop it.' };
    return null;
  }

  // flags are per student (several children can share one phone); without a login the key is the plain per-day one
  var who = function () { try { var u = host().USER; return u && u.uid ? '_' + String(u.uid) : ''; } catch (e) { return ''; } };
  var noKey = function () { return 'esperto_agent_no_' + iso(new Date()) + who(); };
  var declined = function () { try { return localStorage.getItem(noKey()) === '1'; } catch (e) { return false; } };

  // ---- small test: 5 MCQs on the screen. Per-day flag in localStorage: 'started' after the questions arrived, 'done:N' after the last answer ----
  var NQ = 5, TEST = null, offered = false;   // offered: get_check_in really raised the test offer in this talk (start_test is refused otherwise)   // TEST = { loading } or { label, items, n, answered, right, missed }
  var testKey = function () { return 'esperto_agent_test_' + iso(new Date()) + who(); };
  function testState() { var v = null; try { v = localStorage.getItem(testKey()); } catch (e) {} var m = /^done:(\d+)$/.exec(v || ''); return { started: v !== null, done: !!m, right: m ? +m[1] : 0 }; }
  var LET = ['A', 'B', 'C', 'D'];
  function qText() {
    var it = TEST.items[TEST.n];
    return 'Question ' + (TEST.n + 1) + ' of ' + NQ + ' is now on the screen: "' + it.q + '" Options: ' + it.o.map(function (x, k) { return LET[k] + ') ' + x; }).join('  ') + '. Read the question and the four options aloud in simple words, then wait for the answer. Never say or hint which option is correct.';
  }
  function renderTest() {
    if (typeof document === 'undefined' || !TEST || TEST.loading) return;
    var b = box('agtest'), it = TEST.items[TEST.n], mk = function (tag, txt, cls) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    var card = mk('div', null, 'agq');
    card.appendChild(mk('p', 'Sawaal ' + (TEST.n + 1) + ' / ' + NQ + '  |  ' + TEST.right + ' sahi', 'agqm'));
    card.appendChild(mk('p', it.q, 'agqq'));
    it.o.forEach(function (x, k) {
      var o = mk('button', LET[k] + '.  ' + x, 'agopt'); o.type = 'button';
      if (TEST.answered) { o.disabled = true; if (k === it.a) o.classList.add('agok'); else if (k === TEST.pick) o.classList.add('agbad'); }
      else o.onclick = function () { var r = answer(k); if (r && r.note && pickCb) pickCb(r.say); };
      card.appendChild(o);
    });
    if (TEST.answered) {
      card.appendChild(mk('p', (TEST.pick === it.a ? 'Sahi! ' : 'Galat. ') + it.e, 'agqe'));
      var nx = mk('button', TEST.n === NQ - 1 ? 'Test poora karo' : 'Agla sawaal', 'agoto'); nx.type = 'button';
      nx.onclick = function () { var r = next(); if (r && r.say && pickCb) pickCb(r.say); };
      card.appendChild(nx);
    }
    var sk = mk('button', 'Abhi nahi', 'agoto'); sk.type = 'button'; sk.onclick = function () { stopTest(); };
    card.appendChild(sk);
    b.appendChild(card);
  }
  function startTest() {
    var M = host().MISSION;
    if (TEST) return { result: 'nothing', note: 'A test is already running.' };
    if (!offered) return { result: 'nothing', note: 'The test was not offered in this talk. Do not start it; the student must first be asked and say yes.' };
    if (testState().started) return { result: 'nothing', note: 'The small test was already given today. Do not offer another.' };
    if (declined()) return { result: 'nothing', note: 'The student said no earlier today. Do not start a test.' };
    if (!M || typeof M.testFetch !== 'function') return { error: 'tests are not available here' };
    TEST = { loading: true };
    if (typeof document !== 'undefined') { var b = box('agtest'), c = document.createElement('div'); c.className = 'agq'; var l = document.createElement('p'); l.className = 'agqm'; l.textContent = 'Sawaal bana raha hoon...'; c.appendChild(l); b.appendChild(c); }
    Promise.resolve().then(function () { return M.testFetch(); }).then(function (r) {
      if (!TEST || !TEST.loading) return;   // the talk ended or the student pressed "Abhi nahi" while it was loading
      TEST = { label: r.label, items: r.items, n: 0, answered: false, pick: -1, right: 0, missed: [] };
      try { localStorage.setItem(testKey(), 'started'); } catch (e) {}
      renderTest(); if (pickCb) pickCb('The test is ready. ' + qText());
    }).catch(function (e) {
      var was = TEST; TEST = null; hideBox('agtest'); offered = false;
      try { localStorage.setItem(testKey(), 'failed'); } catch (x) {}   // no second try (and no second failure message) today
      if (was && was.loading && pickCb) pickCb('The test could not be made now (' + String((e && e.message) || 'error').slice(0, 120) + '). Say sorry in one short sentence, do not try again, and say a warm goodbye.');
    });
    return { result: 'ok', note: 'The 5 questions are being made. Say nothing about questions yet; you will get a message when the first one is on the screen.' };
  }
  // k = 0..3. Used by a tap and by the spoken answer; returns what Esperto must know (the answer is revealed only now).
  function answer(k) {
    if (!TEST || TEST.loading) return { result: 'nothing', note: 'There is no question on the screen.' };
    if (TEST.answered) return { result: 'nothing', note: 'This question is already answered. Do not change it.' };
    if (!(k >= 0 && k < 4)) return { error: 'option must be A, B, C or D' };
    var it = TEST.items[TEST.n], ok = k === it.a;
    TEST.answered = true; TEST.pick = k; if (ok) TEST.right++; else TEST.missed.push(TEST.n + 1);
    renderTest();
    var say = 'The student answered ' + LET[k] + ' on question ' + (TEST.n + 1) + '. It is ' + (ok ? 'CORRECT. Praise in a few words.' : 'WRONG. Say the correct option is ' + LET[it.a] + ' and explain in one or two short sentences, no scolding.') + ' Explanation: ' + it.e + ' The screen has a button for the next question; do not read the next question until you get it.';
    return { result: 'ok', correct: ok, correct_option: LET[it.a], explanation: it.e, note: say, say: say };
  }
  function next() {
    if (!TEST || TEST.loading || !TEST.answered) return { result: 'nothing', note: 'Wait until the current question is answered.' };
    if (TEST.n >= NQ - 1) {
      var right = TEST.right, missed = TEST.missed.slice();
      try { localStorage.setItem(testKey(), 'done:' + right); } catch (e) {}
      TEST = null; hideBox('agtest');
      var say = 'The test is over. The student got ' + right + ' of ' + NQ + ' correct' + (missed.length ? '; missed question numbers: ' + missed.join(', ') : '') + '. Say the score in one warm sentence and, if some were missed, one line of encouragement. Do not start another test today.';
      return { result: 'done', right: right, note: say, say: say };
    }
    TEST.n++; TEST.answered = false; TEST.pick = -1; renderTest();
    var q = qText(); return { result: 'ok', note: q, say: q };
  }
  function stopTest() {
    TEST = null; hideBox('agtest'); try { localStorage.setItem(noKey(), '1'); } catch (e) {}
    if (pickCb) pickCb('The student stopped the test. Say a short warm goodbye. Do not ask again today.');
  }

  function tools() {
    var s = snapshot(); if (!s) return [];
    var t = [{ name: 'get_mission_status', description: 'Returns the student\'s fresh Mission and progress numbers. Call it only when the student asks about their Mission or progress.', parameters: { type: 'OBJECT', properties: {} } },
      { name: 'get_check_in', description: 'Call this ONCE, only when the student has clearly finished the study discussion (thanks, bye, that is all, nothing more to ask). It returns the one most important Mission/progress topic to mention, or says there is nothing.', parameters: { type: 'OBJECT', properties: {} } },
      { name: 'student_declined', description: 'Call this if the student says no or later to what you raised from the check-in. After it, never raise Mission or progress again today unless the student asks.', parameters: { type: 'OBJECT', properties: {} } }];
    if (s.canReason) t.push({ name: 'show_reason_options', description: 'Shows four tap-buttons on the student screen so the student can choose why the Core Mission was missed. Use it only right after get_check_in told you to. The student taps; you then get a message with the chosen reason.', parameters: { type: 'OBJECT', properties: {} } });
    if (typeof host().MISSION.testFetch === 'function') t.push({ name: 'start_test', description: 'Starts the small 5 question test on the student screen. Call it ONLY after you offered the test (get_check_in said test_offer) and the student clearly said yes.', parameters: { type: 'OBJECT', properties: {} } }, { name: 'answer_test', description: 'Records the option the student SAID aloud for the question on the screen (not when they tapped; taps reach you as a message). Returns whether it was right and the explanation.', parameters: { type: 'OBJECT', properties: { option: { type: 'STRING', description: 'A, B, C or D' } }, required: ['option'] } }, { name: 'next_question', description: 'Moves to the next test question when the student says next (or done after the last one). Returns the question to read.', parameters: { type: 'OBJECT', properties: {} } });
    t.push({ name: 'show_page_button', description: 'Shows a button on the student screen that opens the Mission page or the Meri progress page. Then tell the student to tap it. Never open it by yourself.', parameters: { type: 'OBJECT', properties: { page: { type: 'STRING', description: 'mission or progress' } }, required: ['page'] } });
    return t;
  }

  function promptLines() {
    var s = snapshot(); if (!s) return [];
    return ['STUDENT MISSION AND PROGRESS (the only history you know about the student; it is from the Orbit app):']
      .concat(lines(s))
      .concat([
        'Rules for these records: use only the numbers above or from get_mission_status; never guess or invent a number, and if something is not listed say you do not have it.',
        'Never bring up Mission, progress, missed days or tests during a lesson or in the middle of a doubt. Answer what the student asked first. If the student asks about their Mission or progress, answer from the records in simple words.',
        'When the student has clearly finished the study discussion, call get_check_in once and say what it returns in one or two warm short sentences, then ask at most one question. Be kind: never scold or blame, never ask "why did you not do it"; ask if there was any difficulty. If the student says no or later, call student_declined and drop the topic. When get_check_in tells you to call show_reason_options, do that and wait: the student taps the reason on the screen and you then receive it as a message; never read the options aloud and never ask the same question again. If the student wants to see the page, call show_page_button and say to tap the button on the screen.',
        'Small test rules (only when the tools start_test, answer_test and next_question exist): call start_test only after the student clearly says yes to your offer. While a test runs, never say or hint the correct option before the student has answered. The student may tap an option on the screen (you then get a message with the result) or say it aloud ("B", "the second one"): then call answer_test with the letter A, B, C or D. When the student says next, call next_question. Right answer: praise in a few words. Wrong answer: say the correct option and explain in one or two short sentences. Offer a test at most once a day and never during a lesson.'
      ]);
  }

  var pickCb = null;   // esperto.html gives a function that sends a text message into the live talk
  function box(id) {
    var b = document.getElementById(id);
    if (!b) { b = document.createElement('div'); b.id = id; var bar = document.querySelector('.bar'); if (bar && bar.parentNode) bar.parentNode.insertBefore(b, bar); else document.body.appendChild(b); }
    b.replaceChildren(); b.classList.remove('hide'); return b;
  }
  function hideBox(id) { try { var b = typeof document !== 'undefined' && document.getElementById(id); if (b) { b.replaceChildren(); b.classList.add('hide'); } } catch (e) {} }
  // Four tap-buttons for "why was the Core Mission missed". The tap is saved by Mission (shown only on the student's own dashboard) and told to Esperto.
  function showReasons() {
    if (typeof document === 'undefined') return { error: 'no screen' };
    var M = host().MISSION, s = snapshot();
    if (!s || !M || typeof M.setReason !== 'function' || typeof M.reasonList !== 'function') return { error: 'reasons are not available here' };
    var days = s.unreasoned.slice();
    if (!days.length) return { result: 'nothing', note: 'Every missed day already has a reason. Do not ask again.' };
    var b = box('agreason');
    M.reasonList().forEach(function (r) {
      var x = document.createElement('button'); x.type = 'button'; x.className = 'agoto'; x.textContent = r[1];
      x.onclick = function () { try { M.setReason(days, r[0]); } catch (e) {} hideBox('agreason'); if (pickCb) pickCb('The student tapped this reason on the screen: "' + r[1] + '". ' + (REASON_NEXT[r[0]] || '')); };
      b.appendChild(x);
    });
    var n = document.createElement('button'); n.type = 'button'; n.className = 'agoto'; n.textContent = 'Abhi nahi';
    n.onclick = function () { try { localStorage.setItem(noKey(), '1'); } catch (e) {} hideBox('agreason'); if (pickCb) pickCb('The student chose not to answer. Drop the topic and say a short warm goodbye. Do not ask again today.'); };
    b.appendChild(n);
    return { result: 'ok', shown: 'four reason buttons and "Abhi nahi" are on the screen; wait for the student to tap one' };
  }

  function showButton(page) {
    if (typeof document === 'undefined') return { error: 'no screen' };
    var view = page === 'progress' ? 'dash' : page === 'mission' ? 'mission' : '';
    if (!view) return { error: 'page must be mission or progress' };
    var bx = box('agoto');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'agoto';
    b.textContent = view === 'dash' ? 'Meri progress kholo' : 'Mission kholo';
    b.onclick = function () { try { var h = host(); if (h && typeof h.go === 'function') h.go(view); } catch (e) {} };
    bx.appendChild(b);
    return { result: 'ok', shown: 'button "' + b.textContent + '" is on the screen; ask the student to tap it' };
  }
  function clearButton() { TEST = null; hideBox('agoto'); hideBox('agreason'); hideBox('agtest'); }

  // Called by esperto.html for every tool call; returns null when the call is not one of ours.
  function tool(name, args) {
    args = args || {};
    if (name === 'get_mission_status') { var s = snapshot(); return s ? { result: 'ok', records: lines(s) } : { error: 'Mission records are not available here' }; }
    if (name === 'get_check_in') {
      if (asked) return { result: 'nothing', note: 'The check-in was already given in this talk. Do not raise Mission or progress again.' };
      asked = true;
      if (declined()) return { result: 'nothing', note: 'The student said no earlier today. Say a short warm goodbye.' };
      var t = snapshot(), it = t && topItem(t);
      if (it && it.topic === 'test_offer') offered = true;
      return it ? Object.assign({ result: 'ok' }, it) : { result: 'nothing', note: 'Nothing important to raise. Say a short warm goodbye.' };
    }
    if (name === 'student_declined') { try { localStorage.setItem(noKey(), '1'); } catch (e) {} return { result: 'ok' }; }
    if (name === 'show_reason_options') return showReasons();
    if (name === 'start_test') return startTest();
    if (name === 'answer_test') { var L = String(args.option || '').trim().toUpperCase().charAt(0), k = LET.indexOf(L); if (k < 0 && /^[1-4]$/.test(L)) k = +L - 1; return answer(k); }
    if (name === 'next_question') return next();
    if (name === 'show_page_button') return showButton(String(args.page || ''));
    return null;
  }

  g.ESPAGENT = { promptLines: promptLines, tools: tools, tool: tool, newSession: function () { asked = false; offered = false; clearButton(); }, onPick: function (f) { pickCb = typeof f === 'function' ? f : null; }, clear: clearButton, _snapshot: snapshot, _top: topItem, _lines: lines };
  if (typeof module !== 'undefined' && module.exports) module.exports = g.ESPAGENT;
})();
