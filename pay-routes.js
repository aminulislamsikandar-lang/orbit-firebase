// pay-routes.js - the payment routes: create order, verify payment (the student's browser), and the Razorpay webhook (Razorpay itself: unlocks a payment the browser never confirmed, takes days back after a full refund). Dependencies are passed in, so tests/pay.test.js runs them with fakes.
// Each handler returns { status, body }. server.js turns that into the HTTP answer. The login check already ran (req.user).
'use strict';
const P = require('./pay-core'), RC = require('./referral-core'), CP = require('./coupon-core'), PLAN = require('./plan-core');

const RZP = 'https://api.razorpay.com/v1/orders';
const toMs = v => (v && typeof v.toMillis === 'function') ? v.toMillis() : (v instanceof Date ? v.getTime() : (Number(v) || 0));
const reply = (status, body) => ({ status, body });
// Two plans. The name written on the Razorpay order ("videos" = Classes, as before) and the field of subscriptions/<uid> that each one fills.
const ckeyOf = (note, tier) => note === 'kid' ? 'kid' : (PLAN.normTier(tier) === 'promax' ? 'videos_promax' : 'videos');
const NOTE = { classes: 'videos', kid: 'kid' }, FIELD = { videos: 'until', kid: 'kidUntil' };
const planOf = b => (b && b.plan === 'kid') ? 'kid' : 'classes';
// Classes comes in three tiers (Pro, Pro Max, Ultra Pro Max), each monthly or yearly. The browser only names them; the price and the days are decided in priceFor.
const tierIn = b => (b && P.CLASS_TIERS.includes(b.tier)) ? b.tier : 'pro', periodIn = b => (b && b.period === 'yearly') ? 'yearly' : 'monthly', tierNote = v => P.CLASS_TIERS.includes(v) ? v : 'pro';

