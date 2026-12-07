// Class 10 Maths (Assamese medium): Chapter 11 Areas Related to Circles, exercises 11.1 and 11.2 plus extra practice.
// Ex 11.2 Q4 and Q9 are left out on purpose (they need the figure), so question numbers follow the textbook and have gaps.
// Run: node tests/maths10-ch11.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 11);
const qs = ch.sections.flatMap(s => s.questions);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

t('chapter 11 is open, not locked', !ch.locked && ch.sections.length === 3);
t('sections have 14, 13, 6 questions', same(ch.sections.map(s => s.questions.length), [14, 13, 6]));
t('question numbers follow the textbook', same(ch.sections[0].questions.map(q => q.no), range(1, 14)) && same(ch.sections[1].questions.map(q => q.no), [1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15]) && same(ch.sections[2].questions.map(q => q.no), range(1, 6)));
t('ids are unique and start with m10c11-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c11-')));
t('every question has Assamese text', qs.every(q => /[\u0980-\u09FF]/.test(q.text)));
t('the MCQs carry four options', ['a14', 'x1', 'x2', 'x3', 'x4', 'x5'].every(k => qs.find(q => q.id === 'm10c11-' + k).options.length === 4));
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

// the numbers in the answer key, recomputed
const pi = 22 / 7, near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
t('answer key spot checks', near(60 / 360 * pi * 36, 132 / 7) && near(0.25 * 3.14 * 100 - 50, 28.5) && near(6 * (60 / 360 * pi * 784 - 1.7 / 4 * 784) * 0.35, 162.68, 0.01) && near(0.5 * pi * 12.5 ** 2 - 84, 161.54, 0.01) && near(196 - 154, 42) && near(2 * 106 * 10 + pi * (1600 - 900), 4320) && near(17320.5 - 0.5 * 3.14 * 10000, 1620.5) && near(42 ** 2 - 9 * pi * 49, 378) && near(0.25 * 3.14 * 800 - 400, 228) && near(0.5 * pi * 98 - (0.25 * pi * 196 - 98), 98));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
