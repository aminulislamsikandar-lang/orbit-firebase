// Class 9 content: Maths (English medium, 15 chapters, 366 questions, 86 redrawn book figures) and Assamese (SEBA, chapters 1-16 open, 17-21 still locked).
// Run: node tests/class9-content.test.js
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
let p = 0, f = 0; const t = (m, c, x) => { if (c) p++; else { f++; console.log('FAIL  ' + m + (x ? '  ' + x : '')); } };
const qsOf = c => c.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions || []));
const M = require(path.join(ROOT, 'maths9.js')), A = require(path.join(ROOT, 'assamese9.js')), FIGS = require(path.join(ROOT, 'maths9-figs.js')), ALL = require(path.join(ROOT, 'questions.js'));
// ---- Maths ----
t('maths9: course identity is kept (c9-maths, Class 9, Mathematics, English medium)', M.id === 'c9-maths' && M.class === 9 && M.subject === 'Mathematics' && M.medium === 'English');
t('maths9: 15 chapters, all open, 366 questions', M.chapters.length === 15 && M.chapters.every(c => !c.locked) && qsOf(M).length === 366);
t('maths9: chapter numbers are 1..15 in order', M.chapters.map(c => c.no).join() === Array.from({ length: 15 }, (_, i) => i + 1).join());
t('maths9: every question has an id (mt9en...), a number and text', qsOf(M).every(q => /^mt9en\d+-/.test(q.id) && q.text && q.no != null));
t('maths9-figs: 86 figures, every one is a plain SVG with no script or link', Object.keys(FIGS).length === 86 && Object.values(FIGS).flat().every(s => typeof s === 'string' && /^<svg[\s>]/.test(s) && !/<script|javascript:|href=|onload|onerror/i.test(s)));
t('maths9-figs: each figure belongs to a question and is attached to it (fig or figs)', Object.keys(FIGS).every(id => { const q = qsOf(M).find(x => x.id === id); return q && (Array.isArray(FIGS[id]) ? Array.isArray(q.figs) && q.figs.length === FIGS[id].length : q.fig === FIGS[id]); }));
// ---- Assamese ----
t('assamese9: keeps the id the app already knows (c9-assamese-as) and its medium', A.id === 'c9-assamese-as' && A.subject === 'Assamese' && A.class === 9 && A.medium === 'Assamese' && A.sourceLang === 'Assamese');
t('assamese9: 21 chapters, 1-16 open with 282 questions, 17-21 locked and empty', A.chapters.length === 21 && A.chapters.slice(0, 16).every(c => !c.locked && c.sections.length) && A.chapters.slice(16).every(c => c.locked && !c.sections.length) && qsOf(A).length === 282);
t('assamese9: every question id starts as9c<chapter>- of its own chapter', A.chapters.slice(0, 16).every(c => qsOf({ chapters: [c] }).every(q => q.id.startsWith('as9c' + c.no + '-'))));
t('assamese9: every open chapter carries the lesson text the AI works from', A.chapters.slice(0, 16).every(c => typeof c.context === 'string' && c.context.length > 200));
t('assamese9: every question has text', qsOf(A).every(q => typeof q.text === 'string' && q.text.length > 2));
// ---- the whole bank ----
const ids = new Map(); let dup = 0; ALL.courses.forEach(c => qsOf(c).forEach(q => { if (ids.has(q.id)) dup++; else ids.set(q.id, c.id); }));
t('no question id is used twice anywhere in the app', dup === 0);
t('the two courses are the ones the app lists (registered once each)', ALL.courses.filter(c => c.id === 'c9-maths').length === 1 && ALL.courses.filter(c => c.id === 'c9-assamese-as').length === 1);
t('the server already writes Assamese-subject answers in Assamese (no server change needed)', /function assameseProfile\(cls\)/.test(fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8')) && /course\.subject === 'Assamese'/.test(fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8')));
console.log(p + ' passed, ' + f + ' failed');
