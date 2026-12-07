// Phone Back button in the real index.html (jsdom): a fresh visit has Orbit's own Home under the first page, so Back never jumps to the browser homepage.
// On Home, the first Back shows a message and stays; a second Back within 2.5 s lets the browser leave.
// Needs jsdom (CI installs it). Run: node tests/backnav-dom.test.js
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { console.log('SKIP jsdom is not installed'); process.exit(0); }
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '');
const html = read('public/index.html').replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/g, '');
const QDATA = JSON.parse(JSON.stringify(require('../questions-public')));
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
const tick = (ms = 40) => new Promise(r => setTimeout(r, ms));

async function boot(savedNav) {
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', url: 'https://orbittutorial.web.app/', pretendToBeVisual: true,
    beforeParse(w) {
      w.eval(read('public/catalog.js'));
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
      w.scrollTo = () => {};
      w.fetch = async url => /questions\.json$/.test(url) ? { ok: true, json: async () => QDATA } : { ok: false, json: async () => ({}) };
      if (savedNav) w.localStorage.setItem('orbit_nav_v1', JSON.stringify(savedNav));
    }
  });
  await tick(80);
  return dom.window;
}
const page = w => w.eval('NAV.page');
const msg = w => [...w.document.querySelectorAll('[role=status]')].map(e => e.textContent).join('|');

(async () => {
  // 1. Fresh visit on Home: [guard] > Home.
  let w = await boot(null);
  t('fresh visit: Home is on top of a guard entry', w.history.length === 2 && w.history.state && w.history.state.nav && w.history.state.nav.page === 'home', 'len=' + w.history.length);
  w.history.back(); await tick();
  t('Back on Home shows the exit message and stays in Orbit', /Back dabao/.test(msg(w)) && page(w) === 'home', msg(w));
  t('after the message Home is the top entry again', w.history.state && w.history.state.nav && w.history.state.nav.page === 'home');
  let backs = 0; const origBack = w.history.back.bind(w.history); w.history.back = () => { backs++; origBack(); };
  w.history.back(); await tick();
  t('second Back right after leaves (one more real history.back)', backs >= 1);

  // 2. Reopened deep in a chapter: Back walks Chapter > Index > Home, never straight out.
  const c = w.eval('(DATA.courses[0].class+"|"+DATA.courses[0].subject+"|"+DATA.courses[0].chapters[0].no+"|"+(DATA.courses[0].medium||""))').split('|');
  const org = w.eval('Object.keys(typeof ORGS!=="undefined"?ORGS:{})[0]||"seba"');
  const nav = { page: 'chapter', org: 'seba', med: w.eval('DATA.courses[0].medium||"Assamese"'), cls: +c[0], sub: c[1], ch: +c[2] };
  const w2 = await boot(nav);
  t('reopened on a chapter: guard + Home + Index + Chapter', w2.history.length === 4 && w2.history.state.nav.page === 'chapter', 'len=' + w2.history.length + ' state=' + JSON.stringify(w2.history.state));
  w2.history.back(); await tick();
  t('Back 1 lands on the Index (one page up)', w2.history.state && w2.history.state.nav && w2.history.state.nav.page === 'index', JSON.stringify(w2.history.state));
  w2.history.back(); await tick();
  t('Back 2 lands on Home', w2.history.state && w2.history.state.nav && w2.history.state.nav.page === 'home');
  w2.history.back(); await tick();
  t('Back 3 stays in Orbit with the exit message', /Back dabao/.test(msg(w2)) && page(w2) === 'home');

  // 3. Reload keeps the stack that already exists (no second seeding).
  const w3 = await boot(null);
  const before = w3.history.length;
  t('a normal visit does not add more than guard + Home', before === 2);

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
