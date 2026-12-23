// Two plans (Classes, Kid) and the secret coupon: the real payment routes on a fake Firestore (it throws if a transaction reads after it wrote, like the real one).
// Run: node tests/coupon.test.js
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
const P = require(path.join(ROOT, 'pay-core.js')), PR = require(path.join(ROOT, 'pay-routes.js')), CP = require(path.join(ROOT, 'coupon-core.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

// ---------- core ----------
t('coupon: typed in any case, with dashes and spaces, matches', CP.codeOk('early-50 xyz', 'EARLY50XYZ') && CP.codeOk('EARLY50XYZ', 'early50xyz'));
t('coupon: a wrong or empty code, or a too short secret, never matches', !CP.codeOk('EARLY50XY', 'EARLY50XYZ') && !CP.codeOk('', 'EARLY50XYZ') && !CP.codeOk('abc', 'abc') && !CP.codeOk('EARLY50XYZ', ''));
t('coupon id is a hash, not the code', /^c_[0-9a-f]{16}$/.test(CP.idOf('EARLY50XYZ')) && !CP.idOf('EARLY50XYZ').includes('EARLY') && CP.idOf('early-50xyz') === CP.idOf('EARLY50XYZ'));
t('holds: expired and own holds are dropped', CP.cleanHolds([{ u: 'a', e: 100 }, { u: 'b', e: 50 }, { u: 'me', e: 100 }, null], 60, 'me').length === 1);
t('continues: running, inside the grace, outside the grace, never had', CP.continues(1000, 500, 7) && CP.continues(1000, 1000 + 6 * 86400000, 7) && !CP.continues(1000, 1000 + 8 * 86400000, 7) && !CP.continues(0, 5, 7));
let c = P.readConfig({ PAY_AMOUNT_RUPEES: '499', PAY_PRO_MONTHLY_RUPEES: '499', PAY_DAYS: '30' });
t('config: Kid price follows the Classes price unless set; coupon off, defaults 119 / 50 people / 7 days', c.amountPaise === 49900 && c.kidAmountPaise === 49900 && c.days === 30 && c.couponCode === '' && c.couponPaise === 11900 && c.couponMax === 50 && c.couponGraceDays === 7);
c = P.readConfig({ PAY_AMOUNT_RUPEES: '499', PAY_PRO_MONTHLY_RUPEES: '499', PAY_KID_AMOUNT_RUPEES: '299', COUPON_CODE: 'early-50-xyz', COUPON_RUPEES: '149', COUPON_MAX: '10', COUPON_GRACE_DAYS: '3' });
t('config: own Kid price, coupon on and cleaned', c.kidAmountPaise === 29900 && c.couponCode === 'EARLY50XYZ' && c.couponPaise === 14900 && c.couponMax === 10 && c.couponGraceDays === 3);
t('config: a coupon secret shorter than 6 is ignored', P.readConfig({ COUPON_CODE: 'abc12' }).couponCode === '');

// ---------- a fake Firestore (buffered writes; a read after a write is an error, as in the real transaction) ----------
const clone = v => Array.isArray(v) ? v.map(clone) : (v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clone(x)])) : v);
function fakeDb() {
  const store = new Map();
  const snap = p => ({ exists: store.has(p), id: p.split('/').slice(1).join('/'), data: () => store.has(p) ? clone(store.get(p)) : undefined });
  return { store, collection: cn => ({ doc: id => ({ path: cn + '/' + id }) }),
    runTransaction: async fn => {
      const w = []; let wrote = false;
      const tx = { get: async r => { if (wrote) throw new Error('read after write in a transaction'); return snap(r.path); },
        set: (r, d, o) => { wrote = true; w.push(() => store.set(r.path, o && o.merge ? Object.assign({}, store.get(r.path) || {}, d) : d)); },
        delete: r => { wrote = true; w.push(() => store.delete(r.path)); } };
      const out = await fn(tx); w.forEach(f => f()); return out;
    } };
}
const TS = { fromMillis: ms => ({ toMillis: () => ms }) };
const T0 = 1700000000000, WH = 'whsec_test', DAY = 86400000;
const ENVB = { RAZORPAY_KEY_ID: 'rzp_test_abc123', RAZORPAY_KEY_SECRET: 'secret_xyz', RAZORPAY_WEBHOOK_SECRET: WH, PAY_AMOUNT_RUPEES: '499', PAY_PRO_MONTHLY_RUPEES: '499', PAY_DAYS: '30', COUPON_CODE: 'EARLY50XYZ' };
function world(env) {
  const db = fakeDb(); let NOW = T0, n = 0, failOrders = false; const orders = {};
  const fakeFetch = async (url, o) => {
    if (o && o.method === 'POST') { if (failOrders) return { ok: false, status: 500, json: async () => ({}) }; const b = JSON.parse(o.body); n++; const id = 'order_TEST' + String(n).padStart(6, '0'); orders[id] = { id, amount: b.amount, currency: b.currency, notes: b.notes, status: 'created' }; return { ok: true, status: 200, json: async () => orders[id] }; }
    const m = /\/orders\/(.+)$/.exec(url); return m && orders[m[1]] ? { ok: true, status: 200, json: async () => orders[m[1]] } : { ok: false, status: 400, json: async () => ({}) };
  };
  const e = Object.assign({}, ENVB, env || {});
  const pay = PR.make({ db, Timestamp: TS, env: e, fetchFn: fakeFetch, now: () => NOW });
  // the student opens the price box (quote), makes the order, pays at Razorpay and the browser confirms (verify)
  const buy = async (uid, plan, coupon) => {
    const b = { plan }; if (coupon) b.coupon = coupon;
    const o = await pay.order({ uid, body: b }); if (o.status !== 200) return { o };
    orders[o.body.orderId].status = 'paid'; const pid = 'pay_TEST' + String(++n).padStart(6, '0');
    const v = await pay.verify({ uid, body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: pid, razorpay_signature: P.signatureOf(o.body.orderId, pid, 'secret_xyz') } });
    return { o, v, pid, oid: o.body.orderId };
  };
  const refundAll = (pid, amount) => { const raw = Buffer.from(JSON.stringify({ event: 'refund.processed', payload: { refund: { entity: { id: 'rfnd_TEST' + pid.slice(-6), payment_id: pid, amount } } } })); return pay.webhook({ raw, signature: crypto.createHmac('sha256', WH).update(raw).digest('hex') }); };
  return { db, pay, buy, refundAll, orders, setNow: v => { NOW = v; }, now: () => NOW, failOrders: v => { failOrders = v; } };
}
const sub = (w, uid) => w.db.store.get('subscriptions/' + uid) || {};
const ms = x => x && x.toMillis ? x.toMillis() : 0;

