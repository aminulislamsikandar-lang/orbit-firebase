// The chapter menu (public/chmenu.js) on a real chapter page in jsdom: a book button LEFT of EX opens a card below it with Videos, Practice and Test.
// Practice / Test use only the admin-approved quizzes (a stub of Firestore here), no AI. Skipped when jsdom is missing.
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
      w.eval(read('public/catalog.js')); w.eval(read('public/chmenu-core.js')); w.eval(read('public/quiz.js')); w.eval(read('public/chmenu.js'));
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
  const group = p.q('.exrow .exbtns'), btns = group ? [...group.children] : [];
  t('a book button sits in the same group as EX, to its LEFT, after Back', btns.length === 2 && btns[0].dataset.act === 'chmenu' && btns[1].dataset.act === 'exnav' && btns[1].textContent === 'EX' && !!p.q('.exrow .back') && p.q('.exrow').firstElementChild.classList.contains('back'));
  t('the book button has a book icon (svg), a clear label, and starts closed', !!btns[0].querySelector('svg') && /videos, practice aur test/i.test(btns[0].getAttribute('aria-label')) && btns[0].getAttribute('aria-expanded') === 'false' && !p.q('[role=menu]'));
  p.click('[data-act=chmenu]'); await tick(60);
  const menu = p.q('[role=menu]');
  t('tapping it opens a card BELOW the row (right after the EX panel spot, before the title) with three options', !!menu && p.q('.exrow').nextElementSibling === menu && menu.nextElementSibling.tagName === 'H1' && p.qa('[data-cm=videos],[data-cm=practice],[data-cm=test]').length === 3 && p.q('[data-act=chmenu]').getAttribute('aria-expanded') === 'true');
  t('Videos shows how many videos this chapter has (1, not the other chapter\'s) and the question video', /1 video/.test(menu.textContent) && /1 sawaal ke video/.test(menu.textContent) && !p.q('[data-cm=videos]').disabled);
  t('Practice and Test are open when the approved quizzes are there: 15 questions -> a 10 question test of 10 minutes', !p.q('[data-cm=practice]').disabled && !p.q('[data-cm=test]').disabled && /10 sawaal, 10 minute/.test(p.q('[data-cm=test]').textContent));
  p.click('[data-cm=videos]'); await tick(60);
  t('Videos closes the menu and jumps to the chapter\'s Video lessons block', !p.q('[role=menu]') && !!p.q('.vid') && p.w.__scrolled === p.q('.vid'));
  p.click('[data-act=chmenu]'); await tick(40); p.click('[data-cm=practice]'); await tick(60);
  t('Practice closes the menu and jumps to the Chapter quiz card (the existing one, untouched)', !p.q('[role=menu]') && !!p.q('[data-qz]') && p.w.__scrolled === p.q('[data-qz]').closest('.card') && /Chapter quiz/.test(p.txt()));
  p.click('[data-act=chmenu]'); await tick(40); p.click('[data-act=chmenu]'); await tick(40);
  t('the book button again closes the menu', !p.q('[role=menu]'));

  // EX and the menu close each other
  p.click('[data-act=chmenu]'); await tick(40); p.click('[data-act=exnav]'); await tick(60);
  t('opening EX closes the menu', !p.q('[role=menu]') && !!p.q('.exp:not([role=menu])'));
  p.click('[data-act=chmenu]'); await tick(60);
  t('opening the menu closes EX', !!p.q('[role=menu]') && p.qa('.exp').length === 1);
  p.click('[data-cm=close]'); await tick(40);
  t('the cross button closes it', !p.q('[role=menu]'));

  // the Test
  p.click('[data-act=chmenu]'); await tick(40); p.click('[data-cm=test]'); await tick(80);
  t('Test starts: no menu, question 1 of 10, a timer showing 10:00, four options, no hint or answer shown', !p.q('[role=menu]') && /Sawaal 1 \/ 10/.test(p.txt()) && p.q('#cm-tm').textContent.match(/^(09:5\d|10:00)$/) && p.qa('[data-cm=pick]').length === 4 && !/Because of reason/.test(p.txt()) && /bina hint ke/.test(p.txt()));
  p.click('[data-cm=pick][data-i="2"]'); await tick(40);
  t('picking an option marks it (not right or wrong yet)', p.q('[data-cm=pick][data-i="2"]').getAttribute('aria-pressed') === 'true' && !/Sahi jawab/.test(p.txt()));
  p.click('[data-act=chmenu]'); await tick(40);
  t('a running test is not closed by the book button, and the page keeps showing it', /Sawaal 1 \/ 10/.test(p.txt()));
  const qsel = p.w.CHMENU._state.t.qs;
  for (let i = 0; i < 10; i++) { const a = i < 7 ? qsel[i].a : (qsel[i].a + 1) % 4; p.click(`[data-cm=pick][data-i="${a}"]`); await tick(20); p.click('[data-cm=next]'); await tick(30); }
  t('after the last question: the score, 70% pass, and a review of the 3 wrong questions with the right answer and the reason', /7 \/ 10/.test(p.txt()) && /70%/.test(p.txt()) && /Pass/.test(p.txt()) && p.qa('.card div[style*="border-top"]').length === 3 && /Sahi jawab:/.test(p.txt()) && /Because of reason/.test(p.txt()));
  const hist = JSON.parse(p.w.localStorage.getItem('orbit.chtest.u1') || '{}');
  t('the result is saved on this phone for this account and chapter, and the menu shows it next time', Object.keys(hist).join() === 'c7-maths-as|1' && hist['c7-maths-as|1'][0].p === 70 && hist['c7-maths-as|1'][0].n === 10);
  p.click('[data-cm=close]'); await tick(40); p.click('[data-act=chmenu]'); await tick(40);
  t('menu: "pichhli baar 70%" on the Test row', /pichhli baar 70%/.test(p.q('[data-cm=test]').textContent));
  p.click('[data-cm=test]'); await tick(60);
  p.w.CHMENU._state.t.endsAt = Date.now() - 1; p.w.draw(); await tick(60);
  t('when the time is over the test ends by itself: "time khatam", unanswered count as wrong', /time khatam/.test(p.txt()) && /0 \/ 10/.test(p.txt()));
  p.click('[data-cm=again]'); await tick(60);
  t('"Dobara test" starts a new test', /Sawaal 1 \/ 10/.test(p.txt()) && p.w.CHMENU._state.t.stage === 'run');
  p.click('[data-cm=quit]'); await tick(40);
  t('"Test chhodo" leaves without saving a result', !/Sawaal 1/.test(p.txt()) && !p.q('[role=menu]') && JSON.parse(p.w.localStorage.getItem('orbit.chtest.u1'))['c7-maths-as|1'].length === 2);

  // another chapter starts clean; videos of the other chapter are its own
  p.click('[data-act=chmenu]'); await tick(40); p.click('[data-cm=test]'); await tick(60);
  await p.show(2);
  t('going to another chapter closes the menu and drops the running test', !p.q('[role=menu]') && !/Sawaal 1/.test(p.txt()) && p.w.CHMENU._state.t === null);
  p.click('[data-act=chmenu]'); await tick(60);
  t('chapter 2: its own video count, its own quiz', /1 video/.test(p.q('[role=menu]').textContent) && !/sawaal ke video/.test(p.q('[role=menu]').textContent));

  // no videos, no quiz yet
  p = await open({ docs: () => [], videos: [] });
  p.click('[data-act=chmenu]'); await tick(60);
  const m2 = p.q('[role=menu]');
  t('a chapter without videos or approved quiz: all three rows are shown but disabled, with a reason', p.q('[data-cm=videos]').disabled && p.q('[data-cm=practice]').disabled && p.q('[data-cm=test]').disabled && /Abhi is chapter ke video nahi hain/.test(m2.textContent) && /quiz abhi nahi bana/.test(m2.textContent));
  p.click('[data-cm=test]'); await tick(30);
  t('a disabled row does nothing when tapped', !p.q('[role=menu]') === false && !/Sawaal 1/.test(p.txt()));

  // only 3 questions approved: Practice yes, Test needs 5
  p = await open({ docs: ch => [{ course: 'c7-maths-as', ch, level: 'easy', status: 'approved', items: [0, 1, 2, 3, 4].map(i => item(i, 'easy')).slice(0, 5) }].map(d => Object.assign(d, { items: d.items.slice(0, 4) })) });
  p.click('[data-act=chmenu]'); await tick(60);
  t('fewer than 5 playable questions: the Chapter quiz itself needs 5, so Practice and Test stay off with a reason', p.q('[data-cm=practice]').disabled && p.q('[data-cm=test]').disabled);

  // 5 questions of one level only: Practice and Test (5 questions) work
  p = await open({ docs: ch => [{ course: 'c7-maths-as', ch, level: 'medium', status: 'approved', items: [0, 1, 2, 3, 4].map(i => item(i, 'medium')) }] });
  p.click('[data-act=chmenu]'); await tick(60);
  t('5 questions of a single level: Practice and a 5 question, 5 minute Test are available', !p.q('[data-cm=practice]').disabled && !p.q('[data-cm=test]').disabled && /5 sawaal, 5 minute/.test(p.q('[data-cm=test]').textContent));

  // non-approved quizzes never reach students
  p = await open({ docs: ch => quizDocs(ch).map(d => Object.assign(d, { status: 'pending' })) });
  p.click('[data-act=chmenu]'); await tick(60);
  t('quizzes that are not approved are never used (Practice and Test stay off)', p.q('[data-cm=practice]').disabled && p.q('[data-cm=test]').disabled);

  // no AI and no network: nothing in the module can call the server
  const src = read('public/chmenu.js') + read('public/chmenu-core.js');
  t('the module makes no network or AI call (no fetch, no /api)', !/fetch\(|XMLHttpRequest|\/api\/|XHR/.test(src));
  const idx = read('public/index.html'), sw = read('public/sw.js');
  t('index.html loads chmenu-core.js then chmenu.js right after quiz.js; the service worker keeps both offline', idx.indexOf('<script src="/quiz.js"></script>\n<script src="/chmenu-core.js"></script>\n<script src="/chmenu.js"></script>') > 0 && sw.includes("'/chmenu-core.js'") && sw.includes("'/chmenu.js'"));
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
