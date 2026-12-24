// While the login system starts (online, auth not ready, no failure) draw() must keep the landing page, never show the old board list.
// Run: node tests/boot-landing.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
const d = html.slice(html.indexOf('function draw(){'), html.indexOf('function draw(){') + 700);
ok(/if\(!USER&&!AUTH_READY&&!CLOUDFAIL&&navigator\.onLine!==false\)return;/.test(d), 'draw() returns early while auth is starting (online)');
ok(d.indexOf('navigator.onLine!==false)return') < d.indexOf("classList.remove('kidmode')"), 'the guard runs before anything is changed');
ok(/<div id="app"><div class="lpg lpv">/.test(html), 'the landing page is in the static HTML, so it is what stays on screen');
console.log(n + ' passed, 0 failed');