(async () => {
  // ----- the two plans -----
  let w = world();
  let r = await w.pay.quote({ uid: 'u1', body: { plan: 'classes' } });
  t('quote: Classes list price Rs 499 for 30 days, no coupon', r.status === 200 && r.body.amount === 49900 && r.body.list === 49900 && r.body.days === 30 && r.body.coupon === 'list' && r.body.plan === 'classes');
  r = await w.pay.quote({ uid: 'u1', body: { plan: 'kid' } });
  t('quote: Kid plan has its own price (same Rs 499)', r.body.amount === 49900 && r.body.plan === 'kid');
  t('quote: an unknown plan is the Classes plan; no login = 401', (await w.pay.quote({ uid: 'u1', body: { plan: 'zzz' } })).body.plan === 'classes' && (await w.pay.quote({ body: {} })).status === 401);
  const wk = world({ PAY_KID_AMOUNT_RUPEES: '299' });
  t('order: Kid at its own price, Classes at its own', (await wk.pay.order({ uid: 'u1', body: { plan: 'kid' } })).body.amount === 29900 && (await wk.pay.order({ uid: 'u1', body: {} })).body.amount === 49900);

  let a = await w.buy('u1', 'classes');
  t('order: the old call (no body) still works as Classes', (await w.pay.order({ uid: 'u9' })).body.amount === 49900 && w.orders[a.oid].notes.plan === 'videos' && a.o.body.plan === 'classes');
  t('Classes payment fills until, not kidUntil', a.v.status === 200 && ms(sub(w, 'u1').until) === T0 + 30 * DAY && !sub(w, 'u1').kidUntil && w.db.store.get('payments/' + a.pid).plan === 'videos');
  let k = await w.buy('u1', 'kid');
  t('Kid payment fills kidUntil and leaves until alone: one plan does not open the other', k.v.status === 200 && ms(sub(w, 'u1').kidUntil) === T0 + 30 * DAY && ms(sub(w, 'u1').until) === T0 + 30 * DAY && w.orders[k.oid].notes.plan === 'kid' && w.db.store.get('payments/' + k.pid).plan === 'kid');
  const k2 = await w.buy('u2', 'kid');
  t('a student who bought only Kid has no Classes time', ms(sub(w, 'u2').kidUntil) > 0 && !sub(w, 'u2').until);
  w.setNow(T0 + 10 * DAY); const k3 = await w.buy('u2', 'kid');
  t('paying Kid again adds a month on top (kidUntil)', ms(sub(w, 'u2').kidUntil) === T0 + 60 * DAY);
  await w.refundAll(k3.pid, 49900);
  t('a full refund of a Kid payment takes back Kid days only', ms(sub(w, 'u2').kidUntil) === T0 + 30 * DAY && !sub(w, 'u2').until);
  w.db.store.set('payments/pay_OLD000001', { uid: 'u3', orderId: 'order_OLD1', amount: 9900, days: 365, at: TS.fromMillis(T0) }); w.db.store.set('subscriptions/u3', { until: TS.fromMillis(T0 + 400 * DAY) });
  await w.refundAll('pay_OLD000001', 9900);
  t('a payment made before the plans existed (no plan) is refunded from until', ms(sub(w, 'u3').until) < T0 + 400 * DAY && !sub(w, 'u3').kidUntil);

  // ----- the coupon -----
  w = world();
  r = await w.pay.quote({ uid: 'c1', body: { plan: 'classes', coupon: 'early-50 xyz' } });
  t('quote with the right code (any case, dashes): Rs 119', r.status === 200 && r.body.amount === 11900 && r.body.list === 49900 && r.body.coupon === 'code');
  // the coupon belongs to Kid and to Jonaki Pro (monthly); it never makes Pro yearly, Pro Max or Ultra Pro Max cheaper
  for (const [tier, period] of [['pro', 'yearly'], ['promax', 'monthly'], ['promax', 'yearly'], ['ultra', 'monthly'], ['ultra', 'yearly']]) {
    const rr = await w.pay.quote({ uid: 'u1', body: { plan: 'classes', tier, period, coupon: 'EARLY50XYZ' } });
    t('quote: the coupon code is refused for ' + tier + ' ' + period + ' (400 coupon_not_here)', rr.status === 400 && rr.body.code === 'coupon_not_here');
  }
  t('quote: Pro Max monthly is its own list price (no code)', (await w.pay.quote({ uid: 'u1', body: { plan: 'classes', tier: 'promax', period: 'monthly' } })).body.amount === 49900);
  t('quote reserves nothing', !w.db.store.has('coupons/' + CP.idOf('EARLY50XYZ')));
  t('a wrong code is refused (400 bad_coupon)', (await w.pay.quote({ uid: 'c1', body: { coupon: 'WRONG1234' } })).body.code === 'bad_coupon' && (await w.pay.order({ uid: 'c1', body: { coupon: 'WRONG1234' } })).status === 400);
  t('no coupon set on the server: any code is refused', (await world({ COUPON_CODE: '' }).pay.quote({ uid: 'c1', body: { coupon: 'EARLY50XYZ' } })).body.code === 'bad_coupon');
  t('coupon price is never above the list price', (await world({ COUPON_RUPEES: '900' }).pay.quote({ uid: 'c1', body: { coupon: 'EARLY50XYZ' } })).body.amount === 49900);
  let o = await w.pay.order({ uid: 'c1', body: { plan: 'classes', coupon: 'EARLY50XYZ' } });
  const cid = CP.idOf('EARLY50XYZ');
  t('order with the coupon: Razorpay order is Rs 119 and carries the coupon id (not the code)', o.status === 200 && o.body.amount === 11900 && o.body.coupon === 'code' && w.orders[o.body.orderId].notes.coupon === cid && !JSON.stringify(w.orders[o.body.orderId]).includes('EARLY50XYZ'));
  t('order: a slot is held for one hour', JSON.stringify(w.db.store.get('coupons/' + cid).holds) === JSON.stringify([{ u: 'c1', e: T0 + 3600000 }]));
  await w.pay.order({ uid: 'c1', body: { plan: 'classes', coupon: 'EARLY50XYZ' } });
  t('a second order by the same student does not hold two slots', w.db.store.get('coupons/' + cid).holds.length === 1);
  w = world(); a = await w.buy('c1', 'classes', 'EARLY50XYZ');
  t('payment at Rs 119: unlocked, the student is a coupon person, 1 used, hold freed', a.v.status === 200 && ms(sub(w, 'c1').until) === T0 + 30 * DAY && w.db.store.get('couponUsers/c1').cid === cid && w.db.store.get('couponUsers/c1').price === 11900 && w.db.store.get('couponUsers/c1').plans.videos === true && w.db.store.get('coupons/' + cid).used === 1 && w.db.store.get('coupons/' + cid).holds.length === 0 && w.db.store.get('payments/' + a.pid).amount === 11900);
  t('the code itself is written nowhere', !JSON.stringify([...w.db.store.entries()]).includes('EARLY50XYZ'));
  // renewal
  w.setNow(T0 + 29 * DAY); r = await w.pay.quote({ uid: 'c1', body: { plan: 'classes' } });
  t('renewing while the plan runs: the coupon price stays (no code needed)', r.body.amount === 11900 && r.body.coupon === 'lock');
  a = await w.buy('c1', 'classes'); t('renewal is paid at Rs 119 and does not use another slot', w.db.store.get('payments/' + a.pid).amount === 11900 && w.db.store.get('coupons/' + cid).used === 1 && ms(sub(w, 'c1').until) === T0 + 60 * DAY);
  w.setNow(T0 + 60 * DAY + 6 * DAY); t('renewing within the 7 days grace: still Rs 119', (await w.pay.quote({ uid: 'c1', body: {} })).body.amount === 11900);
  w.setNow(T0 + 60 * DAY + 8 * DAY); r = await w.pay.quote({ uid: 'c1', body: {} });
  t('after a gap longer than the grace the price is back to Rs 499', r.body.amount === 49900 && r.body.coupon === 'list');
  r = await w.pay.quote({ uid: 'c1', body: { coupon: 'EARLY50XYZ' } });
  t('and typing the code again does not bring it back (409 coupon_used)', r.status === 409 && r.body.code === 'coupon_used');
  // the other plan
  w = world(); await w.buy('c1', 'classes', 'EARLY50XYZ'); k = await w.buy('c1', 'kid', 'EARLY50XYZ');
  t('the same student on the Kid plan: Rs 119 again, no second slot', w.db.store.get('payments/' + k.pid).amount === 11900 && w.db.store.get('coupons/' + cid).used === 1 && w.db.store.get('couponUsers/c1').plans.videos === true && w.db.store.get('couponUsers/c1').plans.kid === true);
  t('Kid plan alone, no code typed: list price (the coupon lock is per plan)', (await world().pay.quote({ uid: 'x', body: { plan: 'kid' } })).body.amount === 49900);

  // ----- only the first N people -----
  w = world({ COUPON_MAX: '2' });
  await w.buy('p1', 'classes', 'EARLY50XYZ'); await w.buy('p2', 'kid', 'EARLY50XYZ');
  r = await w.pay.order({ uid: 'p3', body: { coupon: 'EARLY50XYZ' } });
  t('the 3rd person: coupon is over (409 coupon_full), nothing is ordered', r.status === 409 && r.body.code === 'coupon_full' && Object.keys(w.orders).length === 2 + 0 && (await w.pay.quote({ uid: 'p3', body: { coupon: 'EARLY50XYZ' } })).body.code === 'coupon_full');
  t('the 2 people who already used it still renew at Rs 119', (await w.pay.quote({ uid: 'p1', body: {} })).body.amount === 11900);
  w = world({ COUPON_MAX: '2' }); await w.buy('p1', 'classes', 'EARLY50XYZ'); const held = await w.pay.order({ uid: 'p2', body: { coupon: 'EARLY50XYZ' } });
  r = await w.pay.order({ uid: 'p3', body: { coupon: 'EARLY50XYZ' } });
  t('a slot held for a person who is paying now counts: the 3rd is refused', held.status === 200 && r.status === 409);
  w.setNow(T0 + 3600001); r = await w.pay.order({ uid: 'p3', body: { coupon: 'EARLY50XYZ' } });
  t('after the hour the unpaid hold is gone and the slot is free again', r.status === 200 && r.body.amount === 11900);
  w = world({ COUPON_MAX: '1' }); w.failOrders(true); r = await w.pay.order({ uid: 'p1', body: { coupon: 'EARLY50XYZ' } }); w.failOrders(false);
  t('Razorpay failing to make the order gives the held slot back', r.status === 502 && (w.db.store.get('coupons/' + cid).holds || []).length === 0 && (await w.pay.order({ uid: 'p2', body: { coupon: 'EARLY50XYZ' } })).status === 200);
  // a payment confirmed by Razorpay's webhook (the browser closed) also counts
  w = world(); o = await w.pay.order({ uid: 'wh1', body: { plan: 'kid', coupon: 'EARLY50XYZ' } }); w.orders[o.body.orderId].status = 'paid';
  const raw = Buffer.from(JSON.stringify({ event: 'order.paid', payload: { payment: { entity: { id: 'pay_WEBH00001', order_id: o.body.orderId, status: 'captured' } } } }));
  r = await w.pay.webhook({ raw, signature: crypto.createHmac('sha256', WH).update(raw).digest('hex') });
  t('webhook: a Kid payment at the coupon price unlocks kidUntil and counts the person', r.status === 200 && ms(sub(w, 'wh1').kidUntil) === T0 + 30 * DAY && w.db.store.get('couponUsers/wh1').plans.kid === true && w.db.store.get('coupons/' + cid).used === 1);
  // a Razorpay order note can not be forged: only a well-formed coupon id is read
  w = world(); o = await w.pay.order({ uid: 'f1', body: {} }); w.orders[o.body.orderId].notes.coupon = '../../x'; w.orders[o.body.orderId].status = 'paid';
  r = await w.pay.verify({ uid: 'f1', body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: 'pay_FORGE0001', razorpay_signature: P.signatureOf(o.body.orderId, 'pay_FORGE0001', 'secret_xyz') } });
  t('a malformed coupon note is ignored', r.status === 200 && !w.db.store.has('couponUsers/f1'));

  // ----- referral still pays on both plans, also at the coupon price -----
  w = world(); w.db.store.set('referredBy/r1', { referrerUid: 'boss', code: 'XXXXXXXX' }); w.db.store.set('referredBy/r2', { referrerUid: 'boss', code: 'XXXXXXXX' });
  const m1 = await w.buy('r1', 'kid', 'EARLY50XYZ'), m2 = await w.buy('r2', 'classes');
  t('referral: fixed Rs 50 at the coupon price and at the list price, on Kid and on Classes', w.db.store.get('commissions/' + m1.pid).amount === 5000 && w.db.store.get('commissions/' + m2.pid).amount === 5000);

  // ----- wiring -----
  const srv = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8'), pj = fs.readFileSync(path.join(ROOT, 'public/pay.js'), 'utf8'), rules = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');
  t('server: /api/pay/quote is a route', srv.includes("'/api/pay/quote'"));
  t('firestore.rules: no rule opens the coupon collections', !/match \/(coupons|couponUsers)\b/.test(rules));
  t('pay.js: the secret coupon is never in the browser file', !/EARLY|COUPON_CODE/.test(pj));
  const docs = fs.readFileSync(path.join(ROOT, 'docs/PAYMENTS.md'), 'utf8');
  t('docs/PAYMENTS.md explains plans, coupon and the Kid free tier settings', /## Plans, coupon and the Kid free tier/.test(docs) && ['PAY_KID_AMOUNT_RUPEES', 'COUPON_CODE', 'COUPON_MAX', 'COUPON_GRACE_DAYS', 'KID_FREE_PLAN', 'KID_FREE_MODES'].every(k => docs.includes(k)));
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH ' + (e && e.stack || e)); process.exit(1); });
