// Parent-assisted BYOK: per-account key storage, consent-before-save, connect flow, the Advanced AI Features page and its wiring in index.html.
// Run: node tests/parent-key.test.js   (the click/typing part needs jsdom: npm i -D jsdom; it is skipped without it)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'public/parent-key.js'), 'utf8');
const html = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

const KEY = 'AIzaSyD' + 'a'.repeat(32), KEY2 = 'AIzaSyD' + 'b'.repeat(32);   // 39 characters, shape of a real key
function make(over) {
  const store = {}, log = [], listeners = {}, o = Object.assign({ blocked: false, consent: 'ok', fetchRes: { ok: true, json: {} }, tokenErr: false, fetchErr: false }, over);
  const w = {
    localStorage: { getItem: k => { if (o.blocked) throw new Error('blocked'); return k in store ? store[k] : null; }, setItem: (k, v) => { if (o.blocked) throw new Error('blocked'); log.push('ls.set ' + k); store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    location: { origin: 'https://orbit.test' }, ORBIT_API: 'https://api.test', draws: 0, draw() { w.draws++; },
    document: { addEventListener: (type, fn) => { (listeners[type] = listeners[type] || []).push(fn); } },
    CLOUD: { token: async () => { if (o.tokenErr) throw new Error('t'); return 'TOK'; }, consentSet: async d => { log.push('consent ' + d.version); if (o.consent !== 'ok') throw new Error('c'); w.lastConsent = d; } },
    fetch: async (url, init) => { if (!/\/api\/relay\//.test(url)) w.lastFetch = { url, init }; if (o.fetchErr) throw new Error('net'); return { ok: o.fetchRes.ok, json: async () => o.fetchRes.json }; }
  };
  if (o.noConsentFn) delete w.CLOUD.consentSet;
  new Function('window', src)(w);
  return { w, PK: w.PARENT_KEY, store, log, listeners };
}
const tick = () => new Promise(r => setTimeout(r, 0));

(async () => {
  // ---------- key storage: per account, on the device only ----------
  let m = make(); let PK = m.PK;
  t('logged out: no key, no header, save refused', !PK.has() && Object.keys(PK.headers()).length === 0 && (() => { try { PK.save(KEY, true); } catch (e) { return /log in/.test(e.message); } return false; })());
  PK.setUser('u1'); PK.save(KEY, true);
  t('saved in this account\'s own slot on the device', m.store['orbit.pk.u1'] === KEY && PK.has() && PK.headers()['X-User-Key'] === KEY);
  t('page shows only the last 4 characters', PK.mask() === '••••' + KEY.slice(-4) && !PK.mask().includes(KEY.slice(0, 10)));
  PK.setUser('u2');
  t('a second student on the same phone does NOT get the first one\'s key', !PK.has() && Object.keys(PK.headers()).length === 0 && PK.key() === '');
  t('...and the first student\'s key is still stored', m.store['orbit.pk.u1'] === KEY);
  PK.save(KEY2, true); PK.setUser('u1');
  t('each account keeps its own key', PK.current() === KEY && (PK.setUser('u2'), PK.current() === KEY2));
  PK.setUser('');
  t('logout: key hidden, header empty (nothing is sent for a logged-out visitor)', !PK.has() && Object.keys(PK.headers()).length === 0);
  PK.setUser('u1'); PK.disconnect(); t('disconnect removes the key from the device', !('orbit.pk.u1' in m.store) && !PK.has() && 'orbit.pk.u2' in m.store);

  // remember = false
  m = make(); PK = m.PK; PK.setUser('u1'); PK.save('  ' + KEY.slice(0, 20) + '\n' + KEY.slice(20) + ' ', false);
  t('not remembered: key is NEVER written to the device, only kept in memory', !m.log.some(l => /^ls\.set/.test(l)) && PK.current() === KEY && PK.has());
  PK.setUser('u1'); t('same account re-announced (login refresh): memory key survives', PK.current() === KEY);
  PK.setUser('u2'); PK.setUser('u1'); t('switching accounts drops the memory-only key', !PK.has());
  m = make({ blocked: true }); PK = m.PK; PK.setUser('u1'); PK.save(KEY, true);
  t('storage blocked (private mode): key still works for this tab instead of vanishing', PK.has() && PK.current() === KEY);

  // format + legacy slot
  m = make(); PK = m.PK; PK.setUser('u1');
  t('bad format refused with a clear message', ['', 'abc', 'AIza' + 'x'.repeat(10), 'AIza' + '!'.repeat(30), KEY + '$$'].every(k => { try { PK.save(k, true); return false; } catch (e) { return /key sahi nahi/.test(e.message); } }));
  t('newer Google key shape (AQ.…) is accepted', (() => { try { PK.save('AQ.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', true); return true; } catch (e) { return false; } })());
  m = make(); m.store['orbit.userKey'] = KEY; m.store['orbit.userKey.on'] = '1'; PK = m.PK; PK.setUser('u1');
  t('old shared slot (first version) is removed and never used by any account', !('orbit.userKey' in m.store) && !('orbit.userKey.on' in m.store) && !PK.has() && (PK.setUser('u2'), !PK.has()));

  // ---------- Test key (server check) ----------
  m = make(); PK = m.PK; PK.setUser('u1');
  let r = await PK.test(KEY);
  t('test: calls the server route with the login token and the key in X-User-Key (never in the URL or body)', r.ok && m.w.lastFetch.url === 'https://api.test/api/byok/test' && m.w.lastFetch.init.headers.Authorization === 'Bearer TOK' && m.w.lastFetch.init.headers['X-User-Key'] === KEY && !m.w.lastFetch.url.includes(KEY) && m.w.lastFetch.init.body === '{}');
  t('test: bad format never reaches the network', (m.w.lastFetch = null, (await PK.test('nope')).ok === false && m.w.lastFetch === null));
  for (const [code, key] of [['invalid', 'invalid'], ['quota', 'quota'], ['busy', 'busy'], ['weird', 'busy']]) {
    m = make({ fetchRes: { ok: false, json: { code } } }); m.PK.setUser('u1'); r = await m.PK.test(KEY);
    t('test: server code "' + code + '" -> friendly message', !r.ok && r.msg === m.PK.ERR[key]);
  }
  m = make({ fetchErr: true }); m.PK.setUser('u1'); t('test: network error -> "internet nahi hai"', (await m.PK.test(KEY)).msg === m.PK.ERR.net);
  m = make({ tokenErr: true }); m.PK.setUser('u1'); t('test: login token problem does not crash', (await m.PK.test(KEY)).ok === false);

  // ---------- consent + connect flow ----------
  m = make(); PK = m.PK; PK.setUser('u1'); await PK.saveConsent();
  t('consent: saved with version and the exact text the parent saw', m.w.lastConsent.version === 2 && m.w.lastConsent.text === PK.CONSENT_TEXT && PK.CONSENT_TEXT.length > 100);
  m = make({ noConsentFn: true }); m.PK.setUser('u1'); t('consent: missing cloud function is an error (never silently skipped)', await m.PK.saveConsent().then(() => false, () => true));

  const connectWith = async (over, mut) => { const k = make(over); k.PK.setUser('u1'); Object.assign(k.PK.st, { key: KEY, consent: true, remember: true }, mut || {}); k.w.draws = 0; k.PK.act('go'); for (let i = 0; i < 6; i++) await tick(); return k; };
  let c = await connectWith();
  t('connect: key saved, parent consent recorded BEFORE the key was written', c.store['orbit.pk.u1'] === KEY && c.log.indexOf('consent 2') >= 0 && c.log.indexOf('consent 2') < c.log.indexOf('ls.set orbit.pk.u1'));
  t('connect: typed key is wiped from the page state, success message shown', c.PK.st.key === '' && /connect ho gaya/.test(c.PK.st.msg) && !c.PK.st.err && !c.PK.st.busy && c.w.draws > 0);
  c = await connectWith({}, { consent: false }); t('connect: refused without the parent tick (nothing sent, nothing saved)', c.w.lastFetch === undefined && !c.PK.has() && c.PK.st.err);
  c = await connectWith({ consent: 'fail' }); t('connect: if the consent cannot be saved, the key is NOT saved', !c.PK.has() && c.PK.st.err && c.PK.st.msg === c.PK.ERR.consent);
  c = await connectWith({ fetchRes: { ok: false, json: { code: 'invalid' } } }); t('connect: key Google rejects is not saved and consent is not recorded', !c.PK.has() && !c.log.includes('consent 2') && c.PK.st.msg === c.PK.ERR.invalid);
  c = await connectWith({}, { key: 'short' }); t('connect: wrong shape stops before any network call', c.w.lastFetch === undefined && c.PK.st.msg === c.PK.ERR.bad_format);
  c = await connectWith({}, { remember: false }); t('connect with "remember" off keeps the key out of storage', c.PK.has() && !c.log.some(l => /^ls\.set/.test(l)));
  c = await connectWith({ fetchRes: { ok: false, json: { code: 'quota' } } }); c.PK.st.key = KEY; c.w.lastFetch = undefined; c.PK.act('test'); for (let i = 0; i < 5; i++) await tick();
  t('"Test key" button works with a typed key and shows the server verdict', c.PK.st.msg === c.PK.ERR.quota && c.PK.st.err && !c.PK.has());

  // ---------- the page ----------
  m = make({}); PK = m.PK; let v = PK.viewHTML();
  t('guest page (parent with the WhatsApp link, not logged in): steps + login button, no key box, no WhatsApp button', /data-act="login"/.test(v) && /aistudio\.google\.com\/apikey/.test(v) && !/id="pkKey"/.test(v) && !/wa\.me/.test(v) && /BYOAK/.test(v) && /href="https:\/\/aistudio\.google\.com\/apikey"/.test(v));
  PK.setUser('u1'); v = PK.viewHTML();
  t('logged in, no key: password box, consent text, Test + Connect, WhatsApp share with the parent-setup link', /id="pkKey"[^>]*type="password"|type="password"[^>]*id="pkKey"/.test(v) && v.includes(PK.CONSENT_TEXT.slice(0, 40)) && /data-pk="test"/.test(v) && /data-pk="go"[^>]*disabled/.test(v) && /wa\.me\/\?text=[^"]*parent-setup%3D1/.test(v));
  PK.st.consent = true; t('Connect button is enabled only after the parent tick', !/data-pk="go"[^>]*disabled/.test(PK.viewHTML()));
  PK.st.show = true; t('"Dikhao" switches the box to plain text', /type="text"/.test(PK.viewHTML()));
  PK.st.key = '"><img src=x onerror=alert(1)>'; v = PK.viewHTML(); t('typed key is HTML-escaped in the page', !/<img src=x/.test(v) && /&quot;&gt;&lt;img/.test(v)); PK.st.key = '';
  PK.save(KEY, true); v = PK.viewHTML();
  t('connected page: "Gemini connected", last 4 only, full key never in the HTML, no key box', /Gemini connected/.test(v) && v.includes('••••' + KEY.slice(-4)) && !v.includes(KEY) && !v.includes(KEY.slice(0, 20)) && !/id="pkKey"/.test(v));
  t('connected page: per-key Test / Hatayein, add another key, remove all', /data-pk="test" data-i="0"/.test(v) && /data-pk="rm" data-i="0"/.test(v) && /data-pk="add"/.test(v) && /data-pk="off"/.test(v) && /1 \/ 3 keys/.test(v));
  PK.act('edit'); t('"Key badlein" opens the form again and asks for the parent tick again', /id="pkKey"/.test(PK.viewHTML()) && PK.st.consent === false);
  PK.act('cancel'); t('cancel returns to the connected page with the old key', /Gemini connected/.test(PK.viewHTML()) && PK.has());
  PK.act('off'); t('"Key hatayein" removes it and says so', !PK.has() && /hata di gayi/.test(PK.st.msg) && m.store['orbit.pk.u1'] === undefined);
  PK.setUser('u2'); m.w.ORBIT_AI_VIDEOS = { hi: 'https://cdn.test/a.mp4', as: 'https://youtu.be/dQw4w9WgXcQ', bn: 'javascript:alert(1)' };
  PK.act('lang', { dataset: { v: 'hi' } }); t('video: mp4/webm link plays in a <video>', /<video[^>]*src="https:\/\/cdn\.test\/a\.mp4"/.test(PK.viewHTML()));
  PK.act('lang', { dataset: { v: 'as' } }); t('video: YouTube link uses the no-cookie embed', /youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/.test(PK.viewHTML()));
  PK.act('lang', { dataset: { v: 'bn' } }); v = PK.viewHTML(); t('video: a javascript: link is never used; placeholder shown', !/javascript:/.test(v) && /jaldi aa raha hai/.test(v));
  m.w.ORBIT_AI_VIDEOS = {}; t('video: nothing configured -> placeholder', /jaldi aa raha hai/.test(PK.viewHTML()));
  PK.act('lang', { dataset: { v: 'as' } }); t('language chips mark the selected language', /data-v="as" aria-pressed="true"/.test(PK.viewHTML()) && /data-v="hi" aria-pressed="false"/.test(PK.viewHTML()));


  // ---------- several keys (BYOAK): Lite 1, Pro 3, Pro Max many ----------
  const K = n => 'AIzaSyD' + String(n).repeat(32).slice(0, 32);
  const withPlan = (tier, limit, over) => { const k = make(over); k.w.PLAN = { state: { ready: true, tier, keyLimit: limit } }; k.PK.setUser('u1'); return k; };
  m = withPlan('pro', 3); PK = m.PK;
  PK.add(K(1), true); PK.add(K(2), true); PK.add(K(3), true);
  t('Pro: three keys can be added, first key stays in the old slot, the others in the list slot', PK.count() === 3 && m.store['orbit.pk.u1'] === K(1) && JSON.parse(m.store['orbit.pkx.u1']).join() === [K(2), K(3)].join());
  t('Pro: a 4th key is refused with the Ultra Pro Max message, nothing saved', (() => { try { PK.add(K(4), true); return false; } catch (e) { return /Pro plan mein 3 keys/.test(e.message) && /Ultra Pro Max/.test(e.message) && PK.count() === 3; } })() && !PK.canAdd());
  t('the same key twice is refused', (() => { try { PK.add(K(2), true); return false; } catch (e) { return e.message === PK.ERR.dup; } })());
  t('headers: first key in X-User-Key, the others comma separated in X-User-Keys', PK.headers()['X-User-Key'] === K(1) && PK.headers()['X-User-Keys'] === K(2) + ',' + K(3));
  t('one key only: no X-User-Keys header at all', (() => { const x = withPlan('pro', 3); x.PK.add(K(1), true); return x.PK.headers()['X-User-Key'] === K(1) && !('X-User-Keys' in x.PK.headers()); })());
  PK.remove(0); t('removing key 1: the next key becomes the first one and the old slot is rewritten', PK.count() === 2 && PK.current() === K(2) && m.store['orbit.pk.u1'] === K(2) && JSON.parse(m.store['orbit.pkx.u1']).join() === K(3));
  PK.remove(0); PK.remove(0); t('removing the last key empties both slots', !PK.has() && !('orbit.pk.u1' in m.store) && !('orbit.pkx.u1' in m.store) && Object.keys(PK.headers()).length === 0);
  m = withPlan('lite', 1); t('Lite: only one key; the second is refused and the message points to Upgrade', (() => { m.PK.add(K(1), true); try { m.PK.add(K(2), true); return false; } catch (e) { return /Lite plan mein sirf 1 key/.test(e.message) && /Upgrade/.test(e.message); } })());
  m = withPlan('ultra', 20); t('Ultra Pro Max: many keys (up to the 20 cap)', (() => { for (let i = 1; i <= 20; i++) m.PK.add(K(i % 10) + (i > 9 ? 'x'.repeat(0) : '') + String.fromCharCode(96 + i), true); return m.PK.count() === 20 && !m.PK.canAdd(); })());
  m = make(); m.PK.setUser('u1'); t('plan not read yet: the limit is a safe 3, no crash', m.PK.limit() === 3 && m.PK.tier() === '');
  m = withPlan('pro', 3); m.PK.add(K(1), false); m.PK.add(K(2), true); m.PK.add(K(3), false);
  t('memory-only keys are never written to the device, saved ones are; all three are in use', m.PK.count() === 3 && !JSON.stringify(m.store).includes(K(1)) && !JSON.stringify(m.store).includes(K(3)) && m.store['orbit.pk.u1'] === K(2));
  m.PK.setUser('u2'); m.PK.setUser('u1'); t('switching accounts drops the memory-only keys but keeps the saved one', m.PK.count() === 1 && m.PK.current() === K(2));
  m = withPlan('pro', 3); m.PK.add(K(1), true); m.store['orbit.pkx.u1'] = '{broken'; t('a broken saved list is ignored, the first key still works', m.PK.count() === 1 && m.PK.current() === K(1));
  m = withPlan('pro', 3, { blocked: true }); m.PK.add(K(1), true); m.PK.add(K(2), true); t('storage blocked: both keys still work for this tab', m.PK.count() === 2 && m.PK.headers()['X-User-Keys'] === K(2));
  m = withPlan('pro', 3); m.PK.add(K(1), true); m.PK.add(K(2), true);
  v = m.PK.viewHTML();
  t('page with two keys: both listed by last 4 characters only, "2 / 3 keys", + button, no full key in the HTML', /Key 1/.test(v) && /Key 2/.test(v) && /2 \/ 3 keys/.test(v) && /data-pk="add"/.test(v) && !v.includes(K(1)) && !v.includes(K(2)) && v.includes('••••' + K(1).slice(-4)));
  m.PK.add(K(3), true); v = m.PK.viewHTML();
  t('page at the limit: no + button, the Ultra Pro Max message and an Upgrade button instead', !/data-pk="add"/.test(v) && /Ultra Pro Max/.test(v) && /data-pk="upgrade"/.test(v) && /3 \/ 3 keys/.test(v));
  m = withPlan('ultra', 20); m.PK.add(K(1), true); t('Ultra Pro Max page never shows the Upgrade button', !/data-pk="upgrade"/.test(m.PK.viewHTML()));
  m = withPlan('pro', 3); m.PK.add(K(1), true); m.PK.act('add');
  t('"+ Aur key jodein" opens the form (password box, consent) and offers a way back', /id="pkKey"/.test(m.PK.viewHTML()) && /Aur key jodein/.test(m.PK.viewHTML()) && /data-pk="cancel"/.test(m.PK.viewHTML()) && m.PK.st.consent === false);
  let shown = 0; m.w.PLAN.showPlans = () => { shown++; }; m.PK.act('upgrade'); t('the Upgrade button opens the Upgrade page', shown === 1);
  const addWith = async (over, mut, key) => { const k = withPlan('pro', 3, over); k.PK.add(K(1), true); k.PK.act('add'); Object.assign(k.PK.st, { key: key || K(2), consent: true, remember: true }, mut || {}); k.PK.act('go'); for (let i = 0; i < 6; i++) await tick(); return k; };
  c = await addWith();
  t('connect while a key exists ADDS the second key (the first stays), consent recorded first', c.PK.count() === 2 && c.PK.keys()[0] === K(1) && c.PK.keys()[1] === K(2) && c.log.indexOf('consent 2') >= 0 && c.PK.st.adding === false && /connect ho gaya/.test(c.PK.st.msg));
  c = await addWith({}, {}, K(1)); t('connect with a key that is already added: refused before any network call', c.PK.count() === 1 && c.w.lastFetch === undefined && c.PK.st.msg === c.PK.ERR.dup);
  c = await addWith({ fetchRes: { ok: false, json: { code: 'invalid' } } }); t('a second key Google rejects is not added and the first key is untouched', c.PK.count() === 1 && c.PK.current() === K(1) && c.PK.st.msg === c.PK.ERR.invalid);
  c = withPlan('lite', 1); c.PK.add(K(1), true); Object.assign(c.PK.st, { key: K(2), consent: true }); c.PK.act('go'); for (let i = 0; i < 4; i++) await tick();
  t('Lite at its limit: connect is stopped with the Upgrade message before any network call', c.PK.count() === 1 && c.w.lastFetch === undefined && /Lite plan mein sirf 1 key/.test(c.PK.st.msg));
  m = withPlan('pro', 3); m.PK.add(K(1), true); m.PK.add(K(2), true);
  m.PK.act('rm', { dataset: { i: '0' } }); t('per-key Hatayein removes just that key', m.PK.count() === 1 && m.PK.current() === K(2) && /hata di gayi/.test(m.PK.st.msg));
  m.PK.add(K(3), true); m.PK.act('off'); t('"Saari keys hatayein" removes every key', !m.PK.has() && /Saari keys/.test(m.PK.st.msg));
  m = withPlan('pro', 3); m.PK.add(K(1), true); m.PK.add(K(2), true); m.w.lastFetch = null; m.PK.act('test', { dataset: { i: '1' } }); for (let i = 0; i < 4; i++) await tick();
  t('per-key Test checks THAT key (the second one)', m.w.lastFetch && m.w.lastFetch.init.headers['X-User-Key'] === K(2));

  // ---------- wiring in index.html / service worker / config ----------
  t('sidebar has BYOAK (view ai) and Upgrade (view plan); the Settings page links to BYOAK', /item\('ai','key','BYOAK'\)/.test(html) && /item\('plan','up','Upgrade'/.test(html) && /data-act="nav" data-v="ai">BYOAK/.test(html) && /VIEW==='ai'\)body=window\.PARENT_KEY\?PARENT_KEY\.viewHTML\(\)/.test(html));
  t('login / logout tells the module who is logged in, before anything else in onCloudUser', /window\.onCloudUser=u=>\{USER=u;AUTH_READY=true;if\(window\.PARENT_KEY\)window\.PARENT_KEY\.setUser\(u\?u\.uid:''\)/.test(html));
  t('WhatsApp link (?parent-setup=1) opens the page, and shows the guide even before login', /const PARENT_LINK=/.test(html) && /if\(PARENT_LINK\)VIEW='ai'/.test(html) && /!USER\)\{openSide\(false,true\);\$\('#app'\)\.innerHTML=PARENT_LINK&&window\.PARENT_KEY\?/.test(html));
  t('AI calls still send the key header from the module', /\.\.\.\(window\.PARENT_KEY\?PARENT_KEY\.headers\(\):\{\}\)/.test(html));
  t('parent-key.js is still loaded by the app', /<script src="\/parent-key\.js"><\/script>/.test(html));
  t('old white full-screen overlay is gone (the page follows the app theme)', !/pk-page/.test(src) && !/#fff/.test(src) && !/auto-open|addEventListener\('load'/.test(src));
  t('page only uses the app\'s theme classes / variables', /class="pk-card/.test(src) && /var\(--ln\)/.test(src) && /class="pk-btn/.test(src) && /var\(--card\)/.test(src) && /var\(--tx\)/.test(src));
  t('service worker cache version was bumped (new page must not come from the old cache)', (v => v >= 25)(+(/orbit-shell-v(\d+)/.exec(fs.readFileSync(path.join(ROOT, 'public/sw.js'), 'utf8')) || [])[1]));
  t('config.js has the (empty) tutorial video slots for hi / as / bn', /window\.ORBIT_AI_VIDEOS = \{ hi: "", as: "", bn: "" \}/.test(fs.readFileSync(path.join(ROOT, 'public/config.js'), 'utf8')));
  t('Firestore rules already cover the consent path (no rule change needed)', /match \/users\/\{uid\}\/\{document=\*\*\}/.test(fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8')));

  // ---------- clicking and typing in a real DOM (jsdom) ----------
  let JSDOM = null; try { ({ JSDOM } = require('jsdom')); } catch (e) { /* optional */ }
  if (!JSDOM) console.log('SKIP  jsdom not installed (npm i -D jsdom) - click/typing tests not run');
  else {
    const dom = new JSDOM('<!doctype html><body><div id="app"></div></body>', { runScripts: 'outside-only', url: 'https://orbit.test/' }), w = dom.window;
    w.draw = () => { w.document.getElementById('app').innerHTML = w.PARENT_KEY.viewHTML(); };
    w.CLOUD = { token: async () => 'TOK', consentSet: async () => {} }; w.fetch = async () => ({ ok: true, json: async () => ({}) });
    w.eval(src); const P = w.PARENT_KEY, app = w.document.getElementById('app'), q = s => app.querySelector(s);
    P.setUser('u1'); w.draw();
    const typeKey = v => { const i = q('#pkKey'); i.value = v; i.dispatchEvent(new w.Event('input', { bubbles: true })); };
    typeKey(KEY); t('typing in the key box updates the state without redrawing', P.st.key === KEY && q('#pkKey').value === KEY);
    q('[data-pk=show]').click(); t('clicking "Dikhao" redraws and keeps the typed key', q('#pkKey').type === 'text' && q('#pkKey').value === KEY);
    t('Connect is disabled until the consent box is ticked', q('[data-pk=go]').disabled === true);
    q('[data-pk=cons]').click(); t('ticking consent enables Connect', q('[data-pk=go]').disabled === false && P.st.consent === true);
    q('[data-pk=rem]').click(); t('"remember" box changes state without wiping the typed key', P.st.remember === false && P.st.key === KEY);
    q('[data-pk=go]').click(); for (let i = 0; i < 8; i++) await tick();
    t('Connect click in the DOM connects, and the page shows "Gemini connected"', P.has() && /Gemini connected/.test(app.textContent) && !q('#pkKey') && !app.innerHTML.includes(KEY));
    q('[data-pk=off]').click(); t('Key hatayein click disconnects', !P.has() && !!q('#pkKey'));
    q('[data-pk=lang][data-v=bn]').click(); t('video language chip click switches language', P.st.lang === 'bn');
  }

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
