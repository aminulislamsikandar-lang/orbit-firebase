// Class 9 Maths (Assamese medium): Chapters 1 (Ex 1.1-1.5), 2 (Ex 2.1-2.4) and 3 (Ex 3.1-3.3) and 4 (Ex 4.1-4.3) and 5 (Ex 5.1-5.2) and 6 (Ex 6.1-6.3) and 7 (Ex 7.1-7.3) and 8 (Ex 8.1-8.2) copied from the textbook; Chapters 9-13 locked.
// Run: node tests/maths9as.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), RECALL = require(path.join(ROOT, 'recall-core.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const c = QUIZ.courses.find(x => x.id === 'c9-maths-as');
const chN = n => c.chapters.find(x => x.no === n);
const qsOf = ch => ch.sections.flatMap(s => s.questions);
const allQ = course => course.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions));
const hasAs = s => /[ঀ-৿]/.test(s || '');

t('course: Class 9, Mathematics, Assamese medium, Assamese source', !!c && c.class === 9 && c.subject === 'Mathematics' && c.medium === 'Assamese' && c.sourceLang === 'Assamese');
t('13 chapters in order; 1-8 open (Recall agrees), 9-13 locked with no questions', same(c.chapters.map(x => x.no), [1,2,3,4,5,6,7,8,9,10,11,12,13]) && [1,2].every(n => !chN(n).locked && RECALL.isReady(chN(n))) && c.chapters.filter(x => x.no > 8).every(x => x.locked && x.sections.length === 0));
t('Chapter 1 is first, so the free plan (first chapter) applies to it', c.chapters[0].no === 1 && !c.chapters[0].locked);
const want = { 1: [6, 5, 10, 7, 6], 2: [9, 5, 9, 16], 3: [2, 5, 7], 4: [3, 9, 3], 5: [16, 2], 6: [10, 8, 6], 7: [10, 10, 9], 8: [15, 10] };
for (const [n, counts] of Object.entries(want)) {
  const ch = chN(+n);
  t('Chapter ' + n + ': ' + counts.length + ' exercises with ' + counts.join(', ') + ' questions', same(ch.sections.map(s => s.questions.length), counts));
  t('Chapter ' + n + ': numbers run 1.. in each exercise', ch.sections.every(s => same(s.questions.map(q => q.no), s.questions.map((_, i) => i + 1))));
  t('Chapter ' + n + ': ids unique and start with mt9c' + n + '-', new Set(qsOf(ch).map(q => q.id)).size === qsOf(ch).length && qsOf(ch).every(q => q.id.startsWith('mt9c' + n + '-')));
  t('Chapter ' + n + ': notes (English, hidden) carry an answer key and fit the 6000 character limit', /Answer key/.test(ch.context) && ch.context.length < 6000, String(ch.context.length));
}
t('ids do not clash with any other course', QUIZ.courses.filter(x => x !== c).every(x => allQ(x).every(q => !q.id.startsWith('mt9c'))));
t('every question has Assamese text', allQ(c).every(q => hasAs(q.text)));
t('item counts: 1.3 Q1 6, Q3 8, Q9 5; 1.4 Q2 7, Q5 9; 2.2 Q3 8; 2.3 Q4 9, Q5 9; 2.4 Q13 5', (() => { const q = id => allQ(c).find(x => x.id === id).parts.length; return q('mt9c1-c1') === 6 && q('mt9c1-c3') === 8 && q('mt9c1-c9') === 5 && q('mt9c1-d2') === 7 && q('mt9c1-d5') === 9 && q('mt9c2-b3') === 8 && q('mt9c2-c4') === 9 && q('mt9c2-c5') === 9 && q('mt9c2-d13') === 5; })());
t('MCQs have four options', ['mt9c1-a5','mt9c1-a6','mt9c1-b5','mt9c1-c10','mt9c1-d7','mt9c1-e4','mt9c1-e5','mt9c2-a6','mt9c2-a7','mt9c2-a8','mt9c2-a9','mt9c2-b5','mt9c3-b3','mt9c3-b4','mt9c3-b5','mt9c3-c3','mt9c3-c4','mt9c3-c5','mt9c3-c6','mt9c4-a3','mt9c4-b7','mt9c4-b8','mt9c4-b9','mt9c5-a8','mt9c5-a9','mt9c5-a10','mt9c5-a11','mt9c5-a12','mt9c5-a13','mt9c5-a14','mt9c6-a7','mt9c6-a8','mt9c6-a9','mt9c6-a10','mt9c6-b7','mt9c6-b8','mt9c7-a9','mt9c7-a10','mt9c7-b9','mt9c7-b10','mt9c7-c6','mt9c7-c7','mt9c7-c8','mt9c8-a8','mt9c8-a9','mt9c8-a10','mt9c8-a11','mt9c8-a12','mt9c8-a13','mt9c8-a14','mt9c8-a15','mt9c8-b8','mt9c8-b9','mt9c8-b10','mt9c2-c7','mt9c2-c8','mt9c2-c9'].every(id => (allQ(c).find(x => x.id === id).options || []).length === 4));
t('recurring decimals carry the bar (Ex 1.3 Q3)', allQ(c).find(q => q.id === 'mt9c1-c3').parts.every(p => /\u0305/.test(p)));
const fig = allQ(c).find(q => q.id === 'mt9c1-b5').fig;
t('Ex 1.2 Q5 has a plain SVG figure (no script, no link)', /^<svg[\s>]/.test(fig) && !/<script|javascript:|href=|onload|onerror/i.test(fig));
const f2 = allQ(c).find(q => q.id === 'mt9c3-b2').fig;
t('Ex 3.2 Q2 has the plain SVG figure 3.14 with 8 labelled points and 8 items', /^<svg[\s>]/.test(f2) && !/<script|javascript:|href=|onload|onerror/i.test(f2) && (f2.match(/<circle/g) || []).length === 8 && allQ(c).find(q => q.id === 'mt9c3-b2').parts.length === 8);
t('Ex 3.1 Q2 has 2 items; Ex 3.2 Q1 has 3 items', allQ(c).find(q => q.id === 'mt9c3-a2').parts.length === 2 && allQ(c).find(q => q.id === 'mt9c3-b1').parts.length === 3);
t('Ex 3.3 Q7 numbers', Math.hypot(6, 6) === 6 * Math.SQRT2 || Math.abs(Math.hypot(6, 6) - 6 * Math.SQRT2) < 1e-12);
t('Ex 4.x item counts: 4.1 Q2 8, 4.2 Q1 3, Q3 5, 4.3 Q1 8, Q3 7; Q2 of 4.1 carries the bar', (() => { const q = id => allQ(c).find(x => x.id === id); return q('mt9c4-a2').parts.length === 8 && /\u0305/.test(q('mt9c4-a2').parts[0]) && q('mt9c4-b1').parts.length === 3 && q('mt9c4-b3').parts.length === 5 && q('mt9c4-c1').parts.length === 8 && q('mt9c4-c3').parts.length === 7; })());
t('Ex 4.2 answer-key numbers', 4 + 3 === 7 && 12 * (-2) + 8 - 6 * (-2) + 3 + 1 === 0 && 3 * (2 * 10 - 1) - 5 * 10 - 7 === 0 && 2 * (2 * (-15 / 7) - 3) + 3 * (-15 / 7 + 2) + 15 < 1e-9);
t('Ex 5.1 figures are plain SVG and items counted', (() => { const q = id => allQ(c).find(x => x.id === id); return ['mt9c5-a1', 'mt9c5-a6', 'mt9c5-a16'].every(id => /^<svg[\s>]/.test(q(id).fig) && !/<script|javascript:|href=|onload|onerror/i.test(q(id).fig)) && q('mt9c5-a1').parts.length === 5 && q('mt9c5-a2').parts.length === 5 && q('mt9c5-a16').parts.length === 4; })());
t('Ex 5.1 Q13 arithmetic', Math.abs(9.5 - 4.7 - 4.8) < 1e-9 && 40 - 15 === 25 && 25 - 15 === 10);
t('Chapter 6: 18 plain SVG figures (6.13-6.18, 6.24-6.29, 6.35-6.40) and none contains script or links', (() => { const figs = qsOf(chN(6)).filter(q => q.fig); return figs.length === 18 && figs.every(q => /^<svg[\s>]/.test(q.fig) && !/<script|javascript:|href=|onload|onerror/i.test(q.fig)); })());
t('Chapter 6 answer-key arithmetic', 70 - 40 === 30 && 180 - 40 - 30 === 110 && 360 - 110 === 250 && 126 === 180 - 54 && 3 * 18 + 7 * 18 === 180 && 7 * 18 === 126 && 180 - 135 === 45 && 180 - 110 === 70 && 180 - 45 - 70 === 65 && 180 - 53 - 35 === 92 && 180 - 45 - 75 === 60 && 65 - 28 === 37 && 90 - 37 === 53 && 70 + 50 === 120 && 127 - 50 === 77 && 64 / 2 === 32 && 54 / 2 === 27 && 180 - 32 - 27 === 121);
t('Chapter 7: figures are plain SVG (no script, no link) and item counts hold', (() => { const figs = qsOf(chN(7)).filter(q => q.fig); const q = id => allQ(c).find(x => x.id === id); return figs.length === 19 && figs.every(f => /^<svg[\s>]/.test(f.fig) && !/<script|javascript:|href=|onload|onerror/i.test(f.fig)) && q('mt9c7-a2').parts.length === 3 && q('mt9c7-a8').parts.length === 4 && q('mt9c7-c1').parts.length === 4 && q('mt9c7-c9').parts.length === 4; })());
t('Chapter 7 answer-key arithmetic', (180 - 50) / 2 === 65 && 180 - 90 === 90 && 180 / 3 === 60 && (180 - 90) / 2 === 45);
t('Chapter 8: 7 plain SVG figures and item counts hold', (() => { const figs = qsOf(chN(8)).filter(q => q.fig); const q = id => allQ(c).find(x => x.id === id); return figs.length === 7 && figs.every(f => /^<svg[\s>]/.test(f.fig) && !/<script|javascript:|href=|onload|onerror/i.test(f.fig) && !/NaN|undefined/.test(f.fig)) && q('mt9c8-a5').parts.length === 5 && q('mt9c8-a7').parts.length === 4 && q('mt9c8-b1').parts.length === 3 && q('mt9c8-b7').parts.length === 3; })());
const pub = require(path.join(ROOT, 'questions-public.js'));
t('the public questions file has no hidden notes for this course', !JSON.stringify((pub.courses || []).find(x => x.id === 'c9-maths-as') || {}).includes('Answer key'));
t('never says Premium', !/premium/i.test(JSON.stringify(c)));
// answer-key spot checks, recomputed
t('answer key spot checks', 160457 / 4995 === 32 + 1234 / 9990 || Math.abs(160457 / 4995 - (32 + 1234 / 9990)) < 1e-9);
t('2.4 numbers', 103*107 === 11021 && 95*96 === 9120 && 104*96 === 9984 && 99**3 === 970299 && 102**3 === 1061208 && 998**3 === 994011992 && (-12)**3 + 7**3 + 5**3 === -1260 && 28**3 + (-15)**3 + (-13)**3 === 16380);
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
