// Rules (AI) card: tapping the language that is already open hides the answer; tapping it again shows it; another language shows its own answer.
const fs = require('fs'), path = require('path');
const h = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n); } };
t('rules chips use their own action (the Lesson text card keeps lslang)', /langChips\(c,'rlang'/.test(h) && /act==='lslang'\)\{LS\.to=b\.dataset\.v;draw\(\)\}/.test(h));
t('hidden state is per card and per language (keyed by rkey)', /const RH=new Set\(\)/.test(h) && /RH\.has\(rkey\(c,ch,si\)\)/.test(h));
t('same language toggles hide / show, another language just switches', /b\.dataset\.v===LS\.to&&lget\(k0\)&&lget\(k0\)\.text\)\{RH\.has\(k0\)\?RH\.delete\(k0\):RH\.add\(k0\)\}else LS\.to=b\.dataset\.v/.test(h));
t('a hidden card without text does not break the Rules samjhao button', /r&&r\.text\?\(RH\.has/.test(h) && /data-act="rul"/.test(h));
// behaviour of the toggle, extracted logic
const RH = new Set(); const LS = { to: 'as' }; const store = { k: { text: 'x' } };
const tap = (v, k0) => { if (v === LS.to && store[k0] && store[k0].text) { RH.has(k0) ? RH.delete(k0) : RH.add(k0); } else LS.to = v; };
tap('as', 'k'); t('first tap on the open language hides', RH.has('k'));
tap('as', 'k'); t('second tap shows again', !RH.has('k'));
tap('bn', 'k'); t('another language switches', LS.to === 'bn' && !RH.has('k'));
console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
