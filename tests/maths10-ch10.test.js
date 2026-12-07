// Class 10 Maths (Assamese medium): Chapter 10 Circles, exercises 10.1 and 10.2 plus extra practice.
// Run: node tests/maths10-ch10.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 10);
const qs = ch.sections.flatMap(s => s.questions);

t('chapter 10 is open, not locked', !ch.locked && ch.sections.length === 3);
t('sections have 4, 13, 6 questions', same(ch.sections.map(s => s.questions.length), [4, 13, 6]));
t('numbers run 1.. in each section', ch.sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1))));
t('ids are unique and start with m10c10-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c10-')));
t('every question has Assamese text', qs.every(q => /[\u0980-\u09FF]/.test(q.text)));
t('the MCQs carry four options', ['a3', 'b1', 'b2', 'b3', 'x1', 'x2', 'x3', 'x4', 'x5'].every(k => qs.find(q => q.id === 'm10c10-' + k).options.length === 4));
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

// the numbers in the answer key, recomputed
const near = (a, b) => Math.abs(a - b) < 1e-9;
const x = 7, s = x + 14, area = Math.sqrt(s * x * 8 * 6);
t('answer key spot checks', near(Math.sqrt(625 - 576), 7) && near(Math.sqrt(144 - 25), Math.sqrt(119)) && near(2 * Math.sqrt(25 - 9), 8) && near(Math.sqrt(25 - 16), 3) && near(Math.sqrt(289 - 64), 15) && near(area, 4 * s) && x + 8 === 15 && x + 6 === 13);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