// deps: db (Firestore Admin or null), Timestamp (admin.firestore.Timestamp), env, fetchFn, now
function make({ db, Timestamp, env, fetchFn, now }) {
  const clock = now || Date.now, doFetch = fetchFn || fetch, getEnv = () => env || process.env;

  const lookup = async (cfg, oid) => {
    const r = await doFetch(RZP + '/' + oid, { headers: { Authorization: P.basicAuth(cfg.keyId, cfg.keySecret) } });
    const o = await r.json().catch(() => ({}));
    return { ok: r.ok && !!o.id, status: r.status, o };
  };
  // The price for this student and plan: the list price, or the coupon price. Decided on the server only (the browser never sends an amount).
  // - A student who used the coupon before keeps the coupon price while he renews without a gap (kind "lock").
  // - A typed code that matches the secret gives the coupon price (kind "code"); a person who is not yet one of the coupon people needs a free slot, held for him for an hour when `reserve` is true.
  // The coupon belongs to Kid and to Jonaki Pro (monthly): it never lowers the price of the yearly plans, Pro Max or Ultra Pro Max.
  async function priceFor(cfg, uid, plan, codeIn, reserve, tier, period) {
    const pl = plan === 'kid' ? { amountPaise: cfg.kidAmountPaise, days: cfg.days } : P.classPlan(cfg, tier, period), list = pl.amountPaise, days = pl.days;
    const couponOk = plan === 'kid' || (tier === 'pro' && period === 'monthly') || (tier === 'promax' && period === 'monthly' && cfg.couponPromaxPaise > 0), note = NOTE[plan], t = clock(), typed = CP.normCode(codeIn);
    const ck = ckeyOf(plan === 'kid' ? 'kid' : 'videos', tier);   // the coupon record of Jonaki Pro and of Pro Max are separate (each keeps its own renewal price)
    return db.runTransaction(async tx => {
      const cu = await tx.get(db.collection('couponUsers').doc(uid)), sub = await tx.get(db.collection('subscriptions').doc(uid));
      const cud = cu.exists ? (cu.data() || {}) : null, until = sub.exists ? toMs((sub.data() || {})[FIELD[note]]) : 0;
      const has = !!(cud && cud.plans && cud.plans[ck]), runs = CP.continues(until, t, cfg.couponGraceDays);
      if (plan !== 'kid' && sub.exists) {   // a lower plan can not be bought on top of a higher one that is still running
        const sd = sub.data() || {};
        if (toMs(sd.until) > t && PLAN.rankOf(PLAN.normTier(sd.tier)) > PLAN.rankOf(tier)) return { err: reply(409, { code: 'higher_plan', error: 'Aapka plan pehle se isse upar hai. Neeche wala plan lene ki zaroorat nahi.' }) };
      }
      if (!typed) {
        const lockPrice = Number(cud && cud.prices && cud.prices[ck]) || (ck === 'videos_promax' ? 0 : Number(cud && cud.price)) || 0;   // the price of THIS plan's first coupon payment (older records have one price for all)
        if (has && runs && couponOk && lockPrice > 0 && CP.CID_RE.test(String(cud.cid))) return { days, list, amount: Math.min(list, Math.floor(lockPrice)), cid: cud.cid, kind: 'lock' };
        return { days, list, amount: list, cid: '', kind: 'list' };
      }
      const bad = reply(400, { code: 'bad_coupon', error: 'Ye coupon code sahi nahi hai.' });
      if (!couponOk) return { err: reply(400, { code: 'coupon_not_here', error: 'Ye coupon sirf Jonaki Pro aur Pro Max (monthly) par chalta hai.' }) };
      if (!cfg.couponCode || !CP.codeOk(typed, cfg.couponCode)) return { err: bad };
      const cid = CP.idOf(cfg.couponCode), amount = Math.min(list, tier === 'promax' ? cfg.couponPromaxPaise : cfg.couponPaise);
      if (cud && cud.cid === cid) {   // already one of the coupon people
        if (has && !runs) return { err: reply(409, { code: 'coupon_used', error: 'Ye coupon aap pehle use kar chuke ho. Lagataar renew na karne se price wapas normal ho gaya.' }) };
        return { days, list, amount, cid, kind: 'code' };
      }
      const cpRef = db.collection('coupons').doc(cid), cp = await tx.get(cpRef), d = cp.exists ? (cp.data() || {}) : {};
      const holds = CP.cleanHolds(d.holds, t, uid), used = Number(d.used) || 0;
      if (used + holds.length >= cfg.couponMax) return { err: reply(409, { code: 'coupon_full', error: 'Ye coupon ab khatam ho gaya (sirf pehle ' + cfg.couponMax + ' logon ke liye tha).' }) };
      if (reserve) tx.set(cpRef, { used, holds: holds.concat([{ u: uid, e: t + CP.HOLD_MS }]) }, { merge: true });
      return { days, list, amount, cid, kind: 'code', held: !!reserve };
    });
  }
  // The order could not be made: give the held slot back at once.
  const releaseHold = (cid, uid) => db.runTransaction(async tx => {
    const ref = db.collection('coupons').doc(cid), c = await tx.get(ref); if (!c.exists) return;
    tx.set(ref, { holds: CP.cleanHolds((c.data() || {}).holds, clock(), uid) }, { merge: true });
  }).catch(() => {});

  // One payment can unlock only once: payments/<payment id> is created together with the subscription, in one transaction.
  // The browser (verify) and Razorpay (webhook) can both report the same payment; whoever comes second changes nothing.
  // Classes writes subscriptions/<uid>.until, Kid writes .kidUntil. Referral: if this student applied a referral code (referredBy/<uid>), the same transaction writes commissions/<payment id> for the referrer (a fixed amount, once per payment).
  // Coupon: a payment made at the coupon price makes the student one of the coupon people (couponUsers/<uid>, coupons/<id>.used + 1) and frees his held slot.
  async function unlock(cfg, uid, oid, pid, amount, days, note, cid, tier) {
    note = note === 'kid' ? 'kid' : 'videos'; const field = FIELD[note];
    const payRef = db.collection('payments').doc(pid), subRef = db.collection('subscriptions').doc(uid), rbRef = db.collection('referredBy').doc(uid);
    const cuRef = cid ? db.collection('couponUsers').doc(uid) : null, cpRef = cid ? db.collection('coupons').doc(cid) : null;
    return db.runTransaction(async tx => {
      const p = await tx.get(payRef), s = await tx.get(subRef), cur = s.exists ? toMs((s.data() || {})[field]) : 0;
      const rb = cfg.refPaise > 0 ? await tx.get(rbRef) : null;   // every read happens before the first write
      const cu = cuRef ? await tx.get(cuRef) : null, cp = cpRef ? await tx.get(cpRef) : null;
      if (p.exists) return { until: cur, fresh: false };
      const t = clock();
      // Classes: the tier is written with the days. A lower plan never takes a higher running plan away (its days are added to it); an upgrade starts today (the days left of the lower plan are not carried over).
      let newTier = null, base = cur, upgraded = false, credit = 0;
      if (field === 'until') {
        const sd = s.exists ? (s.data() || {}) : {}, curTier = PLAN.normTier(sd.tier), want = tierNote(tier), active = cur > t;
        if (active && PLAN.rankOf(curTier) > PLAN.rankOf(want)) newTier = curTier;
        else { newTier = want; if (active && PLAN.rankOf(curTier) < PLAN.rankOf(want)) { base = 0; upgraded = true; credit = P.upgradeCreditDays(cfg, curTier, want, cur - t); } }
      }
      const until = P.nextUntil(base, t, days) + credit * 86400000;   // credit: days left of the lower plan, converted by price (0 when it is not an upgrade)
      const ck = ckeyOf(note, tier);
      tx.set(payRef, Object.assign({ uid, orderId: oid, amount, days, plan: note, at: Timestamp.fromMillis(t) }, cid ? { cid, ck } : {}));   // cid: lets a refund give the coupon place back
      // upgradedAt: an upgrade throws away the days left of the lower plan, so a later refund of an EARLIER payment must not take days off the new plan.
      tx.set(subRef, Object.assign({ [field]: Timestamp.fromMillis(until), updatedAt: Timestamp.fromMillis(t) }, newTier ? { tier: newTier } : {}, upgraded ? { upgradedAt: Timestamp.fromMillis(t), upgradeCredit: credit } : {}), { merge: true });
      if (cuRef) {
        const cud = cu && cu.exists ? (cu.data() || {}) : null, d = cp && cp.exists ? (cp.data() || {}) : {}, same = !!(cud && cud.cid === cid);
        const holds = CP.cleanHolds(d.holds, t, uid);
        if (same) tx.set(cuRef, Object.assign({ plans: Object.assign({}, cud.plans, { [ck]: true }) }, cud.plans && cud.plans[ck] ? {} : { prices: Object.assign({}, cud.prices, { [ck]: amount }) }), { merge: true });
        else { tx.set(cuRef, { cid, price: amount, prices: { [ck]: amount }, at: t, plans: { [ck]: true } }); tx.set(cpRef, { used: (Number(d.used) || 0) + 1, holds }, { merge: true }); }
        if (same && Array.isArray(d.holds) && d.holds.length !== holds.length) tx.set(cpRef, { holds }, { merge: true });
      }
      const d = rb && rb.exists ? (rb.data() || {}) : null, ref = d && typeof d.referrerUid === 'string' ? d.referrerUid : '';
      const amt = RC.commissionOf(cfg.refPaise, amount);
      if (ref && ref !== uid && amt > 0 && !(cfg.refMode === 'first' && d.locked)) {
        tx.set(db.collection('commissions').doc(pid), { referrerUid: ref, amount: amt, status: 'ready', at: t, holdUntil: t + cfg.refHoldDays * 86400000, payer: uid });
        tx.set(rbRef, { locked: true }, { merge: true });   // from the first reward on, the friend's code can not be changed
      }
      return { until, fresh: true };
    });
  }

  // What the student would pay, without starting a payment (the price box in the app). body: { plan: 'classes' | 'kid', coupon?: 'CODE' }
  async function quote({ uid, body }) {
    const cfg = P.readConfig(getEnv()), plan = planOf(body), tier = tierIn(body), period = periodIn(body);
    if (!uid) return reply(401, { error: 'Pehle Google se log in karo.' });
    if (!cfg.enabled || !db) return reply(503, { code: 'pay_off', error: 'Payment abhi set nahi hai. Thodi der baad try karo.' });
    const pr = await priceFor(cfg, uid, plan, (body || {}).coupon, false, tier, period);
    if (pr.err) return pr.err;
    return reply(200, { plan, tier, period, list: pr.list, amount: pr.amount, days: pr.days, coupon: pr.kind });
  }

  async function order({ uid, body }) {
    const cfg = P.readConfig(getEnv()), plan = planOf(body), tier = tierIn(body), period = periodIn(body);
    if (!uid) return reply(401, { error: 'Pehle Google se log in karo.' });
    if (!cfg.enabled || !db) return reply(503, { code: 'pay_off', error: 'Payment abhi set nahi hai. Thodi der baad try karo.' });
    const pr = await priceFor(cfg, uid, plan, (body || {}).coupon, true, tier, period);
    if (pr.err) return pr.err;
    const notes = { uid, plan: NOTE[plan], days: String(pr.days) }; if (plan === 'classes') { notes.tier = tier; notes.period = period; } if (pr.cid) notes.coupon = pr.cid;
    const r = await doFetch(RZP, {
      method: 'POST',
      headers: { Authorization: P.basicAuth(cfg.keyId, cfg.keySecret), 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: pr.amount, currency: 'INR', receipt: P.receiptOf(uid, clock()), notes })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.id) {
      console.error('[pay] order failed ' + r.status + ' ' + String((j.error && j.error.description) || '').slice(0, 200));
      if (pr.held) await releaseHold(pr.cid, uid);
      return reply(502, { error: 'Payment shuru nahi ho paya. Thodi der baad dobara try karo.' });
    }
    return reply(200, { orderId: j.id, amount: j.amount, currency: j.currency, keyId: cfg.keyId, days: pr.days, plan, tier, period, coupon: pr.kind });
  }

  async function verify({ uid, body }) {
    const cfg = P.readConfig(getEnv()), b = body || {};
    if (!uid) return reply(401, { error: 'Pehle Google se log in karo.' });
    if (!cfg.enabled || !db) return reply(503, { code: 'pay_off', error: 'Payment abhi set nahi hai. Thodi der baad try karo.' });
    const oid = b.razorpay_order_id, pid = b.razorpay_payment_id, sig = b.razorpay_signature;
    if (!P.ORDER_RE.test(String(oid || '')) || !P.PAYMENT_RE.test(String(pid || '')) || !P.SIG_RE.test(String(sig || ''))) return reply(400, { code: 'bad_request', error: 'Payment ki details galat hain.' });
    if (!P.signatureOk(oid, pid, sig, cfg.keySecret)) return reply(400, { code: 'bad_signature', error: 'Payment check fail hua. Agar paisa kata hai to Jonaki ko contact karo.' });

    // The order itself must be ours (made by this server for this student) and fully paid.
    const L = await lookup(cfg, oid), o = L.o;
    if (!L.ok) { console.error('[pay] order lookup failed ' + L.status); return reply(502, { error: 'Payment abhi confirm nahi ho paya. Dobara try karo.' }); }
    const n = o.notes || {};
    if (n.uid !== uid || (n.plan !== 'videos' && n.plan !== 'kid')) return reply(403, { code: 'not_yours', error: 'Ye payment is account ka nahi hai.' });
    if (o.status !== 'paid') return reply(409, { error: 'Payment abhi confirm nahi hua. Thodi der baad dobara try karo.' });
    const days = parseInt(n.days, 10);
    if (!Number.isFinite(days) || days < 1 || days > 3650) return reply(400, { code: 'bad_request', error: 'Payment ki details galat hain.' });

    const untilMs = (await unlock(cfg, uid, oid, pid, o.amount, days, n.plan, CP.CID_RE.test(String(n.coupon || '')) ? n.coupon : '', tierNote(n.tier))).until;
    return reply(200, { ok: true, until: untilMs });
  }

  // Razorpay calls this itself (no login). The signature over the RAW body is checked first; nothing else is trusted before that.
  // 2xx = done or nothing to do. 4xx/5xx makes Razorpay try again later, so a payment is never lost to a slow server or a failed lookup.
  async function webhook({ raw, signature }) {
    const cfg = P.readConfig(getEnv());
    if (!cfg.enabled || !db || !cfg.webhookSecret) return reply(503, { code: 'pay_off', error: 'Webhook abhi set nahi hai.' });
    if (!P.webhookSigOk(raw, signature, cfg.webhookSecret)) return reply(400, { code: 'bad_signature', error: 'Signature galat hai.' });
    let ev; try { ev = JSON.parse(Buffer.isBuffer(raw) ? raw.toString('utf8') : String(raw)); } catch (e) { ev = null; }
    if (!ev || typeof ev !== 'object') return reply(400, { code: 'bad_request', error: 'Body galat hai.' });
    const name = String(ev.event || ''), pl = ev.payload || {};

    if (name === 'order.paid' || name === 'payment.captured') {
      const pay = (pl.payment && pl.payment.entity) || {}, ord = (pl.order && pl.order.entity) || {};
      const oid = String(pay.order_id || ord.id || ''), pid = String(pay.id || '');
      if (!P.ORDER_RE.test(oid) || !P.PAYMENT_RE.test(pid) || (pay.status && pay.status !== 'captured')) return reply(200, { ignored: name });
      const L = await lookup(cfg, oid), o = L.o;   // the order is read from Razorpay itself: the notes tell whose payment this is
      if (!L.ok) { console.error('[pay] webhook order lookup failed ' + L.status); return reply(502, { error: 'Order abhi nahi mila.' }); }
      const n = o.notes || {};
      if ((n.plan !== 'videos' && n.plan !== 'kid') || typeof n.uid !== 'string' || !n.uid) return reply(200, { ignored: 'not_ours' });
      if (o.status !== 'paid') return reply(409, { error: 'Order abhi paid nahi dikh raha.' });
      const days = parseInt(n.days, 10);
      if (!Number.isFinite(days) || days < 1 || days > 3650) return reply(200, { ignored: 'bad_days' });
      const r = await unlock(cfg, n.uid, oid, pid, o.amount, days, n.plan, CP.CID_RE.test(String(n.coupon || '')) ? n.coupon : '', tierNote(n.tier));
      return reply(200, r.fresh ? { ok: true, did: 'unlocked ' + pid } : { ok: true, already: true });
    }

    if (name === 'refund.processed') {
      const rf = (pl.refund && pl.refund.entity) || {};
      const rid = String(rf.id || ''), pid = String(rf.payment_id || ''), amount = Number(rf.amount);
      if (!P.REFUND_RE.test(rid) || !P.PAYMENT_RE.test(pid) || !Number.isFinite(amount) || amount <= 0) return reply(200, { ignored: name });
      const r = await refund(rid, pid, amount);
      return reply(200, r.revoked ? { ok: true, did: 'refund took back days ' + pid } : { ok: true, skipped: r.skipped || null });
    }
    // A chargeback the shop LOST: the money is gone, so access goes like after a full refund (the dispute id counts once).
    if (name === 'payment.dispute.lost') {
      const dp = (pl.dispute && pl.dispute.entity) || {};
      const did = String(dp.id || ''), pid = String(dp.payment_id || ''), amount = Number(dp.amount);
      if (!P.DISPUTE_RE.test(did) || !P.PAYMENT_RE.test(pid) || !Number.isFinite(amount) || amount <= 0) return reply(200, { ignored: name });
      const r = await refund(did, pid, amount);
      return reply(200, r.revoked ? { ok: true, did: 'dispute lost took back days ' + pid } : { ok: true, skipped: r.skipped || null });
    }
    return reply(200, { ignored: name });   // other events are not used
  }

  // Money was given back. A FULL refund takes back the days that payment gave; a partial refund is only written down (decide by hand).
  // Each refund id counts once, and the days are taken back once, even if Razorpay sends the event again.
  async function refund(rid, pid, amount) {
    const payRef = db.collection('payments').doc(pid);
    return db.runTransaction(async tx => {
      const p = await tx.get(payRef); if (!p.exists) return { skipped: 'unknown_payment' };
      const d = p.data() || {}; if (typeof d.uid !== 'string' || !d.uid) return { skipped: 'no_student' };
      const ids = Array.isArray(d.refundIds) ? d.refundIds : [];
      if (ids.includes(rid)) return { skipped: 'seen' };
      const subRef = db.collection('subscriptions').doc(d.uid), s = await tx.get(subRef);   // every read happens before the first write
      const refunded = (Number(d.refunded) || 0) + amount, full = refunded >= (Number(d.amount) || Infinity) && !d.revoked, t = clock();
      // A full refund also cancels the referral reward of that payment. Not paid out yet: it is voided. Already paid out: the amount becomes the referrer's debt, taken off the next payout.
      const commRef = db.collection('commissions').doc(pid), cm = full ? await tx.get(commRef) : null, cd = cm && cm.exists ? (cm.data() || {}) : null;
      const rrRef = cd && cd.status === 'paid' && typeof cd.referrerUid === 'string' ? db.collection('referrers').doc(cd.referrerUid) : null, rr = rrRef ? await tx.get(rrRef) : null;
      const cuRef = full && typeof d.cid === 'string' && d.cid ? db.collection('couponUsers').doc(d.uid) : null, cpRef = cuRef ? db.collection('coupons').doc(d.cid) : null;
      const cu = cuRef ? await tx.get(cuRef) : null, cp = cpRef ? await tx.get(cpRef) : null;   // reads end here, writes follow
      const upd = { refundIds: ids.concat([rid]).slice(-20), refunded, refundedAt: Timestamp.fromMillis(t) };
      if (full) {
        if (cd && (cd.status === 'ready' || cd.status === 'claimed')) tx.set(commRef, { status: 'void', voidedAt: t }, { merge: true });
        else if (rrRef && rr && rr.exists) { tx.set(commRef, { status: 'void', voidedAt: t, wasPaid: true }, { merge: true }); tx.set(rrRef, { debt: (Number((rr.data() || {}).debt) || 0) + (Math.floor(Number(cd.amount)) || 0) }, { merge: true }); }
        upd.revoked = true;
        const fld = FIELD[d.plan === 'kid' ? 'kid' : 'videos'];   // a payment made before the Kid plan existed has no plan: it was Classes
        // A payment made BEFORE an upgrade already lost its remaining days when the student upgraded: refunding it must not cut the new plan.
        const sd2 = s.exists ? (s.data() || {}) : {}, superseded = fld === 'until' && toMs(sd2.upgradedAt) > 0 && toMs(d.at) < toMs(sd2.upgradedAt);
        if (!superseded) tx.set(subRef, { [fld]: Timestamp.fromMillis(P.afterRefund(s.exists ? toMs(sd2[fld]) : 0, t, Number(d.days) || 0)), updatedAt: Timestamp.fromMillis(t) }, { merge: true });
        else if (Number(sd2.upgradeCredit) > 0) tx.set(subRef, { [fld]: Timestamp.fromMillis(P.afterRefund(toMs(sd2[fld]), t, Number(sd2.upgradeCredit))), upgradeCredit: 0, updatedAt: Timestamp.fromMillis(t) }, { merge: true });   // the lower plan is refunded: the days it was converted into go back too
        // A refunded coupon payment gives its coupon place back (the student stops being one of the coupon people when no coupon payment of his is left).
        if (cu && cu.exists && cp && cp.exists && (cu.data() || {}).cid === d.cid) {
          const plans = Object.assign({}, (cu.data() || {}).plans), prices = Object.assign({}, (cu.data() || {}).prices); const rk = typeof d.ck === 'string' && d.ck ? d.ck : (d.plan === 'kid' ? 'kid' : 'videos'); delete plans[rk]; delete prices[rk];
          if (Object.keys(plans).length) tx.set(cuRef, { plans, prices }, { merge: true });
          else { tx.delete(cuRef); tx.set(cpRef, { used: Math.max(0, (Number((cp.data() || {}).used) || 0) - 1) }, { merge: true }); }
        }
      }
      tx.set(payRef, upd, { merge: true });
      return { revoked: full };
    });
  }

  return { order, quote, verify, webhook };
}

module.exports = { make };
