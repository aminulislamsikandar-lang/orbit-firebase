const fs = require('fs'), src = fs.readFileSync(__dirname + '/../server.js', 'utf8');
let p = 0, f = 0; const t = (m, c) => { if (c) p++; else { f++; console.log('FAIL ' + m); } };
t('BYOK model list exists and starts with the strongest model', /BYOK_MODELS = .*'gemini-3\.8-flash,gemini-3\.6-flash,gemini-3\.5-flash-lite'/.test(src));
t('parent-key calls use it, shared keys keep MODELS', /opts\.models \|\| \(own\.length \? BYOK_MODELS : MODELS\)/.test(src));
t('env example documents it', /GEMINI_BYOK_MODELS=/.test(fs.readFileSync(__dirname + '/../.env.example', 'utf8')));
console.log(p + ' passed, ' + f + ' failed');
