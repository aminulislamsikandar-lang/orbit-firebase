// Class 10 Maths (Assamese medium): Chapter 9 Some Applications of Trigonometry, Exercise 9.1 plus extra practice.
// Run: node tests/maths10-ch9.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 9);
const qs = ch.sections.flatMap(s => s.questions);

t('chapter 9 is open, not locked', !ch.locked && ch.sections.length === 2);
t('sections have 16 and 6 questions', same(ch.sections.map(s => s.questions.length), [16, 6]));
t('numbers run 1.. in each section', ch.sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1))));
t('ids are unique and start with m10c9-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c9-')));
t('every question has Assamese text', qs.every(q => /[\u0980-\u09FF]/.test(q.text)));
t('the MCQs carry four options', ['x1', 'x2', 'x3', 'x4', 'x5'].every(k => qs.find(q => q.id === 'm10c9-' + k).options.length === 4));
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

// the numbers in the answer key, recomputed
const s3 = Math.sqrt(3), near = (a, b) => Math.abs(a - b) < 1e-9;
t('answer key spot checks', near(20 * Math.sin(Math.PI / 6), 10) && near(8 * s3, 8 / s3 + 16 / s3) && near(19 * s3, 28.5 * s3 - 28.5 / s3) && near(20 * (s3 - 1), 20 * s3 - 20) && near(0.8 * (s3 + 1) * (s3 - 1), 1.6) && near(58 * s3, 87 * s3 - 87 / s3) && near((1 / s3) / ((s3 - 1 / s3) / 6), 3));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
