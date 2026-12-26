// ADRE: locked chapters are filled, the Test bank is valid, and the answer key never reaches students.
const assert = require('assert');
const { courses } = require('../questions.js');
const pub = require('../questions-public.js');
const ADRE = courses.filter(c => c.class === 19 && c.id.startsWith('adre-'));
assert.strictEqual(ADRE.length, 12);
ADRE.forEach(c => c.chapters.forEach(ch => assert(!ch.locked, c.id + ' ch' + ch.no + ' still locked')));
const win = {}; new Function('window', require('fs').readFileSync(__dirname + '/../public/adre-bank.js', 'utf8'))(win);
const bank = win.ADRE_BANK; let n = 0;
ADRE.forEach(c => c.chapters.filter(ch => ch.no < 11).forEach(ch => {
  const b = bank[c.id + '|' + ch.no]; if (!b) return assert.strictEqual(ch.no, 1, c.id + ch.no + ' has no bank');
  assert(b.length >= 5, c.id + ch.no + ' bank too small');
  b.forEach(x => { n++; assert(x.o.length === 4 && new Set(x.o).size === 4 && x.a >= 0 && x.a < 4 && x.q.length >= 8 && x.q.length <= 300 && x.e.length <= 250 && x.o.every(o => o.length <= 150), c.id + ch.no + ' bad item'); });
  assert.strictEqual(ch.sections[0].questions.length, b.length);
}));
assert(n >= 200, 'expected many items, got ' + n);
assert(!JSON.stringify(pub).includes('Answer key (source of truth)'), 'answer key leaked');
console.log('1 passed, 0 failed (' + n + ' bank questions)');
