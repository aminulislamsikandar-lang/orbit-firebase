// Hand-written revision pages (seo-static/): copied by build-seo.js, in the sitemap, linked from the class hub, no leftover "ASSEB".
// Run: node tests/seo-static.test.js
const fs = require('fs'), path = require('path'), cp = require('child_process'), assert = require('assert');
const root = path.join(__dirname, '..');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
const src = path.join(root, 'seo-static', 'class-10');
const slugs = fs.readdirSync(src).filter(d => fs.existsSync(path.join(src, d, 'index.html')));
ok(slugs.length >= 2, 'the Class 10 revision pages are tracked in seo-static/');   // the maths formula sheet is generated now (formula-pages.js)
cp.execFileSync(process.execPath, [path.join(root, 'build-seo.js')], { cwd: root, stdio: 'ignore' });
const hub = fs.readFileSync(path.join(root, 'public', 'class-10', 'index.html'), 'utf8');
const sm = fs.readFileSync(path.join(root, 'public', 'sitemap-class-10.xml'), 'utf8');
for (const s of slugs) {
  const html = fs.readFileSync(path.join(src, s, 'index.html'), 'utf8'), out = path.join(root, 'public', 'class-10', s, 'index.html');
  const strip = x => x.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '').replace(/\s+/g, ''), srcBody = strip(html.slice(html.indexOf('<h1'), html.indexOf('</body>')));
  ok(fs.existsSync(out) && strip(fs.readFileSync(out, 'utf8')).includes(srcBody) && /class="jv"/.test(fs.readFileSync(out, 'utf8')) && /LearningResource/.test(fs.readFileSync(out, 'utf8')), s + ': built to public/ with its content, the Jonaki theme and Course schema');
  ok(/<title>[^<]{10,}<\/title>/.test(html) && /<meta name="description" content="[^"]{30,}"/.test(html) && html.includes('<link rel="canonical" href="https://jonakiai.in/class-10/' + s + '/">'), s + ': has a title, a description and its own canonical link');
  ok(!/ASSEB/.test(html) && /not a government website/i.test(html), s + ': names SEBA (not ASSEB) and says Jonaki is not a government site');
  ok(hub.includes('href="/class-10/' + s + '/"'), s + ': linked from the Class 10 hub');
  ok(sm.includes('<loc>https://jonakiai.in/class-10/' + s + '/</loc>'), s + ': in the Class 10 sitemap');
}
// Chapter-wise maths formula sheets (Class 9 and 10, both mediums)
for (const [cls, dir, count] of [[10, 'maths-formulas', 14], [10, 'maths-formulas-assamese', 14], [9, 'maths-formulas', 15], [9, 'maths-formulas-assamese', 13]]) {
  const base = '/class-' + cls + '/' + dir + '/', read = u => fs.readFileSync(path.join(root, 'public', u, 'index.html'), 'utf8'), map = fs.readFileSync(path.join(root, 'public', 'sitemap-class-' + cls + '.xml'), 'utf8');
  const chs = fs.readdirSync(path.join(root, 'public', base)).filter(d => d !== 'index.html');
  ok(chs.length === count && map.includes(base + '</loc>') && read('/class-' + cls + '/').includes('href="' + base + '"'), base + ': hub with every chapter, in the sitemap and linked from the class hub');
  for (const c of chs) { const h = read(base + c + '/'); ok(h.includes('<link rel="canonical" href="https://jonakiai.in' + base + c + '/">') && /hreflang=/.test(h) && /class="fe"/.test(h) && !/\{[^{}<>]*\|/.test(h.slice(h.indexOf('<main'))) && map.includes(base + c + '/</loc>'), base + c + ': canonical, language link, example, fractions rendered, in sitemap'); }
}
console.log(n + ' passed, 0 failed');
