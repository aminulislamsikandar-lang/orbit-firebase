// The chapter menu (public/chmenu.js) on a real chapter page in jsdom: a book button LEFT of EX opens a card below it with Videos, Practice and Test.
// Each row opens its OWN page (chvideos / chpractice / chtest) and Back returns to the chapter. The Test uses only the admin-approved quizzes (a stub of Firestore here); the Practice page also has the AI question bar (BYOAK, api stubbed here).
// Skipped when jsdom is missing.
// Run: node tests/chmenu-dom.test.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
let JSDOM = null; try { ({ JSDOM } = require('jsdom')); } catch (e) {}
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
if (!JSDOM) { console.log('SKIP  jsdom not installed (npm i -D jsdom) - chapter menu tests not run'); console.log('0 passed, 0 failed'); process.exit(0); }
const QDATA = JSON.parse(JSON.stringify(require('../questions-public')));
const course = QDATA.courses.find(c => c.id === 'c7-maths-as');
const ch1 = course.chapters.find(x => x.no === 1), ch2 = course.chapters.find(x => x.no === 2);
const q1 = ch1.sections[0].questions[0].id;
const page = read('public/index.html').replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/g, '');
const tick = (ms = 40) => new Promise(r => setTimeout(r, ms));
const item = (i, l) => ({ q: 'Which statement number ' + i + ' of ' + l + ' is right?', o: ['one ' + i + l, 'two ' + i + l, 'three ' + i + l, 'four ' + i + l], a: i % 4, e: 'Because of reason ' + i + ' ' + l });
const quizDocs = ch => ['easy', 'medium', 'hard'].map(l => ({ course: 'c7-maths-as', ch, level: l, status: 'approved', items: [0, 1, 2, 3, 4].map(i => item(i, l)) }));

async function open(opts = {}) {
  const dom = new JSDOM(page, {
    runScripts: 'dangerously', url: 'https://orbittutorial.web.app/', pretendToBeVisual: true,
    beforeParse(w) {
      w.eval(read('public/catalog.js')); w.eval(read('public/chmenu-core.js')); w.eval(read('public/quiz.js')); w.eval(read('public/chmenu.js')); w.eval(read('public/chpractice.js'));
      if (opts.key) w.PARENT_KEY = { has: () => true, headers: () => ({}), setUser() {}, viewHTML: () => '' };
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
      w.scrollTo = () => {}; w.WARP = { block: x => '<div>' + x + '</div>' };
      w.Element.prototype.scrollIntoView = function () { w.__scrolled = this; };
      w.fetch = async url => /questions\.json$/.test(url) ? { ok: true, json: async () => QDATA } : { ok: false, status: 404, json: async () => ({}) };
      w.CLOUD = { token: async () => 't', push: async () => {}, login: async () => {}, logout: async () => {}, course: { get: async () => ({ org: 'halimon', cls: 7, med: 'Assamese' }), set: async () => {} },
        quiz: { approved: async (cid, chNo) => (opts.docs === undefined ? quizDocs(chNo) : opts.docs(chNo)), approvedForCourse: async () => [], forChapter: async () => [] } };
    }
  });
  const w = dom.window, d = w.document; await tick(60);
  w.onCloudUser({ uid: 'u1', name: 'Test', email: 't@example.com', photo: '' }); await tick(80);
  if (opts.videos) w.eval('VIDEOS=' + JSON.stringify(opts.videos));
  const show = no => { w.eval(`NAV={page:'chapter',org:'halimon',med:'Assamese',cls:7,sub:'Mathematics',ch:${no}};VIEW='home';draw()`); return tick(200); };
  await show(1);
  return { w, d, show, q: s => d.querySelector(s), qa: s => [...d.querySelectorAll(s)], click: s => { const e = d.querySelector(s); if (e) e.click(); return !!e; }, txt: () => d.getElementById('app').textContent };
}

