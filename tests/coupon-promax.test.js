// Jonaki Pro Max and the secret coupon (COUPON_PROMAX_RUPEES): its own price, its own renewal lock, and a refund frees only its own record.
// Run: node tests/coupon-promax.test.js
const path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
const P = require(path.join(ROOT, 'pay-core.js')), PR = require(path.join(ROOT, 'pay-routes.js')), CP = require(path.join(ROOT, 'coupon-core.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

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
  const env = { COUPON_CODE: 'EARLY50XYZ', COUPON_RUPEES: '99', COUPON_PROMAX_RUPEES: '269', PAY_PRO_MONTHLY_RUPEES: '199', PAY_PROMAX_MONTHLY_RUPEES: '499', PAY_PROMAX_YEARLY_RUPEES: '4990' };
  const q = (w, uid, tier, period, coupon) => w.pay.quote({ uid, body: Object.assign({ plan: 'classes', tier, period }, coupon ? { coupon } : {}) });
  const buyT = async (w, uid, tier, coupon) => {
    const o = await w.pay.order({ uid, body: Object.assign({ plan: 'classes', tier, period: 'monthly' }, coupon ? { coupon } : {}) }); if (o.status !== 200) return { o };
    w.orders[o.body.orderId].status = 'paid'; const pid = 'pay_PM' + o.body.orderId.slice(-6);
    const v = await w.pay.verify({ uid, body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: pid, razorpay_signature: P.signatureOf(o.body.orderId, pid, 'secret_xyz') } });
    return { o, v, pid };
  };
  let w = world(env), r;
  t('config: COUPON_PROMAX_RUPEES read, empty = off', P.readConfig({ COUPON_PROMAX_RUPEES: '269' }).couponPromaxPaise === 26900 && P.readConfig({}).couponPromaxPaise === 0);
  t('Pro monthly with the code: Rs 99', (await q(w, 'a', 'pro', 'monthly', 'EARLY50XYZ')).body.amount === 9900);
  t('Pro Max monthly with the code: Rs 269', (await q(w, 'a', 'promax', 'monthly', 'early-50xyz')).body.amount === 26900);
  t('Pro Max monthly list price stays 499 without a code', (await q(w, 'a', 'promax', 'monthly')).body.amount === 49900);
  for (const [tier, period] of [['promax', 'yearly'], ['ultra', 'monthly'], ['pro', 'yearly']]) t('code refused for ' + tier + ' ' + period, (await q(w, 'a', tier, period, 'EARLY50XYZ')).body.code === 'coupon_not_here');
  t('COUPON_PROMAX_RUPEES not set: Pro Max refuses the code', (await q(world({ COUPON_CODE: 'EARLY50XYZ', COUPON_RUPEES: '99' }), 'a', 'promax', 'monthly', 'EARLY50XYZ')).body.code === 'coupon_not_here');
  // a Pro coupon payment must NOT make Pro Max cheap (and the reverse)
  w = world(env); const p1 = await buyT(w, 'u1', 'pro', 'EARLY50XYZ');
  t('Pro coupon payment: Rs 99 paid, one coupon place used', p1.o.body.amount === 9900 && w.db.store.get('coupons/' + CP.idOf('EARLY50XYZ')).used === 1);
  t('Pro renewal keeps Rs 99 (lock)', (await q(w, 'u1', 'pro', 'monthly')).body.amount === 9900);
  t('the Pro lock does not lower Pro Max: still Rs 499 without a code', (await q(w, 'u1', 'promax', 'monthly')).body.amount === 49900);
  t('the same person types the code for Pro Max: Rs 269, no second place used', (await q(w, 'u1', 'promax', 'monthly', 'EARLY50XYZ')).body.amount === 26900);
  const p2 = await buyT(w, 'u1', 'promax', 'EARLY50XYZ');
  const cu = w.db.store.get('couponUsers/u1');
  t('Pro Max coupon payment: Rs 269, own record, still one place used', p2.o.body.amount === 26900 && cu.prices.videos === 9900 && cu.prices.videos_promax === 26900 && cu.plans.videos_promax === true && w.db.store.get('coupons/' + CP.idOf('EARLY50XYZ')).used === 1, JSON.stringify(cu));
  t('Pro Max renewal keeps Rs 269 (lock)', (await q(w, 'u1', 'promax', 'monthly')).body.amount === 26900);
  // refund of the Pro Max payment frees only the Pro Max record
  await w.refundAll(p2.pid, 26900);
  const cu2 = w.db.store.get('couponUsers/u1');
  t('refund of the Pro Max payment: Pro record kept, Pro Max record removed, place kept', cu2 && cu2.plans.videos === true && !cu2.plans.videos_promax && cu2.prices.videos === 9900 && !('videos_promax' in cu2.prices) && w.db.store.get('coupons/' + CP.idOf('EARLY50XYZ')).used === 1, JSON.stringify(cu2));
  t('after that Pro Max is Rs 499 again without a code', (await q(w, 'u1', 'promax', 'monthly')).body.amount === 49900);
  // a person whose FIRST coupon payment is Pro Max
  w = world(env); const p3 = await buyT(w, 'u2', 'promax', 'EARLY50XYZ'); const c3 = w.db.store.get('couponUsers/u2');
  t('first coupon payment on Pro Max: prices.videos_promax = 269, no Pro lock', p3.o.body.amount === 26900 && c3.prices.videos_promax === 26900 && c3.prices.videos === undefined);
  t('Pro is not cheap for him without the code (Rs 199)', (await q(w, 'u2', 'pro', 'monthly')).body.amount === 19900 || (await q(w, 'u2', 'pro', 'monthly')).body.code === 'higher_plan');
  await w.refundAll(p3.pid, 26900);
  t('full refund of his only coupon payment gives the place back', !w.db.store.has('couponUsers/u2') && w.db.store.get('coupons/' + CP.idOf('EARLY50XYZ')).used === 0);
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH ' + (e && e.stack || e)); process.exit(1); });
