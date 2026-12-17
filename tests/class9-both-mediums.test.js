// Class 9 and 10 Assamese and Arabic are the same textbook in both mediums: one course, listed for both. Run: node tests/class9-both-mediums.test.js
const fs = require('fs'), path = require('path');
const CAT = require('../public/catalog.js'), { courses } = require('../questions.js');
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n); } };
const en = CAT.idsFor({ org: 'seba', cls: 9, med: 'English' }, courses), as = CAT.idsFor({ org: 'seba', cls: 9, med: 'Assamese' }, courses);
for (const [cls, ids] of [[9, ['c9-assamese-as', 'c9-arabic-as']], [10, ['c10-assamese', 'c10-arabic-as']]])
  for (const med of ['English', 'Assamese']) for (const id of ids) t(id + ' is in ' + med + ' medium', CAT.idsFor({ org: 'seba', cls, med }, courses).includes(id));
t('other Assamese-medium subjects stay out of English medium', !en.includes('c9-science-as') && !en.includes('c9-maths-as'));
t('English-medium subjects stay out of Assamese medium', !as.includes('c9-science') && !as.includes('c9-maths'));
const PUB = require('../questions-public.js').courses;
t('the app data keeps the both flag', ['c9-assamese-as', 'c9-arabic-as'].every(id => PUB.find(c => c.id === id).both === true));
const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
t('the subject list and the chapter page use the same rule', (html.match(/\(!med\|\|\(c\.medium\|\|'English'\)===med\|\|c\.both\)/g) || []).length === 2);
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
