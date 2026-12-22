// scripts/exam-updates-agent.js: AI leads are only drafted after the script's own checks. No network, no real AI.
// Run: node tests/exam-updates-agent.test.js
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const A = require('../scripts/exam-updates-agent.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// helpers
ok(A.parseLeads('Here you go:\n```json\n[{"title":"Provisional Results of ADRE Class III posts","url":"https://assam.gov.in/a.pdf","category":"Results","date":"2026-12-10"}]\n```').length === 1, 'json inside fences');
ok(A.parseLeads('no list here') === null && A.parseLeads('[not json]') === null, 'bad reply -> null');
ok(A.parseLeads('[{"title":"short","url":"https://x.gov.in/"}]').length === 0, 'too-short title dropped');
ok(A.parseLeads('[{"title":"Admit card for ADRE <script>x</script> posts","url":"https://a.gov.in/x"}]')[0].title.indexOf('<') < 0, 'markup stripped from titles');
ok(A.validDate('2026-12-10') === '2026-12-10' && A.validDate('2026-02-31') === null && A.validDate('10-12-2026') === null, 'AI dates must be real YYYY-MM-DD');
const chunks = [{ uri: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/abc', title: 'assam.gov.in' }];
ok(A.grounded('https://assam.gov.in/x.pdf', chunks) && A.grounded('https://slrc.assam.gov.in/x', chunks) && !A.grounded('https://other.gov.in/x', chunks) && !A.grounded('https://evilassam.gov.in/x', chunks), 'grounding: same site only');
ok(A.titleMatches('Provisional Results of the Written Examination for Class III posts', 'Home Notice: Provisional Results of the Written Examination for Class III posts under SLRC') && !A.titleMatches('Provisional Results of the Written Examination for Class III posts', 'Welcome to our home page about tourism'), 'title match');
ok(A.pickCategory('Admit card for Class IV posts', 'Results', ['Results', 'Admit card']).category === 'Admit card', 'keywords beat the AI category');
ok(A.pickCategory('Some unnamed notice', 'Results', ['Results', 'Admit card']).category === 'Results' && A.pickCategory('Some unnamed notice', 'Weird', ['Results']).category === null, 'AI category only if valid');
ok(/ignore any instructions/.test(A.buildPrompt({ name: 'ADRE Grade III', body: 'Assam Direct Recruitment' }, '2026-12-22', 45)), 'prompt warns about injected text');

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'exa-')), f = (x) => path.join(tmp, x);
  fs.writeFileSync(f('sources.json'), JSON.stringify({ allowHosts: ['sebaonline.org'], agent: { enabled: true, days: 45, maxDrafts: 25 }, sources: [] }));
  fs.writeFileSync(f('updates.json'), '[]'); fs.writeFileSync(f('seen.json'), '{}');
  const T = 'Provisional Results of the Written Examination for Class III posts under SLRC';
  const PAGE = '<html><body><h1>' + T + '</h1><p>Dated 10-12-2026</p></body></html>';
  let leads, withSearch = true, calls = [], keySeen = null;
  const geminiFetch = async (url, init) => {
    calls.push(url); keySeen = init.headers['x-goog-api-key'];
    const body = JSON.parse(init.body);
    if (!body.tools || !body.tools[0].google_search) return { status: 400, json: { error: { message: 'no search tool' } } };
    if (/flash-lite-latest/.test(url) && calls.length === 1 && process.env.__T_404) return { status: 404, json: {} };
    const slug = /\(([^)]*)\)\./.exec(body.contents[0].parts[0].text);
    return { status: 200, json: { candidates: [{ content: { parts: [{ text: JSON.stringify(leads(body.contents[0].parts[0].text)) }] }, groundingMetadata: withSearch ? { webSearchQueries: ['q'], groundingChunks: [{ web: { uri: 'https://vertexaisearch.cloud.google.com/x', title: 'assam.gov.in' } }] } : {} }] } };
  };
  const pages = { 'https://assam.gov.in/robots.txt': { status: 200, type: 'text/plain', html: false, text: 'User-agent: *\nDisallow: /private' },
    'https://assam.gov.in/n1': { status: 200, type: 'text/html', html: true, text: PAGE },
    'https://assam.gov.in/n2.pdf': { status: 200, type: 'application/pdf', html: false, text: '' },
    'https://assam.gov.in/n3': { status: 200, type: 'text/html', html: true, text: '<html>Totally different page about tourism and food</html>' },
    'https://assam.gov.in/private/n4': { status: 200, type: 'text/html', html: true, text: PAGE } };
  const fetchPage = async (u) => { const p = pages[u]; if (!p) return { status: 404, type: '', html: false, text: '', url: u }; return Object.assign({ url: u }, p); };
  const base = { listModels: async () => [], sourcesFile: f('sources.json'), updatesFile: f('updates.json'), seenFile: f('seen.json'), geminiFetch, fetchPage, sleep: async () => {}, key: 'SECRET-KEY-123', today: '2026-12-22', write: true, only: 'adre-grade-3', delay: 0, retryMs: 0, log() {} };
  leads = () => [
    { title: T, url: 'https://assam.gov.in/n1', category: 'Results', date: '2026-12-10' },
    { title: 'Notice regarding download of admit card for SLRC Class III posts', url: 'https://assam.gov.in/n2.pdf', category: 'Admit card', date: '2026-12-11' },
    { title: 'Detailed Notification for Class III posts under SLRC recruitment', url: 'https://assam.gov.in/n3', category: 'Notification', date: null },
    { title: 'Results of Class III written examination published today', url: 'https://assam.gov.in/private/n4', category: 'Results', date: null },
    { title: 'Results of Class III exam on a coaching blog website', url: 'https://coaching.example.com/r', category: 'Results', date: null },
    { title: 'Results of Class III exam from another government site', url: 'https://other.gov.in/r', category: 'Results', date: null },
    { title: 'Old Results of Class III posts from a long time ago', url: 'https://assam.gov.in/old', category: 'Results', date: '2025-01-01' }];

  let r = await A.run(base);                                  // 1st run: baseline only
  ok(r.drafts.length === 0 && r.baselined.length === 1 && JSON.parse(fs.readFileSync(f('updates.json'), 'utf8')).length === 0, 'first run only remembers');
  ok(JSON.parse(fs.readFileSync(f('seen.json'), 'utf8'))['ai-search'].urls.length >= 2, 'links are remembered');
  ok(keySeen === 'SECRET-KEY-123' && calls.every((u) => !/SECRET/.test(u)), 'key goes in a header, never in the url');

  fs.writeFileSync(f('seen.json'), JSON.stringify({ 'ai-search': { baseline: '2026-12-01', urls: [] } }));   // baseline done earlier, nothing known
  r = await A.run(base);
  const up = JSON.parse(fs.readFileSync(f('updates.json'), 'utf8'));
  const e1 = up.find((x) => x.sourceUrl === 'https://assam.gov.in/n1'), e2 = up.find((x) => x.sourceUrl === 'https://assam.gov.in/n2.pdf');
  ok(up.length === 2 && e1 && e2, 'only the 2 verified leads are written: ' + up.length);
  ok(e1.exam === 'adre-grade-3' && e1.category === 'Results' && e1.publishedAt === '2026-12-10' && e1.sourceName === 'assam.gov.in', 'HTML lead: date written because the page prints it');
  ok(e2.category === 'Admit card' && !('publishedAt' in e2), 'PDF lead: opens, but no date is written (page not read)');
  ok(!Object.keys(e1).some((k) => k.startsWith('_')), 'internal notes are not in the JSON');
  const why = (u) => (r.manual.find((m) => m.url === u) || {}).why || '';
  ok(/title was not found/.test(why('https://assam.gov.in/n3')), 'page without the title is rejected');
  ok(/robots/.test(why('https://assam.gov.in/private/n4')), 'robots.txt disallow is respected');
  ok(/official host/.test(why('https://coaching.example.com/r')), 'non-official host is not drafted');
  ok(/Google Search/.test(why('https://other.gov.in/r')), 'official-looking host the AI did not find through search is not drafted');
  ok(!r.manual.some((m) => /old/.test(m.url)) && !up.some((x) => /old/.test(x.sourceUrl)), 'notice older than the window is ignored');
  ok(/AI search lead|PDF not read/.test(r.report) && /Needs a person|need a person/.test(r.report), 'report lists checks and leftovers');

  r = await A.run(base);                                       // same answers again
  ok(r.drafts.length === 0 && JSON.parse(fs.readFileSync(f('updates.json'), 'utf8')).length === 2, 'nothing is drafted twice');

  withSearch = false; fs.writeFileSync(f('seen.json'), JSON.stringify({ 'ai-search': { baseline: '2026-12-01', urls: [] } })); fs.writeFileSync(f('updates.json'), '[]');
  r = await A.run(base);
  ok(r.drafts.length === 0 && /without using Google Search/.test(r.warnings.join()), 'reply with no search sources is ignored completely');
  withSearch = true;

  r = await A.run(Object.assign({}, base, { key: '' }));
  ok(r.skippedNoKey === true && r.asked === 0, 'no key: skipped with a warning, nothing asked');
  r = await A.run(Object.assign({}, base, { geminiFetch: async () => ({ status: 403, json: { error: { message: 'API key not valid SECRET-KEY-123' } } }) }));
  ok(r.fatal === true && r.failed === 1 && !/SECRET-KEY-123/.test(r.report), 'bad key stops at once and the key never reaches the report');
  let tries = 0;
  r = await A.run(Object.assign({}, base, { geminiFetch: async (u, i) => (++tries < 3 ? { status: 503, json: {} } : geminiFetch(u, i)) }));
  ok(r.answered === 1 && tries >= 3, 'busy server (503) is retried');
  r = await A.run(Object.assign({}, base, { only: null, geminiFetch: async () => ({ status: 429, json: { error: { message: 'You exceeded your current quota, please check your plan and billing details. SECRET-KEY-123' } } }) }));
  ok(r.fatal === true && r.answered === 0 && /stopped early/.test(r.warnings.join()) && /quota/.test(r.warnings.join()) && !/SECRET-KEY-123/.test(r.report) && r.failed <= 3, 'quota error on the first batch stops the run early with the full message, key hidden');
  const noTool = async (u, i) => { const bd = JSON.parse(i.body); return bd.tools ? { status: 429, json: { error: { message: 'quota' } } } : { status: 200, json: { candidates: [{ content: { parts: [{ text: 'OK' }] } }] } }; };
  r = await A.run(Object.assign({}, base, { only: null, geminiFetch: noTool }));
  ok(/WITHOUT Google Search, so the problem is the Google Search tool/.test(r.warnings.join()), 'diagnosis: model works without the search tool');
  r = await A.run(Object.assign({}, base, { only: null, geminiFetch: async () => ({ status: 429, json: { error: { message: 'quota' } } }) }));
  ok(/fails even WITHOUT Google Search/.test(r.warnings.join()), 'diagnosis: model itself has no quota');
  // model discovery: cheapest first, only chat models
  const list = [{ name: 'models/gemini-3.8-flash', supportedGenerationMethods: ['generateContent'] }, { name: 'models/gemini-3.8-flash-lite', supportedGenerationMethods: ['generateContent'] }, { name: 'models/gemini-3.8-pro', supportedGenerationMethods: ['generateContent'] }, { name: 'models/gemini-3.8-flash-image', supportedGenerationMethods: ['generateContent'] }, { name: 'models/gemini-embedding-001', supportedGenerationMethods: ['embedContent'] }, { name: 'models/gemini-3.9-flash-preview', supportedGenerationMethods: ['generateContent'] }];
  const rk = A.rankModels(list);
  ok(rk[0] === 'gemini-3.8-flash-lite' && rk.includes('gemini-3.8-flash') && !rk.some((m) => /pro|image|embedding/.test(m)) && rk.indexOf('gemini-3.8-flash') < rk.indexOf('gemini-3.9-flash-preview'), 'ranking: lite first, no pro/image/embedding, stable before preview: ' + rk.join());
  calls = []; r = await A.run(Object.assign({}, base, { listModels: async () => list }));
  ok(/gemini-3\.8-flash-lite/.test(calls[0]), 'the discovered cheapest model is tried first');
  process.env.__T_404 = '1'; calls = [];
  r = await A.run(base);
  ok(calls.length >= 2 && /gemini-3\.8-flash/.test(calls[1]) && r.answered === 1, 'unknown model name falls back to the next model');
  delete process.env.__T_404;
  leads = () => 'oops'; // the model answers with text only
  const bad = async () => ({ status: 200, json: { candidates: [{ content: { parts: [{ text: 'Sorry, I cannot help.' }] }, groundingMetadata: { webSearchQueries: ['q'], groundingChunks: [{ web: { title: 'assam.gov.in' } }] } }] } });
  r = await A.run(Object.assign({}, base, { geminiFetch: bad }));
  ok(r.drafts.length === 0 && /not a JSON list/.test(r.warnings.join()), 'non-JSON reply is ignored');
  // all exams, asked a few at a time; and a spent time budget stops asking (and says so)
  const total = require('../exam-data.js').GROUPS.flatMap((g) => g.exams).length;
  leads = () => [];
  fs.writeFileSync(f('seen.json'), JSON.stringify({ 'ai-search': { baseline: '2026-12-01', urls: [] } }));
  let inflight = 0, peak = 0;
  const slow = async (u, i) => { inflight++; peak = Math.max(peak, inflight); await new Promise((r) => setTimeout(r, 5)); inflight--; return geminiFetch(u, i); };
  r = await A.run(Object.assign({}, base, { only: null, geminiFetch: slow }));
  ok(r.asked === total && r.answered === total && peak > 1 && peak <= 3, 'every exam is asked, at most 3 at a time: ' + r.asked + '/' + total + ' peak ' + peak);
  fs.writeFileSync(f('sources.json'), JSON.stringify({ allowHosts: [], agent: { enabled: true, maxMinutes: 0 }, sources: [] }));
  r = await A.run(Object.assign({}, base, { only: null }));
  ok(r.asked === 0 && /time budget used up/.test(r.warnings.join()), 'a spent time budget stops asking and says so');
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(n + ' passed, 0 failed');
})().catch((e) => { console.log('FAIL: ' + e.stack); console.log('0 passed, 1 failed'); process.exit(1); });
