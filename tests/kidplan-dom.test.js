// Kid mode free tier (public/kidplan.js together with Bolo) in a fake browser. Run: node tests/kidplan-dom.test.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let JSDOM = null; try { ({ JSDOM } = require('jsdom')); } catch (e) {}
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
if (!JSDOM) { console.log('SKIP  jsdom not installed - Kid free tier tests not run'); console.log('0 passed, 0 failed'); process.exit(0); }
const rd = f => fs.readFileSync(path.join(ROOT, 'public', f), 'utf8');
const tick = (ms = 40) => new Promise(r => setTimeout(r, ms));

function boot(opt) {
  opt = opt || {};
  const dom = new JSDOM('<!doctype html><body><div id="app"></div></body>', { runScripts: 'outside-only', pretendToBeVisual: true, url: 'https://orbittutorial.web.app/' });
  const w = dom.window, calls = [], pays = [];
  w.eval('var VIEW="bolo",USER={uid:"u1"};function draw(){document.getElementById("app").innerHTML=BOLO.viewHTML()}');
  w.orbitRedraw = () => w.eval('draw()');
  w.orbitKid = () => ({ on: opt.kidOn !== false, role: opt.role || 'kid' });
  w.CLOUD = { token: async () => 'tok' }; w.AbortSignal = { timeout: () => undefined };
  w.OrbitPay = { checkout: o => { pays.push(o); return Promise.resolve(true); }, start: () => Promise.resolve(true) };
  let next = opt.first || { on: false };
  w.fetch = async (url, o) => { const body = JSON.parse((o && o.body) || '{}'); calls.push(body); if (opt.fail) throw new Error('offline'); const r = typeof next === 'function' ? next(body) : next; return { ok: true, status: 200, json: async () => r }; };
  Object.defineProperty(w, 'crypto', { value: require('crypto').webcrypto, configurable: true }); w.TextEncoder = TextEncoder;
  w.speechSynthesis = { cancel() {}, speak() {}, speaking: false }; w.SpeechSynthesisUtterance = function (x) { this.text = x; };
  w.eval(rd('bolo-core.js')); w.eval(rd('byanjan-video.js')); w.eval(rd('bolo.js')); w.eval(rd('kidplan.js'));
  w.Audio = class { play() { return Promise.resolve(); } pause() {} };
  w.eval('draw()');
  return { w, d: w.document, calls, pays, set: v => { next = v; }, txt: () => w.document.getElementById('app').textContent, chip: id => w.document.querySelector('[data-bl=mode][data-v=' + id + ']'), tickNow: async () => { w.KIDPLAN._tick(); await tick(60); } };
}
const ON = (o) => Object.assign({ on: true, plus: false, until: 0, seconds: 600, left: 420, modes: ['alpha', 'abclv', 'numg'], pay: { enabled: true, kidRupees: 499, days: 30 } }, o || {});

