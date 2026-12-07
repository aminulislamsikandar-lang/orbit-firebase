// Class 10 Maths (Assamese medium): Chapter 12 Surface Areas and Volumes, exercises 12.1 to 12.3 plus extra practice.
// Run: node tests/maths10-ch12.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 12);
const qs = ch.sections.flatMap(s => s.questions);

t('chapter 12 is open, not locked', !ch.locked && ch.sections.length === 4);
t('sections have 9, 8, 9, 6 questions', same(ch.sections.map(s => s.questions.length), [9, 8, 9, 6]));
t('numbers run 1.. in each section', ch.sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1))));
t('ids are unique and start with m10c12-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c12-')));
t('every question has Assamese text', qs.every(q => /[\u0980-\u09FF]/.test(q.text)));
t('the MCQs carry four options', ['x1', 'x2', 'x3', 'x4', 'x5'].every(k => qs.find(q => q.id === 'm10c12-' + k).options.length === 4));
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

// the numbers in the answer key, recomputed
const pi = 22 / 7, near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
t('answer key spot checks', 2 * (32 + 16 + 32) === 160 && near(2 * pi * 49 + 2 * pi * 7 * 6, 572) && near(pi * 3.5 * 12.5 + 2 * pi * 12.25, 214.5) && near(2 * pi * 2 * 2.1 + pi * 2 * 2.8, 44) && near(2 * pi * 3.5 * 10 + 4 * pi * 12.25, 374) && near(pi * 2.25 * 8 + 2 * pi * 2.25 * 2 / 3, 66) && near((50 * pi / 3) / (pi / 6), 100) && near(3.14 * (4 / 3 * 4.25 ** 3 + 8), 346.51, 0.01) && near((4 / 3 * 4.2 ** 3) / 36, 2.744) && near(Math.cbrt(1728), 12) && near(pi * 36 * 15 / (54 * pi), 10) && near(192.5 / (pi * 0.875 ** 2 * 0.2), 400) && near(pi * 25 * 2 / (pi * 0.01 * 3000), 5 / 3));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
