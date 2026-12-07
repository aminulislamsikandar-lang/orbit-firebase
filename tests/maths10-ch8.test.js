// Class 10 Maths (Assamese medium): Chapter 8 Introduction to Trigonometry, exercises 8.1-8.4 plus extra practice.
// Run: node tests/maths10-ch8.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 8);
const qs = ch.sections.flatMap(s => s.questions);

t('chapter 8 is open, not locked', !ch.locked && ch.sections.length === 5);
t('sections have 11, 4, 7, 4, 6 questions', same(ch.sections.map(s => s.questions.length), [11, 4, 7, 4, 6]));
t('numbers run 1.. in each section', ch.sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1))));
t('ids are unique and start with m10c8-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c8-')));
t('every question has Assamese text', qs.every(q => /[\u0980-\u09FF]/.test(q.text)));
t('Ex 8.4 Q4 has 10 identities, Ex 8.2 Q1 has 5 parts, Ex 8.1 Q11 has 5 parts', qs.find(q => q.id === 'm10c8-d4').parts.length === 10 && qs.find(q => q.id === 'm10c8-b1').parts.length === 5 && qs.find(q => q.id === 'm10c8-a11').parts.length === 5);
t('the MCQs carry four options', ['x1', 'x2', 'x3', 'x4', 'x5'].every(k => qs.find(q => q.id === 'm10c8-' + k).options.length === 4));
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

// the numbers in the answer key, recomputed
const r = d => d * Math.PI / 180, sin = d => Math.sin(r(d)), cos = d => Math.cos(r(d)), tan = d => Math.tan(r(d));
const near = (a, b) => Math.abs(a - b) < 1e-9;
t('answer key spot checks', near(cos(45) / (1 / cos(30) + 1 / sin(30)), (3 * Math.sqrt(2) - Math.sqrt(6)) / 8) && near((sin(30) + tan(45) - 1 / sin(60)) / (1 / cos(30) + cos(60) + 1 / tan(45)), (43 - 24 * Math.sqrt(3)) / 11) && near((5 * cos(60) ** 2 + 4 / cos(30) ** 2 - tan(45) ** 2) / (sin(30) ** 2 + cos(30) ** 2), 67 / 12) && near(tan(72), 1 / tan(90 - 72)) && near(1 / cos(88), 1 / sin(2)) && Math.hypot(24, 7) === 25);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
