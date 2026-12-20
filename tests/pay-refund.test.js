// Refunds after an upgrade, and the coupon place of a refunded payment: the real payment routes on a fake Firestore.
// Run: node tests/pay-refund.test.js
const path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
const P = require(path.join(ROOT, 'pay-core.js')), PR = require(path.join(ROOT, 'pay-routes.js'));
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
  const buy = async (uid, plan, coupon, tier, period) => {
    const b = { plan }; if (coupon) b.coupon = coupon; if (tier) b.tier = tier; if (period) b.period = period;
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
const ENVB_ = null; const TSX = ms => ({ toMillis: () => ms });
const ENVP = { PAY_ULTRA_MONTHLY_RUPEES: '999', PAY_PRO_YEARLY_RUPEES: '1990' };
(async () => {
  // 1) Pro, then Ultra 5 days later, then a full refund of the Pro payment: the Ultra plan must stay whole.
  { const w = world(ENVP);
    const pro = await w.buy('u1', 'classes', '', 'pro', 'monthly');
    w.setNow(T0 + 5 * DAY); const ult = await w.buy('u1', 'classes', '', 'ultra', 'monthly');
    const CR = P.upgradeCreditDays(P.readConfig(Object.assign({}, ENVB, ENVP)), 'pro', 'ultra', 25 * DAY);
    t('setup: Ultra on day 5 = a fresh 30 days PLUS the Pro days left (25) converted by price', pro.v.status === 200 && ult.v.status === 200 && sub(w, 'u1').tier === 'ultra' && CR > 0 && CR < 25 && ms(sub(w, 'u1').until) === T0 + 35 * DAY + CR * DAY && sub(w, 'u1').upgradeCredit === CR, 'credit=' + CR + ' until=' + (ms(sub(w, 'u1').until) - T0) / DAY);
    w.setNow(T0 + 6 * DAY); const r = await w.refundAll(pro.pid, w.db.store.get('payments/' + pro.pid).amount);
    t('refund of the EARLIER Pro payment after the upgrade: Ultra keeps its 30 paid days and its tier, the converted Pro days go back', r.status === 200 && ms(sub(w, 'u1').until) === T0 + 35 * DAY && sub(w, 'u1').tier === 'ultra' && sub(w, 'u1').upgradeCredit === 0, String((ms(sub(w, 'u1').until) - T0) / DAY));
    t('...the Pro payment is still marked refunded and revoked', w.db.store.get('payments/' + pro.pid).revoked === true);
    w.setNow(T0 + 7 * DAY); await w.refundAll(ult.pid, w.db.store.get('payments/' + ult.pid).amount);
    t('refund of the Ultra payment itself still takes its 30 days back (down to now)', ms(sub(w, 'u1').until) === T0 + 7 * DAY, String(ms(sub(w, 'u1').until) - T0)); }

  // 2) a plain refund (no upgrade) still takes the days back, exactly as before
  { const w = world(ENVP);
    const a = await w.buy('u2', 'classes', '', 'pro', 'monthly'); const b = await w.buy('u2', 'classes', '', 'pro', 'monthly');
    t('setup: two Pro months in a row = 60 days', ms(sub(w, 'u2').until) === T0 + 60 * DAY);
    w.setNow(T0 + 10 * DAY); await w.refundAll(a.pid, w.db.store.get('payments/' + a.pid).amount);
    t('plain refund (no upgrade) still takes that payment\'s 30 days back', ms(sub(w, 'u2').until) === T0 + 30 * DAY, String(ms(sub(w, 'u2').until) - T0)); }

  // 3) the same tier bought on top of a higher running plan keeps being added (not an upgrade)
  { const w = world(ENVP);
    const ult = await w.buy('u3', 'classes', '', 'ultra', 'monthly'); const pro = await w.buy('u3', 'classes', '', 'pro', 'monthly');
    t('a lower plan is refused while a higher one runs (unchanged rule)', ult.v.status === 200 && pro.o.status === 409 && !sub(w, 'u3').upgradedAt); }

  // 4) coupon: a full refund gives the coupon place back; a partial one does not
  { const w = world(Object.assign({ COUPON_MAX: '2', COUPON_RUPEES: '119' }, ENVP));
    const a = await w.buy('c1', 'classes', 'EARLY50XYZ', 'pro', 'monthly');
    const cp = () => w.db.store.get('coupons/' + Object.keys(Object.fromEntries(w.db.store)).find(k => k.startsWith('coupons/')).slice(8)) || {};
    const cpKey = Object.keys(Object.fromEntries(w.db.store)).find(k => k.startsWith('coupons/'));
    t('setup: a coupon payment uses one place and is stored with its coupon id', a.v.status === 200 && w.db.store.get(cpKey).used === 1 && /^c_[0-9a-f]{16}$/.test(w.db.store.get('payments/' + a.pid).cid) && w.db.store.has('couponUsers/c1'));
    await w.refundAll(a.pid, 5000);
    t('a PARTIAL refund keeps the coupon place', w.db.store.get(cpKey).used === 1 && w.db.store.has('couponUsers/c1'));
    const amt = w.db.store.get('payments/' + a.pid).amount;
    const raw = Buffer.from(JSON.stringify({ event: 'refund.processed', payload: { refund: { entity: { id: 'rfnd_TESTfull2', payment_id: a.pid, amount: amt - 5000 } } } }));
    const r = await w.pay.webhook({ raw, signature: crypto.createHmac('sha256', 'whsec_test').update(raw).digest('hex') });
    t('the refund that completes the full amount gives the place back: used is 0 and the student is no longer a coupon person', r.status === 200 && w.db.store.get(cpKey).used === 0 && !w.db.store.has('couponUsers/c1'), JSON.stringify(w.db.store.get(cpKey)));
    const b = await w.buy('c2', 'classes', 'EARLY50XYZ', 'pro', 'monthly'), c = await w.buy('c3', 'classes', 'EARLY50XYZ', 'pro', 'monthly');
    t('the freed place can be used by someone else (2 places, 2 buyers after the refund)', b.v.status === 200 && c.v.status === 200 && w.db.store.get(cpKey).used === 2);
    await w.refundAll(b.pid, w.db.store.get('payments/' + b.pid).amount);
    t('a second full refund counts once: used never goes below 0', w.db.store.get(cpKey).used === 1 && (await w.refundAll(b.pid, 1)).body.skipped === 'seen' && w.db.store.get(cpKey).used === 1); }

  // 5) a refunded payment WITHOUT a coupon does not touch coupons
  { const w = world(Object.assign({ COUPON_MAX: '2' }, ENVP)); const a = await w.buy('n1', 'classes', '', 'pro', 'monthly');
    await w.refundAll(a.pid, w.db.store.get('payments/' + a.pid).amount);
    t('a refund of a normal payment writes nothing in coupons', ![...w.db.store.keys()].some(k => k.startsWith('coupons/') || k.startsWith('couponUsers/'))); }

  // 6) the credit itself
  { const cfg = P.readConfig(Object.assign({}, ENVB, ENVP));
    t('credit: Pro days left are worth less than Ultra days, never more than a year, never negative, 0 when nothing is left', P.upgradeCreditDays(cfg, 'pro', 'ultra', 100 * DAY) > 0 && P.upgradeCreditDays(cfg, 'pro', 'ultra', 100 * DAY) < 100 && P.upgradeCreditDays(cfg, 'pro', 'ultra', 5000 * DAY) <= 365 && P.upgradeCreditDays(cfg, 'pro', 'ultra', 0) === 0 && P.upgradeCreditDays(cfg, 'pro', 'ultra', -DAY) === 0 && P.upgradeCreditDays(cfg, 'x', 'ultra', 9 * DAY) === 0);
    t('credit: same price per day = same days; a bad config gives 0 (no crash)', P.upgradeCreditDays(cfg, 'ultra', 'ultra', 10 * DAY) === 10 && P.upgradeCreditDays(null, 'pro', 'ultra', 10 * DAY) === 0);
    const w = world(ENVP); const y = await w.buy('y1', 'classes', '', 'pro', 'yearly'); w.setNow(T0 + 30 * DAY); const u = await w.buy('y1', 'classes', '', 'ultra', 'monthly');
    const cr = P.upgradeCreditDays(P.readConfig(Object.assign({}, ENVB, ENVP)), 'pro', 'ultra', 335 * DAY);
    t('Pro yearly on day 30 -> Ultra monthly: the 335 Pro days are no longer thrown away (the report\'s case)', y.v.status === 200 && u.v.status === 200 && cr > 30 && ms(sub(w, 'y1').until) === T0 + 60 * DAY + cr * DAY, 'credit=' + cr + ' until=' + (ms(sub(w, 'y1').until) - T0) / DAY); }

  // 7) chargeback lost = like a full refund, once
  { const w = world(ENVP); const a = await w.buy('d1', 'classes', '', 'pro', 'monthly'); const amt = w.db.store.get('payments/' + a.pid).amount;
    const ev = (id, amount) => { const raw = Buffer.from(JSON.stringify({ event: 'payment.dispute.lost', payload: { dispute: { entity: { id, payment_id: a.pid, amount } } } })); return w.pay.webhook({ raw, signature: crypto.createHmac('sha256', 'whsec_test').update(raw).digest('hex') }); };
    w.setNow(T0 + 3 * DAY); const r = await ev('disp_TESTabc123', amt);
    t('payment.dispute.lost takes the days back like a full refund', r.status === 200 && r.body.ok && ms(sub(w, 'd1').until) === T0 + 3 * DAY, JSON.stringify(r.body));
    t('...and the same dispute twice counts once; bad ids are ignored', (await ev('disp_TESTabc123', amt)).body.skipped === 'seen' && (await ev('nope', amt)).body.ignored === 'payment.dispute.lost'); }

  // 8) the coupon lock price belongs to ONE plan: a cheap Kid coupon payment must not lower the Pro renewal price
  { const w = world(Object.assign({ COUPON_MAX: '5', COUPON_RUPEES: '119', PAY_KID_AMOUNT_RUPEES: '99' }, ENVP));
    const kid = await w.buy('p1', 'kid', 'EARLY50XYZ'); const pro = await w.buy('p1', 'classes', 'EARLY50XYZ', 'pro', 'monthly');
    t('setup: Kid coupon payment is Rs 99, the Pro coupon payment is Rs 119', kid.v.status === 200 && pro.v.status === 200 && w.db.store.get('payments/' + kid.pid).amount === 9900 && w.db.store.get('payments/' + pro.pid).amount === 11900, JSON.stringify([w.db.store.get('payments/' + kid.pid), w.db.store.get('payments/' + pro.pid)].map(x => x && x.amount)));
    const cu = w.db.store.get('couponUsers/p1'); t('the lock prices are kept per plan', cu.prices && cu.prices.kid === 9900 && cu.prices.videos === 11900, JSON.stringify(cu));
    w.setNow(T0 + 29 * DAY);
    const qp = await w.pay.quote({ uid: 'p1', body: { plan: 'classes', tier: 'pro', period: 'monthly' } }), qk = await w.pay.quote({ uid: 'p1', body: { plan: 'kid' } });
    t('renewing Pro keeps Rs 119 (not the Kid Rs 99); renewing Kid keeps Rs 99', qp.body.coupon === 'lock' && qp.body.amount === 11900 && qk.body.coupon === 'lock' && qk.body.amount === 9900, JSON.stringify([qp.body, qk.body]));
    // a record written before this fix (one price, no prices map) still locks at that price
    w.db.store.set('couponUsers/old1', { cid: cu.cid, price: 11900, at: T0, plans: { videos: true } }); w.db.store.set('subscriptions/old1', { until: TSX(T0 + 40 * DAY) });
    const qo = await w.pay.quote({ uid: 'old1', body: { plan: 'classes', tier: 'pro', period: 'monthly' } });
    t('an older coupon record (single price) keeps working', qo.body.coupon === 'lock' && qo.body.amount === 11900, JSON.stringify(qo.body)); }
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
