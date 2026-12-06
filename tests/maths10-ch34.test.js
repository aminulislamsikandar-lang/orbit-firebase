// Class 10 Maths (Assamese medium): Chapters 3 and 4, exercises 3.1-3.3 and 4.1-4.4, copied from the textbook photos.
// Run: node tests/maths10-ch34.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ch = n => c.chapters.find(x => x.no === n);
const qs = [3, 4].flatMap(n => ch(n).sections.flatMap(s => s.questions));
const by = id => qs.find(q => q.id === id);

t('Chapter 3 has exercises of 10, 5, 12 questions', same(ch(3).sections.map(s => s.questions.length), [10, 5, 12]));
t('Chapter 4 has exercises of 4, 11, 8, 8 questions', same(ch(4).sections.map(s => s.questions.length), [4, 11, 8, 8]));
t('numbers run 1.. in each exercise', [3, 4].every(n => ch(n).sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1)))));
t('ids are unique and carry the chapter number', new Set(qs.map(q => q.id)).size === qs.length && [3, 4].every(n => ch(n).sections.every(s => s.questions.every(q => q.id.startsWith('m10c' + n + '-')))));
t('spot checks against the photos', by('m10c3-c1').parts[4] === '(v) 3y/2 – 5x/3 = –2 আৰু y/3 + x/3 = 13/6' && by('m10c3-c9').parts.length === 3 && by('m10c4-b1').parts.length === 10 && by('m10c4-c1').parts.length === 10 && by('m10c4-d7').table.rows.length === 4);
t('chapter notes fit the 6000 character limit and carry an answer key', [3, 4].every(n => ch(n).context.length < 6000 && /Answer key/.test(ch(n).context)));
t('the public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths')).includes('Chapter notes'));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
