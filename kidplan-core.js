// kidplan-core.js - the optional FREE TIER of Kid mode (Render env KID_FREE_PLAN=on; default OFF, so nothing changes until you switch it on).
// A Kid account without the Kid plan gets KID_FREE_SECONDS of play per IST day (default 600 = 10 minutes) and only the topics in KID_FREE_MODES
// (default "alpha,abclv,numg" = A se Z, ABC Levels, 123 Games). The Kid plan = subscriptions/<uid>.kidUntil, written by the Razorpay payment (pay-routes.js), and opens every topic with no daily free limit.
// The time is counted on the SERVER (dailyUsage/k_<uid>_<day>, Admin SDK only); the games run in the browser, so the lock itself is shown by public/kidplan.js (a soft paywall: it
// stops an ordinary child, it is not a vault). Admins are never limited. No network and no Express here: tests/kidplan.test.js runs everything against fakes.
'use strict';

function readConfig(env) {
  env = env || {};
  const num = (v, d, lo, hi) => { const x = parseInt(v, 10); return Number.isFinite(x) && x >= lo && x <= hi ? x : d; };
  const raw = env.KID_FREE_MODES == null || String(env.KID_FREE_MODES).trim() === '' ? 'alpha,abclv,numg' : String(env.KID_FREE_MODES);
  const modes = [...new Set(raw.split(',').map(s => s.trim()).filter(s => /^[a-z0-9]{2,12}$/.test(s)))].slice(0, 30);
  return { on: String(env.KID_FREE_PLAN || '').trim().toLowerCase() === 'on', seconds: num(env.KID_FREE_SECONDS, 600, 60, 86400), modes };
}

// { plus, left } for one request: a Kid-plan account (or an admin) is never limited.
function decide({ cfg, plus, admin, used }) {
  if (!cfg || !cfg.on || plus || admin) return { limited: false, left: null };
  return { limited: true, left: Math.max(0, cfg.seconds - (Number(used) || 0)) };
}

module.exports = { readConfig, decide };
