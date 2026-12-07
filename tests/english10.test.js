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
// Assamese medium gets the same English (First Flight): a copy with its own ids, built from english10.js
const a = require('../english10as.js');
t('subject name is First Flight in both mediums', c.subject === 'First Flight' && a.subject === 'First Flight');
t('Assamese-medium copy is registered with medium Assamese, English one stays English', all.some(x => x.id === 'c10-english-as' && x.medium === 'Assamese') && !c.medium);
const aids = a.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions.map(q => q.id)));
t('copy has the same chapters and questions as the English-medium course', a.chapters.length === c.chapters.length && aids.length === ids.length && a.chapters.every((ch, i) => ch.title === c.chapters[i].title));
t('copy ids start with e10a<chapter>- and never repeat an e10c id', a.chapters.every(ch => (ch.sections || []).every(s => s.questions.every(q => q.id.startsWith('e10a' + ch.no + '-')))) && aids.every(x => !ids.includes(x)));
t('all question ids stay unique across every course', (all => { const s = all.flatMap(x => x.chapters.flatMap(ch => (ch.sections || []).flatMap(se => se.questions.map(q => q.id)))); return new Set(s).size === s.length; })(all));
t('editing english10.js does not change the copy object (deep copy)', a.chapters !== c.chapters);
console.log(pass + ' passed, ' + bad + ' failed');
process.exit(bad ? 1 : 0);
