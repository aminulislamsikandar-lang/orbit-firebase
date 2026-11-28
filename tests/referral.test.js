// Referral: a friend's payment earns the referrer a fixed reward; the owner pays it by UPI against a 6-digit payout code.
// Runs the real payment and referral routes on a fake Firestore (it throws if a transaction reads after it wrote, like the real one). Run: node tests/referral.test.js
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const P = require(path.join(ROOT, 'pay-core.js')), PR = require(path.join(ROOT, 'pay-routes.js')), RC = require(path.join(ROOT, 'referral-core.js')), RR = require(path.join(ROOT, 'referral-routes.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

// ---------- core ----------
const seq = list => { let i = 0; return n => list[i++ % list.length] % n; };
t('codes: 8 easy characters (no 0 O 1 I)', RC.CODE_RE.test(RC.newCode(seq([0, 5, 9, 13, 21, 30, 31, 2]))) && !/[01OI]/.test(RC.ALPHA));
t('code typed with spaces, dashes and small letters is understood', RC.normCode(' abcd-2345 ') === 'ABCD2345' && RC.normCode(null) === '');
t('payout code is 6 digits, zeros kept', RC.newClaimCode(() => 42) === '000042' && RC.CLAIM_RE.test(RC.newClaimCode(() => 999999)));
t('UPI id: name@bank passes, junk fails', RC.upiOk('naam.kumar@oksbi') && RC.upiOk('9876543210@ybl') && !RC.upiOk('naam') && !RC.upiOk('@sbi') && !RC.upiOk('a b@sbi') && !RC.upiOk('<x>@sbi') && !RC.upiOk(null));
t('reward is fixed, but never more than 60% of the payment', RC.commissionOf(5000, 10900) === 5000 && RC.commissionOf(5000, 9900) === 5000 && RC.commissionOf(5000, 4900) === 2940 && RC.commissionOf(0, 9900) === 0 && RC.commissionOf('x', 9900) === 0);
t('payout: debt is taken off, never below zero', JSON.stringify(RC.netOf(10000, 5000)) === '{"gross":10000,"debtApplied":5000,"net":5000}' && RC.netOf(5000, 9000).net === 0 && RC.netOf(5000, 9000).debtApplied === 5000 && RC.netOf(-1, -1).net === 0);
const st = RC.statsOf([{ amount: 5000, status: 'ready', holdUntil: 0 }, { amount: 5000, status: 'ready', holdUntil: 99 }, { amount: 5000, status: 'claimed' }, { amount: 5000, status: 'paid' }, { amount: 5000, status: 'void' }], 50);
t('stats: ready / hold / claimed / paid counted, void ignored', st.friends === 4 && st.ready === 5000 && st.hold === 5000 && st.claimed === 5000 && st.paid === 5000);
t('rupees text', RC.rupees(5000) === '50' && RC.rupees(5050) === '50.50');
let c = P.readConfig({});
t('config: reward Rs 50, every payment, no hold by default', c.refPaise === 5000 && c.refMode === 'every' && c.refHoldDays === 0);
c = P.readConfig({ REF_AMOUNT_RUPEES: '0', REF_MODE: 'First', REF_HOLD_DAYS: '7' });
t('config: 0 = off, first mode, hold days', c.refPaise === 0 && c.refMode === 'first' && c.refHoldDays === 7);
c = P.readConfig({ REF_AMOUNT_RUPEES: '-3', REF_HOLD_DAYS: '999', REF_MODE: 'x' });
t('config: silly values fall back', c.refPaise === 5000 && c.refHoldDays === 0 && c.refMode === 'every');

// ---------- a fake Firestore: buffered writes, reads after a write are an error (as in the real transaction) ----------
const clone = v => Array.isArray(v) ? v.map(clone) : (v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clone(x)])) : v);   // plain copy; keeps the fake Timestamp's toMillis
function fakeDb() {
  const store = new Map();
  const snap = p => ({ exists: store.has(p), id: p.split('/').slice(1).join('/'), data: () => store.has(p) ? clone(store.get(p)) : undefined });
  const ref = (c, id) => ({ path: c + '/' + id, get: async () => snap(c + '/' + id) });
  const query = (c, filters, lim) => ({
    where: (f, op, v) => query(c, filters.concat([[f, op, v]]), lim), limit: n => query(c, filters, n),
    _run() { const out = []; for (const [p, v] of store) { if (!p.startsWith(c + '/')) continue; if (filters.every(([f, , x]) => v[f] === x)) out.push(snap(p)); if (lim && out.length >= lim) break; } return { docs: out }; },
    get: async function () { return this._run(); }
  });
  const db = { store, collection: c => Object.assign({ doc: id => ref(c, id) }, { where: (f, op, v) => query(c, [[f, op, v]], 0) }),
    runTransaction: async fn => {
      const w = []; let wrote = false;
      const tx = { get: async r => { if (wrote) throw new Error('read after write in a transaction'); return r._run ? r._run() : snap(r.path); },
        set: (r, d, o) => { wrote = true; w.push(() => store.set(r.path, o && o.merge ? Object.assign({}, store.get(r.path) || {}, d) : d)); },
        delete: r => { wrote = true; w.push(() => store.delete(r.path)); } };
      const out = await fn(tx); w.forEach(f => f()); return out;
    } };
  return db;
}
const TS = { fromMillis: ms => ({ toMillis: () => ms }) };
const T0 = 1700000000000; let NOW = T0;
const WH = 'whsec_test';
const ENV = { RAZORPAY_KEY_ID: 'rzp_test_abc123', RAZORPAY_KEY_SECRET: 'secret_xyz', RAZORPAY_WEBHOOK_SECRET: WH, PAY_AMOUNT_RUPEES: '109', PAY_DAYS: '30' };
function world(env, rndList) {
  const db = fakeDb(); NOW = T0; const orders = {}; let n = 0;   // each world has its own orders and payment numbers
  const fakeFetch = async url => { const m = /\/orders\/(.+)$/.exec(url); return m && orders[m[1]] ? { ok: true, status: 200, json: async () => orders[m[1]] } : { ok: false, status: 400, json: async () => ({}) }; };
  const e = Object.assign({}, ENV, env || {});
  const pay = PR.make({ db, Timestamp: TS, env: e, fetchFn: fakeFetch, now: () => NOW });
  const ref = RR.make({ db, Timestamp: TS, env: e, now: () => NOW, randomInt: seq(rndList || [3, 8, 14, 20, 25, 6, 11, 17, 1, 27, 9, 30, 12, 4, 19, 22]) });
  // a student pays: a fresh order + payment, confirmed by the browser (verify)
  const payAs = async uid => {
    n++; const oid = 'order_TEST' + String(n).padStart(6, '0'), pid = 'pay_TEST' + String(n).padStart(6, '0');
    orders[oid] = { id: oid, amount: 10900, status: 'paid', notes: { uid, plan: 'videos', days: '30' } };
    const r = await pay.verify({ uid, body: { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: P.signatureOf(oid, pid, 'secret_xyz') } });
    return { r, oid, pid };
  };
  const refundAll = async pid => {
    const raw = Buffer.from(JSON.stringify({ event: 'refund.processed', payload: { refund: { entity: { id: 'rfnd_TEST' + pid.slice(-6), payment_id: pid, amount: 10900 } } } }));
    return pay.webhook({ raw, signature: crypto.createHmac('sha256', WH).update(raw).digest('hex') });
  };
  return { db, pay, ref, payAs, refundAll };
}
const comm = (w, pid) => w.db.store.get('commissions/' + pid);

