// The optional free plan: plan-core.js (rules, server clock, gate) + the wiring in server.js / index.html / sw.js.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/^\uFEFF/, '');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const P = require('../plan-core.js');

(async () => {
  // config: OFF unless FREE_PLAN=on, so deploying the code changes nothing
  ok(P.readConfig({}).on === false && P.readConfig(undefined).on === false, 'off by default');
  ok(P.readConfig({ FREE_PLAN: 'off' }).on === false && P.readConfig({ FREE_PLAN: 'true' }).on === false, 'only "on" switches it on');
  const on = P.readConfig({ FREE_PLAN: ' ON ' });
  ok(on.on && on.seconds === 1200 && on.chapters === 1, 'defaults: 20 minutes, 1 chapter');
  const c2 = P.readConfig({ FREE_PLAN: 'on', FREE_SECONDS: '900', FREE_CHAPTERS: '2' });
  ok(c2.seconds === 900 && c2.chapters === 2, 'env overrides');
  ok(P.readConfig({ FREE_PLAN: 'on', FREE_SECONDS: '5', FREE_CHAPTERS: '0' }).seconds === 1200 && P.readConfig({ FREE_PLAN: 'on', FREE_SECONDS: 'x' }).chapters === 1, 'bad env values fall back');

  // IST day and chapter numbers
  ok(P.istDay(Date.parse('2026-11-23T18:29:59Z')) === '2026-11-23' && P.istDay(Date.parse('2026-11-23T18:30:00Z')) === '2026-11-24', 'day changes at 12:00 am IST');
  const chs = [{ t: 1 }, { t: 2 }, { t: 3 }], course = { chapters: chs };
  ok(P.chapterNo(course, chs[0]) === 1 && P.chapterNo(course, chs[2]) === 3 && P.chapterNo(course, {}) === 0 && P.chapterNo(null, chs[0]) === 0, 'chapterNo');

  // decide
  const cfg = P.readConfig({ FREE_PLAN: 'on' });
  ok(P.decide({ cfg, plus: false, admin: false, used: 0, chNo: 1 }).ok, 'free: chapter 1 with time left is allowed');
  const l = P.decide({ cfg, plus: false, admin: false, used: 0, chNo: 2 });
  ok(!l.ok && l.status === 402 && l.code === 'plan_locked' && l.kind === 'chapter', 'free: chapter 2 is locked');
  const t = P.decide({ cfg, plus: false, admin: false, used: 1200, chNo: 1 });
  ok(!t.ok && t.status === 402 && t.code === 'plan_time_over' && /Upgrade/.test(t.error), 'free: time over');
  ok(P.decide({ cfg, plus: false, admin: false, used: 1199, chNo: 1 }).ok, 'free: 1199 of 1200 seconds still allowed');
  ok(P.decide({ cfg, plus: true, admin: false, used: 9999, chNo: 5 }).ok && P.decide({ cfg, plus: false, admin: true, used: 9999, chNo: 5 }).ok, 'Plus and admin are never limited');
  ok(P.decide({ cfg: P.readConfig({}), plus: false, admin: false, used: 9999, chNo: 5 }).ok, 'plan off: nothing is limited');

  // usage: server clock, anti-cheat, memory + fake Firestore
  let clock = Date.parse('2026-11-23T05:00:00Z'); const now = () => clock;
  const mem = P.createUsage({ db: null, now });
  ok(await mem.get('u1') === 0, 'usage starts at 0');
  ok(await mem.add('u1', 15) === 15, 'first heartbeat adds 15');
  ok(await mem.add('u1', 15) === 16, 'a heartbeat sent at once can not claim 15 seconds (only elapsed + 1)');
  clock += 15000; ok(await mem.add('u1', 15) === 31, 'a normal heartbeat after 15 seconds adds 15');
  clock += 60000; ok(await mem.add('u1', 9999) === 51, 'one heartbeat adds at most ' + P.MAX_TICK + ' seconds');
  ok(await mem.add('u1', -5) === 51 && await mem.add('u1', 'abc') === 51, 'negative / junk seconds add nothing');
  ok(await mem.get('u2') === 0, 'users are separate');
  clock += 19 * 3600000; ok(await mem.get('u1') === 0, 'a new IST day starts at 0 again');
  clock = Date.parse('2026-11-23T05:00:00Z');

  const store = {};
  const fakeDb = { collection: () => ({ doc: id => ({ get: async () => ({ exists: id in store, data: () => store[id] }) }) }),
    runTransaction: async fn => fn({ get: async r => r.get(), set: (r, d) => { store[r._id] = Object.assign({}, store[r._id], d); } }) };
  // give the doc refs an id for the fake transaction
  fakeDb.collection = () => ({ doc: id => { const r = { _id: id, get: async () => ({ exists: id in store, data: () => store[id] }) }; return r; } });
  const dbu = P.createUsage({ db: fakeDb, now });
  ok(await dbu.add('s1', 15) === 15, 'Firestore usage: first add');
  clock += 15000; ok(await dbu.add('s1', 15) === 30, 'Firestore usage: second add');
  const key = Object.keys(store)[0];
  ok(/^s1_2026-11-23$/.test(key) && store[key].secs === 30 && store[key].expireAt instanceof Date, 'saved as dailyUsage/<uid>_<IST day> with secs and expireAt');
  const bad = P.createUsage({ db: { collection: () => { throw new Error('down'); } }, now, log: { error() {} } });
  ok(await bad.add('s2', 10) === 10 && await bad.get('s2') === 10, 'Firestore down: falls back to memory, never throws');

  // gate
  const byId = id => id === 'q1' ? { course, ch: chs[0] } : id === 'q2' ? { course, ch: chs[1] } : undefined;
  let plus = false, admin = false, usedNow = 0;
  const gate = P.makeGate({ cfg, usage: { get: async () => usedNow }, isPlus: async () => plus, isAdmin: () => admin, byId });
  const rq = body => ({ body, user: { uid: 'u' } });
  ok((await gate(rq({ id: 'q1' }))).ok, 'gate: chapter 1 passes');
  ok((await gate(rq({ id: 'q2' }))).code === 'plan_locked', 'gate: chapter 2 blocked');
  ok((await gate(rq({ id: 'q2|more' }))).code === 'plan_locked', 'gate: 3-dot extra results (id|kind) follow the question');
  usedNow = 1200; ok((await gate(rq({ id: 'q1' }))).code === 'plan_time_over', 'gate: time over blocked');
  ok((await gate(rq({ id: 'nope' }))).ok && (await gate(rq({ cq: { text: 'x' } }))).ok, 'gate: unknown ids and custom courses are left to the route');
  plus = true; ok((await gate(rq({ id: 'q2' }))).ok, 'gate: Plus passes'); plus = false;
  admin = true; ok((await gate(rq({ id: 'q2' }))).ok, 'gate: admin passes'); admin = false;
  const off = P.makeGate({ cfg: P.readConfig({}), usage: { get: async () => 9999 }, isPlus: async () => false, isAdmin: () => false, byId });
  ok((await off(rq({ id: 'q2' }))).ok, 'gate: plan off passes everything');

  // wiring
  const srv = read('server.js'), html = read('public/index.html'), sw = read('public/sw.js'), rules = read('firestore.rules');
  ok(srv.includes("require('./plan-core.js')") && srv.includes("app.post('/api/plan'") && srv.includes("app.post('/api/plan/tick'"), 'server.js has the plan routes');
  ok(/PLAN_GATED = new Set\(\[[^\]]*'\/answer'[^\]]*'\/translate'[^\]]*'\/visual'/.test(srv), 'server gates the AI routes');
  ok(srv.indexOf('PLAN_GATE(req)') > 0 && srv.indexOf('PLAN_GATE(req)') < srv.indexOf('express.static(path.join(__dirname'), 'the plan gate runs before the static files and routes');
  ok(/match \/dailyUsage\/\{id\}\s*\{\s*allow read, write: if false;/.test(rules), 'the app can not touch dailyUsage (students can not reset their time)');
  ok(html.includes('<script src="/plan.js"></script>') && sw.includes("'/plan.js'"), 'plan.js is loaded and cached');
  ok(/async function hasAccess\(req, v\) \{\s*if \(process\.env\.REQUIRE_SUBSCRIPTION !== 'true' \|\| v\.free\) return true;/.test(srv), 'existing paid-video check (hasAccess) is unchanged');
  const C = require('../public/plan.js');
  ok(C._t.fmt(600) === '10:00' && C._t.fmt(59) === '00:59' && C._t.fmt(-3) === '00:00' && C._t.fmt(61) === '01:01', 'countdown format');

  // the two pages (same words as the design pictures)
  const txt = s => s.replace(/<[^>]+>/g, '|').replace(/\|+/g, '|');
  const over = txt(C._t.overHTML());
  ok(over.includes('Aaj ka free time khatam') && over.includes('Kal phir aao, ya Upgrade karo.') && over.includes('Upgrade karo') && over.includes('Ya apni AI key lagao') && over.includes('Jo answers device mein saved hai, wo offline dekh sakte ho.'), 'free time over page: title, line, Upgrade button, BYOAK way, offline note');
  ok(/<svg[^>]*>[\s\S]*<circle[\s\S]*<\/svg>/.test(C._t.overHTML()) && /data-plan="plans"/.test(C._t.overHTML()) && /data-plan="byoak"/.test(C._t.overHTML()), 'free time over page: clock icon (line svg, no emoji), Upgrade opens the plans, BYOAK button');
  const PRICES = { pro: { monthly: 199, yearly: 1990 }, promax: { monthly: 499, yearly: 4990 }, ultra: { monthly: 999, yearly: 9990 } };
  const st = { seconds: 1200, chapters: 1, plus: false, tier: 'lite', pay: { enabled: true, rupees: 99, days: 365, prices: PRICES }, email: 'a@b.com', canPay: true };
  const pl = txt(C._t.plansHTML(st));
  ['Choose the right plan for your child', 'Jonaki Lite', 'Jonaki Pro', 'Jonaki Pro Max', 'Jonaki Ultra Pro Max', 'Most popular', 'Rs 0', 'free forever', 'Monthly', 'Yearly', 'Save 17%',
    'Rs 199', 'Rs 499', 'Rs 999', 'per month', 'Rs 166', 'Rs 416', 'Rs 833', 'billed annually: Rs 1,990', 'billed annually: Rs 4,990', 'billed annually: Rs 9,990',
    'First chapter of every course', '20 minutes of study per day', 'Bolo: letters, tables and poems, fully free', 'Add 1 AI key of your own (BYOAK)',
    'Everything in Lite', 'All chapters', 'No daily time limit', 'Add up to 3 AI keys of your own (BYOAK)', 'Mentor',
    'Everything in Pro Max', 'Add unlimited AI keys (BYOAK)', '10 video lectures per request, per day', 'A video for every Maths and Grammar chapter', 'More powerful virtual lab and 3D models', 'Almost every Science topic',
    'Get Pro', 'Get Pro Max', 'Get Ultra Pro Max', 'Your AI key', 'Payment: UPI, card, netbanking (Razorpay)']
    .forEach(w => ok(pl.includes(w), 'plans page says: ' + w));
  const html1 = C._t.plansHTML(st), L4 = C._t.lines(st);
  ok(L4.pro.length === L4.promax.length - 1 && !L4.pro.includes('Mentor') && L4.promax.includes('Mentor') && L4.pro.filter(x => x !== 'Mentor').join() === L4.promax.filter(x => x !== 'Mentor').join(), 'Pro has everything Pro Max has, only Mentor is missing');
  ok(L4.promax.join() === ['Everything in Lite', 'All chapters', 'No daily time limit', 'All videos', 'Full AI answers, translate and diagrams', 'Mentor', 'Add up to 3 AI keys of your own (BYOAK)'].join() && L4.ultra[0] === 'Everything in Pro Max' && L4.ultra.length === 6, 'Pro Max = the former Pro list, Ultra Pro Max = the former Pro Max list');
  const card = (html, id) => (html.split('<div class="plx-card plx-').slice(1).find(x => x.startsWith(id + '"')) || '');
  ok(!/Mentor/.test(txt(card(html1, 'pro'))) && /Mentor/.test(txt(card(html1, 'promax'))) && !/Mentor/.test(txt(card(html1, 'ultra'))) && !/Mentor/.test(txt(card(html1, 'lite'))), 'Mentor is listed on the Pro Max card only (Ultra lists "Everything in Pro Max")');
  ok(/Most popular/.test(card(html1, 'promax')) && !/Most popular/.test(card(html1, 'pro')) && !/Most popular/.test(card(html1, 'ultra')), 'the Most popular badge is on Pro Max');
  ok(!/Premium/i.test(html1 + C._t.overHTML()), 'no "Premium" anywhere on the plan pages');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html1), 'no emoji on the plans page (thin line icons only)');
  ok(!/wa\.me|WhatsApp/.test(html1), 'no WhatsApp panel any more: every paid plan is bought with Razorpay');
  ok(/data-plan="buy" data-tier="pro"/.test(html1) && /data-plan="buy" data-tier="promax"/.test(html1) && /data-plan="buy" data-tier="ultra"/.test(html1) && !/data-plan="buy"[^>]* disabled/.test(html1), 'Lite student: Pro, Pro Max and Ultra each have a buy button that starts the payment');
  ok(/id="plx" data-period="monthly"/.test(html1) && /data-period="monthly"/.test(html1) && /data-period="yearly"/.test(html1) && /aria-pressed="true" data-period="monthly"/.test(html1) && /aria-pressed="false" data-period="yearly"/.test(html1), 'the page opens on Monthly, with a Monthly / Yearly switch');
  ok(/id="plx" data-period="yearly"/.test(C._t.plansHTML({ ...st, period: 'yearly' })) && /aria-pressed="true" data-period="yearly"/.test(C._t.plansHTML({ ...st, period: 'yearly' })), 'the page can open on Yearly');
  ok(C._t.savePct({ prices: PRICES }) === 17 && C._t.savePct({}) === 0 && !/Save/.test(txt(C._t.plansHTML({ ...st, pay: { enabled: true, days: 30 } }))), 'Save 17% is worked out from the prices; no prices, no badge');
  ok(C._t.money(1990) === '1,990' && C._t.money(9990) === '9,990' && C._t.money(199) === '199', 'amounts get thousands separators');
  ok(/data-plan="buy"[^>]* disabled/.test(C._t.plansHTML({ ...st, pay: { enabled: false } })) && txt(C._t.plansHTML({ ...st, pay: { enabled: false } })).includes('Payment has not started yet.') && txt(C._t.plansHTML({ ...st, pay: { enabled: false } })).includes('Rs --'), 'payment not started -> buy buttons off, clear note');
  ok(/data-plan="buy"[^>]* disabled/.test(C._t.plansHTML({ ...st, pay: { enabled: true, days: 30 } })), 'an old server without the price list -> no price shown, buy buttons off (nothing is guessed)');
  const proHtml = C._t.plansHTML({ ...st, plus: true, tier: 'pro' });
  ok(/Your plan/.test(txt(card(proHtml, 'pro'))) && !/data-tier="pro"/.test(proHtml) && /data-tier="promax"/.test(proHtml) && /data-tier="ultra"/.test(proHtml) && /Upgrade to Pro Max/.test(proHtml) && /Upgrade to Ultra Pro Max/.test(proHtml), 'Pro student: Pro says "Your plan", Pro Max and Ultra can be bought');
  const pmHtml = C._t.plansHTML({ ...st, plus: true, tier: 'promax' });
  ok(/Your plan/.test(txt(card(pmHtml, 'promax'))) && /Included/.test(txt(card(pmHtml, 'pro'))) && !/data-tier="pro"/.test(pmHtml) && !/data-tier="promax"/.test(pmHtml) && /data-tier="ultra"/.test(pmHtml), 'Pro Max student: Pro is Included, Ultra can be bought');
  const ulHtml = C._t.plansHTML({ ...st, plus: true, tier: 'ultra' });
  ok(!/data-plan="buy"/.test(ulHtml) && /Your plan/.test(txt(card(ulHtml, 'ultra'))) && /Included/.test(txt(card(ulHtml, 'promax'))), 'Ultra student: nothing left to buy, lower cards say Included');
  ok(txt(C._t.plansHTML({ ...st, seconds: 900, chapters: 2 })).includes('15 minutes of study per day') && txt(C._t.plansHTML({ ...st, seconds: 900, chapters: 2 })).includes('First 2 chapters of every course'), 'plans page follows FREE_SECONDS / FREE_CHAPTERS');
  ok(!/id="plan-adm-email"/.test(html1) && /id="plan-adm-email"/.test(C._t.plansHTML({ ...st, admin: true })), 'the admin form shows for the admin only');
  ok(/<option value="pro">Pro<\/option><option value="promax">Pro Max<\/option><option value="ultra">Ultra Pro Max<\/option>/.test(C._t.plansHTML({ ...st, admin: true })), 'the admin form can set Pro, Pro Max or Ultra Pro Max');
  ok(!txt(C._t.plansHTML({ ...st, pay: { enabled: true, rupees: 9, days: 1, prices: { ...PRICES, pro: { monthly: '<b>9', yearly: 90 } } } })).includes('<b>9'), 'plans page: a strange price value is never run as HTML');
  // tiers and key limits (plan-core)
  ok(P.tierOf({ plus: false, admin: false }) === 'lite' && P.tierOf({ plus: true, admin: false, tier: undefined }) === 'pro' && P.tierOf({ plus: true, admin: false, tier: 'promax' }) === 'promax' && P.tierOf({ plus: true, admin: false, tier: 'Pro Max' }) === 'promax' && P.tierOf({ plus: true, admin: false, tier: 'ultra' }) === 'ultra' && P.tierOf({ plus: true, admin: false, tier: 'Ultra Pro Max' }) === 'ultra' && P.tierOf({ plus: false, admin: true }) === 'ultra', 'tierOf: lite / pro (also for old subscriptions without a tier) / promax / ultra / admin');
  ok(P.tierOf({ plus: false, admin: false, tier: 'ultra' }) === 'lite', 'tierOf: an expired subscription is Lite even if the tier field still says ultra');
  ok(P.keyLimitOf('lite') === 1 && P.keyLimitOf('pro') === 3 && P.keyLimitOf('promax') === 3 && P.keyLimitOf('ultra') === P.MAX_KEYS && P.MAX_KEYS >= 10 && P.keyLimitOf('nonsense') === 1, 'key limits: Lite 1, Pro 3, Pro Max 3, Ultra Pro Max up to MAX_KEYS');
  ok(P.TIERS.join() === 'lite,pro,promax,ultra' && P.rankOf('ultra') > P.rankOf('promax') && P.rankOf('promax') > P.rankOf('pro') && P.rankOf('pro') > P.rankOf('lite') && P.rankOf('zzz') === 0, 'plans are ranked Lite < Pro < Pro Max < Ultra Pro Max');
  // the app opens the pages as views, and the client code never assigns innerHTML
  const plansrc = read('public/plan.js');
  ok(/else if\(VIEW==='plan'\|\|VIEW==='planover'\)body=window\.PLAN\?PLAN\.viewHTML\(VIEW\):''/.test(html) && html.includes('window.orbitGo=v=>go(v)') && html.includes('window.orbitView=()=>VIEW'), 'index.html draws the two plan views and exports orbitGo / orbitView');
  ok(!/\.(innerHTML|outerHTML)\s*\+?=/.test(plansrc) && !/insertAdjacentHTML|document\.write|eval\(/.test(plansrc), 'plan.js has no HTML sinks');
  ok(/const SHELL = 'orbit-shell-v(7[2-9]|[89]\d|\d{3,})'/.test(sw), 'service worker cache version moved up (phones must get the new plan.js and index.html)');
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
