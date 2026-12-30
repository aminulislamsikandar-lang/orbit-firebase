// Landing top bar menus: Notes / Boards / Govt exams / Exam updates / More, real links, dropdown on hover or tap, one Menu button on phones.
// Run: node tests/landing-nav.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'public', 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'public', 'landing.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'public', 'landing.js'), 'utf8');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
const navs = html.match(/<nav class="lp-nav"[\s\S]*?<\/nav>/g) || [];
ok(navs.length === 2, 'the menu is in the page header and in the signed-out re-render (gateHTML)');
ok(navs[0] === navs[1], 'both copies are identical');
for (const g of ['Class notes', 'Revision &amp; practice', 'Govt exams', 'Books &amp; PYQs', 'Exam updates', 'Help']) ok(new RegExp('class="lp-dt"[^>]*>' + g + ' <i>').test(navs[0]), g + ' group exists');
const hrefs = [...navs[0].matchAll(/href="([^"]+)"/g)].map(m => m[1]);
ok(hrefs.length >= 20, 'real links, readable without JavaScript');
for (const h of hrefs) {
  const p = path.join(root, 'public', h.replace(/^\//, ''));
  const src = path.join(root, 'seo-static', h.replace(/^\//, ''));
  const built = /^\/(class-\d+|learn|notes|boards|govt-exams|exam-updates|seba-class-10-notes|assam-[a-z0-9-]+-pyq)\//.test(h);   // written by build-seo.js
  ok(built || (/\.html$/.test(h) && fs.existsSync(p)) || fs.existsSync(p + 'index.html') || fs.existsSync(path.join(p, 'index.html')) || fs.existsSync(src), 'link target is a real page: ' + h);
}
ok(/\.lp-dd:hover \.lp-menu/.test(css) && /\.lp-dd\.open \.lp-menu/.test(css), 'opens on hover and on tap');
ok(/@media\(max-width:720px\)[\s\S]*\.lp-nav\.open \.lp-groups/.test(css), 'phones: one Menu button opens all groups');
ok(/lp-dt, \.lpv \.lp-mt/.test(js) && /Escape/.test(js), 'tap toggles, outside click and Escape close');
ok((html.match(/<section id="visitors"/g) || []).length === 2 && (html.match(/id="launched"/g) || []).length === 2, 'visitor cards and launch date stay after the signed-out re-render');
console.log(n + ' passed, 0 failed');
