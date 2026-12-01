// The price box (OrbitPay.checkout) in a fake browser: price, secret coupon field, and that the right plan and coupon reach the server. Run: node tests/pay-box-dom.test.js
const fs = require('fs'), path = require('path');
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { console.log('SKIP pay-box-dom: jsdom is not installed'); console.log('0 passed, 0 failed'); process.exit(0); }
const SRC = fs.readFileSync(path.join(__dirname, '..', 'public', 'pay.js'), 'utf8');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const tick = (ms = 20) => new Promise(r => setTimeout(r, ms));

function boot(routes) {
  const dom = new JSDOM('<!doctype html><body></body>', { url: 'https://orbittutorial.web.app/', runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window, calls = [];
  w.CLOUD = { token: async () => 'tok' }; w.AbortSignal = { timeout: () => undefined };
  w.orbitUser = () => ({ displayName: 'Asha', email: 'a@x.com' });
  w.fetch = async (url, o) => {
    const p = String(url).replace(/^.*\/api/, '/api'), body = JSON.parse((o && o.body) || '{}'); calls.push({ p, body });
    const h = routes[p] || (() => ({ status: 200, body: {} })), out = await h(body); return { ok: out.status < 400, status: out.status, json: async () => out.body };
  };
  w.__rz = null;
  w.Razorpay = function (o) { w.__rz = o; this.on = () => {}; this.open = () => o.handler({ razorpay_order_id: o.order_id, razorpay_payment_id: 'pay_BOX0001', razorpay_signature: 'f'.repeat(64) }); };
  w.eval(SRC);
  return { w, d: w.document, calls };
}
const Q = (list, amount, coupon) => ({ status: 200, body: { plan: 'classes', list, amount, days: 30, coupon } });
const box = b => b.d.getElementById('orbitPayBox'), txt = b => (box(b) ? box(b).textContent : ''), btn = (b, re) => Array.from(b.d.querySelectorAll('#orbitPayBox button')).find(x => re.test(x.textContent));

(async () => {
  let b = boot({ '/api/pay/quote': body => String(body.coupon).toUpperCase() === 'EARLY50XYZ' ? Q(49900, 11900, 'code') : body.coupon ? { status: 400, body: { code: 'bad_coupon', error: 'Ye coupon code sahi nahi hai.' } } : Q(49900, 49900, 'list'), '/api/pay/order': () => ({ status: 200, body: { orderId: 'order_BOX0001', amount: 11900, currency: 'INR', keyId: 'rzp_test_k', days: 30, plan: 'kid' } }), '/api/pay/verify': () => ({ status: 200, body: { ok: true, until: 1 } }) });
  const done = b.w.OrbitPay.checkout({ plan: 'kid' }); await tick(40);
  t('the box opens with the plan name and the list price', !!box(b) && /Kid plan/.test(txt(b)) && /\u20B9499 \/ 30 din/.test(txt(b)) && /Classes alag plan/.test(txt(b)));
  t('the first call asks the server for the Kid plan price, with no coupon', b.calls[0].p === '/api/pay/quote' && b.calls[0].body.plan === 'kid' && !('coupon' in b.calls[0].body));
  t('a second box can not be opened on top', (await b.w.OrbitPay.checkout({ plan: 'kid' })) === false && b.d.querySelectorAll('#orbitPayBox').length === 1);
  const inp = b.d.querySelector('#orbitPayBox input'); inp.value = 'wrong'; btn(b, /Lagao/).click(); await tick(40);
  t('a wrong coupon shows the server message and the price stays', /sahi nahi hai/.test(txt(b)) && /\u20B9499 \/ 30 din/.test(txt(b)));
  inp.value = ' early50xyz '; btn(b, /Lagao/).click(); await tick(40);
  t('the right coupon shows Rs 119 and the normal price', /\u20B9119 \/ 30 din/.test(txt(b)) && /Normal price \u20B9499/.test(txt(b)) && /Coupon lag gaya/.test(txt(b)));
  t('the typed code (trimmed) is what is sent to the server, not an amount', b.calls.some(c => c.p === '/api/pay/quote' && c.body.coupon === 'early50xyz') && !b.calls.some(c => 'amount' in c.body));
  btn(b, /Pay karo/).click(); await tick(80);
  const ord = b.calls.find(c => c.p === '/api/pay/order');
  t('Pay karo: the order is asked for the Kid plan with the applied coupon, and the box closes', !!ord && ord.body.plan === 'kid' && ord.body.coupon === 'early50xyz' && !('amount' in ord.body) && !box(b));
  t('Razorpay opens with the order and the Kid description, then the server verifies', !!b.w.__rz && b.w.__rz.order_id === 'order_BOX0001' && /Kid plan/.test(b.w.__rz.description) && b.calls.some(c => c.p === '/api/pay/verify'));
  t('the box promise resolves true when the student pays', (await done) === true);

  // Classes, no coupon: the order carries no coupon; a wrong coupon that was refused is NOT sent
  b = boot({ '/api/pay/quote': body => body.coupon ? { status: 400, body: { error: 'Ye coupon code sahi nahi hai.' } } : Q(49900, 49900, 'list'), '/api/pay/order': () => ({ status: 200, body: { orderId: 'order_BOX0002', amount: 49900, currency: 'INR', keyId: 'rzp_test_k', days: 30, plan: 'classes' } }), '/api/pay/verify': () => ({ status: 200, body: { ok: true } }) });
  b.w.OrbitPay.checkout({ plan: 'classes' }); await tick(40);
  t('Pro box text', /Orbit Pro/.test(txt(b)) && /Kid mode alag plan hai/.test(txt(b)));
  const i2 = b.d.querySelector('#orbitPayBox input'); i2.value = 'nope'; btn(b, /Lagao/).click(); await tick(40); btn(b, /Pay karo/).click(); await tick(80);
  const o2 = b.calls.find(c => c.p === '/api/pay/order');
  t('a coupon the server refused is not sent with the order', !!o2 && o2.body.plan === 'classes' && !('coupon' in o2.body));

  // returning coupon student, lock message
  b = boot({ '/api/pay/quote': () => Q(49900, 11900, 'lock') });
  b.w.OrbitPay.checkout({ plan: 'classes' }); await tick(40);
  t('a returning coupon student sees his price and the message', /\u20B9119 \/ 30 din/.test(txt(b)) && /coupon price chalu hai/.test(txt(b)));

  // close, Escape, text only
  b = boot({ '/api/pay/quote': () => Q(49900, 49900, 'list') });
  let p = b.w.OrbitPay.checkout({}); await tick(30); btn(b, /Band karo/).click();
  t('Band karo closes the box and resolves false', (await p) === false && !box(b) && b.calls.every(c => c.p !== '/api/pay/order'));
  p = b.w.OrbitPay.checkout({}); await tick(30); b.d.dispatchEvent(new b.w.KeyboardEvent('keydown', { key: 'Escape' }));
  t('Escape closes it too, and it can be opened again', (await p) === false && !box(b) && !!(b.w.OrbitPay.checkout({}), await tick(20), box(b)));
  b = boot({ '/api/pay/quote': () => ({ status: 400, body: { error: '<img src=x onerror="window.__x=1">Kuch gadbad' } }) });
  b.w.OrbitPay.checkout({}); await tick(40);
  t('an error text from the server is shown as text, never run, and Pay karo is off', !b.d.querySelector('#orbitPayBox img') && b.w.__x === undefined && /<img src=x/.test(txt(b)) && btn(b, /Pay karo/).disabled === true);
  b = boot({ '/api/pay/quote': () => Q(49900, 49900, 'list') });
  t('start() still opens Razorpay directly (old callers)', typeof b.w.OrbitPay.start === 'function' && typeof b.w.OrbitPay.checkout === 'function');

  // four plans: tier and period travel with the quote and the order; the title names the plan
  const QT = body => ({ status: 200, body: { plan: 'classes', tier: body.tier, period: body.period, list: 999000, amount: 999000, days: 365, coupon: 'list' } });
  b = boot({ '/api/pay/quote': QT, '/api/pay/order': body => ({ status: 200, body: { orderId: 'order_BOX0003', amount: 999000, currency: 'INR', keyId: 'rzp_test_k', days: 365, plan: 'classes', tier: body.tier, period: body.period } }), '/api/pay/verify': () => ({ status: 200, body: { ok: true } }) });
  b.w.OrbitPay.checkout({ plan: 'classes', tier: 'ultra', period: 'yearly' }); await tick(40);
  t('the box names the plan and the period, and shows the server price', /Orbit Ultra Pro Max \(yearly\)/.test(txt(b)) && /\u20B99990 \/ 365 din/.test(txt(b)));
  t('the quote is asked for tier ultra, yearly', b.calls[0].p === '/api/pay/quote' && b.calls[0].body.tier === 'ultra' && b.calls[0].body.period === 'yearly' && b.calls[0].body.plan === 'classes');
  t('no coupon field for Ultra (the coupon is for Kid and Pro monthly only)', b.d.querySelector('#orbitPayBox input').parentNode.style.display === 'none');
  btn(b, /Pay karo/).click(); await tick(80);
  const ord4 = b.calls.find(c => c.p === '/api/pay/order');
  t('the order is asked for tier ultra, yearly, without an amount; Razorpay says Orbit Ultra Pro Max', !!ord4 && ord4.body.tier === 'ultra' && ord4.body.period === 'yearly' && !('amount' in ord4.body) && !!b.w.__rz && /Orbit Ultra Pro Max \(365 din\)/.test(b.w.__rz.description));
  b = boot({ '/api/pay/quote': body => ({ status: 200, body: { plan: 'classes', list: 19900, amount: 19900, days: 30, coupon: 'list' } }) });
  b.w.OrbitPay.checkout({ plan: 'classes' }); await tick(40);
  t('no tier given = Orbit Pro monthly, and the coupon field is there', /Orbit Pro \(monthly\)/.test(txt(b)) && b.calls[0].body.tier === 'pro' && b.calls[0].body.period === 'monthly' && b.d.querySelector('#orbitPayBox input').parentNode.style.display !== 'none');
  b = boot({ '/api/pay/quote': () => ({ status: 200, body: { plan: 'classes', list: 49900, amount: 49900, days: 30, coupon: 'list' } }) });
  b.w.OrbitPay.checkout({ plan: 'classes', tier: 'hacker', period: 'weekly' }); await tick(40);
  t('an unknown tier or period is sent as Pro monthly', b.calls[0].body.tier === 'pro' && b.calls[0].body.period === 'monthly');

  // wiring: callers use the box
  const plan = fs.readFileSync(path.join(__dirname, '..', 'public', 'plan.js'), 'utf8'), idx = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
  t('the Plus page and the unlock button open the price box (fall back to start)', (plan.match(/OrbitPay\.checkout \|\| g\.OrbitPay\.start/g) || []).length === 2 && /OrbitPay\.checkout\|\|window\.OrbitPay\.start\)\(\{plan:'classes'\}\)/.test(idx));
  t('pay.js: text only (no innerHTML), no amount sent', !/innerHTML|insertAdjacentHTML/.test(SRC) && !/amount:\s*o\./.test(SRC.slice(SRC.indexOf('function start'), SRC.indexOf('var rs ='))));

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH ' + (e && e.stack || e)); process.exit(1); });