(async () => {
  let p = await open({ videos: [{ id: 'v1', title: 'Fractions introduction', course: 'c7-maths-as', chapter: 1 }, { id: 'v2', title: 'One question video', course: 'c7-maths-as', qid: q1 }, { id: 'v3', title: 'Other chapter video', course: 'c7-maths-as', chapter: 2 }] });
  const nav = () => p.w.eval('NAV.page');
  const group = p.q('.exrow .exbtns'), btns = group ? [...group.children] : [];
  t('a book button sits in the same group as EX, to its LEFT, after Back', btns.length === 2 && btns[0].dataset.act === 'chmenu' && btns[1].dataset.act === 'exnav' && btns[1].textContent === 'EX' && !!p.q('.exrow .back'));
  t('the book button has a book icon (svg), a clear label, and starts closed', !!btns[0].querySelector('svg') && /videos, practice, test aur lab/i.test(btns[0].getAttribute('aria-label')) && btns[0].getAttribute('aria-expanded') === 'false' && !p.q('[role=menu]'));
  t('the chapter page itself is clean: no Video lessons block and no Chapter quiz card on it', !p.q('.vid:not(.qv)') && !p.q('[data-qz]') && !/Video lessons/.test(p.txt()) && !/Chapter quiz/.test(p.txt()));   // .vid.qv is the per-question video slot: it stays under the questions
  p.click('[data-act=chmenu]'); await tick(60);
  const menu = p.q('[role=menu]');
  t('tapping it opens a card BELOW the row (right after the EX panel spot, before the title) with three options', !!menu && p.q('.exrow').nextElementSibling === menu && menu.nextElementSibling.tagName === 'H1' && p.qa('[data-cm=videos],[data-cm=practice],[data-cm=test]').length === 3);
  t('Videos shows how many videos this chapter has (1, not the other chapter\'s) and the question video', /1 video/.test(menu.textContent) && /1 sawaal ke video/.test(menu.textContent) && !p.q('[data-cm=videos]').disabled);
  t('Practice and Test are open when the approved quizzes are there: 15 questions -> a 10 question test of 10 minutes', !p.q('[data-cm=practice]').disabled && !p.q('[data-cm=test]').disabled && /10 sawaal, 10 minute/.test(p.q('[data-cm=test]').textContent));
  t('the menu has no admin box (that lives on the Videos page now)', !p.q('[data-cm=addvid]'));

  // ---- Videos page ----
  p.click('[data-cm=videos]'); await tick(80);
  t('Videos opens its own page: the menu is closed, the title is "Chapter 1: Videos", this chapter\'s video is listed, the other chapter\'s is not', nav() === 'chvideos' && !p.q('[role=menu]') && /Chapter 1: Videos/.test(p.q('h1').textContent) && /Fractions introduction/.test(p.txt()) && !/Other chapter video/.test(p.txt()) && p.qa('.vrow').length === 1);
  t('the Videos page has no quiz card and no EX / book buttons', !p.q('[data-qz]') && !p.q('.exbtns'));
  p.click('.vrow'); await tick(80);
  t('a video opens its own player page and its Back says "Videos"', nav() === 'video' && /Videos/.test(p.q('.back').textContent));
  p.click('.back'); await tick(80);
  t('Back from the video returns to the Videos page', nav() === 'chvideos');
  p.click('.back'); await tick(80);
  t('Back from the Videos page returns to the chapter, which is clean again', nav() === 'chapter' && !!p.q('[data-act=chmenu]') && !p.q('.vid:not(.qv)'));

  // ---- Practice page ----
  p.click('[data-act=chmenu]'); await tick(40); p.click('[data-cm=practice]'); await tick(80);
  t('Practice opens its own page with the Chapter quiz card (the existing one, untouched) and the History button', nav() === 'chpractice' && /Chapter 1: Practice/.test(p.q('h1').textContent) && !!p.q('[data-qz]') && /Chapter quiz/.test(p.txt()) && !!p.q('.cpbar [data-cp=hist]'));
  t('without the parent\'s Gemini key (BYOAK) there is no AI button, only a note with a link to the BYOAK page', !p.q('[data-cp=gen]') && /BYOAK/.test(p.txt()) && !!p.q('[data-act=nav][data-v=ai]'));
  p.click('.back'); await tick(60);
  t('Back from Practice returns to the chapter', nav() === 'chapter');

  // ---- the Test page ----
  p.click('[data-act=chmenu]'); await tick(40); p.click('[data-cm=test]'); await tick(80);
  t('Test opens its own page with a start card (10 questions, 10 minutes), the test does not start by itself', nav() === 'chtest' && /10 sawaal, 10 minute/.test(p.txt()) && !!p.q('[data-cm=test]') && p.w.CHMENU._state.t === null && !p.q('#cm-tm'));
  p.click('[data-cm=test]'); await tick(80);
  t('"Test shuru karo": question 1 of 10, a timer showing 10:00, four options, no hint or answer shown', /Sawaal 1 \/ 10/.test(p.txt()) && p.q('#cm-tm').textContent.match(/^(09:5\d|10:00)$/) && p.qa('[data-cm=pick]').length === 4 && !/Because of reason/.test(p.txt()) && /bina hint ke/.test(p.txt()));
  p.click('[data-cm=pick][data-i="2"]'); await tick(40);
  t('picking an option marks it (not right or wrong yet)', p.q('[data-cm=pick][data-i="2"]').getAttribute('aria-pressed') === 'true' && !/Sahi jawab/.test(p.txt()));
  p.click('.back'); await tick(60);
  p.click('[data-act=chmenu]'); await tick(40);
  t('leaving a running test keeps it: the chapter menu says it is running', nav() === 'chapter' && /Test chal raha hai/.test(p.q('[data-cm=test]').textContent) && p.w.CHMENU._state.t.stage === 'run');
  p.click('[data-cm=close]'); await tick(40);
  t('the cross button closes the menu even while a test runs', !p.q('[role=menu]') && p.w.CHMENU._state.t.stage === 'run');
  p.click('[data-act=chmenu]'); await tick(40); p.click('[data-cm=test]'); await tick(80);
  t('opening Test again shows the running test where it was', nav() === 'chtest' && /Sawaal 1 \/ 10/.test(p.txt()) && p.q('[data-cm=pick][data-i="2"]').getAttribute('aria-pressed') === 'true');
  const qsel = p.w.CHMENU._state.t.qs;
  for (let i = 0; i < 10; i++) { const a = i < 7 ? qsel[i].a : (qsel[i].a + 1) % 4; p.click(`[data-cm=pick][data-i="${a}"]`); await tick(20); p.click('[data-cm=next]'); await tick(30); }
  t('after the last question: the score, 70% pass, and a review of the 3 wrong questions with the right answer and the reason', /7 \/ 10/.test(p.txt()) && /70%/.test(p.txt()) && /Pass/.test(p.txt()) && p.qa('.card div[style*="border-top"]').length === 3 && /Sahi jawab:/.test(p.txt()) && /Because of reason/.test(p.txt()));
  const hist = JSON.parse(p.w.localStorage.getItem('orbit.chtest.u1') || '{}');
  t('the result is saved on this phone for this account and chapter, and the menu shows it next time', Object.keys(hist).join() === 'c7-maths-as|1' && hist['c7-maths-as|1'][0].p === 70 && hist['c7-maths-as|1'][0].n === 10);
  p.click('[data-cm=close]'); await tick(40);
  t('"Band karo" on the result goes back to the start card, which shows the last result', /pichhli baar: 70%/i.test(p.txt()) && !!p.q('[data-cm=test]'));
  p.click('[data-cm=test]'); await tick(60);
  p.w.CHMENU._state.t.endsAt = Date.now() - 1; p.w.draw(); await tick(60);
  t('when the time is over the test ends by itself: "time khatam", unanswered count as wrong', /time khatam/.test(p.txt()) && /0 \/ 10/.test(p.txt()));
  p.click('[data-cm=again]'); await tick(60);
  t('"Dobara test" starts a new test', /Sawaal 1 \/ 10/.test(p.txt()) && p.w.CHMENU._state.t.stage === 'run');
  p.click('[data-cm=quit]'); await tick(40);
  t('"Test chhodo" leaves without saving a result and shows the start card again', !/Sawaal 1/.test(p.txt()) && !!p.q('[data-cm=test]') && JSON.parse(p.w.localStorage.getItem('orbit.chtest.u1'))['c7-maths-as|1'].length === 2);
  p.click('[data-cm=test]'); await tick(60);
  p.click('.back'); await tick(60);
  p.click('[data-act=chmenu]'); await tick(40);
  t('menu: "pichhli baar" is not shown while a test runs, the Test row says it is running', /Test chal raha hai/.test(p.q('[data-cm=test]').textContent));

  // EX and the menu close each other
  p.click('[data-act=exnav]'); await tick(60);
  t('opening EX closes the menu', !p.q('[role=menu]') && !!p.q('.exp:not([role=menu])'));
  p.click('[data-act=chmenu]'); await tick(60);
  t('opening the menu closes EX', !!p.q('[role=menu]') && p.qa('.exp').length === 1);
  p.click('[data-act=chmenu]'); await tick(40);
  t('the book button again closes the menu', !p.q('[role=menu]'));

  // another chapter starts clean; videos of the other chapter are its own
  await p.show(2);
  t('going to another chapter drops the running test', !/Sawaal 1/.test(p.txt()) && p.w.CHMENU._state.t === null);
  p.click('[data-act=chmenu]'); await tick(60);
  t('chapter 2: its own video count, its own quiz', /1 video/.test(p.q('[role=menu]').textContent) && !/sawaal ke video/.test(p.q('[role=menu]').textContent));

  // no videos, no quiz yet
  p = await open({ docs: () => [], videos: [] });
  p.click('[data-act=chmenu]'); await tick(60);
  const m2 = p.q('[role=menu]');
  t('a chapter without videos or approved quiz: Videos and Test are disabled with a reason; Practice stays open (History and the AI question)', p.q('[data-cm=videos]').disabled && !p.q('[data-cm=practice]').disabled && p.q('[data-cm=test]').disabled && /Abhi is chapter ke video nahi hain/.test(m2.textContent) && /quiz abhi nahi bana/.test(m2.textContent));
  p.click('[data-cm=videos]'); await tick(30);
  t('a disabled row does nothing when tapped', !!p.q('[role=menu]') && nav() === 'chapter');
  p.click('[data-cm=practice]'); await tick(80);
  t('Practice opens even without an approved quiz: the bar and an empty History, no quiz card', nav() === 'chpractice' && !!p.q('.cpbar') && !p.q('[data-qz]'));
  p.click('[data-cp=hist]'); await tick(40);
  t('History starts empty', /Abhi koi sawaal save nahi hua/.test(p.txt()));

  // only 4 questions approved: Practice open, Test needs 5
  p = await open({ docs: ch => [{ course: 'c7-maths-as', ch, level: 'easy', status: 'approved', items: [0, 1, 2, 3, 4].map(i => item(i, 'easy')) }].map(d => Object.assign(d, { items: d.items.slice(0, 4) })) });
  p.click('[data-act=chmenu]'); await tick(60);
  t('fewer than 5 playable questions: Test stays off with a reason, Practice stays open', p.q('[data-cm=test]').disabled && !p.q('[data-cm=practice]').disabled);

  // 5 questions of one level only: a 5 question test works
  p = await open({ docs: ch => [{ course: 'c7-maths-as', ch, level: 'medium', status: 'approved', items: [0, 1, 2, 3, 4].map(i => item(i, 'medium')) }] });
  p.click('[data-act=chmenu]'); await tick(60);
  t('5 questions of a single level: a 5 question, 5 minute Test is available', !p.q('[data-cm=test]').disabled && /5 sawaal, 5 minute/.test(p.q('[data-cm=test]').textContent));

  // non-approved quizzes never reach students
  p = await open({ docs: ch => quizDocs(ch).map(d => Object.assign(d, { status: 'pending' })) });
  p.click('[data-act=chmenu]'); await tick(60);
  t('quizzes that are not approved are never used (Test stays off)', p.q('[data-cm=test]').disabled);

  // ---- the AI question on the Practice page (BYOAK) ----
  p = await open({ key: true });
  const calls = []; let n = 0;
  p.w.api = async (path, body) => { calls.push({ path, body }); n++; return { item: { q: 'AI question number ' + n + ' of the chapter?', o: ['alpha ' + n, 'beta ' + n, 'gamma ' + n, 'delta ' + n], a: 1, e: 'Because beta ' + n + ' is right.', l: 'medium' } }; };
  p.click('[data-act=chmenu]'); await tick(40); p.click('[data-cm=practice]'); await tick(80);
  const bar = p.q('.cpbar');
  t('with the key: the AI button, the score and History sit in a bar that stays at the top of the page (sticky)', !!bar && !!bar.querySelector('[data-cp=gen]') && !!bar.querySelector('[data-cp=hist]') && /0 sahi \/ 0 sawaal/.test(bar.textContent) && /position:sticky/.test(read('public/chpractice.js').replace(/\s/g, '')) && !/BYOAK kholo/.test(p.txt()));
  t('before the first question the AI button says "AI se sawaal banao"', /AI se sawaal banao/.test(bar.textContent));
  p.click('[data-cp=gen]'); await tick(80);
  t('one click = one AI call for this course and chapter, and exactly one question with four options is shown', calls.length === 1 && calls[0].path === '/api/practice' && calls[0].body.course === 'c7-maths-as' && calls[0].body.ch === 1 && Array.isArray(calls[0].body.seen) && calls[0].body.seen.length === 0 && /AI question number 1/.test(p.txt()) && p.qa('[data-cp=pick]').length === 4);
  t('the button stays in the top bar (not under the question) and now says "Agla sawaal (AI)"', p.q('.cpbar [data-cp=gen]') && /Agla sawaal \(AI\)/.test(p.q('.cpbar').textContent) && p.qa('[data-cp=gen]').length === 1);
  p.click('[data-cp=gen]'); await tick(60);
  t('asking for the next question before answering is refused with a note, no second AI call', calls.length === 1 && /Pehle is sawaal ka jawab chuno/.test(p.txt()));
  const st = p.w.CHPRACTICE._state, wrong = (st.cur.a + 1) % 4;
  p.click(`[data-cp=pick][data-i="${wrong}"]`); await tick(40);
  t('a wrong answer: the right option is marked, "Galat jawab" with the right letter and the reason; the score counts it', /Galat jawab\. Sahi jawab [A-D] hai\./.test(p.txt()) && /Because beta 1/.test(p.txt()) && /0 sahi \/ 1 sawaal/.test(p.q('.cpbar').textContent) && p.qa('[data-cp=pick]').every(b => b.disabled));
  const saved = JSON.parse(p.w.localStorage.getItem('orbit.chprac.u1') || '{}');
  t('the question is saved in History on this phone (localStorage, this account and chapter) with its result', Object.keys(saved).join() === 'c7-maths-as|1' && saved['c7-maths-as|1'].length === 1 && saved['c7-maths-as|1'][0].ok === false && saved['c7-maths-as|1'][0].tries === 1);
  p.click('[data-cp=gen]'); await tick(80);
  t('the next click gives a second question, and the first one is gone from the screen (one question at a time); the first one was sent as "already had"', calls.length === 2 && /AI question number 2/.test(p.txt()) && !/AI question number 1/.test(p.txt()) && calls[1].body.seen.length === 1 && /AI question number 1/.test(calls[1].body.seen[0]));
  p.click(`[data-cp=pick][data-i="${st.cur.a}"]`); await tick(40);
  t('a right answer: "Sahi jawab." and the score is 1 sahi / 2 sawaal', /Sahi jawab\./.test(p.txt()) && /1 sahi \/ 2 sawaal/.test(p.q('.cpbar').textContent));
  p.click('[data-cp=hist]'); await tick(40);
  t('History (2) lists both questions, newest first, with a tick or a cross and a try count; the bar is still on top', /Sawaal par wapas/.test(p.q('.cpbar').textContent) && p.qa('[data-cp=redo]').length === 2 && /AI question number 2/.test(p.qa('[data-cp=redo]')[0].textContent) && /1 baar/.test(p.qa('[data-cp=redo]')[0].textContent) && !p.q('[data-cp=pick]'));
  p.click('[data-cp=redo][data-i="1"]'); await tick(40);
  t('tapping an old question practises it again (no AI call, options in a new order, not answered yet)', calls.length === 2 && /AI question number 1/.test(p.txt()) && p.qa('[data-cp=pick]').length === 4 && p.qa('[data-cp=pick]').every(b => !b.disabled) && !/Galat jawab/.test(p.txt()));
  p.click(`[data-cp=pick][data-i="${p.w.CHPRACTICE._state.cur.a}"]`); await tick(40);
  const saved2 = JSON.parse(p.w.localStorage.getItem('orbit.chprac.u1'))['c7-maths-as|1'];
  t('the second try is saved on the same History row (2 baar, now right, moved to the top), not added twice', saved2.length === 2 && /AI question number 1/.test(saved2[0].q) && saved2[0].tries === 2 && saved2[0].ok === true);
  await p.show(2); p.click('[data-act=chmenu]'); await tick(40); p.click('[data-cm=practice]'); await tick(80);
  t('another chapter has its own, empty History and a fresh score', /0 sahi \/ 0 sawaal/.test(p.q('.cpbar').textContent) && /History \(0\)/.test(p.q('.cpbar').textContent));
  p.w.api = async () => { throw new Error('Aapki Gemini key ki aaj ki free limit khatam ho gayi.'); };
  p.click('[data-cp=gen]'); await tick(60);
  t('an AI error is shown under the bar in plain words and the page stays usable', /free limit khatam/.test(p.q('.cpbar').textContent) && !!p.q('[data-cp=gen]') && !p.q('[data-cp=gen]').disabled);

  // ---- the code ----
  const src = read('public/chmenu.js') + read('public/chmenu-core.js') + read('public/chpractice.js');
  t('the browser modules make no network call themselves (no fetch, no XHR); the AI call goes through the app\'s api()', !/fetch\(|XMLHttpRequest|XHR/.test(src) && /g\.api\('\/api\/practice'/.test(src) && !/\/api\//.test(read('public/chmenu.js') + read('public/chmenu-core.js')));
  t('no innerHTML in the new page module', !/innerHTML/.test(read('public/chpractice.js').replace(/\/\/.*$/gm, '')));
  const idx = read('public/index.html'), sw = read('public/sw.js');
  t('index.html loads chmenu-core.js, chmenu.js and chpractice.js right after quiz.js; the service worker keeps all three offline', idx.indexOf('<script src="/quiz.js"></script>\n<script src="/chmenu-core.js"></script>\n<script src="/chmenu.js"></script>\n<script src="/chpractice.js"></script>') > 0 && sw.includes("'/chmenu-core.js'") && sw.includes("'/chmenu.js'") && sw.includes("'/chpractice.js'"));
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
