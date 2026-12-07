// Class 10 Maths (Assamese medium): Chapter 6 Triangles, exercises 6.1-6.5 plus extra practice.
// Figure-only questions (6.1 Q3, 6.3 Q1 and Q4) are left out on purpose; optional Ex 6.6 is included, so question numbers follow the textbook and have gaps.
// Run: node tests/maths10-ch6.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 6);
const qs = ch.sections.flatMap(s => s.questions);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const nums = ch.sections.map(s => s.questions.map(q => q.no));

t('chapter 6 is open, not locked', !ch.locked && ch.sections.length === 7);
t('sections have 2, 10, 14, 9, 17, 10, 6 questions', same(ch.sections.map(s => s.questions.length), [2, 10, 14, 9, 17, 10, 6]));
t('question numbers follow the textbook', same(nums[0], [1, 2]) && same(nums[1], range(1, 10)) && same(nums[2], [2, 3, ...range(5, 16)]) && same(nums[3], range(1, 9)) && same(nums[4], range(1, 17)) && same(nums[5], range(1, 10)) && same(nums[6], range(1, 6)));
t('ids are unique and start with m10c6-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c6-')));
t('every question has Assamese text', qs.every(q => /[\u0980-\u09FF]/.test(q.text)));
t('MCQs carry four options', ['m10c6-d8', 'm10c6-d9', 'm10c6-e17', 'm10c6-x1', 'm10c6-x2', 'm10c6-x3', 'm10c6-x4', 'm10c6-x5'].every(id => (qs.find(q => q.id === id).options || []).length === 4));
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
