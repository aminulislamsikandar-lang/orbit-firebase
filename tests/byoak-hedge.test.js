// BYOAK (server.js gemini() for a student with a parent key): ONLY the parent's key is ever used (never shared keys, Groq, OpenRouter),
// a failing model is followed by the next one, a silent model is hedged by the next one, and nothing runs past the time cap.
// Run: node tests/byoak-hedge.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const s = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
const code = s.slice(s.indexOf('function geminiOwn'), s.indexOf('function failMsg('));
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  ' + x : '')); } };
const okBody = txt => ({ candidates: [{ content: { parts: [{ text: txt }] } }] });
// plan(model, n) -> { ms, status, text } for the n-th call of that model
async function run(plan, opts = {}) {
  const calls = [], t0 = Date.now();
  const ctx = { console: { log() {}, error() {} }, Date, AbortSignal, JSON, Map, Set, Math, Buffer, setTimeout, clearTimeout, Promise,
    KEYS: ['SHARED'], MODELS: ['m1', 'm2', 'm3'], BYOK_MODELS: ['m1', 'm2', 'm3'], keyStart: 0, process: { env: {} },
    FALLBACK: { groq: { name: 'Groq', key: () => 'G', models: () => ['g'], url: 'https://groq.test', headers: {}, maxTok: 100 } },
    RELAY: { call: async () => null },
    fetch: async (u, o) => {
      const key = o.headers['x-goog-api-key'] || '', model = (String(u).match(/models\/([^:]+):/) || [])[1];
      const n = calls.filter(c => c.model === model).length; calls.push({ model, key, at: Date.now() - t0 });
      if (!/generativelanguage/.test(u)) return { ok: true, status: 200, json: async () => okBody('BACKUP') };
      const p = plan(model, n);
      await new Promise(ok => setTimeout(ok, p.ms || 0));
      const body = p.status ? (p.status === 400 ? { error: { details: [{ reason: 'API_KEY_INVALID' }] } } : { error: {} }) : okBody(p.text);
      return { ok: !p.status, status: p.status || 200, json: async () => body };
    } };
  vm.createContext(ctx); vm.runInContext(code, ctx);
  const r = await ctx.gemini('s', 'p', { userKey: 'OWNKEY', userKeys: ['OWNKEY'], relayUid: '', ...opts });
  return { r, calls, ms: Date.now() - t0, onlyOwn: calls.every(c => c.key === 'OWNKEY') };
}
(async () => {
  let x = await run(() => ({ status: 503 }), { budgetMs: 40000 });
  t('every model busy (503): only the parent key was used, no shared key, no Groq/OpenRouter', x.calls.length > 1 && x.onlyOwn && x.r.status === 503 && !x.r.text);
  t('busy: stops after 3 rounds of the models, not forever', x.calls.length === 9, 'calls=' + x.calls.length);
  x = await run(m => (m === 'm1' ? { status: 503 } : m === 'm2' ? { status: 504 } : { text: 'third works' }));
  t('first models fail fast: the next model answers at once', x.r.text === 'third works' && x.ms < 1500 && x.onlyOwn);
  x = await run(m => (m === 'm1' ? { ms: 3000, text: 'slow' } : { ms: 100, text: 'quick' }), { hedgeMs: 300 });
  t('a silent model is not cancelled: the next model starts beside it and the first answer wins', x.r.text === 'quick' && x.calls.length === 2 && x.ms < 1500);
  x = await run(() => ({ status: 400 }));
  t('dead key (API_KEY_INVALID): ONE request, status 400-as-key error, no other models, no shared key', x.calls.length === 1 && x.onlyOwn && !x.r.text);
  x = await run(() => ({ status: 429 }));
  t('every model out of quota (429): each model tried once, then status 429, no new rounds', x.calls.length === 3 && x.r.status === 429 && x.onlyOwn, 'calls=' + x.calls.length);
  x = await run(m => (m === 'm1' ? { status: 429 } : { text: 'other model has quota' }));
  t('429 on one model: the next model is tried with the same key', x.r.text === 'other model has quota' && x.onlyOwn);
  x = await run(() => ({ ms: 60000, text: 'never' }), { budgetMs: 5500, hedgeMs: 300 });
  t('nothing answers: the call ends at the cap with a timeout status', !x.r.text && x.r.status === 504 && x.ms < 8500, 'ms=' + x.ms + ' status=' + x.r.status);
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
