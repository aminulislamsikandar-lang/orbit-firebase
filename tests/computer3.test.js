// Class 3 Computer (English medium, Adarsha Jatiya Bidiyaloy): chapters 1-6 from the notes. Run: node tests/computer3.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), CAT = require(path.join(ROOT, 'public', 'catalog.js')), RECALL = require(path.join(ROOT, 'recall-core.js'));
let pass = 0, fail = 0;
const t = (name, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const c = QUIZ.courses.find(x => x.id === 'c3-computer');
t('course exists: Class 3, Computer, English medium', !!c && c.class === 3 && c.subject === 'Computer' && c.medium === 'English');
const qs = c.chapters.flatMap(ch => ch.sections.flatMap(s => s.questions));
t('chapters 1-6, all open and ready for Recall', same(c.chapters.map(x => x.no), [1, 2, 3, 4, 5, 6]) && c.chapters.every(ch => !ch.locked && RECALL.isReady(ch)));
t('ids unique, carry the chapter number, k3c prefix used by no other course', new Set(qs.map(q => q.id)).size === qs.length && c.chapters.every(ch => ch.sections.every(s => s.questions.every(q => q.id.startsWith('k3c' + ch.no + '-')))) && QUIZ.courses.filter(x => x !== c).every(x => x.chapters.every(ch => (ch.sections || []).every(s => s.questions.every(q => !q.id.startsWith('k3c'))))));
t('numbers run 1.. in each section', c.chapters.every(ch => ch.sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1)))));
t('every chapter note is under 6000 characters and has answer keys', c.chapters.every(ch => ch.context.length < 6000 && /Answer keys/.test(ch.context)));
t('public questions file has no hidden notes for this course', !JSON.stringify(require(path.join(ROOT, 'questions-public.js')).courses.find(x => x.id === 'c3-computer')).includes('Answer keys'));
const ids = l => CAT.idsFor(l, QUIZ.courses.map(x => ({ id: x.id, medium: x.medium })));
t('Adarsha Jatiya Bidiyaloy is a school with Class 3; English medium shows this course, Assamese medium is empty', CAT.orgName('adarsha') === 'Adarsha Jatiya Bidiyaloy' && CAT.validLock({ org: 'adarsha', cls: 3, med: 'English' }) && same(ids({ org: 'adarsha', cls: 3, med: 'English' }), ['c3-computer']) && same(ids({ org: 'adarsha', cls: 3, med: 'Assamese' }), []));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