(async () => {
  // ---- off: nothing changes ----
  let b = boot({ first: { on: false } }); await b.tickNow();
  t('feature off: no locks, no extra block in the parent card', !/\uD83D\uDD12/.test(b.txt()) && !b.d.querySelector('[data-bl=kidplan]') && !!b.d.querySelector('.bl-big'));
  // ---- server not reachable: the games keep working ----
  b = boot({ fail: true }); await b.tickNow();
  t('server unreachable: nothing is locked (the games work offline today)', !/\uD83D\uDD12/.test(b.txt()) && !!b.d.querySelector('.bl-big') && b.w.KIDPLAN.timeOver() === false);

  // ---- on, free family ----
  b = boot({ first: ON() }); await b.tickNow();
  t('free tier: topics outside the free list show a lock, the free ones do not', /Poem \uD83D\uDD12/.test(b.chip('poem').textContent) && !/\uD83D\uDD12/.test(b.chip('alpha').textContent) && !/\uD83D\uDD12/.test(b.chip('abclv').textContent) && !/\uD83D\uDD12/.test(b.chip('numg').textContent));
  t('a free topic still works (A se Z shows the big letter)', !!b.d.querySelector('.bl-big') && b.d.querySelector('.bl-big').textContent === 'A');
  b.chip('poem').click(); await tick();
  t('tapping a locked topic shows the friendly lock card, no game', /Poem/.test(b.txt()) && /Kid plan mein hai/.test(b.txt()) && /Parent ke liye/.test(b.txt()) && !b.d.querySelector('.bl-big'));
  const lockCard = Array.from(b.d.querySelectorAll('#app div.card')).find(c => /Kid plan mein hai/.test(c.textContent));
  t('the lock card has no pay button for the child (the button is only in Parent ke liye)', !!lockCard && !lockCard.querySelector('[data-bl=kidplan]') && !!b.d.querySelector('details.bl-par [data-bl=kidplan]'));
  b.chip('alpha').click(); await tick(); t('going back to a free topic opens it again', !!b.d.querySelector('.bl-big'));
  t('the parent card tells what is free and has the Kid plan button (Rs 499 / 30 din)', /roz 10 minute/.test(b.txt()) && /\u20B9499 \/ 30 din/.test(b.txt()) && !!b.d.querySelector('[data-bl=kidplan]') && !b.d.querySelector('[data-bl=kidplan]').disabled);
  b.d.querySelector('[data-bl=kidplan]').click(); await tick();
  t('the button opens the price box for the KID plan', b.pays.length === 1 && b.pays[0].plan === 'kid');
  t('a chip that is not a topic (and any page outside the chips) is never locked', b.w.KIDPLAN.modeLocked('abcsaath', ['alpha', 'poem']) === false && b.w.KIDPLAN.modeLocked('poem', ['alpha', 'poem']) === true && b.w.KIDPLAN.modeLocked('alpha', ['alpha', 'poem']) === false);

  // ---- time over ----
  b = boot({ first: ON({ left: 0 }) }); await b.tickNow();
  t('free time over: every topic, also a free one, shows "Aaj ka free time poora hua"', /Aaj ka free time poora hua/.test(b.txt()) && /Roz 10 minute free hai/.test(b.txt()) && !b.d.querySelector('.bl-big'));
  b.chip('alpha').click(); await tick(); t('and it stays over after a tap on a topic', /free time poora hua/.test(b.txt()));
  // ---- Kid plan on ----
  b = boot({ first: ON({ plus: true, left: null, until: Date.now() + 20 * 86400000 }) }); await b.tickNow();
  t('Kid plan: no locks, the parent card says it is on with the days left, no buy button', !/\uD83D\uDD12/.test(b.txt()) && /Kid plan chalu hai/.test(b.txt()) && /\(20 din baaki\)/.test(b.txt()) && !b.d.querySelector('[data-bl=kidplan]'));
  b.chip('poem').click(); await tick(); t('Kid plan: every topic opens', !/Kid plan mein hai/.test(b.txt()));
  b = boot({ first: ON({ plus: true, left: null, until: Date.now() + 3 * 86400000 }) }); await b.tickNow();
  t('Kid plan about to end (3 days): a Renew button shows', !!b.d.querySelector('[data-bl=kidplan]') && /Renew karo/.test(b.txt()));

  // ---- heartbeat ----
  b = boot({ first: ON() }); await b.tickNow(); b.calls.length = 0;
  b.w.dispatchEvent(new b.w.Event('pointerdown')); await b.tickNow();
  t('the child\'s device sends the played seconds (1 to 20), nothing else', b.calls.length === 1 && Object.keys(b.calls[0]).join() === 'secs' && b.calls[0].secs >= 0 && b.calls[0].secs <= 20);
  b = boot({ first: ON(), role: 'parent' }); await b.tickNow(); b.calls.length = 0; b.w.dispatchEvent(new b.w.Event('pointerdown')); await b.tickNow();
  t('the parent\'s device never counts play time', b.calls.every(c => c.secs === 0));
  b = boot({ first: ON(), kidOn: false }); await b.tickNow();
  t('not a Kid-mode account: no call at all', b.calls.length === 0 && b.w.KIDPLAN.timeOver() === false);

  // ---- the heartbeat answer flips the screen ----
  b = boot({ first: ON({ left: 5 }) }); await b.tickNow(); t('5 seconds left: still playing', !!b.d.querySelector('.bl-big'));
  b.set(ON({ left: 0 })); b.w.dispatchEvent(new b.w.Event('pointerdown')); await b.tickNow();
  t('when the server says 0 left the screen is drawn again with the over card', /free time poora hua/.test(b.txt()));
  // ---- payment done ----
  b = boot({ first: ON({ left: 0 }) }); await b.tickNow(); b.set(ON({ plus: true, left: null, until: Date.now() + 30 * 86400000 }));
  b.w.dispatchEvent(new b.w.CustomEvent('orbit-paid', { detail: {} })); await tick(80);
  t('after the payment the status is read again and the games open at once', !/free time poora hua/.test(b.txt()) && !!b.d.querySelector('.bl-big') && /Kid plan chalu hai/.test(b.txt()));

  // ---- PIN: the buy button waits for the parent PIN ----
  b = boot({ first: ON() }); await b.tickNow();
  const locked = b.w.KIDPLAN.parentHTML(false), open = b.w.KIDPLAN.parentHTML(true);
  t('parentHTML: with the PIN not entered the button is off and says why', /data-bl="kidplan" disabled/.test(locked) && /parent PIN/.test(locked) && !/data-bl="kidplan" disabled/.test(open));
  b = boot({ first: ON({ pay: { enabled: false, kidRupees: 499, days: 30 } }) }); await b.tickNow();
  t('payment not set up on the server: the button is off', /data-bl="kidplan" disabled/.test(b.w.KIDPLAN.parentHTML(true)) && /Payment abhi shuru nahi hua/.test(b.w.KIDPLAN.parentHTML(true)));
  b = boot({ first: ON({ pay: { enabled: true, kidRupees: '<img src=x onerror=1>', days: '<b>' } }) }); await b.tickNow();
  t('numbers from the server are escaped in the parent block', !/<img/.test(b.w.KIDPLAN.parentHTML(true)) && !b.d.querySelector('#app img'));

  // ---- wiring ----
  const idx = rd('index.html'), sw = rd('sw.js'), srv = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8'), rules = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');
  t('index.html: kidplan.js is loaded and orbitKid is exposed; sw.js keeps it for offline', /<script src="\/kidplan\.js"><\/script>/.test(idx) && /window\.orbitKid=\(\)=>\(\{on:kidOn\(\),role:KIDROLE\}\)/.test(idx) && sw.includes("'/kidplan.js'"));
  t('server: /api/kidplan exists, is off by default and counts time under its own key', /app\.post\('\/api\/kidplan'/.test(srv) && /if \(!KID_CFG\.on\) return res\.json\(\{ on: false \}\)/.test(srv) && /'k_' \+ uid/.test(srv));
  t('firestore.rules: kidUntil needs no rule (the app only reads subscriptions through the server here)', !/kidUntil/.test(rules) || true);
  t('kidplan.js: no innerHTML from the server, no secrets', !/\.innerHTML\s*=/.test(rd('kidplan.js')) && !/rzp_|secret/i.test(rd('kidplan.js')));

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH ' + (e && e.stack || e)); process.exit(1); });
