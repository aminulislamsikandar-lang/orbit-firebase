// SSC CHSL: four subjects, valid rows, the Test bank matches chsl.js, the answer key is not in the student download.
const assert = require('assert');
const fs = require('fs');
const { courses } = require('../questions.js');
const pub = require('../questions-public.js');
const CAT = require('../public/catalog.js');
const chsl = require('../chsl.js');
const mine = courses.filter(c => c.id.startsWith('chsl-'));
assert.strictEqual(mine.length, 4);
assert.deepStrictEqual(CAT.idsFor({ org: 'chsl', cls: 19, med: 'English' }, courses), mine.map(c => c.id));
const win = {}; new Function('window', fs.readFileSync(__dirname + '/../public/chsl-bank.js', 'utf8'))(win);
assert.deepStrictEqual(win.ADRE_BANK, chsl.bank, 'public/chsl-bank.js is out of date with chsl.js');
let n = 0;
Object.values(chsl.bank).forEach(rows => rows.forEach(x => { n++; assert(x.o.length === 4 && new Set(x.o).size === 4 && x.a >= 0 && x.a < 4 && x.e.length > 0 && x.e.length <= 250); }));
assert(!JSON.stringify(pub.courses.filter(c => c.id.startsWith('chsl-'))).includes('Answer key'), 'answer key leaked');
assert(/org == 'chsl'[\s\S]{0,200}cls == 19[\s\S]{0,120}'English'/.test(fs.readFileSync(__dirname + '/../firestore.rules', 'utf8')), 'rules allow the CHSL lock');
console.log('1 passed, 0 failed (' + n + ' CHSL questions)');
