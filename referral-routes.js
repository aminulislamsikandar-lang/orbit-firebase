// referral-routes.js - the referral routes. Each handler returns { status, body }; server.js turns that into the HTTP answer (the login check already ran).
// Collections (written by the server only; Firestore rules give a browser no access, so nothing here can be changed from outside):
//   referrers/<uid>        { code, name, upi, debt, paidTotal, claim }     the student's own referral code, UPI ID and the active payout claim
//   referralCodes/<CODE>   { uid }                                          code -> student
//   referredBy/<uid>       { referrerUid, code, locked }                    the code this student applied (locked after the first reward)
//   commissions/<payment>  { referrerUid, amount, status, holdUntil, ... }  written by pay-routes.js when the friend pays; status ready | claimed | paid | void
//   claimCodes/<123456>    { uid, expires }                                 a payout code, valid 24 hours
//   payouts/<id>           { uid, net, upi, by, at }                        what the owner paid
// Dependencies are passed in, so tests/referral.test.js can run these with a fake database.
'use strict';
const crypto = require('crypto');
const P = require('./pay-core'), RC = require('./referral-core');

const reply = (status, body) => ({ status, body });
const off = () => reply(503, { code: 'ref_off', error: 'Referral abhi set nahi hai. Thodi der baad try karo.' });

