// SEBA Class 9 Advanced Maths (Assamese medium): 8 chapters, all 8 chapters open with hidden notes.
// Run: node tests/class9-advmaths-as.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), CAT = require(path.join(ROOT, 'public', 'catalog.js')), PUB = require(path.join(ROOT, 'questions-public.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const c = QUIZ.courses.find(x => x.id === 'c9-advmaths-as');
t('course exists: Class 9, Advanced Maths, Assamese, 8 chapters', !!c && c.class === 9 && c.subject === 'Advanced Maths' && c.medium === 'Assamese' && c.chapters.length === 8);
t('chapter numbers run 1..8', c.chapters.every((ch, i) => ch.no === i + 1));
const ch1 = c.chapters[0], qs = ch1.sections.flatMap(s => s.questions);
t('chapter 1 is open with hidden notes and 2 sections', !ch1.locked && ch1.context.length > 3000 && ch1.sections.length === 2);
t('chapter 1 has 26 questions with unique ids starting ug9c1-', qs.length === 26 && new Set(qs.map(q => q.id)).size === 26 && qs.every(q => q.id.startsWith('ug9c1-') && q.text && Number.isInteger(q.no)));
const qs2 = c.chapters[1].sections.flatMap(s => s.questions);
t('chapter 2 is open with hidden notes, 3 sections and 16 questions with unique ids starting ug9c2-', !c.chapters[1].locked && c.chapters[1].context.length > 3000 && c.chapters[1].sections.length === 3 && qs2.length === 16 && new Set(qs2.map(q => q.id)).size === 16 && qs2.every(q => q.id.startsWith('ug9c2-') && q.text && Number.isInteger(q.no)));
const qs3 = c.chapters[2].sections.flatMap(s => s.questions);
t('chapter 3 is open with hidden notes, 2 sections and 46 questions with unique ids starting ug9c3-', !c.chapters[2].locked && c.chapters[2].context.length > 3000 && c.chapters[2].sections.length === 2 && qs3.length === 46 && new Set(qs3.map(q => q.id)).size === 46 && qs3.every(q => q.id.startsWith('ug9c3-') && q.text && Number.isInteger(q.no)));
const qs4 = c.chapters[3].sections.flatMap(s => s.questions);
t('chapter 4 is open with hidden notes, 4 sections and 38 questions with unique ids starting ug9c4-', !c.chapters[3].locked && c.chapters[3].context.length > 3000 && c.chapters[3].sections.length === 4 && qs4.length === 38 && new Set(qs4.map(q => q.id)).size === 38 && qs4.every(q => q.id.startsWith('ug9c4-') && q.text && Number.isInteger(q.no)));
const qs5 = c.chapters[4].sections.flatMap(s => s.questions);
t('chapter 5 is open with hidden notes, 3 sections and 25 questions with unique ids starting ug9c5-', !c.chapters[4].locked && c.chapters[4].context.length > 3000 && c.chapters[4].sections.length === 3 && qs5.length === 25 && new Set(qs5.map(q => q.id)).size === 25 && qs5.every(q => q.id.startsWith('ug9c5-') && q.text && Number.isInteger(q.no)));
const qs6 = c.chapters[5].sections.flatMap(s => s.questions);
t('chapter 6 is open with hidden notes, 6 sections and 39 questions with unique ids starting ug9c6-', !c.chapters[5].locked && c.chapters[5].context.length > 3000 && c.chapters[5].sections.length === 6 && qs6.length === 39 && new Set(qs6.map(q => q.id)).size === 39 && qs6.every(q => q.id.startsWith('ug9c6-') && q.text && Number.isInteger(q.no)));
const qs7 = c.chapters[6].sections.flatMap(s => s.questions);
t('chapter 7 is open with hidden notes, 4 sections and 47 questions with unique ids starting ug9c7-', !c.chapters[6].locked && c.chapters[6].context.length > 3000 && c.chapters[6].sections.length === 4 && qs7.length === 47 && new Set(qs7.map(q => q.id)).size === 47 && qs7.every(q => q.id.startsWith('ug9c7-') && q.text && Number.isInteger(q.no)));
const qs8 = c.chapters[7].sections.flatMap(s => s.questions);
t('chapter 8 is open with hidden notes, 1 section and 20 questions with unique ids starting ug9c8-', !c.chapters[7].locked && c.chapters[7].context.length > 3000 && c.chapters[7].sections.length === 1 && qs8.length === 20 && new Set(qs8.map(q => q.id)).size === 20 && qs8.every(q => q.id.startsWith('ug9c8-') && q.text && Number.isInteger(q.no)));
t('no chapter is locked any more', c.chapters.every(x => !x.locked));
t('SEBA 9 Assamese medium lists Advanced Maths', CAT.idsFor({ org: 'seba', cls: 9, med: 'Assamese' }, QUIZ.courses).includes('c9-advmaths-as'));
const seen = new Map(); const dup = [];
for (const x of QUIZ.courses.filter(x => !x.custom && x.class === 9)) { const k = x.subject + '|' + (x.medium || 'English'); if (seen.has(k)) dup.push(k); seen.set(k, x.id); }
t('Class 9: subject + medium is unique', dup.length === 0, dup.join('; '));
const pc = PUB.courses.find(x => x.id === 'c9-advmaths-as');
t('notes stay hidden in the public file', !!pc && !JSON.stringify(pc).includes('Verified answers') && !('context' in pc.chapters[0]));
// sketches for the 20 geometry questions of Chapter 8 (advmaths9as-figs.js): plain SVG, one per item where the question has items
const FIGS = require(path.join(ROOT, 'advmaths9as-figs.js'));
t('all 20 questions of Chapter 8 carry a sketch', Object.keys(FIGS).length === 20 && qs8.every(q => (q.fig || q.figs) && FIGS[q.id]));
t('questions with items have one sketch per item, the others one sketch', qs8.every(q => q.figs ? (q.figs.length === (q.parts || []).length && !q.fig) : (typeof q.fig === 'string')));
t('every sketch is a plain self-contained SVG (no script, link, image or event handler)', Object.values(FIGS).flat().every(x => /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" /.test(x) && x.endsWith('</svg>') && !/<script|<image|<a[ >]|href|on[a-z]+\s*=|<foreignObject|javascript:/i.test(x) && x.length < 6000));
t('no other chapter has a sketch attached', c.chapters.slice(0, 7).every(ch => ch.sections.every(sc => sc.questions.every(q => !q.fig && !q.figs))));
t('the page shows figures under the question and under each item', (() => { const h = require('fs').readFileSync(path.join(ROOT, 'public', 'index.html'), 'utf8'); return /figHTML\(q\.fig\)/.test(h) && /figHTML\(q\.figs&&q\.figs\[i\]\)/.test(h); })());

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
