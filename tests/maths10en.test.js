// Class 10 Mathematics, English medium: Revision chapter 0 (R-1 to R-5) and Chapters 1-14. Run: node tests/maths10en.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), RECALL = require(path.join(ROOT, 'recall-core.js')), CAT = require(path.join(ROOT, 'public', 'catalog.js'));
let pass = 0, fail = 0;
const t = (name, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name); } };
const c = QUIZ.courses.find(x => x.id === 'c10-maths-en');
t('course exists: Class 10, Mathematics, English medium (no medium field), separate from the Assamese one', !!c && c.class === 10 && c.subject === 'Mathematics' && !c.medium && QUIZ.courses.find(x => x.id === 'c10-maths').medium === 'Assamese');
const ch = c.chapters, qs = ch.flatMap(h => h.sections.flatMap(s => s.questions));
const tri = ch.find(h => h.no === 6);
t('Revision (0) and chapters 1-14 present, each open for Recall; Triangles has Exercises 6.1, 6.2, 6.3 with 5, 13, 21 questions', JSON.stringify(ch.map(h => h.no)) === JSON.stringify([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]) && ch.every(h => RECALL.isReady(h)) && JSON.stringify(tri.sections.map(s => s.questions.length)) === '[5,13,21]');
t('ids unique, start with m10en<chapter>-, and no other course uses that prefix', new Set(qs.map(q => q.id)).size === qs.length && ch.every(h => h.sections.every(s => s.questions.every(q => q.id.startsWith('m10en' + h.no + '-')))) && QUIZ.courses.filter(x => x !== c).every(x => JSON.stringify(x).indexOf('"m10en') < 0));
t('hidden notes carry the answer key and stay out of the public file', ch.every(h => h.context.length > 2000 && /Answer key/.test(h.context)) && !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c10-maths-en')).includes('Answer key'));
t('SEBA Class 10 English medium lists it', CAT.idsFor({ org: 'seba', cls: 10, med: 'English' }, QUIZ.courses).includes('c10-maths-en') && !CAT.idsFor({ org: 'seba', cls: 10, med: 'Assamese' }, QUIZ.courses).includes('c10-maths-en'));
const FIGS = require(path.join(ROOT, 'maths10en-figs.js'));
t('maths10en-figs: every figure is a plain SVG (no script or link) and is attached to its own question', Object.keys(FIGS).length >= 50 && Object.keys(FIGS).every(id => { const q = qs.find(x => x.id === id); return q && q.fig === FIGS[id] && /^<svg[\s>]/.test(FIGS[id]) && !/<script|javascript:|href=|onload|onerror/i.test(FIGS[id]); }));
t('every question that says [Fig...] in its text has a drawn figure', qs.filter(q => /\[(Fig|Figure|Pie)/.test(q.text)).every(q => q.fig));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
