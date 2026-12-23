// pay-core.js - Razorpay payment helpers for Jonaki (pure functions, no Express, no Firebase), so tests/pay.test.js can run them directly.
// One payment unlocks every non-free video for PAY_DAYS days: the server writes subscriptions/<uid>.until, which server.js hasAccess() already reads.
'use strict';
const crypto = require('crypto'), CP = require('./coupon-core');

const ORDER_RE = /^order_[A-Za-z0-9]{6,40}$/;
const PAYMENT_RE = /^pay_[A-Za-z0-9]{6,40}$/;
const SIG_RE = /^[0-9a-f]{64}$/;
const REFUND_RE = /^rfnd_[A-Za-z0-9]{6,40}$/, DISPUTE_RE = /^disp_[A-Za-z0-9]{6,40}$/;

const num = (v, min, max, dflt) => { const n = Number(v); return Number.isFinite(n) && n >= min && n <= max ? n : dflt; };

// Render env: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, PAY_AMOUNT_RUPEES (default 99), PAY_DAYS (default 365), RAZORPAY_WEBHOOK_SECRET (the webhook's own secret, not the Key Secret).
// Two plans: Classes (PAY_AMOUNT_RUPEES; writes subscriptions/<uid>.until) and Kid (PAY_KID_AMOUNT_RUPEES, default = the Classes price; writes subscriptions/<uid>.kidUntil). One does not open the other.
// Secret coupon (see coupon-core.js): COUPON_CODE (min 6 letters/digits; empty = no coupon), COUPON_RUPEES (default 119), COUPON_PROMAX_RUPEES (optional: the coupon price of Pro Max monthly; empty = no coupon on Pro Max), COUPON_MAX (people, default 50), COUPON_GRACE_DAYS (default 7).
// Classes plans (Jonaki Pro / Pro Max / Ultra Pro Max), each monthly (30 days) or yearly (365 days): PAY_PRO_MONTHLY_RUPEES (199), PAY_PRO_YEARLY_RUPEES (1990), PAY_PROMAX_MONTHLY_RUPEES (499), PAY_PROMAX_YEARLY_RUPEES (4990),
// PAY_ULTRA_MONTHLY_RUPEES (999), PAY_ULTRA_YEARLY_RUPEES (9990). Yearly = 10 months' price (about 17% off). The browser only names a tier and a period; the price is decided here.
// Referral (see referral-core.js): REF_AMOUNT_RUPEES (fixed reward for the referrer, default 50, 0 = referral off), REF_MODE (every = on every payment of the friend, first = only the first), REF_HOLD_DAYS (days before a reward can be paid out, default 0).
function readConfig(env) {
  const e = env || {};
  const keyId = String(e.RAZORPAY_KEY_ID || '').trim(), keySecret = String(e.RAZORPAY_KEY_SECRET || '').trim();
  const rupees = num(e.PAY_AMOUNT_RUPEES, 1, 50000, 99);
  return {
    enabled: !!(keyId && keySecret),
    keyId, keySecret,
    webhookSecret: String(e.RAZORPAY_WEBHOOK_SECRET || '').trim(),
    test: /^rzp_test_/.test(keyId),
    amountPaise: Math.round(rupees * 100),
    prices: classPrices(e),
    kidAmountPaise: Math.round(num(e.PAY_KID_AMOUNT_RUPEES, 1, 50000, rupees) * 100),
    days: Math.floor(num(e.PAY_DAYS, 1, 3650, 365)),
    couponCode: (c => c.length >= CP.MIN_LEN ? c : '')(CP.normCode(e.COUPON_CODE)),
    couponPaise: Math.round(num(e.COUPON_RUPEES, 1, 50000, 119) * 100),
    couponPromaxPaise: Math.round(num(e.COUPON_PROMAX_RUPEES, 1, 50000, 0) * 100),   // 0 = the coupon does not work on Pro Max
    couponMax: Math.floor(num(e.COUPON_MAX, 1, 100000, 50)),
    couponGraceDays: Math.floor(num(e.COUPON_GRACE_DAYS, 0, 60, 7)),
    refPaise: Math.round(num(e.REF_AMOUNT_RUPEES, 0, 5000, 50) * 100),
    refMode: /^first$/i.test(String(e.REF_MODE || '').trim()) ? 'first' : 'every',
    refHoldDays: Math.floor(num(e.REF_HOLD_DAYS, 0, 30, 0))
  };
}

