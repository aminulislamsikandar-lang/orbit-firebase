// SEBA Class 10 Assamese-medium videos in sidebar > Videos > Public Videos: files, list, medium filter, build output.
// Run: node tests/public-videos-as.test.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const V = require(path.join(ROOT, 'publicvideos.js')), html = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  ' + x : '')); } };
const as = V.filter(v => v.med === 'Assamese');
t('45 Assamese Class 10 videos listed', as.length === 45 && as.every(v => v.cls === 10 && v.org === 'seba'));
t('the older English video has no medium lock (everyone in Class 10)', V.find(v => v.id === 'pv-c10-sky-blue') && !V.find(v => v.id === 'pv-c10-sky-blue').med);
t('every video sits in a subject folder: Maths x46, Science x2', V.every(v => v.subject) && V.filter(v => v.subject === 'Mathematics').length === 46 && V.filter(v => v.subject === 'Science').length === 2 && V.find(v => v.id === 'pv-c10as-concave-mirror').subject === 'Science');
t('ids are unique and every file exists', new Set(V.map(v => v.id)).size === V.length && V.every(v => fs.existsSync(path.join(ROOT, 'public/public-videos', v.file))));
t('titles are Assamese script and short', as.every(v => /[\u0980-\u09FF]/.test(v.title) && v.title.length < 60 && /[\u0980-\u09FF]/.test(v.desc)));
for (const v of as) {
  const s = fs.readFileSync(path.join(ROOT, 'public/public-videos', v.file), 'utf8');
  t(v.file + ': one self-contained page (no external script, style, image or font)', /^<!DOCTYPE html>/i.test(s) && !/(src|href)=["']https?:/i.test(s) && !/@import|url\(https?:/i.test(s) && !/fetch\(|XMLHttpRequest/.test(s));
  t(v.file + ': small (under 40 KB) and has canvas, captions and a play button', s.length < 40000 && /<canvas/.test(s) && /id="cap"/.test(s) && /id="pp"/.test(s));
}
// the page filter: class AND (no org or same org) AND (no med or same med)
const m = /PVS\.filter\(v=>(.*?)\)\.forEach/.exec(html);
t('index.html: Public Videos filter checks class, board and medium', !!m && /v\.cls===COURSE\.cls/.test(m[1]) && /v\.org===COURSE\.org/.test(m[1]) && /v\.med===COURSE\.med/.test(m[1]));
if (m) {
  const f = new Function('PVS', 'COURSE', 'return PVS.filter(v=>' + m[1] + ')');
  const list = f(V, { org: 'seba', cls: 10, med: 'Assamese' }).map(v => v.id), eng = f(V, { org: 'seba', cls: 10, med: 'English' }).map(v => v.id);
  t('SEBA 10 Assamese student sees all 46', list.length === 46);
  t('SEBA 10 English student sees only the English ones', eng.length === 3 && eng[0] === 'pv-c10-sky-blue' && eng.every(id => !/c10as/.test(id)));
  t('Class 9 student and a CBSE Class 10 Assamese lock see none of the Assamese videos', f(V, { org: 'seba', cls: 9, med: 'Assamese' }).length === 0 && f(V, { org: 'cbse', cls: 10, med: 'Assamese' }).every(id => !/c10as/.test(id.id)));
  t('no course yet (null) or own course: all listed (old behaviour)', f(V, null).length === V.length && f(V, { own: true }).length === V.length);
}
const bq = fs.readFileSync(path.join(ROOT, 'build-questions.js'), 'utf8');
t('build-questions.js writes org and med into publicvideos.json', /org \? \{ org \}/.test(bq) && /med \? \{ med \}/.test(bq));
const bq0 = fs.readFileSync(path.join(ROOT, 'build-questions.js'), 'utf8');
const sw = fs.readFileSync(path.join(ROOT, 'public/sw.js'), 'utf8');
t('sw.js version moved on', /orbit-shell-v20[3-9]|orbit-shell-v2[1-9]\d/.test(sw));
// no public video speaks: no speech synthesis, no audio element; the sky-blue video has the same player as the rest (bar with Pause, slider, Play again)
for (const f of fs.readdirSync(path.join(ROOT, 'public/public-videos'))) {
  const x = fs.readFileSync(path.join(ROOT, 'public/public-videos', f), 'utf8');
  t(f + ': muted (no speechSynthesis, no <audio>/<video>, no Audio())', !/speechSynthesis|SpeechSynthesisUtterance|<audio|<video|new Audio\(/.test(x));
  t(f + ': same player (id=pp button, id=sl slider, id=rp button, id=cap)', /id="pp"/.test(x) && /id="sl"/.test(x) && /id="rp"/.test(x) && /id="cap"/.test(x));
}
// folders on the page: grouped by subject inside each class; Public Videos is what the Videos menu item opens
t('index.html: Public Videos groups by subject folder (pvfold action, folder icon)', /data-act="pvfold"/.test(html) && /act==='pvfold'/.test(html) && /folder:ic\(/.test(html));
t('index.html: the Videos menu item opens Public Videos first, Get Video is the second tab', /item\('pubvideo','vid','Videos',null,\['getvideo'\]\)/.test(html) && /videos:\[\['pubvideo','Public Videos'\],\['getvideo','Get Video'\]\]/.test(html));
t('build-questions.js writes subject into publicvideos.json', /subject: subject \|\| 'Other'/.test(bq0));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
