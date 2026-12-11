// Class 9 English Grammar follows the Class 10 course: same chapters and notes, own ids, class 9, wired in for both mediums.
const { courses } = require('../questions.js');
const CAT = require('../public/catalog.js');
let p = 0, f = 0; const t = (m, c) => { if (c) p++; else { f++; console.log('FAIL  ' + m); } };
const g = courses.find(c => c.id === 'c9-grammar'), a = courses.find(c => c.id === 'c9-grammar-as'), g10 = courses.find(c => c.id === 'c10-grammar');
t('both courses exist as class 9', g && a && g.class === 9 && a.class === 9 && a.medium === 'Assamese' && a.sameAs === 'c9-grammar');
t('same 10 chapters and the same number of questions as Class 10', g.chapters.length === 10 && a.chapters.length === 10 && JSON.stringify(g.chapters.map(c => c.title)) === JSON.stringify(g10.chapters.map(c => c.title)) && g.chapters.every((c, i) => c.sections[0].questions.length === g10.chapters[i].sections[0].questions.length));
t('no chapter is locked and every one has notes', g.chapters.every(c => !c.locked && c.context.length > 200));
t('text says Class 9, not Class 10', !JSON.stringify(g).includes('Class 10') && !JSON.stringify(a).includes('Class 10') && /Class 9/.test(g.chapters[0].context));
const ids = []; courses.forEach(c => c.chapters.forEach(h => (h.sections || []).forEach(s => s.questions.forEach(q => ids.push(q.id)))));
t('question ids are unique across all courses', new Set(ids).size === ids.length);
t('SEBA 9 Assamese and English medium lists include them', CAT.idsFor({ org: 'seba', cls: 9, med: 'Assamese' }, courses).includes('c9-grammar-as') && CAT.idsFor({ org: 'seba', cls: 9, med: 'English' }, courses).includes('c9-grammar'));
console.log(p + ' passed, ' + f + ' failed');
