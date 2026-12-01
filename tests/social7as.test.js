// Class 7 Social Science (Assamese medium): chapters 1 and 2 (History) exercises. Run: node tests/social7as.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), RECALL = require(path.join(ROOT, 'recall-core.js'));
const fs = require('fs');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const c = QUIZ.courses.find(x => x.id === 'c7-social-as');
const asm = s => /[\u0980-\u09FF]/.test(s || '');
const qs = c ? c.chapters.flatMap(ch => ch.sections.flatMap(s => s.questions)) : [];
const by = n => qs.filter(q => q.id.startsWith('ss7c' + n + '-'));

t('course exists: Class 7, Social Science, Assamese medium and source language', !!c && c.class === 7 && c.subject === 'Social Science' && c.medium === 'Assamese' && c.sourceLang === 'Assamese');
t('two chapters, both open and ready for Recall', c.chapters.length === 2 && c.chapters.every(x => !x.locked && RECALL.isReady(x)));
t('chapter titles', c.chapters[0].title === 'ত্ৰয়োদশ শতিকাৰ পৰা ষোড়শ শতিকালৈ অসমত আহোমৰ শাসন' && c.chapters[1].title === 'ভাৰতত তুৰ্কী-আফগানৰ শাসন');
t('chapter 1: 8 questions, the first has 10 parts', same(by(1).map(q => q.no), [1, 2, 3, 4, 5, 6, 7, 8]) && by(1)[0].parts.length === 10 && by(1)[5].parts.length === 2);
t('chapter 2: 9 questions; Q1 has 15 parts, Q2 has 6, Q3 has 4', same(by(2).map(q => q.no), [1, 2, 3, 4, 5, 6, 7, 8, 9]) && same(by(2).map(q => (q.parts || []).length).slice(0, 3), [15, 6, 4]));
t('ids unique and do not clash with other courses', new Set(qs.map(q => q.id)).size === qs.length && qs.length === 17 && QUIZ.courses.filter(x => x !== c).every(x => x.chapters.every(ch => (ch.sections || []).every(s => s.questions.every(q => !q.id.startsWith('ss7c'))))));
t('every question and item is in Assamese script', qs.every(q => asm(q.text) && (q.parts || []).every(asm)));
t('chapter 2 has English word pairs for the book list', c.chapters[1].words.length >= 40 && c.chapters[1].words.every(w => w.length === 2 && asm(w[0]) && /[a-z]/.test(w[1])));
t('hidden notes exist and carry the key dates', c.chapters[1].context.includes('1526') && c.chapters[1].context.includes('1192') && c.chapters[1].context.includes('Gomal') && c.chapters[0].context.includes('1397'));
t('catalog lists it for Class 7 in all three places', (fs.readFileSync(path.join(ROOT, 'public', 'catalog.js'), 'utf8').match(/\['c7-social-as', 'Social Science'\]/g) || []).length === 3);
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
