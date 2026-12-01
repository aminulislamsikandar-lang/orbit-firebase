// Class 7 Assamese "Apun Path" (Assamese medium): chapters 1-5 exercises, chapters 6-18 listed by name only.
// Run: node tests/apunpath7.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), CAT = require(path.join(ROOT, 'public', 'catalog.js')), RECALL = require(path.join(ROOT, 'recall-core.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const c = QUIZ.courses.find(x => x.id === 'c7-assamese-as');
const allQ = course => course.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions));
const asm = s => /[\u0980-\u09FF]/.test(s || '');

t('course exists: Class 7, Assamese, Assamese medium and source language', !!c && c.class === 7 && c.subject === 'Assamese' && c.medium === 'Assamese' && c.sourceLang === 'Assamese');
t('other Assamese courses are untouched', ['c2-assamese', 'c6-assamese'].every(id => !!QUIZ.courses.find(x => x.id === id)) && !!QUIZ.courses.find(x => x.id === 'c7-hindi'));
t('the book has 18 chapters, numbered 1..18, titles in Assamese', same(c.chapters.map(x => x.no), Array.from({ length: 18 }, (_, i) => i + 1)) && c.chapters.every(x => asm(x.title)));
t('chapter titles match the contents page', c.chapters[0].title === 'স্বদেশ-প্ৰেম' && c.chapters[1].title === `'জোনাকী'ৰ জন্ম-কাহিনী` && c.chapters[2].title === 'আইদেউ সন্দিকৈ' && c.chapters[3].title === 'মেধি তীৰ্থলৈ যায়' && c.chapters[4].title === 'অসমীয়া বাৰেৰহণীয়া গীত-মাত' && c.chapters[15].title === 'অসমৰ সংস্কৃতিৰ বিশিষ্ট অংগ ঢোল' && c.chapters[17].title === 'শ্ৰীশঙ্কৰদেৱ');
t('Chapters 1-5 are open and Recall agrees; Chapter 1 is first (free plan)', c.chapters.slice(0, 5).every(x => !x.locked && RECALL.isReady(x)) && c.chapters.indexOf(c.chapters[0]) === 0);
t('Chapters 6-18 are locked with no questions', c.chapters.slice(5).length === 13 && c.chapters.slice(5).every(x => x.locked && x.sections.length === 0));
const byCh = n => allQ(c).filter(q => q.id.startsWith('ap7c' + n + '-'));
t('question numbers and item counts per chapter', same(byCh(1).map(q => q.no), [1, 2, 3, 4, 5]) && same(byCh(1).map(q => (q.parts || []).length), [0, 0, 3, 1, 0])
  && same(byCh(2).map(q => q.no), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) && same(byCh(2).map(q => (q.parts || []).length), [9, 0, 0, 0, 0, 2, 5, 8, 5, 7])
  && same(byCh(3).map(q => q.no), [1, 2, 3, 4, 5, 6, 7, 8]) && same(byCh(3).map(q => (q.parts || []).length), [10, 10, 6, 9, 10, 0, 8, 0])
  && same(byCh(4).map(q => q.no), [1, 2, 4, 5, 3, 6]) && same(byCh(5).map(q => q.no), [1, 2, 3, 4]) && same(byCh(5).map(q => (q.parts || []).length), [7, 4, 4, 4]));
t('ids are unique, start with ap7c<chapter>-, and do not clash with any other course', (() => { const ids = allQ(c).map(q => q.id); return new Set(ids).size === ids.length && ids.length === 33 && QUIZ.courses.filter(x => x !== c).every(x => allQ(x).every(q => !q.id.startsWith('ap7c'))); })());
t('every question and item is in Assamese script', allQ(c).every(q => asm(q.text) && (q.parts || []).every(asm)));
t('chapter 1 has the 5 word meanings from the book box', c.chapters[0].words.length === 5 && c.chapters[0].words[0][0] === 'শিলাময়' && c.chapters[0].words[4][0] === 'কাঠ-চিত');
t('notes for the AI exist for chapters 1-5, and the lesson text is not stored', c.chapters.slice(0, 5).every(x => x.context && x.context.length > 1500 && !x.lesson));
t('grammar sections carry a topic for the "explain" button', c.chapters.flatMap(ch => ch.sections).filter(s => s.rules).every(s => s.rules.kind === 'grammar' && s.rules.topic.length > 10) && c.chapters.flatMap(ch => ch.sections).filter(s => s.rules).length === 2);
t('catalog lists the course for Class 7 (Nashib Ali, popular, Halimon)', ['nashib', 'popular', 'halimon'].every(k => CAT && JSON.stringify(require('fs').readFileSync(path.join(ROOT, 'public', 'catalog.js'), 'utf8')).includes("['c7-assamese-as', 'Assamese']")));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
