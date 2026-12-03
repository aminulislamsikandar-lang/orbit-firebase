// The phone-calls-Gemini relay (relay-core.js): job goes to the right student's phone, answer comes back, nobody else can answer it,
// no phone listening = null (server calls Google itself), a phone that has no internet (status 0) = null.
// Run: node tests/relay.test.js
const { createRelay } = require('../relay-core.js');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const sleep = ms => new Promise(ok => setTimeout(ok, ms));

(async () => {
  // 1. normal round trip
  let R = createRelay({ pollMs: 500, presenceMs: 300 });
  const poll = R.next('u1');
  const p = R.call('u1', { model: 'm1', keyIdx: 0, body: { a: 1 } }, 3000);
  const job = await poll;
  t('job reaches the phone', job && job.model === 'm1' && job.keyIdx === 0 && job.body.a === 1 && /^[0-9a-f]{24}$/.test(job.id));
  t('another student cannot answer it', R.result('u2', job.id, 200, '{"x":1}') === false);
  t('the right student answers', R.result('u1', job.id, 200, '{"candidates":[1]}') === true);
  const out = await p;
  t('server gets status + parsed json', out && out.status === 200 && Array.isArray(out.j.candidates));
  t('a job can only be answered once', R.result('u1', job.id, 200, '{}') === false);

  // 2. nobody polling: null quickly (server falls back to a direct call)
  R = createRelay({ pollMs: 500, presenceMs: 300 });
  const t0 = Date.now(), none = await R.call('u1', { model: 'm1', keyIdx: 0, body: {} }, 3000);
  t('no phone listening -> null', none === null && Date.now() - t0 < 1000);

  // 3. phone has no internet (status 0) -> null
  R = createRelay({ pollMs: 500, presenceMs: 300 });
  const p3 = R.call('u1', { model: 'm1', keyIdx: 0, body: {} }, 3000);
  const j3 = await R.next('u1'); R.result('u1', j3.id, 0, '');
  t('status 0 -> null', (await p3) === null);

  // 4. phone picks the job but never answers -> timeout -> null
  R = createRelay({ pollMs: 500, presenceMs: 300 });
  const p4 = R.call('u1', { model: 'm1', keyIdx: 0, body: {} }, 1200);
  await R.next('u1');
  t('no answer in time -> null', (await p4) === null);

  // 5. a poll that waits and the call comes later (phone polls first)
  R = createRelay({ pollMs: 2000, presenceMs: 300 });
  const w5 = R.next('u1'); await sleep(200);
  const p5 = R.call('u1', { model: 'm2', keyIdx: 1, body: {} }, 3000);
  const j5 = await w5; R.result('u1', j5.id, 429, '{"error":{"code":429}}');
  const o5 = await p5;
  t('a Google error status is passed on as it is', o5 && o5.status === 429 && o5.j.error.code === 429);

  // 6. poll with no job ends with null; closing the poll frees it
  R = createRelay({ pollMs: 200, presenceMs: 100 });
  t('empty poll -> null', (await R.next('u1')) === null);
  let cb; const w6 = R.next('u1', c => { cb = c; }); cb(); t('closed poll resolves null', (await w6) === null);

  // 7. wiring: server and app use the relay
  const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
  const srv = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8'), pk = fs.readFileSync(path.join(ROOT, 'public/parent-key.js'), 'utf8'), idx = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
  t('geminiFor passes the student id', /relayUid: req\.user && req\.user\.uid/.test(srv));
  t('relay routes exist', /app\.post\('\/api\/relay\/next'/.test(srv) && /app\.post\('\/api\/relay\/result'/.test(srv));
  t('api() wraps the call in withRelay', /PARENT_KEY\.withRelay\(go\)/.test(idx));
  t('key test goes through the relay', /withRelay\(\(\) => g\.fetch\(\(g\.ORBIT_API \|\| ''\) \+ '\/api\/byok\/test'/.test(pk));
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
