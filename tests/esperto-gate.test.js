// Esperto mic noise gate: silence is not sent to Google (it used to hear a voice in a quiet room); speech still goes through with a short lead-in and tail.
// Run: node tests/esperto-gate.test.js
const fs = require('fs'), path = require('path');
const H = fs.readFileSync(path.join(__dirname, '..', 'public', 'esperto.html'), 'utf8');
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n); } };
const m = H.match(/let noiseFloor=[^\n]*\nfunction gateQuiet[\s\S]*?\n\}\n/);
t('gate code exists', !!m);
const mk = new Function(m[0] + 'return{gateQuiet,push:x=>gatePre.push(x),pre:()=>gatePre};');
const g = mk();
let sent = 0; for (let i = 0; i < 100; i++) if (g.gateQuiet(0.004).send) sent++;
t('quiet room sends nothing', sent === 0);
t('room hiss around 0.01 sends nothing', (() => { const x = mk(); let n = 0; for (let i = 0; i < 100; i++) if (x.gateQuiet(0.01).send) n++; return n === 0; })());
const v = mk(); v.push('a'); v.push('b');
const r = v.gateQuiet(0.1);
t('speech is sent and brings the 2 lead-in chunks', r.send && r.pre && r.pre.length === 2);
let tail = 0; for (let i = 0; i < 30; i++) if (v.gateQuiet(0.003).send) tail++;
t('about 1.2 s of quiet is still sent after speech, then it stops', tail >= 10 && tail <= 13);
t('the gate is only applied while Esperto is not talking', /rms>=gate&&\(gate>0\|\|q\.send\)/.test(H));
console.log('esperto-gate: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
