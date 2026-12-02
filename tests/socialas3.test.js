// Class 3 Social Science (Assamese medium, Halimon): chapter 1 exercise Q2-Q5 (Q1 left out). Run: node tests/socialas3.test.js
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), CAT = require(path.join(ROOT, 'public', 'catalog.js')), RECALL = require(path.join(ROOT, 'recall-core.js'));
let pass = 0, fail = 0;
const t = (name, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const asm = s => /[ঀ-৿]/.test(s || '');
const c = QUIZ.courses.find(x => x.id === 'c3-social-as');
const qs = c.chapters.flatMap(ch => ch.sections.flatMap(s => s.questions));
t('course: Class 3, Social Science, Assamese medium and source language', c.class === 3 && c.subject === 'Social Science' && c.medium === 'Assamese' && c.sourceLang === 'Assamese');
t('one chapter, open and ready for Recall', c.chapters.length === 1 && !c.chapters[0].locked && RECALL.isReady(c.chapters[0]));
t('questions 2-5, Q2 has 4 parts, ids unique with s3ac1- prefix', same(qs.map(q => q.no), [2, 3, 4, 5]) && qs[0].parts.length === 4 && qs.every(q => q.id.startsWith('s3ac1-') && asm(q.text)));
t('no other course uses the s3ac prefix', QUIZ.courses.filter(x => x !== c).every(x => x.chapters.every(ch => (ch.sections || []).every(s => s.questions.every(q => !q.id.startsWith('s3ac'))))));
t('Halimon has Class 3 with only this course (Assamese medium); English medium empty', same(CAT.idsFor({ org: 'halimon', cls: 3, med: 'Assamese' }, QUIZ.courses.map(x => ({ id: x.id, medium: x.medium }))), ['c3-social-as']) && CAT.validLock({ org: 'halimon', cls: 3, med: 'Assamese' }) && !CAT.validLock({ org: 'nashib', cls: 3, med: 'Assamese' }));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
