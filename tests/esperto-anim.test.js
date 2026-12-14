// Esperto picture animations: an OPTIONAL setting that is OFF by default. This checks the data, the files and that nothing changes while it is off.
// Run: node tests/esperto-anim.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

const win = {};
vm.runInNewContext(read('public/esperto-anim.js'), { window: win, encodeURIComponent });
const A = win.ESPERTO_ANIMS || [];
t('there are animations and a background builder', A.length >= 3 && typeof win.ESPERTO_ANIM_BG === 'function');
t('animation ids are unique', new Set(A.map(a => a.id)).size === A.length);
t('backgrounds are SVG data addresses (clean and dirty differ)', /^data:image\/svg\+xml/.test(win.ESPERTO_ANIM_BG('yard')) && win.ESPERTO_ANIM_BG('yard') !== win.ESPERTO_ANIM_BG('dirty'));

const ASSAMESE = /[\u0980-\u09FF]/;
let spriteUsed = new Set(), badItem = 0, badCap = 0, badBg = 0;
A.forEach(a => {
  t(a.id + ': has class, subject, title, about and 3+ steps', a.cls && a.subject && a.title && a.title.as && a.title.en && a.about && a.steps.length >= 3);
  a.steps.forEach((st, i) => {
    if (!st.cap || !ASSAMESE.test(st.cap.as || '') || !(st.cap.en || '').trim()) badCap++;
    if (!['yard', 'dirty'].includes(st.bg)) badBg++;
    const keys = st.items.map(x => x[0]);
    if (new Set(keys).size !== keys.length) badItem++;
    st.items.forEach(it => {
      spriteUsed.add(it[1]);
      if (!fs.existsSync(path.join(ROOT, 'public/esperto-anim', it[1] + '.webp'))) badItem++;
      if (!(it[2] >= 0 && it[2] <= 100 && it[3] >= 0 && it[3] <= 100 && it[4] > 0 && it[4] <= 40)) badItem++;
    });
  });
});
t('every step has an Assamese and an English caption', badCap === 0, 'bad: ' + badCap);
t('every step uses a known background', badBg === 0);
t('every sprite exists, positions are inside the scene, keys are unique per step', badItem === 0, 'bad: ' + badItem);

const files = fs.readdirSync(path.join(ROOT, 'public/esperto-anim')).filter(f => f.endsWith('.webp'));
const size = files.reduce((n, f) => n + fs.statSync(path.join(ROOT, 'public/esperto-anim', f)).size, 0);
t('36 sprites, all real WebP, under 1.2 MB in total', files.length === 36 && size < 1.2 * 1024 * 1024 &&
  files.every(f => fs.readFileSync(path.join(ROOT, 'public/esperto-anim', f)).subarray(8, 12).toString() === 'WEBP'), files.length + ' files, ' + size);

// page wiring
const H = read('public/esperto.html');
t('animation is OFF unless the student turned it on', /function animOn\(\)\{return store\.get\('anim','0'\)==='1'\}/.test(H));
t('the settings switch starts off and has a label', /id="animOn" role="switch" aria-checked="false"/.test(H) && /Animation explanation/.test(H));
t('animation tools are added only when it is on and the chapter has animations', /function buildTools\(\)\{\s*const t=MBP\?\[MB\.tool\(\)\]:\[BOARD_TOOL\];\s*if\(!MBP&&animsHere\(\)\.length\)/.test(H) && /function animsHere\(\)\{\s*if\(!animOn\(\)\)return \[\];/.test(H));
t('with it off the prompt gets nothing extra', /function animGuide\(\)\{\s*const list=animsHere\(\);if\(!list\.length\)return '';/.test(H));
t('show_on_board is unchanged', /name:'show_on_board',description:'Show a short title and 1 to 8 short lines \(steps, formula, sum or key words\) on the student screen while you explain by voice\.',parameters:\{type:'OBJECT',properties:\{title:\{type:'STRING'\},lines:\{type:'ARRAY',items:\{type:'STRING'\}\}\},required:\['lines'\]\}/.test(H));
t('the session setup asks buildTools() for its tools', /tools:\[\{functionDeclarations:buildTools\(\)\}\]/.test(H));
t('the tool call handler answers show_animation and next_step', /fc\.name==='show_animation'\)res=animTool\('show'/.test(H) && /fc\.name==='next_step'\)res=animTool\('next'/.test(H));
t('the panel is hidden by default', /<div id="anim" class="hide"/.test(H));
t('the page loads esperto-anim.js after esperto-data.js', H.indexOf('/esperto-data.js') > 0 && H.indexOf('/esperto-anim.js') > H.indexOf('/esperto-data.js'));
t('the panel icons are thin line SVG (no emoji) and have labels', ['aprev', 'anext', 'aclose'].every(id => new RegExp('id="' + id + '" aria-label="[^"]+"><svg class="ic"').test(H)));
const NEWUI = H.slice(H.indexOf('<div id="anim"'), H.indexOf('<div id="chat">')) + read('public/esperto-anim.js');
t('no emoji in the new screens or data', !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(NEWUI));
t('no innerHTML / eval / document.write in the animation code', !/innerHTML|eval\(|document\.write/.test(read('public/esperto-anim.js')) && !/innerHTML\s*=/.test(H.slice(H.indexOf('picture animations (optional'), H.indexOf('study packs (public'))));
t('the page offers a way to close it, and moving between steps', /\$\('aclose'\)\.onclick=animClose/.test(H) && /\$\('anext'\)\.onclick/.test(H) && /\$\('aprev'\)\.onclick/.test(H));
t('motion respects reduced-motion', /prefers-reduced-motion:reduce\)\{#ascene>img\.sp/.test(H));

const SW = read('public/sw.js');
t('the service worker keeps esperto-anim.js for offline', /'\/esperto-anim\.js'/.test(SW));
t('the packs for Class 3 Social Science still exist (default Esperto untouched)', /ESPERTO_PACKS/.test(read('public/esperto-data.js')));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
