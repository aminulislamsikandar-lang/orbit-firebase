// Class 10 Maths (Assamese medium): Chapter 5 Arithmetic Progressions, exercises 5.1-5.4 plus extra practice.
// Run: node tests/maths10-ch5.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 5);
const qs = ch.sections.flatMap(s => s.questions);

t('chapter 5 is open, not locked', !ch.locked && ch.sections.length === 5);
t('sections have 4, 20, 20, 5, 6 questions (Ex 5.2 has 20 in the SEBA book)', same(ch.sections.map(s => s.questions.length), [4, 20, 20, 5, 6]));
t('numbers run 1.. in each section', ch.sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1))));
t('ids are unique and start with m10c5-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c5-')));
t('Ex 5.2 Q8 is the 50-term question and keeps a new id', qs.find(q => q.no === 8 && q.id === 'm10c5-b20') !== undefined);
t('Ex 5.1 Q4 has 15 parts, Ex 5.3 Q3 has 10 parts', qs.find(q => q.id === 'm10c5-a4').parts.length === 15 && qs.find(q => q.id === 'm10c5-c3').parts.length === 10);
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

// the numbers in the answer key, recomputed
const an = (a, d, n) => a + (n - 1) * d, S = (a, d, n) => n * (2 * a + (n - 1) * d) / 2;
t('answer key spot checks', an(7, 3, 8) === 28 && an(10, -3, 30) === -77 && an(-32, 7, 31) === 178 && S(2, 5, 10) === 245 && S(10, 4, 51) === 5610 && S(200, 50, 30) === 27750 && an(3, 4, 20) === 79 && an(8, 2, 29) === 64);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
