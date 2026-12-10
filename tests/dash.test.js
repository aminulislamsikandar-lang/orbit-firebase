// Meri progress Dashboard: wired in, same sections as the prototype, sample data clearly labelled.
const fs = require('fs'), vm = require('vm');
let p = 0, f = 0; const t = (m, c) => { if (c) p++; else { f++; console.log('FAIL  ' + m); } };
const H = fs.readFileSync(__dirname + '/../public/index.html', 'utf8'), S = fs.readFileSync(__dirname + '/../public/sw.js', 'utf8'), src = fs.readFileSync(__dirname + '/../public/dash.js', 'utf8');
t('sidebar Meri progress opens the dashboard', /item\('dash','class','Meri progress'\)/.test(H) && /VIEW==='dash'\)body=window\.DASH/.test(H) && /src="\/dash\.js"/.test(H) && /'\/dash\.js'/.test(S));
const run = bd => { const w = { MISSION: { blocksDone: () => bd } }; vm.runInNewContext(src, Object.assign(w, { window: w, globalThis: w })); return w.DASH.viewHTML(); };
const a = run(0), b = run(2);
t('has every prototype section', ['Aaj', 'Is hafte ka lakshya', 'Pichhle 7 din', 'AI Test', 'Chapter ki taiyari', 'Sample data'].every(x => a.includes(x)));
t('Core time follows the Mission blocks done today', />0\/60</.test(a) && />30\/60</.test(b) && /&#10003; Esperto/.test(b));
t('weakest chapter is suggested for tomorrow', /Maths, chapter 3 \(41%\)/.test(a) && /Kamzor/.test(a));
t('no innerHTML in the page script', !/innerHTML/.test(src));
console.log(p + ' passed, ' + f + ' failed');
