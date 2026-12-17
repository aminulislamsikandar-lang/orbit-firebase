// Class 9 English (Beehive): Units 1-12 (chapters 1-12 and poems 13-21) are built; ids are unique; both mediums match.
const c = require('../english9.js');
const a = require('../english9as.js');
const all = require('../questions.js').courses;
let pass = 0, bad = 0;
const t = (n, ok) => { if (ok) pass++; else { bad++; console.log('FAIL ' + n); } };
const built = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const ids = c.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions.map(q => q.id)));
t('registered in the course list', all.some(x => x.id === 'c9-english') && all.some(x => x.id === 'c9-english-as'));
t('21 chapters listed', c.chapters.length === 21 && a.chapters.length === 21);
t('question ids are unique inside the course', new Set(ids).size === ids.length);
t('ids start with en9c<chapter>-', c.chapters.every(ch => (ch.sections || []).every(s => s.questions.every(q => q.id.startsWith('en9c' + ch.no + '-')))));
t('built chapters have sections, word notes and a hidden context', c.chapters.filter(ch => built.includes(ch.no)).every(ch => !ch.locked && ch.sections.length >= 2 && ch.words.length >= 6 && ch.context.length > 800));

t('never says Premium', !/premium/i.test(JSON.stringify(c)));
const aids = a.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions.map(q => q.id)));
t('Assamese copy has the same chapters and questions', aids.length === ids.length && a.chapters.every((ch, i) => ch.title === c.chapters[i].title));
t('Assamese copy ids start with en9asc<chapter>- and never repeat an en9c id', a.chapters.every(ch => (ch.sections || []).every(s => s.questions.every(q => q.id.startsWith('en9asc' + ch.no + '-')))) && aids.every(x => !ids.includes(x)));
t('Assamese copy keeps medium and sourceLang', a.medium === 'Assamese' && a.sourceLang === 'English' && c.medium === 'English');
t('all question ids stay unique across every course', (all => { const s = all.flatMap(x => x.chapters.flatMap(ch => (ch.sections || []).flatMap(se => se.questions.map(q => q.id)))); return new Set(s).size === s.length; })(all));
console.log(pass + ' passed, ' + bad + ' failed');
process.exit(bad ? 1 : 0);
