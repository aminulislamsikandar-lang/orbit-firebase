// Class 10 Maths (Assamese medium): the redrawn textbook figures (maths10-figs.js).
// Run: node tests/maths10-figs.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const c = require(path.join(ROOT, 'maths10.js'));
const FIGS = require(path.join(ROOT, 'maths10-figs.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const qs = c.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions));
const ids = Object.keys(FIGS);
const all = Object.values(FIGS).flat();

t('maths10-figs: ' + ids.length + ' questions have figures', ids.length >= 60);
t('maths10-figs: every figure is a plain SVG with no script or link', all.every(s => typeof s === 'string' && /^<svg[\s>]/.test(s) && /<\/svg>$/.test(s) && !/<script|javascript:|href=|onload|onerror|<image|<foreignObject/i.test(s)));
t('maths10-figs: every figure is small (under 20 KB)', all.every(s => s.length < 20000));
t('maths10-figs: no empty or NaN coordinates', all.every(s => !/NaN|undefined|Infinity/.test(s)));
t('maths10-figs: each figure belongs to a question and is attached to it (fig or figs)', ids.every(id => { const q = qs.find(x => x.id === id); return q && (Array.isArray(FIGS[id]) ? Array.isArray(q.figs) && q.figs.length === FIGS[id].length : q.fig === FIGS[id]); }));
t('maths10-figs: a question with one figure per item has exactly as many figures as items', ids.every(id => { const q = qs.find(x => x.id === id); return !Array.isArray(FIGS[id]) || (q.parts && q.parts.length === FIGS[id].length); }));
t('maths10-figs: only questions of open chapters get figures', ids.every(id => { const ch = c.chapters.find(x => (x.sections || []).some(s => s.questions.some(q => q.id === id))); return ch && !ch.locked; }));
t('maths10-figs: no two questions share an id', new Set(qs.map(q => q.id)).size === qs.length);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
