// SSC CGL Quantitative Aptitude course: data is valid, the bank matches the course, the key stays hidden, and it is wired into the catalog/rules/index/sw.
const assert = require('assert'), fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const { courses } = require('../questions.js');
const pub = require('../questions-public.js');
const CAT = require('../public/catalog.js');
const c = courses.find(x => x.id === 'ssc-cgl-maths');
assert(c && c.class === 19 && c.exam === 'SSC CGL' && c.base === 'maths' && c.medium === 'English', 'course missing or wrong');
assert.strictEqual(c.chapters.length, 8);
const win = {}; new Function('window', read('public/adre-bank.js'))(win); new Function('window', read('public/ssc-bank.js'))(win);
assert(win.ADRE_BANK['adre-maths|2'], 'adre bank must survive the ssc bank');
let n = 0;
c.chapters.forEach(ch => {
  const b = win.ADRE_BANK['ssc-cgl-maths|' + ch.no]; assert(b && b.length === 12, 'ch' + ch.no + ' bank');
  assert.strictEqual(ch.sections[0].questions.length, b.length);
  assert(!ch.locked && ch.context.includes('Answer key'));
  b.forEach((x, i) => { n++; assert(x.o.length === 4 && new Set(x.o).size === 4 && x.a >= 0 && x.a < 4 && x.q.length >= 8 && x.q.length <= 300 && x.e.length <= 250 && x.o.every(o => o.length <= 150) && ['easy', 'medium', 'hard'].includes(x.l), 'ch' + ch.no + ' item ' + (i + 1));
    assert.strictEqual(ch.sections[0].questions[i].text, x.q); assert(new RegExp('Q' + (i + 1) + ' = ' + 'ABCD'[x.a] + '\\.').test(ch.context)); });
});
assert.strictEqual(n, 96);
assert(!JSON.stringify(pub).includes('Answer key and working (SSC'), 'answer key leaked to students');
assert(CAT.orgIds().includes('ssc') && CAT.validLock({ org: 'ssc', cls: 19, med: 'English' }) && !CAT.validLock({ org: 'ssc', cls: 19, med: 'Assamese' }));
assert(CAT.idsFor({ org: 'ssc', cls: 19, med: 'English' }, courses).includes('ssc-cgl-maths'));
assert(/org == 'ssc'[\s\S]{0,120}cls == 19[\s\S]{0,80}'English'/.test(read('firestore.rules')) && read('firestore.rules').includes("'adre', 'ssc'"));
assert(read('public/index.html').indexOf('/ssc-bank.js') > read('public/index.html').indexOf('/adre-bank.js'));
assert(read('public/sw.js').includes('/ssc-bank.js'));
console.log('1 passed, 0 failed (' + n + ' SSC questions)');
