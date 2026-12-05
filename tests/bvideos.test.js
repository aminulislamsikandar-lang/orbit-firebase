// Admin HTML videos (Backblaze or Firestore) are saved on the phone after the first watch (public/bvideos.js) and use the
// lesson-video frame and the app's colours when they are made in Orbit's style (16:9 picture + .ct control bar).
// Run: node tests/bvideos.test.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const B = require('../public/bvideos.js'), L = require('../public/lessonvideos.js');
let pass = 0, fail = 0;
const t = (name, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name); } };

const sw = read('public/sw.js'), idx = read('public/index.html');
t('same cache as lesson videos, so app updates keep it', B.CACHE === L.CACHE && /keep = \[[^\]]*LVIDEOS/.test(sw));
t('service worker keeps the script offline', sw.includes("'/bvideos.js'"));
t('app loads the script after lessonvideos.js', idx.indexOf('<script src="/bvideos.js">') > idx.indexOf('<script src="/lessonvideos.js">'));
t('record keeps its Backblaze key as the version stamp', /key:typeof v\.key==='string'\?v\.key:''/.test(idx));
t('saved copy is tried first, only for free HTML videos', /canSave&&rec\.free\)\{const sv=await SV\.get\(rec\.id,rec\.key\)/.test(idx));
t('a fresh download is saved', /fresh&&canSave&&rec\.free&&typeof s\.code\.html==='string'\)SV\.put\(rec\.id,rec\.key/.test(idx));
t('Orbit-style HTML videos get the lesson frame and the app colours', idx.includes("lesson||orbitStyleVideo(VPH.html)?'':' any'") && idx.includes('isLesson(id)||orbitStyleVideo(VPH.html)?themedVideo(VPH.html)'));
t('removing a video also removes the saved copy', /qvRemoved=[^\n]*SAVED_HTML_VIDEOS\.remove\(id\)/.test(idx));
t('still runs in the script-only sandbox', /function htmlFrame[\s\S]{0,200}'sandbox','allow-scripts'/.test(idx));

// the two page helpers, taken out of index.html as they are
const grab = name => { const m = new RegExp('const ' + name + '=[^\\n]*').exec(idx); return m && m[0]; };
const orbitStyleVideo = eval('(' + grab('orbitStyleVideo').replace(/^const orbitStyleVideo=/, '').replace(/;$/, '') + ')');
const sample = '<!DOCTYPE html><html><head><style>.st{aspect-ratio:16/9}.ct button svg{width:28px;fill:#fff;stroke:#fff}</style></head><body><div class="st"></div><div class="ct"><button id="pp"></button><input id="bar"></div><audio id="a"></audio><script>1</script></body></html>';
t('Orbit-style video is recognised', orbitStyleVideo(sample));
t('any other HTML animation keeps the tall frame', !orbitStyleVideo('<html><body><svg></svg></body></html>'));
const tv = /function themedVideo\(html\)\{[\s\S]*?\n\}/.exec(idx)[0];
global.document = { documentElement: {} };
global.getComputedStyle = () => ({ getPropertyValue: n => ({ '--card': '#ffffff', '--mut': '#666666', '--tx': '#111111' })[n] || '' });
const themedVideo = eval('(' + tv + ')');
const th = themedVideo(sample);
t('filled icons follow the app text colour (visible on a light theme)', /\.ct button svg\{stroke:currentColor;fill:currentColor\}<\/style><\/head>/.test(th) && th.includes('--bar:#ffffff'));
t('outline icons stay outline', /svg\{stroke:currentColor\}<\/style>/.test(themedVideo(sample.replace('fill:#fff', 'fill:none'))));

(async () => {
  const mem = new Map(); let html = sample;
  global.Response = class { constructor(b) { this.b = b; } async text() { return this.b; } };
  global.caches = { open: async () => ({ match: async k => mem.get('https://x.test' + k), put: async (k, r) => { mem.set('https://x.test' + k, r); }, keys: async () => [...mem.keys()].map(url => ({ url })), delete: async r => mem.delete(typeof r === 'string' ? 'https://x.test' + r : r.url) }) };
  t('nothing saved before watching', (await B.get('v1', 'k1')) === null && !B.isSaved('v1'));
  t('a half page is never saved', !(await B.put('v1', 'k1', '<html><body>half')) && mem.size === 0);
  t('first watch saves it', (await B.put('v1', 'k1', html)) && B.isSaved('v1') && mem.size === 1);
  t('second watch comes from the phone', (await B.get('v1', 'k1')) === html);
  t('a new upload (new key) does not use the old copy', (await B.get('v1', 'k2')) === null);
  await B.put('v1', 'k2', html);
  t('saving the new one removes the old one', mem.size === 1 && [...mem.keys()][0].endsWith('?k=k2'));
  await B.put('v2', '', html);
  const f = []; await B.check([{ id: 'v2', kind: 'html', key: '' }, { id: 'm', kind: 'mp4' }], () => f.push(1));
  t('check finds saved ones and ignores mp4', B.isSaved('v2') && !B.isSaved('m'));
  await B.remove('v1');
  t('remove deletes every copy of that id only', !B.isSaved('v1') && mem.size === 1);
  global.caches = { open: async () => { throw new Error('private mode'); } };
  t('no storage: nothing breaks, it just plays online', (await B.get('v2', '')) === null && !(await B.put('v3', '', html)));
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
