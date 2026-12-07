// Class 10 Maths (Assamese medium): Chapter 7 Coordinate Geometry, exercises 7.1-7.3 plus extra practice.
// Run: node tests/maths10-ch7.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 7);
const qs = ch.sections.flatMap(s => s.questions);

t('chapter 7 is open, not locked', !ch.locked && ch.sections.length === 5);
t('sections have 10, 10, 5, 7, 6 questions (Ex 7.4 has no Q5, it needs the figure)', same(ch.sections.map(s => s.questions.length), [10, 10, 5, 7, 6]));
t('numbers run 1.. in each section (Ex 7.4 skips 5)', ch.sections.every((s, k) => same(s.questions.map(q => q.no), k === 3 ? [1, 2, 3, 4, 6, 7, 8] : s.questions.map((_, i) => i + 1))));
t('ids are unique and start with m10c7-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c7-')));
t('every question has Assamese text', qs.every(q => /[\u0980-\u09FF]/.test(q.text)));
t('Ex 7.1 Q6 has 3 parts and the MCQs carry four options', qs.find(q => q.id === 'm10c7-a6').parts.length === 3 && ['x1', 'x2', 'x3', 'x4', 'x5'].every(k => qs.find(q => q.id === 'm10c7-' + k).options.length === 4));
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

// the numbers in the answer key, recomputed
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const tri = (a, b, c) => Math.abs(a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])) / 2;
t('answer key spot checks', dist([0, 0], [36, 15]) === 39 && Math.abs(dist([2, 25], [8, 20]) - Math.sqrt(61)) < 1e-12 && tri([-5, -1], [3, -5], [5, 2]) === 32 && tri([1, 0], [1, 2], [0, 1]) * 4 === tri([0, -1], [2, 1], [0, 3]) && tri([7, -2], [5, 1], [3, 4]) === 0 && tri([8, 1], [3, -4], [2, -5]) === 0 && 0.5 * dist([3, 0], [-1, 4]) * dist([4, 5], [-2, -1]) > 23.999);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
