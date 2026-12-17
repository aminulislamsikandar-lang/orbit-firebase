// Temporarily switched-off buttons on the course, Kid mode and "Parent of" screens (PAUSED in public/index.html).
// Needs jsdom. Run: node tests/paused-buttons.test.js
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { console.log('SKIP jsdom is not installed'); process.exit(0); }
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '');
const html = read('public/index.html').replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/g, '');   // only the inline app script; modules are not needed here
const QDATA = JSON.parse(JSON.stringify(require('../questions-public')));
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
const tick = (ms = 30) => new Promise(r => setTimeout(r, ms));

async function boot({ stored, cache, getFails, hash = '', uid = 'u1' }) {
  const box = { stored: stored || null, setCalls: 0, clearCalls: 0 };
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', url: 'https://orbittutorial.web.app/' + hash, pretendToBeVisual: true,
    beforeParse(w) {
      w.eval(read('public/catalog.js'));
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
      w.scrollTo = () => {};
      w.fetch = async url => /questions\.json$/.test(url) ? { ok: true, json: async () => QDATA } : { ok: false, json: async () => ({}) };
      if (cache) w.localStorage.setItem('orbit_course_v1_' + uid, JSON.stringify(cache));
      w.CLOUD = { token: async () => 't', push: async () => {}, login: async () => {}, logout: async () => {},
        course: { get: async () => { if (getFails) throw new Error('offline'); return box.stored; }, set: async c => { box.setCalls++; if (box.stored) { const e = new Error('denied'); e.code = 'permission-denied'; throw e; } box.stored = c.own ? { own: true } : { org: c.org, cls: +c.cls, med: c.med }; }, clear: async () => { box.clearCalls++; box.stored = null; } } };
    }
  });
  const w = dom.window;
  await tick(60);
  w.onCloudUser({ uid, name: 'Test', email: 't@example.com', photo: '' });
  await tick(80);
  const click = sel => { const b = w.document.querySelector(sel); if (!b) throw new Error('no button ' + sel); b.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
  const app = () => w.document.querySelector('#app').textContent;
  return { w, box, click, app, ids: () => w.eval('DATA.courses.map(c=>c.id)') };
}

(async () => {
  let s = await boot({});
  const off = sel => s.w.document.querySelector(sel).disabled;
  t('course screen: School and Custom are off', off('[data-act=cstep][data-v=school]') && off('[data-act=csown]'));
  t('course screen: Board and Kid are on', !off('[data-act=cstep][data-v=board]') && !off('[data-act=kidmode]'));
  s.click('[data-act=kidmode]');
  t('Kid mode: only "I am parent" is on', !off('[data-act=kidrole][data-v=parent]') && off('[data-act=kidrole][data-v=kid]') && off('[data-act=kidrole][data-v=mentor]') && off('[data-act=kiddev]'));
  s.click('[data-act=kidrole][data-v=parent]');
  t('Parent of: Not Kid is on, Kid is off', !off('[data-act=kidof][data-v=notkid]') && off('[data-act=kidof][data-v=kid]'));
  s.w.close();
  console.log(`${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
