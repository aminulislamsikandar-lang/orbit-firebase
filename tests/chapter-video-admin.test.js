/* Tests: admin "Chapter video add karo" at the top of the chapter's Videos page (chmenu.js videosAdminHTML, drawn by index.html) -> QVideo.openChapter (qvideo.js).
 * Run: node tests/chapter-video-admin.test.js
 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const cm = rd('public/chmenu.js'), qv = rd('public/qvideo.js'), idx = rd('public/index.html'), rules = rd('firestore.rules');
let pass = 0, fail = 0;
function t(name, ok, extra) { if (ok) { pass++; console.log('PASS  ' + name); } else { fail++; console.log('FAIL  ' + name + (extra ? '  -> ' + extra : '')); } }

t('the Videos page shows the add button and a Hatao per video only when admin info is passed (and the menu card has no admin box any more)', /function videosAdminHTML\(adm\)/.test(cm) && /if \(!adm\) return ''/.test(cm) && /data-cm="addvid"/.test(cm) && /data-cm="delvid"/.test(cm) && !/admBox/.test(cm));
t('index.html passes adm only in Admin mode and draws the box at the top of the Videos page', /QVideo\.active\(\)\?chAdminVids\(c,ch\)/.test(idx) && /CHMENU\.render\(c,ch,\{vids,qn,low:lowData\(\),adm\}\)/.test(idx) && /function chVideosPageHTML/.test(idx) && /CHMENU\.videosAdminHTML\(adm\)/.test(idx));
t('click on addvid opens the chapter dialog for this course and chapter', /a === 'addvid'[^\n]*openChapter\(x\.c\.id, x\.ch\.no\)/.test(cm));
t('delvid uses QVideo.remove (admin check + confirm inside)', /a === 'delvid'[^\n]*QVideo\.remove\(b\.dataset\.id\)/.test(cm));
t('qvideo.js exports openChapter and open takes the chapter info', /openChapter: openChapter/.test(qv) && /function open\(qid, chapInfo\)/.test(qv));
t('chapter records have no qid (both the Backblaze and the Firestore path)', (qv.match(/if \(chap\) delete rec\.qid;/g) || []).length === 2);
t('window.orbitCh gives course, chapter, label and count', /window\.orbitCh=\(courseId,no\)=>/.test(idx) && /chap:true/.test(idx));
t('chapter number 0..99 checked (0 = Revision) and firestore.rules allow a record without qid', /info\.chapter < 0 \|\| info\.chapter > 99/.test(qv) && /get\('qid', ''\) is string/.test(rules));
t('no innerHTML used in qvideo.js code (comments aside)', !/innerHTML/.test(qv.replace(/\/\*[\s\S]*?\*\//g, '')));

// run the card with a fake DOM-free CHMENU: render() must show the box only for admins
global.window = global; global.document = { addEventListener() {}, getElementById() { return null; }, querySelector() { return null; } };
global.localStorage = { getItem() { return null; }, setItem() {} };
global.CHMENU_CORE = require(path.join(ROOT, 'public/chmenu-core.js'));
global.orbitUser = () => ({ uid: 'u1' });
global.QUIZ = { status: () => ({ s: 'none', n: 0 }), pool: () => [] };
delete require.cache[path.join(ROOT, 'public/chmenu.js')];
require(path.join(ROOT, 'public/chmenu.js'));
const c = { id: 'c7-maths', class: 7 }, ch = { no: 2, title: 'Fractions' };
CHMENU.render(c, ch, { vids: [], qn: 0, low: false, adm: null });   // first render sets the chapter key
CHMENU.toggle();   // then the book button opens the card
let html = CHMENU.render(c, ch, { vids: [], qn: 7, low: false, adm: null }).panel;
t('student: the menu card has no add button, and the Videos page box is empty', html.includes('Is chapter ke liye') && !html.includes('Chapter video add karo') && CHMENU.videosAdminHTML(null) === '');
html = CHMENU.render(c, ch, { vids: [{ id: 'v1', title: 'One shot' }], qn: 7, low: false, adm: [{ id: 'v1', title: 'One shot' }] }).panel;
t('admin: the menu card still has no add box (it moved to the Videos page)', html.includes('Is chapter ke liye') && !html.includes('Chapter video add karo'));
html = CHMENU.videosAdminHTML([{ id: 'v1', title: 'One shot' }]);
t('admin: Videos page box has the add button and the video with Hatao', html.includes('Chapter video add karo') && html.includes('data-cm="delvid"') && html.includes('data-id="v1"') && html.includes('One shot'));
html = CHMENU.videosAdminHTML([]);
t('admin with no videos yet: add button only', html.includes('Chapter video add karo') && !html.includes('data-cm="delvid"'));
html = CHMENU.render(c, ch, { vids: [], qn: 0, low: false, adm: [] }).panel;
t('admin with no videos: the Videos row of the menu stays open so the admin can reach the page', !/data-cm="videos"[^>]*disabled/.test(html));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
