// Class 10 Maths (Assamese medium): Chapter 13 Statistics, exercises 13.1 to 13.3 plus extra practice.
// Run: node tests/maths10-ch13.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = c.chapters.find(x => x.no === 13);
const qs = ch.sections.flatMap(s => s.questions);

t('chapter 13 is open, not locked', !ch.locked && ch.sections.length === 5);
t('sections have 9, 6, 7, 3, 6 questions (Ex 14.4 ogives is the 4th)', same(ch.sections.map(s => s.questions.length), [9, 6, 7, 3, 6]));
t('numbers run 1.. in each section', ch.sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1))));
t('ids are unique and start with m10c13-', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10c13-')));
t('every question has Assamese text', qs.every(q => /[\u0980-\u09FF]/.test(q.text)));
t('every exercise question carries a frequency table with matching row lengths', ch.sections.slice(0, 4).every(s => s.questions.every(q => q.table && q.table.head.length === 2 && q.table.rows.length >= 5 && q.table.rows.every(r => r.length === 2))));
t('the MCQs carry four options', ['x1', 'x2', 'x3', 'x4', 'x5'].every(k => qs.find(q => q.id === 'm10c13-' + k).options.length === 4));
t('chapter notes fit the 6000 character limit and carry an answer key', ch.context.length < 6000 && /Answer key/.test(ch.context));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(ch)));

// the numbers in the answer key, recomputed
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
const mean = (m, f) => m.reduce((s, x, i) => s + x * f[i], 0) / f.reduce((s, x) => s + x, 0);
const mode = (l, f1, f0, f2, h) => l + (f1 - f0) / (2 * f1 - f0 - f2) * h;
const median = (n, l, cf, f, h) => l + (n / 2 - cf) / f * h;
t('answer key spot checks', near(mean([1, 3, 5, 7, 9, 11, 13], [1, 2, 1, 5, 6, 2, 3]), 8.1) && near(mean([510, 530, 550, 570, 590], [12, 14, 8, 6, 10]), 545.2) && near(mean([12, 14, 16, 18, 20, 22, 24], [7, 6, 9, 13, 20, 5, 4]), 18) && near(mean([125, 175, 225, 275, 325], [4, 5, 12, 2, 2]), 211) && near(mode(35, 23, 21, 14, 10), 36.82, 0.01) && near(median(68, 125, 22, 20, 20), 137) && near(20 + (30 - 13) / 20 * 10, 28.5) && near(median(100, 35, 45, 33, 5), 35.76, 0.01) && near(median(40, 144.5, 17, 12, 9), 146.75) && near(median(400, 3000, 130, 86, 500), 3406.98, 0.01) && near(3 * 9 - 2 * 10, 7));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
