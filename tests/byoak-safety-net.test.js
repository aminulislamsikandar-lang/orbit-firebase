// BYOAK safety net (server.js gemini()): shared keys only after a real failure of the parent's key, never for a dead key, and only within the daily cap.
const fs = require('fs'), path = require('path'), vm = require('vm');
const s = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
const code = s.slice(s.indexOf('let BYOK_NET_QUOTA'), s.indexOf('function failMsg('));
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n); } };
async function run(ownStatus, { uid = 'u1', allow = true } = {}) {
  const calls = [];
  const ctx = { console: { log() {}, error() {} }, Date, AbortSignal, JSON, Map, Set, Math, Buffer, setTimeout: f => setTimeout(f, 0),
    KEYS: ['SHARED'], MODELS: ['m1'], BYOK_MODELS: ['m1'], FALLBACK: {}, RELAY: { call: async () => null }, keyStart: 0, process: { env: {} }, FSDB: null,
    LIMITS: { createStoredQuota: () => ({ take: async () => allow }) },
    fetch: async (u, o) => {
      const k = o.headers['x-goog-api-key'] || (String(u).match(/key=([^&]+)/) || [])[1]; calls.push(k);
      if (k === 'SHARED') return { ok: true, status: 200, json: async () => ({ candidates: [{ content: { parts: [{ text: 'shared answer' }] } }] }) };
      const body = ownStatus === 401 ? { error: { details: [{ reason: 'API_KEY_INVALID' }] } } : { error: {} };
      return { ok: false, status: ownStatus === 401 ? 400 : ownStatus, json: async () => body, text: async () => JSON.stringify(body) };
    } };
  vm.createContext(ctx); vm.runInContext(code, ctx);
  const r = await ctx.gemini('s', 'p', { userKey: 'OWN', userKeys: ['OWN'], relayUid: uid });
  return { r, shared: calls.includes('SHARED') };
}
(async () => {
  t('Google busy (503): the student gets the shared answer', (await run(503)).r.text === 'shared answer');
  t('dead or fake key: shared keys are not used', !(await run(401)).shared);
  t('daily cap used up: shared keys are not used', !(await run(503, { allow: false })).shared);
  t('no signed-in student: shared keys are not used', !(await run(503, { uid: '' })).shared);
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
