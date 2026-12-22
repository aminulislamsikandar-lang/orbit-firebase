// SSC CGL courses (Quantitative Aptitude and Reasoning): data is valid, the bank matches the course, the key stays hidden, and it is wired into the catalog/rules/index/sw.
const assert = require('assert'), fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const { courses } = require('../questions.js');
const pub = require('../questions-public.js');
const CAT = require('../public/catalog.js');
const win = {}; new Function('window', read('public/adre-bank.js'))(win); new Function('window', read('public/ssc-bank.js'))(win);
assert(win.ADRE_BANK['adre-maths|2'], 'adre bank must survive the ssc bank');
let n = 0;
[['ssc-cgl-maths', 'maths', 'M'], ['ssc-cgl-reasoning', 'reasoning', 'R'], ['ssc-cgl-gk', 'gk', 'G']].forEach(([id, base, badge]) => {
  const c = courses.find(x => x.id === id);
  assert(c && c.class === 19 && c.exam === 'SSC CGL' && c.base === base && c.badge === badge && c.medium === 'English', id + ' missing or wrong');
  assert.strictEqual(c.chapters.length, 8, id);
  c.chapters.forEach(ch => {
    const b = win.ADRE_BANK[id + '|' + ch.no]; assert(b && b.length === 12, id + ' ch' + ch.no + ' bank');
    assert.strictEqual(ch.sections[0].questions.length, b.length);
    assert(!ch.locked && ch.context.includes('Answer key'));
    b.forEach((x, i) => { n++; assert(x.o.length === 4 && new Set(x.o).size === 4 && x.a >= 0 && x.a < 4 && x.q.length >= 8 && x.q.length <= 300 && x.e.length <= 250 && x.o.every(o => o.length <= 150) && ['easy', 'medium', 'hard'].includes(x.l), id + ' ch' + ch.no + ' item ' + (i + 1));
      assert.strictEqual(ch.sections[0].questions[i].text, x.q); assert(new RegExp('Q' + (i + 1) + ' = ' + 'ABCD'[x.a] + '\\.').test(ch.context)); });
  });
  assert(CAT.idsFor({ org: 'ssc', cls: 19, med: 'English' }, courses).includes(id), id + ' not in catalog');
});
assert.strictEqual(n, 288);
const ids = courses.flatMap(c => c.chapters.flatMap(ch => (ch.sections || []).flatMap(s => s.questions.map(q => q.id))));
assert.strictEqual(new Set(ids).size, ids.length, 'duplicate question ids');
const pos = [0, 0, 0, 0]; Object.values(win.ADRE_BANK).forEach(b => b.forEach(x => { if (x.q) pos[x.a]++; }));
const ssc = Object.keys(win.ADRE_BANK).filter(k => k.startsWith('ssc-')).flatMap(k => win.ADRE_BANK[k]); const sp = [0, 0, 0, 0]; ssc.forEach(x => sp[x.a]++);
assert(Math.max(...sp) <= ssc.length * 0.4 && Math.min(...sp) >= ssc.length * 0.1, 'correct answers are bunched on one option: ' + sp);
assert(!JSON.stringify(pub).includes('Answer key and working (SSC'), 'answer key leaked to students');
assert(CAT.orgIds().includes('ssc') && CAT.validLock({ org: 'ssc', cls: 19, med: 'English' }) && !CAT.validLock({ org: 'ssc', cls: 19, med: 'Assamese' }));
assert(/org == 'ssc'[\s\S]{0,120}cls == 19[\s\S]{0,80}'English'/.test(read('firestore.rules')) && read('firestore.rules').includes("'adre', 'ssc'"));
assert(read('public/index.html').indexOf('/ssc-bank.js') > read('public/index.html').indexOf('/adre-bank.js'));
assert(read('public/sw.js').includes('/ssc-bank.js'));
console.log('1 passed, 0 failed (' + n + ' SSC questions)');
