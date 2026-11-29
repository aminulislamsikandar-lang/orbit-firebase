// coupon-core.js - pure helpers for the secret coupon (no Express, no Firebase), so tests can run them directly.
// One secret code (Render env COUPON_CODE) gives a lower price (COUPON_RUPEES, e.g. 119) to the first COUPON_MAX people (e.g. 50).
// A person who used it keeps the coupon price on every renewal as long as he renews without a gap (COUPON_GRACE_DAYS); after a gap the price goes back to the list price.
// State (written by the server only): coupons/<id> { used, holds: [{ u, e }] } - the number of people so far and the slots held for people who are paying right now;
//                                      couponUsers/<uid> { cid, price, at, plans: { videos, kid } } - who used it, and on which plan(s).
'use strict';
const crypto = require('crypto');

const HOLD_MS = 60 * 60 * 1000;   // a slot is kept for one hour while the person pays
const MIN_LEN = 6;                // a secret shorter than this is not accepted (too easy to guess)

const normCode = v => String(v == null ? '' : v).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 40);
const sha = s => crypto.createHash('sha256').update(String(s)).digest();
// The typed code and the secret are compared through their hashes, so the comparison time tells nothing.
const codeOk = (typed, secret) => !!secret && secret.length >= MIN_LEN && !!typed && crypto.timingSafeEqual(sha(normCode(typed)), sha(normCode(secret)));
// The document id is a hash: the code itself is never written anywhere.
const idOf = secret => 'c_' + sha(normCode(secret)).toString('hex').slice(0, 16);
const CID_RE = /^c_[0-9a-f]{16}$/;

// Slots held for other people who are paying now (expired holds and the person's own hold are dropped).
const cleanHolds = (holds, nowMs, uid) => (Array.isArray(holds) ? holds : []).filter(h => h && typeof h.u === 'string' && h.u !== uid && Number(h.e) > nowMs).slice(0, 500);
// Renewing without a gap: the plan is still running, or ended not longer ago than the grace.
const continues = (untilMs, nowMs, graceDays) => (Number(untilMs) || 0) > 0 && nowMs <= Number(untilMs) + Math.max(0, graceDays || 0) * 86400000;

module.exports = { HOLD_MS, MIN_LEN, CID_RE, normCode, codeOk, idOf, cleanHolds, continues };
