// referral-core.js - pure helpers for the referral system (no Express, no Firebase), so tests/referral.test.js can run them directly.
// A student shares a referral code; when the friend pays, the referrer earns a FIXED amount (REF_AMOUNT_RUPEES, default Rs 50) written as commissions/<payment id>.
// The referrer later asks for a payout code (6 digits, valid 24 hours); the owner pays by UPI and marks it paid. Everything is server-side: no client rule gives access to these collections.
'use strict';
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // no 0 O 1 I: easy to read out loud and to type
const CODE_RE = /^[A-HJ-NP-Z2-9]{8}$/;
const CLAIM_RE = /^[0-9]{6}$/;
const UPI_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,255}@[a-zA-Z][a-zA-Z0-9.-]{1,63}$/;
const CLAIM_MS = 24 * 3600 * 1000;      // a payout code is valid for 24 hours
const MAX_CLAIM = 100;                  // commissions in one payout

const normCode = v => String(v == null ? '' : v).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
const upiOk = v => typeof v === 'string' && v.length <= 320 && UPI_RE.test(v);
const newCode = rnd => { let s = ''; for (let i = 0; i < 8; i++) s += ALPHA[rnd(ALPHA.length)]; return s; };
const newClaimCode = rnd => String(rnd(1000000)).padStart(6, '0');

// The reward is fixed, but can never be more than 60% of what the friend paid (so a wrong setting can not make the owner lose money).
const commissionOf = (refPaise, paidPaise) => Math.max(0, Math.min(Math.floor(Number(refPaise) || 0), Math.floor((Number(paidPaise) || 0) * 0.6)));

// What the owner must pay now: the ready total, minus money already paid out for payments that were refunded later (debt).
function netOf(grossPaise, debtPaise) {
  const gross = Math.max(0, Math.floor(Number(grossPaise) || 0)), debt = Math.max(0, Math.floor(Number(debtPaise) || 0));
  const debtApplied = Math.min(gross, debt);
  return { gross, debtApplied, net: gross - debtApplied };
}

// Counts for the referrer's screen. Money in paise. Nothing about the friends (no name, no email, no id).
function statsOf(list, nowMs) {
  const s = { friends: 0, ready: 0, hold: 0, claimed: 0, paid: 0, readyN: 0 };
  for (const c of list || []) {
    const a = Math.floor(Number(c && c.amount) || 0), st = c && c.status;
    if (st === 'void') continue;
    s.friends++;
    if (st === 'ready') { if ((Number(c.holdUntil) || 0) <= nowMs) { s.ready += a; s.readyN++; } else s.hold += a; }
    else if (st === 'claimed') s.claimed += a;
    else if (st === 'paid') s.paid += a;
  }
  return s;
}

const rupees = paise => { const r = (Number(paise) || 0) / 100; return Number.isInteger(r) ? String(r) : r.toFixed(2); };

module.exports = { ALPHA, CODE_RE, CLAIM_RE, UPI_RE, CLAIM_MS, MAX_CLAIM, normCode, upiOk, newCode, newClaimCode, commissionOf, netOf, statsOf, rupees };
