// public/chmenu-core.js - pure helpers of the chapter menu's Test (public/chmenu.js): build a mixed test from a chapter's approved quiz questions, shuffle the options, score it.
// No DOM, no network, no AI: the questions are the ones the admin approved (Firestore `quizzes`), the same ones the Chapter quiz plays.
// The browser loads it as window.CHMENU_CORE; tests load it with require().
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CHMENU_CORE = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  const MAX_Q = 10, MIN_Q = 5, SECS_PER_Q = 60, PASS = 60;
  const LEVELS = ['easy', 'medium', 'hard'];
  function hash(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return h >>> 0; }
  function rngFrom(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(arr, rng) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // the same question with its 4 options in a new order; `a` follows the right option
  function mixOptions(it, rng) { const idx = shuffle([0, 1, 2, 3], rng); return { q: it.q, o: idx.map(i => it.o[i]), a: idx.indexOf(it.a), e: it.e, l: it.l }; }
  // n questions from the pool, the levels spread as evenly as the pool allows (easy, medium, hard, easy ...), every question once
  function build(pool, n, rng) {
    const seen = new Set(), items = [];
    (pool || []).forEach(it => { const k = String(it.q).trim().toLowerCase(); if (!seen.has(k)) { seen.add(k); items.push(it); } });
    const want = Math.max(0, Math.min(n | 0, MAX_Q, items.length));
    const by = {}; LEVELS.forEach(l => { by[l] = shuffle(items.filter(it => it.l === l), rng); });
    const rest = shuffle(items.filter(it => !LEVELS.includes(it.l)), rng);
    const out = [];
    while (out.length < want) {
      let moved = false;
      for (const l of LEVELS) { if (out.length < want && by[l].length) { out.push(by[l].shift()); moved = true; } }
      if (!moved) { if (!rest.length) break; out.push(rest.shift()); }
    }
    return shuffle(out, rng).map(it => mixOptions(it, rng));
  }
  const secsFor = n => Math.max(1, n | 0) * SECS_PER_Q;
  // ans[i] = the picked option (0..3) or null/undefined (skipped = wrong)
  function score(qs, ans) {
    const total = qs.length; let right = 0; const wrong = [];
    qs.forEach((q, i) => { if (ans && ans[i] === q.a) right++; else wrong.push(i); });
    return { right, total, pct: total ? Math.round(right * 100 / total) : 0, wrong };
  }
  const verdict = pct => (pct >= 80 ? 'Bahut badhiya!' : pct >= PASS ? 'Achha, thoda aur practice karo.' : 'Chapter dobara padho, phir test do.');
  const fmt = s => { s = Math.max(0, s | 0); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  return { MAX_Q, MIN_Q, SECS_PER_Q, PASS, LEVELS, hash, rngFrom, shuffle, mixOptions, build, secsFor, score, verdict, fmt };
});
