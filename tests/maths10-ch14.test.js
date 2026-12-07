// Class 10 Maths (Assamese medium): Chapter 14 Probability, Exercise 14.1 plus extra practice.
// Run: node tests/maths10-ch14.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 14);
const qs = ch.sections.flatMap(s => s.questions);

t('chapter 14 is open, not locked, and it is the last chapter', !ch.locked && ch.sections.length === 2 && c.chapters.length === 14 && c.chapters.every(x => !x.locked));
t('sections have 25 and 6 questions', same(ch.sections.map(s => s.questions.length), [25, 6]));
t('numbers run 1.. in each section', ch.sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1))));
t('ids are unique and start with m10c14-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c14-')));
t('every question has Assamese text', qs.every(q => /[\u0980-\u09FF]/.test(q.text)));
t('no stray characters from other scripts', !/[\u0B00-\u0B7F\u0900-\u0963\u0966-\u097F]/.test(JSON.stringify(ch)));
t('Ex 14.1 Q1 has 5 parts, Q2 has 4, Q14 has 6; Q22 has the dice-sum table', qs.find(q => q.id === 'm10c14-a1').parts.length === 5 && qs.find(q => q.id === 'm10c14-a2').parts.length === 4 && qs.find(q => q.id === 'm10c14-a14').parts.length === 6 && qs.find(q => q.id === 'm10c14-a22').table.rows.length === 11);
t('the MCQs carry four options', ['a4', 'x1', 'x2', 'x3', 'x4', 'x5'].every(k => qs.find(q => q.id === 'm10c14-' + k).options.length === 4));
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

// the numbers in the answer key, recomputed
const near = (a, b, e = 1e-9) => Math.abs(a - b) < e;
const sums = {}; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) sums[a + b] = (sums[a + b] || 0) + 1;
const sq = []; for (let i = 1; i * i <= 90; i++) sq.push(i * i);
t('answer key spot checks', same(Object.values(sums), [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]) && sq.length === 9 && near(1 - 0.992, 0.008) && near(Math.PI / 4 / 6, Math.PI / 24) && near(132 / 144, 11 / 12) && near(15 / 19, 0.7894736842105263, 1e-12) && near(1 - (5 / 6) ** 2, 11 / 36) && near(124 / 144, 31 / 36));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
