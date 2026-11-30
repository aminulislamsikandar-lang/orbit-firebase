// public/chmenu-core.js - the pure helpers of the chapter menu's Test: build a mixed test from approved quiz questions, shuffle the options, score it.
// Run: node tests/chmenu.test.js
const K = require('../public/chmenu-core.js');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const mk = (n, levels) => Array.from({ length: n }, (_, i) => ({ q: 'Question number ' + i + ' of the chapter', o: ['A' + i, 'B' + i, 'C' + i, 'D' + i], a: i % 4, e: 'Reason ' + i, l: levels[i % levels.length] }));
const right = (q, pool) => { const src = pool.find(p => p.q === q.q); return q.o[q.a] === src.o[src.a]; };

t('limits: up to 10 questions, at least 5, 60 s per question, pass at 60%', K.MAX_Q === 10 && K.MIN_Q === 5 && K.SECS_PER_Q === 60 && K.PASS === 60 && K.secsFor(10) === 600 && K.secsFor(7) === 420);
const pool = mk(15, ['easy', 'medium', 'hard']);
let qs = K.build(pool, 10, K.rngFrom(1));
t('a test has 10 questions, every question only once, all from the pool', qs.length === 10 && new Set(qs.map(q => q.q)).size === 10 && qs.every(q => pool.some(p => p.q === q.q)));
t('the right answer follows the options when they are shuffled (every question)', qs.every(q => right(q, pool)) && qs.every(q => q.a >= 0 && q.a <= 3 && q.o.length === 4 && new Set(q.o).size === 4));
const lv = qs.reduce((m, q) => { m[q.l] = (m[q.l] || 0) + 1; return m; }, {});
t('the levels are mixed: with 5 of each level in the pool, 10 questions have 3 / 3 / 4 split (never all one level)', ['easy', 'medium', 'hard'].every(l => lv[l] >= 3 && lv[l] <= 4), JSON.stringify(lv));
t('the same seed gives the same test, another seed another order', JSON.stringify(K.build(pool, 10, K.rngFrom(1))) === JSON.stringify(qs) && JSON.stringify(K.build(pool, 10, K.rngFrom(2))) !== JSON.stringify(qs));
t('the options really get mixed over many tests (the right answer is not always the same letter)', new Set(Array.from({ length: 30 }, (_, s) => K.build(pool, 10, K.rngFrom(100 + s))[0].a)).size >= 3);
const small = K.build(mk(6, ['easy']), 10, K.rngFrom(3));
t('a small pool gives all it has (6), a pool of one level still works', small.length === 6 && small.every(q => q.l === 'easy'));
t('asking for more than 10 never gives more than 10; asking for 0 or nothing gives none', K.build(mk(30, ['easy', 'hard']), 99, K.rngFrom(4)).length === 10 && K.build(pool, 0, K.rngFrom(5)).length === 0 && K.build([], 10, K.rngFrom(5)).length === 0 && K.build(undefined, 10, K.rngFrom(5)).length === 0);
t('the same question twice in the pool is used once', K.build([...mk(6, ['easy']), ...mk(6, ['easy'])], 10, K.rngFrom(6)).length === 6);
t('questions without a known level are still used (after the known ones)', K.build([...mk(3, ['easy']), { q: 'No level question here', o: ['a', 'b', 'c', 'd'], a: 1, e: 'x' }, ...mk(2, ['hard']).map((x, i) => Object.assign(x, { q: 'Other hard question ' + i }))], 10, K.rngFrom(7)).length === 6);
const all = qs.map(q => q.a);
t('score: all right = 100%, nothing picked = 0% (skipped counts wrong), half right = 50%', K.score(qs, all).pct === 100 && K.score(qs, []).pct === 0 && K.score(qs, qs.map(() => null)).right === 0 && K.score(qs, qs.map((q, i) => (i < 5 ? q.a : (q.a + 1) % 4))).pct === 50);
t('score lists the wrong or skipped questions by number', JSON.stringify(K.score(qs, qs.map((q, i) => (i % 2 ? q.a : null))).wrong) === JSON.stringify([0, 2, 4, 6, 8]) && K.score([], []).pct === 0);
t('verdict: 80+ very good, 60+ fine, below 60 read the chapter again', /badhiya/.test(K.verdict(80)) && /Achha/.test(K.verdict(60)) && /dobara padho/.test(K.verdict(59)));
t('time text: mm:ss, never negative', K.fmt(600) === '10:00' && K.fmt(65) === '01:05' && K.fmt(0) === '00:00' && K.fmt(-5) === '00:00');
console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
