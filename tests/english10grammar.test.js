// Class 10 English Grammar (SEBA): c10-grammar (English medium) and c10-grammar-as (Assamese medium copy), a separate subject from First Flight.
// Run: node tests/english10grammar.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), CAT = require(path.join(ROOT, 'public', 'catalog.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const G = QUIZ.courses.find(x => x.id === 'c10-grammar'), A = QUIZ.courses.find(x => x.id === 'c10-grammar-as');
const allQ = c => c.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions));
t('both courses exist', !!G && !!A);
t('subject is English Grammar, class 10; Assamese copy has medium Assamese and the English one none', G.subject === 'English Grammar' && G.class === 10 && !G.medium && A.medium === 'Assamese' && A.sameAs === 'c10-grammar');
t('10 chapters numbered 1-10, none locked and every chapter has hidden notes and questions', G.chapters.length === 10 && G.chapters.every((c, i) => c.no === i + 1 && !c.locked && c.context.length > 200 && allQ({ chapters: [c] }).length > 0));
t('every question id is unique across the whole app and the Assamese copy has the same count', (ids => new Set(ids).size === ids.length)(QUIZ.courses.flatMap(allQ).map(q => q.id)) && allQ(G).length === allQ(A).length);
t('English ids start with g10c, Assamese ids with g10a', allQ(G).every(q => /^g10c\d+-/.test(q.id)) && allQ(A).every(q => /^g10a\d+-/.test(q.id)));
t('every section has a grammar rules box with a topic', G.chapters.every(c => c.sections.every(s => s.rules && s.rules.kind === 'grammar' && s.rules.topic)));
t('catalog: SEBA class 10 shows grammar in the right medium', CAT.idsFor({ org: 'seba', cls: 10, med: 'English' }, QUIZ.courses).includes('c10-grammar') && CAT.idsFor({ org: 'seba', cls: 10, med: 'Assamese' }, QUIZ.courses).includes('c10-grammar-as') && !CAT.idsFor({ org: 'seba', cls: 10, med: 'English' }, QUIZ.courses).includes('c10-grammar-as'));
t('First Flight is untouched', QUIZ.courses.find(x => x.id === 'c10-english').chapters.length === 8);
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