const CLASS_TIERS = ['pro', 'promax', 'ultra'], PERIODS = { monthly: 30, yearly: 365 };
const DEFAULT_RUPEES = { pro: { monthly: 199, yearly: 1990 }, promax: { monthly: 499, yearly: 4990 }, ultra: { monthly: 999, yearly: 9990 } };
function classPrices(e) {
  const out = {};
  for (const t of CLASS_TIERS) { out[t] = {}; for (const p of Object.keys(PERIODS)) out[t][p] = Math.round(num(e['PAY_' + t.toUpperCase() + '_' + p.toUpperCase() + '_RUPEES'], 1, 100000, DEFAULT_RUPEES[t][p]) * 100); }
  return out;
}
// What a Classes plan costs: { amountPaise, days } for a known tier and period, otherwise null.
const classPlan = (cfg, tier, period) => (cfg && cfg.prices && cfg.prices[tier] && PERIODS[period]) ? { amountPaise: cfg.prices[tier][period], days: PERIODS[period] } : null;

const basicAuth = (id, secret) => 'Basic ' + Buffer.from(id + ':' + secret).toString('base64');

// Razorpay Checkout signs "<order_id>|<payment_id>" with the Key Secret (HMAC SHA256, hex). Only a real, completed payment has a matching signature.
const signatureOf = (orderId, paymentId, secret) => crypto.createHmac('sha256', secret).update(orderId + '|' + paymentId).digest('hex');

function signatureOk(orderId, paymentId, signature, secret) {
  if (!ORDER_RE.test(orderId || '') || !PAYMENT_RE.test(paymentId || '') || !SIG_RE.test(signature || '') || !secret) return false;
  const a = Buffer.from(signatureOf(orderId, paymentId, secret)), b = Buffer.from(signature);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Razorpay calls the webhook itself and signs the RAW body (exact bytes) with the webhook secret: HMAC SHA256, hex, header X-Razorpay-Signature.
function webhookSigOk(raw, signature, secret) {
  if (!secret || !SIG_RE.test(String(signature || ''))) return false;
  const body = Buffer.isBuffer(raw) ? raw : (typeof raw === 'string' ? Buffer.from(raw, 'utf8') : null);
  if (!body || !body.length) return false;   // an empty body is never a Razorpay event
  const a = Buffer.from(crypto.createHmac('sha256', secret).update(body).digest('hex')), b = Buffer.from(String(signature));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// A new payment adds days on top of any time the student still has, so paying early never loses days.
const nextUntil = (currentMs, nowMs, days) => Math.max(Number(currentMs) || 0, nowMs) + days * 86400000;

// A full refund takes back the days that payment gave: never below now, and an ended subscription is left alone.
const afterRefund = (currentMs, nowMs, days) => { const cur = Number(currentMs) || 0; return cur <= nowMs ? cur : Math.max(nowMs, cur - days * 86400000); };

// Upgrading (Pro -> Pro Max / Ultra) starts the new plan today. The days left of the lower plan are not lost: they come back as days of the new plan, in proportion to the
// MONTHLY price per day of the two plans (Pro Rs 199 -> Ultra Rs 999: a Pro day is worth about a fifth of an Ultra day). At most one year is credited.
const upgradeCreditDays = (cfg, fromTier, toTier, remainingMs) => {
  const a = classPlan(cfg, fromTier, 'monthly'), b = classPlan(cfg, toTier, 'monthly'), left = Math.floor((Number(remainingMs) || 0) / 86400000);
  if (!a || !b || !(b.amountPaise > 0) || left < 1) return 0;
  return Math.min(365, Math.max(0, Math.floor(left * (a.amountPaise / a.days) / (b.amountPaise / b.days))));
};

// Razorpay receipt: at most 40 characters.
const receiptOf = (uid, nowMs) => ('o_' + String(uid || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 14) + '_' + nowMs.toString(36)).slice(0, 40);

module.exports = { CLASS_TIERS, PERIODS, classPlan, ORDER_RE, PAYMENT_RE, SIG_RE, REFUND_RE, DISPUTE_RE, readConfig, basicAuth, signatureOf, signatureOk, webhookSigOk, nextUntil, afterRefund, upgradeCreditDays, receiptOf };