(async () => {
  // ----- the referrer's own code and screen -----
  let w = world();
  let r = await w.ref.me({ uid: 'boss' });
  t('me: a new student gets an 8-character referral code', r.status === 200 && RC.CODE_RE.test(r.body.code) && r.body.per === 5000 && r.body.friends === 0 && r.body.claim === null && r.body.admin === false);
  const code = r.body.code;
  t('me: the same student always gets the same code', (await w.ref.me({ uid: 'boss' })).body.code === code && w.db.store.get('referralCodes/' + code).uid === 'boss');
  t('me: no login = 401', (await w.ref.me({})).status === 401);
  t('me: no database = referral off (503)', (await RR.make({ db: null, Timestamp: TS, env: ENV }).me({ uid: 'x' })).status === 503);
  t('me: reward 0 = referral off (503)', (await world({ REF_AMOUNT_RUPEES: '0' }).ref.me({ uid: 'x' })).status === 503);
  t('me: the admin flag comes from the server', (await w.ref.me({ uid: 'boss', admin: true })).body.admin === true);

  // ----- a friend applies the code -----
  t('apply: wrong format = 400, unknown code = 404', (await w.ref.apply({ uid: 'f1', body: { code: 'abc' } })).status === 400 && (await w.ref.apply({ uid: 'f1', body: { code: 'AAAAAAAA' } })).status === 404);
  t('apply: your own code is refused', (await w.ref.apply({ uid: 'boss', body: { code } })).status === 400);
  t('apply: no login = 401', (await w.ref.apply({ body: { code } })).status === 401);
  r = await w.ref.apply({ uid: 'f1', body: { code: code.toLowerCase().slice(0, 4) + '-' + code.slice(4) } });
  t('apply: a code typed in small letters with a dash works', r.status === 200 && w.db.store.get('referredBy/f1').referrerUid === 'boss' && !w.db.store.get('referredBy/f1').locked);
  t('me (friend): sees which code was applied', (await w.ref.me({ uid: 'f1' })).body.applied.code === code);

  // ----- the friend pays: the reward is written once per payment -----
  let p1 = await w.payAs('f1');
  t('pay: the friend is unlocked as always', p1.r.status === 200 && w.db.store.get('subscriptions/f1').until.toMillis() === T0 + 30 * 86400000);
  t('pay: the referrer earns Rs 50 (fixed) on a Rs 109 payment, ready at once', !!comm(w, p1.pid) && comm(w, p1.pid).amount === 5000 && comm(w, p1.pid).referrerUid === 'boss' && comm(w, p1.pid).status === 'ready' && comm(w, p1.pid).holdUntil === T0);
  t('pay: after the first reward the friend\'s code is locked', w.db.store.get('referredBy/f1').locked === true);
  const again = await w.pay.verify({ uid: 'f1', body: { razorpay_order_id: p1.oid, razorpay_payment_id: p1.pid, razorpay_signature: P.signatureOf(p1.oid, p1.pid, 'secret_xyz') } });
  t('pay: the same payment reported again does not pay the reward twice', again.status === 200 && [...w.db.store.keys()].filter(k => k.startsWith('commissions/')).length === 1);
  t('apply: after the first reward a different code is refused, the same code is fine', (await w.ref.apply({ uid: 'f1', body: { code: 'BBBBBBBB' } })).status !== 200 && (await w.ref.apply({ uid: 'f1', body: { code } })).status === 200);
  let p2 = await w.payAs('f1');
  t('pay: every payment of the friend earns again (REF_MODE every)', !!comm(w, p2.pid) && comm(w, p2.pid).amount === 5000);
  t('pay: a student with no code, or paying for himself, earns nobody anything', (await w.payAs('nobody')).r.status === 200 && (await w.payAs('boss')).r.status === 200 && [...w.db.store.keys()].filter(k => k.startsWith('commissions/')).length === 2);

  // first-payment-only mode, reward off
  const wf = world({ REF_MODE: 'first' }); const cf = (await wf.ref.me({ uid: 'boss' })).body.code; await wf.ref.apply({ uid: 'f1', body: { code: cf } });
  const q1 = await wf.payAs('f1'), q2 = await wf.payAs('f1');
  t('REF_MODE=first: only the first payment of the friend earns', !!comm(wf, q1.pid) && !comm(wf, q2.pid));
  const wo = world({ REF_AMOUNT_RUPEES: '0' }); await wo.db.store.set('referredBy/f1', { referrerUid: 'boss', code: 'XXXXXXXX' });
  t('reward 0: payments still work and nothing is written', (await wo.payAs('f1')).r.status === 200 && ![...wo.db.store.keys()].some(k => k.startsWith('commissions/')));
  const wc = world({ REF_AMOUNT_RUPEES: '90' }); wc.db.store.set('referredBy/f1', { referrerUid: 'boss', code: 'XXXXXXXX' });
  const qc = await wc.payAs('f1');
  t('a reward set too high is cut to 60% of the payment', comm(wc, qc.pid).amount === 6540);

  // ----- screen numbers, UPI, payout code -----
  r = await w.ref.me({ uid: 'boss' });
  t('me: 2 friends\' payments, Rs 100 ready, nothing paid, no friend names or ids', r.body.friends === 2 && r.body.ready === 10000 && r.body.hold === 0 && r.body.paid === 0 && !/f1|nobody/.test(JSON.stringify(r.body)));
  t('claim: no UPI ID saved yet = 409', (await w.ref.claim({ uid: 'boss' })).status === 409 && (await w.ref.claim({ uid: 'boss' })).body.code === 'no_upi');
  t('upi: a wrong id is refused, a right id is saved', (await w.ref.upi({ uid: 'boss', body: { upi: 'bad id' } })).status === 400 && (await w.ref.upi({ uid: 'boss', body: { upi: 'boss@oksbi' } })).status === 200 && w.db.store.get('referrers/boss').upi === 'boss@oksbi');
  t('claim: a student with nothing ready gets 409', (await w.ref.claim({ uid: 'f1', name: 'F' })).status === 409);
  r = await w.ref.claim({ uid: 'boss' });
  const cc = r.body.code;
  t('claim: a 6-digit payout code for Rs 100, valid 24 hours', r.status === 200 && RC.CLAIM_RE.test(cc) && r.body.net === 10000 && r.body.expires === T0 + 86400000);
  t('claim: the commissions are frozen (claimed) and the code points to the student', comm(w, p1.pid).status === 'claimed' && comm(w, p2.pid).status === 'claimed' && w.db.store.get('claimCodes/' + cc).uid === 'boss');
  t('claim: asking again gives the same code, not a new one', (await w.ref.claim({ uid: 'boss' })).body.code === cc);
  t('me: shows the active payout code', (await w.ref.me({ uid: 'boss' })).body.claim.code === cc);

  // ----- the owner -----
  t('admin: a student (not admin) is refused', (await w.ref.adminLookup({ admin: false, body: { code: cc } })).status === 403 && (await w.ref.adminPaid({ admin: false, body: { code: cc, net: 10000 } })).status === 403);
  t('admin: bad or unknown code', (await w.ref.adminLookup({ admin: true, body: { code: '12' } })).status === 400 && (await w.ref.adminLookup({ admin: true, body: { code: '000000' } })).status === 404);
  r = await w.ref.adminLookup({ admin: true, body: { code: cc } });
  t('admin: lookup shows the UPI ID to pay and the amount, nothing about friends', r.status === 200 && r.body.upi === 'boss@oksbi' && r.body.net === 10000 && r.body.count === 2 && !/f1/.test(JSON.stringify(r.body)));
  t('admin: the code may be typed with spaces', (await w.ref.adminLookup({ admin: true, body: { code: cc.slice(0, 3) + ' ' + cc.slice(3) } })).status === 200);

  // a refund after the code was made lowers the amount; the owner who saw Rs 100 is stopped
  await w.refundAll(p2.pid);
  t('refund (full) before payout: that reward is voided', comm(w, p2.pid).status === 'void');
  r = await w.ref.adminLookup({ admin: true, body: { code: cc } });
  t('admin: the lookup now shows Rs 50', r.body.net === 5000 && r.body.count === 1);
  r = await w.ref.adminPaid({ uid: 'owner', admin: true, body: { code: cc, net: 10000 } });
  t('admin: paying the old amount is refused (nothing written)', r.status === 409 && r.body.code === 'changed' && comm(w, p1.pid).status === 'claimed');
  r = await w.ref.adminPaid({ uid: 'owner', admin: true, body: { code: cc, net: 5000 } });
  t('admin: paid Rs 50 - ok', r.status === 200 && r.body.net === 5000);
  t('admin: reward is paid, student total updated, code and claim gone, payout recorded', comm(w, p1.pid).status === 'paid' && w.db.store.get('referrers/boss').paidTotal === 5000 && w.db.store.get('referrers/boss').claim === null && !w.db.store.has('claimCodes/' + cc) && [...w.db.store.keys()].some(k => k.startsWith('payouts/')));
  t('admin: the same code a second time is refused (no double payment)', (await w.ref.adminPaid({ uid: 'owner', admin: true, body: { code: cc, net: 5000 } })).status === 404 && (await w.ref.adminLookup({ admin: true, body: { code: cc } })).status === 404);
  t('me: Rs 50 paid', (await w.ref.me({ uid: 'boss' })).body.paid === 5000);

  // refund AFTER the money was paid: debt, taken off the next payout
  await w.refundAll(p1.pid);
  t('refund after payout: reward voided and the amount becomes debt', comm(w, p1.pid).status === 'void' && comm(w, p1.pid).wasPaid === true && w.db.store.get('referrers/boss').debt === 5000);
  await w.refundAll(p1.pid);
  t('the same refund twice takes the debt only once', w.db.store.get('referrers/boss').debt === 5000);
  w.db.store.set('referredBy/f2', { referrerUid: 'boss', code }); let d1 = await w.payAs('f2');
  r = await w.ref.claim({ uid: 'boss' });
  t('claim: Rs 50 ready but Rs 50 debt = nothing to pay yet (409)', r.status === 409 && r.body.code === 'debt');
  let d2 = await w.payAs('f2'); r = await w.ref.claim({ uid: 'boss' });
  t('claim: Rs 100 ready minus Rs 50 debt = Rs 50', r.status === 200 && r.body.net === 5000);
  r = await w.ref.adminPaid({ uid: 'owner', admin: true, body: { code: r.body.code, net: 5000 } });
  t('paid: debt cleared, total Rs 100', r.status === 200 && w.db.store.get('referrers/boss').debt === 0 && w.db.store.get('referrers/boss').paidTotal === 10000);

  // ----- UPI change cancels a claim; an expired claim can be asked again -----
  let w2 = world(); const k = (await w2.ref.me({ uid: 'boss' })).body.code; await w2.ref.apply({ uid: 'f1', body: { code: k } });
  const e1 = await w2.payAs('f1'); await w2.ref.upi({ uid: 'boss', body: { upi: 'ab@oksbi' } });
  const cl1 = (await w2.ref.claim({ uid: 'boss' })).body;
  await w2.ref.upi({ uid: 'boss', body: { upi: 'cd@oksbi' } });
  t('upi changed: the old payout code stops working and the reward is ready again', !w2.db.store.has('claimCodes/' + cl1.code) && comm(w2, e1.pid).status === 'ready' && w2.db.store.get('referrers/boss').claim === null && (await w2.ref.adminLookup({ admin: true, body: { code: cl1.code } })).status === 404);
  t('upi: saving the same id again changes nothing', (await w2.ref.upi({ uid: 'boss', body: { upi: 'cd@oksbi' } })).status === 200);
  const cl2 = (await w2.ref.claim({ uid: 'boss' })).body; NOW = T0 + 25 * 3600000;
  t('claim code older than 24 hours is refused for the owner', (await w2.ref.adminLookup({ admin: true, body: { code: cl2.code } })).status === 404 && (await w2.ref.adminPaid({ uid: 'o', admin: true, body: { code: cl2.code, net: 5000 } })).status === 404);
  t('me: an expired code is not shown', (await w2.ref.me({ uid: 'boss' })).body.claim === null);
  const cl3 = await w2.ref.claim({ uid: 'boss' });
  t('after expiry the student can ask again and the same reward is in the new code', cl3.status === 200 && cl3.body.net === 5000 && cl3.body.code !== undefined && comm(w2, e1.pid).claimCode === cl3.body.code && !w2.db.store.has('claimCodes/' + cl2.code));

  // ----- hold days -----
  let wh = world({ REF_HOLD_DAYS: '3' }); const hc = (await wh.ref.me({ uid: 'boss' })).body.code; await wh.ref.apply({ uid: 'f1', body: { code: hc } }); const h1 = await wh.payAs('f1'); await wh.ref.upi({ uid: 'boss', body: { upi: 'ab@oksbi' } });
  r = await wh.ref.me({ uid: 'boss' });
  t('hold: the reward waits 3 days (hold, not ready), claim refused', comm(wh, h1.pid).holdUntil === T0 + 3 * 86400000 && r.body.hold === 5000 && r.body.ready === 0 && r.body.holdDays === 3 && (await wh.ref.claim({ uid: 'boss' })).status === 409);
  NOW = T0 + 3 * 86400000 + 1; t('hold: after 3 days it can be claimed', (await wh.ref.claim({ uid: 'boss' })).status === 200);

  // ----- two students must never get the same payout code -----
  let wd = world({}, [1, 2, 3, 4, 5, 6, 7, 8,  9, 10, 11, 12, 13, 14, 15, 16,  1, 2, 3, 4, 5, 6, 7, 8]);   // not used for claim codes below
  const wk = RR.make({ db: wd.db, Timestamp: TS, env: ENV, now: () => NOW, randomInt: seq([123456, 123456, 777777, 777777]) });
  wd.db.store.set('referrers/a', { code: 'AAAAAAAA', upi: 'a@sbi', debt: 0, paidTotal: 0, claim: null }); wd.db.store.set('referrers/b', { code: 'BBBBBBBB', upi: 'b@sbi', debt: 0, paidTotal: 0, claim: null });
  wd.db.store.set('commissions/pay_x1', { referrerUid: 'a', amount: 5000, status: 'ready', holdUntil: 0 }); wd.db.store.set('commissions/pay_x2', { referrerUid: 'b', amount: 5000, status: 'ready', holdUntil: 0 });
  const ca = await wk.claim({ uid: 'a' }), cb = await wk.claim({ uid: 'b' });
  t('payout codes: a code in use by someone else is skipped, both get different codes', ca.status === 200 && cb.status === 200 && ca.body.code === '123456' && cb.body.code === '777777' && wd.db.store.get('claimCodes/777777').uid === 'b');

  // ----- wiring in the app files -----
  const srv = read('server.js'), rules = read('firestore.rules'), sw = read('public/sw.js'), idx = read('public/index.html'), docs = read('docs/PAYMENTS.md');
  for (const rt of ['me', 'upi', 'apply', 'claim', 'admin/lookup', 'admin/paid']) t('server: /api/ref/' + rt + ' is a route', srv.includes("'/api/ref/" + rt + "'"));
  t('server: the admin flag comes from isAdminReq, never from the request', /admin: isAdminReq\(req\)/.test(srv));
  t('firestore.rules: no rule opens the referral collections to a browser', !/match \/(referrers|referralCodes|referredBy|commissions|claimCodes|payouts)\b/.test(rules));
  t('referral.js is in index.html and saved for offline', idx.includes('/referral.js') && sw.includes('/referral.js'));
  t('docs/PAYMENTS.md explains the referral', /## Referral/.test(docs) && docs.includes('REF_AMOUNT_RUPEES') && docs.includes('payout code'));

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH ' + (e && e.stack || e)); process.exit(1); });
