// "Solution" button (public/solutions.js + solutions-data.js): ready-made exam-format answers, no AI call.
// Checks: every solution belongs to a real question id, the renderer escapes text and draws ladders / fractions, the button and panel follow the toggle,
// and index.html / sw.js are wired up. Run: node tests/solutions.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

let draws = 0;
const win = { draw: () => { draws++; } };
const ctx = vm.createContext({ window: win, globalThis: win });
vm.runInContext(read('public/solutions-data.js'), ctx);
vm.runInContext(read('public/solutions.js'), ctx);
const S = win.SOLN, D = win.SOLN_DATA;

const ids = Object.keys(D);
t('Chapter 1 has 10 ready solutions', ids.length === 10);
const m10 = read('maths10.js');
t('every solution id is a real question id in maths10.js', ids.every(id => m10.includes("'" + id + "'")), ids.filter(id => !m10.includes("'" + id + "'")).join(','));
t('every solution has blocks or parts', ids.every(id => (D[id].blocks && D[id].blocks.length) || (D[id].parts && D[id].parts.length)));
t('questions with parts: Q1 has 5, Q2 3, Q3 3, Q6 2, Ex1.2 Q3 3 parts', D['m10c1-a1'].parts.length === 5 && D['m10c1-a2'].parts.length === 3 && D['m10c1-a3'].parts.length === 3 && D['m10c1-a6'].parts.length === 2 && D['m10c1-b3'].parts.length === 3);

t('button only for a question that has a solution', S.btn('m10c1-a4').includes('data-act="soln"') && S.btn('nope') === '');
t('panel is empty until the button is on', S.panel('m10c1-a4') === '');
S.toggle('m10c1-a4');
t('toggle opens the panel and redraws', S.isOpen('m10c1-a4') && S.panel('m10c1-a4').includes('সমাধান') && draws === 1);
t('aria-expanded follows the toggle', S.btn('m10c1-a4').includes('aria-expanded="true"'));
S.toggle('m10c1-a4');
t('toggle again closes it', !S.isOpen('m10c1-a4') && S.panel('m10c1-a4') === '');
S.toggle('nope');
t('toggle of an unknown id does nothing', draws === 2);

const h4 = S.render('m10c1-a4');
t('fraction is drawn as stacked numerator / denominator', h4.includes('<span class="sl-fr"><span>306 × 657</span><span>9</span></span>'));
t('bold markers become <b>', h4.includes('<b>দিয়া আছে:</b>'));
const h1 = S.render('m10c1-a1');
t('division ladder for 140 has the rows 2,2,5,7 and the final 1', /<th>2<\/th><td>140<\/td>[\s\S]*<th>2<\/th><td>70<\/td>[\s\S]*<th>5<\/th><td>35<\/td>[\s\S]*<th>7<\/th><td>7<\/td>[\s\S]*<th><\/th><td>1<\/td>/.test(h1));
t('answer box and answers are present', h1.includes('উত্তৰ: 140 = 2² × 5 × 7') && h1.includes('উত্তৰ: 7429 = 17 × 19 × 23'));
t('HTML in text is escaped', S._rich('<img src=x onerror=1> & "q"') === '&lt;img src=x onerror=1&gt; &amp; &quot;q&quot;');
t('known answers: Q2, Q3, Q4, Q7', S.render('m10c1-a2').includes('উত্তৰ: গ.সা.গু. = 6, ল.সা.গু. = 3024') && S.render('m10c1-a3').includes('উত্তৰ: গ.সা.গু. = 1, ল.সা.গু. = 11339') && S.render('m10c1-a4').includes('22338') && S.render('m10c1-a7').includes('36 মিনিট'));

const html = read('public/index.html'), sw = read('public/sw.js');
t('index.html loads both scripts', html.includes('<script src="/solutions-data.js"></script>') && html.includes('<script src="/solutions.js"></script>'));
t('index.html shows the button next to AI Answer and handles the click', html.includes('AI Answer</button>${window.SOLN?SOLN.btn(q.id)') && html.includes("act==='soln'"));
t('Solution button stays reachable when an AI answer already exists', html.includes('SOLN.has(q.id)?`<div class="sl-row"'));
t('service worker caches both files and the shell version was bumped', sw.includes("'/solutions-data.js'") && sw.includes("'/solutions.js'") && /orbit-shell-v18[6-9]|orbit-shell-v1[9]\d/.test(sw));
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let syntaxOk = true; try { scripts.forEach(s => new vm.Script(s)); } catch (e) { syntaxOk = false; console.log(e.message); }
t('inline scripts of index.html still parse', syntaxOk && scripts.length > 0);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
