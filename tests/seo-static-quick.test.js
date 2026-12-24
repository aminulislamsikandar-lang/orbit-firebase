// Class 6-9 quick revision pages (seo-static/class-N/quick-revision): built, canonical on jonakiai.in, in sitemap, linked from hub.
// Run: node tests/seo-static-quick.test.js
const fs = require('fs'), path = require('path'), cp = require('child_process'), assert = require('assert');
const root = path.join(__dirname, '..'); let n = 0; const ok = (c, m) => { assert(c, m); n++; };
cp.execFileSync(process.execPath, [path.join(root, 'build-seo.js')], { cwd: root, stdio: 'ignore' });
for (const c of [6, 7, 8, 9]) {
  const src = fs.readFileSync(path.join(root, 'seo-static', 'class-' + c, 'quick-revision', 'index.html'), 'utf8');
  const out = fs.readFileSync(path.join(root, 'public', 'class-' + c, 'quick-revision', 'index.html'), 'utf8');
  ok(src.includes('<link rel="canonical" href="https://jonakiai.in/class-' + c + '/quick-revision/">'), 'class ' + c + ': canonical');
  ok(!/ASSEB|Orbit AI Tutor/.test(src) && /not a government website/i.test(src), 'class ' + c + ': Jonaki name, no ASSEB, not-government note');
  ok(/LearningResource/.test(out), 'class ' + c + ': schema added by build');
  ok(fs.readFileSync(path.join(root, 'public', 'class-' + c, 'index.html'), 'utf8').includes('href="/class-' + c + '/quick-revision/"'), 'class ' + c + ': linked from hub');
  ok(fs.readFileSync(path.join(root, 'public', 'sitemap-class-' + c + '.xml'), 'utf8').includes('/class-' + c + '/quick-revision/'), 'class ' + c + ': in sitemap');
}
console.log(n + ' passed, 0 failed');
