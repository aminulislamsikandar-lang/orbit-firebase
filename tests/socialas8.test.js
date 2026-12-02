// Class 8 Social Science (Assamese medium, Halimon): chapter 1 exercise, chapters 2-17 locked. Run: node tests/socialas8.test.js
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), RECALL = require(path.join(ROOT, 'recall-core.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const asm = s => /[ঀ-৿]/.test(s || '');
const c = QUIZ.courses.find(x => x.id === 'c8-social-as');
const qs = c.chapters.flatMap(ch => ch.sections.flatMap(s => s.questions));
t('course exists: Class 8, Social Science, Assamese medium and source language', c.class === 8 && c.subject === 'Social Science' && c.medium === 'Assamese' && c.sourceLang === 'Assamese');
t('17 chapters numbered 1..17; chapter 1 open and ready, 2-17 locked with no questions', same(c.chapters.map(x => x.no), Array.from({ length: 17 }, (_, i) => i + 1)) && !c.chapters[0].locked && RECALL.isReady(c.chapters[0]) && c.chapters.slice(1).every(x => x.locked && x.sections.length === 0));
t('chapter 1: 15 questions, ids unique and start with s8ac1-', qs.length === 15 && new Set(qs.map(q => q.id)).size === 15 && qs.every(q => q.id.startsWith('s8ac1-')));
t('every question is in Assamese script', qs.every(q => asm(q.text)));
t('no other course uses the s8ac id prefix', QUIZ.courses.filter(x => x !== c).every(x => x.chapters.every(ch => (ch.sections || []).every(s => s.questions.every(q => !q.id.startsWith('s8ac'))))));
t('hidden notes exist and carry key facts', ['waqil', 'subedar', 'jabti', 'mansabdari', 'tuzuk-i-baburi'].every(k => c.chapters[0].context.toLowerCase().includes(k)));
t('catalog lists it only for Halimon Class 8', (fs.readFileSync(path.join(ROOT, 'public', 'catalog.js'), 'utf8').match(/\['c8-social-as', 'Social Science'\]/g) || []).length === 1);
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
