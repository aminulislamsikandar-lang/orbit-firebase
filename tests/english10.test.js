// Class 10 English (First Flight): ids are unique and all 8 chapters are built.
const c = require('../english10.js');
const all = require('../questions.js').courses;
let pass = 0, bad = 0;
const t = (n, ok) => { if (ok) pass++; else { bad++; console.log('FAIL ' + n); } };
t('registered in the course list', all.some(x => x.id === 'c10-english'));
const ids = c.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions.map(q => q.id)));
t('question ids are unique inside the course', new Set(ids).size === ids.length);
t('ids start with e10c<chapter>-', c.chapters.every(ch => (ch.sections || []).every(s => s.questions.every(q => q.id.startsWith('e10c' + ch.no + '-')))));
t('ids do not clash with any other course', all.filter(x => x.id !== 'c10-english').every(x => JSON.stringify(x).indexOf('"e10c') < 0));
t('built chapters (all 8) have questions, word notes and a hidden context', c.chapters.every(ch => ch.sections.length >= 2 && ch.words.length >= 8 && ch.context.length > 500) && ids.length >= 108);
t('no chapter is left locked', c.chapters.every(ch => !ch.locked && ch.sections.length >= 2));
t('never says Premium', !/premium/i.test(JSON.stringify(c)));
console.log(pass + ' passed, ' + bad + ' failed');
process.exit(bad ? 1 : 0);
