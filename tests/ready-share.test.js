// Ready answer, admin share: the admin shares an answer together with its extras (Mnemonic, Analogy, ...). Students open it without an AI call.
// Covers ready-core.js (share / unshare / getFull / save protection, against a fake Firestore), server.js (routes, body limit, /api/more) and the real
// index.html functions (admin-only menu item). Run: node tests/ready-share.test.js   (the browser part is skipped when jsdom is not installed)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const R = require(path.join(ROOT, 'ready-core.js'));

function fakeDb(seed = {}) {
  const docs = new Map(Object.entries(seed)), stats = { get: 0, set: 0 }; let broken = false;
  const ref = id => ({
    id,
    get: async () => { stats.get++; if (broken) throw new Error('down'); return { id, exists: docs.has(id), data: () => docs.get(id) }; },
    set: async d => { stats.set++; if (broken) throw new Error('down'); docs.set(id, JSON.parse(JSON.stringify(d))); }
  });
  return { docs, stats, break: () => { broken = true; }, collection: () => ({ doc: ref }), getAll: async (...refs) => refs.map(r => ({ id: r.id, exists: docs.has(r.id), data: () => docs.get(r.id) })) };
}

(async () => {
  // ================= core: cleanExtras =================
  const ex = R.cleanExtras({ mnemonic: '  A good memory trick for this ', analogy: 'short', 'Bad Kind': 'long enough text here', story: 'Some story text that is long', kid: 'x'.repeat(R.MAX_EXTRA + 500) }, ['mnemonic', 'analogy', 'kid']);
  t('cleanExtras: keeps known kinds with 10+ characters, trimmed; drops short text, bad names and kinds that are not allowed', same(Object.keys(ex).sort(), ['kid', 'mnemonic']) && ex.mnemonic === 'A good memory trick for this');
  t('cleanExtras: text is cut at the limit; junk input gives {}', ex.kid.length === R.MAX_EXTRA && same(R.cleanExtras(null), {}) && same(R.cleanExtras('x'), {}) && same(R.cleanExtras([1, 2]), {}));
  const many = {}; for (let i = 0; i < 30; i++) many['k' + i] = 'some long enough text ' + i;
  t('cleanExtras: at most ' + R.MAX_KINDS + ' kinds', Object.keys(R.cleanExtras(many)).length === R.MAX_KINDS);
  t('plain doc is unchanged (no shared / extras); a shared doc is flagged', same(Object.keys(R.toDoc('q', 'a', 's', 1)).sort(), ['at', 'qid', 'sig', 'text']) && R.toSharedDoc('q', 'a', { mnemonic: 'a long memory trick' }, 's', 1).shared === true);

  // ================= core: share / getFull / save =================
  let clock = 1000; const now = () => clock;
  const db = fakeDb(), S = R.createStore({ db, now });
  t('share: writes the answer with its extras and flag; getFull returns them from memory', await S.share('q1', 'Admin answer text for q1', { mnemonic: 'Memory trick for q1' }, 'A') === true
    && db.docs.get('q1').shared === true && same(db.docs.get('q1').extras, { mnemonic: 'Memory trick for q1' })
    && same(await S.getFull('q1', 'A'), { text: 'Admin answer text for q1', extras: { mnemonic: 'Memory trick for q1' }, shared: true }));
  t('share: empty text or a bad id is refused, nothing written', await S.share('q2', '   ', {}, 'A') === false && await S.share('a/b', 'text here ok', {}, 'A') === false && !db.docs.has('q2'));
  t('share: an edited question (other fingerprint) no longer shows the shared answer', await S.getFull('q1', 'CHANGED') === null);

  const w0 = db.stats.set;
  t('save: a student\'s "Dobara banao" does NOT replace a shared answer', await S.save('q1', 'Student version of the answer', 'A') === false && db.docs.get('q1').text === 'Admin answer text for q1' && db.stats.set === w0);
  t('save: after a Render restart (empty memory) a shared answer in Firestore is still protected', await (async () => {
    const S2 = R.createStore({ db, now });
    const r = await S2.save('q1', 'Student version again', 'A');
    return r === false && db.docs.get('q1').text === 'Admin answer text for q1' && (await S2.getFull('q1', 'A')).shared === true;
  })());
  t('save: when the question text changed (other fingerprint) the old shared answer is obsolete and can be replaced', await S.save('q1', 'Answer for the edited question', 'NEW') === true && db.docs.get('q1').text === 'Answer for the edited question' && !db.docs.get('q1').shared);
  t('save: an ordinary (not shared) answer is still replaced by the newest one', await S.save('q3', 'First answer text', 'S') === true && await S.save('q3', 'Second answer text', 'S') === true && db.docs.get('q3').text === 'Second answer text');

  // admin shares again: replaces the shared doc
  await S.share('q4', 'Shared answer four', { mnemonic: 'first trick here ok' }, 'S');
  await S.share('q4', 'Shared answer four v2', { analogy: 'second one, an analogy' }, 'S');
  t('share again: the new share replaces the old one completely', same((await S.getFull('q4', 'S')).extras, { analogy: 'second one, an analogy' }) && db.docs.get('q4').text === 'Shared answer four v2');

  // unshare
  t('unshare: the answer stays as an ordinary ready answer, extras and flag go', await S.unshare('q4') === true && !db.docs.get('q4').shared && db.docs.get('q4').extras === undefined && (await S.getFull('q4', 'S')).text === 'Shared answer four v2' && same((await S.getFull('q4', 'S')).extras, {}));
  t('unshare: after unshare a student\'s newest answer may replace it again', await S.save('q4', 'Student answer after unshare', 'S') === true && db.docs.get('q4').text === 'Student answer after unshare');
  t('unshare: nothing shared / unknown id = false, nothing written', await S.unshare('q3') === false && await S.unshare('nope') === false && await S.unshare('a/b') === false);
  t('list: a shared answer is listed like any ready answer', same(await R.createStore({ db, now }).list([{ id: 'q4', sig: 'S' }]), ['q4']));

  const db3 = fakeDb(); db3.break(); const logs = [], S3 = R.createStore({ db: db3, now, log: m => logs.push(m) });
  t('Firestore down: share keeps it in memory, returns false and logs; getFull still answers from memory', await S3.share('q9', 'Shared in memory text', { mnemonic: 'a memory trick ok' }, 's') === false && (await S3.getFull('q9', 's')).shared === true && logs.length >= 1);
  const S4 = R.createStore({ now });
  t('no service account (db null): share / save protection / unshare work from memory', await S4.share('m1', 'Memory shared text ok', { mnemonic: 'memory trick text' }, 's') === true && await S4.save('m1', 'Other student text', 's') === false && await S4.unshare('m1') === true && await S4.save('m1', 'Other student text', 's') === true);

  // ================= server.js =================
  const SRV = read('server.js');
  t('server: /api/ready/share and /api/ready/unshare exist, are admin-only and sit behind the login check', /app\.post\('\/api\/ready\/share'[\s\S]{0,200}isAdminReq\(req\)/.test(SRV) && /app\.post\('\/api\/ready\/unshare'[\s\S]{0,200}isAdminReq\(req\)/.test(SRV) && SRV.indexOf("app.use('/api', async") < SRV.indexOf("app.post('/api/ready/share'"));
  t('server: share keeps only the kinds the course knows (Story / Example are never part of it) and fingerprints the question', /cleanExtras\(b\.extras, Object\.keys\(profileFor\(hit\.course\)\.kinds\)\)/.test(SRV) && /READY\.share\(b\.id, text, extras, qsig\(hit\.q\)\)/.test(SRV));
  t('server: share needs a textbook question (BY_ID) and an answer text of 20+ characters', /BY_ID\.get\(b\.id\)/.test(SRV) && /text\.length < 20/.test(SRV));
  t('server: the share body can hold an answer + 12 extras (128 kB parser, not the 10 kB default)', /req\.path === '\/api\/ready\/share' \? jsonPlan/.test(SRV));
  const m0 = SRV.indexOf("app.post('/api/more'"), m1 = SRV.indexOf('// ---- diagram (SVG)'), more = SRV.slice(m0, m1);
  t('server: /api/more serves a shared extra before any AI call, only for textbook questions, never for "Dobara banao", and only for the same answer', m0 > 0 && m1 > m0 && more.indexOf('READY.getFull') > 0 && more.indexOf('READY.getFull') < more.indexOf('guardAI')
    && /!extra && !req\.customHit && !req\.body\.fresh/.test(more) && /hash\(sent\.trim\(\)\) === hash\(f\.text\.trim\(\)\)/.test(more));
  t('server: Story / Example keep their own approval (the shared path is skipped for them)', /!extra &&/.test(more) && /isAdminReq\(req\)\) return res\.status\(403\)/.test(more));
  t('server: the plan gate and the course lock still cover /more (so locked chapters stay locked)', /PLAN_GATED = new Set\([^)]*'\/more'/.test(SRV) && /'\/more'/.test(read('course-lock-core.js')));
  t('firestore.rules: readyAnswers stays server-only (a student can never read the shared doc directly)', /match \/readyAnswers\/\{id\}\s*\{\s*allow read, write: if false;/.test(read('firestore.rules')));

  // ================= client (source) =================
  const HTML = read('public/index.html');
  t('client: admin-only menu item (after Copy question, below the student items; the "Ready answer" item stays on top) "Students ke liye share karo" + "Share hatao", wired to two actions, no emoji', /function readyShareItem\(id\)/.test(HTML) && /QVideo\.active/.test(HTML.slice(HTML.indexOf('function readyShareItem'), HTML.indexOf('function readyShareItem') + 300)) && /act==='qshare'/.test(HTML) && /act==='qunshare'/.test(HTML) && /Students ke liye share karo/.test(HTML));
  t('client: own (custom) questions never get the share item', /function readyShareItem[\s\S]{0,200}\.custom\)return ''/.test(HTML));
  t('client: share sends the answer on screen and the extras already made (MR); the server drops Story / Example', /api\('\/api\/ready\/share',\{id,text:a\.text,extras\}\)/.test(HTML) && /for\(const k in MR\)/.test(HTML));
  t('client: the word Premium does not appear in the new code', !/Premium/.test(HTML.slice(HTML.indexOf('function readyShareItem'), HTML.indexOf('function readyShareItem') + 2500)));
  t('service worker version was bumped', +(/orbit-shell-v(\d+)/.exec(read('public/sw.js')) || [])[1] >= 106);

  // ================= client (functions) =================
  let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { console.log('SKIP  jsdom not installed (npm i -D jsdom) - share menu page tests not run'); }
  if (JSDOM) {
    const src = HTML, a = src.indexOf('function readyShareItem'), b = src.indexOf('function toggleOpen(id,kb)');
    const code = src.slice(a, b);
    const run = (admin, custom, hasAns) => {
      const qv = { active: () => admin }, ctx = { window: { QVideo: qv }, QVideo: qv, IDX: { q1: { course: { custom } } }, rid: x => x, ANS: { q1: hasAns ? { text: 'An answer on the screen' } : {} }, I: { shr: '<svg/>', close: '<svg/>' }, ui: () => ({}), draw() {}, OPEN: {}, MR: { 'q1|mnemonic': { text: 'Memory trick' }, 'q1|story': { text: 'Story text here ok' }, 'q2|analogy': { text: 'other question' } }, errMsg: e => e.message, api: async (u, body) => { ctx.sent = { u, body }; return { ok: true, kinds: Object.keys(body.extras || {}) }; }, sent: null };
      const fn = new Function('ctx', 'with(ctx){' + code + '; return {readyShareItem, shareReady}}');
      return { ctx, f: fn(ctx) };
    };
    t('fn: a student (no admin mode) gets no share item', run(false, false, true).f.readyShareItem('q1') === '');
    t('fn: an admin with an answer on screen gets both items', /qshare/.test(run(true, false, true).f.readyShareItem('q1')) && /qunshare/.test(run(true, false, true).f.readyShareItem('q1')));
    t('fn: no answer yet, or a custom question = no item even for the admin', run(true, false, false).f.readyShareItem('q1') === '' && run(true, true, true).f.readyShareItem('q1') === '');
    const r = run(true, false, true); await r.f.shareReady('q1');
    t('fn: sharing sends this question\'s answer and ONLY its own extras', r.ctx.sent && r.ctx.sent.u === '/api/ready/share' && r.ctx.sent.body.text === 'An answer on the screen' && same(Object.keys(r.ctx.sent.body.extras).sort(), ['mnemonic', 'story']));
    const r2 = run(true, false, true); await r2.f.shareReady('q1', true);
    t('fn: "Share hatao" calls the unshare route with just the id', r2.ctx.sent && r2.ctx.sent.u === '/api/ready/unshare' && same(r2.ctx.sent.body, { id: 'q1' }));
  }

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
