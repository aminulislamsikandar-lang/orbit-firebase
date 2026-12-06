// Class 10 Mathematics, English medium: Chapter 6 Triangles (Exercises 6.1-6.3). Run: node tests/maths10en.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), RECALL = require(path.join(ROOT, 'recall-core.js')), CAT = require(path.join(ROOT, 'public', 'catalog.js'));
let pass = 0, fail = 0;
const t = (name, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name); } };
const c = QUIZ.courses.find(x => x.id === 'c10-maths-en');
t('course exists: Class 10, Mathematics, English medium (no medium field), separate from the Assamese one', !!c && c.class === 10 && c.subject === 'Mathematics' && !c.medium && QUIZ.courses.find(x => x.id === 'c10-maths').medium === 'Assamese');
const ch = c.chapters, qs = ch.flatMap(h => h.sections.flatMap(s => s.questions));
t('chapter 6 Triangles has Exercises 6.1, 6.2, 6.3 with 3, 10, 16 questions and is open for Recall', ch.length === 1 && ch[0].no === 6 && JSON.stringify(ch[0].sections.map(s => s.questions.length)) === '[3,10,16]' && RECALL.isReady(ch[0]));
t('ids unique, start with m10en6-, and no other course uses that prefix', new Set(qs.map(q => q.id)).size === qs.length && qs.every(q => q.id.startsWith('m10en6-')) && QUIZ.courses.filter(x => x !== c).every(x => JSON.stringify(x).indexOf('"m10en') < 0));
t('hidden notes carry the answer key and stay out of the public file', ch[0].context.length > 3000 && /Answer key/.test(ch[0].context) && !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths-en')).includes('Answer key'));
t('SEBA Class 10 English medium lists it', CAT.idsFor({ org: 'seba', cls: 10, med: 'English' }, QUIZ.courses).includes('c10-maths-en') && !CAT.idsFor({ org: 'seba', cls: 10, med: 'Assamese' }, QUIZ.courses).includes('c10-maths-en'));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