function make({ db, Timestamp, env, now, randomInt }) {
  const clock = now || Date.now, getEnv = () => env || process.env, rnd = randomInt || (n => crypto.randomInt(n));
  const ts = ms => Timestamp ? Timestamp.fromMillis(ms) : ms;
  const cfg = () => P.readConfig(getEnv());
  const live = () => !!db && cfg().refPaise > 0;
  const col = (n, id) => db.collection(n).doc(id);
  const msOf = v => (v && typeof v.toMillis === 'function') ? v.toMillis() : (Number(v) || 0);

  // The student's referrer record, made on first use (with a fresh unique code).
  async function ensure(uid, name) {
    const rRef = col('referrers', uid);
    for (let i = 0; i < 8; i++) {
      const code = RC.newCode(rnd);
      const out = await db.runTransaction(async tx => {
        const r = await tx.get(rRef); if (r.exists) return { doc: r.data() };
        const c = await tx.get(col('referralCodes', code)); if (c.exists) return null;   // taken: try another
        const doc = { code, name: String(name || '').slice(0, 60), upi: '', debt: 0, paidTotal: 0, claim: null, at: clock() };
        tx.set(col('referralCodes', code), { uid });
        tx.set(rRef, doc);
        return { doc };
      });
      if (out) return out.doc;
    }
    throw new Error('no free referral code');
  }

  const myCommissions = async uid => (await db.collection('commissions').where('referrerUid', '==', uid).limit(500).get()).docs.map(d => d.data());

  async function me({ uid, name, admin }) {
    if (!uid) return reply(401, { error: 'Pehle Google se log in karo.' });
    if (!live()) return off();
    const c = cfg(), r = await ensure(uid, name), list = await myCommissions(uid), st = RC.statsOf(list, clock());
    const rb = await col('referredBy', uid).get(), rbd = rb.exists ? (rb.data() || {}) : null;
    const cl = r.claim && msOf(r.claim.expires) > clock() ? { code: r.claim.code, expires: msOf(r.claim.expires), net: r.claim.net } : null;
    return reply(200, {
      code: r.code, upi: r.upi || '', per: c.refPaise, friends: st.friends, ready: st.ready, hold: st.hold, claimed: st.claimed, paid: Number(r.paidTotal) || 0,
      debt: Number(r.debt) || 0, claim: cl, admin: !!admin, applied: rbd ? { code: rbd.code, locked: !!rbd.locked } : null, holdDays: c.refHoldDays, mode: c.refMode
    });
  }

  // Cancel the active claim (money goes back to "ready"): used when the UPI ID changes. Reads first, writes after.
  async function dropClaim(tx, rRef, r) {
    const cl = r.claim; if (!cl) return;
    const cs = await Promise.all((cl.ids || []).map(id => tx.get(col('commissions', id))));
    cs.forEach((c, i) => { if (c.exists && c.data().status === 'claimed') tx.set(col('commissions', cl.ids[i]), { status: 'ready', claimCode: null }, { merge: true }); });
    tx.set(rRef, { claim: null }, { merge: true });
    tx.delete(col('claimCodes', cl.code));
  }

  async function upi({ uid, name, body }) {
    if (!uid) return reply(401, { error: 'Pehle Google se log in karo.' });
    if (!live()) return off();
    const v = String((body || {}).upi || '').trim();
    if (!RC.upiOk(v)) return reply(400, { code: 'bad_upi', error: 'UPI ID sahi nahi hai. Jaise: naam@oksbi' });
    await ensure(uid, name);
    const rRef = col('referrers', uid);
    await db.runTransaction(async tx => {
      const r = await tx.get(rRef), d = r.data() || {};
      if (d.upi === v) return;
      if (d.claim) await dropClaim(tx, rRef, d);   // a payout code made for the old UPI ID is cancelled: the code must always match the ID the owner pays
      tx.set(rRef, { upi: v }, { merge: true });
    });
    return reply(200, { ok: true, upi: v });
  }

  // The friend types (or opens a link with) a referral code. It can be changed until the friend's first reward is made.
  async function apply({ uid, body }) {
    if (!uid) return reply(401, { error: 'Pehle Google se log in karo.' });
    if (!live()) return off();
    const code = RC.normCode((body || {}).code);
    if (!RC.CODE_RE.test(code)) return reply(400, { code: 'bad_code', error: 'Referral code sahi nahi hai (8 akshar).' });
    const owner = await col('referralCodes', code).get();
    if (!owner.exists || typeof (owner.data() || {}).uid !== 'string') return reply(404, { code: 'bad_code', error: 'Ye referral code nahi mila. Dobara check karo.' });
    const ref = owner.data().uid;
    if (ref === uid) return reply(400, { code: 'self', error: 'Apna hi code nahi chalega. Dost ka code daalo.' });
    const rbRef = col('referredBy', uid);
    const out = await db.runTransaction(async tx => {
      const rb = await tx.get(rbRef), d = rb.exists ? (rb.data() || {}) : {};
      if (d.locked && d.referrerUid !== ref) return 'locked';
      if (!d.locked) tx.set(rbRef, { referrerUid: ref, code, at: clock() }, { merge: true });
      return 'ok';
    });
    if (out === 'locked') return reply(409, { code: 'locked', error: 'Pehle payment ke baad referral code badal nahi sakta.' });
    return reply(200, { ok: true, code });
  }

  const pick = () => RC.newClaimCode(rnd);
  // "Paisa maango": freezes what is ready into one payout and gives a 6-digit code (24 hours). The student sends that code to the owner.
  async function claim({ uid, name }) {
    if (!uid) return reply(401, { error: 'Pehle Google se log in karo.' });
    if (!live()) return off();
    await ensure(uid, name);
    const rRef = col('referrers', uid);
    for (let i = 0; i < 6; i++) {
      const cand = pick(), now = clock();
      const out = await db.runTransaction(async tx => {
        const r = await tx.get(rRef), d = r.data() || {};
        if (!d.upi) return { err: reply(409, { code: 'no_upi', error: 'Pehle apni UPI ID save karo.' }) };
        if (d.claim && msOf(d.claim.expires) > now) return { claim: d.claim };   // the same code again, nothing changes
        // everything that can be paid: the ready ones, plus those of an expired claim (they are still "claimed")
        const ready = (await tx.get(db.collection('commissions').where('referrerUid', '==', uid).where('status', '==', 'ready').limit(RC.MAX_CLAIM))).docs;
        const old = d.claim ? await Promise.all((d.claim.ids || []).map(id => tx.get(col('commissions', id)))) : [];
        const taken = await tx.get(col('claimCodes', cand));
        if (taken.exists && msOf((taken.data() || {}).expires) > now && (taken.data() || {}).uid !== uid) return null;   // code in use by someone else: try another
        const items = [];
        ready.forEach(x => { const c = x.data(); if ((Number(c.holdUntil) || 0) <= now) items.push({ id: x.id, amount: Math.floor(Number(c.amount) || 0) }); });
        old.forEach((x, k) => { const c = x.exists ? x.data() : null; if (c && c.status === 'claimed' && !items.some(y => y.id === d.claim.ids[k])) items.push({ id: d.claim.ids[k], amount: Math.floor(Number(c.amount) || 0) }); });
        const use = items.slice(0, RC.MAX_CLAIM), gross = use.reduce((a, b) => a + b.amount, 0), n = RC.netOf(gross, d.debt);
        if (!use.length || gross <= 0) return { err: reply(409, { code: 'nothing', error: 'Abhi payout ke liye koi taiyar paisa nahi hai.' }) };
        if (n.net <= 0) return { err: reply(409, { code: 'debt', error: 'Abhi ka paisa purane refund ke adjust me chala jaata hai. Agle referral ke baad try karo.' }) };
        if (d.claim) tx.delete(col('claimCodes', d.claim.code));
        use.forEach(u => tx.set(col('commissions', u.id), { status: 'claimed', claimCode: cand }, { merge: true }));
        const cl = { code: cand, expires: now + RC.CLAIM_MS, ids: use.map(u => u.id), gross: n.gross, debtApplied: n.debtApplied, net: n.net };
        tx.set(col('claimCodes', cand), { uid, expires: cl.expires });
        tx.set(rRef, { claim: cl }, { merge: true });
        return { claim: cl };
      });
      if (out === null) continue;
      if (out.err) return out.err;
      return reply(200, { ok: true, code: out.claim.code, expires: msOf(out.claim.expires), net: out.claim.net });
    }
    return reply(503, { error: 'Code abhi nahi ban paya. Dobara try karo.' });
  }

  // What the owner sees for a payout code: who, which UPI ID, how much. The amount is worked out again from the live data (a refund since the code was made lowers it).
  async function review(tx, code) {
    const cc = await tx.get(col('claimCodes', code));
    if (!cc.exists || msOf((cc.data() || {}).expires) <= clock()) return { err: reply(404, { code: 'bad_claim', error: 'Ye code sahi nahi hai ya expire ho gaya. Student se naya code maango.' }) };
    const uid = cc.data().uid, r = await tx.get(col('referrers', uid)), d = r.exists ? (r.data() || {}) : null;
    if (!d || !d.claim || d.claim.code !== code) return { err: reply(404, { code: 'bad_claim', error: 'Ye code pehle hi use ho chuka hai.' }) };
    const cs = await Promise.all(d.claim.ids.map(id => tx.get(col('commissions', id))));
    const live_ = [];
    cs.forEach((c, i) => { const x = c.exists ? c.data() : null; if (x && x.status === 'claimed' && x.claimCode === code) live_.push({ id: d.claim.ids[i], amount: Math.floor(Number(x.amount) || 0) }); });
    const gross = live_.reduce((a, b) => a + b.amount, 0), n = RC.netOf(gross, d.debt);
    return { uid, d, live: live_, gross, net: n.net, debtApplied: n.debtApplied };
  }

  async function adminLookup({ admin, body }) {
    if (!admin) return reply(403, { error: 'Sirf admin.' });
    if (!live()) return off();
    const code = String((body || {}).code || '').replace(/\D/g, '');
    if (!RC.CLAIM_RE.test(code)) return reply(400, { code: 'bad_claim', error: 'Payout code 6 ank ka hota hai.' });
    const v = await db.runTransaction(tx => review(tx, code));
    if (v.err) return v.err;
    return reply(200, { name: v.d.name || '', upi: v.d.upi || '', net: v.net, count: v.live.length, debtApplied: v.debtApplied, expires: msOf(v.d.claim.expires) });
  }

  // The owner paid by UPI and presses "Paid": the commissions become paid and the code stops working. `net` (paise) is what the owner saw: if a refund changed it since, nothing is written.
  async function adminPaid({ uid, admin, body }) {
    if (!admin) return reply(403, { error: 'Sirf admin.' });
    if (!live()) return off();
    const b = body || {}, code = String(b.code || '').replace(/\D/g, ''), seen = Math.floor(Number(b.net));
    if (!RC.CLAIM_RE.test(code) || !Number.isFinite(seen)) return reply(400, { code: 'bad_claim', error: 'Payout code ya amount galat hai.' });
    const out = await db.runTransaction(async tx => {
      const v = await review(tx, code); if (v.err) return v;
      if (v.net !== seen) return { err: reply(409, { code: 'changed', error: 'Amount badal gaya (refund hua). Code dobara dekho.' }) };
      if (v.net <= 0) return { err: reply(409, { code: 'zero', error: 'Ab dene ke liye kuch nahi bacha.' }) };
      v.live.forEach(c => tx.set(col('commissions', c.id), { status: 'paid', paidAt: clock(), claimCode: null }, { merge: true }));
      const id = 'p_' + clock().toString(36) + '_' + code;
      tx.set(col('payouts', id), { uid: v.uid, net: v.net, upi: v.d.upi || '', by: uid || '', at: clock(), count: v.live.length });
      tx.set(col('referrers', v.uid), { claim: null, debt: Math.max(0, (Number(v.d.debt) || 0) - v.debtApplied), paidTotal: (Number(v.d.paidTotal) || 0) + v.net }, { merge: true });
      tx.delete(col('claimCodes', code));
      return { ok: true, net: v.net };
    });
    if (out.err) return out.err;
    return reply(200, { ok: true, net: out.net });
  }

  return { me, upi, apply, claim, adminLookup, adminPaid };
}

module.exports = { make };
