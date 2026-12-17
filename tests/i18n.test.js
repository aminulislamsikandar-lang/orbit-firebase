// App language (public/i18n.js): every row has Assamese and Bengali, no duplicates, English by default. Run: node tests/i18n.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'i18n.js'), 'utf8');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
function load(lang, view) {
  const g = { document: { documentElement: {}, body: null, addEventListener() {} }, localStorage: { getItem: () => lang, setItem() {} }, MutationObserver: class { observe() {} } };
  g.window = g; vm.runInNewContext(src, g); return g.I18N;
}
const def = load(null), hg = load('hg'), en = load('en'), as = load('as'), bn = load('bn');
ok(def.lang() === 'en' && def.t('Apna course chuno') === 'Choose your course', 'English is the default');
ok(hg.lang() === 'hg' && hg.t('Apna course chuno') === 'Apna course chuno', 'Hinglish changes nothing');
ok(en.t('Apna course chuno') === 'Choose your course' && en.t('Home') === 'Home', 'English');
ok(as.t(' Home ') === ' মূল পৃষ্ঠা ' && bn.t('16 chapters') === '16টি অধ্যায়', 'Assamese and Bengali, spaces kept, numbers filled in');
ok(as.t('Photosynthesis is a process.') === 'Photosynthesis is a process.', 'text that is not in the list is left alone');
const keys = as._rows.map(r => r[0]);
ok(new Set(keys).size === keys.length, 'no sentence is listed twice: ' + keys.filter((k, i) => keys.indexOf(k) !== i));
ok(as._rows.every(r => r.length === 4 && r[2] && r[3]), 'every row has Assamese and Bengali');
console.log(n + ' passed, 0 failed');
