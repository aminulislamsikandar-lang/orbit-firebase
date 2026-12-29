// Sidebar > Videos opens Public Videos (default); inside, videos sit in subject folders. Real index.html in jsdom.
// Needs jsdom (CI installs it). Run: node tests/public-videos-folders.test.js
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { console.log('SKIP jsdom is not installed'); process.exit(0); }
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '');
const html = read('public/index.html').replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/g, '');
const QDATA = JSON.parse(JSON.stringify(require('../questions-public')));
const PV = require('../publicvideos').map(({ id, cls, subject, org, med, title, desc, file }) => Object.assign({ id, cls, subject }, org ? { org } : {}, med ? { med } : {}, { title, desc, file }));
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
const tick = (ms = 30) => new Promise(r => setTimeout(r, ms));
async function boot(lock) {
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', url: 'https://jonakiai.in/', pretendToBeVisual: true,
    beforeParse(w) {
      w.eval(read('public/catalog.js'));
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
      w.scrollTo = () => {};
      w.fetch = async url => /questions\.json$/.test(url) ? { ok: true, json: async () => QDATA } : /publicvideos\.json$/.test(url) ? { ok: true, json: async () => PV } : { ok: false, json: async () => ({}) };
      w.CLOUD = { token: async () => 't', push: async () => {}, login: async () => {}, logout: async () => {}, course: { get: async () => lock, set: async () => {} } };
    }
  });
  const w = dom.window; await tick(60);
  w.onCloudUser({ uid: 'u1', name: 'Test', email: 't@example.com', photo: '' }); await tick(80);
  const click = sel => { const b = w.document.querySelector(sel); if (!b) throw new Error('no button ' + sel); b.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
  return { w, click, app: () => w.document.querySelector('#app') };
}
(async () => {
  let s = await boot({ org: 'seba', cls: 10, med: 'Assamese' });
  s.click('.sitem[data-v=pubvideo]'); await tick();
  t('the Videos menu item opens Public Videos', s.w.eval('VIEW') === 'pubvideo');
  const tabs = [...s.app().querySelectorAll('.gtabs [data-v]')].map(b => b.textContent.trim());
  t('tabs: Public Videos first, Get Video second', tabs[0] === 'Public Videos' && tabs[1] === 'Get Video', tabs.join('|'));
  const folders = () => [...s.app().querySelectorAll('[data-act=pvfold]')];
  t('two subject folders: Mathematics then Science, with counts', folders().length === 2 && /Mathematics/.test(folders()[0].textContent) && /44 videos/.test(folders()[0].textContent) && /Science/.test(folders()[1].textContent) && /2 videos/.test(folders()[1].textContent), folders().map(f => f.textContent.replace(/\s+/g, ' ')).join(' | '));
  t('folders start closed: no video rows yet', s.app().querySelectorAll('[data-act=pvopen]').length === 0);
  s.click('[data-act=pvfold][data-id="10|Mathematics"]'); await tick();
  t('opening Mathematics shows its 44 videos, none of Science', s.app().querySelectorAll('[data-act=pvopen]').length === 44 && !s.app().querySelector('[data-act=pvopen][data-id="pv-c10-sky-blue"]'));
  t('the folder row says it is open (aria-expanded)', s.app().querySelector('[data-act=pvfold][data-id="10|Mathematics"]').getAttribute('aria-expanded') === 'true');
  s.click('[data-act=pvfold][data-id="10|Science"]'); await tick();
  t('opening Science too shows the sky video and the mirror video (46 in all)', s.app().querySelectorAll('[data-act=pvopen]').length === 46 && !!s.app().querySelector('[data-act=pvopen][data-id="pv-c10as-concave-mirror"]') && !!s.app().querySelector('[data-act=pvopen][data-id="pv-c10-sky-blue"]'));
  s.click('[data-act=pvfold][data-id="10|Mathematics"]'); await tick();
  t('closing Mathematics hides its videos again', s.app().querySelectorAll('[data-act=pvopen]').length === 2);
  s.click('[data-act=pvopen][data-id="pv-c10-sky-blue"]'); await tick();
  const fr = s.w.document.querySelector('#pvo iframe');
  t('Play opens the video page in the overlay', !!fr && /why-is-the-sky-blue\.html$/.test(fr.getAttribute('src')));
  s.click('[data-act=pvclose]'); await tick();
  s.click('.gtabs [data-v=getvideo]'); await tick();
  t('Get Video tab still works', s.w.eval('VIEW') === 'getvideo');
  s = await boot({ org: 'seba', cls: 10, med: 'English' });
  s.click('.sitem[data-v=pubvideo]'); await tick();
  s.click('[data-act=pvfold][data-id="10|Science"]'); await tick();
  t('English-medium student: Maths and Science folders, Science holds the sky video', s.app().querySelectorAll('[data-act=pvfold]').length === 2 && s.app().querySelectorAll('[data-act=pvopen]').length === 1 && !!s.app().querySelector('[data-act=pvopen][data-id="pv-c10-sky-blue"]'));
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH ' + (e && e.stack || e)); process.exit(1); });
