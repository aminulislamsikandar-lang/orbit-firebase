// "Poori screen" on a question / public video (real index.html in jsdom): the header goes away, a small exit button stays, and a phone that cannot turn gets the picture turned.
// Needs jsdom (CI installs it). Run: node tests/pvfull-dom.test.js
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { console.log('SKIP jsdom is not installed'); process.exit(0); }
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '');
const html = read('public/index.html').replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/g, '');
const QDATA = JSON.parse(JSON.stringify(require('../questions-public')));
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
const tick = (ms = 40) => new Promise(r => setTimeout(r, ms));
async function boot(size) {
  const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://orbittutorial.web.app/', pretendToBeVisual: true,
    beforeParse(w) {
      w.eval(read('public/catalog.js'));
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
      w.scrollTo = () => {};
      w.fetch = async url => /questions\.json$/.test(url) ? { ok: true, json: async () => QDATA } : { ok: false, json: async () => ({}) };
      Object.defineProperty(w, 'innerWidth', { value: size[0], configurable: true });
      Object.defineProperty(w, 'innerHeight', { value: size[1], configurable: true });
    } });
  await tick(80); return dom.window;
}
const click = (w, el) => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
const open = async w => { w.eval("openHtmlVideo('Q1. video','<p>hi</p>')"); await tick(); return w.document.getElementById('pvo'); };

(async () => {
  // A. Phone in portrait, no fullscreen API (iPhone): overlay goes edge to edge and the picture is turned.
  let w = await boot([390, 800]);
  let o = await open(w);
  t('video overlay opens with its header', !!o && !!o.querySelector('.pvb'));
  click(w, o.querySelector('.pvf')); await tick();
  t('no fullscreen API: overlay gets pvfs', o.classList.contains('pvfs'));
  t('portrait phone: picture is turned to landscape', o.classList.contains('pvrot'));
  t('floating exit button was added', !!o.querySelector('.pvx'));
  click(w, o.querySelector('.pvx')); await tick();
  t('exit button brings the small screen back', !o.classList.contains('pvfs') && !o.classList.contains('pvrot'));

  // B. Android: real fullscreen works and the orientation lock works: no turning of the picture.
  w = await boot([390, 800]); o = await open(w);
  let locked = '';
  o.requestFullscreen = function () { Object.defineProperty(w.document, 'fullscreenElement', { value: this, configurable: true }); return Promise.resolve(); };
  Object.defineProperty(w.screen, 'orientation', { value: { lock: async m => { locked = m; }, unlock() { locked = ''; } }, configurable: true });
  click(w, o.querySelector('.pvf')); await tick();
  t('real fullscreen: header hidden class on', o.classList.contains('pvfs'));
  t('phone is locked to landscape', locked === 'landscape');
  t('no picture turning when the lock worked', !o.classList.contains('pvrot'));
  Object.defineProperty(w.document, 'fullscreenElement', { value: null, configurable: true });
  w.document.dispatchEvent(new w.Event('fullscreenchange')); await tick();
  t('leaving fullscreen restores the header and unlocks', !o.classList.contains('pvfs') && locked === '');

  // C. Lock refused: picture is turned.
  w = await boot([390, 800]); o = await open(w);
  o.requestFullscreen = function () { Object.defineProperty(w.document, 'fullscreenElement', { value: this, configurable: true }); return Promise.resolve(); };
  Object.defineProperty(w.screen, 'orientation', { value: { lock: async () => { throw new Error('nope'); }, unlock() {} }, configurable: true });
  click(w, o.querySelector('.pvf')); await tick(80);
  t('lock refused: picture is turned instead', o.classList.contains('pvrot'));

  // D. Already landscape: never turned.
  w = await boot([800, 390]); o = await open(w);
  click(w, o.querySelector('.pvf')); await tick();
  t('landscape phone: fullscreen without turning', o.classList.contains('pvfs') && !o.classList.contains('pvrot'));

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
