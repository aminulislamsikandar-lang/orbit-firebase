// Class 9 English Grammar is the Class 10 book, listed for both Class 9 mediums. Run: node tests/class9grammar.test.js
const assert = require('assert'), QUIZ = require('../questions'), CAT = require('../public/catalog');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
const get = id => QUIZ.courses.find(c => c.id === id), ten = get('c10-grammar');
for (const [id, med, prefix] of [['c9-grammar', 'English', 'g9c'], ['c9-grammar-as', 'Assamese', 'g9a']]) {
  const c = get(id);
  ok(c && c.class === 9 && (c.medium || 'English') === med && c.chapters.length === ten.chapters.length, id + ' exists with every chapter');
  ok(!/Class 10/.test(JSON.stringify(c)) && JSON.stringify(c).includes('"id":"' + prefix), id + ' says Class 9 and has its own question ids');
  const ids = CAT.idsFor({ org: 'seba', cls: 9, med }, QUIZ.courses);
  ok(ids.filter(x => /grammar/.test(x)).join() === id, 'Class 9 ' + med + ' medium shows exactly its grammar');
}
console.log(n + ' passed, 0 failed');
