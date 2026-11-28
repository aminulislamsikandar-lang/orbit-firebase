// Refer karo screen (public/referral.js) in a fake browser: link capture, apply, the numbers, UPI, payout code, admin box, and that nothing from the server is ever run as HTML.
// Run: node tests/referral-dom.test.js
const fs = require('fs'), path = require('path');
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { console.log('SKIP referral-dom: jsdom is not installed'); console.log('0 passed, 0 failed'); process.exit(0); }
const SRC = fs.readFileSync(path.join(__dirname, '..', 'public', 'referral.js'), 'utf8');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const tick = (ms = 20) => new Promise(r => setTimeout(r, ms));

function boot(opt) {
  opt = opt || {};
  const dom = new JSDOM('<!doctype html><body><div id="app"></div></body>', { url: 'https://orbittutorial.web.app/' + (opt.search || ''), runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window, calls = [];
  w.CLOUD = { token: async () => opt.noLogin ? null : 'tok' };
  w.go = v => { w.__went = v; };
  w.confirm = () => opt.confirm !== false;
  w.AbortSignal = { timeout: () => undefined };
  w.fetch = async (url, o) => {
    const path_ = String(url).replace(/^.*\/api/, '/api'), body = JSON.parse((o && o.body) || '{}');
    calls.push({ path: path_, body });
    const r = (opt.routes || {})[path_] || (() => ({ status: 200, body: {} }));
    const out = await r(body); return { ok: out.status < 400, status: out.status, json: async () => out.body };
  };
  w.eval(SRC);
  return { w, d: w.document, calls, app: w.document.getElementById('app') };
}
const ME = (o) => Object.assign({ code: 'ABCD2345', upi: '', per: 5000, friends: 0, ready: 0, hold: 0, claimed: 0, paid: 0, debt: 0, claim: null, admin: false, applied: null, holdDays: 0, mode: 'every' }, o || {});
const open = async (b) => { b.app.innerHTML = b.w.REFER.viewHTML(); b.w.REFER.mount(b.app); await tick(60); };
const txt = b => b.app.textContent;
const btns = b => Array.from(b.app.querySelectorAll('button, a.btn'));
const find = (b, re) => btns(b).find(x => re.test(x.textContent));

(async () => {
  // ---- link capture and apply ----
  let b = boot({ search: '?ref=abcd-2345', routes: { '/api/ref/me': () => ({ status: 200, body: ME({ friends: 2, ready: 10000, hold: 5000, holdDays: 3, paid: 5000, upi: 'boss@oksbi' }) }), '/api/ref/apply': () => ({ status: 200, body: { ok: true } }) } });
  t('a ?ref= link is kept (cleaned to 8 characters) until applied', b.w.localStorage.getItem('orbit_ref') === 'ABCD2345');
  await open(b);
  t('opening the screen applies the stored code once, then clears it', b.calls.filter(c => c.path === '/api/ref/apply').length === 1 && b.calls[0].body.code === 'ABCD2345' && b.w.localStorage.getItem('orbit_ref') === null);
  t('the code, the share buttons and the numbers show', /ABCD2345/.test(txt(b)) && !!find(b, /WhatsApp par bhejo/) && !!find(b, /Link copy/) && /\u20B950/.test(txt(b)) && /\u20B9100/.test(txt(b)) && /3 din baad/.test(txt(b)));
  t('the WhatsApp share link carries the code and the ?ref= link', (() => { const a = Array.from(b.app.querySelectorAll('a.btn')).find(x => /WhatsApp/.test(x.textContent)); const u = decodeURIComponent(a.getAttribute('href')); return /^https:\/\/wa\.me\/\?text=/.test(a.getAttribute('href')) && u.includes('ABCD2345') && u.includes('https://orbittutorial.web.app/?ref=ABCD2345'); })());
  t('no admin box for a normal student', !/Payout \(sirf admin\)/.test(txt(b)));
  t('"every payment" wording', /har payment par/.test(txt(b)));
  t('the payout button is on and shows the amount (UPI saved, Rs 100 ready)', (() => { const x = find(b, /Paisa maango/); return !!x && !x.disabled && /\u20B9100/.test(x.textContent); })());

  // ---- a wrong stored code is dropped, a network error is kept ----
  b = boot({ search: '?ref=ABCD2345', routes: { '/api/ref/me': () => ({ status: 200, body: ME() }), '/api/ref/apply': () => ({ status: 404, body: { error: 'Ye referral code nahi mila.' } }) } });
  await open(b); t('a refused code (404) is dropped from storage', b.w.localStorage.getItem('orbit_ref') === null);
  b = boot({ search: '?ref=ABCD2345', routes: { '/api/ref/me': () => ({ status: 200, body: ME() }), '/api/ref/apply': () => { throw new Error('offline'); } } });
  await open(b); t('a network error keeps the code for later', b.w.localStorage.getItem('orbit_ref') === 'ABCD2345');
  b = boot({ search: '?ref=zz', routes: { '/api/ref/me': () => ({ status: 200, body: ME() }) } });
  t('a short or odd ?ref= is ignored', b.w.localStorage.getItem('orbit_ref') === null);

  // ---- UPI and payout button states ----
  b = boot({ routes: { '/api/ref/me': () => ({ status: 200, body: ME({ ready: 5000 }) }), '/api/ref/upi': () => ({ status: 200, body: { ok: true } }) } });
  await open(b);
  t('no UPI ID yet: the payout button is off and says why', find(b, /Paisa maango/).disabled === true && /Pehle UPI ID save karo/.test(txt(b)));
  const inp = b.app.querySelector('input[aria-label="UPI ID"]'); inp.value = '  naam@oksbi '; inp.dispatchEvent(new b.w.Event('input'));
  find(b, /UPI ID save karo/).click(); await tick(60);
  t('saving sends the trimmed UPI ID', b.calls.some(c => c.path === '/api/ref/upi' && c.body.upi === 'naam@oksbi'));
  b = boot({ routes: { '/api/ref/me': () => ({ status: 200, body: ME({ upi: 'boss@oksbi', ready: 0, hold: 5000, holdDays: 3 }) }) } });
  await open(b); t('nothing ready (money on hold): the payout button is off and says when', find(b, /Paisa maango/).disabled === true && /3 din baad taiyar/.test(txt(b)));

  // ---- the payout code ----
  let claimed = false;
  b = boot({ routes: { '/api/ref/me': () => ({ status: 200, body: ME({ upi: 'boss@oksbi', ready: 10000, claim: claimed ? { code: '123456', expires: Date.now() + 1e7, net: 10000 } : null }) }), '/api/ref/claim': () => { claimed = true; return { status: 200, body: { ok: true, code: '123456', net: 10000 } }; } } });
  await open(b); find(b, /Paisa maango/).click(); await tick(80);
  t('asking for money shows the 6-digit payout code and a WhatsApp button', /123456/.test(txt(b)) && /24 ghante/.test(txt(b)) && Array.from(b.app.querySelectorAll('a.btn')).some(a => /wa\.me\/\?text=/.test(a.getAttribute('href')) && decodeURIComponent(a.getAttribute('href')).includes('123456')));
  t('with an active payout code there is no second "Paisa maango" button', !find(b, /Paisa maango/));

  // ---- friend types a code ----
  b = boot({ routes: { '/api/ref/me': () => ({ status: 200, body: ME() }), '/api/ref/apply': body => body.code === 'BBBB2222' ? { status: 200, body: { ok: true } } : { status: 404, body: { error: 'Ye referral code nahi mila. Dobara check karo.' } } } });
  await open(b); const ci = b.app.querySelector('input[aria-label="Dost ka referral code"]'); ci.value = 'zzzz'; ci.dispatchEvent(new b.w.Event('input')); find(b, /Code lagao/).click(); await tick(60);
  t('a wrong code shows the server\'s message', /nahi mila/.test(txt(b)) && !!b.app.querySelector('.rf-err'));
  b = boot({ routes: { '/api/ref/me': () => ({ status: 200, body: ME({ applied: { code: 'BBBB2222', locked: true } }) }) } });
  await open(b); t('after the first reward the code box is gone and says it can not change', /BBBB2222/.test(txt(b)) && /badal nahi sakta/.test(txt(b)) && !b.app.querySelector('input[aria-label="Dost ka referral code"]'));

  // ---- admin ----
  const paidBodies = [];
  b = boot({ routes: {
    '/api/ref/me': () => ({ status: 200, body: ME({ admin: true }) }),
    '/api/ref/admin/lookup': body => body.code === '123456' ? { status: 200, body: { name: '<img src=x onerror="window.__x=1">Rahul', upi: 'rahul@oksbi', net: 5000, count: 1, debtApplied: 0, expires: Date.now() + 1e6 } } : { status: 404, body: { error: 'Ye code sahi nahi hai ya expire ho gaya.' } },
    '/api/ref/admin/paid': body => { paidBodies.push(body); return { status: 200, body: { ok: true, net: body.net } }; } } });
  await open(b);
  t('admin sees the payout box', /Payout \(sirf admin\)/.test(txt(b)));
  const di = b.app.querySelector('input[aria-label="Payout code"]'); di.value = '999999'; di.dispatchEvent(new b.w.Event('input')); find(b, /^Dekho$/).click(); await tick(60);
  t('a wrong payout code shows the message', /expire ho gaya/.test(txt(b)));
  const di2 = b.app.querySelector('input[aria-label="Payout code"]'); di2.value = '123 456'; di2.dispatchEvent(new b.w.Event('input')); find(b, /^Dekho$/).click(); await tick(60);
  t('lookup shows the UPI ID and the amount', /rahul@oksbi/.test(txt(b)) && /\u20B950/.test(txt(b)));
  t('a name from the server is text, never HTML (no <img>, nothing ran)', !b.app.querySelector('img') && b.w.__x === undefined && /<img src=x/.test(txt(b)));
  find(b, /Pay kar diya/).click(); await tick(80);
  t('"Pay kar diya" sends the 6 digits and the amount the owner saw', paidBodies.length === 1 && paidBodies[0].code === '123456' && paidBodies[0].net === 5000 && /Payout darj ho gaya/.test(txt(b)));
  t('after paying the lookup is cleared', !/rahul@oksbi/.test(txt(b)));
  b = boot({ confirm: false, routes: { '/api/ref/me': () => ({ status: 200, body: ME({ admin: true }) }), '/api/ref/admin/lookup': () => ({ status: 200, body: { name: 'R', upi: 'r@oksbi', net: 5000, count: 1, debtApplied: 0 } }), '/api/ref/admin/paid': () => { paidBodies.push('x'); return { status: 200, body: { ok: true, net: 5000 } }; } } });
  await open(b); const d3 = b.app.querySelector('input[aria-label="Payout code"]'); d3.value = '123456'; d3.dispatchEvent(new b.w.Event('input')); find(b, /^Dekho$/).click(); await tick(60); find(b, /Pay kar diya/).click(); await tick(40);
  t('answering "no" in the confirm box pays nothing', !paidBodies.includes('x'));

  // ---- not logged in / server off ----
  b = boot({ noLogin: true });
  await open(b); t('not logged in: a login message and a Log in button', /log in/i.test(txt(b)) && !!find(b, /Log in karo/));
  find(b, /Log in karo/).click(); t('the Log in button opens the login page', b.w.__went === 'login');
  b = boot({ routes: { '/api/ref/me': () => ({ status: 503, body: { error: 'Referral abhi set nahi hai. Thodi der baad try karo.' } }) } });
  await open(b); t('referral off (503): the message and a retry button', /abhi set nahi hai/.test(txt(b)) && !!find(b, /Dobara try karo/));

  // ---- wiring ----
  const idx = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8'), pay = fs.readFileSync(path.join(__dirname, '..', 'public', 'pay.js'), 'utf8');
  t('index.html: menu item, view, mount and icon for Refer karo', /item\('refer','gift','Refer karo'\)/.test(idx) && /VIEW==='refer'\)body=window\.REFER/.test(idx) && /VIEW==='refer'&&window\.REFER\)REFER\.mount/.test(idx) && /gift:ic\(/.test(idx));
  t('pay.js applies a stored ?ref= code before the payment starts', /REFER\.applyStored/.test(pay));
  t('referral.js: no innerHTML, no eval, no hard-coded key', !/innerHTML|insertAdjacentHTML|document\.write|\beval\(/.test(SRC) && !/rzp_|secret/i.test(SRC));

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH ' + (e && e.stack || e)); process.exit(1); });
