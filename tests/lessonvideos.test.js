// Lesson videos (public/lessonvideos.js): the files exist and are self-contained, show on the right chapter, are saved after the first watch and kept across app updates.
// Run: node tests/lessonvideos.test.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const L = require('../public/lessonvideos.js'), Q = require('../questions-public');
let pass = 0, fail = 0;
const t = (name, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name); } };
t('nine videos, unique ids', L.LIST.length === 9 && new Set(L.LIST.map(v => v.id)).size === 9);
t('every video belongs to a real chapter', L.LIST.every(v => Q.courses.some(c => c.id === v.course && c.chapters.some(ch => ch.no === v.chapter))));
t('chapter 1 has five, chapter 3 has four, other courses none', L.forChapter('c7-grammar-as', 1).length === 5 && L.forChapter('c7-grammar-as', 3).length === 4 && !L.forChapter('c7-english', 1).length);
for (const v of L.LIST) {
  const h = read('public/lesson-videos/' + v.file);
  t(v.file + ': a whole self-contained page (no network, storage or cookies)', /<audio\b/.test(h) && /<\/html>\s*$/i.test(h) && !/localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|XMLHttpRequest|https?:\/\//.test(h));
}
const sw = read('public/sw.js'), idx = read('public/index.html');
t('service worker keeps the saved videos on update and keeps the list offline', sw.includes("'" + L.CACHE + "'") && /keep = \[[^\]]*LVIDEOS/.test(sw) && sw.includes("'/lessonvideos.js'"));
t('app loads the list and plays in the script-only sandbox', idx.includes('<script src="/lessonvideos.js">') && idx.includes("act==='vpage'") && idx.includes('htmlFrame(VPH.title') && /function htmlFrame[\s\S]{0,200}'sandbox','allow-scripts'/.test(idx));
(async () => {
  const mem = new Map(); let net = 0, online = true, body = '<html><audio></audio></html>';
  global.Response = class { constructor(b) { this.b = b; } async text() { return this.b; } };
  global.caches = { open: async () => ({ match: async k => mem.get('https://x.test' + k), put: async (k, r) => { mem.set('https://x.test' + k, r); }, keys: async () => [...mem.keys()].map(url => ({ url })), delete: async r => mem.delete(r.url) }) };
  global.fetch = async () => { net++; if (!online) throw new Error('offline'); return { ok: true, text: async () => body }; };
  const id = L.LIST[0].id, id2 = L.LIST[1].id;
  mem.set('https://x.test/lesson-videos/' + L.LIST[0].file + '?v=0', new Response('old'));
  t('nothing is saved before watching', !L.isSaved(id));
  await L.load(id);
  t('first watch downloads and saves, old version removed', net === 1 && L.isSaved(id) && mem.size === 1);
  online = false;
  t('second watch comes from the phone, even offline', (await L.load(id)) === body && net === 1);
  t('a video never watched fails offline', await L.load(id2).then(() => false, () => true));
  online = true; body = '<html>half';
  t('a half page is refused and not saved', await L.load(id2).then(() => false, () => true) && mem.size === 1 && !L.isSaved(id2));
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
