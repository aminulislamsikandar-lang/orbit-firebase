// Kid mode free tier: the settings and the decision (kidplan-core.js), and the new routes on the real server (they need a login). Run: node tests/kidplan.test.js
const { spawn } = require('child_process'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const K = require(path.join(ROOT, 'kidplan-core.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

let c = K.readConfig({});
t('default: OFF, 10 minutes, free topics A se Z + ABC Levels + 123 Games', c.on === false && c.seconds === 600 && c.modes.join() === 'alpha,abclv,numg');
c = K.readConfig({ KID_FREE_PLAN: ' ON ', KID_FREE_SECONDS: '900', KID_FREE_MODES: 'alpha, abc ,Bad Mode,x,poem,alpha,<img>' });
t('on (any case), own seconds, topic list cleaned (spaces, junk, duplicates dropped)', c.on === true && c.seconds === 900 && c.modes.join() === 'alpha,abc,poem');
c = K.readConfig({ KID_FREE_SECONDS: '5', KID_FREE_MODES: '   ' });
t('silly seconds fall back; an empty topic list means the default', c.seconds === 600 && c.modes.join() === 'alpha,abclv,numg' && K.readConfig({ KID_FREE_SECONDS: '99999999' }).seconds === 600);
t('a long topic list is cut at 30', K.readConfig({ KID_FREE_MODES: Array.from({ length: 80 }, (_, i) => 'm' + i + 'x').join(',') }).modes.length === 30);
const on = K.readConfig({ KID_FREE_PLAN: 'on' });
t('decide: free account has the time left, never below 0', JSON.stringify(K.decide({ cfg: on, plus: false, admin: false, used: 100 })) === '{"limited":true,"left":500}' && K.decide({ cfg: on, plus: false, admin: false, used: 9999 }).left === 0);
t('decide: the Kid plan, an admin, or the feature off is never limited', K.decide({ cfg: on, plus: true, admin: false, used: 9999 }).limited === false && K.decide({ cfg: on, plus: false, admin: true, used: 9999 }).limited === false && K.decide({ cfg: K.readConfig({}), plus: false, admin: false, used: 9999 }).limited === false);

function start(env) {
  const port = 20000 + Math.floor(Math.random() * 20000);
  const p = spawn(process.execPath, [path.join(ROOT, 'server.js')], { env: { ...process.env, FIREBASE_PROJECT_ID: 'dummy-project', PORT: String(port), ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
  let out = ''; p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
  const ready = new Promise((res, rej) => { const iv = setInterval(() => { if (/running on port/.test(out)) { clearInterval(iv); res(); } }, 50); setTimeout(() => { clearInterval(iv); rej(new Error('server did not start: ' + out.slice(-300))); }, 15000); });
  return { p, ready, base: 'http://127.0.0.1:' + port };
}
(async () => {
  const S = start({}); await S.ready;
  try {
    for (const route of ['/api/kidplan', '/api/pay/quote', '/api/pay/order']) {
      const r = await fetch(S.base + route, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
      t(route + ' needs a login (401)', r.status === 401, 'got ' + r.status);
    }
    const r = await fetch(S.base + '/api/kidplan', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer not-a-real-token' }, body: '{"secs":5}' });
    t('a fake token on /api/kidplan is refused too', r.status === 401, 'got ' + r.status);
  } finally { S.p.kill(); }
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH ' + (e && e.message || e)); process.exit(1); });
