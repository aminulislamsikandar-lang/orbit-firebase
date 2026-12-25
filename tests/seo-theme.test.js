// Every generated content page uses the Jonaki landing theme (green bar, dropdown menu, footer) and stays free of scripts other than the redirect and JSON-LD.
const fs = require('fs'), path = require('path'), cp = require('child_process');
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m) } };
const root = path.join(__dirname, '..');
cp.execFileSync(process.execPath, [path.join(root, 'build-seo.js')], { cwd: root, stdio: 'ignore' });
const files = ['seba-class-10-notes', 'learn', 'class-10', 'class-6/quick-revision', 'class-10/maths-formulas', 'exam-updates', 'exam-updates/adre-grade-3', 'class-10/science/magnetic-effects-of-electric-current'];
for (const f of files) {
  const p = path.join(root, 'public', f, 'index.html'); ok(fs.existsSync(p), f + ': exists'); if (!fs.existsSync(p)) continue;
  const h = fs.readFileSync(p, 'utf8');
  ok(/<body class="jv">/.test(h) && /class="jb"/.test(h) && /class="jn"/.test(h) && /class="jf"/.test(h), f + ': header, menu and footer');
  for (const t of ['Notes', 'Books', 'Boards', 'Govt exams', 'Exam updates', 'More']) ok(h.includes('class="jt" tabindex="0">' + t), f + ': menu group ' + t);
  ok(/<h1[ >]/.test(h) && (h.match(/<h1[ >]/g) || []).length === 1, f + ': exactly one h1');
  const sc = (h.match(/<script[^>]*>/g) || []).filter(x => !/ld\+json/.test(x)); ok(sc.length <= (f === 'exam-updates' || f === 'seba-class-10-notes' ? 2 : 1), f + ': no scripts except the old-host redirect (and the exam search box, and the medium switch on the SEBA notes page)');
  ok(!/prefers-color-scheme:dark\)\{body\{background:#111/.test(h) || /color-scheme:light/.test(h), f + ': light theme forced');
}
console.log(pass + ' passed, ' + fail + ' failed'); if (fail) process.exit(1);
