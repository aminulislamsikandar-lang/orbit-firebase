// AI answer loader (public/warp-loader.js): the star loader can show a seconds counter that survives page redraws,
// restarts for a new request, escapes its key, and warns after 30 s. Also wired into the answer card in index.html.
// Run: node tests/ai-loader-counter.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
let JSDOM = null; try { ({ JSDOM } = require('jsdom')); } catch (x) { /* ignore */ }
const ROOT = path.join(__dirname, '..');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
const src = fs.readFileSync(path.join(ROOT, 'public', 'warp-loader.js'), 'utf8');
const idx = fs.readFileSync(path.join(ROOT, 'public', 'index.html'), 'utf8');

ok(/WARP\.block\('Soch raha hoon…',48,'a'\+q\.id\)/.test(idx), 'the answer card asks for a counter, one per question');

if (!JSDOM) { console.log('SKIP  jsdom not installed - counter DOM tests not run'); console.log(n + ' passed, 0 failed'); process.exit(0); }
function boot(lang) {
  const dom = new JSDOM('<!doctype html><body><div id="app"></div></body>', { runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window; w.orbitLang = () => lang || 'hing';
  w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: () => () => {}, set: () => true });   // jsdom has no canvas: the star painting becomes a no-op
  w.eval(src); return w;
}
(async () => {
  let w = boot(); const app = w.document.getElementById('app');
  // markup: no key = old markup, key = counter + message slot
  ok(!/think-s/.test(w.WARP.block('Soch raha hoon…', 48)), 'without a key the loader is unchanged');
  const html = w.WARP.block('Soch raha hoon…', 48, 'aQ"1');
  ok(/<b>Soch raha hoon…<\/b><span class="think-s" data-k="aQ&quot;1"><\/span><small class="think-m"><\/small>/.test(html), 'with a key: text, counter and message slot; the key is escaped');

  // the counter counts seconds from the first sight, and a redraw does not reset it
  app.innerHTML = w.WARP.block('Soch raha hoon…', 48, 'a1');
  const s = () => app.querySelector('.think-s').textContent;
  w.WARP._counters(); ok(s() === '', 'nothing at 0 s');
  const real = Date.now; let t = real();
  w.Date.now = () => t; // the page's clock
  Date.now = () => t;
  w.WARP._counters(); t += 3200; w.WARP._counters();
  ok(s() === '3s', 'counts up in seconds: ' + s());
  app.innerHTML = w.WARP.block('Soch raha hoon…', 48, 'a1'); t += 1000; w.WARP._counters();
  ok(s() === '4s', 'a redraw of the page does not restart the count: ' + s());

  // two questions count separately
  app.innerHTML = w.WARP.block('Soch raha hoon…', 48, 'a1') + w.WARP.block('Soch raha hoon…', 48, 'a2'); t += 100; w.WARP._counters();
  const all = [...app.querySelectorAll('.think-s')].map(x => x.textContent);
  ok(all[0] === '4s' && all[1] === '', 'each question has its own counter: ' + all);

  // warning after 30 s, in the student's language
  t += 31000; w.WARP._counters();
  ok(/Internet check karo/.test(app.querySelector('.think-m').textContent), 'after 30 s it says to check the internet');
  w = boot('en'); w.document.getElementById('app').innerHTML = w.WARP.block('x', 40, 'k'); w.WARP._counters();
  t += 31000; w.Date.now = () => t; w.WARP._counters();
  ok(/Check your internet/.test(w.document.querySelector('.think-m').textContent), 'English when the app is in English');

  // gone for a while, then a new request: starts from 0 again
  w = boot(); w.Date.now = () => t; const a2 = w.document.getElementById('app');
  a2.innerHTML = w.WARP.block('x', 40, 'k'); w.WARP._counters(); t += 5000; w.WARP._counters();
  ok(a2.querySelector('.think-s').textContent === '5s', 'counting');
  a2.innerHTML = ''; await new Promise(r => setTimeout(r, 120)); t += 4000;   // a frame sees no loader: the loop stops and forgets the start times
  a2.innerHTML = w.WARP.block('x', 40, 'k'); w.WARP._counters();
  ok(a2.querySelector('.think-s').textContent === '', 'a new request after the loader was gone starts from 0');

  Date.now = real;
  console.log(n + ' passed, 0 failed');
  process.exit(0);   // the star loop would keep the process alive
})().catch(x => { console.log('FAIL  ' + (x && x.message)); console.log(n + ' passed, 1 failed'); process.exit(1); });
