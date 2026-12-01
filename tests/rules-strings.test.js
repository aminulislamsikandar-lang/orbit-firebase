// firestore.rules may only call string methods that exist in Firestore rules. startsWith() does not exist: a deploy only warns,
// but the check then fails at run time (mentor voice messages and the child's photo / voice replies). Run: node tests/rules-strings.test.js
const rules = require('fs').readFileSync(require('path').join(__dirname, '..', 'firestore.rules'), 'utf8');
let pass = 0, fail = 0;
const t = (name, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name); } };
t('no startsWith / endsWith / includes calls', !/\.(startsWith|endsWith|includes)\s*\(/.test(rules));
const checks = [...rules.matchAll(/\[0:(\d+)\] == '(data:[^']*)'/g)];
t('the three media prefix checks are there', checks.length === 3);
t('every range is exactly as long as its prefix', checks.every(m => +m[1] === m[2].length));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
